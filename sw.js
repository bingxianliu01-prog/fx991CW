// Generated precache metadata. Run npm run release after changing the app.
const VERSION = "3.4.0";
const BUILD = "8fc6e8b1ff1caa1e";
const OFFLINE_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\" />\n    <meta name=\"theme-color\" content=\"#e2e3e3\" />\n    <meta name=\"description\" content=\"非官方 fx-999CN CW II 科学计算器模拟器，可离线使用。\" />\n    <meta name=\"application-name\" content=\"fx-999CN CW II\" />\n    <meta name=\"mobile-web-app-capable\" content=\"yes\" />\n    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"fx-999CN CW II\" />\n    <link rel=\"manifest\" href=\"./manifest.webmanifest\" />\n    <link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"./icons/favicon-32.png\" />\n    <link rel=\"apple-touch-icon\" sizes=\"152x152\" href=\"./icons/apple-touch-icon-152.png\" />\n    <link rel=\"apple-touch-icon\" sizes=\"167x167\" href=\"./icons/apple-touch-icon-167.png\" />\n    <link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"./icons/apple-touch-icon.png\" />\n    <title>fx-999CN CW II · 科学计算器模拟器</title>\n    <link rel=\"stylesheet\" href=\"./calculator.css\" />\n    <link rel=\"stylesheet\" href=\"./app.css\" />\n  </head>\n  <body>\n    <main aria-label=\"fx-999CN CW II 科学计算器模拟器\">\n      <div id=\"frame\">\n        <div id=\"shell\">\n          <div id=\"face\">\n            <header>\n              <div id=\"brand\">CASIO</div>\n              <div id=\"model\">fx-999CN CW II</div>\n              <div id=\"solar\">\n                <button\n                  id=\"app-menu\"\n                  aria-label=\"应用管理、安装与备份\"\n                  aria-haspopup=\"dialog\"\n                  title=\"应用管理、安装与备份\"\n                >\n                  <svg width=\"38\" height=\"14\" viewBox=\"0 0 38 14\" aria-hidden=\"true\" fill=\"currentColor\">\n                    <circle cx=\"5\" cy=\"7\" r=\"4\" />\n                    <circle cx=\"19\" cy=\"7\" r=\"4\" />\n                    <circle cx=\"33\" cy=\"7\" r=\"4\" />\n                  </svg>\n                </button>\n              </div>\n            </header>\n            <section id=\"bezel\">\n              <div id=\"glass\">\n                <div id=\"screen\" role=\"region\" aria-label=\"LCD\"></div>\n              </div>\n              <div id=\"classwiz\">CLΛSSWIZ</div>\n            </section>\n            <svg id=\"cross\" viewBox=\"0 0 240 220\" aria-hidden=\"true\">\n              <path\n                d=\"M92 35a28 28 0 0 1 56 0v34q0 15 14 15h45a27 27 0 0 1 0 54h-45q-14 0-14 15v34a28 28 0 0 1-56 0v-34q0-15-14-15H33a27 27 0 0 1 0-54h45q14 0 14-15Z\"\n              />\n            </svg>\n            <div id=\"keys\"></div>\n          </div>\n        </div>\n      </div>\n      <div id=\"announce\" aria-live=\"polite\" class=\"sr\"></div>\n    </main>\n    <dialog id=\"manager\" aria-labelledby=\"manager-title\" lang=\"zh-CN\">\n      <div class=\"bar\">\n        <img src=\"./icons/apple-touch-icon.png\" width=\"42\" height=\"42\" alt=\"\" />\n        <div>\n          <h1 id=\"manager-title\">fx-999CN CW II</h1>\n          <div id=\"connection\" role=\"status\">正在检查离线资源…</div>\n        </div>\n        <button id=\"close\" aria-label=\"关闭\" autofocus>\n          <svg\n            width=\"22\"\n            height=\"22\"\n            viewBox=\"0 0 24 24\"\n            fill=\"none\"\n            stroke=\"currentColor\"\n            stroke-width=\"2\"\n            stroke-linecap=\"round\"\n            aria-hidden=\"true\"\n          >\n            <path d=\"M6 6l12 12M6 18L18 6\" />\n          </svg>\n        </button>\n      </div>\n      <div class=\"panel\">\n        <p id=\"save-warning\" role=\"alert\" hidden></p>\n        <section id=\"update\" hidden>\n          <strong>新版本已就绪</strong>\n          <p>已保存的数据将保留。请先完成当前输入，重新加载会回到主菜单。</p>\n          <button class=\"primary\" id=\"apply-update\">更新并重新加载</button>\n        </section>\n        <section id=\"installation\">\n          <button class=\"primary\" id=\"install\" hidden>安装 fx-999CN CW II</button>\n          <details id=\"guide\">\n            <summary>安装到主屏幕或桌面</summary>\n            <p>请用系统浏览器打开 HTTPS 网址。安装后，从新图标联网打开一次，确认显示「可离线使用」。</p>\n            <p><b>iPhone / iPad</b>　Safari 分享 → 添加到主屏幕。如有「作为网页 App 打开」，请开启。</p>\n            <p>\n              <b>Android</b>　在 Chrome 菜单选择「安装并创建快捷方式」或「添加到主屏幕」，再选「安装」。\n            </p>\n            <p>\n              <b>macOS / Windows</b>　用 Chrome 或 Edge\n              的地址栏安装按钮。若默认在标签页打开，请在应用设置中选择「在窗口中打开」。Mac 也可在 Safari\n              选择「文件 → 添加到程序坞」。\n            </p>\n            <p>若新窗口的数据为空，可从原窗口导出备份，再到新窗口导入。</p>\n          </details>\n        </section>\n        <section aria-labelledby=\"layout-title\">\n          <h2 id=\"layout-title\">机型与按键</h2>\n          <div class=\"actions\" id=\"layouts\">\n            <button id=\"layout-cn\" aria-pressed=\"true\">999CN CW II</button>\n            <button id=\"layout-intl\" aria-pressed=\"false\">991CW 国际版</button>\n          </div>\n          <p id=\"key-hint\"></p>\n          <button id=\"math-box\">数学实验</button>\n          <details id=\"device-options\">\n            <summary>国行存储方式 <span id=\"policy-label\">保留数据</span></summary>\n            <div class=\"actions\" id=\"policies\" role=\"group\" aria-label=\"国行存储方式\">\n              <button id=\"policy-save\" aria-pressed=\"true\">保留数据</button>\n              <button id=\"policy-device\" aria-pressed=\"false\" aria-describedby=\"policy-info\">模拟原机清除</button>\n            </div>\n            <p id=\"policy-info\">模拟原机清除时，按 SHIFT 和 AC 关机会清除变量和 Ans，跨数学与线性输入切换会清除函数，切换频数会清除统计样本。每次清除前可备份或取消。退出应用和自动休眠都保留数据。</p>\n            <p>主屏幕按设置可查看本机的模拟器 ID。该编号仅用于区分本地存档环境，不随备份迁移。</p>\n          </details>\n        </section>\n        <section>\n          <h2>本机数据</h2>\n          <p id=\"data-summary\"></p>\n          <div class=\"actions\">\n            <button id=\"export\">导出备份</button>\n            <button id=\"import\">导入备份</button>\n          </div>\n          <input type=\"file\" id=\"backup-file\" accept=\".json,application/json\" hidden />\n          <div id=\"confirm\" hidden>\n            <p id=\"preview\"></p>\n            <div class=\"actions\">\n              <button id=\"cancel-import\">取消</button>\n              <button class=\"primary\" id=\"restore\">确认恢复</button>\n            </div>\n          </div>\n          <p id=\"backup-status\" role=\"status\" hidden></p>\n        </section>\n        <section>\n          <details id=\"records\">\n            <summary>计算记录 <span id=\"count\"></span></summary>\n            <p id=\"empty\"></p>\n            <ol id=\"history\"></ol>\n          </details>\n        </section>\n        <section class=\"version\">\n          <span id=\"version\">离线资源</span>\n          <button id=\"check\">检查更新</button>\n        </section>\n        <p id=\"update-status\" role=\"status\" hidden></p>\n      </div>\n    </dialog>\n    <dialog id=\"reset-guard\" aria-labelledby=\"reset-title\" aria-describedby=\"reset-info\">\n      <h2 id=\"reset-title\">清除数据？</h2>\n      <p id=\"reset-info\"></p>\n      <button id=\"save-first\">先导出备份</button>\n      <p id=\"save-feedback\" role=\"status\" hidden></p>\n      <div class=\"actions\">\n        <button id=\"keep-values\" autofocus>取消</button>\n        <button id=\"clear-values\">确认清除</button>\n      </div>\n    </dialog>\n    <div id=\"notice\" role=\"status\" hidden></div>\n    <script src=\"./data.js\"></script>\n    <script src=\"./calculator.js\"></script>\n    <script src=\"./app.js\"></script>\n  </body>\n</html>\n";
const ASSETS = {
  "index.html": "ddddbcafe74365712de55435baf8db29af93683db570635fc8c137abedfef844",
  "calculator.css": "81645ab550afdd10caf87b72d99c6fcca76cefe8f76dfd8a6228b3c7581853ab",
  "app.css": "7b603348af3a6100ad1f12de334a563d8b94d880cd46557fd24048b4dddd1acf",
  "data.js": "3b2090677dd777290894140694abd8c2e2a5f4486a2cb40a6f4b219ca85f1acf",
  "calculator.js": "f52d2aa8185c33133be371f2d1de52cf0b807da0a0843a7ba161b0134cb78ca4",
  "app.js": "b385619b117cb70d55982c6202fd58a797df5f6f29cf04e25b909b24c8f2fb8e",
  "manifest.webmanifest": "6ef34b87d66ac9d16bf4196b3f7f1a41ff2062506a9424c6f9cfa60743a1ea77",
  "LICENSES.txt": "4d7df862c36a36f3c2d675be6910998345260a854605a7a3270bedf14113b772",
  "fonts/digit.woff2": "ba5cc167bf9f30deb3f10f15d9290dc4c6f3e9036047b3b9951d9d215a7785f3",
  "fonts/key.woff2": "b33f0cfc8994973d2a46d47128976d2d764bcb2b7f5621a5bda42cc672c0f7aa",
  "fonts/lcd.woff2": "a04eb7e4d6f29dffcdefd4f8735c6cff287d6b5d65659a763a6be1f73077396d",
  "fonts/logo.woff2": "01b6aba2cf7d634ae81c203d7fb94f44743d2c0bedcf8749a84d0f7b796f7537",
  "fonts/menu-han.woff2": "bfb43fab10f613d0ab014824e7a75face1948d3b9e33627d1cfdc1ec623cc756",
  "icons/apple-touch-icon-152.png": "1ce27b8fa07081f7dccd66ab0da2829f7b8a04743482b52b71172427d1f6e118",
  "icons/apple-touch-icon-167.png": "6abcfc6a44becb00f220672c83cd8636190c3ee7c8da3c37b60d25858a2e8b60",
  "icons/apple-touch-icon.png": "5dd1754425c1a3f020432e9c3b199780fbef75a8e091c0cc935872fddc4b67d9",
  "icons/calculator.svg": "50bd345c6e44673be17d1b6e5a022cf01ac5f23db3801044465752a8a5b94bdd",
  "icons/favicon-32.png": "6d0ad11d12486959b10bc6cfd10ca083c9c701c592cf1d4e754c158152dbe9f7",
  "icons/icon-192.png": "d782c6a191427cfe33e6ef02931e5524ce1b84eb0e36bc6e8ed38a7228b3aa5e",
  "icons/icon-512.png": "ba3055c94d66d20d484470d4d3a4c74e21b2c6fcc14173a7ab558b81108666db",
  "icons/maskable-192.png": "d825cc8a3a20b14e49a039b9feda49b967a23ff995a47d6f8f2b95fcedc5923b",
  "icons/maskable-512.png": "6b09e9ea6e84f572b08579c1dcfccb3388e7bcd95e4a4572c907101359cadf8e"
};
// END PRECACHE

