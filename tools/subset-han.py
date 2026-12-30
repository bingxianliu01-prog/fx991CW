"""Optional refresh of the bundled 12 x 12 LCD Hanzi masks. Reads a local, pinned
Fusion Pixel BDF archive. Normal font regeneration needs no download.
"""
from pathlib import Path
import hashlib
import json
import re
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
digest = 'bbf8efa39f165dee5e52ed1c2ccc21f7d7d32dd6e536190cba55065220b2c0a5'
source = 'https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10'
archive = Path(sys.argv[1])
if hashlib.sha256(archive.read_bytes()).hexdigest() != digest:
    raise ValueError('Expected fusion-pixel-font-12px-monospaced-bdf-v2026.11.10.zip')
text = (root / 'calculator.js').read_text()
decoded = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m[1],16)), text)
wanted = set(re.findall(r'[\u3400-\u4dbf\u4e00-\u9fff]', decoded))
chars = {}
with zipfile.ZipFile(archive) as z:
    raw = z.read('fusion-pixel-12px-monospaced-zh_hans.bdf').decode()
    for parts in raw.split('STARTCHAR ')[1:]:
        code = int(re.search(r'ENCODING (\d+)', parts)[1])
        if chr(code) not in wanted:
            continue
        width, height, left, bottom = map(int, re.search(r'BBX ([^\n]+)', parts)[1].split())
        lines = parts.split('BITMAP\n',1)[1].split('ENDCHAR',1)[0].splitlines()
        top = 10 - bottom - height
        if len(lines) != height or left < 0 or width+left>12 or top<0 or top+height>12:
            raise ValueError(f'Bad box at U+{code:04X}')
        rows = [0] * 12
        for i, row in enumerate(lines):
            value = int(row,16) >> (len(row) * 4 - width)
            rows[top+i] = value << (12 - left - width)
        chars[chr(code)] = ' '.join(f'{row:03x}' for row in rows)
    if set(chars) != wanted:
        raise ValueError('Missing Hanzi: '+str(wanted-set(chars)))
    pack = {'source':source, 'license':'SIL OFL 1.1 (see LICENSES.txt)', 'glyphs':dict(sorted(chars.items()))}
    (root / 'tools' / 'menu-han.json').write_text(json.dumps(pack,ensure_ascii=False,indent=2)+'\n')
    label = 'CW Menu Han — fonts/menu-han.woff2 and tools/menu-han.json'
    licenses = root / 'LICENSES.txt'
    notices = licenses.read_text().partition(label)[0].rstrip()+'\n\n'+label+'\n'
    notices += 'A renamed, repackaged subset of Fusion Pixel 12px Mono zh_Hans, distributed under SIL OFL 1.1.\n'
    notices += source+'\n'
    for name in z.namelist():
        if name.endswith('.txt'):
            notices += '\n'+name+'\n'+z.read(name).decode('utf-8-sig').strip()+'\n'
    licenses.write_text(notices)
print(len(chars),'Hanzi, full static LCD character inventory')
