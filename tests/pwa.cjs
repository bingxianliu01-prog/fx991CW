// Real browser tests with separate on-disk profiles. No production origin or user storage.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { createSite } = require('./site.cjs');
const { press, runModes } = require('./modes.cjs');
const baseline = require('./baseline.json');

const snapshot = (page) => page.evaluate(() => JSON.parse(calculatorData.backup()).data);
const ready = (page) =>
  page.waitForFunction(
    () =>
      navigator.serviceWorker?.controller &&
      /可离线使用|当前离线 · 可正常计算/.test(document.getElementById('connection').textContent),
  );
const shots = (page, name) => page.screenshot({ path: 'test-results/' + name + '.png' });
const message = (page, id, text) =>
  page.waitForFunction(([id, text]) => document.getElementById(id)?.textContent.includes(text), [id, text]);

function staticTests() {
  const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  for (const icon of [
    ...manifest.icons,
    { src: 'icons/apple-touch-icon.png', sizes: '180x180' },
    { src: 'icons/apple-touch-icon-152.png', sizes: '152x152' },
    { src: 'icons/apple-touch-icon-167.png', sizes: '167x167' },
    { src: 'icons/favicon-32.png', sizes: '32x32' },
  ]) {
    const png = fs.readFileSync(icon.src);
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), icon.sizes);
  }
  const html = fs.readFileSync('index.html', 'utf8');
  assert.doesNotMatch(html, /(?:src|href)="(?:\/|http)/);
  console.log('PASS static manifest, 8 PNG dimensions and relative links');
}

async function layout(page, engine) {
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [320, 568],
    [375, 667],
    [430, 932],
    [568, 320],
    [667, 375],
    [844, 390],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    const issues = await page.evaluate(() => {
      const failures = [];
      for (const el of document.querySelectorAll('.hit,#app-menu,#screen')) {
        const { left, top, right, bottom, width, height } = el.getBoundingClientRect();
        if (
          left < 0 ||
          top < 0 ||
          right > innerWidth ||
          bottom > innerHeight ||
          !el.contains(document.elementFromPoint(left + width / 2, top + height / 2))
        ) {
          failures.push(el.id || el.dataset.key);
        }
      }
      if (
        document.documentElement.scrollWidth > innerWidth ||
        document.documentElement.scrollHeight > innerHeight + 1
      )
        failures.push('overflow');
      return failures;
    });
    assert.deepEqual(issues, [], width + 'x' + height + ' ' + issues);
    if ([1440, 390, 844, 320].includes(width)) await shots(page, engine + '-' + width);
    if (width === 844 || width === 390) {
      const inset = width === 844 ? [0, 59, 21, 59] : [59, 0, 34, 0];
      const sheet = await page.addStyleTag({
        content: 'main{padding:' + inset.map((px) => px + 'px').join(' ') + '}',
      });
      await page.evaluate(() => dispatchEvent(new Event('resize')));
      const box = await page.locator('#shell').boundingBox();
      assert.ok(
        box.x >= inset[3] &&
          box.x + box.width <= width - inset[1] &&
          box.y >= inset[0] &&
          box.y + box.height <= height - inset[2],
        'safe inset',
      );
      await sheet.evaluate((el) => el.remove());
      await page.evaluate(() => dispatchEvent(new Event('resize')));
    }
  }
  await page.tap('#app-menu');
  await page.waitForSelector('#manager[open]');
  await shots(page, engine + '-menu');
  await page.keyboard.press('7');
  assert.equal(await page.locator('#announce').textContent(), '计算');
  await page.tap('#close');
}

