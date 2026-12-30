// Switch between two real unpacked releases on the same disposable origin.
'use strict';
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createSite}=require('./site.cjs');
const {ready,snapshot}=require('./pwa.cjs');
const {press,runModes,international}=require('./modes.cjs');
const previousDirectory=process.argv[2];
if(!previousDirectory)throw Error('Pass the directory of the earlier deployment');
function version(dir){
  return fs.readFileSync(path.join(dir,'sw.js'),'utf8').match(/^const VERSION = "([^"]+)";/m)[1];
}
async function run(engine){
  const site=createSite({directory:'dist',previousDirectory});
  const base=await site.start();
  const ctx=await engine.launchPersistentContext('',engine===chromium?{channel:process.env.CHROME_CHANNEL||'chrome'}:{});
  const p=ctx.pages()[0]||await ctx.newPage();
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  async function check(dir) {
    await ready(p);
    await p.waitForFunction(v=>document.querySelector('#version').textContent.includes(v),version(dir));
    assert.equal(await p.evaluate(()=>calculatorData.warning),'');
  }
  try {
    await p.goto(base);
    await check('dist');
    await international(p);
    await runModes(p);
    await press(p,'ok AC 6 × 7 exe');
    const original=await snapshot(p);
    assert.equal(original.ans,'42');
    assert.deepEqual(original.arrays.VctA,[3,4]);
    for(const [key,dir] of [['before',previousDirectory],['original','dist']]){
      site.use(key);
      await p.click('#app-menu');
      await p.click('#check');
      await p.waitForSelector('#apply-update');
      await Promise.all([p.waitForEvent('load'),p.click('#apply-update')]);
      await check(dir);
      assert.deepEqual(await snapshot(p),original);
      await site.stop();
      await p.reload();
      await check(dir);
      assert.deepEqual(await snapshot(p),original);
      assert.equal((await p.evaluate(()=>caches.keys())).length,1);
      console.log(engine.name(),version(dir),'PASS rollback/restore, offline reload, one scoped cache, full data snapshot');
      if(key==='before')assert.equal(await site.start(),base);
    }
    assert.deepEqual(errors,[]);
  }finally{await ctx.close();await site.stop()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(e=>{console.error(e);process.exitCode=1});
