// Exercise the reported 3.0.0 differences in the unpacked app, after stopping HTTP.
// Each scenario starts on a fresh Chinese HOME screen in a disposable local profile.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press } = require('./modes.cjs');

const cases = [
  ['square', '1 2 sq sq sq exe', /256$/],
  ['factorial','1 2 sq catalog 2 2 exe',/24$/],
  ['reciprocal','1 2 sq shift pow exe',/1 4$/],
  ['outer', '1 2 pow 3 right sq exe', /64$/],
  ['inner', '1 2 pow 3 sq exe', /512$/],
  ['quartic', '7 3 2 9 exe 3 0 exe 2 5 exe 0 exe 0 exe', /无解/],
  ['two-zeros', '6 2 3 9 exe 3 0 exe 2 5 exe 0 exe 0 exe', /x₁ = 0/, 'down',/x₂ = 0/],
  ['tiny-roots','6 2 1 1 exe 0 exe − 1 exp Ans 3 0 exe', /1×10−15/, 'down', /−1×10−15/],
  ['nearby-roots','7 1 2 1 exe 0 exe − 1 exp Ans 2 2 exe', /−1E−11<x<1E−11/],
  ['residual','1 tools 1 sqrt 2 right sq − 2 shift ( 0 exe', /True/],
  ['large','1 tools 1 1 exp 1 4 shift ( 1 exp 1 4 + 1 exe',/False/],
  ['large-i','8 tools 1 1 exp 1 3 + shift 9 shift ( 1 exp 1 3 + 2 shift 9 exe',/False/],
  ['assign','1 1 exp 1 6 + 1 catalog 9 2 exe AC shift 4 − 1 exp 1 6 exe',/ 1$/],
  ['implicit','4 right right right right 3 exe up left shift ( 2 shift 2 1 exe up', /1 6 .*D1: =2×?E1/],
  ['complex','8 2 + 3 shift 9 exe variable ok 1 variable',/A = 2\+3i/, 'AC shift 4 exe',/2\+3i$/],
  ['normal','3 1 3 6 exe 3 5 exe 2 exe',/x 36 μ 35 σ 2 执行/,'ok',/0\.1760326634$/],
  ['cdf','3 2 0 exe 2 exe 1 exe 2 exe ok',/0\.382924922/],
  ['median','3 3 0 . 5 exe 1 exe 2 exe ok',/ 1$/],
  ['linear','2 2 1 exe 2 exe 3 exe up up up right 5 exe 7 exe 9 exe tools 2 1', /y=ax\+b a 2 b 3 r 1/],
  ['quadratic','2 2 1 exe 2 exe 3 exe up up up right 6 exe 1 1 exe 1 8 exe tools 2 2', /a 1 b 2 c 3/],
  ['base-symbol','1 7 exe variable ok 1 home 9 variable ok 2 exe',/ 7$/, 'AC format variable ok 2 exe',/00000007$/,'AC shift 4 exe',/0000000A$/],
  ['table','5 tools 3 x sq exe tools 2 1 exe 7 exe 1 exe home 1 x exe',/x 7$/],
  ['shared','3 4 2 2 exe 5 exe 0 . 3 exe home 3 5 2',/x 2 N 5 p 0\.3/],
  ['base-cycle','9 1 5 × 3 7 exe format',/0000022B$/, 'format',/二进制/,'format',/八进制/,'format',/十进制.*555$/],
  ['sort','2 2 3 exe 1 exe 2 exe up up up right 9 exe 5 exe 7 exe tools 5',/x升序/, '1', /1 1 5 2 2 7 3 3 9/],
  ['lock','2 1 1 2 variable',/A = 0/,'3 exe', /调用/],
  ['paste','4 7 exe up tools 5 down ok ok',/复制/],
  ['dot',' . tools 1 exe 1 exe 2 exe tools 2 exe 3 exe 4 exe catalog 1 1 catalog 1 6 catalog 1 2 exe',/VctA•VctB 11/],
  ['no-func','3 1 func',/正态概率密度/],
  ['lcm','1 catalog 3 2 Ans 6 shift ) 4 ) exe',/数学错误/],
  ['sinh','1 catalog 5 1 2 3 0 . 5 ) exe',/数学错误/],
  ['dms','1 1 0 0 0 0 0 0 0 shift x 0 shift x 0 shift x exe',/10000000$/],
  ['sum','1 catalog 1 3 x right 0 right 1 0 0 0 0 0 exe',/5000050000$/],
  ['no-operator','1 tools 1 5 exe',/无运算符/],
  ['no-real','6 2 1 tools 2 2 AC 1 exe 0 exe 1 exe', /无实根/],
  ['id','settings',/模拟器.*ID/,'ok',/计算/],
  ['split','8 settings 1 1 3 AC 2 + 3 shift 9 exe', /2 \+3i$/],
  ['reveal','6 2 1 tools 1 1 exe 3 exe 2 exe 1 2 − 1 exe − 2 exe', /True/,'down ok',/x₁ = −1/],
  ['table-mark','5 tools 1',/验/],
  ['equation-mark','6 2 1 tools 1',/验/],
  ['solver','6 3 x sq shift ( 2 exe 1 exe',/执行/, 'exe', /x = 1\.414213562/,'exe',/x²=2/],
  ['retain-memory','1 7 exe variable ok 1 shift AC on 1 shift 4 + shift exe exe',/14$/],
  ['retain-func','5 tools 3 x sq exe home 1 settings 1 1 3 AC func 1 3 ) exe',/ 9$/],
  ['retain-stats','2 1 4 exe 2 exe tools 3 1 tools 1',/x̄ 3/],
  ['matrix-temp','0 tools 1 exe 1 exe 2 exe 3 exe 4 exe catalog 1 1 exe',/MatAns/, 'ok',/MatA/,'home 1 home 0 catalog 1 5 exe',/未定义/],
  ['vector-temp','. tools 1 exe 1 exe 2 exe catalog 1 1 exe',/VctAns/,'ok',/VctA/,'home 1 home . catalog 1 5 exe',/未定义/]
];
const shotNames = new Set(['square','quartic','tiny-roots','residual','implicit','complex','normal','linear','sort','base-cycle','id','split','reveal','solver','table-mark','equation-mark','lock','nearby-roots','dot']);
async function run(engine) {
 const site=createSite({directory:process.argv[2] || '.'}), base=await site.start();
 const name=engine.name(), logs={}, errors=[], failures=[];
 const ctx=await engine.launchPersistentContext('',{
   ...(engine===chromium ? {channel:process.env.CHROME_CHANNEL || 'chrome'}:{}),
   viewport:{width:390,height:844},isMobile:true,hasTouch:true
 });
 const p=ctx.pages()[0]||await ctx.newPage();
 const shot=async id => {
   await p.evaluate(()=>document.fonts.ready);
   await p.screenshot({path:'test-results/review-'+name+'-'+id+'.png'});
 };
 const ready=async()=>p.waitForFunction(()=>navigator.serviceWorker.controller &&
   /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent));
 const snapshot=()=>p.evaluate(()=>calculatorData.parse(calculatorData.backup()));
 p.setDefaultTimeout(12000);
 p.on('pageerror',err=>errors.push(err.message));
 p.on('console',m=>{if(['error','warning'].includes(m.type())) errors.push(m.text())});
 p.on('requestfailed',r=>errors.push(r.url()));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))errors.push(r.url())});
 try {
   await p.goto(base);await ready();await site.stop();
   if(engine===chromium)await ctx.setOffline(true);
   console.log(name,ctx.browser().version(),site.current.build,'HTTP server stopped');
   for(const [label,...steps] of cases){
     await p.evaluate(()=>localStorage.clear()); // isolated profile and random loopback origin
     await p.reload();await ready();
     logs[label]=[];
     for(let i=0;i<steps.length;i+=2){
       const captured=await press(p,steps[i].trim());
       logs[label].push({keys:steps[i],screen:captured});
       if(label==='lock' && i===0) assert.equal(await p.locator('#screen .lock-icon').count(),1);
       if(!steps[i+1].test(captured)) failures.push([label,steps[i],captured,String(steps[i+1])]);
       if(shotNames.has(label))await shot(label+'-'+i/2);
       if(engine===chromium){
         await p.evaluate(()=>document.fonts.ready);
         await p.locator('#screen').screenshot({path:'test-results/lcd310-'+label+'-'+i/2+'.png'});
       }
     }
     const state=await snapshot();
     if(label==='paste')assert.equal(state.sheet.A3,'7');
     if(label==='lock')assert.equal(state.mem.A,0);
     if(label==='split')assert.equal(await p.locator('.complex-lines>span').count(),2);
     if(label==='implicit'){
       await require('./modes.cjs').international(p);
       assert.equal((await snapshot()).sheet.D1,'=2×E1');
       await press(p,'home ok right right right');
       assert.match(await press(p,''), /1 6 .*D1: =2×E1/);
     }
     assert.equal(await p.evaluate(()=>calculatorData.warning),'',label);
   }
   await press(p,'home 1 1 exp 1 6 + 1 catalog 9 2 exe home 8 2 + 3 shift 9 exe variable down ok 1');
   const before=await snapshot();
   assert.equal(before.mem.A,'10000000000000001');
   assert.deepEqual(before.mem.B,{re:2,im:3});
   await p.reload();await ready();assert.deepEqual(await snapshot(),before);
   assert.match(await press(p,'home 1 shift 4 − 1 exp 1 6 exe'),/ 1$/);
   assert.match(await press(p,'home 8 shift 5 exe'),/2\+3i$/);
   fs.writeFileSync('test-results/review-'+name+'.json',JSON.stringify(logs,null,2)+'\n');
   assert.deepEqual(failures,[]);assert.deepEqual(errors,[]);
   console.log(name,'PASS',cases.length,'offline scenarios, model switch, exact and complex values across restart, no console or request errors');
 }catch(err){console.error(name,failures,errors);await shot('failure');throw err}
 finally{await ctx.close();await site.stop()}
}
(async()=>{
 fs.mkdirSync('test-results',{recursive:true});
 for(const engine of [chromium,webkit])await run(engine);
})().catch(e=>{console.error(e);process.exitCode=1});
