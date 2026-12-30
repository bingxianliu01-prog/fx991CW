// Original 9 × 13 LCD alphabet. Regenerate with node tools/lcd-font.cjs.
// The Latin/math font uses original artwork. The separate Hanzi subset
// comes from the OFL-licensed masks in menu-han.json (see LICENSES.txt).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { brotliCompressSync } = require('node:zlib');
const assert = require('node:assert/strict');

// Each row is a nine-bit mask, from the top of the cell down.
const digits = [
  '07c 0fe 1c7 183 183 183 183 183 183 183 1c7 0fe 07c',
  '018 038 078 0d8 018 018 018 018 018 018 018 0ff 0ff',
  '07c 0fe 1c7 183 003 007 00e 01c 038 070 0e0 1ff 1ff',
  '07c 0fe 1c7 003 007 03e 03e 007 003 003 1c7 0fe 07c',
  '00e 01e 03e 036 066 0c6 186 186 1ff 1ff 006 006 006',
  '1ff 1ff 180 180 1fc 1fe 007 003 003 003 1c7 0fe 07c',
  '03c 07e 0e0 1c0 180 1fc 1fe 1c7 183 183 1c7 0fe 07c',
  '1ff 1ff 003 007 00e 01c 018 038 030 030 060 060 060',
  '07c 0fe 1c7 183 1c7 0fe 0fe 1c7 183 183 1c7 0fe 07c',
  '07c 0fe 1c7 183 183 1c7 0ff 07f 003 007 00e 0fc 078',
];
const minus = '000 000 000 000 000 1ff 1ff 000 000 000 000 000 000';
const alphabet = {
  ...digits,
  '.': '000 000 000 000 000 000 000 000 000 000 000 018 018',
  '+': '000 000 018 018 018 1ff 1ff 018 018 018 000 000 000',
  '-': minus,
  '−': minus,
  '×': '000 000 183 1c7 0ee 07c 038 07c 0ee 1c7 183 000 000',
  '÷': '000 018 018 000 000 1ff 1ff 000 000 018 018 000 000',
  '=': '000 000 000 1ff 1ff 000 000 000 1ff 1ff 000 000 000',
};
// The small HOME alphabet also forms the skeleton of the LCD's Latin
// letters. Read only the bit masks, never evaluate the application here.
const source = fs.readFileSync(path.join(__dirname, '..', 'calculator.js'), 'utf8');
const small = source.slice(source.indexOf('    Zo = {'), source.indexOf('  function Go('));
const latin = Object.fromEntries([...small.matchAll(/\b([A-Za-z]): "([0-9a-f]{14,16})"/g)].map(([,ch,bits])=>[ch,bits]));
Object.assign(latin, {
  J:'0702020212120c', K:'11121418141211', L:'1010101010101f', O:'0e11111111110e',
  P:'1e11111e101010', Q:'0e11111115120d', U:'1111111111110e', W:'1111111515150a',
  X:'11110a040a1111', Y:'11110a04040404', Z:'1f01020408101f',
  j:'020006020202120c', k:'10101214181412', w:'0000111115150a',
});
assert.equal(Object.keys(latin).length, 52, 'Missing Latin LCD masks');
for (const [ch, bits] of Object.entries(latin)) {
  const rows=bits.match(/../g).map(pair=>parseInt(pair,16));
  alphabet[ch]=Array.from({length:13},(_,i)=>{
    const mask = rows[Math.floor(i*rows.length/13)];
    const row = [4,4,3,3,2,1,1,0,0].map(n=>mask>>n&1).join('');
    return parseInt(row,2).toString(16).padStart(3,'0');
  }).join(' ');
}
// Fine diagonals and curved symbols need individual full-size rows.
Object.assign(alphabet, {
  '(': '00c 018 030 060 060 0c0 0c0 0c0 060 060 030 018 00c',
  ')': '060 030 018 00c 00c 006 006 006 00c 00c 018 030 060',
  '/': '003 003 006 006 00c 018 018 030 030 060 060 0c0 0c0',
  ',': '000 000 000 000 000 000 000 000 000 018 018 018 030',
  ':': '000 000 000 018 018 000 000 000 000 018 018 000 000',
  '!': '038 038 038 038 038 038 038 010 010 000 000 038 038',
  '<': '000 000 003 00f 03c 0f0 1c0 0f0 03c 00f 003 000 000',
  '>': '000 000 180 1e0 078 01e 007 01e 078 1e0 180 000 000',
  'π': '000 000 000 000 0ff 1ff 16c 06c 06c 06c 06c 0ce 0c7',
  'x': '000 000 000 000 0c7 1ee 13c 038 038 078 0ec 1ce 183',
  's': '000 000 000 000 07e 0ff 1c0 0f8 07e 00f 007 1fe 0fc',
  'c': '000 000 000 000 07c 0fe 1c7 180 180 180 1c7 0fe 07c',
  'o': '000 000 000 000 07c 0fe 1c7 183 183 183 1c7 0fe 07c',
  'n': '000 000 000 000 19c 1fe 1e7 1c3 183 183 183 183 183',
  'a': '000 000 000 000 0fc 0fe 007 07f 0ff 183 183 0ff 07b',
  't': '000 030 030 030 1fe 1fe 030 030 030 030 033 01f 00e',
  'e': '000 000 000 000 07c 0fe 187 1ff 1ff 180 1c3 0ff 07e',
  'y': '000 000 000 000 183 183 183 183 0ff 07f 003 0fe 0fc',
  'i': '038 038 000 000 078 078 018 018 018 018 018 07e 07e',
});
const hanzi = require('./menu-han.json').glyphs;
const decoded = source.replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
const missing = Array.from(new Set(decoded.match(/\p{Script=Han}/gu))).filter(k=>!hanzi[k]);
assert.equal(missing.length, 0, 'Refresh the bundled menu subset with tools/subset-han.py: '+missing.join(''));
build(alphabet, false);
build(hanzi, true);

