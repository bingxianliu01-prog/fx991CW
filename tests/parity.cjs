// Exercise the physical key paths against a clean installation or a real
// previous deployment. The server stays stopped throughout the new examples.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { press } = require('./modes.cjs');
const { runStatistics } = require('./statistics.cjs');
const { runMath } = require('./math.cjs');
const { runDistribution } = require('./distribution.cjs');
const { createSite } = require('./site.cjs');
const { version } = require('../package.json');

const directory = process.argv[2] || '.';
const previousDirectory = process.argv[3];
const previousVersion = previousDirectory && fs.readFileSync(path.join(previousDirectory, 'sw.js'), 'utf8')
  .match(/const VERSION = "([^"]+)"/)[1];
const snapshot = (page) => page.evaluate(() => JSON.parse(calculatorData.backup()).data);
const ready = (page, ver = version) => page.waitForFunction((v) =>
  navigator.serviceWorker.controller &&
  /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent) &&
  document.querySelector('#version').textContent.includes(v), ver);
const cells = (page) => page.locator('#screen .grid td').allTextContents();
const shot = (page, name) => page.screenshot({ path: 'test-results/' + name + '.png' });

async function migrate(page, site) {
  await ready(page, previousVersion);
  const chinese = await page.locator('#layout-cn').count();
  if (chinese) {
    await press(page, 'home 1 5 . 5 catalog 1 5 2 exe AC 6 × 7 exe variable ok 1 home 5 tools 3 x sq exe tools 5 1');
  } else {
    await press(page, '6 × 7 exe variable 1 1 home down right ok tools 2 x sq exe tools 4 1');
  }
  const old = await snapshot(page);
  assert.equal(old.ans, '42');
  assert.equal(old.mem.A, 42);
  if (chinese) assert.equal(old.history.at(-2).cnNumber.rem, '1.5');
  assert.deepEqual(old.defs.f, ['x', '^(2)']);
  site.use('original');
  await page.click('#app-menu');
  await page.click('#check');
  await page.waitForSelector('#apply-update');
  await Promise.all([page.waitForEvent('load'), page.click('#apply-update')]);
  await ready(page);
  assert.deepEqual(await snapshot(page), old);
  assert.equal(await page.evaluate(() => calculatorData.warning), '');
  await require('./modes.cjs').international(page);
  assert.match(await press(page, 'home down right ok'), /3 3 9/);
  assert.match(await press(page, 'home up left ok Ans + 1 exe'), /43$/);
  // Reset only the temporary test profile to run examples with default settings.
  await press(page, 'settings 3 3 2');
}

