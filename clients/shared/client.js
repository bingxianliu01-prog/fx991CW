// Included only by the native resource pack. Never patched into calculator.js.
(() => {
  'use strict';
  const version = document.currentScript.dataset.version;
  // Older HarmonyOS system WebViews may lack these three APIs. The fallback
  // handles only the calculator's arrays and plain records, preserving aliases
  // between editor rows, the cursor and the expression tree.
  if (!Object.hasOwn) Object.defineProperty(Object, 'hasOwn', {
    value: (o, k) => Object.prototype.hasOwnProperty.call(o, k), configurable: true,
  });
  for (const proto of [Array.prototype, String.prototype]) {
    if (!proto.at) Object.defineProperty(proto, 'at', {
      value(index) {
        const n = Math.trunc(Number(index)) || 0;
        return this[n < 0 ? this.length + n : n];
      }, configurable: true,
    });
  }
  if (!window.structuredClone) {
    window.structuredClone = (value) => {
      const seen = new Map();
      function copy(obj) {
        if (!obj || typeof obj !== 'object') return obj;
        if (seen.has(obj)) return seen.get(obj);
        const next = Array.isArray(obj) ? new Array(obj.length) : {};
        seen.set(obj, next);
        for (const key of Object.keys(obj)) {
          Object.defineProperty(next, key, {
            value: copy(obj[key]), writable: true, configurable: true, enumerable: true,
          });
        }
        return next;
      }
      return copy(value);
    };
  }

  let request, nextId = 0;
  // Replies can arrive after dismissal or reload. IDs are salted per document.
  const offset = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000000;
  function send(action, fields) {
    return new Promise((resolve, reject) => {
      const port = window.fxNative || window.webkit?.messageHandlers?.fxNative;
      if (request || !port || typeof port.postMessage !== 'function') {
        reject(new Error('Native file picker unavailable or busy'));
        return;
      }
      const id = offset + ++nextId;
      const timer = setTimeout(() => window.fxReply(id, 'error', ''), 300000);
      request = { id, resolve, reject, timer };
      try {
        port.postMessage(JSON.stringify({action, id, ...fields}));
      } catch {
        window.fxReply(id, 'error', '');
      }
    });
  }
  window.fxReply = (id, status, text = '') => {
    if (!request || id !== request.id) return;
    const active = request;
    request = null;
    clearTimeout(active.timer);
    if (status === 'cancel') active.resolve(null);
    else if (status === 'ok' && typeof text === 'string') active.resolve(text);
    else active.reject(new Error('Native file operation failed'));
  };
  const $ = id => document.getElementById(id);
  window.fxBack = () => {
    if ($('reset-guard').open) $('keep-values').click();
    else if ($('manager').open) {
      if (!$('confirm').hidden) $('cancel-import').click();
      else $('close').click();
    } else {
      const screen = $('screen');
      if (!screen.firstElementChild || screen.querySelector('.cn-home, :scope > canvas:not(.qr)')) return false;
      const before = $('announce').textContent;
      document.querySelector('[data-key="back"]').click();
      // A top-level app with nothing to pop returns to the model's Home grid.
      if (before === $('announce').textContent) document.querySelector('[data-key="home"]').click();
    }
    return true;
  };
  window.cwClient = Object.freeze({
    version,
    storageRoot: '/client/',
    save: (name, text) => send('save', { name, text }),
    open: () => send('open', {}),
  });
})();
