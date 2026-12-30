"""Package the common web build into a self-contained Android APK (no Gradle downloads)."""
import argparse
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ASSETS = ROOT / 'build/client-web'
RESULTS = ROOT / 'test-results/android'
PRIVATE = ROOT / '.signing/android'
VERSION = json.loads((ROOT / 'package.json').read_text())['version']
major, minor, patch = map(int, VERSION.split('.'))
if not (0 <= minor <= 99 and 0 <= patch <= 99):
    raise SystemExit('Use two digits or less per minor/patch field.')
CODE = major * 10000 + minor * 100 + patch
PREFIX = ROOT / 'packages' / ('fx-999CN-CW-II-Android-v' + VERSION)
MIME = {'.js':'application/javascript', '.html':'text/html', '.css':'text/css',
        '.woff2':'font/woff2', '.png':'image/png', '.svg':'image/svg+xml', '.txt':'text/plain'}

def locate_sdk():
    configured = os.environ.get('ANDROID_HOME') or os.environ.get('ANDROID_SDK_ROOT')
    candidates = [Path(configured)] if configured else [
        Path.home()/'Library/Android/sdk', Path.home()/'Android/Sdk',
        Path.home()/'AppData/Local/Android/Sdk',
        *sorted(Path('/Applications/Unity/Hub/Editor').glob('*/PlaybackEngines/AndroidPlayer/SDK'), reverse=True)]
    for sdk in candidates:
        if (sdk/'platforms/android-36/android.jar').is_file() and (sdk/'build-tools/36.0.0').is_dir():
            return sdk
    raise SystemExit('Set ANDROID_HOME to an Android SDK with platforms;android-36 and build-tools;36.0.0.')

SDK = locate_sdk()
PLATFORM = SDK / 'platforms/android-36/android.jar'
TOOLS = SDK / 'build-tools/36.0.0'
ENV = os.environ.copy()
if not ENV.get('JAVA_HOME') and sys.platform == 'darwin':
    home = subprocess.run(['/usr/libexec/java_home','-v','21'], capture_output=True, text=True)
    if home.returncode == 0:
        ENV['JAVA_HOME'] = home.stdout.strip()
if ENV.get('JAVA_HOME'):
    ENV['PATH'] = str(Path(ENV['JAVA_HOME'])/'bin') + os.pathsep + ENV['PATH']

def tool(name):
    result = shutil.which(name, path=str(TOOLS))
    if not result:
        raise SystemExit(f'Missing {name} in Build Tools 36.0.0')
    return result

def run(*args, capture=False):
    return subprocess.run([str(a) for a in args], text=True, env=ENV, check=True,
                          stdout=subprocess.PIPE if capture else None).stdout

def files():
    names = [p.relative_to(ASSETS).as_posix() for p in ASSETS.rglob('*') if p.is_file()]
    if not {'index.html','client.js','data.js','calculator.js','app.js'}.issubset(names):
        raise SystemExit('Build the shared client-web assets before packaging.')
    for name in names:
        if (not re.fullmatch(r'[a-zA-Z0-9_.-]+(?:/[a-zA-Z0-9_.-]+)*', name)
                or Path(name).suffix not in MIME or (ASSETS/name).is_symlink()):
            raise SystemExit(f'Unexpected client asset: {name}')
    return sorted(names)

def asset_list(path):
    lines = ['package io.cwcalc.offline;', 'final class AssetList {',
             '  static String type(String path) {', '    switch (path) {']
    for name in files():
        lines.append(f'      case "{name}": return "{MIME[Path(name).suffix]}";')
    lines += ['      default: return null;', '    }', '  }', '}']
    path.write_text('\n'.join(lines) + '\n')

def test_identity():
    # This identity is local to this project. Never use ~/.android/debug.keystore.
    previous = os.umask(0o077)
    try:
        if PRIVATE.is_symlink() or PRIVATE.parent.is_symlink():
            raise SystemExit('Unsafe signing directory')
        PRIVATE.mkdir(mode=0o700, parents=True, exist_ok=True)
        p12, password = PRIVATE/'test.p12', PRIVATE/'pass'
        if not p12.exists() and not password.exists():
            with password.open('x') as f:
                f.write(secrets.token_hex(32) + '\n')
            run('keytool','-genkeypair','-keystore',p12,'-storetype','PKCS12','-alias','local-test',
                '-storepass:file',password,'-keyalg','RSA','-keysize','3072','-validity','10000',
                '-dname','CN=CW Calculator Local Test','-noprompt')
        if any(x.is_symlink() or not x.is_file() for x in (p12, password)):
            raise SystemExit('Local test key is incomplete. Restore it before signing an update.')
        if os.name == 'posix' and any(x.stat().st_mode & 0o077 for x in (PRIVATE, p12, password)):
            raise SystemExit('Local test key directory and files must be private.')
        return p12, password
    finally:
        os.umask(previous)

def package(signed):
    RESULTS.mkdir(parents=True, exist_ok=True)
    PREFIX.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=RESULTS) as tmp:
        work = Path(tmp)
        res = work/'res'
        shutil.copytree(HERE/'res',res)
        (res/'drawable-nodpi').mkdir()
        shutil.copyfile(ASSETS/'icons/maskable-512.png',res/'drawable-nodpi/plate.png')
        generated = work/'generated'
        generated.mkdir()
        asset_list(generated/'AssetList.java')
        run(tool('aapt2'),'compile','--dir',res,'-o',work/'res.zip')
        run(tool('aapt2'),'link','-o',work/'base.apk','--manifest',HERE/'AndroidManifest.xml',
            '--version-code',CODE,'--version-name',VERSION,'--java',generated,
            '-I',PLATFORM,'-A',ASSETS,work/'res.zip')
        classes = work/'classes'
        classes.mkdir()
        run('javac','-source','8','-target','8','-Xlint:-options','-encoding','UTF-8','-bootclasspath',
            str(PLATFORM) + os.pathsep + str(TOOLS/'core-lambda-stubs.jar'),'-d',classes,*sorted((HERE/'src').rglob('*.java')),*sorted(generated.rglob('*.java')))
        run(tool('d8'),'--release','--min-api','28','--lib',PLATFORM,'--output',work,
            *sorted(classes.rglob('*.class')))
        with ZipFile(work/'base.apk','a') as archive:
            archive.writestr(ZipInfo('classes.dex'),(work/'classes.dex').read_bytes(),compress_type=ZIP_DEFLATED)
        target = work/'aligned.apk'
        run(tool('zipalign'),'-f','4',work/'base.apk',target)
        if signed:
            p12, password = test_identity()
            run(tool('apksigner'),'sign','--ks',p12,'--ks-key-alias','local-test',
                '--ks-pass','file:'+str(password),'--v4-signing-enabled','false',
                '--out',work/'signed.apk',target)
            target = work/'signed.apk'
            run(tool('apksigner'),'verify','--verbose',target)
        run(tool('zipalign'),'-c','4',target)
        output = Path(str(PREFIX) + ('-test.apk' if signed else '-unsigned.apk'))
        target.replace(output)
        print(output.relative_to(ROOT), output.stat().st_size, 'bytes, versionCode', CODE)
        return output

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--test-sign',action='store_true',help='Opt in to signing with a project-local test key.')
    package(parser.parse_args().test_sign)
