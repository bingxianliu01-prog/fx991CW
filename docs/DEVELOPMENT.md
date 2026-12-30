# 本地开发

[返回首页](../README.md) · [实测范围](TESTING.md) · [部署与更新](DEPLOYMENT.md)

客户端共享相同的 `package.json` 和计算核心，详见[客户端构建](../CLIENTS.md)。

## 检查与预览

在仓库根目录使用 Node.js 20 或更高版本，工作流使用 Node.js 22。构建和核心回归仅使用 Node.js 标准库。Python 3.9+ 可用于预览和打包。

```sh
npm run verify
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 [本地预览](http://127.0.0.1:8080/)，按 Ctrl+C 结束预览。Windows 如使用 Python 启动器，可将 `python3` 换成 `py -3`。

| 命令 | 用途 |
| --- | --- |
| `npm run check` | 比对版本、资源摘要和 `sw.js` 内的离线首页快照，不改文件 |
| `npm run test:unit` | 运行精度、按键、存储、求和、舍入和数据模式回归 |
| `npm run release` | 重新生成 `sw.js`，收集网站所需文件到 `dist/` |
| `npm run verify` | 先检查已提交的 Service Worker 和数学回归，再构建网页及原生共享资源并校验部署包 |
| `python3 tools/package.py` | 检查发布目录后生成部署包、源码包和校验清单。加 `--app-only` 仅输出部署包 |

## 修改运行文件

1. 直接编辑根目录文件。新增 JS、CSS 或其他运行资源时，在 `tools/release.cjs` 的 `files` 列表登记。字体和图标目录自动扫描。适配子目录时，保留相对 URL、Manifest 的 `./` 启动路径和作用域。
2. 修改应用资源或版本后，先执行 `npm run release`，再执行 `npm run verify`。如需版本升级，可用 `npm version patch --no-git-tag-version` 同步更新版本与锁文件，再重新生成。将根目录的 `sw.js` 和源码一同提交。
3. `dist/` 与 `packages/` 为本地产物。打包器会拒绝混入 `dist/` 的清单外文件和链接。若上次构建留下旧资源，先移走旧的 `dist/`，再重新生成。
4. 重新生成图标用 `npm run icons`，需安装 Playwright 与 Chromium 或 Chrome。本地生成 LCD 字体用 `node tools/lcd-font.cjs`。字库已随仓库提供，只有添加新汉字时才需准备 [Fusion Pixel Font 2026.11.10](https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10) 的 12px 等宽 BDF 压缩包，执行 `python3 tools/subset-han.py <压缩包路径>` 再重建字库。保留 [OFL 声明](../LICENSES.txt)。

## 浏览器测试

在本地安装锁文件指定的开发依赖。默认使用系统 Chrome 和 Playwright WebKit。只有 Playwright Chromium 时，可在运行常规测试前设置环境变量 `CHROME_CHANNEL=chromium`。

```sh
npm ci
npx playwright install chromium webkit
npm run verify
npm run test:gate
```

`npm run test:gate` 在临时浏览器中测试断网、跨来源恢复和托管平台注入，会用本机随机端口模拟两个站点。`npm run test:live -- https://用户名.github.io/仓库名/ dist` 用实际网站替换本机站点，要求线上与本地版本完全相同。更多回归命令见 [package.json](../package.json)。`npm run test:parity -- dist <旧版解压目录>` 可检查旧版升级和存档迁移。`npm run test:install -- dist` 需要支持相关安装命令的桌面 Chrome，会在临时配置中安装、启动和卸载测试应用。

## 源码位置

| 文件 | 职责 |
| --- | --- |
| `index.html`、`calculator.css`、`calculator.js` | 面板、屏幕、键盘和计算逻辑 |
| `app.css`、`app.js` | 自适应布局、安装、备份与更新界面 |
| `data.js` | 本机数据、导入校验、旧版迁移和多窗口写入保护 |
| `manifest.webmanifest`、`sw.js` | 安装元数据、离线资源与缓存更新 |
| `icons/`、`fonts/` | 图标和本地字体 |
| `tests/`、`tools/` | 回归测试、打包、字体与图标生成 |
| `.github/workflows/pages.yml` | 标签测试、Pages、正式网址验收及统一 Release |