const root = self.registration.scope;
const prefix = 'fx991cw:' + new URL(root).pathname + ':';
const cacheName = prefix + BUILD;
const files = new Map(Object.entries(ASSETS).map(([file, digest]) => [new URL(file, root).href, digest]));
const entry = new URL('index.html', root).href;

// Use the release's own HTML for install, eviction repair and offline navigation.
// The public index.html may include optional host scripts that require a network.
async function download(url) {
  const file = url.slice(root.length);
  let response;
  if (url === entry) {
    response = new Response(OFFLINE_HTML, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }
    });
  } else {
    try {
      response = await fetch(url, { cache: 'no-store', credentials: 'same-origin', redirect: 'error' });
    } catch {
      throw new Error(`Download failed: ${file}`);
    }
    if (response.status !== 200) throw new Error(`HTTP ${response.status}: ${file}`);
  }
  const bytes = await response.clone().arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  const digest = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
  if (digest !== files.get(url)) throw new Error(`Release mismatch: ${file} (build ${BUILD})`);
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Download the complete small bundle before creating the next cache.
    const items = await Promise.all([...files.keys()].map(async url => [url, await download(url)]));
    const cache = await caches.open(cacheName);
    try {
      await Promise.all(items.map(([url, response]) => cache.put(url, response)));
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.filter(name => name.startsWith(prefix) && name !== cacheName)
      .map(name => caches.delete(name)));
  })());
});

