// Node standard library only. The checked-in project root is also directly deployable.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { version } = require('../package.json');
const hash = (buf) => createHash('sha256').update(buf).digest('hex');
const files = [
  'index.html',
  'calculator.css',
  'app.css',
  'data.js',
  'calculator.js',
  'app.js',
  'manifest.webmanifest',
  'LICENSES.txt',
  ...['fonts', 'icons'].flatMap((dir) =>
    fs
      .readdirSync(dir)
      .sort()
      .filter((name) => /\.(woff2?|ttf|png|svg)$/.test(name))
      .map((name) => dir + '/' + name),
  ),
];

function compile(read, release = version) {
  const marker = '// END PRECACHE\n';
  const source = read('sw.js').toString().replaceAll('\r\n', '\n');
  if (!source.includes(marker)) throw new Error('Missing service worker header marker');
  const body = source.slice(source.indexOf(marker));
  const assets = Object.fromEntries(files.map((file) => [file, hash(read(file))]));
  // Serve a clean, version-matched offline document even if the hosting platform
  // decorates the online HTML. The worker and its shell are one atomic download.
  const shell = read('index.html').toString('utf8');
  if (hash(shell) !== assets['index.html']) throw new Error('Expected a stable UTF-8 index.html');
  const build = hash(release + JSON.stringify(assets) + body).slice(0, 16);
  const header =
    '// Generated precache metadata. Run npm run release after changing the app.\n' +
    'const VERSION = ' +
    JSON.stringify(release) +
    ';\nconst BUILD = "' +
    build +
    '";\n' +
    'const OFFLINE_HTML = ' +
    JSON.stringify(shell) +
    ';\n' +
    'const ASSETS = ' +
    JSON.stringify(assets, null, 2) +
    ';\n';
  return { worker: header + body, build };
}

if (require.main === module) {
  const { worker, build } = compile((file) => fs.readFileSync(file));
  if (process.argv.includes('--check')) {
    if (worker !== fs.readFileSync('sw.js', 'utf8'))
      throw new Error('Outdated assets. Run npm run release.');
  } else {
    fs.writeFileSync('sw.js', worker);
    for (const file of [...files, 'sw.js', '.nojekyll']) {
      const to = path.join('dist', file);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(file, to);
    }
  }
  console.log('fx-999CN CW II v' + version, build, files.length, 'precache entries');
}
module.exports = { files, compile };