function build(patterns, han) {
  const entries = Object.entries(patterns).sort(([a],[b]) => a.charCodeAt(0) - b.charCodeAt(0));
  const codes = entries.map(([key]) => key.charCodeAt(0));
  const bytes = (...items) => Buffer.from(items);
  const join = (...items) => Buffer.concat(items);
  const u16 = (...numbers) => bytes(...numbers.flatMap((v) => [v >>> 8, v]));
  const u32 = (...numbers) => bytes(...numbers.flatMap((v) => [v >>> 24, v >>> 16, v >>> 8, v]));
  const str = (text) => Buffer.from(text, 'ascii');
  const padded = (data) => join(data, Buffer.alloc((4 - data.length % 4) % 4));

  function glyph(pattern, advance) {
    const rows = pattern.split(' ').map((hex) => parseInt(hex, 16).toString(2).padStart(han ? 12 : 9, '0'));
    assert.ok(rows.length === (han ? 12 : 13) && rows.every((row) => row.length === (han ? 12 : 9)));
    const spans = [];
    rows.forEach((row, index) => {
      for (const match of row.matchAll(/1+/g)) {
        const dot = han ? 80 : 56;
        const x = han ? 20 + dot * match.index : advance / 2 - 252 + dot * match.index;
        const width = match[0].length * dot;
        const y = (han ? 9 - index : 12 - index) * dot;
        const upper = spans.find((r) => r.x === x && r.width === width && r.bottom === y + dot);
        if (upper) upper.bottom = y;
        else spans.push({ x, width, bottom: y, top: y + dot });
      }
    });
    const points = spans.flatMap(({ x, width, top, bottom }) =>
      [[x, bottom], [x, top], [x + width, top], [x + width, bottom]]);
    const axis = (n) => points.map((point) => point[n]);
    const min = (n) => Math.min(...axis(n));
    const max = (n) => Math.max(...axis(n));
    const deltas = (n) => u16(...axis(n).map((v, i, values) => v - (values[i - 1] || 0)));
    const data = padded(join(
      u16(spans.length, min(0), min(1), max(0), max(1)),
      u16(...spans.map((_, i) => 4 * i + 3)), u16(0),
      Buffer.alloc(points.length, 1), deltas(0), deltas(1),
    ));
    return { data, advance, bearing: min(0), contours: spans.length };
  }
  const glyphs = [
    han ? glyph('000 ffe 802 802 802 802 802 802 802 802 802 ffe', 1000) :
    glyph('1ff 101 101 101 101 101 101 101 101 101 101 101 1ff', 620),
    ...entries.map(([key, pattern]) => glyph(pattern, han ? 1000 : '.,:!'.includes(key) ? 300 : '()filij'.includes(key) ? 424 : 620)),
  ];
  const maxContours = Math.max(...glyphs.map((g) => g.contours));
  const offsets = [0];
  for (const g of glyphs) offsets.push(offsets.at(-1) + g.data.length);

  function names() {
    const strings = [];
    const records = [];
    let offset = 0;
    for (const [id, text] of han ? [
      [0, 'Copyright (c) 2022, TakWolf (https://takwolf.com).'],
      [1, 'CW Menu Han'], [2, 'Regular'], [3, 'CW Menu Han 1.0'], [4, 'CW Menu Han'],
      [5, 'Version 1.0'], [6, 'CWMenuHan'], [10, 'Modified subset of Fusion Pixel 12px Mono zh_Hans.'],
      [13, 'SIL Open Font License, Version 1.1'], [14, 'https://openfontlicense.org'],
    ] : [
      [1, 'CW Screen'], [2, 'SemiBold'], [3, 'CW Screen 1.1'], [4, 'CW Screen SemiBold'],
      [5, 'Version 1.1'], [6, 'CWScreen-SemiBold'],
    ]) {
      const value = Buffer.from(text, 'utf16le').swap16();
      records.push(u16(3, 1, 0x409, id, value.length, offset));
      strings.push(value);
      offset += value.length;
    }
    return join(u16(0, records.length, 6 + 12 * records.length), ...records, ...strings);
  }
  function searchRange(n, unit) {
    const exponent = Math.floor(Math.log2(n));
    const range = unit * 2 ** exponent;
    return u16(range, exponent, unit * n - range);
  }
  function cmap() {
    const segments = codes.concat(0xffff);
    const n = segments.length;
    return join(
      u16(0, 1, 3, 1), u32(12), u16(4, 16 + 8 * n, 0, 2 * n), searchRange(n, 2),
      u16(...segments, 0, ...segments),
      u16(...codes.map((v, i) => i + 1 - v), 1), Buffer.alloc(2 * n),
    );
  }
  const tables = {
    'OS/2': join(
      u16(4, han ? 1000 : 600, han ? 400 : 600, 5, 0, 650, 600, 0, 80, 650, 600, 0, 320, 85, 330, 0),
      Buffer.alloc(10), han ? u32(0, 1 << 27, 0, 0) : u32(3, 1 << 6, 0, 0), str('CWSC'),
      u16(0, codes[0], codes.at(-1), 840, -160, 0, 840, 160), u32(han ? 1 << 18 : 1, 0),
      u16(540, 728, 0, 32, 1),
    ),
    cmap: cmap(),
    glyf: join(...glyphs.map((g) => g.data)),
    head: join(u32(65536, 65536, 0, 0x5f0f3cf5), u16(3, 1000), u32(0, 3800000000, 0, 3800000000),
      han ? u16(20, -160, 980, 800, 0, 8, 2, 1, 0) : u16(58, 0, 562, 728, 0, 8, 2, 1, 0)),
    hhea: join(u32(65536), u16(840, -160, 0, ...(han ? [1000,20,20,980] : [620,58,58,562]), 1, 0, 0, 0, 0, 0, 0, 0, glyphs.length)),
    hmtx: join(...glyphs.map((g) => u16(g.advance, g.bearing))),
    loca: u32(...offsets),
    maxp: join(u32(65536), u16(glyphs.length, maxContours * 4, maxContours, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)),
    name: names(),
    post: join(u32(0x30000, 0), u16(-80, 55), Buffer.alloc(20)),
  };
  const records = Object.entries(tables);
  let size = 12 + 16 * records.length;
  function checksum(buf) {
    let value = 0;
    for (let i = 0; i < buf.length; i += 4) value = (value + buf.readUInt32BE(i)) >>> 0;
    return value;
  }
  const directory = records.map(([tag, data]) => {
    const record = join(str(tag), u32(checksum(padded(data)), size, data.length));
    size += padded(data).length;
    return record;
  });
  const sfnt = join(u32(65536), u16(records.length), searchRange(records.length, 16),
    ...directory, ...Object.values(tables).map(padded));
  tables.head.writeUInt32BE((0xb1b0afba - checksum(sfnt)) >>> 0, 8);

  // WOFF2 with null transforms (version 3 for glyf and loca) and Brotli.
  function base128(length) {
    const octets = [length & 127];
    while ((length >>>= 7)) octets.unshift(128 | (length & 127));
    return bytes(...octets);
  }
  const ids = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca'];
  const woffDir = join(...records.map(([tag, data]) =>
    join(bytes(ids.indexOf(tag) | (['glyf', 'loca'].includes(tag) ? 192 : 0)), base128(data.length))));
  const compressed = brotliCompressSync(join(...Object.values(tables)));
  const body = padded(join(woffDir, compressed));
  const header = join(str('wOF2'), u32(65536, 48 + body.length), u16(records.length, 0),
    u32(size, compressed.length), u16(1, 0), Buffer.alloc(20));
  const out = path.join(__dirname, '..', 'fonts', han ? 'menu-han.woff2' : 'lcd.woff2');
  fs.writeFileSync(out, join(header, body));
  console.log(han ? 'CW Menu Han:' : 'CW Screen:', codes.length, 'characters,', 48 + body.length, 'bytes');
}
