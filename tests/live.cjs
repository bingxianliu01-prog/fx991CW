// Check a served app against an unpacked release in disposable, isolated profiles.
// Arguments: <HTTPS directory or local> [expected dist] [second origin or local]
// Only synthetic records are changed. This test makes no site administration calls.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const {chromium, webkit} = require('playwright');
const {createSite} = require('./site.cjs');
const {layout, inputAndBackup, ready, snapshot} = require('./pwa.cjs');
const {international, runModes, press} = require('./modes.cjs');
const [target, expected='dist', migrateTo] = process.argv.slice(2);
const baseline = require('./baseline.json');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function inventory(dir) {
  const worker = fs.readFileSync(path.join(dir,'sw.js'),'utf8');
  const build = worker.match(/^const BUILD = "([a-f0-9]+)";/m)[1];
  const version = worker.match(/^const VERSION = "([\d.]+)";/m)[1];
  const files = JSON.parse(worker.match(/^const ASSETS = (\{[^;]+\});/m)[1]);
  for(const [file, hash] of Object.entries(files)){
    assert.match(file,/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/);
    assert.equal(digest(fs.readFileSync(path.join(dir,file))),hash,file);
  }
  return {worker, build, version, files};
}
async function openSite(target,dir) {
  const meta=inventory(dir);
  if(target==='local') {
    const site=createSite({directory:dir});
    return {...meta,base:await site.start(),stop:()=>site.stop()};
  }
  if(!target)throw Error('Specify local or an HTTPS directory URL');
  const url=new URL(target);
  assert.ok(url.protocol==='https:' && !url.username && !url.password && !url.search && !url.hash);
  if(!url.pathname.endsWith('/'))url.pathname+='/';
  return {...meta,base:url.href,stop:async()=>{}};
}
async function inspectCache(p,site) {
  const actual=await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready;
    const cachesHere=(await caches.keys()).filter(k=>k.startsWith('fx991cw:'+location.pathname+':'));
    const results={};
    for(const name of cachesHere) {
      const cache=await caches.open(name);
      for(const req of await cache.keys()) {
        const res=await cache.match(req);
        const bytes=await crypto.subtle.digest('SHA-256',await res.arrayBuffer());
        results[req.url]=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
      }
    }
    return {scope:reg.scope,worker:reg.active.scriptURL,names:cachesHere,files:results};
  });
  assert.equal(actual.scope,site.base);
  assert.equal(actual.worker,site.base+'sw.js');
  assert.deepEqual(actual.names,['fx991cw:'+new URL(site.base).pathname+':'+site.build]);
  assert.deepEqual(actual.files,Object.fromEntries(Object.entries(site.files).map(([k,v])=>[site.base+k,v])));
}
async function loadOnline(ctx,p,site) {
  const res=await p.goto(site.base,{waitUntil:'domcontentloaded'});
  assert.equal(res.status(),200);
  assert.equal(p.url(),site.base);
  // Use the same trust store and transport as the browser installing the worker.
  const worker=await p.evaluate(async()=>{
    const r=await fetch('./sw.js',{cache:'no-store',redirect:'error'});
    if(r.status!==200)throw Error('Worker HTTP '+r.status);
    const hash=await crypto.subtle.digest('SHA-256',await r.arrayBuffer());
    return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
  });
  assert.equal(worker,digest(site.worker),'served worker must match the selected release');
  await ready(p);
  await p.evaluate(()=>document.fonts.ready);
  await inspectCache(p,site);
  const txt=await p.locator('#version').innerText();
  assert.ok(txt.includes(site.version)&&txt.includes(site.build.slice(0,7)),txt);
}
async function repair(p,site){
  assert.ok(await p.evaluate(async()=>{
    const key=(await caches.keys()).find(n=>n.startsWith('fx991cw:'+location.pathname+':'));
    return (await caches.open(key)).delete('./fonts/digit.woff2');
  }));
  await p.click('#app-menu');
  await p.waitForFunction(()=>document.querySelector('#connection').textContent.includes('未就绪'));
  await p.click('#check');
  await p.waitForFunction(()=>document.querySelector('#connection').textContent.includes('可离线使用'));
  await p.click('#close');
  await inspectCache(p,site);
}
async function cold(ctx,p,site,saved) {
  const r=await p.goto(site.base);
  assert.ok(r.ok());
  await ready(p);
  if(ctx.browser().browserType()===chromium)assert.equal(await p.evaluate(()=>navigator.onLine),false);
  assert.deepEqual(await snapshot(p),saved);
  await inspectCache(p,site);
  assert.match(await press(p,'ok up'),/42$/);
}
async function run(engine){
  const label=engine.name();
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'calculator-acceptance-'));
  const issues=[];
  let ctx,site,dest;
  // WebKit's emulated offline mode can reject even a service-worker response.
  // An isolated browser-only deny proxy closes every connection instead. The
  // local test site is also stopped. Never change system networking.
  let blocked=0;
  const deny=require('node:net').createServer(s=>{blocked++;s.destroy()});
  await new Promise((resolve,reject)=>deny.once('error',reject).listen(0,'127.0.0.1',resolve));
  const launch=async(offline=false)=>{
    ctx=await engine.launchPersistentContext(profile,{
      ...(engine===chromium?{channel:process.env.CHROME_CHANNEL||'chrome'}:{}),
      ...(offline&&engine===webkit?{proxy:{server:'http://127.0.0.1:'+deny.address().port}}:{}),
      isMobile:true,hasTouch:true,viewport:{width:390,height:844},acceptDownloads:true
    });
    ctx.setDefaultTimeout(30000);
    if(offline&&engine===chromium)await ctx.setOffline(true);
    if(offline&&engine===webkit&&site.base.startsWith('https://')){
      const control=await ctx.newPage();
      const start=blocked;
      // A path outside the calculator's cache must be unreachable.
      await assert.rejects(control.goto(site.base+'__offline_control__',{timeout:7000}));
      await control.close();
      assert.ok(blocked>start,'WebKit must use the browser-only deny proxy');
      console.log(label,'PASS uncached navigation blocked by local deny proxy');
    }
    return newPage(ctx.pages()[0]||await ctx.newPage());
  };
  function newPage(p) {
    p.on('pageerror',e=>issues.push(e.message));
    p.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,200))});
    p.on('requestfailed',r=>issues.push(r.url().split('?')[0]+' '+r.failure()?.errorText));
    p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url().split('?')[0])});
    return p;
  }
  try{
    site=await openSite(target,expected);
    let p=await launch();
    console.log(label,ctx.browser().version(),site.base,site.version,site.build);
    await loadOnline(ctx,p,site);
    if(engine===chromium){
      const tab=await ctx.newCDPSession(p);
      const {manifest,errors}=await tab.send('Page.getAppManifest');
      assert.deepEqual(errors,[]);
      assert.deepEqual((await tab.send('Page.getInstallabilityErrors')).installabilityErrors,[]);
      for(const name of ['scope','startUrl','id'])assert.equal(manifest[name],site.base);
      assert.equal(manifest.display,'kStandalone');
      console.log(label,'PASS manifest scope, start, ID, standalone and installability');
    }
    // Test the unmodified first response, including anything the host injects.
    // A subsequent SW-controlled navigation is a distinct measurement.
    const covered=[];
    for(const [width,height] of [[1440,900],[768,1024],[320,568],[375,667],[430,932],[568,320],[667,375],[844,390],[390,844]]){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const blocked=await p.evaluate(()=>[...document.querySelectorAll('.hit,#app-menu,#screen')].flatMap(el=>{
        const r=el.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
        return el.contains(top)?[]:[(el.dataset.key||el.id)+' under '+(top?.localName||'outside')+(top?.id?'#'+top.id:'')];
      }));
      if(blocked.length){
        covered.push(width+'x'+height+' '+blocked.join(', '));
        await p.screenshot({path:'test-results/public-'+label+'-first-'+width+'.png'});
      }
    }
    if(covered.length)console.error(label,'FIRST VISIT HIT TEST',covered);
    await p.reload();
    await ready(p);
    await layout(p,'public-'+label);
    await repair(p,site);
    console.log(label,'PASS 9 viewports, 48 keys, safe areas, registration, worker and',Object.keys(site.files).length,'cache hashes including repaired font');
    await international(p);
    await site.stop();
    if(engine===chromium)await ctx.setOffline(true);
    else{await ctx.close();p=await launch(true)}
    await p.goto(site.base+'index.html?offline=test');
    await ready(p);
    await p.evaluate(()=>document.fonts.ready);
    const fonts=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family));
    assert.equal(fonts.length,Object.keys(site.files).filter(f=>f.startsWith('fonts/')).length);
    const traces=await runModes(p);
    traces.fraction=traces.fraction.replace(/\+\s*/, '+ ');
    assert.deepEqual(traces,baseline);
    const saved=await inputAndBackup(p,'public-'+label,profile);
    console.log(label,'PASS offline 13 modes, 26 baseline results, backup, invalid/cancel/restore, fonts',fonts.join(','));
    await ctx.close();
    p=await launch(true);
    await cold(ctx,p,site,saved);
    console.log(label,'PASS cold offline start and Ans history');
    if(migrateTo){
      dest=await openSite(migrateTo,'dist');
      assert.notEqual(new URL(site.base).origin,new URL(dest.base).origin);
      if(engine===chromium)await ctx.setOffline(false);
      else{await ctx.close();p=await launch();await p.goto(site.base);await ready(p)}
      const second=newPage(await ctx.newPage());
      await loadOnline(ctx,second,dest);
      await press(second,'1 9 exe');
      const original=await snapshot(second);
      assert.equal(original.ans,'9');
      const file=path.join(profile,'test-backup.json');
      await second.click('#app-menu');
      await second.setInputFiles('#backup-file',file);
      await second.click('#cancel-import');
      assert.deepEqual(await snapshot(second),original);
      await second.setInputFiles('#backup-file',file);
      await second.waitForSelector('#confirm');
      assert.deepEqual(await snapshot(second),original);
      await Promise.all([second.waitForEvent('load'),second.click('#restore')]);
      await ready(second);
      assert.deepEqual(await snapshot(second),saved);
      assert.deepEqual(await snapshot(p),saved);
      await dest.stop();
      await ctx.close();
      const next=await launch(true);
      await cold(ctx,next,dest,saved);
      await next.goto(site.base);
      await ready(next);
      assert.deepEqual(await snapshot(next),saved);
      console.log(label,'PASS cross-origin',site.version,'→',dest.version,'full snapshot equality, destination cancel, both origins restart offline');
    }
    assert.deepEqual(issues,[]);
    console.log(label,'PASS no console, network or page errors');
    assert.deepEqual(covered,[],'First visit hit test failed. See recorded device sizes above.');
  }finally{
    if(issues.length)console.error('Page issues',issues.slice(0,5));
    deny.close();
    await ctx?.close();await site?.stop();await dest?.stop();
    fs.rmSync(profile,{recursive:true,force:true});
  }
}
(async()=>{
  fs.mkdirSync('test-results',{recursive:true});
  for(const engine of [chromium,webkit]) {
    try{await run(engine)}catch(error){console.error(engine.name(),error);process.exitCode=1}
  }
})();
