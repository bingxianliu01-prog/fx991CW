// Exercise the confirmation callbacks and atomic local writes in the real controller.
// Usage: node tests/policy320.cjs [path to unpacked deployment]
const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');
const fs = require('node:fs');
const read = file => fs.readFileSync(path.join(process.argv[2] || '.', file), 'utf8');
const data = new vm.Script(read('data.js'));
const source = read('calculator.js');
const stop = source.indexOf('  Gt();');
assert.ok(stop > 0);
const controller = new vm.Script(source.slice(0, stop) + `
  Mt = () => {};
  displayModel = () => {};
  ln(yn);
  return function keys(sequence = '') {
    for (const key of sequence.split(' ').filter(Boolean)) ln(() => cr(key));
    const state = window.calculatorData.parse(window.calculatorData.backup());
    return structuredClone({
      state, kind:I.kind, tag:I.tag, cells:I.data?.slice(0,2), idx:I.idx, title:I.title,
    });
  };
})();`);
function start(enabled = true, storage = new Map()) {
  let pending, timeout;
  const device = {
    handheldMemory: enabled,
    confirmReset(kind, proceed) { pending = {kind,proceed}; },
  };
  const context = vm.createContext({
    structuredClone, URL, Event, console,
    window: { calculatorDevice:device, addEventListener() {}, dispatchEvent() {} },
    location: { href: 'http://localhost/cw/' },
    document: { querySelector: () => ({}) },
    localStorage: {getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k,v)},
    setTimeout: fn => (timeout = fn), clearTimeout: () => { timeout = null; },
  });
  data.runInContext(context);
  const keys = controller.runInContext(context);
  const api = context.window.calculatorData;
  function next(kind) {
    assert.equal(pending?.kind,kind);
    const request = pending;
    pending = undefined;
    return request?.proceed;
  }
  return {api,keys,next,device,expire: () => timeout(),restart: () => start(device.handheldMemory,storage)};
}
let passed = 0;
function test(name,run) {
  try { run(); console.log('PASS',name); passed++; }
  catch (error) { process.exitCode=1; console.error('FAIL',name,error.message); }
}
const fillFunctions = 'home 5 tools 3 x sq exe tools 4 x + 1 exe';
const fillVariables = 'home 1 7 exe variable ok 1';
const fillSamples = 'home 2 1 4 exe 2 exe';
test('default retention and international layout ignore the opt-in rules', () => {
  const calc = start(false);
  const {keys,next,api} = calc;
  keys(fillVariables);
  keys(fillFunctions);
  keys(fillSamples + ' tools 3 1');
  const state = keys('home 1 settings 1 1 3 AC shift AC on').state;
  assert.equal(state.ans,'7');
  assert.equal(state.mem.A,7);
  assert.ok(state.defs.f && state.defs.g);
  assert.deepEqual(state.stats.slice(0,2), [[4,1],[2,1]]);
  calc.device.handheldMemory = true;
  api.changeLayout(true);
  const intl = keys('home ok settings 1 1 1 AC shift AC on home right ok 1 tools 3 2').state;
  assert.equal(intl.cfg.io,'MathI/MathO');
  assert.equal(intl.mem.A,7);
  assert.equal(intl.ans,'7');
  assert.deepEqual(intl.defs,state.defs);
  assert.deepEqual(intl.stats.slice(0,2), [[4],[2]]);
  next(undefined);
});
test('manual OFF requires consent, clears only variables and Ans, persists after reopening', () => {
  const calc = start();
  const {keys,next} = calc;
  keys(fillSamples);
  keys(fillFunctions);
  keys('home 4 3 exe');
  keys('home 1 1 exp 1 6 + 1 catalog 9 2 exe');
  const before = keys('home 8 2 + 3 shift 9 exe variable down ok 1').state;
  assert.deepEqual(before.mem.B,{re:2,im:3});
  assert.equal(before.mem.A,'10000000000000001');
  assert.deepEqual(keys('shift AC').state,before);
  const cancelled = next('power');
  assert.equal(keys().kind,'calc');
  assert.deepEqual(calc.restart().keys().state,before);
  keys('shift AC');
  const proceed = next('power');
  assert.equal(cancelled(),false);
  assert.equal(proceed(),true);
  assert.equal(proceed(),false);
  assert.equal(keys().kind,'off');
  const expected = {...before,ans:'0',mem:Object.fromEntries(Object.keys(before.mem).map(k=>[k,0]))};
  assert.deepEqual(keys('on').state,expected);
  assert.deepEqual(calc.restart().keys().state,expected);
  assert.equal(keys('shift AC').kind,'off');
  next(undefined);
});
test('input family change clears f and g, updates the open table, preserves its x values', () => {
  const calc = start();
  const {keys,next} = calc;
  const before = keys(fillFunctions+' 8 exe settings 1 1 2 AC');
  assert.deepEqual(before.cells[0],[8,64,9]);
  next(undefined);
  assert.deepEqual(keys('settings 1 1 4').state,before.state);
  next('functions'); // dismiss without approving
  assert.deepEqual(keys('AC').cells,before.cells);
  keys('settings 1 1 4');
  assert.equal(next('functions')(),true);
  const after = keys('AC');
  assert.deepEqual(after.cells[0],[8,'','']);
  assert.deepEqual(after.state,{...before.state,defs:{},cfg:{...before.state.cfg,io:'LineI/DecimalO'}});
  assert.deepEqual(calc.restart().keys().state,after.state);
  keys('tools 3 x exe settings 1 1 3 AC');
  next(undefined);
  keys('settings 1 1 1');
  assert.equal(next('functions')(),true);
  assert.deepEqual(keys().state.defs,{});
});
test('frequency changes clear the sample only after consent in both directions', () => {
  const calc = start();
  const {keys,next} = calc;
  const before = keys(fillSamples+' tools 3 2');
  assert.deepEqual(before.cells,[[4],[2]]);
  next(undefined);
  assert.deepEqual(keys('tools 3 1').state,before.state);
  next('stats'); // dismiss
  assert.deepEqual(keys('AC').cells,before.cells);
  keys('tools 3 1');
  assert.equal(next('stats')(),true);
  assert.deepEqual(keys().cells,[['',1],['',1]]);
  assert.equal(keys().state.stats.length,80);
  assert.deepEqual(calc.restart().keys().state,keys().state);
  keys('0 exe tools 3 1');
  next(undefined);
  assert.equal(keys().cells[0][0],0);
  keys('tools 3 2');
  assert.equal(next('stats')(),true);
  assert.equal(keys().state.stats.length,160);
  assert.deepEqual(keys().cells,[[''],['']]);
  keys('tools 3 1 tools 3 2');
  next(undefined);
});
test('paired data, non-default frequencies, and rows beyond the new capacity are protected', () => {
  const {keys,next} = start();
  keys('2 2 up 5 exe tools 4 1');
  assert.equal(next('stats')(),true);
  assert.equal(keys().state.stats.length,53);
  assert.ok(keys().state.stats.every(([x,y,f])=>x==='' && y==='' && f===1));
  keys('right right 3 exe tools 4 2');
  assert.equal(next('stats')(),true);
  assert.deepEqual(keys().cells,[['',''],['','']]);
});
test('empty datasets, identical settings, ON, sleep, restart and missing callback', () => {
  const calc = start();
  const {keys,next} = calc;
  keys('1 settings 1 1 3 AC shift AC on');
  next(undefined);
  const before = keys(fillVariables+' on').state;
  assert.equal(before.mem.A,7);
  keys('shift AC');
  const stale = next('power');
  calc.expire();
  assert.equal(keys().kind,'off');
  assert.equal(stale(),false);
  assert.deepEqual(keys('on').state,before);
  assert.deepEqual(calc.restart().keys().state,before);
  delete calc.device.confirmReset;
  const screen = keys('shift AC');
  assert.deepEqual(screen.state,before);
  assert.equal(screen.kind,'home');
});
test('changed policy or another window invalidates a pending reset', () => {
  const calc = start();
  const {keys,next,device} = calc;
  const before = keys(fillVariables+' shift AC').state;
  device.handheldMemory = false;
  assert.equal(next('power')(),false);
  device.handheldMemory = true;
  keys('shift AC');
  const latest = calc.restart().keys('1 8 exe variable ok 1').state;
  assert.equal(next('power')(),false);
  assert.deepEqual(keys().state,before);
  assert.deepEqual(calc.restart().keys().state,latest);
  assert.match(calc.api.warning,/另一个窗口/);
});
test('real setting API, backup import validation, restore and rejected atomic writes', () => {
  const storage = new Map();
  function open() {
    const calc = start(false,storage);
    Object.defineProperty(calc.device,'handheldMemory',{get: () => calc.api.handheldMemory});
    return calc;
  }
  const first = open();
  const {api} = first;
  first.keys(fillVariables);
  assert.equal(api.handheldMemory,false);
  assert.equal(api.setHandheldMemory('true'),false);
  assert.equal(api.setHandheldMemory(true),true);
  const saved = api.backup();
  assert.equal(api.parse(saved).cnOptions.handheldMemory,true);
  const bad = JSON.parse(saved);
  bad.data.cnOptions.handheldMemory = 1;
  assert.throws(() => api.parse(JSON.stringify(bad)),/无效/);
  const second = open();
  assert.equal(second.api.handheldMemory,true);
  second.api.changeLayout(true);
  assert.equal(second.api.setHandheldMemory(false),false);
  second.api.changeLayout(false);
  assert.equal(second.api.setHandheldMemory(false),true);
  assert.equal(open().api.handheldMemory,false);
  assert.equal(second.api.restore(second.api.parse(saved)),true);
  const third = open();
  assert.equal(third.api.handheldMemory,true);
  assert.equal(third.api.backup(),saved);
  third.keys('shift AC');
  storage.set = () => { throw Error('quota'); };
  assert.equal(third.next('power')(),false);
  assert.equal(third.api.backup(),saved);
  assert.match(third.api.warning,/存储/);
  assert.equal(third.api.setHandheldMemory(false),false);
  assert.equal(third.api.handheldMemory,true);
});
console.log(passed,'memory-policy scenarios passed');
