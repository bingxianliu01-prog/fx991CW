// Exercise both the polynomial backend and the actual CW II key dispatcher.
// Optional argument: directory containing calculator.js in an unpacked release.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const code = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const boundary = code.indexOf('  Gt();');
assert.ok(boundary > 0);
const ctx = vm.createContext({
  console, structuredClone,
  document: { querySelector() { return {}; } },
  window: { createCalculatorStore: ({ defaults }) => ({ load: () => defaults }) },
});
vm.runInContext(code.slice(0, boundary) + `
  globalThis.roots = Jn;
  bn(0);
  globalThis.intervals = (p, op) => mi(p, op, Ge);
  globalThis.tap = seq => {
    for (const key of seq.split(' ')) cr(key);
    return I;
  };
})();`, ctx);
const {roots, intervals, tap} = ctx;
let checks = 0;
function polynomial(coeffs, expected) {
  const actual = Array.from(roots(coeffs));
  assert.equal(actual.length, expected.length);
  for (const value of expected) {
    const close = (a, b) => Math.abs(a - b) <= Math.abs(b) * 1e-12;
    const idx = actual.findIndex(v => Array.isArray(value) ?
      close(v.re, value[0]) && close(v.im, value[1]) : typeof v === 'number' && close(v, value));
    assert.notEqual(idx, -1, JSON.stringify({coeffs, expected, actual}));
    actual.splice(idx, 1);
  }
  checks++;
}
function interval(coeffs, op, expected) {
  assert.deepEqual(Array.from(intervals(coeffs, op)), expected);
  checks++;
}
const square = [9, 30, 25, 0, 0];
polynomial(square, [0, 0, -5/3, -5/3]);
interval(square, '<', ['No Solution']);
interval(square, '≤', ['x=−1.666666667', 'x=0']);
interval(square, '≥', ['All Real Numbers']);
interval(square, '>', ['x<−1.666666667', '−1.666666667<x<0', '0<x']);
interval([-9, -30, -25, 0, 0], '>', ['No Solution']);
polynomial([1, 0, -1e-30], [1e-15, -1e-15]);
interval([1, 0, -1e-22], '<', ['−1E−11<x<1E−11']);
interval([1, 0, -1e-22], '≤', ['−1E−11≤x≤1E−11']);
polynomial([1, 0, 0, 0, 0], [0, 0, 0, 0]);
polynomial([1, -4, 6, -4, 1], [1, 1, 1, 1]);
polynomial([1, 0, -2, 0, 1], [-1, -1, 1, 1]);
polynomial([1, 0, -3, 0], [Math.sqrt(3), 0, -Math.sqrt(3)]);
polynomial([1, 0, 0, -1e-90], [1e-30, [-5e-31, Math.sqrt(3)*5e-31], [-5e-31, -Math.sqrt(3)*5e-31]]);
polynomial([1, 0, 0, 0, -1e-80], [-1e-20, 1e-20, [0, 1e-20], [0, -1e-20]]);
polynomial([1, 0, 5, 0, 4], [[0,1],[0,-1],[0,2],[0,-2]]);
polynomial([1, 0, 1e80, 0, 1], [[0,1e40],[0,-1e40],[0,1e-40],[0,-1e-40]]);
polynomial([1, -2, 2, -2, 1], [1,1,[0,1],[0,-1]]);
polynomial([1, 0, 2, 0, 1], [[0,1],[0,-1],[0,1],[0,-1]]);
polynomial([1, -4, 14, -20, 25], [[1,2],[1,-2],[1,2],[1,-2]]);
polynomial([1, -1e40, 1], [1e40, 1e-40]);
polynomial([1, -1e40, 0, 0], [1e40, 0, 0]);
polynomial([1, 0, -1e-14, 0, 0], [-1e-7, 0, 0, 1e-7]);
polynomial([1e-70, 0, -1e-70, 0], [-1,0,1]);
polynomial([1, 0, 0, 0, 1], [[1,1],[1,-1],[-1,1],[-1,-1]].map(pair => pair.map(v=>v*Math.SQRT1_2)));
interval([1, 0, 0, 0, 1], '<', ['No Solution']);
interval([-1, 0, 0, 0], '<', ['0<x']);
interval([1, -3, 3, -1], '≤', ['x≤1']);
assert.throws(() => roots([0, 2, 3]), /Coefficient/);
console.log('PASS', checks, 'polynomial and sign tests');

assert.equal(tap('home 7 3 2 9 exe 3 0 exe 2 5 exe 0 exe 0 exe').rows[0][1], 'No Solution');
const tiny = 'home 6 2 1 tools 1 1 exe 0 exe − 1 exp Ans 3 0 exe 1 ';
assert.equal(tap(tiny + '1 0 exe').title, 'False');
assert.equal(tap(tiny + '2 1 exp Ans 1 5 exe − 1 exp Ans 1 5 exe').title, 'True');
assert.equal(tap('down ok').rows[0][1], 1e-15);
assert.equal(tap('home 6 2 1 tools 2 2 AC 1 exe 0 exe 1 exe').title, 'No Real Roots');
assert.equal(tap('home 6 3 x sq shift ( 2 exe 1 exe').kind, 'menu');
assert.ok(Math.abs(tap('exe').rows[0][1]-Math.SQRT2) < 1e-12);
const equation = tap('exe');
assert.equal(equation.kind, 'edit');
assert.match(equation.ed.text, /x.*=2/);
console.log('PASS CN II verification and solver keys');
