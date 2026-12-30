// Exercise the released controller and calculation engine without a browser.
// Usage: node tests/modes310.cjs [path to unpacked deployment]
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const stop = source.indexOf('  Gt();');
assert.ok(stop > 0);
const script = new vm.Script(source.slice(0, stop) + `
  yn();
  return {
    keys(seq) {
      for (const key of seq.split(/\\s+/).filter(Boolean)) cr(key);
      return structuredClone({
        kind:I.kind, title:I.title, names:I.names, values:I.values, idx:I.idx,
        rows:I.rows, row:I.row, col:I.col, cells:I.data?.slice(0,4),
        sheet:_e, ans:+zr,
      });
    },
    model(international) { cnII = !international; yn(); },
    fill(count) {
      const cells = {};
      for (let i=0; i<count; ++i) cells[ce(i%45, Math.floor(i/45))] = "7";
      Hn(I, cells);
      return Fo(_e);
    }
  };
})();`);
function start() {
  return script.runInNewContext({
    structuredClone, console, document: { querySelector: () => ({}) },
    window: { createCalculatorStore: ({ defaults }) => ({ load: () => defaults }) },
  });
}
let passed = 0;
function test(label, fn) {
  try {
    fn(start());
    ++passed;
    console.log('PASS', label);
  } catch (err) {
    process.exitCode = 1;
    console.error('FAIL', label, err);
  }
}
function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-12, actual + ' expected ' + expected);
}
test('normal density, input order, confirmation and back', ({keys}) => {
  const form = keys('home 3 1 3 6 exe 3 5 exe 2 exe');
  assert.deepEqual(form.names, ['x', 'μ', 'σ', 'Execute']);
  assert.equal(form.idx, 3);
  assert.equal(form.ans, 0);
  close(keys('ok').ans, 0.17603266338214973);
  assert.deepEqual(keys('ok').values, ['36', '35', '2', '']);
});
test('cumulative normal and inverse normal share μ and σ', ({keys}) => {
  close(keys('home 3 2 0 exe 2 exe 1 exe 2 exe ok').ans, 0.382924922548026);
  assert.deepEqual(keys('home 3 3').values, ['0', '1', '2', '']);
  close(keys('0 . 5 exe exe exe exe').ans, 1);
});
test('discrete parameters share by name before execution and clear on power cycle', ({keys}) => {
  const edited = keys('home 3 4 2 2 exe 5 exe 0 . 3 exe home 3 5 2');
  assert.deepEqual(edited.values, ['2','5','0.3','']);
  close(keys('up ok').ans, 0.83692);
  assert.deepEqual(keys('shift AC on 3 5 2').values, ['0','1','0.5','']);
});
test('list execution and shared list parameters', ({keys}) => {
  const form = keys('home 3 4 1 2 exe 3 exe 4 exe 5 exe ok 5 exe 0 . 5 exe');
  assert.deepEqual(form.names, ['N','p','Execute']);
  const list = keys('ok');
  [0.3125,0.3125,0.15625,0.03125].forEach((v,i) => close(list.cells[i][1],v));
  assert.equal(list.ans, 0);
  assert.deepEqual(keys('home 3 5 2').values, ['0','5','0.5','']);
});
test('invalid σ rejected only at execution', ({keys}) => {
  assert.equal(keys('home 3 1 5 exe 1 exe 0 exe').kind, 'form');
  assert.throws(() => keys('ok'), /Math ERROR/);
});
const xs = 'home 2 2 1 exe 2 exe 3 exe up up up right ';
test('linear labels, catalog and estimates', ({keys}) => {
  const r = keys(xs+'5 exe 7 exe 9 exe tools 2 1');
  assert.equal(r.title, 'y=ax+b');
  assert.deepEqual(r.rows, [['a',2],['b',3],['r',1]]);
  close(keys('back tools up ok 1 catalog 1 4 1 exe').ans, 2);
  close(keys('AC catalog 1 4 2 exe').ans, 3);
  close(keys('AC 5 catalog 1 4 5 exe').ans, 13);
  close(keys('AC 1 3 catalog 1 4 4 exe').ans, 5);
});
test('quadratic labels, catalog and estimates', ({keys}) => {
  const r = keys(xs+'6 exe 1 1 exe 1 8 exe tools 2 2');
  assert.equal(r.title, 'y=ax²+bx+c');
  assert.deepEqual(r.rows, [['a',1],['b',2],['c',3]]);
  close(keys('back tools up ok 2 catalog 1 4 1 exe').ans, 1);
  close(keys('AC catalog 1 4 3 exe').ans, 3);
  close(keys('AC 4 catalog 1 4 6 exe').ans, 27);
  close(keys('AC 2 7 catalog 1 4 4 exe').ans, 4);
});
test('paired sorting preserves frequencies and keeps empty rows last', ({keys}) => {
  const setup = 'home 2 2 3 exe 1 exe 2 exe up up up right 9 exe 5 exe 7 exe tools 4 1 right right 3 exe 4 exe 2 exe';
  const a=[1,5,4], b=[2,7,2], c=[3,9,3], blank=['','',1];
  assert.deepEqual(keys(setup+' tools 5 5').cells, [b,c,a,blank]);
  assert.deepEqual(keys('tools 5 1').cells, [a,b,c,blank]);
  assert.deepEqual(keys('tools 5 4').cells, [c,b,a,blank]);
  assert.deepEqual(keys('tools 6 1').cells, [blank,c,b,a]);
  assert.deepEqual(keys('del').cells, [c,b,a,blank]);
});
test('single-variable sort and frequency capacity guard', ({keys}) => {
  assert.deepEqual(keys('home 2 1 1 exe 4 exe 3 exe tools 4 2').cells, [[4],[3],[1],['']]);
  keys('up 2 exe');
  assert.throws(() => keys('tools 3 1'), /Memory ERROR/);
});
test('implicit E reference, recalculation, relative paste and ×10ⁿ', ({keys,model}) => {
  const r=keys('home 4 right right right right 3 exe 4 exe up up left shift ( 2 shift 2 1 exe up tools 5 down ok');
  assert.equal(r.cells[0][3], 6);
  assert.equal(r.cells[1][3], 8);
  assert.equal(r.sheet.D2, '=2×E2');
  assert.equal(keys('AC right up up 5 exe').cells[0][3], 10);
  assert.equal(keys('left left 2 exp 3 exe').cells[1][2], 2000);
  model(true);
  const switched = keys('home ok');
  assert.equal(switched.cells[0][3], 10);
  assert.equal(switched.cells[1][3], 8);
});
test('two pastes advance twice', ({keys}) => {
  const r=keys('home 4 7 exe up tools 5 down ok ok');
  assert.equal(r.row, 3);
  assert.deepEqual(r.sheet, {A1:'7', A2:'7', A3:'7'});
});
test('2380-byte limit, over-limit rejection and access on older profile', ({keys,fill,model}) => {
  keys('home 4');
  assert.equal(fill(170), 2380);
  assert.throws(() => fill(171), /Memory ERROR/);
  model(true);
  const r=keys('home ok');
  assert.equal(Object.keys(r.sheet).length, 170);
  assert.equal(r.cells[0][0], 7);
});
test('international panel keeps legacy order, coefficient names and paste behavior', ({keys,model}) => {
  model(true);
  close(keys('home right right ok 1 3 6 exe 2 exe 3 5 exe').ans, 0.17603266338214973);
  const r = keys('home left ok 2 1 exe 2 exe 3 exe up up up right 5 exe 7 exe 9 exe tools 2 1');
  assert.deepEqual(r.rows, [['a',3],['b',2],['r',1]]);
  assert.equal(keys('home right right ok 7 exe up tools 5 down ok ok').row, 1);
});
console.log(passed, 'data-mode scenarios passed');
