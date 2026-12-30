// Replay a decorated homepage on loopback. Optional arguments are the unpacked
// deployment ZIP and a directory of the previously served (v1.0.0) public bytes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const path = require('node:path');
const os = require('node:os');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { files } = require('../tools/release.cjs');
const { press } = require('./modes.cjs');
const { version } = require('../package.json');

const directory = process.argv[2] || '.';
const captured = process.argv[3];
const read = (dir, name) => fs.readFileSync(path.join(dir, name));
const canonical = read(directory, 'index.html').toString();
const previousPage = captured ? read(captured, 'index.html').toString() : null;
const injected = captured
  ? canonical.replace('<head>', '<head>\n' + previousPage.match(/<!-- This site is hosted on Netlify[\s\S]*?-->/)[0]) +
    previousPage.slice(previousPage.indexOf('<script async src="/.netlify/scripts/hud'))
  : canonical.replace('<head>', '<head>\n<!-- hosting metadata inserted during delivery -->') +
    '<script async src="/.netlify/scripts/hud?variant=public"></script>\n';
const commentOnly = injected.slice(0, injected.indexOf('<script async src="/.netlify/scripts/hud'));
assert.ok(commentOnly.includes('</html>') && commentOnly !== canonical);
if (captured) {
  assert.equal(read(captured, 'root.html').toString(), previousPage);
  const old = JSON.parse(read(captured, 'sw.js').toString().match(/const ASSETS = (\{[^;]+\});/)[1]);
  const digest = (data) => createHash('sha256').update(data).digest('hex');
  assert.notEqual(digest(previousPage), old['index.html']);
  for (const file of Object.keys(old).filter((name) => name !== 'index.html')) {
    assert.equal(digest(read(captured, file)), old[file], 'Unexpected captured asset delta: ' + file);
  }
  console.log('Replaying captured root and index.html. Only HTML differs from the 1.0.0 worker digests.');
}
const corruptWorker = read(directory, 'sw.js')
  .toString()
  .replace('const OFFLINE_HTML = ', 'const OFFLINE_HTML = "damaged" + ');
const channel =
  process.env.CHROME_CHANNEL || (fs.existsSync(chromium.executablePath()) ? 'chromium' : 'chrome');
const ready = async (page) => {
  await page.waitForFunction(
    (ver) =>
      navigator.serviceWorker.controller &&
      /可离线使用|当前离线 · 可正常计算/.test(document.querySelector('#connection').textContent) &&
      document.querySelector('#version').textContent.includes(ver),
    version,
  );
  const cached = await page.evaluate(async () => {
    const list = await caches.keys();
    const cache = await caches.open(list[0]);
    const response = await cache.match('./index.html');
    return [
      list.length,
      (await cache.keys()).length,
      response.headers.get('content-type'),
      await response.text(),
    ];
  });
  assert.deepEqual(cached, [1, files.length, 'text/html; charset=utf-8', canonical]);
};

async function run(engine, mode) {
  const retry = mode === 'retry';
  const privateMode = mode === 'ephemeral';
  const hostedPage = privateMode ? commentOnly : injected;
  const site = createSite({ directory, hostedPage, previousPage, previousDirectory: captured, previousWorker: corruptWorker });
  if (retry) site.use('before');
  const root = new URL('/', await site.start()).href;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fx991cw-host-'));
  const options = engine === chromium ? { channel } : {};
  const errors = [];
  let context, browser, page;
  async function launch() {
    if (privateMode) {
      browser = await engine.launch(options);
      context = await browser.newContext();
    } else {
      context = await engine.launchPersistentContext(profile, options);
    }
    await usePage(context.pages()[0] || (await context.newPage()));
  }
  async function usePage(current) {
    page = current;
    await page.setViewportSize({ width: 390, height: 844 });
    page.setDefaultTimeout(12000);
    page.on('pageerror', (err) => errors.push(String(err)));
    page.on('requestfailed', (req) => errors.push(req.url()));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
  }
  const label = engine.name() + ' ' + mode;
  try {
    await launch();
    await page.goto(root);
    assert.equal(await page.evaluate(() => !!window.hostWidgetLoaded), !privateMode);
    if (retry) {
      await page.waitForFunction(() =>
        document.querySelector('#connection').textContent.includes('缓存失败'),
      );
      assert.equal(await page.evaluate(() => navigator.serviceWorker.controller), null);
      assert.deepEqual(await page.evaluate(() => caches.keys()), []);
      assert.match(await press(page, 'ok 6 × 7 exe'), /42$/);
      site.use('original');
      site.requests.length = 0;
      await page.click('#app-menu');
      await page.click('#check');
    }
    await ready(page);
    assert.ok(!site.requests.includes('/index.html'), 'Worker must not fetch the decorated index');
    if (retry) {
      await page.click('#close');
      assert.match(await press(page, (await page.locator('#layout-cn').count()) ? 'shift exe + 1 exe' : 'Ans + 1 exe'), /43$/);
      console.log(label, 'PASS failed install → Check for updates without clearing storage → Ans + 1 = 43');
    }
    assert.match(await press(page, 'AC 8 × 9 exe'), /72$/);
    await page.click('#app-menu');
    await page.click('#check');
    await page.waitForFunction(() =>
      document.querySelector('#update-status').textContent.includes('最新版本'),
    );
    if (retry && captured)
      await page.screenshot({ path: 'test-results/' + engine.name() + '-host-ready.png' });
    await page.click('#close');
    await site.stop();
    if (privateMode) {
      await page.close();
      await usePage(await context.newPage());
    } else {
      await context.close();
      await launch();
    }
    if (engine === chromium) await context.setOffline(true);
    await page.goto(root);
    await ready(page);
    assert.equal(await page.evaluate(() => !!window.hostWidgetLoaded), false);
    assert.match(await press(page, 'ok up'), /72$/);
    assert.match(await press(page, 'AC shift exe + 1 exe'), /73$/);
    if (retry && captured)
      await page.screenshot({ path: 'test-results/' + engine.name() + '-host-offline.png' });
    assert.equal(
      await page.evaluate(async () => {
        const cache = await caches.open((await caches.keys())[0]);
        return cache.delete('./index.html');
      }),
      true,
    );
    await page.goto(root + 'index.html?reopen=1');
    await ready(page);
    assert.match(await press(page, 'ok sqrt 8 1 exe'), /9$/);
    assert.deepEqual(errors, []);
    console.log(
      label,
      'PASS',
      privateMode ? 'comment only, new tab' : 'comment + HUD, browser restarted',
      'with server stopped, ' + files.length + ' verified entries, retained 72, Ans + 1 = 73, offline index repair, sqrt(81) = 9',
    );
  } finally {
    await context?.close();
    await browser?.close();
    await site.stop();
    fs.rmSync(profile, { recursive: true, force: true });
  }
}
(async () => {
  for (const engine of [chromium, webkit]) {
    for (const mode of ['fresh', 'retry', 'ephemeral']) await run(engine, mode);
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
