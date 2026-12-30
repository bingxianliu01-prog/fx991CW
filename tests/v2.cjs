// Unpacked release, fresh profile, then close the HTTP server before examples.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press } = require('./modes.cjs');
const { runCatalog } = require('./catalog.cjs');
const { runAlgebra } = require('./algebra.cjs');
const { runCalculus } = require('./calculus.cjs');
const { runDataModes } = require('./data-modes.cjs');
const snapshot = (p) => p.evaluate(() => JSON.parse(calculatorData.backup()).data);
const ready = async (p) => {
  await p.waitForFunction(() => navigator.serviceWorker.controller &&
    /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent));
  await p.evaluate(() => document.fonts.ready);
  assert.ok(await p.evaluate(() => [...document.fonts].some((f) => f.family === 'CWScreen' && f.status === 'loaded')));
};
async function run(engine) {
  const name = engine.name();
  const site = createSite({directory: process.argv[2] || '.'});
  const base = await site.start();
  const issues = [], traces = {};
  let ctx, page;
  const shot = (id) => page.screenshot({path: 'test-results/v2-' + name + '-' + id + '.png'});
  try {
    ctx = await engine.launchPersistentContext('', {
      ...(engine === chromium ? {channel: process.env.CHROME_CHANNEL || 'chrome'} : {}),
      viewport: {width:390,height:844}, isMobile:true, hasTouch:true,
    });
    page = ctx.pages()[0] || await ctx.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror', (e) => issues.push(e.message));
    page.on('console', (msg) => { if (['error','warning'].includes(msg.type())) issues.push(msg.text()); });
    page.on('requestfailed', (r) => issues.push(r.url()));
    page.on('response', (r) => { if (r.status() >= 400) issues.push(r.url()); });
    page.on('request', (r) => { if (/^https?:/.test(r.url()) && !r.url().startsWith(base)) issues.push(r.url()); });
    await page.goto(base);
    await ready(page);
    await site.stop();
    if (engine === chromium) await ctx.setOffline(true);
    await page.goto(base + 'index.html?offline=v2');
    await ready(page);
    console.log(name, ctx.browser().version(), site.current.build, 'server stopped, CWScreen loaded');
    const check = async (title, keys, expected) => {
      const text = await press(page,keys);
      assert.match(expected.test(text) ? text : text.replace(/\s/g,''),expected,title + ' → ' + text);
      traces[title] = text;
    };
    const reset = () => press(page,'home settings 3 3 2');
    await require('./modes.cjs').international(page);
    await shot('home');
    for (const suite of [runCalculus, runAlgebra, runDataModes, runCatalog]) {
      await reset();
      const results = await suite(page);
      console.log(name, suite.name, Object.keys(results).length, 'PASS');
      Object.assign(traces,results);
    }
    await reset();
    const range = ' shift 4 1 catalog 1 6 shift 4 3 ) exe';
    await press(page,'down ok 1 exp 9 9 exe 1 exe − 1 exp 9 9 exe shift ( catalog 1 5' + range);
    assert.equal(await page.locator('.grid tr:nth-child(3) td:first-of-type').textContent(), '1');
    await check('sheet sum cancellation','up',/A4: =Sum\(A1:A3\)/);
    await press(page,'down shift ( catalog 1 4' + range);
    await check('sheet mean cancellation','up',/0\.333333.*A5: =Mean\(A1:A3\)/);
    await reset();
    await check('scaled equation','down right right ok 3 1 exp − 1 4 right x shift ( 1 exp − 1 4 right exe 0 exe',/x = 1.*L−R = 0$/);
    await check('regular equation','home ok 3 x sq − 2 exe 1 exe',/x = 1\.414213562/);
    await check('reuse last root','home ok 3 x sq − 2 exe exe',/x = 1\.414213562/);
    await check('tiny root','home ok 3 x sq shift ( 1 exp − 3 0 exe 1 exe 1',/x = 1E−15/);
    await check('tiny positive minimum','home ok 3 x sq + 1 exp − 2 5 exe 1 exe 1',/Continue/);
    await press(page,'2');
    const before = (await snapshot(page)).mem.x;
    await check('solver continue','home ok 3 x sq + 1 exe 0 exe',/Continue/);
    await check('solver cancellation','2',/Solve for x/);
    assert.equal((await snapshot(page)).mem.x,before);
    await check('multiple root pause','home ok 3 ( x − 2 ) pow 3 exe 0 exe',/Continue/);
    let resumed = await press(page,'1');
    for(let i=0; i<4 && resumed==='Continue'; i++) resumed=await press(page,'1');
    assert.match(resumed,/Solver.*x = 2/);
    traces['solver resumed']=resumed;
    await reset();
    const probability = async (label, keys, expected) => {
      const text = await press(page,'home ok ' + keys);
      assert.doesNotMatch(text,/ERROR|Cannot/);
      const value = +(await snapshot(page)).ans;
      assert.ok(Math.abs(value-expected)<=Math.abs(expected)*2e-10,label + ' → ' + value + ' vs ' + expected);
      traces[label]=text;
    };
    await press(page,'right right ok');
    await probability('normal 9 to 10','2 9 exe 1 0 exe 1 exe 0 exe',1.1285122074236e-19);
    assert.match(traces['normal 9 to 10'],/1\.128512207×10−19/);
    await shot('tail');
    await probability('normal negative tail','2 − 1 0 exe − 9 exe 1 exe 0 exe',1.1285122074236e-19);
    await probability('normal narrow','2 0 exe 1 exp − 1 6 exe 1 exe 0 exe',3.989422804014327e-17);
    await probability('normal offset narrow','2 0 exe 1 exp − 2 0 exe 1 exe 1 exe',2.4197072451914337e-21);
    await probability('normal underflow','2 2 2 exe 2 3 exe 1 exe 0 exe',0);
    assert.match(traces['normal underflow'], /p = 0$/);
    await probability('normal center','2 − 1 exe 1 exe 1 exe 0 exe',0.682689492137086);
    await probability('inverse lower tail','3 1 exp − 2 0 exe 1 exe 0 exe',-9.262340089798407);
    await probability('inverse center','3 0 . 5 exe 2 exe 5 exe',5);
    await probability('inverse near center','3 0 . 4 9 9 9 9 9 9 9 9 9 exe 1 exe 0 exe',-2.506628274631e-10);
    await probability('binomial tail','5 2 0 exe 1 0 0 exe exe',2**-100);
    await probability('binomial half','5 2 4 9 exe 9 9 exe exe',0.5);
    await probability('Poisson tail','7 2 0 exe 5 0 exe',Math.exp(-50));
    await probability('Poisson small','7 2 1 exe 2 exe',3*Math.exp(-2));
    await reset();
    await check('syntax error','ok 1 + × 3 exe',/Syntax ERROR/);
    await check('repair syntax','left del exe',/4$/);
    await check('fraction fault','AC 1 + frac 4 down 0 right + 7 exe',/Math ERROR/);
    await press(page,'right');
    assert.equal(await page.locator('.fraction .active-slot .cursor').count(),1);
    await shot('cursor');
    await check('repair denominator','del 2 exe',/10$/);
    await check('missing denominator','AC frac 8 right right + 3 exe',/Syntax ERROR/);
    await check('fill missing operand','left 2 exe',/7$/);
    await check('empty argument','AC sin ) + 8 exe left 3 0 exe format 2',/8\.5$/);
    await check('empty absolute value','AC catalog 3 1 right + 3 exe left 4 exe',/7$/);
    await check('duplicate decimal point','AC 1 . 2 . 3 + 4 exe left del exe format 2',/5\.23$/);
    await check('function argument repair','AC func 3 1 ÷ x exe AC 1 2 3 + func 1 0 ) + 8 exe left del 1 exe',/132$/);
    await check('negative mixed fraction','AC shift frac − 2 right 1 right 3 exe format 2',/−2\.333333333$/);
    await check('imaginary coefficient','home down down right ok ( 1 + sqrt 2 right ) shift 9 + 2 exe',/2\+\(√2\+1\)i$/);
    await check('polar decimal','AC settings 1 6 2 AC 1 + shift 9 exe format 2',/1\.414213562∠45$/);
    await reset();
    await press(page,'ok');
    await check('CW factor','AC 2 0 3 6 1 6 2 exe format 3',/2×\(1018081\)$/);
    await check('extended factor','format up ok',/2×10092$/);
    await check('direct variable A','AC settings 2 6 2 AC variable 1 2 exe',/A = 12$/);
    await check('direct variable B','down 3 sq exe',/B = 9$/);
    await check('recall B','ok 2 exe',/9$/);
    await press(page,'AC settings 1 2 2 AC catalog 1 2 sin 4 shift 7 x ) sq right 0 right 1 exe');
    assert.equal(+(await snapshot(page)).ans,0.5);
    await shot('integral');
    const saved = await snapshot(page);
    const backup = await page.evaluate(() => calculatorData.backup());
    assert.equal(saved.directVariables,true);
    assert.equal(await page.evaluate((text) => {
      const file = JSON.parse(text);
      file.data.directVariables = 'invalid';
      try { calculatorData.parse(JSON.stringify(file)); return false; }
      catch { return true; }
    }, backup), true);
    await page.reload();
    await ready(page);
    assert.deepEqual(await snapshot(page),saved);
    await check('restored direct entry','ok variable 3 exe',/A = 3$/);
    await press(page,'AC AC ' + '1 + '.repeat(23) + '2');
    await page.waitForSelector('.more-left');
    await press(page,'shift left');
    await page.waitForSelector('.more-right');
    await check('jump to beginning','4 × shift right exe',/28$/);
    await page.setViewportSize({width:844,height:390});
    await page.waitForSelector('#frame.wide');
    await press(page,'AC settings 5 2 AC settings 2 6');
    assert.equal(await page.locator('.menu .sel .tail').textContent(), '●');
    assert.equal(await page.locator('.menu button:first-child .tail').textContent(), '○');
    await shot('wide');
    await check('localized selection','',/直接输入数值/);
    await page.setViewportSize({width:1440,height:900});
    await page.waitForFunction(() => innerWidth === 1440 && !document.querySelector('#frame.wide'));
    await press(page,'AC AC sqrt 8 right + sqrt 2 7 exe');
    await shot('desktop');
    assert.equal(await page.locator('#screen .answer .root').count(),2);
    await reset();
    assert.equal((await snapshot(page)).directVariables,undefined);
    await page.click('#app-menu');
    await page.setInputFiles('#backup-file', {
      name:'direct-entry.json', mimeType:'application/json', buffer:Buffer.from(backup),
    });
    await page.waitForSelector('#confirm');
    await Promise.all([page.waitForEvent('load'),page.click('#restore')]);
    await ready(page);
    assert.deepEqual(await snapshot(page), saved);
    await check('offline backup restores variables','ok variable', /A = 12$/);
    assert.equal(await page.evaluate(() => calculatorData.warning),'');
    assert.deepEqual(issues,[]);
    fs.writeFileSync('test-results/v2-' + name + '.json', JSON.stringify(traces,null,2)+'\n');
    console.log(name,'PASS',Object.keys(traces).length,'offline traces, arithmetic, solver, distributions, variable input, cursor, LCD. No console warnings, uncaught or network errors.');
  } catch(e) {
    if (page) {
      console.error(name,issues,await press(page,'').catch(()=>'')); await shot('failure').catch(()=>{});
    }
    throw e;
  } finally {
    await ctx?.close();
    await site.stop();
  }
}
(async () => {
  fs.mkdirSync('test-results',{recursive:true});
  for(const engine of [chromium,webkit]) await run(engine);
})().catch(e=>{console.error(e);process.exitCode=1});
