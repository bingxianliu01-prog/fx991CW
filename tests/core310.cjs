// Drive the same key dispatcher as the UI, with a fresh editor for each test.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const vmScope = vm.createContext({console, structuredClone, document:{querySelector(){return {}}},
  window:{createCalculatorStore:({defaults})=>({load:()=>defaults})}});
vm.runInContext(source.slice(0,source.indexOf('  Gt();'))+`
  globalThis.run = keys => {
    bn(0); I.cnVerify=false; L.io = "MathI/MathO";
    for(const k of keys.split(' ')) cr(k);
    return I.cnTruth ?? I.result?.toString() ?? I.title ?? I.kind;
  }
})();`, vmScope);
const rows = [
 ['2 sq sq sq exe','256'], ['2 sq shift pow exe','0.25'], ['2 sq catalog 2 2 exe','24'],
 ['2 pow 3 right sq exe','64'], ['2 pow 3 sq exe','512'], ['3 sq pow 3 exe','729'],
 ['5 sq shift catalog 0 exe','0.25'], ['Ans 2 sq exe','-4'],
 ['2 pow Ans 3 exe','0.125'], ['1 ÷ 3 × 3 − 1 exe','0'], ['sqrt 2 right sq − 2 exe','0'],
 ['1 + 1 exp Ans 2 4 − 1 exe','1e-24'],
 ['tools 1 sqrt 2 right sq − 2 shift ( 0 exe',true],
 ['tools 1 1 ÷ 3 × 3 − 1 shift ( 0 exe',true],
 ['tools 1 1 exp Ans 5 0 shift ( 0 exe',false],
 ['tools 1 1 exp 1 4 shift ( 1 exp 1 4 + 1 exe',false],
 ['tools 1 1 exp 1 4 catalog 1 4 1 exp 1 4 + 1 exe',true],
 ['home 8 tools 1 1 exp 1 3 + shift 9 shift ( 1 exp 1 3 + 2 shift 9 exe',false],
 ['tools 1 5 exe','No Operator'],
 ['catalog 3 2 Ans 6 shift ) 4 ) exe','Math ERROR'], ['catalog 3 1 1 exp 1 0 shift ) 2 ) exe','Math ERROR'],
 ['1 exp 1 0 shift − 1 exe','Math ERROR'],['1 exp 1 0 shift + 1 exe','Math ERROR'],
 ['2 0 0 shift − 1 0 0 exe','Math ERROR'],['6 shift − 3 exe','20'],
 ['catalog 5 1 2 3 0 . 5 ) exe','Math ERROR'],['catalog 5 4 5 exp 9 9 ) exe','Math ERROR'],
 ['9 . 9 9 9 9 9 9 9 9 9 9 exp 9 9 exe','Math ERROR'],
 ['9 . 9 9 9 9 9 9 9 9 9 exp 9 9 exe','9.999999999e+99'],
 ['1 0 0 0 0 0 0 0 shift x 0 shift x 0 shift x exe','10000000'],
 ['catalog 1 3 x right 0 right 1 0 0 0 0 0 exe','5000050000'],
 ['home 5 tools 3 x sq exe tools 2 1 exe 7 exe 1 exe home 1 x exe','7'],
 ['home . tools 1 exe 1 exe 2 exe tools 2 exe 3 exe 4 exe catalog 1 1 catalog 1 6 catalog 1 2 exe','11']
];
let failed=0;
for(const [keys,expected] of rows){
 let actual;
 try{actual=vmScope.run(keys)}catch(e){actual=e.message}
 if(actual!==expected){failed++;console.error('FAIL',keys,actual,'expected',expected)}
}
console.log(rows.length-failed,'/',rows.length,'core 3.1 tests passed');
if(failed)process.exitCode=1;
