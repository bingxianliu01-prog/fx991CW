# 3.4.0 客户端安装与构建

PWA 为主版本。以下为客户端本地测试构建的说明，平台文件不随源码仓库或网站部署目录分发。正式下载以同版本 GitHub Release 的实际附件为准。参阅[测试范围](docs/TESTING.md)、[真机清单](DEVICE-CHECKLIST.md)与[发布办法](docs/DEPLOYMENT.md)。

## 选择发行版

| 平台 | 文件名末段 | 运行条件与限制 |
|---|---|---|
| Android | `Android-v3.4.0-test.apk` | Android 9 以上，系统需有可用的现代 WebView 和文件选择器。使用独立测试签名。无需 Google 服务，无网络和共享存储权限。 |
| macOS | `macOS-universal-v3.4.0.dmg` | macOS 13 以上，内含 arm64 和 x86_64。仅 ad hoc 本地签名，未公证。 |
| Windows | `Windows-x64-v3.4.0-Setup.exe` | 目标 Windows 10/11 x64。内含 Chromium，约 101.5 MiB。未签名，待 Windows 系统实装。 |
| iOS / iPadOS | `iOS-simulator-v3.4.0.zip` | Apple Silicon 上 Xcode 模拟器专用。 |
| iOS 设备工程 | `iOS-device-unsigned-v3.4.0.zip` | iOS 16+ ARM64 未签名 .app，仅供开发检查，不能装到 iPhone。 |
| 浏览器与主屏幕 | `PWA-v3.4.0.zip` | HTTPS 静态部署。首次联网缓存完成后才能从浏览器离线重启。详见 [PWA 指南](docs/INSTALL.md)。 |
| 项目源码 | `source-v3.4.0.zip` | 含统一源码、图标、工程、构建与验收脚本和说明。不含私钥、第三方 SDK、安装器或用户存档。 |

全平台本地构建可在 Mac 进入构建目录，使用 `shasum -a 256 -c SHA256SUMS-v3.4.0.txt` 校验本机打包的七件文件。GitHub Release 使用单独的校验清单，只列实际发布的文件。只下载单个文件时使用 `shasum -a 256 文件名`。在 Windows PowerShell 运行 `Get-FileHash -Algorithm SHA256 .\文件名` 并比对对应行。摘要只能检查文件一致性，不能证明发行者身份。若系统策略拒绝安装，请保留安全设置。

## 安装和迁移

1. 从正在使用的 PWA 或旧客户端打开太阳能板上的 **··· → 导出备份**，保留一份独立的 JSON。跨端迁移不会自动同步。每个平台及每个 PWA 网址都有独立的数据空间。
2. **华为 Mate 40 Pro** 使用支持 Android APK 的 HarmonyOS 4.2 环境。将 APK 复制到手机，在“文件管理”中点开并根据系统提示安装。客户端不要求华为或 Google 账户。若企业策略、签名策略或设备不支持 APK，保留原有 PWA。HarmonyOS NEXT 纯鸿蒙 HAP 不在本次交付内。请在首次打开前启用飞行模式并关闭 Wi‑Fi，检查主界面、计算和记录。系统返回键优先退出对话框和当前计算页面，在主屏幕按返回可退至后台。参见 [Android 工程说明](clients/android/README.md)。
3. **macOS** 打开 DMG，复制 CW Calculator 到“应用程序”，弹出磁盘并启动。支持调整窗口大小和键盘操作。若系统拒绝下载的本地签名构建，可以在受信任的本机从源码构建。退出后覆盖同位置应用可升级，移除时将应用移至废纸篓。
4. **Windows** 双击 Setup.exe 按安装向导安装，默认路径为当前用户的 `%LOCALAPPDATA%\Programs\CWOfflineCalculator`。从桌面或开始菜单启动 FX CW Calculator。完整退出后再覆盖安装。卸载在“设置 → 应用”中进行。卸载器保留应用的独立数据目录。详见 [Windows 工程说明](clients/windows/README.md)。
5. **iOS** 目前面向普通设备可继续使用 Safari 安装 PWA。开发验证时将模拟器 ZIP 解压，把 Calculator.app 拖入运行中的 iPhone 或 iPad 模拟器。真机需在 Xcode 中选择有权使用的团队、Bundle ID 和合适的描述文件，按分发方式签名。TestFlight 和 App Store 涉及开发者计划和相应分发流程。没有申请任何证书或导出伪装成可安装 IPA 的文件。见 [Apple 工程](clients/apple/README.md)和 [Apple 分发文档](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases)。
6. 在目标端打开 **··· → 导入备份**，选取本项目的 UTF-8 JSON（最大 2 MiB），看清记录数和表格摘要，再确认恢复。恢复会替换当前数据。验证 Ans、历史、变量、矩阵和表格。备份未经加密，请妥善保存。导入失败或取消时，当前数据保留。

