// Run the bundled engine, including its real key dispatcher, without a DOM.
// Usage: node tests/accuracy.cjs [path to unpacked release]
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = process.argv[2] || '.';
const code = fs.readFileSync(path.join(dir, 'calculator.js'), 'utf8');
const boundary = code.indexOf('  Gt();');
if (boundary < 0) throw Error('Missing UI entry');
const context = vm.createContext({
  console, structuredClone,
  document: { querySelector: () => ({}) },
  window: { createCalculatorStore: ({ defaults }) => ({ load: () => defaults }) },
});
vm.runInContext(code.slice(0, boundary) + `
  L.angle = "Radian";
  ye.A = 2;
  globalThis.evaluate = (expr) => +kn(expr, Gr());
  globalThis.lineKeys = (seq) => {
    bn(0);
    L.io = "LineI/LineO";
    for (const key of seq.split(" ")) cr(key);
    return +I.result;
  };
  globalThis.keys = (mode, seq) => {
    bn(mode);
    for (const key of seq.split(' ')) cr(key);
    if (I.kind !== 'report') throw Error(I.kind);
    return +I.rows[0][1];
  };
})();`, context);
let failed = 0;
function check(label, read, expected) {
  let actual;
  try { actual = read(); } catch (err) { actual = err.message; }
  const ok = Number.isFinite(actual) && Math.abs(actual - expected) <= Math.abs(expected) * 2e-10;
  console.log(ok ? 'PASS' : 'FAIL', label, 'actual', actual, 'expected', expected);
  if (!ok) failed++;
}
for (const [expr, expected] of [
  ['integral(sin(4πx)^2,0,1)', 0.5],
  ['(-8)^((1+1)/3)', 4],
  ['(-8)^(A/3)', 4],
]) check(expr, () => context.evaluate(expr), expected);
check('Solver 1E-14 x = 1E-14', () => context.keys(5, '3 1 exp − 1 4 right x shift ( 1 exp − 1 4 right exe 0 exe exe'), 1);
check('Normal CD [9,10]', () => context.keys(2, '2 9 exe 1 0 exe 0 exe 1 exe ok'), 1.128512207423599e-19);
for (const [seq, answer] of [
  ['catalog 1 2 x shift ) 1 shift ) 2 shift ) 0 . 0 0 0 1 ) exe', 1.5],
  ['catalog 1 1 x shift ) 2 shift ) 0 . 0 0 1 ) exe', 1],
]) check(seq, () => context.lineKeys(seq), answer);
if (failed) process.exitCode = 1;
