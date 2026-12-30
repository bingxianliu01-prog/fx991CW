# FX CW Calculator · Windows x64

目标系统为 Windows 10/11 x64。安装包名为 `fx-999CN-CW-II-Windows-x64-v3.4.0-Setup.exe`。安装器使用兼容 Windows 的 NSIS 引导程序，安装的 `FXCW.exe` 为 x64 原生 PE32+ 应用。此版本没有使用代码签名证书，Windows 可能显示未知发布者或由系统策略拦截。安装前请核对随包 SHA-256 清单，遇到策略拦截应停止安装，不要关闭系统保护。

## 安装、升级、卸载

1. 双击安装包，选择当前用户安装。程序默认放在 `%LOCALAPPDATA%\Programs\CWOfflineCalculator`，开始菜单和桌面均创建 **FX CW Calculator** 快捷方式。
2. 退出应用，再使用同一安装包路径体系更新。升级前建议先在 **··· → 导出备份** 保存 JSON。网页、Apple 和 Android 版产生的同格式文件可在 **··· → 导入备份** 预览后确认恢复。导入上限 2 MiB。
3. 标准数字键、方向键和 Enter 沿用计算器按键映射。用 Ctrl 加上 +、− 或 0 调整及复原页面缩放。调整窗口宽高可切换横竖布局，应用正常关闭时记住窗口大小。
4. 在系统的“已安装的应用”中卸载。卸载脚本仅删除安装清单中的文件、快捷方式和本用户卸载项。数据目录 `%APPDATA%\CWOfflineCalculator` 独立于安装目录，卸载时保留。如需清除个人数据，应先导出后自行确认删除该目录。

## 方案与边界

- 对比使用 WebView2 的 Tauri，选择 Electron 以便在当前 Mac 主机下直接交叉制作完整离线安装包。内置 Chromium，不需要目标机联网获取 WebView2，不依赖本地服务器。代价是包体和运行内存较大。升级 Electron 时需要更新 `tools.cjs` 中的版本和经过核对的归档校验值，重新打包发行。
- 应用从固定的 `app://fx991cw/index.html` 读取打包后的共享网页。主进程按本地文件清单响应请求，禁用外部页面、远程资源和第三方权限。渲染进程启用隔离及沙箱，未开放 Node API。文件桥只允许通过系统对话框选择 JSON。恢复前仍由共享代码校验内容和请求用户确认。
- 程序版本来自根目录 `package.json`。构建时先校验依赖 SHA-256，再提取 Windows Electron 和 NSIS，生成图标、应用版本、文件清单及卸载脚本。包含运行时及 Chromium 许可、应用资源和字体许可。不包含 Electron 的演示应用、安装测试脚本、签名密钥和其他平台运行时。
- 可查阅 [Electron 分发说明](https://www.electronjs.org/docs/latest/tutorial/application-distribution)、[应用协议](https://www.electronjs.org/docs/latest/api/protocol)、[进程隔离](https://www.electronjs.org/docs/latest/api/context-bridge)、[安全建议](https://www.electronjs.org/docs/latest/tutorial/security) 和 [NSIS 手册](https://nsis.sourceforge.io/Docs/Chapter4.html)。

## 从项目根目录构建

使用 Node.js 20+，确保命令行有 curl 和支持 tar.gz 的 tar。Mac ARM 主机上的旧版 NSIS 编译器需要已配置的 Rosetta。脚本本身不会安装或修改系统工具。首次运行需要联网下载公开的 [Electron v45.8.3](https://github.com/electron/electron/releases/tag/v45.8.3)、[NSIS](https://github.com/electron-userland/electron-builder-binaries/releases/tag/nsis-3.0.4.1)、7zip-bin、resedit 与 pe-library 至项目内 `.toolchains/windows/`，其后可复用已校验缓存。制作安装包可能需要数分钟，建议预留至少 2 GB 磁盘空间。

```sh
npm run release
node tools/client-web.cjs
node clients/windows/build.cjs
node clients/windows/test.cjs --bridge-only
node clients/windows/test.cjs
```

最后一条检查真实 EXE。Mac ARM 宿主会下载经校验的 7-Zip 26.06。Windows 可使用现有 7-Zip，或将 `CW_7Z` 指向支持读取 NSIS 的完整 `7z.exe`。测试会在 `test-results/windows/` 生成隔离的临时目录，从安装包提取程序，逐一核对应用文件及共享资源，检查应用 CPU 架构、版本和图标。

```sh
node clients/windows/test.cjs --electron
```

可选在命令后追加由其他平台测试程序导出的 JSON 样本路径。测试会用相同版本的原版 Electron 载入从安装器提取的应用代码，运行首装和独立进程重启两阶段。文件选择对话框由测试脚本模拟，IPC、文件读写、内容校验、确认恢复与持久化使用真实实现。测试脚本只读取传入的样本，在临时目录中生成副本。

## 测试范围

- Mac ARM 上的交叉验证覆盖两种机型、13 个模式、48 个键位、菜单点阵、窗口缩放、键盘输入和重启后的历史与高精度结果。窗口截图来自 2× DPR 的 Mac Electron，未使用 Windows 截图。
- **Windows 真机仍需验证。** 请离线安装后用快捷方式首启，确认 6 × 7 = 42。核对本地备份导出、取消和导入、关闭后重开及同路径覆盖安装，再验证卸载、重装后数据保留。另测 100%、150%、200% 系统缩放及多显示器，检查键盘、小窗口与系统文件对话框。Mac 上的验证不能替代这些操作。
