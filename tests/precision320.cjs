// Use the shipped calculator parser, working range and real key dispatcher.
// Usage: node tests/precision320.cjs [unpacked release directory]
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const boundary = source.indexOf('  Gt();');
assert(boundary >= 0, 'UI entry missing');
const scope = vm.createContext({
  console, structuredClone, document: { querySelector: () => ({}) },
  window: { createCalculatorStore: ({ defaults }) => ({ load: () => defaults }) },
});
vm.runInContext(source.slice(0, boundary) + `
  globalThis.calculate = (expr, opts = {}) => {
    const answer = kn(expr, Gr({angle:'Degree', complex:false, ...opts}));
    return answer instanceof x ? [answer.re, answer.im] : +answer;
  };
  globalThis.keys = seq => {
    bn(0); L.io = 'MathI/MathO'; L.angle = 'Degree';
    for (const key of seq.split(' ')) cr(key);
    return I.result == null ? I.title : +I.result;
  };
  globalThis.precision = () => dn.precision;
})();`, scope);
let failed = 0, tests = 0;
function compare(actual, expected) {
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual)) return false;
    return expected.every((v,i) => compare(actual[i],v));
  }
  if (typeof expected === 'string') return actual === expected;
  // No absolute floor. A genuine zero must be exact, and a 10^-99 result
  // must not match zero simply because both are small.
  return Number.isFinite(actual) &&
    Math.abs(actual - expected) <= Math.abs(expected) * 1e-12;
}
function check(input, expected, opts) {
  let answer;
  try {
    answer = opts === 'keys' ? scope.keys(input) : scope.calculate(input, opts);
  } catch (err) {
    answer = err.message;
  }
  tests++;
  assert.equal(scope.precision(), 27, 'precision leaked after ' + input);
  if (!compare(answer, expected)) {
    console.error('FAIL', input, 'actual', answer, 'expected', expected);
    failed++;
  }
}

// Algebraic identities, or leading Taylor terms with negligible next term.
for (const [expr, expected] of [
  ['1E80+1-1E80', 1],
  ['1E99+1E-99-1E99', 1e-99],
  ['1E99-1E-99-1E99', -1e-99],
  ['1÷(1E80+1-1E80)', 1],
  ['sqrt(1+1E-80)-1', 5e-81],
  ['exp(1E-80)-1', 1e-80],
  ['ln(1+1E-30)', 1e-30],
  ['log(1-1E-50)', -Math.LOG10E*1e-50],
  ['log(1+1E-30,1+2E-30)', 2],
  ['cosh(1E-40)-1', 5e-81],
  ['acosh(1+1E-80)', Math.SQRT2*1e-40],
  ['atanh(1-1E-30)', Math.log(2e30)/2],
  ['acos(1-1E-60)', Math.SQRT2*1e-30*180/Math.PI],
  ['acos(1+1E-60)', 'Math ERROR'],
  ['atanh(1+1E-60)', 'Math ERROR'],
  ['log(1,2)', 'Math ERROR'],
  ['1÷3×3-1', 0],
  ['sqrt(2)^2-2', 0],
  ['cos(60)-0.5', 0],
  ['sum(sin(180x)+1,0,500)', 501],
  ['sum(cos(90x)×x,0,200)', 100],
  ['sum((1E70+x)-1E70,1,5)', 15],
  ['sin(180+1E-23)', -Math.PI/180*1e-23],
  ['sin(8999999820+1E-16)', -Math.PI/180*1e-16],
  ['cos(8999999910+1E-16)', Math.PI/180*1e-16],
  ['tan(90-1E-30)', 180/Math.PI*1e30],
  ['tan(90+1E-30)', -180/Math.PI*1e30],
  ['tan(-90+1E-30)', -180/Math.PI*1e30],
  ['tan(90)', 'Math ERROR'],
  ['sin(9000000000)', 'Math ERROR'],
  ['1E99×10', 'Math ERROR'],
  ['1E-99÷10', 0],
]) check(expr, expected);

for (const [expr, expected] of [
  ['sin(π+1E-55)', -1e-55],
  ['cos(π÷2+1E-55)', -1e-55],
  ['tan(π÷2+1E-45)', -1e45],
  ['tan(π÷2-1E-45)', 1e45],
  ['tan(3π÷2)', 'Math ERROR'],
  ['cos(1E-28)-1', -5e-57],
  ['sin(π)', 0],
  ['sin(1E-99)', 1e-99],
]) check(expr, expected, {angle:'Radian'});
check('tan(100-1E-30)', 200/Math.PI*1e30, {angle:'Gradian'});
check('tan(100)', 'Math ERROR', {angle:'Gradian'});

for (const [expr, expected] of [
  ['(1E-30+1E-40i)÷(1E30+1E20i)', 1e-60],
  ['(1E-30+1E-40i)×(1E30-1E20i)', 1],
  ['(0.1+0.2i)+(0.2+0.4i)-(0.3+0.6i)', 0],
  ['(1+1E-30i)^0.5', [1, 5e-31]],
  ['(-1+1E-30i)^0.5', [5e-31, 1]],
  ['(1+1E-30i)^(-0.5)', [1, -5e-31]],
  ['(1+1E-30i)^(1÷3)', [1, 1e-30/3]],
  ['(-1+1E-40i)^1.5', [-1.5e-40, -1]],
  ['(0.1+0.2i)^2-(0.1+0.2i)×(0.1+0.2i)', 0],
  ['(-1)^(3÷2)', [0, -1]],
  ['(1+i)÷0', 'Math ERROR'],
]) check(expr, expected, {complex:true});

for (const [seq, expected] of [
  ['1 exp 8 0 right + 1 − 1 exp 8 0 exe', 1],
  ['tan 9 0 − 1 exp Ans 3 0 right ) exe', 180/Math.PI*1e30],
  ['shift log 1 + 1 exp Ans 3 0 right ) exe', 1e-30],
  ['1 ÷ 3 exe − 1 ÷ 3 exe', 0],
  ['sqrt 2 right exe − sqrt 2 exe', 0],
]) check(seq, expected, 'keys');

console.log(tests - failed, '/', tests, 'precision, boundary and key tests passed');
if (failed) process.exitCode = 1;
