// Exercise the unpacked release over loopback. Use a disposable persistent
// profile for each engine and stop HTTP before exercising the calculator.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press } = require('./modes.cjs');
const folder = 'test-results/';
async function run(engine) {
  const name=engine.name(), site=createSite({directory: process.argv[2] || '.'});
  const base=await site.start(), errors=[];
  const ctx=await engine.launchPersistentContext('',{
    ...(engine===chromium ? {channel:process.env.CHROME_CHANNEL || 'chrome'} : {}),
    viewport:{width:390,height:844}, isMobile:true, hasTouch:true,
  });
  const p=ctx.pages()[0]||await ctx.newPage();
  ctx.setDefaultTimeout(10000);
  const shot=async (id,full=false)=>{
    await p.evaluate(()=>document.fonts.ready);
    return (full ? p : p.locator('#screen')).screenshot({path:folder+'v320-'+name+'-'+id+'.png'});
  };
  const keys=async (seq,pattern)=>{
    const shown=await press(p,seq);
    if(pattern)assert.match(shown,pattern,seq+' → '+shown);
    return shown;
  };
  const snap=()=>p.evaluate(()=>calculatorData.parse(calculatorData.backup()));
  const ready=()=>p.waitForFunction(()=>navigator.serviceWorker.controller &&
    /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent));
  const policy=async (enabled)=>{
    await p.click('#app-menu');
    await p.locator('#device-options').evaluate(el=>el.open=true);
    const selector=enabled?'#policy-device':'#policy-save';
    await p.click(selector);
    assert.equal(await p.getAttribute(selector,'aria-pressed'),'true');
    if(enabled)await shot('policy',true);
    await p.click('#close');
  };
  const reset=async (kind,proceed,initialFocus=true)=>{
    await p.waitForSelector('#reset-guard[open]');
    assert.match(await p.textContent('#reset-title'),kind);
    if(initialFocus)assert.equal(await p.evaluate(()=>document.activeElement.id),'keep-values');
    await p.click(proceed ? '#clear-values':'#keep-values');
    assert.equal(await p.locator('dialog[open]').count(),0);
  };
  const id=async ()=>{
    await keys('settings',/模拟器 ID.*本机/);
    const digits=await p.locator('.device-digits').textContent();
    assert.match(digits,/^\d{24}$/);
    assert.ok(!(await p.evaluate(()=>calculatorData.backup())).includes(digits));
    return digits;
  };
  const cursor=async (rows,atEnd)=>{
    const dims=await p.evaluate(()=>{
      const entry=document.querySelector('.linear .entry');
      const area=entry.getBoundingClientRect(),caret=entry.querySelector('.cursor').getBoundingClientRect();
      return {rows:entry.clientHeight / parseFloat(getComputedStyle(entry).lineHeight),
        top:caret.top-area.top,bottom:area.bottom-caret.bottom,
        overflow:entry.scrollHeight>entry.clientHeight+10,pos:entry.scrollTop};
    });
    assert.ok(Math.abs(dims.rows-rows)<0.15,JSON.stringify(dims));
    assert.ok(dims.overflow && dims.top>=-1 && dims.bottom>=-1,JSON.stringify(dims));
    assert.equal(dims.pos>2,atEnd);
  };
  const number=async (label,seq,value)=>{
    const screen=await keys('home 1 AC '+seq+' exe');
    assert.doesNotMatch(screen,/错误|超时/);
    const ans=(await snap()).ans;
    assert.ok(Math.abs(+ans-value)<=Math.abs(value)*1e-12,label+' '+screen+' actual '+ans);
    console.log(name,label,ans);
    await shot(label);
  };
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
  p.on('requestfailed',r=>errors.push(r.url()));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))errors.push(r.url())});
  try {
    await p.goto(base);await ready();await site.stop();
    if(engine===chromium)await ctx.setOffline(true);
    console.log(name,ctx.browser().version(),site.current.build,'HTTP server stopped');
    const localID=await id();await shot('device');
    await keys('AC',/计算/);await p.reload();await ready();
    assert.equal(await id(),localID);await keys('back',/计算/);
    await keys('1 settings',/计算设置/);
    const items=()=>p.locator('.menu .item-label').allTextContents();
    assert.deepEqual(await items(),['计算设置','系统设置','复位']);
    await shot('settings');
    await keys('pgdown');assert.match((await items()).join(' '),/数学实验.*二维码.*应用与数据/);
    await keys('pgup down right');
    assert.deepEqual(await items(),['对比度','语言','字体大小','选项编号']);
    await keys('4 2');
    assert.equal(await p.locator('.choice.chosen').count(),1);
    assert.equal(await p.locator('[aria-pressed="true"] .item-label').textContent(),'关');
    assert.equal(await p.locator('.option-no').count(),0);
    await keys('1 back 1');
    const contrasts=new Set();
    await keys('left left left left');
    for(let i=0;i<9;i++){
      contrasts.add(await p.locator('#screen').evaluate(el=>getComputedStyle(el).opacity));
      if(i<8)await keys('right');
    }
    assert.equal(contrasts.size,9);
    await keys('left left left left AC settings 1 1');
    await shot('input');
    await keys('3 AC '+('1 + '.repeat(117))+'1');
    await cursor(4,true);await shot('normal');
    await keys('shift left');await cursor(4,false);
    await keys('shift right settings 2 3 2 AC');
    await cursor(6,true);await shot('compact');
    await p.setViewportSize({width:844,height:390});
    await keys('shift left');await cursor(6,false);
    await keys('shift right');await cursor(6,true);
    await p.waitForFunction(()=>document.querySelector('.wide'));
    await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    await shot('landscape',true);
    await p.setViewportSize({width:390,height:844});
    await keys('exe',/118$/);
    await keys('AC settings 1 1 1 AC settings 2 3 1 AC tools 2 2 AC',/M/);
    await keys('tools 2 1 AC');
    console.log(name,'PASS simulator ID, menus, radio changes, contrast and four/six visible rows with caret in both orientations');

    await number('polynomial','catalog 1 3 2 × x + 1 right 1 right 1 0 0 0 0 0 0',1000002000000);
    await number('geometric','catalog 1 3 0 . 5 pow x right right 0 right 1 0 0 0 0 0 0',2);
    await number('trig','catalog 1 3 cos 9 0 × x ) right 0 right 1 0 0 0 0 0 0',1);
    await number('harmonic','catalog 1 3 1 ÷ x right 1 right 1 0 0 0 0 0 0',14.392726722865724);
    await number('product','catalog 1 4 ( Ans 1 ) right 1 right 1 0 0 0 0 0 1',-1);
    await keys('AC catalog 1 3 1 ÷ x right 0 right 1 0 0 0 0 0 0 exe',/数学错误/);
    await keys('AC catalog 1 3 sqrt x right right 1 right 9 9 9 9 9 9 9 9 9 9 exe',/超时/);
    await number('difference','1 exp 8 0 right + 1 − 1 exp 8 0',1);
    await number('tan','tan 9 0 − 1 exp Ans 3 0 right )',180/Math.PI*1e30);
    await keys('AC tan 9 0 ) exe',/数学错误/);
    await number('ln','shift log 1 + 1 exp Ans 3 0 right )',1e-30);
    console.log(name,'PASS direct series, internal zero denominator, safe timeout, precision and true singularity');

    await keys('AC 7 exe variable ok 1');
    assert.ok(!(await snap()).cnOptions?.handheldMemory);
    await policy(true);await p.reload();await ready();
    assert.ok((await snap()).cnOptions.handheldMemory);
    await keys('1 shift AC');
    const saved=await snap();
    await shot('guard',true);
    await p.keyboard.press('9');await p.keyboard.press('Escape');
    await p.waitForSelector('#reset-guard',{state:'hidden'});
    assert.deepEqual(await snap(),saved);
    await keys('shift AC');
    assert.equal(await p.evaluate(()=>document.activeElement.id),'keep-values');
    const download=p.waitForEvent('download');await p.click('#save-first');
    const exported=fs.readFileSync(await (await download).path(),'utf8');
    assert.deepEqual(JSON.parse(exported).data,saved);assert.ok(!exported.includes(localID));
    await reset(/关机/,true,false);assert.equal(await p.locator('#screen').textContent(),'');
    await keys('on');assert.equal((await snap()).mem.A,0);assert.equal(+(await snap()).ans,0);
    assert.deepEqual((await snap()).history,saved.history);
    await p.click('#app-menu');
    await p.setInputFiles('#backup-file',{name:'memory.json',mimeType:'application/json',buffer:Buffer.from(exported)});
    await p.waitForSelector('#confirm');assert.match(await p.textContent('#preview'),/模拟清除/);
    await Promise.all([p.waitForEvent('load'),p.click('#restore')]);await ready();
    assert.deepEqual(await snap(),saved);assert.equal(await id(),localID);
    await keys('ok 5 tools 3 x sq exe home 1 settings 1 1 3');
    await reset(/函数/,false);assert.ok((await snap()).defs.f);
    await keys('3');await reset(/函数/,true);assert.deepEqual((await snap()).defs,{});
    assert.equal((await snap()).cfg.io,'LineI/LineO');
    await keys('AC home 2 1 4 exe 2 exe tools 3 1');
    await reset(/样本/,false);assert.deepEqual((await snap()).stats.filter(row=>row[0]!==''),[[4],[2]]);
    await keys('1');await reset(/样本/,true);
    assert.deepEqual((await snap()).stats,Array.from({length:80},()=>['',1]));assert.ok((await snap()).cfg.freq);
    await policy(false);
    await keys('home 1 8 exe shift AC on');assert.equal(+(await snap()).ans,8);
    assert.ok(!(await snap()).cnOptions?.handheldMemory);
    console.log(name,'PASS opt-in, keyboard isolation, cancel, clear, offline JSON export, restore, unchanged ID, three limited memory resets and default retention');
    // A pending operation must not overwrite newer data saved in another window.
    await policy(true);
    await keys('home 1 7 exe variable ok 1 shift AC');
    const peer=await ctx.newPage();
    await peer.goto(base);
    await peer.waitForFunction(()=>navigator.serviceWorker.controller);
    await press(peer,'1 9 exe variable ok 1');
    await p.waitForFunction(()=>calculatorData.warning.includes('另一个窗口'));
    await reset(/关机/,true);
    assert.equal((await snap()).mem.A,7);
    await peer.reload();await peer.waitForFunction(()=>navigator.serviceWorker.controller);
    assert.equal(await peer.evaluate(()=>calculatorData.parse(calculatorData.backup()).mem.A),9);
    await peer.close();
    // Blocking persistent storage must not require a network identity service.
    await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{
      get(){throw new Error('Blocked for test')},configurable:true,
    }));
    await p.reload();await ready();
    await keys('settings',/模拟器 ID.*临时/);
    const temp=await p.locator('.device-digits').textContent();
    assert.match(temp,/^\d{24}$/);
    await keys('back settings');
    assert.equal(await p.locator('.device-digits').textContent(),temp);
    await keys('AC 1 6 × 7 exe',/42$/);
    console.log(name,'PASS stale guard rejected, newer data retained, storage-blocked temporary ID and offline calculation');
    assert.deepEqual(errors,[]);
    console.log(name,'PASS 0 console, resource and uncaught errors');
  } catch(e){
    console.error(name,errors,await keys('').catch(()=>''));await shot('failure',true).catch(()=>{});throw e;
  } finally {
    await ctx.close();await site.stop();
  }
}
(async()=>{
  fs.mkdirSync(folder,{recursive:true});
  for(const engine of [chromium,webkit])await run(engine);
})().catch(e=>{console.error(e);process.exitCode=1});
