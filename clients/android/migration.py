"""Import a fresh offline PWA download through the Android system picker,
then export it and compare all stored data. Disposable test AVD only."""
import argparse
import json
import re
import time
import sys
import uuid

sys.dont_write_bytecode = True
import emulator as em


def migration():
    em.guard()
    em.check(not em.installed(), 'Use a fresh isolated emulator')
    em.RESULTS = em.ROOT / 'test-results/android/migration'
    em.RESULTS.mkdir(parents=True, exist_ok=True)
    original = em.ROOT / 'test-results/clients/pwa.json'
    source = json.loads(original.read_text())
    em.check(str(source['data']['ans']) == '321', 'Run node tests/migration.cjs')
    name = 'pwa-' + uuid.uuid4().hex[:6] + '.json'
    em.adb('push', original, '/sdcard/Download/'+name)
    em.sh('am','broadcast','-a','android.intent.action.MEDIA_SCANNER_SCAN_FILE',
          '-d','file:///sdcard/Download/'+name)
    em.install()
    try:
        em.launch()
        nodes = em.dump('initial')
        em.keys(nodes,'menu')
        em.tap(em.target(em.dump('options'),'导入备份'))
        time.sleep(1)
        doc=em.dump('import')
        em.screenshot('import')
        em.tap(em.target(doc,name))
        time.sleep(1)
        confirm=em.dump('confirm')
        em.screenshot('confirm')
        em.tap(em.target(confirm,'确认恢复'))
        time.sleep(2)
        em.sh('am','force-stop',em.PKG)
        em.launch()
        em.keys(nodes,'menu')
        em.tap(em.target(em.dump('restored'),'导出备份'))
        time.sleep(1.1)
        doc=em.dump('export')
        saved=next(s for n in doc if n.get('class')=='android.widget.EditText' for s in em.labels(n) if re.fullmatch(r'fx-999CN-CW-II-[0-9T-]+\.json',s))
        em.tap(next(n for n in doc if any(s.lower() in ['save','保存'] for s in em.labels(n))))
        time.sleep(1)
        em.check(em.has_value(em.dump('saved'),'已保存 JSON 备份。'),'Save failed')
        after=json.loads(em.adb('exec-out','cat','/sdcard/Download/'+saved,raw=True))
        em.check(source==after,'Changed fields '+str([k for k in source['data'] if source['data'][k]!=after['data'].get(k)]))
        print('PASS offline PWA export → Android native picker → process restart → export, all fields equal,',
              len(after['data']['history']),'records, A=26, MatA, VctA, spreadsheet, stats, Ans=321')
        em.back()
        em.keys(nodes,'1 shift exe + 1 exe')
        em.value('recalled','322')
        print('PASS imported Ans + 1 = 322')
    finally:
        em.check('Success' in em.adb('uninstall',em.PKG) and not em.installed(),'Uninstall failed')
        print('PASS test APK uninstalled')


if __name__ == '__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--serial',choices=[em.SERIAL],required=True)
    cli.parse_args()
    migration()