async function run(engine) {
  const name = engine.name();
  const site = createSite({ directory, previousDirectory });
  if (previousDirectory) site.use('before');
  const base = await site.start();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fx991cw-parity-'));
  const issues = [];
  const traces = {};
  let context, page;
  async function launch() {
    context = await engine.launchPersistentContext(profile, {
      ...(engine === chromium ? { channel: process.env.CHROME_CHANNEL || 'chrome' } : {}),
      hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 },
    });
    context.setDefaultTimeout(12000);
    page = context.pages()[0] || await context.newPage();
    page.on('pageerror', (err) => issues.push(err.message));
    page.on('console', (msg) => { if (msg.type() === 'error') issues.push(msg.text()); });
    page.on('requestfailed', (req) => issues.push(req.url()));
    page.on('response', (res) => { if (!res.ok() && res.status() >= 400) issues.push(res.url()); });
    page.on('request', (req) => {
      if (/^https?:/.test(req.url()) && !req.url().startsWith(base)) issues.push(req.url());
    });
    await page.goto(base);
  }
  async function check(label, seq, expect) {
    const result = await press(page, seq);
    const detail = label + ' → ' + result;
    if (Array.isArray(expect)) assert.deepEqual(await cells(page), expect, detail);
    else assert.match(result, expect, detail);
    traces[label] = result;
  }
  try {
    await launch();
    console.log(name, context.browser().version(), 'v' + version);
    if (previousDirectory) {
      await migrate(page, site);
      console.log(name, 'PASS ' + previousVersion + ' → ' + version + ' complete SW upgrade, data and old backup compatibility');
    }
    await ready(page);
    await site.stop();
    await page.reload();
    await ready(page);
    await require('./modes.cjs').international(page);
    Object.assign(traces, await runMath(page));
    Object.assign(traces, await runDistribution(page));
    console.log(name, 'PASS arithmetic and distributions', Object.keys(traces).length);

    Object.assign(traces, await runStatistics(page));
    console.log(name, 'PASS statistics', Object.keys(traces).length);
    await check('Norm 1 variable list', 'home ok 0 . 0 0 1 exe variable 1 1 variable', /A = 1×10⁻³/);
    await check('E variable', 'home ok 5 exe variable 5 1 AC 2 shift 2 + 3 exe', /13$/);
    await page.evaluate(() => {
      const ev = new Event('paste', { cancelable: true });
      Object.defineProperty(ev, 'clipboardData', { value: { getData: () => '2E+3' } });
      window.dispatchEvent(ev);
    });
    await check('scientific paste', 'exe', /2000$/);
    await check('engineering mode', 'AC 1 2 3 4 exe format 4', /1\.234×103\s*◀▶/);
    await check('shift right', 'right', /1234×100\s*◀▶/);
    await check('shift left twice', 'left left', /0\.001234×106\s*◀▶/);
    await check('no edit in ENG', '9', /0\.001234×106\s*◀▶/);
    assert.equal((await snapshot(page)).ans, '1234');
    await shot(page, name + '-eng');
    await check('resume calculation', 'ok + 1 exe', /1235$/);
    await check('undo input', 'AC 1 + 2 tools 4', /1\+$/);
    await check('redo input', 'tools 4 exe', /3$/);
    await press(page, 'AC 1 + frac 7 down 6 left left left left shift del sqrt');
    assert.equal(await page.locator('.root .fraction').count(), 1);
    await press(page, 'tools 4');
    assert.equal(await page.locator('.root').count(), 0);
    assert.equal(await page.locator('.fraction').count(), 1);
    await press(page, 'tools 4 exe');
    assert.ok(Math.abs(+(await snapshot(page)).ans - (1 + Math.sqrt(7 / 6))) < 1e-12);
    await shot(page, name + '-ins');
    await check('template jump', 'AC frac 2 down 3 shift right + 1 exe format 2', /1\.666666667$/);
    await check('line overwrite', 'AC settings 1 1 3 AC 1 2 3 left shift del 4 exe', /124$/);
    await check('linear mixed fraction', 'AC 2 frac 1 frac 3 exe', /7┘3$/);
    await check('negative mixed fraction', 'AC − 2 frac 1 frac 3 exe format 4', /−2┘1┘3$/);
    await check('fraction precedence', 'AC 2 ÷ 1 frac 2 exe', /4$/);
    await press(page, 'AC settings 1 1 1 AC 4 2 exe variable 1 1 settings 2 1 right ok AC settings 2 2 2 AC');
    await check('reset settings', 'settings 3 1 2', /Calculate/);
    const reset = await snapshot(page);
    assert.deepEqual([reset.cfg.contrast, reset.cfg.minutes, reset.mem.A, reset.ans], [6, 60, 42, '42']);
    assert.equal(reset.mem.E, 5);
    await press(page, 'settings 3 3 2');
    assert.equal((await snapshot(page)).cfg.contrast, 5);
    assert.equal((await snapshot(page)).ans, '0');

    await check('cubic root 1', 'home down right right ok 2 2 1 exe 0 exe − 3 exe 0 exe', /x₁ = .*√\s*3/);
    await check('cubic root 2', 'exe', /x₂ = 0$/);
    await check('cubic root 3', 'exe', /x₃ = −\s*√\s*3/);
    await check('local min x', 'exe', /x \(Min\) = 1/);
    await check('local min y', 'exe', /y = −2/);
    await check('local max x', 'exe', /x \(Max\) = −1/);
    await check('local max y', 'exe', /y = 2/);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForFunction(() => innerWidth === 1440 && document.querySelector('#shell').getBoundingClientRect().width > 390);
    await shot(page, name + '-equation-1440');
    await page.setViewportSize({ width: 390, height: 844 });
    await check('stationary inflection', 'home ok 2 2 1 exe 0 exe 0 exe 0 exe exe exe exe', /No Local Max\/Min/);
    await check('no stationary points', 'home ok 2 2 1 exe 0 exe 1 exe 0 exe exe exe exe', /No Local Max\/Min/);

    await press(page, 'home left left ok 7 exe shift 4 1 × 2 exe shift ( shift 4 1 × 2 exe up up up 9 exe');
    const sheet = (await snapshot(page)).sheet;
    assert.deepEqual(sheet, { A1: '9', A2: '14', A3: '=A1×2' });
    assert.equal((await cells(page))[6], '18');
    await check('sheet 10 digits', 'right 1 2 3 4 5 6 7 8 9 0 6 exe up', /B2: 12345678910/);

    await check('copy MatAns to D', 'home down down ok tools 1 exe 1 exe 2 exe 3 exe 4 exe catalog 1 1 exe tools 5 4', /MatD\[1,1\]=1/);
    await check('copy MatD to B', '8 exe tools 5 2', /MatB\[1,1\]=8/);
    const mats = (await snapshot(page)).arrays;
    assert.deepEqual(mats.MatAns, [[1, 2], [3, 4]]);
    assert.deepEqual(mats.MatA, mats.MatAns);
    assert.deepEqual(mats.MatB, [[8, 2], [3, 4]]);
    await check('copy VctAns to D', 'home right ok tools 1 exe 3 exe 4 exe catalog 1 1 exe tools 5 4', /VctD\[1\]=3/);
    await check('copy VctD to B', '9 exe tools 5 2', /VctB\[1\]=9/);
    await check('cancel overwrite', 'tools 5 1 3', /VctA/);
    assert.deepEqual((await snapshot(page)).arrays.VctA, [3, 4]);
    const vecs = (await snapshot(page)).arrays;
    assert.deepEqual(vecs.VctAns, [3, 4]);
    assert.deepEqual(vecs.VctB, [9, 4]);
    await check('two-column table', 'home up up ok tools 2 x sq + 0 . 5 exe tools 3 x sq − 0 . 5 exe tools 1 − 1 exe 1 exe 0 . 5 exe',
      ['−1', '1.5', '0.5', '−0.5', '0.75', '−0.25', '0', '0.5', '−0.5']);
    await check('g only', 'tools 4 3', ['−1', '0.5', '−0.5', '−0.25', '0', '−0.5']);
    await check('DEL from g', 'down right del', ['−1', '0.5', '0', '−0.5', '0.5', '−0.25']);
    await check('insert', 'tools 6 1', ['−1', '0.5', '', '', '0', '−0.5']);
    await check('previous plus step', 'left +', ['−1', '0.5', '−0.5', '−0.25', '0', '−0.5']);
    await check('previous minus step', '− up', /x=−1$/);
    await check('EXE fills down', 'exe up', /x=0$/);
    await check('preserve edited x', '9 exe up tools 5', /3 9 80\.5 x=9$/);
    await check('redefine g', 'tools 3 AC x sq exe', /3 9 81 x=9$/);
    await check('delete all', 'tools 6 3 exe', ['', '', '', '', '', '']);
    await check('first row after clear', '7 exe', ['7', '49', '', '', '', '']);
    const beforeOverflow = await snapshot(page);
    await check('x rounding at 1e100', '9 . ' + '9 '.repeat(16) + 'exp 9 9 exe', /Range ERROR/);
    await press(page, 'AC');
    assert.deepEqual(await snapshot(page), beforeOverflow);
    assert.equal(await page.evaluate(() => !!calculatorData.parse(calculatorData.backup())), true);
    await check('45 rows', 'tools 1 1 exe 4 5 exe 1 exe up', /x=45$/);
    await check('full table', 'tools 6 1', /Range ERROR/);
    await check('30 row limit', 'back tools 4 2', /Range ERROR/);
    await check('30 row range', 'AC tools 1 1 exe 3 0 exe 1 exe tools 4 2 up', /x=30$/);
    await check('invalid zero step', 'tools 1 1 exe 3 exe 0 exe', /Range ERROR/);
    assert.deepEqual((await snapshot(page)).range, [1, 30, 1]);
    await press(page, 'home ok tools 4 3 9 exe tools 6 1 settings 5 2 AC');
    await shot(page, name + '-table');
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForSelector('#frame.wide');
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.evaluate(() => Array.from(document.querySelectorAll('.hit')).filter((key) => {
      const box = key.getBoundingClientRect();
      return box.bottom <= innerHeight && key.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
    }).length), 48);
    await press(page, 'tools 6');
    await shot(page, name + '-edit-844');
    await check('localized menu', '', /插入行/);
    await press(page, 'AC');
    const saved = await snapshot(page);
    assert.equal(saved.tableType, 3);
    assert.deepEqual(saved.tableInputs.slice(0, 3), [9, '', 2]);
    const data = await page.evaluate(() => calculatorData.backup());
    for (const invalid of [[1], Array(45).fill('x'), Array(46).fill(0), null]) {
      assert.equal(await page.evaluate(([text, inputs]) => {
        const file = JSON.parse(text);
        file.data.tableInputs = inputs;
        try { calculatorData.parse(JSON.stringify(file)); return false; } catch { return true; }
      }, [data, invalid]), true);
    }
    await context.close();
    await launch();
    await ready(page);
    assert.deepEqual(await snapshot(page), saved);
    await check('offline restart', 'home down right ok', ['9', '81', '', '', '2', '4']);
    await press(page, 'tools 6 3 exe');
    await page.click('#app-menu');
    await page.setInputFiles('#backup-file', { name: 'table.json', mimeType: 'application/json', buffer: Buffer.from(data) });
    await page.waitForSelector('#confirm');
    await Promise.all([page.waitForEvent('load'), page.click('#restore')]);
    await ready(page);
    assert.deepEqual(await snapshot(page), saved);
    await check('import restores x', 'home down right ok', ['9', '81', '', '', '2', '4']);
    assert.deepEqual(issues, []);
    fs.writeFileSync('test-results/' + name + '-parity.json', JSON.stringify(traces, null, 2));
    console.log(name, 'PASS', Object.keys(traces).length, 'key traces, offline stop, cold restart, backup and import, 0 page errors');
  } catch (error) {
    console.error(name, issues, await press(page, '').catch(() => 'no screen'));
    await shot(page, name + '-parity-failure').catch(() => {});
    throw error;
  } finally {
    await context?.close();
    await site.stop();
    fs.rmSync(profile, { recursive: true, force: true });
  }
}
(async () => {
  fs.mkdirSync('test-results', { recursive: true });
  for (const engine of [chromium, webkit]) await run(engine);
})().catch((error) => { console.error(error); process.exitCode = 1; });
