'use strict';
// Build dependencies stay outside the source tree. Every archive is pinned
// and rechecked before use, even when the build is completely offline.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const cache = path.join(root, '.toolchains/windows');
const work = path.join(root, 'build/windows');
const web = path.join(root, 'build/client-web');
const version = require(path.join(root, 'package.json')).version;
if (!/^\d+\.\d+\.\d+$/.test(version)) throw Error('Expected x.y.z');
const target = path.join(root,'packages','fx-999CN-CW-II-Windows-x64-v'+version+'-Setup.exe');
const electron = '45.8.3';
const gh = 'https://github.com/electron/electron/releases/download/v'+electron+'/electron-v'+electron;
const npm = 'https://registry.npmjs.org/';
const sources = {
  'windows.zip':[gh+'-win32-x64.zip','ecd177071a451c969516cc945187ea1c9dcd5c95804c852081e8d36a994c7600'],
  'electron-mac.zip':[gh+'-darwin-arm64.zip','84f1ec67f762bcdefc201c230cbbf289259e9e095ff7327094f6a3c9776a9cb2'],
  'nsis.7z':['https://github.com/electron-userland/electron-builder-binaries/releases/download/nsis-3.0.4.1/nsis-3.0.4.1.7z','9877df902530f96357d13a7a31ae2b9df67f48b11ffc9a1700a7c961574ec5fa'],
  '7zip.tgz':[npm+'7zip-bin/-/7zip-bin-5.2.0.tgz','04f9738ee00be8be53f5d06254a9e6e4b5117b17f8b74058477d870e62764a7d'],
  'resedit.tgz':[npm+'resedit/-/resedit-3.1.1.tgz','11bbe2a8b75f7f57f15eaa18af4c0bcb124c60a1b9b7672d2d4255944a4bd15e'],
  'pe-library.tgz':[npm+'pe-library/-/pe-library-2.0.3.tgz','a0e56f1c62c6e813458923c8936e57e36f23a2075708e41c73e536448c428dd1'],
  '7z2606-mac.tar.xz':['https://github.com/ip7z/7zip/releases/download/26.06/7z2606-mac.tar.xz','b6f17920b4240940461dac8ef4009891881ac44d2a5ead625ede2ec8472185dd'],
};
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function run(bin, args, options={}) {
  cp.execFileSync(bin,args,{stdio:'inherit',...options});
}
function archive(key) {
  fs.mkdirSync(cache,{recursive:true});
  const file = path.join(cache,key);
  const [url,sha] = sources[key];
  if (!fs.existsSync(file)) {
    const part = file + '.part';
    run('curl',['-fsSL','--retry','3','--max-time','600','--proto','=https','-o',part,url]);
    if (hash(part)!==sha) throw Error('Checksum mismatch for '+key);
    fs.renameSync(part,file);
  }
  if (hash(file)!==sha) throw Error('Corrupt cache, remove '+file);
  return file;
}
function unpackTools() {
  const host = {darwin:'mac',linux:'linux',win32:'win'}[process.platform];
  if (!host) throw Error('Use a Windows x64, macOS or Linux x64 host.');
  const win = host === 'win';
  for (const name of ['7zip','resedit','pe-library']) {
    const dir = path.join(cache,'tools/node_modules',name);
    fs.mkdirSync(dir,{recursive:true});
    run('tar',['-xzf',archive(name+'.tgz'),'-C',dir,'--strip-components=1']);
  }
  const seven = path.join(cache,'tools/node_modules/7zip',host,process.arch,win?'7za.exe':'7za');
  if (!win) fs.chmodSync(seven,0o755);
  const nsis = path.join(cache,'nsis');
  run(seven,['x','-y','-o'+nsis,archive('nsis.7z')],{stdio:'pipe'});
  const compiler = path.join(nsis,win?'Bin/makensis.exe':host+'/makensis');
  if (!win) fs.chmodSync(compiler,0o755);
  return {seven,nsis,compiler};
}
module.exports = {cache,root,work,web,version,target,electron,archive,unpackTools,hash,run};
