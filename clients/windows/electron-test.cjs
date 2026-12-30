// Test harness executed by stock Electron. This file is not in the installer.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {app, BrowserWindow, dialog} = require('electron');
const phase = process.env.CW_ELECTRON_PHASE;
const profile = process.env.CW_ELECTRON_TEMP;
const {work,root} = require('./tools.cjs');
const output = path.join(root,'test-results/windows');
assert.ok(path.resolve(profile).startsWith(output + path.sep));
const staged = process.env.CW_TEST_RESOURCES || path.join(work,'payload/resources/app');
const testCode = fs.readFileSync(path.join(root,'tests/apple-native.js'),'utf8');
const file = path.join(profile,'跨平台.json');
const issues = [];
const delay = ms => new Promise(r => setTimeout(r,ms));
app.setPath('appData', profile);
app.setPath('crashDumps', profile);
app.setPath('logs', profile);
function fail(error) { console.error('TEST FAILURE',error); app.exit(1); }
setTimeout(()=>fail('Timed out'),50000).unref();
// Simulate picker choices only. The native preload and IPC, app protocol,
// renderer, filesystem and persistent profile are all real.
dialog.showOpenDialog = async () => ({canceled:false, filePaths:[file]});
dialog.showSaveDialog = async () => ({canceled:false, filePath:file});
dialog.showErrorBox = (title,message) => fail([title,message]);
app.on('web-contents-created',(_,view) => {
  view.on('console-message',details => {
    if (details.level === 'error' || details.level === 'warning') issues.push(details.message);
  });
  view.on('did-fail-load',(_e,code,detail) => fail([code,detail]));
  view.on('preload-error',(_e,filename,error) => fail([filename,error]));
  view.once('did-finish-load', () => verify(view).catch(fail));
});
async function verify(view) {
  const win = BrowserWindow.fromWebContents(view);
  const run = js => view.executeJavaScript(js);
  const click = id => run('document.getElementById('+JSON.stringify(id)+').click()');
  async function until(test) {
    for (let i=0;i<80;i++) {
      if (await run(test)) return;
      await delay(40);
    }
    throw Error('Timeout waiting for '+test+' '+await run('document.getElementById("backup-status").textContent'));
  }
  await delay(180);
  assert.equal(view.getURL(),'app://fx991cw/index.html');
  assert.equal(await run('typeof require + ":" + typeof process + ":" + typeof window.fxNative.postMessage'),
               'undefined:undefined:function');
  const result = await run(testCode + '('+JSON.stringify(phase)+')');
  assert.ok(result.ok);
  if (phase === 'fresh') {
    const log = await run('(async()=>{const json=calculatorData.backup();await cwClient.save("fx-991CW-2026.json",json);const got=await cwClient.open();return json===got&&calculatorData.parse(got).ans})()');
    assert.equal(String(log),'166667166667000000');
    await click('app-menu');
    await click('export');
    await until('document.getElementById("backup-status").textContent.includes("已保存")');
    await click('close');
    fs.copyFileSync(file,path.join(output,'windows-native.json'));
    assert.deepEqual(await run('performance.getEntriesByType("resource").map(x=>x.name).filter(x=>!x.startsWith("app://fx991cw/"))'),[]);
    for (const [width,height] of [[350,664],[960,540]]) {
      win.setSize(width,height);
      await delay(320);
      const dims = await run('JSON.stringify({dpr:devicePixelRatio,w:innerWidth,h:innerHeight,screen:document.getElementById("screen").getBoundingClientRect().toJSON(),keys:document.querySelectorAll(".hit").length})');
      const metrics = JSON.parse(dims);
      assert.equal(metrics.keys,48);
      assert.ok(metrics.screen.top>=0 && metrics.screen.left>=0 &&
        metrics.screen.bottom<=metrics.h+1 && metrics.screen.right<=metrics.w+1, dims);
      fs.writeFileSync(path.join(output,'electron-'+width+'.png'),(await view.capturePage()).toPNG());
      console.log('PASS viewport',dims);
    }
  } else {
    const backup = await run('(async()=>calculatorData.parse(await cwClient.open()).ans)()');
    assert.equal(String(backup),'166667166667000000');
    assert.deepEqual(win.getSize(),[960,540]);
    win.focus();
    await delay(150);
    for (const keyCode of ['9','Enter']) {
      for (const type of ['keyDown','keyUp']) view.sendInputEvent({type,keyCode});
    }
    await delay(100);
    assert.match(await run('document.querySelector("#announce").textContent'),/9\s*$/);
    const previous = await run('calculatorData.backup()');
    fs.writeFileSync(file,'{"format":"invalid"}');
    await click('app-menu');
    await click('import');
    await until('document.getElementById("backup-status").textContent.includes("无法导入")');
    assert.equal(await run('calculatorData.backup()'),previous);
    await run('new Promise(resolve=>{document.getElementById("manager").addEventListener("close",()=>resolve(true),{once:true});document.getElementById("close").click()})');
    const backups = [path.join(output,'windows-native.json'),
      ...JSON.parse(process.env.CW_ELECTRON_BACKUPS || '[]')];
    for (const backup of backups) {
      const expected = fs.readFileSync(backup,'utf8');
      fs.writeFileSync(file,expected);
      const before = await run('calculatorData.backup()');
      await click('app-menu');
      await click('import');
      await until('!document.getElementById("confirm").hidden');
      await click('cancel-import');
      assert.equal(await run('calculatorData.backup()'),before);
      await click('import');
      await until('!document.getElementById("confirm").hidden');
      const reload = new Promise(resolve => view.once('did-finish-load', resolve));
      await click('restore');
      await reload;
      assert.deepEqual(JSON.parse(await run('calculatorData.backup()')),JSON.parse(expected));
      console.log('PASS Windows shell imported',path.basename(path.dirname(backup)),path.basename(backup));
    }
  }
  console.log('PASS',process.platform,process.arch,process.versions.electron,JSON.stringify(result));
  assert.deepEqual(issues,[]);
  console.log('PASS isolated JS, app origin, backups, no console errors');
  win.close();
}
require(path.join(staged,'main.cjs'));
