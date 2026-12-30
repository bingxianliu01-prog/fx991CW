'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {picker,LIMIT} = require('./files.cjs');
const {cache,root,work,web,version,target,archive,hash,run,unpackTools} = require('./tools.cjs');
const report = path.join(root,'test-results/windows');
fs.mkdirSync(report,{recursive:true});
const temp = fs.mkdtempSync(path.join(report,'run-'));

async function bridgeTests() {
  const file = path.join(temp,'本地备份.json');
  const json = JSON.stringify({format:'fx-991cw',schema:1,data:{name:'无损 JSON',ans:'166667166667000000'}});
  const choose = picker({
    showOpenDialog:async () => ({canceled:false,filePaths:[file]}),
    showSaveDialog:async () => ({canceled:false,filePath:file}),
  },null);
  const save = JSON.stringify({action:'save',id:15,name:'fx-991CW-2026.json',text:json});
  const open = JSON.stringify({action:'open',id:16});
  assert.deepEqual(await choose(save),['ok','']);
  assert.equal(fs.readFileSync(file,'utf8'),json);
  assert.deepEqual(await choose(open),['ok',json]);
  const cancel = picker({
    showOpenDialog:async () => ({canceled:true}), showSaveDialog:async () => ({canceled:true}),
  },null);
  assert.deepEqual(await cancel(save),['cancel','']);
  assert.deepEqual(await cancel(open),['cancel','']);
  for (const bad of ['{','{}',save.replace('save','launch'),save.replace('fx-991CW','../other'),
    save.replace('.json','.js'),save.replace('15','-1'),JSON.stringify({action:'save',id:1,name:'x.json',text:'{'})])
    assert.deepEqual(await choose(bad),['error','']);
  assert.equal(fs.readFileSync(file,'utf8'),json);
  const pending = choose(open);
  assert.deepEqual(await choose(save),['error','']);
  assert.deepEqual(await pending,['ok',json]);
  fs.writeFileSync(file,Buffer.alloc(LIMIT+1));
  assert.deepEqual(await choose(open),['error','']);
  fs.writeFileSync(file,Buffer.from([0xc0,0x80]));
  assert.deepEqual(await choose(open),['error','']);
  console.log('PASS JSON native UTF-8 round trip, cancel, concurrent picker, oversize, invalid encoding, malformed commands');
}

function verifyFiles(expected,actual) {
  let count = 0;
  for (const file of fs.readdirSync(expected,{recursive:true})) {
    const source = path.join(expected,file), copy = path.join(actual,file);
    if (fs.statSync(source).isDirectory()) continue;
    assert.equal(hash(source),hash(copy),file);
    count++;
  }
  return count;
}

function extractor() {
  if (process.env.CW_7Z) return process.env.CW_7Z;
  if (process.platform === 'darwin' && process.arch === 'arm64') {
    const dir = path.join(cache,'full');
    fs.mkdirSync(dir,{recursive:true});
    run('tar',['xf',archive('7z2606-mac.tar.xz'),'-C',dir]);
    return path.join(dir,'7zz');
  }
  if (process.platform === 'win32')
    return path.join(process.env.ProgramFiles,'7-Zip','7z.exe');
  return '7zz';
}

async function verifyInstaller() {
  const zip = extractor();
  const dir = path.join(temp,'unpacked');
  run(zip,['t',target],{stdio:'pipe'});
  run(zip,['x','-y',target,'-o'+dir],{stdio:'pipe'});
  const names = fs.readdirSync(dir,{recursive:true});
  const file = names.find(p=>path.basename(p)==='FXCW.exe');
  assert.ok(file,'Main executable missing');
  const installed = path.dirname(path.join(dir,file));
  const local = path.join(installed,'resources/app');
  const total = verifyFiles(path.join(work,'payload'),installed);
  const assets = verifyFiles(web,path.join(local,'web'));
  const meta = JSON.parse(fs.readFileSync(path.join(local,'package.json'),'utf8'));
  assert.equal(meta.version,version);
  for (const f of ['main.cjs','preload.cjs','files.cjs'])
    assert.equal(hash(path.join(local,f)),hash(path.join(__dirname,f)));
  for (const f of ['calculator.js','calculator.css','app.js','app.css','data.js'])
    assert.equal(hash(path.join(local,'web',f)),hash(path.join(root,f)),f);
  const exe = fs.readFileSync(path.join(installed,'FXCW.exe'));
  const off = exe.readUInt32LE(60);
  assert.equal(exe.readUInt32LE(off),0x4550);
  assert.equal(exe.readUInt16LE(off+4),0x8664);
  assert.equal(exe.readUInt16LE(off+24),0x20b);
  assert.equal(exe.readUInt32LE(off+24+112+32),0,'Unexpected signer');
  const re = await import(pathToFileURL(path.join(cache,'tools/node_modules/resedit/dist/index.js')));
  const res = re.NtExecutableResource.from(re.NtExecutable.from(exe));
  const versionInfo = re.Resource.VersionInfo.fromEntries(res.entries)[0].getStringValues({lang:1033,codepage:1200});
  assert.equal(versionInfo.ProductVersion,version+'.0');
  assert.equal(versionInfo.ProductName,'FX CW Calculator');
  assert.ok(re.Resource.IconGroupEntry.fromEntries(res.entries).length);
  assert.ok(!names.some(p=>/\.p12$|\.keystore$|\.pem$|\.jks$|default_app\.asar$|\.env$|node_modules|test-results|\.ps1$/.test(p)));
  console.log('PASS NSIS extraction, x64 PE32+ unsigned, app version and icon,',total,'payload files including',assets,'shared assets verified');
  console.log('Installer SHA-256',hash(target));
  return local;
}

function runElectron(local) {
  // Use the exact JS and resources recovered from the installer. No hook
  // from the harness is included in the distribution.
  let exe;
  if (process.platform==='darwin' && process.arch==='arm64') {
    const dir = path.join(cache,'mac');
    fs.mkdirSync(dir,{recursive:true});
    run('unzip',['-oq',archive('electron-mac.zip'),'-d',dir]);
    exe = path.join(dir,'Electron.app/Contents/MacOS/Electron');
  } else if (process.platform==='win32') {
    const dir = path.join(cache,'test-runtime');
    run(unpackTools().seven,['x','-y','-o'+dir,archive('windows.zip')],{stdio:'pipe'});
    exe = path.join(dir,'electron.exe');
  } else {
    throw Error('--electron requires macOS arm64 or Windows x64');
  }
  for (const phase of ['fresh','restart']) {
    run(exe,[path.join(__dirname,'electron-test.cjs')],{env:{
      ...process.env,CW_ELECTRON_PHASE:phase,CW_ELECTRON_TEMP:temp,CW_TEST_RESOURCES:local,
      CW_ELECTRON_BACKUPS:JSON.stringify(process.argv.slice(2).filter(arg=>arg.endsWith('.json')).map(arg=>path.resolve(arg))),
    }});
  }
}
(async()=>{
  await bridgeTests();
  if (process.argv.includes('--bridge-only')) return;
  const local = await verifyInstaller();
  if (process.argv.includes('--electron')) runElectron(local);
  fs.rmSync(path.join(temp,'unpacked'),{recursive:true});
  console.log('PASS Windows package checks, original installer retained');
})().catch(error=>{console.error(error);process.exitCode=1});