客户端首次启动从安装包读取全部资源，不需要 HTTP 服务。外部手册的二维码在本地生成，访问二维码指向的线上内容仍需联网。**··· → 机型与按键** 可切换机型，按 **1** 进入国行计算，国际版使用方向键与 OK。键盘可直接输入数字、运算符与回车，支持粘贴算式。更新客户端需换用同一来源的新安装包，PWA 继续使用原有的 Service Worker 与“检查更新”。

## 架构与方案选择

- 根目录的 `calculator.js`、`calculator.css`、`data.js`、`app.js` 及本地字体图标是统一来源。版本仅从 `package.json` 读取。计算器引擎、机型、按键、设置及历史的业务逻辑只保留一份。
- `tools/release.cjs` 先生成 PWA 的 `dist/`。随后 `tools/client-web.cjs` 校验版本和资源，移除网页安装清单引用，注入本地内容策略和共享的 `clients/shared/client.js`，生成 22 项客户端资源。打包目录不含 Service Worker，不检查在线更新。应用宿主只处理本地资源、系统窗口、原生文件选择和返回键。
- 文件桥只提供 open 和 save，使用请求 ID 区分回调。保存和读取都经过同一 JSON 协议，确认恢复前统一校验。主业务层保留 PWA 的路径隔离。客户端使用稳定本地来源和固定存储键，避免因升级后安装路径变化而丢失存档。
- 评估过 [Capacitor Android](https://capacitorjs.com/docs/android) 与 [Capacitor iOS](https://capacitorjs.com/docs/ios)。项目已具备完整静态资源，端侧只需系统文件、界面和返回操作。Android 用 Java 与系统 [WebView 本地资源](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content)，Apple 两端共享 Swift 与 WKWebView，以减少插件、运行依赖和包体。APK 的 HTTPS 地址只在 WebView 内映射本地文件。
- [Tauri 的 Windows 离线方案](https://v2.tauri.app/distribute/windows-installer/) 可以附带 [WebView2 离线运行时](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution)。本次选用 Electron 与 NSIS，便于从这台 Mac 生成 x64 完整安装包并复用同版 Chromium 验证文件桥。代价是更大的包体和内存占用，后续需随客户端更新内嵌运行时。macOS 直接复用 Apple 端系统实现。

## 统一构建流程

准备 Node.js 20+ 与 Python 3.9+。测试需 `npm ci`、Chrome 和 Playwright WebKit。平台工具链见三个工程目录。以下从源码根目录运行，构建输出均在本地，不自动发布。

```sh
npm run clients -- web
python3 tools/package.py --app-only
npm run clients -- android
npm run clients -- android --test-sign
npm run clients -- macos --ad-hoc
npm run clients -- windows
npm run clients -- ios --ad-hoc
```

- `web` 生成 PWA 和统一客户端资源。Android 默认输出未签名检查包。只有显式指定 `--test-sign` 才生成或沿用本地测试密钥。稳定安装更新必须用最初的密钥。该密钥和随机密码仅保存在原项目的 `.signing/android/` 中，不能从源码 ZIP 恢复。请妥善保留该目录，不要随项目公开。
- Apple 目标的 `--ad-hoc` 只允许本地测试签名。iOS 设备构建禁用签名。Windows 目标生成未签名安装器，使用校验过摘要的工具与 Electron，首次构建可能下载这些开发依赖。
- 具备上述工具链的 Apple Silicon Mac 可用 `npm run clients -- all --test-sign --ad-hoc` 统一生成。只想从已生成的成品重新整理源码与 SHA-256 清单，使用 `npm run package:clients`。不要上传源码目录、测试数据或构建缓存。
- `npm run test:all` 运行 PWA、双份计算测试及共享客户端回归。加 `-- --install` 后会在隔离的 Chrome 配置中安装并卸载临时应用。原生测试需分别执行 [Android](clients/android/README.md)、[Apple](clients/apple/README.md) 与 [Windows](clients/windows/README.md) 的专项脚本。

## 回滚与更新

各版本应保留独立的部署包和校验清单。PWA 如需回滚，先另存当前 JSON，将稳定版部署包完整恢复到原站点同一路径，联网检查更新后核对旧版号。不要清空网站数据。客户端若需回退，先独立备份，确认旧版支持该数据格式。Android 可能禁止降级，勿直接卸载唯一存档。详见[站点更新与回滚](docs/DEPLOYMENT.md)。
