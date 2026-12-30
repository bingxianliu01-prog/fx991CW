// Run on the extracted release. An optional second folder replays the prior
// release, capturing comparison images without requiring the new behavior.
const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');
const {createSite} = require('./site.cjs');
const {press} = require('./modes.cjs');
const previousDirectory=process.argv[3];
const legacy=!!previousDirectory;
const cases=[
  ['settings','1 settings',/计算设置/],
  ['input','1 settings 1 1',/数学输入/],
  ['catalog','1 catalog',/函数与分析/],
  ['undefined','0 tools',/MatA.*未定义/],
  ['rows','0 tools 1 1',/1行.*4行/],
  ['dimensions','. tools 1 1',/2维.*3维/],
  ['assigned','. tools 1 exe 1 exe 2 exe catalog 1 1 exe tools 5 4 tools 1',/VctD.*2维/],
  ['resume','0 tools 1 exe 1 exe 2 exe 3 exe 4 exe catalog 1 1 exe back + catalog 1 1',/MatA\+MatA/],
  ['stat','2 1 1 . 2 3 4 5 6 5 exe up',/1\.23457.*1\.234565/],
  ['dms','1 0 . 0 0 0 0 3 7 5 exe shift format 6',/0°0′0\.14″/],
  ['zero','1 Ans 1 exp Ans 7 exe shift format 6',/ 0°0′0″/],
  ['eng','1 settings 1 3 2 3 AC 9 . 9 9 9 exp 9 8 exe shift format 3 left',/1\.00×1099/],
  ['kilo','1 settings 1 3 2 3 AC settings 1 4 1 AC 9 9 9 . 9 exe',/1\.00k/],
  ['fixed','1 catalog 1 3 catalog 1 3 x right 1 right 2 right right 1 right 1 0 0 0 0 0 0 exe',null,'3000000'],
  ['nested','1 catalog 1 3 catalog 1 3 x right 1 right x right right 1 right 1 0 0 0 0 0 0 exe',null,'166667166667000000'],
  ['limit','1 catalog 1 3 catalog 1 3 sqrt x right right 1 right x right right 1 right 1 0 0 0 0 0 0 exe',/超时|Time Out/],
];
async function run(engine) {
  const site=createSite({directory:process.argv[2]||'.',previousDirectory});
  if(legacy)site.use('before');
  const name=engine.name(), base=await site.start(), errors=[];
  const ctx=await engine.launchPersistentContext('',{
    ...(engine===chromium?{channel:process.env.CHROME_CHANNEL||'chrome'}:{}),
    viewport:{width:390,height:844},isMobile:true,hasTouch:true,
  });
  ctx.setDefaultTimeout(10000);
  const p=ctx.pages()[0]||await ctx.newPage();
  const shot=(id,full=false)=>(full?p:p.locator('#screen')).screenshot({
    path:'test-results/v330-'+(legacy?'before':'after')+'-'+name+'-'+id+'.png'});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())});
  p.on('requestfailed',r=>errors.push(r.url()));
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))errors.push(r.url())});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const ready=()=>p.waitForFunction(()=>navigator.serviceWorker.controller &&
    /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent));
  try {
    await p.goto(base);await ready();await site.stop();
    if(engine===chromium)await ctx.setOffline(true);
    console.log(name,ctx.browser().version(),legacy?previousDirectory:site.current.build,'HTTP server stopped');
    const failures=[];
    for(const [id,seq,pattern,answer] of cases) {
      // Only the ephemeral test origin is reset. Every case starts offline.
      await p.evaluate(()=>localStorage.clear());
      await p.reload();await ready();
      const shown=await press(p,seq);
      await p.evaluate(()=>document.fonts.ready);
      const display=(await p.locator('#screen').innerText()).replace(/\s+/g,' ');
      const ans=await p.evaluate(()=>String(calculatorData.parse(calculatorData.backup()).ans));
      const clipped=await p.locator('.menu .item-label').evaluateAll(els=>els.filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.textContent));
      console.log(name,id,shown,display,answer?ans:'',clipped.length?clipped:'');
      await shot(id);
      if(legacy)continue;
      if((pattern&&!pattern.test(shown)&&!pattern.test(display))||(answer&&answer!==ans)||clipped.length)failures.push(id);
      assert.ok(await p.evaluate(()=>[...document.fonts].some(f=>f.family==='CWMenuHan'&&f.status==='loaded')));
      if(id==='limit')assert.match(await press(p,'AC 2 + 2 exe'),/4$/);
      if(id==='input') {
        for(const [width,height] of [[320,568],[844,390],[390,844]]) {
          await p.setViewportSize({width,height});await p.waitForTimeout(240);
          const rect=await p.locator('#screen').boundingBox();
          assert.ok(rect.x>=0&&rect.y>=0&&rect.x+rect.width<=width+1&&rect.y+rect.height<=height+1,JSON.stringify(rect));
          await shot('screen-'+width,true);
        }
      }
    }
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    console.log(name,legacy?'Captured old LCD':('PASS '+cases.length+' offline key sequences, font, 3 viewports, recovery after timeout'), '0 console, resource or page errors');
  }finally{await ctx.close();await site.stop()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(e=>{console.error(e);process.exitCode=1});
