// In-memory release server. Bind to loopback only and never expose the project directory.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const assert = require('node:assert/strict');
const { files, compile } = require('../tools/release.cjs');
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
};

function createSite({ directory = '.', hostedPage, previousPage, previousWorker, previousDirectory } = {}) {
  const assets = Object.fromEntries(
    [...files, 'sw.js'].map((file) => [file, fs.readFileSync(path.join(directory, file))]),
  );
  const current = compile((file) => assets[file]);
  assert.equal(current.worker, assets['sw.js'].toString(), 'First run npm run release');
  const next = {
    ...assets,
    'index.html': Buffer.from(
      assets['index.html'].toString().replace('<body>', '<body data-release="next">'),
    ),
    'app.js': Buffer.from(assets['app.js'].toString() + '\n// next release\n'),
  };
  const updateVersion = require('../package.json').version + '-next-test';
  const update = compile((file) => next[file], updateVersion);
  next['sw.js'] = Buffer.from(update.worker);
  const versions = {
    original: assets,
    next,
    // HTML is delivered atomically with sw.js. Simulate an actual mixed release
    // by leaving a network-fetched script on its old version.
    partial: { ...next, 'app.js': assets['app.js'] },
  };
  if (previousWorker) versions.before = { ...assets, 'sw.js': previousWorker };
  if (previousDirectory) {
    versions.before = Object.fromEntries(
      Object.keys(assets).filter((file) => fs.existsSync(path.join(previousDirectory, file)))
        .map((file) => [file, fs.readFileSync(path.join(previousDirectory, file))]),
    );
  }
  let port = 0,
    active = assets;
  const requests = [];
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const name = url.pathname.replace(/^\/(?:fx991CW\/|other\/|fault\/)?/, '') || 'index.html';
    requests.push(url.pathname);
    if (hostedPage && url.pathname === '/.netlify/scripts/hud') {
      // Never contact the hosting provider or execute its third-party code in tests.
      res.writeHead(200, { 'Content-Type': 'application/javascript', 'Cache-Control': 'no-store' });
      res.end('window.hostWidgetLoaded = true;');
      return;
    }
    // Only deploy the test release to the target app. WebKit may independently
    // update a sibling's registration after its last tab closes.
    const version = url.pathname.startsWith('/other/') ? assets : active;
    if (!Object.hasOwn(version, name)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(name)], 'Cache-Control': 'no-store' });
    const html = version === versions.before && previousPage ? previousPage : hostedPage;
    res.end(html && name === 'index.html' ? html : version[name]);
  });
  return {
    files,
    requests,
    current,
    update,
    updateVersion,
    use(version) {
      active = versions[version];
    },
    async start() {
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, '127.0.0.1', resolve);
      });
      port = server.address().port;
      return 'http://127.0.0.1:' + port + '/fx991CW/';
    },
    async stop() {
      if (!server.listening) return;
      await new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      });
    },
  };
}
module.exports = { createSite };