async function inputAndBackup(page, engine, profile) {
  // Touch, physical keyboard, paste, angle preference and spreadsheet formula.
  for (const key of ['6', '×', '7', 'exe']) await page.tap('[data-key="' + key + '"]');
  assert.equal(await page.locator('.answer').innerText(), '42');
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForSelector('.wide');
  assert.equal(await page.locator('.answer').innerText(), '42');
  for (const key of ['+', '8', 'Enter']) await page.keyboard.press(key);
  assert.equal(await page.locator('.answer').innerText(), '50');
  await page.evaluate(() => {
    const event = new Event('paste', { cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: { getData: () => 'sqrt(144)+3' } });
    window.dispatchEvent(event);
  });
  assert.match(await press(page, 'exe'), /15$/);
  await press(page, 'settings 1 2 2 home down ok down');
  for (const key of ['=', 'A', '1', '*', '2', 'Enter']) await page.keyboard.press(key);
  assert.equal((await snapshot(page)).sheet.A2, '=A1×2');
  assert.match(await press(page, 'up'), /16/);
  await press(page, 'home up ok AC 6 × 7 exe');
  const saved = await snapshot(page);
  assert.equal(saved.ans, '42');
  assert.equal(saved.mem.A, 26);
  assert.equal(saved.cfg.angle, 'Radian');
  assert.deepEqual(saved.arrays.MatA, [
    [1, 2],
    [3, 4],
  ]);
  assert.deepEqual(saved.arrays.VctA, [3, 4]);
  assert.deepEqual(saved.stats.slice(0, 2), [[2], [4]]);
  assert.deepEqual(saved.defs.f, ['x', '^(2)']);
  assert.ok(saved.history.some((row) => row.result.im === 2));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.tap('#app-menu');
  await page.click('#records summary');
  await shots(page, engine + '-records');
  await page.click('#records summary');
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
  const dest = path.join(profile, 'test-backup.json');
  await download.saveAs(dest);
  const backup = JSON.parse(fs.readFileSync(dest, 'utf8'));
  assert.deepEqual(backup.data, saved);
  await page.click('#close');
  await press(page, 'AC 9 exe');
  const changed = await snapshot(page);
  await page.click('#app-menu');
  for (const broken of [
    '{',
    JSON.stringify({ ...backup, schema: 999 }),
    JSON.stringify({ ...backup, data: { ...saved, cfg: { ...saved.cfg, number: 'bad' } } }),
    JSON.stringify({ ...backup, data: { ...saved, defs: { f: [{ type: 'sqrt', slots: [] }] } } }),
    JSON.stringify({ ...backup, data: { ...saved, history: [{ ...saved.history[0], seq: ['<svg>'] }] } }),
  ]) {
    await page.setInputFiles('#backup-file', {
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from(broken),
    });
    await message(page, 'backup-status', '无法导入');
    assert.ok(await page.locator('#confirm').isHidden());
    assert.deepEqual(await snapshot(page), changed);
  }
  await page.setInputFiles('#backup-file', dest);
  await page.click('#cancel-import');
  assert.deepEqual(await snapshot(page), changed);
  const chooser = page.waitForEvent('filechooser');
  await page.click('#import');
  await (await chooser).setFiles(dest);
  await page.waitForSelector('#confirm');
  await Promise.all([page.waitForEvent('load'), page.click('#restore')]);
  await ready(page);
  assert.deepEqual(await snapshot(page), saved);
  return saved;
}
async function upgrade(page, site, base, engine) {
  const saved = await snapshot(page);
  const otherCache = 'another-app';
  const sibling = 'fx991cw:/other/:' + site.current.build;
  await page.evaluate(async (name) => {
    const cache = await caches.open(name);
    await cache.put('/proof',new Response('keep'));
  }, otherCache);
  assert.ok((await page.evaluate(() => caches.keys())).includes(sibling));
  // Remove a font only, verify the UI catches it, then repair.
  await page.evaluate(async () => {
    const name = (await caches.keys()).find((x) => x.startsWith('fx991cw:/fx991CW/:'));
    const cache = await caches.open(name);
    await cache.delete('./fonts/digit.woff2');
  });
  await page.click('#app-menu');
  await message(page, 'connection', '未就绪');
  await page.click('#check');
  await message(page, 'connection', '可离线使用');
  await message(page, 'update-status', '最新版本');
  assert.ok(await page.evaluate(async () => !!(await caches.match('./fonts/digit.woff2'))));
  console.log(engine, 'PASS detects & repairs partial eviction');

  site.use('partial');
  await page.click('#check');
  await message(page, 'update-status', '已保留');
  assert.ok(await page.locator('#update').isHidden());
  assert.deepEqual(await snapshot(page), saved);
  await site.stop();
  await page.reload();
  await ready(page);
  assert.equal(await page.locator('body').getAttribute('data-release'), null);
  console.log(engine, 'PASS mismatched release rejected, old version still works without server');
  site.use('next');
  assert.equal(await site.start(), base);
  await page.click('#app-menu');
  // Simulate a connection returning. The application runs registration.update() itself.
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await page.waitForSelector('#apply-update');
  assert.equal(await page.locator('body').getAttribute('data-release'), null);
  await shots(page, engine + '-update');
  await Promise.all([page.waitForEvent('load'), page.click('#apply-update')]);
  await ready(page);
  await message(page, 'version', site.updateVersion);
  assert.equal(await page.locator('body').getAttribute('data-release'), 'next');
  assert.deepEqual(await snapshot(page), saved);
  const keys = await page.evaluate(() => caches.keys());
  assert.ok(keys.includes(otherCache) && keys.includes(sibling), JSON.stringify(keys));
  assert.equal(await page.evaluate(async () => (await caches.match('/proof')).text()), 'keep');
  assert.ok(keys.includes('fx991cw:/fx991CW/:' + site.update.build));
  assert.ok(!keys.includes('fx991cw:/fx991CW/:' + site.current.build));
  await site.stop();
  await page.reload();
  await ready(page);
  assert.equal(await page.locator('body').getAttribute('data-release'), 'next');
  assert.deepEqual(await snapshot(page), saved);
  console.log(
    engine,
    'PASS reconnect → staged update → reload → retained data and unrelated cache → new offline start',
  );
}

