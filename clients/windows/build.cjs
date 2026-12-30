'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {cache,root,work,web,version,target,electron,archive,unpackTools,hash,run} = require('./tools.cjs');

function icons() {
  const pngs = ['favicon-32','apple-touch-icon-152','icon-192'].map(name =>
    fs.readFileSync(path.join(web,'icons',name+'.png')));
  const table = Buffer.alloc(6 + pngs.length * 16);
  table.writeUInt16LE(1,2);
  table.writeUInt16LE(pngs.length,4);
  let offset = table.length;
  pngs.forEach((data,i) => {
    const p = 6 + i*16;
    table[p] = data.readUInt32BE(16);
    table[p+1] = data.readUInt32BE(20);
    table.writeUInt16LE(1,p+4);
    table.writeUInt16LE(32,p+6);
    table.writeUInt32LE(data.length,p+8);
    table.writeUInt32LE(offset,p+12);
    offset += data.length;
  });
  return Buffer.concat([table,...pngs]);
}
async function customize(stage, icon) {
  const re = await import(pathToFileURL(path.join(cache,'tools/node_modules/resedit/dist/index.js')));
  const source = path.join(stage,'electron.exe');
  const pe = re.NtExecutable.from(fs.readFileSync(source));
  const res = re.NtExecutableResource.from(pe);
  const imgs = re.Data.IconFile.from(icon).icons.map(entry => entry.data);
  const group = re.Resource.IconGroupEntry.fromEntries(res.entries)[0];
  re.Resource.IconGroupEntry.replaceIconsForResource(res.entries,group.id,group.lang,imgs);
  const vi = re.Resource.VersionInfo.fromEntries(res.entries)[0];
  const nums = version.split('.').map(Number);
  vi.setFileVersion(...nums,0,1033);
  vi.setProductVersion(...nums,0,1033);
  vi.setStringValues({lang:1033,codepage:1200},{
    FileDescription:'FX CW Calculator', ProductName:'FX CW Calculator',
    CompanyName:'FX CW Offline', InternalName:'FXCW', OriginalFilename:'FXCW.exe',
  });
  vi.outputToResourceEntries(res.entries);
  res.outputResource(pe);
  fs.writeFileSync(path.join(stage,'FXCW.exe'), Buffer.from(pe.generate()));
  fs.unlinkSync(source);
}
function installerInputs(stage) {
  const lines = [];
  let bytes = 0;
  function add(prefix) {
    for (const item of fs.readdirSync(path.join(stage,prefix), {withFileTypes:true})) {
      if (!/^[a-zA-Z0-9_.-]+$/.test(item.name)) throw Error('Unexpected file '+item.name);
      const file = prefix + item.name;
      const dest = '"$INSTDIR\\'+file.replaceAll('/','\\')+'"';
      if (item.isDirectory()) {
        add(file+'/');
        lines.push('RMDir '+dest);
      } else {
        bytes += fs.statSync(path.join(stage,file)).size;
        lines.push('Delete '+dest);
      }
    }
  }
  add('');
  fs.writeFileSync(path.join(work,'version.nsh'),
    '!define VERSION '+version+'\n!define SIZEKB '+Math.ceil(bytes/1024)+'\n');
  fs.writeFileSync(path.join(work,'remove.nsh'),lines.join('\n')+'\n');
  fs.copyFileSync(path.join(__dirname,'installer.nsi'),path.join(work,'installer.nsi'));
}

async function build() {
  const html = fs.readFileSync(path.join(web,'index.html'),'utf8');
  if (!html.includes('data-version="'+version+'"') ||
      !fs.readFileSync(path.join(root,'calculator.js')).equals(fs.readFileSync(path.join(web,'calculator.js'))))
    throw Error('Regenerate build/client-web first');
  const {seven,compiler,nsis} = unpackTools();
  const stage = path.join(work,'payload');
  fs.mkdirSync(work,{recursive:true});
  fs.mkdirSync(path.dirname(target),{recursive:true});
  // Only the generated staging tree is replaced. Never clean the releases directory.
  if (fs.existsSync(stage)) {
    if (!fs.existsSync(path.join(work,'.generated'))) throw Error('Foreign staging directory');
    fs.rmSync(stage,{recursive:true});
  }
  fs.writeFileSync(path.join(work,'.generated'),'CW offline Windows staging\n');
  run(seven,['x','-y','-o'+stage,archive('windows.zip'),
    '-x!resources/*','-x!locales/*'],{stdio:'pipe'});
  run(seven,['x','-y','-o'+stage,archive('windows.zip'),'locales/zh-CN.pak',
    'locales/zh-TW.pak','locales/en-US.pak','locales/en-GB.pak'],{stdio:'pipe'});
  for (const file of ['locales/en-US.pak','locales/zh-CN.pak','locales/zh-TW.pak','LICENSE','LICENSES.chromium.html'])
    fs.accessSync(path.join(stage,file));
  if (fs.existsSync(path.join(stage,'resources/default_app.asar'))) throw Error('Electron sample must be excluded');
  const icon = icons();
  fs.writeFileSync(path.join(work,'fx.ico'),icon);
  await customize(stage,icon);
  const app = path.join(stage,'resources/app');
  fs.mkdirSync(app,{recursive:true});
  for (const file of ['main.cjs','preload.cjs','files.cjs'])
    fs.copyFileSync(path.join(__dirname,file),path.join(app,file));
  fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({
    name:'cw-offline-calculator',productName:'FX CW Calculator',main:'main.cjs',version,
  })+'\n');
  fs.cpSync(web,path.join(app,'web'),{recursive:true});
  installerInputs(stage);
  const win = process.platform==='win32';
  console.log('Compiling offline NSIS package, Electron',electron);
  run(compiler,[win?'/V3':'-V3','installer.nsi'],{
    cwd:work,env:{...process.env,NSISDIR:nsis},
  });
  fs.copyFileSync(path.join(work,'CWOffline-x64.exe'),target);
  console.log('Created',path.relative(root,target),fs.statSync(target).size,'bytes');
  console.log('SHA-256',hash(target));
}
build().catch(error=>{console.error(error);process.exitCode=1});