async function status(repair) {
  const cache = await caches.open(cacheName);
  const present = new Set((await cache.keys()).map(request => request.url));
  const missing = [...files.keys()].filter(url => !present.has(url));
  if (repair && missing.length) {
    await Promise.all(missing.map(async url => cache.put(url, await download(url))));
  }
  return repair || missing.length === 0;
}

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE') {
    event.waitUntil(self.skipWaiting());
  } else if (event.data?.type === 'STATUS' && event.ports[0]) {
    event.waitUntil((async () => {
      let ready = false;
      try { ready = await status(event.data.repair); } catch { /* Missing or offline. */ }
      event.ports[0].postMessage({ ready, version: VERSION, build: BUILD });
    })());
  }
});

async function respond(url, request) {
  try {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url);
    if (cached) return cached;
    // Recover a single evicted entry without mixing files from different releases.
    const fresh = await download(url);
    try { await cache.put(url, fresh.clone()); } catch { /* Serve even if storage is full. */ }
    return fresh;
  } catch {
    // A completely evicted cache may have a newer version available on the network.
    try { return await fetch(request, {cache: 'no-store'}); } catch {
      if (request.mode !== 'navigate') return Response.error();
      return new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1"><title>fx-991CW</title>' +
        '<h1>fx-991CW</h1><p>离线资源未就绪，请连接网络后重新打开。</p><a href="./">重试</a></html>',
        {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}});
    }
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  const target = url.href === root ? entry : url.href;
  if (files.has(target)) event.respondWith(respond(target, request));
});
