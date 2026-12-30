// Offline Chrome reads response bodies directly from this APK. No device, server
// or real Android picker is involved. Java and platform tests are separate.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {chromium} = require('playwright');
const {runModes, press, international} = require('../../tests/modes.cjs');
const root = path.resolve(__dirname, '../..');
const version = require('../../package.json').version;
const apk = process.argv[2] || path.join(root, 'packages', 'fx-999CN-CW-II-Android-v'+version+'-test.apk');
const folder = path.join(root, 'test-results/android');
const origin = 'https://appassets.androidplatform.net/';
const csp = fs.readFileSync(path.join(__dirname,'src/io/cwcalc/offline/LocalWeb.java'),'utf8')
  .split('headers.put("Content-Security-Policy",')[1].split(');')[0].match(/"[^"]*"/g)
  .map(value => JSON.parse(value)).join('');
const mime = {'.js':'application/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2',
  '.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const assets = new Map(execFileSync('unzip',['-Z1',apk]).toString().trim().split('\n')
  .filter(n=>n.startsWith('assets/')).map(n=>[origin+n.slice(7),execFileSync('unzip',['-p',apk,n])]));

async function run() {
  fs.mkdirSync(folder,{recursive:true});
  const ctx = await chromium.launchPersistentContext('', {
    channel:process.env.CHROME_CHANNEL || 'chrome', offline:true,
    isMobile:true, hasTouch:true, deviceScaleFactor:3, viewport:{width:448,height:924},
  });
  try {
    ctx.setDefaultTimeout(8000);
    const p = ctx.pages()[0] || await ctx.newPage();
    const errors = [];
    p.on('console',m=>{if(['warning','error'].includes(m.type())) errors.push(m.text())});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    await p.route('**/*',r=>{
      const url = r.request().url();
      if (!assets.has(url)) {
        errors.push('Unexpected URL '+url);
        return r.abort();
      }
      return r.fulfill({body:assets.get(url), contentType:mime[path.extname(url)],
        headers:{'content-security-policy':csp,'x-content-type-options':'nosniff','cache-control':'no-store'}});
    });
    let saved;
    await p.exposeFunction('testPicker',message=>{
      const {action,id,text,name} = JSON.parse(message);
      assert(Number.isSafeInteger(id));
      if (action==='save') {
        assert.match(name,/\.json$/);
        saved = text;
        return '';
      }
      assert.equal(action,'open');
      return saved;
    });
    await p.addInitScript(()=>{
      window.fxNative={postMessage(raw) {
        window.testPicker(raw).then(result=>window.fxReply(JSON.parse(raw).id,'ok',result));
      }};
    });
    const ready = async () => {
      await p.waitForFunction(()=>window.calculatorData && typeof window.fxBack==='function'
        && document.querySelectorAll('[data-key]').length>=48);
      await p.evaluate(()=>document.fonts.ready);
      assert.equal(await p.evaluate(()=>navigator.onLine),false);
      assert.equal(await p.evaluate(()=>cwClient.version),version);
    };
    await p.goto(origin+'index.html');await ready();
    const back = () => p.evaluate(()=>fxBack());
    const ans = () => p.evaluate(()=>String(calculatorData.parse(calculatorData.backup()).ans));
    async function layout(width,height,id) {
      await p.setViewportSize({width,height});
      await p.waitForTimeout(240);
      const checks = await p.locator('.hit').evaluateAll(keys=>keys.map(e=>{
        const r=e.getBoundingClientRect();
        return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.hit')===e;
      }));
      assert.equal(checks.length,48);
      assert.ok(checks.every(Boolean),'48 key centers '+id+' '+JSON.stringify(checks));
      await p.screenshot({path:path.join(folder,id+'.png'),scale:'css'});
    }
    await layout(448,924,'home');
    assert.equal(await back(),false);
    await press(p,'1 6 × 7 exe');
    assert.equal(await ans(),'42');
    await layout(824,392,'landscape');
    await layout(420,840,'portrait-insets');
    assert.equal(await ans(),'42');
    await p.tap('#app-menu');await p.tap('#export');
    await p.waitForFunction(()=>document.querySelector('#backup-status').textContent.includes('已保存'));
    assert.equal(JSON.parse(saved).format,'fx-991cw');
    assert.equal(await back(),true);
    await press(p,'AC 3 + 2 exe');assert.equal(await ans(),'5');
    await p.tap('#app-menu');await p.tap('#import');await p.waitForSelector('#restore');
    assert.equal(await back(),true);
    assert.equal(await ans(),'5');
    await p.tap('#import');await p.waitForSelector('#restore');
    await Promise.all([p.waitForEvent('load'),p.tap('#restore')]);await ready();
    assert.equal(await ans(),'42');
    await p.reload();await ready();
    assert.equal(await ans(),'42');
    await international(p);
    const traces = await runModes(p);
    assert.equal(Object.keys(traces).length,26);
    assert.deepEqual(errors,[]);
    console.log('PASS APK assets in offline Chrome',ctx.browser().version(),version,'Android origin/CSP, 3 viewport sizes at DPR 3, 48 key centers, 13 modes');
    console.log('PASS rotation, touch, back, JSON mock export, cancel, restore, reload, no unexpected requests or JS errors');
    console.log('Android System WebView, activity lifecycle and SAF dialogs require a device or emulator.');
  } finally {await ctx.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
