"""Stage only the checked web artifact. No network, credentials or signing access."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import zipfile

root = Path(__file__).resolve().parents[1]

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def make(tag=None):
    version = json.loads((root/'package.json').read_text())['version']
    lock = json.loads((root/'package-lock.json').read_text())
    if not re.fullmatch(r'\d+\.\d+\.\d+', version) or (tag is not None and tag != 'v'+version):
        raise ValueError('Expected release tag v'+version)
    if not lock['version'] == lock['packages']['']['version'] == version:
        raise ValueError('Lock version mismatch')
    notes = (root/'CHANGELOG.md').read_text().split('\n## ')
    matches = [section for section in notes[1:] if section.split()[0] == version]
    if len(matches)!=1 or not matches[0].partition('\n')[2].strip():
        raise ValueError('One CHANGELOG heading required: ## '+version)
    subprocess.run(['python3','tools/package.py','--app-only'],check=True,cwd=root)
    worker = (root/'sw.js').read_text()
    build = re.search(r'^const BUILD = "([0-9a-f]+)";',worker,re.M)[1]
    web = root/'build/client-web'
    manifest = json.loads(re.search(r'^const ASSETS = (\{[^;]+\});',worker,re.M)[1])
    for file, check in manifest.items():
        if file not in ('index.html','manifest.webmanifest') and sha(web/file)!=check:
            raise ValueError('Shared client file differs: '+file)
    if ('data-version="'+version+'"') not in (web/'index.html').read_text() or sha(web/'client.js')!=sha(root/'clients/shared/client.js'):
        raise ValueError('Outdated client shell')
    app=root/'packages'/f'fx-999CN-CW-II-PWA-v{version}.zip'
    with zipfile.ZipFile(app) as z:
        if set(z.namelist())!=set(manifest)|{'sw.js','.nojekyll'} or z.testzip():
            raise ValueError('Deployment ZIP inventory mismatch')
    out=root/'build/release'
    if out.is_symlink():
        raise ValueError('Release destination must be a local directory')
    out.mkdir(exist_ok=True)
    record=out/'release.json'
    checksum=out/'SHA256SUMS.txt'
    description=out/'notes.md'
    allowed={description,checksum,record,out/app.name}
    if any(p not in allowed or p.is_symlink() or not p.is_file() for p in out.iterdir()):
        raise ValueError('Use a clean build/release directory')
    shutil.copyfile(app,out/app.name)
    data={'tag':'v'+version,'version':version,'build':build,
          'calculatorSha256':manifest['calculator.js'],'precacheCount':len(manifest),
          'assets':[{'name':app.name,'sha256':sha(app),'bytes':app.stat().st_size}],
          'native':{'channel':'separate-review','platforms':['Android','Windows','macOS','iOS']}}
    record.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    checksum.write_text(''.join(sha(p)+'  '+p.name+'\n' for p in [out/app.name,record]))
    description.write_text('## '+matches[0].strip()+'\n\n' +
        'PWA 和原生客户端共用计算引擎。网站部署请解压 PWA 文件，更新或更换网址前先导出 JSON 备份。\n\n' +
        '构建标识 '+build+'，预缓存 '+str(len(manifest))+' 项。安装包按平台独立验证，测试签名包和未签名构建不随本次网页发布自动上传。\n')
    print('Staged',data['tag'],build,app.name,sha(app))
    return data

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--tag',help='Require an exact vX.Y.Z match')
    make(parser.parse_args().tag)
