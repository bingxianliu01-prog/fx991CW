(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  // HOME is a canvas. Warm the menu font before the first key press so
  // long titles use final glyph widths during the first layout pass.
  document.fonts?.load('600 32px CWMenuHan', '计算').catch(() => {});
  const dialog = $('manager');
  const menu = $('app-menu');
  const data = window.calculatorData;
  const client = window.cwClient;
  const service = client ? null : navigator.serviceWorker;
  const supported = Boolean(service && isSecureContext && /^https?:$/.test(location.protocol));
  let offlineReady = false;
  let registration;
  let pending;
  let reloadNeeded = false;
  let applying = false;
  let installPrompt;
  let installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  async function keepInstalledData() {
    // Browsers may decline persistent storage. Saving and manual backups still work.
    try {
      if (navigator.storage?.persist && !(await navigator.storage.persisted()))
        await navigator.storage.persist();
    } catch {
      /* Best effort only. */
    }
  }
  if (installed && !client) keepInstalledData();
  let toastTimer;
  let lastCheck = Date.now();
  let checking = false;
  let state = '正在缓存离线资源…';

  function message(id, text) {
    $(id).textContent = text;
    $(id).hidden = !text;
  }
  function toast(text) {
    clearTimeout(toastTimer);
    message('notice', text);
    toastTimer = setTimeout(() => message('notice', ''), 4500);
  }
  // Only an explicit lookup creates this local display number. It is neither
  // hardware information nor part of a backup or a network request.
  let localNumber;
  function simulatorNumber() {
    if (localNumber) return localNumber;
    const key = 'fx991cw-device:' + (client?.storageRoot || new URL('./', location.href).pathname);
    try {
      const saved = localStorage.getItem(key);
      if (/^[0-9]{24}$/.test(saved)) return localNumber = { value: saved, temporary: false };
    } catch { /* A private or storage-blocked session may still display an ID. */ }
    const bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);
    const value = Array.from(bytes, (n) => n % 10).join('');
    let temporary = true;
    try {
      localStorage.setItem(key, value);
      temporary = localStorage.getItem(key) !== value;
    } catch { /* Reuse the number for this session only. */ }
    return localNumber = { value, temporary };
  }
  const guard = $('reset-guard');
  let commitReset;
  const prompts = {
    power: ['清除变量和 Ans 并关机？', 'A 到 F、x、y、z 和 Ans 会归零。计算记录、表格和统计样本会保留。'],
    functions: ['清除函数并切换输入方式？', '切换数学输入和线性输入会删除已定义的 f(x) 和 g(x)。'],
    stats: ['清除样本并切换频数？', '现有统计样本和频数会被删除。'],
  };
  window.calculatorDevice = {
    simulatorNumber,
    get handheldMemory() { return data.handheldMemory; },
    confirmReset(kind, proceed) {
      if (guard.open || !Object.hasOwn(prompts, kind)) return;
      const [title, body] = prompts[kind];
      $('reset-title').textContent = title;
      $('reset-info').textContent = body;
      message('save-feedback', '');
      commitReset = proceed;
      guard.showModal();
      $('keep-values').focus();
    },
  };
  guard.oncancel = () => { commitReset = null; };
  $('keep-values').onclick = () => {
    commitReset = null;
    guard.close();
  };
  $('clear-values').onclick = () => {
    const apply = commitReset;
    commitReset = null;
    guard.close();
    if (!apply?.()) toast('本次未清除，请检查本机存储或重新操作。');
  };
  for (const id of ['policy-save','policy-device']) {
    $(id).onclick = () => {
      const enabled = id === 'policy-device';
      if (!data.setHandheldMemory(enabled)) {
        toast('未能保存存储方式，请检查本机存储。');
      }
      render();
    };
  }
  function render() {
    const updateReady = Boolean(registration?.waiting || reloadNeeded);
    menu.classList.toggle('attention', updateReady || !!data.warning);
    $('connection').textContent = offlineReady
      ? navigator.onLine
        ? '可离线使用'
        : '当前离线 · 可正常计算'
      : state;
    $('installation').hidden = installed || !!client;
    if (client) {
      $('connection').textContent = '内置离线版 · 可直接计算';
      $('version').textContent = '客户端 v' + client.version;
      $('check').hidden = true;
    }
    $('layout-cn').setAttribute('aria-pressed', String(!data.international));
    $('layout-intl').setAttribute('aria-pressed', String(data.international));
    $('key-hint').textContent = data.international
      ? '国际版键位。按 FORMAT 打开格式菜单。'
      : data.formatMenu ? '主屏幕按数字选择应用。按转换打开菜单，SHIFT + 转换切换小数。'
        : '主屏幕按数字选择应用。按转换切换小数，SHIFT + 转换打开菜单。';
    $('math-box').hidden = data.international;
    $('device-options').hidden = data.international;
    $('policy-label').textContent = data.handheldMemory ? '模拟原机清除' : '保留数据';
    $('policy-save').setAttribute('aria-pressed', String(!data.handheldMemory));
    $('policy-device').setAttribute('aria-pressed', String(data.handheldMemory));
    $('install').hidden = !installPrompt;
    $('update').hidden = !updateReady;
    $('apply-update').disabled = applying;
    $('check').disabled = checking;
    $('check').textContent = checking ? '检查中…' : '检查更新';
    message('save-warning', data.warning);
    $('data-summary').textContent = data.warning
      ? '可将本次使用的数据导出到文件。'
      : '自动保存设置、变量、函数、表格、统计、矩阵、向量、Ans 和最近 50 条计算记录。';
  }
  function records() {
    const rows = data.records();
    $('count').textContent = '(' + rows.length + ')';
    $('empty').textContent = rows.length ? '轻点记录，在计算器中查看。' : '还没有计算记录。';
    $('history').replaceChildren();
    rows.forEach((item, index) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      const label = document.createElement('small');
      label.textContent = item.app + ' · ' + new Date(item.at).toLocaleString('zh-CN');
      button.append(label, item.expression + ' = ' + item.answer);
      button.onclick = () => {
        dialog.close();
        data.recall(index);
      };
      li.append(button);
      $('history').prepend(li);
    });
  }
  menu.onclick = () => {
    records();
    render();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (registration?.active) inspect();
  };
  $('close').onclick = () => dialog.close();
  for (const id of ['layout-cn', 'layout-intl']) {
    $(id).onclick = () => {
      data.changeLayout(id === 'layout-intl');
      dialog.close();
    };
  }
  $('math-box').onclick = () => {
    dialog.close();
    data.mathBox();
  };
  dialog.addEventListener('close', () => {
    cancelImport();
    message('backup-status', '');
    menu.blur();
  });
  window.addEventListener('cw-storage', () => {
    render();
    if (data.warning && !dialog.open) toast(data.warning);
  });
  if (data.warning) toast(data.warning);

  $('export').onclick = () => exportBackup('backup-status');
  $('save-first').onclick = () => exportBackup('save-feedback');
  async function exportBackup(target) {
    try {
      const backup = data.backup();
      const name = (data.international ? 'fx-991CW-' : 'fx-999CN-CW-II-') + new Date().toISOString().slice(0, 19).replaceAll(':', '-') + '.json';
      if (client) {
        const saved = await client.save(name, backup);
        message(target, saved === null ? '已取消导出。' : '已保存 JSON 备份。');
        return;
      }
      const file = new Blob([backup], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = name;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      message(target, '已生成 JSON 备份。请在下载列表或“文件”中确认保存。');
    } catch {
      message(target, client ? '无法保存备份，请检查文件位置与可用空间。' : '无法生成文件，请检查浏览器的下载权限。');
    }
  }
  const input = $('backup-file');
  let importSerial = 0;
  function cancelImport() {
    importSerial++;
    pending = null;
    input.value = '';
    $('confirm').hidden = true;
  }
  $('import').onclick = () => {
    cancelImport();
    message('backup-status', '');
    if (client) readBackup();
    else input.click();
  };
  input.onchange = () => {
    if (input.files[0]) readBackup(input.files[0]);
  };
  async function readBackup(file) {
    const request = ++importSerial;
    try {
      if (file && file.size > data.maxBytes) throw new Error();
      const text = file ? await file.text() : await client.open();
      if (request !== importSerial || !dialog.open || text === null) return;
      if (new Blob([text]).size > data.maxBytes) throw new Error();
      const candidate = data.parse(text);
      pending = candidate;
      $('preview').textContent =
        '备份含 ' +
        candidate.history.length +
        ' 条计算记录、' +
        Object.keys(candidate.sheet).length +
        ' 个单元格。恢复将替换本机数据并重新加载，建议先导出当前备份。' +
        (candidate.cnOptions?.handheldMemory ? '此备份启用了国行模拟清除，清除前会弹窗确认。' : '');
      $('confirm').hidden = false;
      $('cancel-import').focus();
    } catch {
      if (request !== importSerial || !dialog.open) return;
      cancelImport();
      message(
        'backup-status',
        '无法导入。请选择本计算器的有效 JSON 备份（不超过 2 MB）。本机数据未变动。',
      );
    }
  }
  $('cancel-import').onclick = cancelImport;
  $('restore').onclick = () => {
    if (!pending) return;
    if (data.restore(pending)) location.reload();
    else message('backup-status', '恢复失败，本机数据未变动。请检查存储空间或其他窗口。');
  };

  // Packaged clients contain the complete local shell and update as a unit.
  if (client) {
    render();
    message('update-status', '升级请先导出备份，再使用同一来源的新版安装包。');
    return;
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    render();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installed = true;
    keepInstalledData();
    render();
    message('update-status', '已安装，可从新图标启动。');
  });
  $('install').onclick = async () => {
    const prompt = installPrompt;
    if (!prompt) return;
    installPrompt = null;
    $('install').hidden = true;
    try {
      await prompt.prompt();
      if ((await prompt.userChoice).outcome !== 'accepted') $('guide').open = true;
    } catch {
      $('guide').open = true;
    }
  };

  // Ask the worker about its own scoped cache, including partial eviction.
  async function inspect(repair = false) {
    const worker = registration?.active;
    if (!worker) return;
    const status = await new Promise((resolve) => {
      const channel = new MessageChannel();
      const finish = (result) => {
        clearTimeout(timer);
        channel.port1.close();
        resolve(result);
      };
      const timer = setTimeout(() => finish(null), 10000);
      channel.port1.onmessage = (event) => finish(event.data);
      try {
        worker.postMessage({ type: 'STATUS', repair }, [channel.port2]);
      } catch {
        finish(null);
      }
    });
    if (worker !== registration.active) return;
    offlineReady = Boolean(status?.ready);
    state = '离线资源未就绪，请联网后检查更新';
    if (status) $('version').textContent = '版本 ' + status.version + ' · ' + status.build.slice(0, 7);
    render();
  }
  function watch(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && service.controller) {
        message('update-status', '');
        if (!dialog.open) toast('新版本已就绪，请点按「···」更新。');
      } else if (worker.state === 'activated') {
        message('update-status', '');
        inspect(navigator.onLine);
      } else if (worker.state === 'redundant' && !registration.waiting) {
        if (!registration.active) state = '缓存失败，请联网后重试';
        message(
          'update-status',
          registration.active ? '新版资源不完整，已保留当前版本。' : '请联网后重试。',
        );
      }
      render();
    });
  }
  async function start() {
    if (!supported) {
      state = '请用支持离线功能的浏览器访问 HTTPS 网址';
      render();
      return;
    }
    try {
      const scope = new URL('./', location.href).href;
      const current = await service.getRegistration(scope);
      registration =
        current?.scope === scope && current.active?.scriptURL === new URL('sw.js', scope).href
          ? current
          : await service.register('./sw.js', { scope: './', updateViaCache: 'none' });
      registration.addEventListener('updatefound', () => watch(registration.installing));
      if (registration.installing) watch(registration.installing);
      if (registration.active) await inspect(navigator.onLine);
      if (registration.waiting && !dialog.open) toast('新版本已就绪，请点按「···」更新。');
      render();
    } catch {
      state = '离线服务未就绪，请检查网络和网站权限';
      render();
    }
  }
  async function check(manual = false) {
    if (checking) return;
    if (!supported || !navigator.onLine) {
      message(
        'update-status',
        !supported ? '更新需通过 HTTPS 或 localhost 访问。' : '当前离线，联网后可检查更新。',
      );
      return;
    }
    if (!manual && Date.now() - lastCheck < 60000) return;
    checking = true;
    lastCheck = Date.now();
    message('update-status', '');
    render();
    try {
      if (!registration || !(registration.active || registration.installing)) await start();
      if (!registration) throw new Error();
      if (!registration.installing) await registration.update();
      await inspect(true);
      if (manual && !registration.waiting && !reloadNeeded) {
        message(
          'update-status',
          registration.installing
            ? '正在验证离线资源…'
            : offlineReady
              ? '已是最新版本。'
              : '离线资源未就绪，请稍后重试。',
        );
      }
    } catch {
      message('update-status', '暂时无法检查更新，请稍后联网重试。');
    } finally {
      checking = false;
      render();
    }
  }
  $('check').onclick = () => check(true);
  $('apply-update').onclick = () => {
    if (reloadNeeded && !registration?.waiting) return location.reload();
    if (!registration?.waiting || applying) return;
    applying = true;
    render();
    registration.waiting.postMessage({ type: 'ACTIVATE' });
    setTimeout(() => {
      applying = false;
      render();
      message('update-status', '请关闭所有计算器窗口后重新打开以完成更新。');
    }, 10000);
  };
  if (supported) {
    let controlled = Boolean(service.controller);
    service.addEventListener('controllerchange', () => {
      if (applying) return location.reload();
      // Other open tabs may contain unfinished input. Let their users choose when to reload.
      if (controlled) {
        reloadNeeded = true;
        if (!dialog.open) toast('已安装新版本，请点按「···」重新加载。');
      }
      controlled = true;
      inspect();
      render();
    });
    window.addEventListener('online', () => {
      lastCheck = 0;
      render();
      check();
    });
    window.addEventListener('offline', () => {
      message('update-status', '当前离线，联网后可检查更新。');
      render();
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && navigator.onLine) check();
    });
    setInterval(
      () => {
        if (!document.hidden && navigator.onLine) check();
      },
      60 * 60 * 1000,
    );
  }
  render();
  // Navigating into the scope already triggers the browser's own update algorithm.
  // Avoid a second sw.js request at startup when the host is unreachable.
  start();
})();
