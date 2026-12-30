// No HTTP server for embedded tests. All HTTPS requests are intercepted in
// memory and matched to the resource pack; the file panel alone is mocked.
// Optional arguments are test-only JSON files exported by the Apple test app.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press, international } = require('./modes.cjs');
const { runAlgebra } = require('./algebra.cjs');
const { runCalculus } = require('./calculus.cjs');
const { runDataModes } = require('./data-modes.cjs');
const { runCatalog } = require('./catalog.cjs');
const { version } = require('../package.json');
const baseline = require('./baseline.json');
const fixture = fs.readFileSync('tests/apple-native.js','utf8');
const root = path.resolve('build/client-web');
const docs = 'test-results/clients/';
fs.mkdirSync(docs,{recursive:true});
const origin = 'https://appassets.androidplatform.net/';
const raw = page => page.evaluate(()=>calculatorData.backup());
const errors = (page, issues) => {
  page.on('pageerror',e=>issues.push(String(e)));
  page.on('console',m=>{if (['error','warning'].includes(m.type())) issues.push(m.text());});
  page.on('requestfailed',r=>issues.push(r.url()));
  page.on('response',r=>{if(r.status()>=400)issues.push(r.url())});
};
async function screen(page, engine) {
  for(const [width,height] of [[320,568],[412,892],[892,412],[1440,900],[600,850]]) {
    await page.setViewportSize({width,height});
    await page.waitForTimeout(170);
    const count=await page.evaluate(()=>{
      let count=0;
      for (const el of document.querySelectorAll('.hit,#app-menu,#screen')) {
        const r=el.getBoundingClientRect();
        if(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
           !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))) throw Error(el.dataset.key||el.id);
        count++;
      }
      return count;
    });
    assert.equal(count,50);
    if(width===412||width===892) await page.screenshot({path:docs+engine+'-'+width+'.png'});
  }
}
async function importNative(page,text) {
  await page.click('#app-menu');await page.click('#import');
  await reply(page,'open','ok',text);
  await page.waitForSelector('#confirm');
  await Promise.all([page.waitForEvent('load'),page.click('#restore')]);
  assert.deepEqual(JSON.parse(await raw(page)),JSON.parse(text));
}
async function reply(page,action,status,text='') {
  const msg=await page.evaluate(()=>window.sent.shift());
  assert.equal(msg?.action,action);
  await page.evaluate(([id,status,text])=>{
    // An old callback must not resolve a new picker's request.
    fxReply(id+101,'ok','wrong');
    fxReply(id,status,text);
  },[msg.id,status,text]);
  return msg;
}
async function throughPWA(browser,texts,issues) {
  const site=createSite({directory:'dist'}),url=await site.start();
  const context=await browser.newContext();
  try {
    const p=await context.newPage(); errors(p,issues);
    const ready=()=>p.waitForFunction(()=>navigator.serviceWorker.controller&&/可离线使用|当前离线/.test(document.querySelector('#connection').textContent));
    await p.goto(url); await ready(); await site.stop();
    for(const text of texts){
      await p.click('#app-menu');
      await p.setInputFiles('#backup-file',{name:'native.json',mimeType:'application/json',buffer:Buffer.from(text)});
      await p.waitForSelector('#confirm');
      await Promise.all([p.waitForEvent('load'),p.click('#restore')]);await ready();
      assert.deepEqual(JSON.parse(await raw(p)),JSON.parse(text));
    }
    await press(p,'home 1 AC 6 × 7 exe');
    await p.click('#app-menu');
    const [download]=await Promise.all([p.waitForEvent('download'),p.click('#export')]);
    const copy=fs.readFileSync(await download.path(),'utf8');
    assert.deepEqual(JSON.parse(copy),JSON.parse(await raw(p)));
    return copy;
  } finally { await context.close();await site.stop(); }
}
async function run(engine) {
  const name=engine.name(),issues=[],files=new Set(),unexpected=[];
  const browser=await engine.launch(engine===chromium?{channel:process.env.CHROME_CHANNEL||'chrome'}:{});
  const ctx=await browser.newContext({viewport:{width:412,height:892},deviceScaleFactor:2,hasTouch:true});
  ctx.setDefaultTimeout(9000);
  let update=false;
  try {
    // WK Playwright's offline toggle also refuses file: navigation. Both
    // engines must resolve every page request through this asset allowlist.
    await ctx.route('**/*',async route=>{
      const url=route.request().url();
      const file=url.startsWith(origin)?url.slice(origin.length):'';
      if (!/^(?:(?:fonts|icons)\/)?[\w.-]+\.(?:html|png|woff2|css|js|svg)$/.test(file) ||
          !fs.existsSync(path.join(root,file))) {
        unexpected.push(url);return route.abort();
      }
      files.add(file);
      if(file==='index.html'&&update) return route.fulfill({contentType:'text/html; charset=utf-8',
        body:fs.readFileSync(path.join(root,file),'utf8').replace('data-version="'+version+'"','data-version="next-test"')});
      return route.fulfill({path:path.join(root,file)});
    });
    if(engine===chromium)await ctx.setOffline(true);
    await ctx.addInitScript(()=>{
      // Force the older WebView fallbacks for editing compound expressions.
      delete window.structuredClone;
      delete Array.prototype.at;
      delete String.prototype.at;
      delete Object.hasOwn;
      window.sent=[];
      window.fxNative={postMessage(s){window.sent.push(JSON.parse(s));}};
    });
    const page=await ctx.newPage(); errors(page,issues);
    await page.goto(origin+'index.html');
    assert.ok(await page.evaluate(()=>window.cwClient?.version));
    await screen(page,name);
    const result=await page.evaluate(fixture+"('fresh')");
    assert.equal(Object.keys(result.modes).length,13);
    for(const [k,v] of Object.entries(result.modes))assert.equal(v,baseline[k],k);
    console.log(name,'PASS fresh launch, 13 PWA baseline matches, 48 targets in 5 viewports, language and model switching, precision');
    const original=await raw(page);
    await page.click('#app-menu');
    await page.click('#export');
    const exported=await reply(page,'save','ok');
    assert.equal(exported.text,original);
    assert.match(exported.name,/^fx-999CN-CW-II-.*\.json$/);
    await page.click('#export');await reply(page,'save','cancel');
    assert.match(await page.innerText('#backup-status'),/取消/);
    await page.click('#export');await reply(page,'save','error');
    assert.match(await page.innerText('#backup-status'),/无法保存/);
    for(const value of ['{','{}','{"__proto__":{}}','你'.repeat(710000)]){
      await page.click('#import');await reply(page,'open','ok',value);
      assert.match(await page.innerText('#backup-status'),/无法导入/);
      assert.ok(await page.isHidden('#confirm'));
    }
    await page.click('#import');await reply(page,'open','cancel');
    assert.ok(await page.isHidden('#confirm'));
    await page.click('#import');await reply(page,'open','ok',original);
    await page.waitForSelector('#confirm');
    await page.evaluate(()=>fxBack());assert.ok(await page.isHidden('#confirm'));
    await page.click('#import');await page.click('#close');await reply(page,'open','ok',original);
    assert.equal(await raw(page),original);
    update=true;await page.reload();
    assert.equal(await page.evaluate(()=>cwClient.version),'next-test');
    assert.equal(await raw(page),original);
    assert.ok((await page.evaluate(fixture+"('restart')")).ok);
    await page.keyboard.press('Escape');await press(page,'home 1 AC');
    await page.keyboard.type('21*2');await page.keyboard.press('Enter');
    assert.match(await page.textContent('#announce'),/42$/);
    console.log(name,'PASS keyboard, simulated newer shell, back, cancellation, stale callback, invalid and oversized files');
    const nativeFiles=process.argv.slice(2).map(f=>fs.readFileSync(f,'utf8'));
    const pwaCopy=await throughPWA(browser,[original,...nativeFiles],issues);
    await importNative(page,pwaCopy);
    assert.equal(String(JSON.parse(await raw(page)).data.ans),'42');
    console.log(name,'PASS embedded → offline PWA → embedded, byte-preserving model data;',nativeFiles.length,'additional native backup(s)');
    await international(page);
    let n=0;
    for(const suite of [runCalculus,runAlgebra,runDataModes,runCatalog]){
      await press(page,'home settings 3 3 2');
      const results=await suite(page); n+=Object.keys(results).length;
    }
    // Use physical coordinates as well as the command sequences above.
    await page.setViewportSize({width:412,height:892});
    await page.waitForTimeout(250);
    const targets=await page.evaluate(()=>{
      window.hits=[];
      document.addEventListener('click',event=>{
        const target=event.target.closest('.hit');
        if(target) window.hits.push(target.dataset.key);
      },true);
      return [...document.querySelectorAll('.hit')].map(el=>{
        const r=el.getBoundingClientRect();
        return {key:el.dataset.key,x:r.x+r.width/2,y:r.y+r.height/2};
      });
    });
    for(const {x,y} of targets) await page.touchscreen.tap(x,y);
    assert.deepEqual(await page.evaluate(()=>window.hits),targets.map(t=>t.key));
    console.log(name,'PASS 48 real touch dispatches in the embedded page');
    for(const required of ['index.html','calculator.js','fonts/menu-han.woff2','fonts/lcd.woff2','client.js'])
      assert.ok(files.has(required),required);
    assert.deepEqual(unexpected,[]);assert.deepEqual(issues,[]);
    assert.equal(await page.evaluate(async()=> (await navigator.serviceWorker.getRegistrations()).length),0);
    console.log(name,'PASS',n,'additional shared key traces with fallback APIs, zero external requests, SW registrations, resource or console errors');
  } finally {await browser.close()}
}
(async()=>{for(const e of [chromium,webkit])await run(e)})().catch(e=>{console.error(e);process.exitCode=1});
