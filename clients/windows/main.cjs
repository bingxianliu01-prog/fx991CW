'use strict';
const {app, BrowserWindow, dialog, Menu, protocol, session, screen} = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const {picker} = require('./files.cjs');
const origin = 'app://fx991cw/';
const index = origin + 'index.html';
const profile = path.join(app.getPath('appData'), 'CWOfflineCalculator');
const windowFile = path.join(profile, 'window.json');
const assets = path.join(__dirname, 'web');
const appID = 'org.fx991cw.offline.calculator';
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.txt':'text/plain; charset=utf-8',
  '.png':'image/png', '.svg':'image/svg+xml', '.woff2':'font/woff2',
  '.woff':'font/woff', '.ttf':'font/ttf',
};

fs.mkdirSync(profile, {recursive:true});
app.setPath('userData', profile);
app.setPath('sessionData', profile);
app.setAppUserModelId(appID);
app.enableSandbox();
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');
protocol.registerSchemesAsPrivileged([
  {scheme:'app', privileges:{standard:true, secure:true, supportFetchAPI:true}},
]);

function registerFiles() {
  // Fixed allowlist from the installed asset tree. No URL becomes a filesystem path.
  const bundle = new Map();
  function scan(prefix) {
    for (const item of fs.readdirSync(path.join(assets,prefix), {withFileTypes:true})) {
      const file = prefix + item.name;
      if (item.isDirectory()) scan(file + '/');
      else if (item.isFile() && Object.hasOwn(types,path.extname(item.name)))
        bundle.set(origin + file, {
          bytes:fs.readFileSync(path.join(assets,file)), type:types[path.extname(item.name)],
        });
    }
  }
  scan('');
  const ses = session.defaultSession;
  ses.protocol.handle('app', request => {
    const item = bundle.get(request.url);
    if (!item || request.method !== 'GET') return new Response(null,{status:404});
    return new Response(item.bytes, {headers:{
      'Content-Type':item.type, 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff',
    }});
  });
  ses.webRequest.onBeforeRequest((details,done) => {
    done({cancel:!(bundle.has(details.url) || /^data:image\//.test(details.url))});
  });
  ses.setPermissionRequestHandler((_, __, reply) => reply(false));
  ses.setPermissionCheckHandler(() => false);
  ses.on('will-download', event => event.preventDefault());
}

function initialSize() {
  const area = screen.getPrimaryDisplay().workAreaSize;
  let prior = {};
  try { prior = JSON.parse(fs.readFileSync(windowFile, 'utf8')) || {}; } catch {}
  const constrain = (value, initial, max, min) =>
    Math.min(max, Math.max(min, Number.isSafeInteger(value) ? value : initial));
  return {width:constrain(prior.width,440,area.width,320),
          height:constrain(prior.height,888,area.height,360)};
}

let win;
async function start() {
  registerFiles();
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    ...initialSize(), minHeight:360, minWidth:320, show:false, center:true,
    backgroundColor:'#e2e3e3', icon:path.join(assets,'icons','icon-512.png'),
    webPreferences:{
      nodeIntegration:false, contextIsolation:true, webSecurity:true,
      sandbox:true, devTools:false, spellcheck:false, webviewTag:false,
      preload:path.join(__dirname,'preload.cjs'),
    },
  });
  const contents = win.webContents;
  const choose = picker(dialog,win);
  contents.ipc.handle('fx:file', (event,text) =>
    event.senderFrame === contents.mainFrame && contents.getURL() === index
      ? choose(text) : ['error','']);
  contents.setWindowOpenHandler(() => ({action:'deny'}));
  contents.on('will-navigate', (event,url) => {
    if (url !== index) event.preventDefault();
  });
  contents.on('will-attach-webview', event => event.preventDefault());
  contents.on('before-input-event',(event,input) => {
    if (input.type !== 'keyDown' || !input.control || input.alt) return;
    if (['-','=','+','0'].includes(input.key)) {
      event.preventDefault();
      const level = contents.getZoomLevel() + (input.key === '-' ? -1 : 1);
      contents.setZoomLevel(input.key === '0' ? 0 : Math.max(-2, Math.min(3, level)));
    }
  });
  win.on('close', () => {
    const {width,height} = win.getNormalBounds();
    try { fs.writeFileSync(windowFile, JSON.stringify({width,height})); } catch {}
    session.defaultSession.flushStorageData();
  });
  win.once('ready-to-show', () => win.show());
  await win.loadURL(index);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win || win.isDestroyed()) return;
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(start).catch(error => {
    dialog.showErrorBox('Cannot load FX CW', String(error.message));
    app.quit();
  });
}
