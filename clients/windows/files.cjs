'use strict';
const { open, writeFile } = require('node:fs/promises');
const { extname } = require('node:path');
const LIMIT = 2 * 1024 * 1024;
const filter = [{ name: 'Calculator backup', extensions: ['json'] }];

async function readBackup(path) {
  if (extname(path).toLowerCase() !== '.json') throw new Error('Not JSON');
  const file = await open(path, 'r');
  try {
    const meta = await file.stat();
    if (!meta.isFile() || meta.size > LIMIT) throw new Error('Invalid backup size');
    // Bound the read even if another program is modifying the chosen file.
    const bytes = Buffer.alloc(meta.size + 1);
    let n = 0;
    while (n < bytes.length) {
      const read = await file.read(bytes, n, bytes.length - n, null);
      if (!read.bytesRead) break;
      n += read.bytesRead;
    }
    if (n !== meta.size) throw new Error('Backup changed');
    return new TextDecoder('utf-8', {fatal:true}).decode(bytes.subarray(0, n));
  } finally {
    await file.close();
  }
}

function picker(dialog, win) {
  let busy = false;
  return async function choose(raw) {
    if (busy || typeof raw !== 'string' || raw.length > LIMIT * 2 + 512) return ['error', ''];
    busy = true;
    try {
      const request = JSON.parse(raw);
      if (!Number.isSafeInteger(request.id) || request.id < 1) throw new Error('Bad identifier');
      if (request.action === 'open') {
        const choice = await dialog.showOpenDialog(win, {properties:['openFile'], filters:filter});
        if (choice.canceled) return ['cancel', ''];
        // Schema and restore confirmation live in the shared app.
        return ['ok', await readBackup(choice.filePaths[0])];
      }
      if (request.action === 'save') {
        if (typeof request.text !== 'string' || Buffer.byteLength(request.text) > LIMIT ||
            typeof request.name !== 'string' || !/^[\w-]{1,96}\.json$/i.test(request.name))
          throw new Error('Invalid export');
        JSON.parse(request.text);
        const choice = await dialog.showSaveDialog(win, {
          defaultPath:request.name, filters:filter, properties:['showOverwriteConfirmation'],
        });
        if (choice.canceled) return ['cancel', ''];
        if (extname(choice.filePath).toLowerCase() !== '.json') throw new Error('Not JSON');
        await writeFile(choice.filePath, request.text, {encoding:'utf8', flush:true});
        return ['ok', ''];
      }
      throw new Error('Unknown command');
    } catch {
      return ['error', ''];
    } finally {
      busy = false;
    }
  };
}

module.exports = { picker, LIMIT };
