// Exercise the production variable menu, evaluator, and persisted schema.
// Usage: node tests/mem310.cjs [path to unpacked release]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = process.argv[2] || '.';
const data = fs.readFileSync(path.join(dir, 'data.js'), 'utf8');
const code = fs.readFileSync(path.join(dir, 'calculator.js'), 'utf8');
const start = code.indexOf('  Gt();');
assert.ok(start > 0);
const memory = new Map();
const localStorage = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => memory.set(key, value),
};
function openCalculator() {
  const ctx = vm.createContext({
    URL, Event, structuredClone, localStorage,
    location: { href: 'http://localhost/fx/' },
    document: { querySelector() { return {}; } },
    window: { addEventListener() {}, dispatchEvent() {} },
  });
  vm.runInContext(data, ctx);
  vm.runInContext(code.slice(0, start) + [
    'yn();',
    'globalThis.press = sequence => {',
    '  for (const key of sequence.split(" ")) cr(key);',
    '  const encoded = window.calculatorData.backup();',
    '  window.calculatorData.parse(encoded);',
    '  return { label: I.items?.[I.idx]?.[0], locked: I.locked, result: I.result?.toString(),',
    '    entry: I.ed?.text, base: dr, state: structuredClone(JSON.parse(encoded).data) };',
    '};',
    '})();',
  ].join('\n'), ctx);
  const api = ctx.window.calculatorData;
  assert.equal(api.warning, '');
  return { press: ctx.press, api };
}

let {press, api} = openCalculator();
const delta = 'shift 4 − 1 exp 1 6 exe';
assert.equal(press('1 1 exp 1 6 + 1 catalog 9 2 exe').state.mem.A, '10000000000000001');
assert.equal(press('AC ' + delta).result, '1');
assert.equal(press('AC 1 exp 1 6 + 1 catalog 9 2 catalog 9 1 ' + delta + ' exe').result, '1');
assert.equal(press('AC 1 exp 1 6 + 3 exe variable ok 1 AC ' + delta).result, '3');
assert.equal(press('AC variable 1 exp 1 6 + 5 exe AC ' + delta).result, '5');
assert.equal(press('AC 4 2 exe variable down ok 1').state.mem.B, 42);
console.log('PASS exact decimal assignment, menu edit, direct entry and multistatement');

const complex = {re: 2, im: 3};
assert.deepEqual(press('home 8 2 + 3 shift 9 exe variable down ok 1').state.mem.B, complex);
assert.equal(press('variable down').label, 'B = 2+3i');
assert.deepEqual(press('AC shift 5 × shift 5 exe').state.ans, {re: -5, im: 12});
assert.deepEqual(press('AC 2 + 3 shift 9 catalog 0 4 exe').state.mem.C, complex);
assert.deepEqual(press('AC variable down down 2 − 3 shift 9 exe').state.mem.C, {re: 2, im: -3});
assert.equal(press('AC shift 5 × shift 6 exe').result, '13');
assert.throws(() => press('home 1 shift 5 exe'), /Math ERROR/);
assert.equal(press('home 1 3 + 5 exe').result, '8');
console.log('PASS complex assignment, list, recall, direct entry and real-mode isolation');

const text = api.backup();
assert.ok(api.restore(api.parse(text)));
({press, api} = openCalculator());
assert.equal(press('1 ' + delta).result, '5');
assert.deepEqual(press('home 8 shift 5 exe').state.ans, complex);
const baseline = JSON.parse(text);
const legacy = { cfg: baseline.data.cfg, defs: {}, mem: {} };
for (const name of Object.keys(baseline.data.mem)) legacy.mem[name] = name === 'A' ? 42 : 0;
assert.equal(api.parse(JSON.stringify(legacy)).mem.A, 42);
for (const invalid of [null, [], [1,2], {}, {re:1,im:'2'}, {re:1,im:1,junk:1}, '1+2', '1e999', '1e100']) {
  const bad = JSON.parse(text);
  bad.data.mem.B = invalid;
  assert.throws(() => api.parse(JSON.stringify(bad)), /无效/);
}
console.log('PASS exact values after backup, restore and restart, legacy schema and invalid memory rejection');

assert.equal(press('home 1 7 exe variable ok 1 home 9 variable ok 2 exe').result, '7');
assert.equal(press('AC format').base, 16);
assert.equal(press('variable ok 2 exe').result, '7');
assert.equal(press('AC shift 4 exe').result, '10');
assert.equal(press('AC shift 4 + variable ok 2 exe').result, '17');
assert.equal(api.records().at(-1).expression, 'A+A');
assert.equal(press('home 2 1 1 2 variable').locked, true);
assert.equal(press('3 exe').label, 'Recall');
assert.equal(press('ok').entry, '12A');
assert.equal(press('AC variable').locked, false);
assert.equal(press('3 exe').state.mem.A, 3);
console.log('PASS BASE-N named recall versus hex digits, statistics edit lock and release');
