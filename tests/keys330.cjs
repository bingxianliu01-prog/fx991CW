// Exercise the actual key dispatcher. Pass a directory to compare a prior ZIP.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const code = fs.readFileSync(path.join(process.argv[2] || '.', 'calculator.js'), 'utf8');
const boundary = code.indexOf('  Gt();');
assert.ok(boundary > 0);
const ctx = vm.createContext({
  structuredClone,
  document: {querySelector: () => ({})},
  window: {createCalculatorStore: ({defaults}) => ({load: () => defaults})},
});
vm.runInContext(code.slice(0, boundary) + `
  globalThis.tap = (keys, international = false) => {
    Be = {}; cnII = !international; cnOptions.english = false; yn();
    if (international) bn(9);
    for (const k of keys.split(' ')) cr(k);
    return structuredClone({
      kind:I.kind, title:I.title, idx:I.idx, text:I.ed?.text, result:I.result,
      items:I.items?.map(([label,,tail])=>oe(label) + (tail || '')), arrays:Be,
    });
  };
})();`, ctx);
const {tap}=ctx;
let passed=0, failed=0;
function check(name, fn) {
  try { fn(); passed++; }
  catch (err) { failed++; console.error('FAIL',name,err.message); }
}
check('row labels',()=>assert.deepEqual(tap('0 tools 1 1').items,['1行','2行','3行','4行']));
check('column labels',()=>assert.deepEqual(tap('0 tools 1 2').items,['1列','2列','3列','4列']));
check('dimension labels',()=>assert.deepEqual(tap('. tools 1 1').items,['2维','3维']));
check('rectangular matrix',()=>{
  const page=tap('0 tools 1 1 2 2 3 exe 1 exe 2 exe 3 exe 4 exe 5 exe 6 exe tools');
  assert.deepEqual(page.arrays.MatA,[[1,2,3],[4,5,6]]);
  assert.match(page.items[0],/MatA: 2×3/);
});
check('three-dimensional vector',()=>{
  const page=tap('. tools 1 1 2 exe 1 exe 2 exe 3 exe tools');
  assert.deepEqual(page.arrays.VctA,[1,2,3]);
  assert.match(page.items[0],/VctA: 3维/);
});
for (const [app, prefix, entries, array] of [
  ['0','Mat','1 exe 2 exe 3 exe 4 exe',[[1,2],[3,4]]],
  ['.','Vct','1 exe 2 exe',[1,2]],
]) {
  const build=app+' tools 1 exe '+entries;
  const evaluate=build+' catalog 1 1 exe';
  const value=prefix+'A', ans=prefix+'Ans';
  check(prefix+' empty slots',()=>{
    assert.deepEqual(tap(app+' tools').items,Array.from('ABCD',char=>prefix+char+': 未定义'));
  });
  check(prefix+' English slots',()=>{
    const page=tap('1 settings 2 2 1 AC home '+app+' tools');
    assert.deepEqual(page.items,Array.from('ABCD',char=>prefix+char+': Undefined'));
  });
  check(prefix+' edit shortcut',()=>{
    const page=tap(build+' tools 1 1 8 exe AC');
    assert.equal(array[0] instanceof Array ? page.arrays[value][0][0] : page.arrays[value][0],8);
  });
  check(prefix+' assign label',()=>assert.equal(tap(evaluate+' tools').items[4],'赋值▶'));
  check(prefix+' assign to D',()=>{
    const page=tap(evaluate+' tools 5 4');
    assert.equal(page.title,prefix+'D');
    assert.deepEqual(page.arrays[prefix+'D'],array);
  });
  for(const key of ['back','ok','AC']) {
    check(prefix+' leave answer with '+key,()=>{
      const page=tap(evaluate+' '+key);
      assert.equal(page.kind,'calc');
      assert.equal(page.text,key==='AC'?'':value);
      assert.equal(page.result,null);
      assert.deepEqual(page.arrays[ans],array);
    });
  }
  check(prefix+' resume input',()=>{
    const page=tap(evaluate+' back + catalog 1 1');
    assert.equal(page.text,value+'+'+value);
  });
  check(prefix+' original operation',()=>{
    assert.equal(tap(evaluate+' +').text,ans+'+');
  });
}
check('international menu',()=>{
  assert.deepEqual(tap('tools',true).items,['MatA▶','MatB▶','MatC▶','MatD▶']);
  assert.deepEqual(tap('tools 1 1',true).items,['1 Rows','2 Rows','3 Rows','4 Rows']);
});
console.log(passed,'/',passed+failed,'matrix/vector key and menu checks passed');
if(failed)process.exitCode=1;
