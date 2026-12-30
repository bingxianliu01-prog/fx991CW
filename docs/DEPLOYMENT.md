# 部署与更新

[返回首页](../README.md) · [安装与备份](INSTALL.md) · [开发与构建](DEVELOPMENT.md)

## 首次发布到 GitHub Pages

源码和网站可以分别发布。推送到 `main` 和拉取请求会运行检查。只有在默认分支手动勾选发布选项，工作流才上传网站文件并请求部署。

1. 确保仓库默认分支包含 `.github/workflows/pages.yml`、`index.html`、`sw.js` 和 `package.json`，并已允许 GitHub Actions 运行。进入 **Settings → Pages → Build and deployment**，将 **Source** 设为 **GitHub Actions**。详见 [GitHub 发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
2. 打开 **Actions → Verify and publish Pages → Run workflow**。选择默认分支，勾选 **Publish to GitHub Pages from the default branch**，点击 **Run workflow**。不勾选时只检查。详见 [GitHub 手动工作流说明](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)。
3. 等待 `verify` 和 `deploy` 成功，打开部署结果里的 HTTPS 链接。项目站点通常形如 `https://<用户名>.github.io/<仓库名>/`，以实际生成的地址为准。保留结尾的斜杠。
4. 点 **···** 确认版本及 **可离线使用**。按[安装步骤](INSTALL.md)添加到桌面，再走一次下方的断网验收。

工作流仅上传通过校验的 `dist/`。源码里的 `docs/` 是使用文档。手动工作流使用 GitHub 提供的令牌，无需把个人访问令牌写入代码。相关配置见 [GitHub Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 其他静态托管

在源码根目录执行以下命令，或使用已经打好的 PWA 部署包。

```sh
npm run verify
python3 tools/package.py --app-only
```

上传 `dist/` 的内容或解压后的 PWA 文件，保持 `index.html`、`sw.js`、`manifest.webmanifest`、`fonts/` 和 `icons/` 位于同一级。支持根路径和子目录。所有运行资源都使用相对 URL。

- 使用 HTTPS，服务器按原文件返回 JS、CSS、字体和清单，避免把缺失文件重写成首页。可对 `sw.js` 和 `index.html` 设置 `Cache-Control: no-cache`。
- Netlify 手动部署时选择原站点，拖入包含 `index.html` 的目录。服务端添加的 HTML 注释或徽标不会进入离线首页，其他运行资源仍会逐项校验。
- 同一站点升级时请选择原域名和目录。换域名、换仓库名、换浏览器或换设备前，先从原应用 **··· → 导出备份**。进入新网址的独立窗口后，选择 **导入备份** 并核对内容。各平台的独立窗口可能使用单独存储。

## 断网验收与更新

1. 联网完成安装后，从新图标打开一次。等待 **可离线使用**，计算 `8 × 9`，结果为 72。
2. 完全退出应用，关闭网络和 Wi-Fi，从图标再打开。在中文主屏按 **1 → SHIFT → EXE → + → 1 → EXE**，结果应为 73。检查菜单、字体和计算记录。
3. 更新前导出备份。发布后联网打开原应用，在 **··· → 检查更新** 中按提示重新加载。新版完整下载后才替换旧缓存，升级保留用户数据。
4. 若出现缓存失败，先联网重试，核对站点上的文件是否来自同一次构建。缓存失败时应优先恢复完整部署，清除站点数据会一并删除本机记录。

回退时重新发布已验证的旧版完整文件。旧版本可能看不懂较新设置或高精度值。保留升级前的备份，避免用旧版直接覆盖新存档。
