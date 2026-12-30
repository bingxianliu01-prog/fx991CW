'use strict';
const { contextBridge, ipcRenderer } = require('electron');
if (process.isMainFrame && location.href === 'app://fx991cw/index.html') {
  contextBridge.exposeInMainWorld('fxNative', {
    postMessage(text) {
      if (typeof text !== 'string' || text.length > 4194816) throw new TypeError('Invalid request');
      const {id} = JSON.parse(text);
      if (!Number.isSafeInteger(id) || id < 1) throw new TypeError('Invalid identifier');
      const reply = ([status, data]) => contextBridge.executeInMainWorld({
        func:(token, outcome, payload) => window.fxReply(token, outcome, payload),
        args:[id, status, data],
      });
      ipcRenderer.invoke('fx:file', text).then(reply, () => reply(['error', '']));
    },
  });
}
