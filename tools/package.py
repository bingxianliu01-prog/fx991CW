"""Build ZIPs from a verified dist/ and optionally bundle the source and reports."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import zipfile

subprocess.run(['node', 'tools/release.cjs', '--check'], check=True)
files = json.loads(subprocess.check_output(
    ['node', '-p', 'JSON.stringify(require("./tools/release.cjs").files)']))
runtime = [Path(n) for n in [*files, 'sw.js', '.nojekyll']]
version = json.loads(Path('package.json').read_text())['version']
out = Path('packages')
out.mkdir(exist_ok=True)
app = out / f'fx-999CN-CW-II-PWA-v{version}.zip'
source = out / f'fx-999CN-CW-II-source-v{version}.zip'
# Pages publishes this whole directory. Reject unexpected files and links,
# including hidden leftovers, before creating an artifact.
dist = Path('dist')
contents = list(dist.rglob('*'))
if dist.is_symlink() or any(p.is_symlink() for p in contents):
    raise ValueError('Links are not allowed in dist/')
actual = {p.relative_to(dist) for p in contents if p.is_file()}
if actual != set(runtime):
    raise ValueError(f'Unexpected or missing dist files: {actual ^ set(runtime)}')
for p in runtime:
    if p.read_bytes() != (Path('dist') / p).read_bytes():
        raise ValueError(f'Run npm run release to refresh {p}')

def build(archive, entries):
    with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p in sorted(set(entries)):
            # Stable timestamps make a rebuild with the same tools reproducible.
            item = zipfile.ZipInfo(p.as_posix())
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, p.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(archive) as z:
        if z.testzip() or any(z.read(p.as_posix()) != p.read_bytes() for p in entries):
            raise ValueError(f'Archive validation failed for {archive}')
        print(archive, len(z.namelist()), archive.stat().st_size, 'OK')

build(app, runtime)
if '--app-only' not in sys.argv:
    entries = [*runtime, Path('README.md'), Path('CHANGELOG.md'), Path('package.json'),
               Path('package-lock.json'), Path('.gitignore'), Path('.gitattributes'),
               Path('tests/baseline.json'), Path('tools/menu-han.json')]
    for pattern in ['tools/*.cjs', 'tools/*.py', 'tests/*.cjs', 'tests/apple-native.js', 'docs/*.md',
                    'docs/images/*.png', '.github/workflows/*.yml', '.github/ISSUE_TEMPLATE/*.md']:
        entries.extend(p for p in Path('.').glob(pattern) if not p.name.startswith('.'))
    if any(p.is_symlink() for p in entries):
        raise ValueError('Links are not allowed in source archives')
    entries.extend([Path('CLIENTS.md'), Path('DEVICE-CHECKLIST.md')])
    extensions = {'.cjs', '.js', '.py', '.md', '.xml', '.java', '.swift', '.plist', '.xcconfig', '.pbxproj', '.nsi'}
    for p in Path('clients').rglob('*'):
        if p.suffix in extensions and p.is_file() and not p.is_symlink() and not any(
            x.startswith('.') or x in {'node_modules','__pycache__','xcuserdata','build'} for x in p.parts):
            entries.append(p)
    build(source, entries)
    targets = [app, source]
    if '--clients' in sys.argv:
        targets.extend(out / ('fx-999CN-CW-II-' + name.format(v=version)) for name in [
            'Android-v{v}-test.apk', 'macOS-universal-v{v}.dmg', 'Windows-x64-v{v}-Setup.exe',
            'iOS-simulator-v{v}.zip', 'iOS-device-unsigned-v{v}.zip'])
        root = Path('build/client-web')
        embedded = {p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob('*') if p.is_file()}
        if not embedded or embedded.get('calculator.js') != Path('calculator.js').read_bytes():
            raise ValueError('Stale client assets')
        for package, prefix in [(targets[2], 'assets/'), (targets[5], 'Calculator.app/client-web/'),
                                (targets[6], 'Calculator.app/client-web/')]:
            with zipfile.ZipFile(package) as z:
                if z.testzip() or any(z.read(prefix+f) != data for f,data in embedded.items()):
                    raise ValueError(f'Asset mismatch in {package}')
        # The native build scripts separately verify the DMG and NSIS payloads.
        for package in targets:
            if not package.is_file() or package.stat().st_size < 1024:
                raise ValueError(f'Incomplete artifact: {package}')
    checksums = ''.join(hashlib.sha256(p.read_bytes()).hexdigest() + '  ' + p.name + '\n'
                        for p in targets)
    (out / f'SHA256SUMS-v{version}.txt').write_text(checksums)
    print(checksums)
