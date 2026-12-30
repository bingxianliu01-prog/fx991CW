"""Offline staging for ONE externally reviewed installer. Does not sign or upload."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import zipfile

names={'Android':'Android-v{}.apk','Windows':'Windows-x64-v{}-Setup.exe',
       'macOS':'macOS-universal-v{}.dmg','iOS':'iOS-v{}.ipa'}
root=Path(__file__).resolve().parents[1]

def digest(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for block in iter(lambda:f.read(1024*1024),b''):
            h.update(block)
    return h.hexdigest()

def stage(platform,asset,review):
    version=json.loads((root/'package.json').read_text())['version']
    if not re.fullmatch(r'\d+\.\d+\.\d+',version):
        raise ValueError('Invalid release version')
    manifest=json.loads((root/'build/release/release.json').read_text())
    if manifest['version']!=version or manifest['calculatorSha256']!=digest(root/'calculator.js'):
        raise ValueError('Run verification and prepare the matching web release first')
    report=json.loads(review.read_text())
    if report.get('tag')!='v'+version or report.get('platform')!=platform or report.get('build')!=manifest['build']:
        raise ValueError('Unexpected version, platform or core build')
    if not all(report.get(field) is True for field in ['signatureVerified','deviceTested','approvedForDistribution']):
        raise ValueError('Missing external signature, device or distribution review')
    expected='fx-999CN-CW-II-'+names[platform].format(version)
    if asset.is_symlink() or not asset.is_file() or asset.name!=expected or not 1024<asset.stat().st_size<2**31:
        raise ValueError('Expected an ordinary release file named '+expected)
    filehash=digest(asset)
    if report.get('sha256')!=filehash or report.get('calculatorSha256')!=manifest['calculatorSha256']:
        raise ValueError('Review must match the exact file and calculator core')
    if platform in ('Android','iOS'):
        with zipfile.ZipFile(asset) as z:
            matches=[n for n in z.namelist() if
                     (platform=='Android' and n=='assets/calculator.js') or
                     (platform=='iOS' and re.fullmatch(r'Payload/[^/]+\.app/client-web/calculator\.js',n))]
            if len(matches)!=1 or hashlib.sha256(z.read(matches[0])).hexdigest()!=manifest['calculatorSha256']:
                raise ValueError('Unexpected embedded core')
    # Windows/macOS payload and code signature checks belong to their native
    # build pipelines. This script verifies the signed-off file's digest only.
    out=root/'build/native-release'/('v'+version)/platform
    out.mkdir(parents=True,exist_ok=False)
    copy=out/asset.name
    shutil.copyfile(asset,copy)
    if digest(copy)!=filehash:
        raise ValueError('Copy changed during staging')
    (out/f'SHA256SUMS-{platform}.txt').write_text(filehash+'  '+copy.name+'\n')
    print('Local files only:',out.relative_to(root),'tag',manifest['tag'])

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('platform',choices=names)
    p.add_argument('asset',type=Path)
    p.add_argument('review',type=Path)
    a=p.parse_args()
    stage(a.platform,a.asset,a.review)
