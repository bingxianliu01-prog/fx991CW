'use strict';
/* Keep local data independent from the service worker and from other Pages projects. */
window.createCalculatorStore = function ({ defaults, slots, parseDefinition, sheetBytes }) {
  const key = 'fx991cw:' + (window.cwClient?.storageRoot || new URL('./', location.href).pathname);
  const format = 'fx-991cw';
  const schema = 1;
  const limit = 2 * 1024 * 1024;
  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const finite = Number.isFinite;
  const sameKeys = (value, sample) =>
    isObject(value) &&
    Object.keys(value).length === Object.keys(sample).length &&
    Object.keys(sample).every((name) => Object.hasOwn(value, name));
  function requireValid(ok) {
    if (!ok) throw new Error('备份数据无效');
  }
  function checkExpression(row, depth = 0) {
    requireValid(Array.isArray(row) && row.length <= 1024 && depth <= 64);
    for (const item of row) {
      if (typeof item === 'string') {
        requireValid(item.length <= 512 && !/[<>\u0000-\u0008]/.test(item));
      } else {
        requireValid(
          isObject(item) &&
            typeof item.type === 'string' &&
            Object.hasOwn(slots, item.type) &&
            Array.isArray(item.slots) &&
            item.slots.length === slots[item.type],
        );
        for (const slot of item.slots) checkExpression(slot, depth + 1);
      }
    }
  }
  function numericArray(value) {
    const row = (list) => Array.isArray(list) && list.length >= 1 && list.length <= 4 && list.every(finite);
    return (
      row(value) ||
      (Array.isArray(value) &&
        value.length >= 1 &&
        value.length <= 4 &&
        value.every((list) => row(list) && list.length === value[0].length))
    );
  }
  function result(value) {
    if (typeof value === 'string') {
      return (
        value.length <= 150 &&
        /^-?\d+(?:\.\d+)?(?:e[+-]?\d{1,2})?$/.test(value) &&
        Math.abs(Number(value)) <= 1e100
      );
    }
    return (
      numericArray(value) || (sameKeys(value, { re: 0, im: 0 }) && finite(value.re) && finite(value.im))
    );
  }
  // Legacy real variables are numbers. Exact decimals and complex variables
  // use the same wire forms as scalar results, never arrays or expressions.
  function variable(value) {
    if (finite(value)) return true;
    if (Array.isArray(value) || !result(value)) return false;
    if (typeof value === 'string') return Math.abs(Number(value)) < 1e100;
    return Math.hypot(value.re, value.im) < 1e100;
  }
  function validate(data) {
    // Schema 1. The original range-only backups have no tableInputs field.
    requireValid(isObject(data));
    const { tableInputs, directVariables, cnOptions, ...core } = data;
    if (cnOptions !== undefined) {
      const valid = ['international','english','numbers','formatMenu','manualSimp','expPower','handheldMemory'];
      requireValid(isObject(cnOptions) && Object.entries(cnOptions).every(([k,v]) =>
        valid.includes(k) && typeof v === 'boolean'));
    }
    if (directVariables !== undefined) requireValid(typeof directVariables === 'boolean');
    requireValid(sameKeys(core, defaults));
    const { cfg, mem, defs, arrays, sheet, stats, statMode, range, tableType, base, ans, history } = data;
    requireValid(
      sameKeys(cfg, defaults.cfg) && sameKeys(mem, defaults.mem) && Object.values(mem).every(variable),
    );
    for (const name of Object.keys(cfg)) requireValid(typeof cfg[name] === typeof defaults.cfg[name]);
    requireValid(
      ['MathI/MathO', 'MathI/DecimalO', 'LineI/LineO', 'LineI/DecimalO'].includes(cfg.io) &&
        ['Degree', 'Radian', 'Gradian'].includes(cfg.angle) &&
        ['English', '简体中文'].includes(cfg.lang) &&
        /^(Fix [0-9]|Sci ([1-9]|10)|Norm [12])$/.test(cfg.number) &&
        [10, 60].includes(cfg.minutes) &&
        [3, 11].includes(cfg.qr) &&
        Number.isInteger(cfg.contrast) &&
        cfg.contrast >= 1 &&
        cfg.contrast <= 9,
    );
    requireValid(isObject(defs) && isObject(arrays) && isObject(sheet));
    for (const [name, seq] of Object.entries(defs)) {
      requireValid(name === 'f' || name === 'g');
      checkExpression(seq);
      parseDefinition(name, seq);
    }
    for (const [name, value] of Object.entries(arrays)) {
      requireValid(/^(Mat|Vct)([A-D]|Ans)$/.test(name) && numericArray(value));
      if (!name.endsWith('Ans')) {
        requireValid(
          name.startsWith('Mat')
            ? Array.isArray(value[0])
            : !Array.isArray(value[0]) && [2, 3].includes(value.length),
        );
      }
    }
    for (const [cell, val] of Object.entries(sheet)) {
      requireValid(
        /^[A-E]([1-9]|[1-3]\d|4[0-5])$/.test(cell) &&
          typeof val === 'string' &&
          val.length <= 2048 &&
          !/[<>\x00]/.test(val) &&
          (val.startsWith('=') || finite(Number(val))),
      );
    }
    requireValid(
      sheetBytes(sheet) <= 2380 &&
        [1, 2].includes(statMode) &&
        Array.isArray(stats) &&
        stats.length <= 160 &&
        stats.every(
          (row) =>
            Array.isArray(row) &&
            row.length === statMode + Number(cfg.freq) &&
            row.every((value) => value === '' || finite(value)),
        ),
    );
    requireValid(
      [1, 2, 3].includes(tableType) && Array.isArray(range) && range.length === 3 && range.every(finite),
    );
    const capacity = tableType === 2 ? 30 : 45;
    const steps = (range[1] - range[0]) / range[2];
    requireValid(steps >= 0 && Math.floor(steps + 1e-10) < capacity);
    if (tableInputs !== undefined) {
      requireValid(
        Array.isArray(tableInputs) && tableInputs.length === capacity &&
          tableInputs.every((value) => value === '' || (finite(value) && Math.abs(value) < 1e100)),
      );
    }
    const bases = [2, 8, 10, 16];
    requireValid(bases.includes(base) && result(ans) && Array.isArray(history) && history.length <= 50);
    for (const record of history) {
      requireValid(
        isObject(record) &&
          [0, 1, 7, 8, 9, 10].includes(record.app) &&
          (record.app !== 1 || (Number.isInteger(record.regression) && record.regression >= -1 && record.regression <= 6)) &&
          bases.includes(record.base) &&
          result(record.result) &&
          ['Standard', 'Decimal', 'Sexagesimal'].includes(record.mode) &&
          Number.isSafeInteger(record.at),
      );
      if (record.app === 8)
        requireValid(
          typeof record.result === 'string' && +record.result >= -(2 ** 31) && +record.result < 2 ** 31,
        );
      if (record.verified !== undefined) requireValid(typeof record.verified === 'boolean' &&
        [0,7].includes(record.app) && record.result === (record.verified ? '1' : '0'));
      if (record.cnNumber !== undefined) {
        const extra = record.cnNumber;
        const integer = value => typeof value === 'string' && /^-?\d{1,100}$/.test(value);
        requireValid(isObject(extra) && (
          (extra.kind === 'fraction' && (extra.explicit === undefined || typeof extra.explicit === 'boolean') &&
           integer(extra.top) && integer(extra.bottom) && +extra.bottom !== 0) ||
          (extra.kind === 'remainder' && typeof extra.rem === 'string' && result(extra.rem) && +extra.rem > 0)));
      }
      if (record.pair !== undefined) {
        requireValid(
          Array.isArray(record.pair) &&
            record.pair.length === 2 &&
            record.pair.every(finite) &&
            ['["x","y"]', '["r","θ"]'].includes(JSON.stringify(record.pairLabels)),
        );
      }
      checkExpression(record.seq);
    }
    return data;
  }

  function encode(data) {
    return JSON.stringify({ format, schema, data });
  }
  function parse(text) {
    requireValid(typeof text === 'string' && text.length <= limit);
    const file = JSON.parse(text, (key, value) => {
      requireValid(!['__proto__', 'constructor', 'prototype'].includes(key));
      return value;
    });
    requireValid(isObject(file));
    // Also accept the exact three-property format used by the standalone HTML.
    if (sameKeys(file, { cfg: 0, mem: 0, defs: 0 })) {
      return validate({ ...structuredClone(defaults), ...file });
    }
    requireValid(file.format === format && file.schema === schema);
    return validate(file.data);
  }

  let previous = null;
  let warning = '';
  let protect = false;
  const unavailable = '无法写入本机存储。计算仍可使用，请在关闭前导出备份。';
  const conflict = '另一个窗口已修改数据。为避免覆盖，当前窗口暂停保存。请先导出备份，再重新加载。';
  function warn(message) {
    if (warning === message) return;
    warning = message;
    window.dispatchEvent(new Event('cw-storage'));
  }
  function load() {
    let text;
    try {
      previous = localStorage.getItem(key);
      text = previous ?? localStorage.getItem('cw-data-v1');
    } catch {
      warn(unavailable);
    }
    if (text !== null && text !== undefined) {
      try {
        return parse(text);
      } catch {
        protect = true;
        warn('本机数据损坏或来自较新版本。已暂停保存并保留原数据，可导入有效备份恢复。');
      }
    }
    return structuredClone(defaults);
  }
  function save(data, restoring = false) {
    if (protect && !restoring) return false;
    try {
      const next = encode(data);
      if (previous === next && !restoring) return !warning;
      if (localStorage.getItem(key) !== previous) {
        warn(conflict);
        return false;
      }
      // A single atomic write. A failed import never replaces the previous snapshot.
      localStorage.setItem(key, next);
      previous = next;
      protect = false;
      warn('');
      return true;
    } catch {
      warn(unavailable);
      return false;
    }
  }
  window.addEventListener('storage', (event) => {
    if ((event.key === key || event.key === null) && event.newValue !== previous) warn(conflict);
  });
  return {
    limit,
    load,
    save,
    parse,
    encode,
    get warning() {
      return warning;
    },
  };
};
