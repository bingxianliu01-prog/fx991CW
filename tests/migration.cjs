// Generate a reproducible offline PWA export for native pickers.
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createSite}=require('./site.cjs');
const {international,runModes,press}=require('./modes.cjs');
(async()=>{
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  const site=createSite({directory:'dist'});
  try {
    const p=await browser.newPage();
    await p.goto(await site.start());
    await p.waitForFunction(()=>navigator.serviceWorker.controller&&document.querySelector('#connection').textContent.includes('可离线使用'));
    await site.stop();
    await p.context().setOffline(true);
    await international(p);
    await runModes(p);
    await p.click('#app-menu');await p.click('#layout-cn');
    await press(p,'home 1 AC 3 2 1 exe');
    await p.click('#app-menu');
    const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#export')]);
    fs.mkdirSync('test-results/clients',{recursive:true});
    const output='test-results/clients/pwa.json';
    await dl.saveAs(output);
    const {data}=JSON.parse(fs.readFileSync(output,'utf8'));
    assert.equal(String(data.ans),'321');
    assert.equal(String(data.mem.A),'26');
    assert.deepEqual(data.arrays.MatA,[[1,2],[3,4]]);
    assert.deepEqual(data.arrays.VctA,[3,4]);
    assert.ok(data.history.length>5&&Object.keys(data.sheet).length);
    console.log('PASS offline PWA export',data.ans,data.mem.A,data.history.length);
  } finally {await browser.close();await site.stop()}
})().catch(e=>{console.error(e);process.exitCode=1});