async function run(type) {
  const engine = type.name();
  const site = createSite();
  const base = await site.start();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fx991cw-pwa-'));
  const issues = [];
  const network = [];
  let ctx, page;
  let phase = 'fresh';
  async function launch() {
    ctx = await type.launchPersistentContext(profile, {
      ...(type === chromium
        ? {
            channel:
              process.env.CHROME_CHANNEL ||
              (fs.existsSync(chromium.executablePath()) ? 'chromium' : 'chrome'),
          }
        : {}),
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 844 },
      acceptDownloads: true,
    });
    console.log(engine, ctx.browser().version(), phase);
    ctx.setDefaultTimeout(10000);
    const hook = (p) => {
      p.on('pageerror', (e) => issues.push(phase + ': ' + e.message));
      p.on('console', (m) => {
        if (m.type() === 'error') issues.push(phase + ': ' + m.text());
      });
      p.on('requestfailed', (r) => issues.push(phase + ': ' + r.url() + ' ' + r.failure()?.errorText));
      p.on('response', (r) => {
        if (r.status() >= 400) issues.push(phase + ': ' + r.status() + ' ' + r.url());
      });
      p.on('request', (r) => {
        if (/^https?:/.test(r.url())) network.push(r.url());
      });
    };
    ctx.pages().forEach(hook);
    ctx.on('page', hook);
    page = ctx.pages()[0] || (await ctx.newPage());
  }
  try {
    await launch();
    await page.goto(base);
    await ready(page);
    await page.evaluate(() => document.fonts.ready);
    const cacheURLs = await page.evaluate(async () =>
      (await (await caches.open((await caches.keys())[0])).keys()).map((r) => r.url),
    );
    assert.deepEqual(cacheURLs.sort(), site.files.map((f) => base + f).sort());
    if (type === chromium) {
      const cdp = await ctx.newCDPSession(page);
      const { manifest, errors } = await cdp.send('Page.getAppManifest');
      assert.deepEqual(errors, []);
      assert.deepEqual((await cdp.send('Page.getInstallabilityErrors')).installabilityErrors, []);
      assert.equal(manifest.id, base);
      assert.equal(manifest.startUrl, base);
      assert.equal(manifest.scope, base);
      assert.equal(manifest.display, 'kStandalone');
      console.log(engine, 'PASS Manifest parsed, subpath identity + scope, 0 installability errors');
    }
    assert.equal(await page.locator('#announce').textContent(), '计算');
    await layout(page, engine);
    await require('./modes.cjs').international(page);
    console.log(
      engine,
      'PASS cache inventory, 9 viewport sizes, 48 key hit targets, landscape + portrait simulated safe areas',
    );
    phase = 'server stopped';
    await site.stop();
    await page.goto(base + 'index.html?offline=1');
    await ready(page);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => [...document.fonts].every((font) => font.status === 'loaded')));
    const traces = await runModes(page);
    // WebKit and Chromium insert different whitespace between nested fraction boxes.
    traces.fraction = traces.fraction.replace(/\+\s*/, '+ ');
    assert.deepEqual(traces, baseline);
    console.log(engine, 'PASS 26 original HTML comparisons for all 13 modes while server stopped');
    const saved = await inputAndBackup(page, engine, profile);
    console.log(
      engine,
      'PASS rotation, touch, keyboard, paste, export, 5 invalid imports, cancellation, offline restore',
    );
    await ctx.close();
    phase = 'cold restart';
    await launch();
    await page.goto(base + '?from=homescreen');
    await ready(page);
    assert.deepEqual(await snapshot(page), saved);
    assert.match(await press(page, 'ok up'), /42$/);
    assert.match(await press(page, 'AC Ans + 1 exe'), /43$/);
    await page.click('#app-menu');
    await page.click('#records summary');
    await page.locator('#history button').filter({ hasText: '3+2i' }).first().click();
    assert.match(await press(page, ''), /3\+2i$/);
    console.log(
      engine,
      'PASS full browser close, cold offline restart, settings, history, Ans, complex recall',
    );
    if (type === chromium) {
      await ctx.setOffline(true);
      await page.waitForFunction(() => !navigator.onLine);
      assert.match(await press(page, 'settings 4'), /需联网/);
      await page.click('#app-menu');
      await page.click('#check');
      await message(page, 'update-status', '当前离线');
      await page.click('#close');
      await page.reload();
      await ready(page);
      assert.match(await press(page, '7 × 8 exe'), /56$/);
      console.log(engine, 'PASS browser offline emulation, manual QR and update notices, reload');
    }
    phase = 'reconnect';
    await site.start();
    await ctx.setOffline(false);
    await page.waitForFunction(() => navigator.onLine);
    await page.waitForFunction(() => !document.querySelector('#check').disabled);
    const peer = await ctx.newPage();
    await peer.goto(base);
    await ready(peer);
    await press(page, 'AC 4 2 exe');
    await message(peer, 'save-warning', '另一个窗口');
    await press(peer, '1 1 exe');
    assert.equal(
      await peer.evaluate(() => JSON.parse(localStorage.getItem('fx991cw:/fx991CW/')).data.ans),
      '42',
    );
    await peer.close();
    console.log(engine, 'PASS stale tab prevented from overwriting newer data');

    const legacy = { cfg: saved.cfg, mem: saved.mem, defs: saved.defs };
    await page.evaluate((value) => localStorage.setItem('cw-data-v1', JSON.stringify(value)), legacy);
    const second = await ctx.newPage();
    await second.goto(new URL('/other/', base).href);
    await ready(second);
    assert.deepEqual((await snapshot(second)).mem, legacy.mem);
    assert.deepEqual((await snapshot(second)).defs, legacy.defs);
    assert.equal((await snapshot(second)).history.length, 0);
    await require('./modes.cjs').international(second);
    await press(second, '1 + 1 exe home down right ok tools 4 1 tools 1 1 exe 4 5 exe 1 exe');
    assert.match(await press(second, 'tools 4 2'), /Range ERROR/);
    await second.reload();
    await ready(second);
    const retained = await snapshot(second);
    assert.equal(retained.tableType, 1);
    assert.deepEqual(retained.range, [1, 45, 1]);
    assert.equal(retained.ans, '2');
    assert.equal(await second.evaluate(() => calculatorData.warning), '');
    await press(second, 'ok AC ' + '1 + 1 exe AC '.repeat(52));
    assert.equal((await snapshot(second)).history.length, 50);
    await second.reload();
    await ready(second);
    assert.equal((await snapshot(second)).history.length, 50);
    console.log(
      engine,
      'PASS failed table type change rolls back, valid 45 rows and 50-entry limit survive restart',
    );
    await second.close();
    site.use('partial');
    const partial = await ctx.newPage();
    await partial.goto(new URL('/fault/', base).href);
    await message(partial, 'connection', '缓存失败');
    assert.equal(await partial.evaluate(() => navigator.serviceWorker.controller === null), true);
    assert.match(await press(partial, 'ok 8 × 6 exe'), /48$/);
    site.use('original');
    await partial.click('#app-menu');
    await partial.click('#check');
    await ready(partial);
    assert.equal((await snapshot(partial)).ans, '48');
    await partial.close();
    console.log(engine, 'PASS incomplete first download detected and recovered without losing input');
    const blocked = await ctx.newPage();
    await blocked.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('blocked', 'SecurityError');
        },
      }),
    );
    await blocked.goto(base);
    await message(blocked, 'save-warning', '无法写入');
    assert.match(await press(blocked, 'ok 2 + 2 exe'), /4$/);
    await blocked.close();
    console.log(engine, 'PASS legacy migration, independent sibling path and blocked-storage fallback');
    phase = 'update';
    await upgrade(page, site, base, engine);
    await site.start();
    const rootURL = new URL('/', base).href;
    await page.goto(rootURL);
    await ready(page);
    assert.equal(
      await page.evaluate(() => navigator.serviceWorker.controller.scriptURL),
      rootURL + 'sw.js',
    );
    const keys = await page.evaluate(() => caches.keys());
    assert.ok(keys.includes('fx991cw:/fx991CW/:' + site.update.build));
    await page.evaluate(() => localStorage.setItem('fx991cw:/', 'invalid'));
    await page.reload();
    await message(page, 'save-warning', '已暂停保存');
    assert.match(await press(page, 'ok 7 × 8 exe'), /56$/);
    assert.equal(await page.evaluate(() => localStorage.getItem('fx991cw:/')), 'invalid');
    console.log(
      engine,
      'PASS root deployment, sibling scopes unaffected, corrupt stored snapshot protected',
    );
    assert.ok(network.every((url) => new URL(url).origin === new URL(base).origin));
    assert.deepEqual(issues, []);
    console.log(engine, 'PASS 0 external requests, 0 failed page resources, 0 console or uncaught errors');
  } catch (error) {
    console.error(engine, phase, issues);
    if (page && !page.isClosed()) {
      console.error(
        await page
          .evaluate(() =>
            ['announce', 'connection', 'update-status', 'save-warning', 'backup-status', 'version'].map(
              (id) => document.getElementById(id)?.textContent,
            ),
          )
          .catch(() => []),
      );
      await shots(page, engine + '-failure').catch(() => {});
    }
    throw error;
  } finally {
    await ctx?.close();
    await site.stop();
    fs.rmSync(profile, { recursive: true, force: true });
  }
}

module.exports = { layout, inputAndBackup, ready, snapshot };
if (require.main === module) (async () => {
  staticTests();
  const engines = process.argv[2] ? [{ chromium, webkit }[process.argv[2]]] : [chromium, webkit];
  for (const type of engines) {
    try {
      await run(type);
    } catch (error) {
      console.error(error);
      process.exitCode = 1;
    }
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
