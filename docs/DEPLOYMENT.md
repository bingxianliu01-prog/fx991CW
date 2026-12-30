# GitHub Pages、备用站点与统一发布

[首页](../README.md) · [数据迁移](MIGRATION.md) · [开发说明](DEVELOPMENT.md) · [测试报告](TESTING.md) · [授权清单](RIGHTS.md)

## 首次配置

1. 发布者确认源码和素材分发权利及公开范围后，使用单独的公开仓库。仅提交审查过的仓库文件，保留 `.github/`、`.nojekyll` 和 `.gitattributes`。首次先推送默认分支，不附带标签。
2. 在仓库 **Settings → Pages → Build and deployment** 将 **Source** 设为 **GitHub Actions**。保持 GitHub 的默认域名，检查 **Enforce HTTPS**。确认 Pages 的部署环境允许发布项目的版本标签，建议限制可创建版本标签的人员。参见 [Pages 设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)和 [HTTPS 说明](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)。
3. 默认分支如需一次纯检查，在 **Actions → Check and release the calculator → Run workflow** 选择 `check`。本地等价的主要命令是 `npm run verify` 和 `npm run test:gate`，浏览器依赖见[开发说明](DEVELOPMENT.md)。
4. 仅在有发布授权的情况下，在默认分支上给已审核的提交打标签。首次标签的例子如下。推送标签会正式发布网站。

```sh
git tag -a v3.4.0 -m "Calculator PWA 3.4.0"
git push origin refs/tags/v3.4.0
```

## 自动化流程

[pages.yml](../.github/workflows/pages.yml) 限公开仓库运行。设置、发布和验证分步执行。

| 触发方式 | 行为 |
| --- | --- |
| 普通分支推送 | 不自动部署。仅文档的拉取请求也跳过构建 |
| 涉及代码的拉取请求 | 检查缓存、数学回归、共享资源和打包目录，不发布 |
| 手动 `check` | 增加 Chrome 内核与 WebKit 的离线、计算、备份和托管模拟测试，不发布 |
| 推送正式标签 | 要求标签等于 `v` 加根目录版本号，提交位于默认分支历史中。全部预发布测试通过后才上传 Pages 文件并部署 |
| 手动 `restore` | 在已经验收过的版本标签重新测试和部署，不创建重复 Release。默认分支不能直接执行恢复 |

部署目录只有 `dist/` 内的运行资源。工作流读取 Pages 返回的实际 HTTPS 地址，在全新配置中比对线上 Service Worker 与缓存摘要，检查安装条件、48 键、13 种模式、断网启动和数据恢复。线上验收成功后，正式标签流程才会创建同标签 GitHub Release，附上 PWA ZIP、`SHA256SUMS.txt` 和 `release.json`。发布说明取自 [CHANGELOG.md](../CHANGELOG.md) 对应小节。

**线上验证失败时网站可能已切换。** 此时不会创建新 Release。先查明是 Pages 传播延迟、资源错配还是功能回归。若仅为传播延迟，可重新运行失败的作业。若确有故障，按下方说明恢复，勿强制移动已有标签。

## 网站和数据

- GitHub Pages 项目网址通常形如 `https://<所有者>.github.io/<仓库名>/`，以实际部署输出为准。不要把仓库地址或 GitHub 文件预览地址作为安装网址。
- 启动地址、作用域和资源路径均相对当前目录。Manifest 沿用隐式 ID，Chrome 验证其实际 ID 等于带仓库路径的启动网址，避免将多个项目指向同一个站点根路径。[Manifest ID 的解析方式](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/id)
- 预缓存包含同一版本的 HTML 快照和其他运行文件。每项写入前核对 SHA-256。已有缓存缺项时可从原站检查更新修复。旧版不会因新包下载失败而被主动删除。校验用于发现内容错配，不能代替代码签名。
- 迁移前按[旧站教程](MIGRATION.md)保存数据。主站断网可使用已安装的缓存版本。备用站点与主站不自动共享存档。

## 常规更新

1. 在同一源码库更新功能。通过 `npm version patch --no-git-tag-version` 或目标版本号同步修改版本和锁文件，同时补齐变更记录。执行 `npm run release` 更新根目录 `sw.js` 并提交。不要在不同平台手动维护几份计算器。
2. 运行 `npm run verify` 和 `npm run test:gate`。可用 `npm run test:parity -- dist <上一版解压目录>` 核验升级。
3. 保存上一稳定版的完整发布物、校验清单和标签。发布新标签后确认线上测试和 Release 结果。在已安装的旧窗口打开 **··· → 检查更新**，保存未提交输入，按提示重载。核对数据再完全断网重启。

## 回滚

本地预演用 `node tests/rollback.cjs <旧版解压目录>`。先保存用户备份。对已经具备此工作流的稳定标签，从有权限的终端操作，示例中的标签需换为实际要恢复的版本。

```sh
gh workflow run pages.yml --ref v3.4.0 -f operation=restore
```

如果目标标签缺少此工作流，或首次部署失败还没有上版标签，暂时引导用户使用已有 Netlify 备用站点。待修复后发新补丁版本。不要向空白站点上传混合文件，也不要删除浏览器数据。回到旧版不保证所有新字段可读，应保留升级前后的两份 JSON。

## 原生发行与额度

- [原生发布规范](RELEASES.md)说明如何把各端安装包加入同一 Release。网站构建不生成原生安装器。
- 公开仓库使用标准 `ubuntu-latest`，不使用付费大规格运行器。Pages 只接收静态应用，临时产物保留 1 天。参阅 [Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)和 [Actions 计费](https://docs.github.com/en/billing/concepts/product-billing/github-actions)。没有购买域名、配置付款或写入长期令牌的步骤。
- Netlify 不接收自动部署和构建钩子。需同步备用站时，先确认发布窗口和额度，下载主站同标签的 PWA ZIP，核对摘要后解压。将直接包含 `index.html` 的目录手动部署到**原 Netlify 站点**。保留原域名、路径、上一版部署及回滚入口。仅在两端读到相同构建号并完成实测后，才能宣布版本一致。
