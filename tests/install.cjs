// Optional real Chrome install. Use an isolated profile and a loopback URL or an explicit HTTPS site.
// An OS shortcut may briefly appear. Only the test app at that URL is uninstalled.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createSite } = require('./site.cjs');

async function main() {
  const remote = process.argv[2]?.startsWith('https://') ? new URL(process.argv[2]) : null;
  if(remote) {
    assert.ok(!remote.username && !remote.password && !remote.search && !remote.hash && !process.argv[3]);
    if(!remote.pathname.endsWith('/')) remote.pathname+='/';
  }
  const site = remote ? {start:async()=>remote.href, stop:async()=>{}} : createSite({
    directory: process.argv[2] || '.',
    hostedPage: process.argv[3] ? fs.readFileSync(process.argv[3]) : undefined,
  });
  const manifestId = await site.start();
  let context,
    client,
    installed = false;
  try {
    context = await chromium.launchPersistentContext('', {
      viewport: null,
      channel: process.env.CHROME_CHANNEL || 'chrome',
    });
    const page = context.pages()[0];
    await page.goto(manifestId);
    if (process.argv[3]) assert.equal(await page.evaluate(() => window.hostWidgetLoaded), true);
    await page.waitForFunction(
      () =>
        navigator.serviceWorker.controller &&
        document.querySelector('#connection').textContent === '可离线使用',
    );
    client = await context.browser().newBrowserCDPSession();
    const tab = await context.newCDPSession(page);
    assert.deepEqual((await tab.send('Page.getInstallabilityErrors')).installabilityErrors, []);
    const manifest = (await tab.send('Page.getAppManifest')).manifest;
    assert.equal(manifest.id, manifestId);
    assert.equal(manifest.startUrl, manifestId);
    await client.send('PWA.install', { manifestId, installUrlOrBundleUrl: manifestId });
    installed = true;
    console.log('Installed', manifestId, await client.send('PWA.getOsAppState', { manifestId }));
    await site.stop();
    await context.setOffline(true);
    async function launch() {
      const before = context.pages();
      await client.send('PWA.launch', { manifestId });
      const app =
        context.pages().find((p) => !before.includes(p)) ||
        (await context.waitForEvent('page', { timeout: 10000 }));
      await app.waitForSelector('#keys .hit', { timeout: 10000 });
      await app.waitForLoadState('load');
      console.log(
        'display mode',
        await app.evaluate(() =>
          ['browser', 'standalone', 'minimal-ui', 'window-controls-overlay'].filter(
            (mode) => matchMedia('(display-mode: ' + mode + ')').matches,
          ),
        ),
        app.url(),
      );
      return app;
    }
    let app = await launch();
    if (!(await app.evaluate(() => matchMedia('(display-mode: standalone)').matches))) {
      console.log('Chrome prefers a browser tab. Selecting Open as window for this test app.');
      await app.close();
      await client.send('PWA.changeAppUserSettings', { manifestId, displayMode: 'standalone' });
      app = await launch();
    }
    assert.equal(await app.evaluate(() => matchMedia('(display-mode: standalone)').matches), true);
    assert.equal(app.url(), manifestId);
    assert.equal(await app.evaluate(()=>navigator.onLine),false);
    assert.equal(await app.evaluate(() => !!window.hostWidgetLoaded), false);
    for (const key of ['Enter', '6', '*', '7', 'Enter']) await app.keyboard.press(key);
    assert.equal(await app.locator('.answer').textContent(), '42');
    console.log('PASS installed app launched offline in standalone mode, 6 × 7 = 42');
    await app.close();
  } finally {
    try {
      if (installed) {
        await client.send('PWA.uninstall', { manifestId });
        console.log('Uninstalled temporary test app');
      }
    } finally {
      await context?.close();
      await site.stop();
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
