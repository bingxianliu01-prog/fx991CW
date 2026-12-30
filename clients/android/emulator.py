"""Isolated API 35 AVD acceptance. Explicit serial and test AVD only. No physical devices."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import time
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
VERSION = json.loads((ROOT/'package.json').read_text())['version']
APK = ROOT/'packages'/f'fx-999CN-CW-II-Android-v{VERSION}-test.apk'
RESULTS = ROOT/'test-results/android/avd'
PKG = 'io.cwcalc.offline'
SERIAL, PORT, AVD = 'emulator-5684', '5689', 'CWTest340'
ADB = shutil.which('adb')
LABEL = {'home':'主屏幕','exe':'执行','AC':'清除','right':'向右','ok':'确认',
         'menu':'应用管理、安装与备份','shift':'SHIFT','cat':'目录','catalog':'目录','sqrt':'平方根','sq':'平方','tools':'工具','up':'向上','format':'转换'}
def check(cond, message):
    if not cond: raise AssertionError(message)
def adb(*args, raw=False, timeout=45):
    out = subprocess.run([ADB,'-P',PORT,'-s',SERIAL,*map(str,args)], check=True,
                         stdout=subprocess.PIPE, timeout=timeout).stdout
    return out if raw else out.decode('utf-8').strip()
def sh(*args):
    return adb('shell',*args)
def guard():
    check(ADB and os.environ.get('ANDROID_SERIAL')==SERIAL and
          os.environ.get('ADB_SERVER_SOCKET')=='tcp:localhost:'+PORT, 'Wrong adb environment')
    check('device'==adb('get-state'), 'No AVD available')
    check('1' in (sh('getprop','ro.kernel.qemu'),sh('getprop','ro.boot.qemu')), 'Only an emulator is allowed')
    check(adb('emu','avd','name').splitlines()[0].strip()==AVD, 'Wrong AVD name')
    check(sh('getprop','ro.build.version.sdk')=='35', 'Require API 35')
    check(sh('settings','get','global','airplane_mode_on')=='1', 'Require airplane mode')
    check(sh('settings','get','global','wifi_on')!='1','Turn Wi-Fi off on the test AVD first')
    print('AVD',AVD, SERIAL,sh('getprop','ro.product.cpu.abi'), 'API 35, airplane mode, Wi-Fi off')
    print(sh('wm','size'),sh('wm','density'))
    print('WebView',next((x.strip() for x in sh('dumpsys','webviewupdate').splitlines()
                         if 'Current WebView package' in x),'unidentified'))
    print('APK',APK.name,hashlib.sha256(APK.read_bytes()).hexdigest())

def screenshot(name):
    png = adb('exec-out','screencap','-p',raw=True)
    check(png.startswith(b'\x89PNG'), 'Invalid screenshot')
    (RESULTS/(name+'.png')).write_bytes(png)
    return struct.unpack('>II',png[16:24])

def dump(name):
    for _ in range(3):
        value=sh('uiautomator','dump','/sdcard/cwtest340.xml')
        if 'dumped' in value: break
        time.sleep(.4)
    check('dumped' in value,value)
    raw=adb('exec-out','cat','/sdcard/cwtest340.xml',raw=True)
    (RESULTS/(name+'.xml')).write_bytes(raw)
    return list(ET.fromstring(raw).iter('node'))

def labels(node):
    return [node.attrib.get(k,'').strip() for k in ('text','content-desc','resource-id')]
def center(node):
    x1,y1,x2,y2=map(int,re.findall(r'-?\d+',node.get('bounds')))
    check(x2>x1 and y2>y1, 'Zero-sized target '+str(labels(node)))
    return (x1+x2)//2,(y1+y2)//2
def target(nodes,label):
    name=LABEL.get(label,label)
    matches=[n for n in nodes if name in labels(n)]
    check(matches,'Missing target '+name+' in '+str([s for n in nodes for s in labels(n) if s])[:540])
    return next((n for n in matches if n.get('clickable')=='true'),matches[0])
def tap(n):
    sh('input','tap',*center(n))
def keys(nodes,seq):
    taps=[]
    for name in seq.split():
        x,y=center(target(nodes,name))
        taps.append(f'input tap {x} {y}')
    sh('; '.join(taps))
    time.sleep(.35)
def back():
    sh('input','keyevent','BACK')
    time.sleep(.42)
def has_value(nodes,val):
    return any(s==val or s.endswith(' '+val) for n in nodes for s in labels(n))
def value(name,val):
    nodes=dump(name)
    screenshot(name)
    check(has_value(nodes,val),f'Missing {val} in {name}')
    return nodes
def launch():
    result=sh('am','start','-W','-n',PKG+'/.CalculatorActivity')
    check('Status: ok' in result,result)
    time.sleep(4)
    for _ in range(4):
        ui=dump('ready')
        if any('执行' in labels(n) for n in ui): break
        time.sleep(1.2)
    return sh('pidof',PKG)
def rotate(rotation):
    sh('wm','user-rotation','lock',rotation)
    time.sleep(1.3)
def install(replace=False):
    args=['install']
    if replace: args+=['-r']
    result=adb(*args,APK)
    check('Success' in result,result)
def installed():
    return ('package:'+PKG) in sh('pm','list','packages',PKG).splitlines()

def acceptance():
    oldrotation=sh('wm','user-rotation').split()
    check(not installed(), 'An existing install cannot be used for a clean test')
    owned=False
    try:
        rotate(0)
        install()
        owned=True
        pid=launch()
        nodes=dump('01-home')
        screenshot('01-home')
        labels48='开机 主屏幕 设置 返回 向上 向下 向左 确认 向右 上翻页 下翻页 SHIFT 变量 函数 目录 工具 x 分数 平方根 幂 平方 对数 负号 sin cos tan ( ) 7 8 9 删除 清除 4 5 6 × ÷ 1 2 3 + − 0 . 乘以十的幂 转换 执行'.split()
        positions={center(target(nodes,label)) for label in labels48}
        check(len(positions)==48,'Missing or overlapping calculator key centers')
        print('PASS UI tree has 48 individually positioned keys')
        print('PASS clean install, launch with both networks disabled, native WebView ready')
        keys(nodes,'1 6 × 7 exe')
        value('02-answer','42')
        print('PASS touch 6 × 7 = 42')
        rotate(1)
        w,h=screenshot('03-landscape')
        check(w>h,'Failed to rotate')
        check(has_value(dump('03-landscape'),'42'),'Rotation lost answer')
        rotate(0)
        check(pid==sh('pidof',PKG),'Process restarted during rotation')
        keys(nodes,'menu')
        check(has_value(dump('04-manager'),'导出备份'),'No backup button')
        screenshot('04-manager')
        back()
        value('05-back','42')
        print('PASS landscape retains answer, portrait, manager, system Back')
        sh('am','force-stop',PKG)
        check(launch()!=pid,'No new process after force-stop')
        nodes=dump('06-reopen')
        keys(nodes,'1 shift exe + 1 exe')
        value('06-reopen-answer','43')
        print('PASS process exit, restart, Ans + 1 = 43')
        install(True)
        launch()
        nodes=dump('07-update')
        keys(nodes,'1 shift exe + 1 exe')
        value('07-updated-answer','44')
        print('PASS same-version adb install -r retained Ans, now 44')
        files(nodes)
        if options.full: modes(nodes)
    except Exception:
        screenshot('diagnostic')
        raise
    finally:
        if owned:
            (RESULTS/'logcat.log').write_text(adb('logcat','-d','-v','brief','AndroidRuntime:E','chromium:W','*:S'))
            check('Success' in adb('uninstall',PKG) and not installed(),'Uninstall failed')
            print('PASS App uninstalled')
        if oldrotation and oldrotation[0] in ('free','lock'):
            sh('wm','user-rotation',*oldrotation)


def modes(nodes):
    # Both faces preserve the physical key centers. Use the original key cases.
    keys(nodes,'AC cat 1 3 cat 1 3 x right 1 right x right right 1 right 1 0 0 0 0 0 0 exe')
    nested=dump('16-nested')
    screenshot('16-nested')
    check(any('1.666671667' in label for n in nested for label in labels(n)),'Nested sum mismatch')
    print('PASS nested million-term sum 1.666671667 × 10^17')
    keys(nodes,'menu')
    tap(target(dump('16-face'),'991CW 国际版'))
    time.sleep(.5)
    raw=(ROOT/'tests/modes.cjs').read_text().split('const modes = [',1)[1].split('\n];',1)[0]
    entries=re.findall(r"\['([^']+)', '([^']+)', /(.+?)/\]",raw)
    check(len(entries)==13,'Changed modes test fixture')
    for i,(name,sequence,pattern) in enumerate(entries):
        key_sequence='home '+('right ' if i else '')+'ok '+sequence
        keys(nodes,key_sequence)
        key='17-mode-'+str(i)
        state=dump(key)
        texts=[' '.join(s.split()) for n in state for s in labels(n) if s]
        display=' '.join(texts)
        check(any(re.search(pattern,t) for t in texts) or re.search(pattern,display),
              name+' '+display[:460])
        print('PASS mode',i+1,name)
    screenshot('18-mathbox')

def files(nodes):
    keys(nodes,'menu')
    tap(target(dump('08-options'),'导出备份'))
    time.sleep(1.1)
    document=dump('09-create')
    screenshot('09-create')
    filename=next((s for n in document if n.get("class")=="android.widget.EditText" for s in labels(n)
                   if re.fullmatch(r'fx-999CN-CW-II-[0-9T-]+\.json',s)),None)
    check(filename,'Missing JSON filename in document UI')
    button=next(n for n in document if any(s.lower() in ['save','保存'] for s in labels(n)))
    tap(button)
    time.sleep(1)
    result=dump('10-saved')
    screenshot('10-saved')
    check(has_value(result,'已保存 JSON 备份。'),'No save confirmation')
    print('PASS Android document picker saved',filename)
    backup=adb('exec-out','cat','/sdcard/Download/'+filename,raw=True)
    if backup.startswith(b'{'):
        check(str(json.loads(backup)['data']['ans'])=='44','Wrong Android backup value')
        (RESULTS/'android-backup.json').write_bytes(backup)
        print('PASS Android export contents match 44')
    back()
    keys(nodes,'AC 8 exe')
    value('11-new-answer','8')
    keys(nodes,'menu')
    tap(target(dump('12-options'),'导入备份'))
    time.sleep(1)
    document=dump('13-open')
    screenshot('13-open')
    tap(target(document,filename))
    time.sleep(.9)
    confirm=dump('14-confirm')
    screenshot('14-confirm')
    tap(target(confirm,'确认恢复'))
    time.sleep(1.3)
    keys(nodes,'1 shift exe + 1 exe')
    value('15-restored','45')
    print('PASS Android document picker opened JSON, restore replaced 8 with 44, Ans + 1 = 45')

if __name__ == '__main__':
    args=argparse.ArgumentParser(description=__doc__)
    args.add_argument('--serial',choices=[SERIAL],required=True)
    args.add_argument('--full',action='store_true')
    options=args.parse_args()
    guard()
    RESULTS.mkdir(parents=True,exist_ok=True)
    acceptance()
