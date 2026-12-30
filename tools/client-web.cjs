'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { files, compile } = require('./release.cjs');
const { version } = require('../package.json');
const read = name => fs.readFileSync(path.join('dist', name));
const { worker, build } = compile(read);
if (read('sw.js').toString() !== worker) throw Error('Stale release, run npm run release first.');
const dir = 'build/client-web';
const pack = [...files.filter(f=>f !== 'manifest.webmanifest'), 'client.js'];
const origins = "'self' cwcalc://app app://fx991cw";
const csp = "default-src 'none'; base-uri 'none'; form-action 'none'; script-src " + origins +
  "; style-src " + origins + " 'unsafe-inline'; img-src " + origins + " data:; font-src " + origins;
function contents(file) {
  if (file === 'client.js') return fs.readFileSync('clients/shared/client.js');
  if (!read(file).equals(fs.readFileSync(file))) throw Error('Stale dist: ' + file);
  if (file !== 'index.html') return read(file);
  const html = read(file).toString().replace('<link rel="manifest" href="./manifest.webmanifest" />',
    '<meta http-equiv="Content-Security-Policy" content="' + csp + '" />')
    .replace('<script src="./data.js"></script>',
      '<script src="./client.js" data-version="' + version + '"></script>\n    <script src="./data.js"></script>');
  if (html.includes('rel="manifest"') || !html.includes('./client.js') || !html.includes('Content-Security-Policy')) throw Error('Invalid app shell');
  return Buffer.from(html);
}
for(const file of pack){
  const dest=path.join(dir,file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,contents(file));
}
function verify(dir, prefix=''){
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
    if(item.isDirectory()) verify(path.join(dir,item.name),prefix+item.name+'/');
    else if(!item.isFile() || !pack.includes(prefix+item.name)) throw Error('Unexpected client asset: '+prefix+item.name);
  }
}
verify(dir);
console.log(version, build, pack.length, 'embedded files, no remote resources');
