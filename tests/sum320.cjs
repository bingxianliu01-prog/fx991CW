// Run under Node against the app or an unpacked prior release.
// All expected large polynomial values come from exact integer identities.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const ctx = vm.createContext({
  console, structuredClone, document:{querySelector:()=>({})},
  window:{createCalculatorStore:({defaults})=>({load:()=>defaults})}
});
vm.runInContext(source.slice(0,source.indexOf('  Gt();')) + `
  globalThis.evaluate = (expr, angle = 'Degree') => kn(expr, Gr({A:'2.5', angle})).toString();
  globalThis.asDecimal = value => T(value).toString();
  globalThis.keys = seq => {
    bn(0);
    for (const key of seq.split(' ')) cr(key);
    return I.result?.toString() ?? I.title;
  };
})();`,ctx);
let passed = 0, failed = 0;
function check(expr, expected, angle) {
  let actual;
  try { actual = expr.startsWith('catalog') ? ctx.keys(expr) : ctx.evaluate(expr, angle); }
  catch (error) { actual = error.message; }
  if (typeof expected !== 'string') expected = ctx.asDecimal(String(expected));
  if (actual !== expected) {
    console.error('FAIL', expr, 'expected', expected, 'got', actual);
    failed++;
  } else passed++;
}
const n = 9999999999n;
check('sum(2x+1,1,1000000)', 1000002000000n);
check('sum(x^3,1,9999999999)', (n*(n+1n)/2n)**2n);
check('sum(x^3+x^2+x+1,-9999999999,9999999999)', n*(n+1n)*(2n*n+1n)/3n+2n*n+1n);
check('sum(x^5+3x^3+x/3,-9999999999,9999999999)', 0);
check('sum((x-9999999999)^9,9999999997,9999999999)', -513);
check('sum((x/2-3)^2+7*x,0,1000000)', 83335458344375009n);
check('sum(Ax,1,1000000)', 1250001250000n);
check('sum(0.5^(x+1),0,9999999999)', 1);
check('sum((1/2)^(-x),-9999999999,0)', 2);
check('sum((-0.5)^x,0,1000000)', '0.666666666666666666666666667');
check('sum((-1)^x,1,9999999999)', -1);
check('sum((-1)^(2x-1),0,9999999999)', -10000000000n);
check('sum((-1)^(x+1),-9999999999,9999999999)', 1);
check('sum(0^x,1,9999999999)', 0);
check('sum(1^x,-9999999999,9999999999)', 2n*n+1n);
check('sum(0.1^x,99,9999999999)', '1e-99');
check('sum(0.1^x,100,9999999999)', 0);
check('sum(sin(30x),0,1200000)', 0);
check('sum(cos(90x),0,1000000)', 1);
check('sum(cos(360x+60),0,1000000)', 500000.5);
check('sum(sin(100x),1,1000001)', 1, 'Gradian');
check('prod(-1,1,9999999999)', -1);
check('prod(x,1,5)', 120);
check('sum(1/(x+1),1,2)', '0.833333333333333333333333333');
check('sum(1/(x^2+1),-1,1)', 2);
// Independently accumulated at 60 decimal digits, including negative
// denominators and a short tail far from zero.
check('sum(1/x,1,1000000)', '14.3927267228657236313811275');
check('sum(x^(-1),-1000000,-1)', '-14.3927267228657236313811275');
check('sum(1/(x+1),0,9999)', '9.7876060360443822641784779');
check('sum(1/(1-x),2,10001)', '-9.7876060360443822641784779');
check('sum(1/x,1000000000,1000005000)', '0.00000500098749754167901118811906');
for (const expression of [
  'sum(x,1.00000000000000001,2)', 'prod(1,1,2.00000000000000001)',
  'sum(x,1,0)', 'sum(x,1,10000000000)', 'sum(x,-10000000000,1)',
  'sum(1/0,1,9999999999)', 'sum(x/x,-1000000,1000000)',
  'sum(1/(x-2),1,9999999999)',
  'sum((x-1500000)/(x-1500000),0,2000000)', 'sum(0/(x^2-4),0,5)',
  'sum(1/(x-x),0,9999999999)', 'sum(0^x,0,1000000)', 'sum(0^x,-1000000,1)',
  'sum((x-2)^0,0,9999999999)', 'sum(x^(-1),0,9999999999)',
  'sum(2^x,-9999999999,9999999999)', 'sum(1E99,1,10)',
  'sum(sin(x),0,9000000000)', 'sum((1E99*x)-(1E99*x),1,11)',
]) check(expression, 'Math ERROR');
for (const expression of ['sum(Ran#,1,9999999999)', 'sum(RanInt(0,1),1,9999999999)',
  'sum(sqrt(x),1,9999999999)', 'prod(x+1,1,9999999999)']) check(expression, 'Time Out');
check('catalog 1 3 2 × x + 1 right 1 right 1 0 0 0 0 0 0 exe', 1000002000000n);
check('catalog 1 3 0 . 5 pow x right right 0 right 1 0 0 0 0 0 0 exe', 2);
check('catalog 1 3 cos 9 0 × x ) right 0 right 1 0 0 0 0 0 0 exe', 1);
check('catalog 1 4 ( Ans 1 ) right 1 right 1 0 0 0 0 0 1 exe', -1);
// Compare against direct BigInt accumulation for signed ranges and powers.
for (let power = 1; power <= 12; power++) {
  for (const [lo,hi] of [[-15,-2],[-8,13],[7,7],[2,37]]) {
    let total = 0n;
    for (let j = BigInt(lo); j <= hi; j++) total += (3n*j-7n)**BigInt(power)-5n*j;
    check('sum((3x-7)^'+power+'-5x,'+lo+','+hi+')',total);
  }
}
console.log(passed, '/', passed+failed, 'series comparisons passed');
if (failed) process.exitCode = 1;
