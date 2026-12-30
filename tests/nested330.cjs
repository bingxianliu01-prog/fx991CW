// Usage: node tests/nested330.cjs [unpacked release directory]
// Each inner x in the body is bound locally. Its limits use the parent's x.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const cut = source.indexOf('  Gt();');
if (cut < 0) throw Error('Calculator initialization boundary missing');
const ctx = vm.createContext({
  structuredClone, document:{querySelector:()=>({})},
  window:{createCalculatorStore:({defaults})=>({load:()=>defaults})}
});
vm.runInContext(source.slice(0,cut) + `
  let draws = 0;
  Math.random = () => ++draws / 16;
  globalThis.draws = () => draws;
  globalThis.evaluate = expr => kn(expr, Gr({A:3})).toString();
  globalThis.format = str => T(str).toString();
  globalThis.keyResult = seq => {
    bn(0);
    for (const key of seq.split(' ')) cr(key);
    return I.result?.toString() ?? I.title;
  };
})();`,ctx);
let passed = 0, failed = 0;
function check(expr, expected) {
  let actual;
  try { actual = expr.startsWith('catalog') ? ctx.keyResult(expr) : ctx.evaluate(expr); }
  catch (error) { actual = error.message; }
  if (typeof expected !== 'string') expected = ctx.format(String(expected));
  if (actual === expected) passed++;
  else {
    failed++;
    console.error('FAIL', expr, 'expected', expected, 'got', actual);
  }
}
const n=1000000n, max=9999999999n;
const triangular = v => v*(v+1n)/2n;
const tetrahedral = v => v*(v+1n)*(v+2n)/6n;
check('sum(sum(x,1,x),1,1000000)',tetrahedral(n));
check('sum(sum(x,1,x),1,9999999999)',tetrahedral(max));
check('sum(sum(x/2,1,x),1,9999999999)',tetrahedral(max)/2n);
check('sum(sum(x,1,10^6),1,1000000)',n*triangular(n));
check('sum(sum(x,1,A)+x,1,1000000)',6n*n+triangular(n));
check('sum(sum(x/3,1,4),1,3)',10);
check('sum(sum(x,x,x),-9999999999,9999999999)',0);
check('sum(sum(x,2x,2x),1,1000000)',2n*triangular(n));
check('sum(sum(x,1,x)^2,1,1000000)',n*(n+1n)*(n+2n)*(3n*n*n+6n*n+1n)/60n);
check('sum(sum(1,(2*x)/2,x+2),0,1000000)',3n*(n+1n));
check('sum(sum(sum(x,1,x),1,x),1,1000000)',n*(n+1n)*(n+2n)*(n+3n)/24n);
check('sum(sum(sum(x,1,2),1,2),1,1000000)',6n*n);
check('sum(sum(1/x,1,1000000),1,1000000)','14392726.7228657236313811275');
check('sum(sum(cos(90x),0,1000000),1,1000000)',n);
check('sum(sum(0.5^x,0,1000000),1,1000000)',2n*n);
check('catalog 1 3 catalog 1 3 x right 1 right x right right 1 right 1 0 0 0 0 0 0 exe',tetrahedral(n));
check('catalog 1 3 catalog 1 3 x right 1 right 2 right right 1 right 1 0 0 0 0 0 0 exe',3n*n);
// Compare against independent exact integer loops, including bounds with
// decreasing endpoints and inner intervals that omit the intervening odd x.
for(let k=1;k<=10;k++) {
  for(const [lo,hi,a,b,c,d] of [
    [1,21,0,1,1,0], [-9,3,1,-2,1,7], [-6,5,-1,-8,1,6],
    [-12,7,-1,0,-1,4], [-5,5,2,0,2,0],
  ]) {
    let sum=0n;
    for(let x=lo;x<=hi;x++){
      sum+=BigInt(x);
      for(let y=a*x+b;y<=c*x+d;y++) sum+=BigInt(3*y-1)**BigInt(k);
    }
    check('sum(x+sum((3*x-1)^'+k+','+a+'*x+('+b+'),'+c+'*x+('+d+')),'+lo+','+hi+')',sum);
  }
}
// A pole in a gap must not be evaluated. No random term may be reused.
check('sum(sum(1/(x-1),2*x,2*x),0,4)','0.676190476190476190476190476');
check('sum(sum(Ran#,1,2),1,2)','0.624');
if(ctx.draws()!==4) throw Error('Wrong number of random draws: '+ctx.draws());
for (const formula of [
  'sum(sum(x,1,x),0,1000000)','sum(sum(x,x,8),1,1000000)',
  'sum(sum(x,1,x+1),1,9999999999)','sum(sum(x,-x-1,0),1,9999999999)',
  'sum(sum(1/(x-2),1,x),1,1000000)','sum(sum(x/x,-x,x),0,1000000)',
  'sum(sum(0^0,1,x),1,1000000)','sum(sum(x,1,0^0),1,1000000)',
  'sum(sum(x,1,x/2),1,3)','sum(sum(x,1,1.5),1,3)',
  'sum(sum(x,1,0),1,3)', 'sum(sum(x,1,1/0),1,1000000)',
]) check(formula,'Math ERROR');
for(const formula of [
  'sum(sum(Ran#,1,4),1,1000000)','sum(sum(sqrt(x),1,x),1,1000000)',
  'sum(sum(x,1,x^2),1,1000000)'
]) check(formula,'Time Out');
console.log(passed,'/',passed+failed,'nested sum comparisons passed');
if(failed)process.exitCode=1;
