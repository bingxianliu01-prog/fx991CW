"""APK structure, signing, DEX, asset parity and JVM transfer tests."""
from pathlib import Path
import re
import sys
import tempfile
import zipfile

sys.dont_write_bytecode = True
from build import ASSETS, PREFIX, ROOT, HERE, CODE, VERSION, RESULTS, asset_list, files, run, tool

def test(apk):
    if not __debug__:
        raise RuntimeError("Run without -O so assertions execute.")
    RESULTS.mkdir(parents=True, exist_ok=True)
    print(apk.name, apk.stat().st_size, 'bytes', flush=True)
    run(tool('zipalign'), '-c', '4', apk)
    if not apk.name.endswith('-unsigned.apk'):
        verdict = run(tool('apksigner'), 'verify', '--verbose', '--min-sdk-version', '28', apk, capture=True)
        assert 'Verified using v3 scheme (APK Signature Scheme v3): true' in verdict
        assert 'Number of signers: 1' in verdict
        print('PASS APK v3 signature for API >=28, single signer, alignment')
    else:
        print('Unsigned build. Signature not tested. Alignment passed.')
    badge = run(tool('aapt2'),'dump','badging',apk,capture=True)
    assert f"package: name='io.cwcalc.offline' versionCode='{CODE}' versionName='{VERSION}'" in badge
    assert "minSdkVersion:'28'" in badge and "targetSdkVersion:'36'" in badge
    assert "launchable-activity: name='io.cwcalc.offline.CalculatorActivity'" in badge
    manifest = run(tool('aapt2'),'dump','xmltree','--file','AndroidManifest.xml',apk,capture=True)
    for part in ['uses-permission','uses-library','android.permission.','android.intent.action.VIEW']:
        assert part not in manifest
    assert re.search(r'allowBackup\([^)]+\)=false',manifest)
    assert re.search(r'usesCleartextTraffic\([^)]+\)=false',manifest)
    assert 'debuggable(' not in manifest
    assert 'resizeableActivity' in manifest and manifest.count('E: activity (') == 1
    print('PASS manifest, launcher, version, no permissions, no exported deep links, no debug')
    with tempfile.TemporaryDirectory(dir=RESULTS) as tmp:
        temp = Path(tmp)
        with zipfile.ZipFile(apk) as z:
            assert z.testzip() is None and len(z.namelist()) == len(set(z.namelist()))
            expected = {'assets/'+entry for entry in files()}
            present = {entry for entry in z.namelist() if entry.startswith('assets/')}
            assert present == expected
            for entry in files():
                assert z.read('assets/'+entry) == (ASSETS/entry).read_bytes(), entry
            for entry in ['calculator.js','calculator.css','data.js','app.js']:
                assert z.read('assets/'+entry) == (ROOT/entry).read_bytes(), entry
            for entry in z.namelist():
                assert entry.startswith(('assets/','META-INF/','res/')) or entry in {
                    'resources.arsc','classes.dex','AndroidManifest.xml'}, entry
            dex = z.read('classes.dex')
            assert b'com/google/android/gms' not in dex
            assert b'https://appassets.androidplatform.net/index.html' in dex
            assert b'fxNative' in dex and b'JavascriptInterface' in dex
            (temp/'classes.dex').write_bytes(dex)
        summary = run(tool('dexdump'), temp/'classes.dex',capture=True)
        assert 'Lio/cwcalc/offline/CalculatorActivity;' in summary
        assert 'Lio/cwcalc/offline/LocalWeb;' in summary
        print('PASS DEX, WebView bridge, GMS-free, native-library-free, shared files equal:', len(expected),
              flush=True)
        asset_list(temp/'AssetList.java')
        run('javac','-encoding','UTF-8','-d',temp,HERE/'src/io/cwcalc/offline/BackupIO.java',
            HERE/'tests/AndroidChecks.java',temp/'AssetList.java')
        run('java','-ea','-cp',temp,'io.cwcalc.offline.AndroidChecks',*files())
    print('Package and JVM checks only. Android OS runtime requires a device or AVD.')

if __name__ == '__main__':
    test(Path(sys.argv[1]) if len(sys.argv)>1 else Path(str(PREFIX)+'-test.apk'))
