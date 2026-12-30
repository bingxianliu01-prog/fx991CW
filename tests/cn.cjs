// Unpacked release, fresh profile, then close the HTTP server before examples.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press } = require('./modes.cjs');
const { runStatements } = require('./cn-statements.cjs');
const { runNumbers } = require('./cn-numbers.cjs');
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
  const shot = async (id) => {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    return page.screenshot({path: 'test-results/cn-' + name + '-' + id + '.png'});
  };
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
    await page.goto(base + 'index.html?offline=cn');
    await ready(page);
    console.log(name, ctx.browser().version(), site.current.build, 'server stopped, CWScreen loaded');
    const check = async (title, keys, expected) => {
      const text = await press(page,keys);
      assert.match(expected.test(text) ? text : text.replace(/\s/g,''),expected,title + ' → ' + text);
      traces[title] = text;
    };
    assert.equal(await page.locator('#model').textContent(),'fx-999CN CW II');
    const homeItems = () => page.locator('.cn-home button').evaluateAll(els => els.map(el=>el.getAttribute('aria-label')));
    assert.deepEqual(await homeItems(), ['计算','统计','分布','数据表格','函数表格','方程']);
    await shot('home');
    await press(page,'pgdown down');
    assert.deepEqual(await homeItems(), ['不等式','复数','进制','矩阵','向量','比例']);
    await shot('last');
    await press(page,'home');
    const calc = async (label, keys, value) => {
      const output = await press(page, keys);
      assert.doesNotMatch(output, /错误|ERROR/);
      const state = await snapshot(page);
      assert.ok(Math.abs(+state.ans-value) < 1e-10, label+' '+output+' got '+state.ans+' expected '+value);
      traces[label] = output;
    };
    for(const suite of [runNumbers,runStatements]) {
      const results = await suite(page);
      console.log(name, suite.name, Object.keys(results).length, 'PASS');
      Object.assign(traces,results);
    }
    await check('later expression error','home 1 AC 3 catalog 9 1 1 ÷ 0 exe exe',/数学|Math/);
    await calc('correct later expression','left del 2 exe exe',0.5);
    await check('QR extension','AC settings 5',/二维码/);
    await check('English labels','back AC settings 2 2 1 AC home',/Calculate/);
    await press(page,'1 settings 2 2 2 AC');
    await check('statistics shortcut','home 2 1 2 exe 4 exe tools 1',/Σx 6/);
    await check('numbered home','home 3',/正态/);
    await shot('distribution');
    await check('negative key','home 1 Ans 2 sq exe',/−4$/);
    await calc('natural constant','AC shift Ans exe',Math.E);
    await calc('integral key','AC shift × x right 0 right 2 exe',2);
    await shot('integral');
    await calc('derivative key','AC shift ÷ x sq right 3 exe',6);
    await calc('permutation','AC 7 shift + 3 exe',210);
    await calc('combination','AC 7 shift − 3 exe',35);
    await calc('Ans key','AC shift exe + 1 exe',36);
    await calc('DMS key','AC 1 shift x 3 0 shift x 0 shift x exe',1.5);
    await check('polar','home 8 2 shift 8 9 0 exe',/2i$/);
    await press(page,'home 1 AC 3 0 × 2 0 shift catalog');
    assert.equal(await page.locator('.quick-grid button').count(),15);
    await shot('quick');
    await calc('percent by quick list','0 exe',6);
    await press(page,'AC shift catalog pgdown');
    await shot('quick-next');
    await check('list back','back catalog',/函数与分析/);
    await shot('catalog');
    await check('default toggle','AC 1 ÷ 3 exe format',/0\.3333333333$/);
    await press(page,'format');
    assert.equal(await page.locator('.answer .fraction').count(),1);
    await check('menu via SHIFT','shift format',/标准/);
    await shot('format');
    await check('toggle preference','back settings 1 0 2 AC format',/标准/);
    await check('reversed toggle','back shift format',/0\.3333333333$/);
    await press(page,'AC settings 2 4 2 AC home');
    await shot('hidden');
    await check('hidden numbers still work','1 settings 1',/输入/);
    assert.equal(await page.locator('#screen .option-no').count(),0);
    await press(page,'AC settings 2 4 1 AC settings 1 0 1 AC');
    await check('recurring','AC 1 ÷ 7 exe shift format 3',/142857/);
    await shot('periodic');
    await check('verification','AC tools 1 2 + 3 shift ( 5 exe',/True/);
    await shot('verify');
    assert.equal((await snapshot(page)).history.at(-1).verified,true);
    await press(page,'AC tools 1 5 . 5 catalog 1 5 2 exe');
    assert.equal((await snapshot(page)).history.at(-1).cnNumber.rem,'1.5');
    await press(page,'AC settings 2 4 2 AC');
    const saved = await snapshot(page);
    const backup = await page.evaluate(() => calculatorData.backup());
    assert.equal(saved.cnOptions.numbers,false);
    await page.reload();
    await ready(page);
    assert.deepEqual(await snapshot(page),saved);
    await check('reopen detailed answer','ok up',/余 1.5/);
    await page.click('#app-menu');
    await shot('settings');
    await page.click('#layout-intl');
    assert.equal(await page.locator('#model').textContent(),'fx-991CW');
    await calc('international Ans','AC Ans + 4 exe',6);
    await page.reload();
    await ready(page);
    assert.equal(await page.locator('#model').textContent(),'fx-991CW');
    await page.click('#app-menu');
    await page.setInputFiles('#backup-file', { name:'cn-profile.json',mimeType:'application/json',buffer:Buffer.from(backup) });
    await page.waitForSelector('#confirm');
    await Promise.all([page.waitForEvent('load'), page.click('#restore')]);
    await ready(page);
    assert.deepEqual(await snapshot(page),saved);
    assert.equal(await page.locator('#model').textContent(),'fx-999CN CW II');
    await press(page,'1 settings 2 4 1 AC home');
    await page.setViewportSize({width:844,height:390});
    await page.waitForSelector('#frame.wide');
    await shot('wide');
    await page.tap('.cn-home button:nth-of-type(1)');
    await page.tap('.hit[data-key="shift"]');
    await page.tap('.hit[data-key="×"]');
    await calc('touch shortcut','x sq right 0 right 3 exe',9);
    await page.setViewportSize({width:1440,height:900});
    await page.waitForFunction(() => innerWidth === 1440 && !document.querySelector('#frame.wide'));
    await press(page,'home');
    await shot('desktop');
    await check('spreadsheet shortcut','home 4 8 exe up',/A1: 8/);
    await check('inequality shortcut','home 7 1 1 1 exe 0 exe 1 exe',/全体实数/);
    await check('base hint','home 9',/转换/);
    await check('base conversion','1 5 exe format',/0000000F/);
    await check('matrix shortcut','home 0 tools 1 exe 1 exe 2 exe 3 exe 4 exe catalog 1 1 exe',/MatAns\[1,1\]=1/);
    await check('vector shortcut','home . tools 1 exe 3 exe 4 exe catalog 1 1 exe',/VctAns\[1\]=3/);
    await check('ratio shortcut','home exp 1 2 exe 3 exe 6 exe',/X = 4/);
    await check('screen off','shift AC',/^$/);
    await check('power on','on',/比例|计算/);
    await page.click('#app-menu');
    await page.click('#math-box');
    await check('Math Box extension','',/骰|Dice/);
    assert.equal(await page.evaluate(() => calculatorData.warning),'');
    assert.deepEqual(issues,[]);
    fs.writeFileSync('test-results/cn-' + name + '.json', JSON.stringify(traces,null,2)+'\n');
    console.log(name,'PASS',Object.keys(traces).length,'offline traces, CN II keys, screens, numerical examples, verification, settings and backup. No console warnings, uncaught or network errors.');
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
