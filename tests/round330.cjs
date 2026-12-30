// Decimal ties, carries, engineering shifts and DMS conversion on the shipped code.
// Usage: node tests/round330.cjs [unpacked deployment]
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const scope = vm.createContext({
  console, structuredClone, document:{querySelector(){return {}}},
  window:{createCalculatorStore:({defaults})=>({load:()=>defaults})}
});
const entry = source.indexOf('  Gt();');
if (entry<0) throw Error('Missing UI entry');
vm.runInContext(source.slice(0,entry)+`
  const text = html => html.replace(/<sup[^>]*>/g,'^').replace(/<[^>]*>/g,'').replace('◀▶','');
  globalThis.show = (n,settings,mode) => text(Ze(T(n), {...Ar,...settings}, mode));
  globalThis.short = (value,digits) => Ge(value,digits);
  globalThis.keys = sequence => {
    L = {...Ar};
    yn();
    for(const k of sequence.split(' ')) cr(k);
    return I.kind==='grid' ? Ge(I.data[0][0],6) : text(formattedAnswer(I,I.result,L))+' | '+zr.toString();
  };
})();`,scope);
let passed=0, failed=0;
function check(label, actual, expected) {
  if(actual===expected) passed++;
  else {failed++;console.error('FAIL',label,'got',actual,'expected',expected)}
}
for(const [v,digits,expected] of [
  [1.234565,6,'1.23457'], [-1.234565,6,'−1.23457'],
  [1.2345678905,10,'1.234567891'], [-1.2345678905,10,'−1.234567891'],
  [1.23456789049,10,'1.23456789'], [1e-99,10,'1E−99'],
  [-0,6,'0'], [9.999999999e99,10,'9.999999999E99'],
]) check(v,scope.short(v,digits),expected);
for(const [v,expected] of [
  ['0.0000375','0°0′0.14″'], ['-0.0000375','−0°0′0.14″'],
  ['0.0000374999999999999999','0°0′0.13″'], ['0.0005625','0°0′2.03″'],
  ['0.0006875','0°0′2.48″'], ['-1e-8','0°0′0″'],
  ['0.0166666666','0°1′0″'], ['1.99999999','2°0′0″'],
  ['1.9999986111111111111111','1°59′59.99″'], ['10000000','10000000'],
]) check(v,scope.show(v,{},'Sexagesimal'),expected);
check('DMS comma',scope.show('0.0000375',{comma:true},'Sexagesimal'),'0°0′0,14″');
for (const [v,number,expected] of [
  ['-1.005','Fix 2','−1.01'],['-0.004999999999999999999','Fix 2','0.00'],
  ['0.99999999995','Norm 1','1'], ['9.9999999995e9','Norm 1','1×10^10'],
  ['9.999999999e99','Norm 1','9.999999999×10^99'],['1e-99','Norm 1','1×10^−99'],
  ['999.49999999999999999','Sci 3','9.99×10^2'], ['999.95','Sci 3','1.00×10^3'],
  ['0.000000001','Norm 2','0.000000001'],
]) check(v,scope.show(v,{number},'Decimal'),expected);
for (const [v,expected] of [
  ['999.95','1.00k'], ['-999.95','−1.00k'], ['10000','10.0k'],
  ['0.001','1.00m'], ['1234','1.23k'], ['0.000099999','100μ'],
]) check(v,scope.show(v,{number:'Sci 3',engineer:true},'Decimal'),expected);
for(const [seq,expected] of [
  ['2 1 1 . 2 3 4 5 6 5 exe up','1.23457'],
  ['1 0 . 0 0 0 0 3 7 5 exe shift format 6','0°0′0.14″ | 0.0000375'],
  ['1 Ans 1 exp Ans 7 exe shift format 6','0°0′0″ | -1e-7'],
  ['1 settings 1 3 2 3 AC 9 . 9 9 9 exp 9 8 exe shift format 3 left','1.00×10^99 | 9.999e+98'],
  ['1 settings 1 3 2 3 AC 9 9 9 . 9 exe shift format 5 left','0.00100×10^6 | 999.9'],
  ['1 settings 1 3 2 3 AC settings 1 4 1 AC 9 9 9 . 9 exe','1.00k | 999.9'],
]) check(seq,scope.keys(seq),expected);
console.log(passed,'/',passed+failed,'rounding and display comparisons passed');
if(failed) process.exitCode=1;
