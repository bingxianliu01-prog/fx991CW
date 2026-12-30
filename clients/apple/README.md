# macOS 与 iOS 客户端

本目录只维护一套 Swift 壳。两端直接载入随包安装的 `client-web` 目录，默认国行面板，可从计算器太阳能板的 **··· → 机型与按键** 切换到国际版。首次启动不需本地服务器、网络、账户、Service Worker 或插件。

## 结构与适用范围

- `Sources/Calculator.swift` 在系统 WKWebView 中仅允许加载内置 `cwcalc://app/index.html`。稳定的源与数据键可避开 iOS 升级后容器路径变化。正常配置使用持久化的 WebKit 数据仓库。各平台独立存储，跨平台使用 JSON 备份。
- `Sources/Application.swift` 处理 macOS 窗口、菜单、键盘和 iOS Scene、安全区。两端共用原有计算、数据验证、界面及键位。相较 Tauri 与 Capacitor，这一项目仅需本地 WebView 和原生文件对话框，直接使用系统框架可省去 Rust、插件和外部运行时。后续功能应优先留在共享层。
- 仅主页面可调用文件桥。macOS 使用系统打开与保存面板，iOS 使用“文件”选择器。导入和导出限定 UTF-8 JSON、最大 2 MiB。导入前由原有数据层校验并要求确认，取消操作不会覆盖数据。
- 部署目标为 macOS 13+ 和 iOS / iPadOS 16+。此次未逐个测试所有系统版本。包名固定为 `org.offlinecalculator.fx991cw`，版本来自根目录 `package.json`。

## 安装和更新

1. macOS 打开 `macOS-universal` DMG，将 **CW Calculator** 拖入“应用程序”，弹出磁盘。窗口可缩放，支持数字、运算符、回车以及粘贴算式。退出可按 ⌘Q。本机测试包只使用无证书本地签名。macOS 对下载软件的安全检查可能拦截该构建。请保留系统安全设置，可自行在本机用源码构建或等待正式签名发行。
2. iOS 模拟器 ZIP 仅供 Apple Silicon 上的 Xcode 模拟器使用。解压后将 **Calculator.app** 拖入已启动的模拟器。设备版 ZIP 为未签名的真机架构编译产物，不能直接安装，也没有改后缀冒充 IPA。
3. 两端均在 **··· → 导出备份** 中把 JSON 保存到应用以外。迁移时在目标客户端或 PWA 中导入、检查摘要并确认。PWA 和本地应用的历史不会自动互通。更新时关闭旧应用并在原位置覆盖安装，保持包名和签名团队不变。移除应用前先导出，卸载后本机数据可能丢失。
4. macOS 将应用移到废纸篓即可移除程序，iOS 使用“删除 App”。没有自动删除用户备份的清理程序。应用版本随安装包更新，网页的“检查更新”功能只适用于 PWA。

## 构建

使用安装完整 Xcode、对应 SDK、Node.js 和 Python 3.9+ 的 Mac。在项目根目录执行下列命令。无需下载 Swift 依赖。macOS 与模拟器构建命令会使用本机临时签名，不访问签名证书或开发者账户。

```sh
npm run release
node tools/client-web.cjs
python3 -B clients/apple/build.py macos
python3 -B clients/apple/build.py ios
```

`all` 可一次运行两种构建。出包目录为 `packages/`。构建会逐个验证内嵌文件，与共享目录有差异就停止。图标由项目自有矢量母版生成。Xcode 手动开发时，先生成共享页并运行 `python3 -B clients/apple/build.py prepare`，再打开 `clients/apple/Calculator.xcodeproj`。刷新版本或修改图标后重复准备步骤。

**对外发布前需要另行授权。** 本次未注册账户、上传构建、使用真实证书或调用公证服务。iOS 真机需要有效的签名与描述文件，在授权后才可于 Xcode 的 Signing & Capabilities 中设置合适的团队、唯一的标识符和授权设备，并选择真机或归档导出方式。TestFlight、App Store 和受限设备分发分别受相应方案和权限约束，见 [Apple 分发说明](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases)。面向外部用户分发的 Mac 客户端建议按 [Apple 公证文档](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution) 完成 Developer ID 签名与公证。

## 自动化和手测

先完成上述构建，再在本项目根目录执行。脚本挂载 DMG、复制到临时目录，并在 Xcode 中创建临时模拟器。测试完成后，只清理此次建立的副本和临时模拟器。

```sh
python3 -B clients/apple/test.py macos
python3 -B clients/apple/test.py ios
```

默认使用 iOS 27.0 运行时的 iPhone 18 Pro。可通过 `FX_SIM_MODEL` 和 `FX_SIM_RUNTIME` 指定本机已安装、匹配的 CoreSimulator 型号和运行时标识。已有 Rosetta 的 Apple Silicon Mac 可额外运行 `FX_TEST_ARCH=x86_64 python3 -B clients/apple/test.py macos`。无需为此调整任何安全策略。

平板示例为 `FX_SIM_MODEL=com.apple.CoreSimulator.SimDeviceType.iPad-Air-11-inch-M4 python3 -B clients/apple/test.py ios`。在 iPadOS 窗口模式下，若系统拒绝程序化方向请求，测试只缩放 WKWebView 到横向宽高比并在结果中写入 `windowResizeOnly`。这种运行仅验证横向窗口，整机旋转须另行手测。

- 安装包先验证代码签名、资源一致性与实际启动。详细断言由编译时启用 `CLIENT_TEST` 的隔离测试应用执行，使用单独包名及 `tests/apple-native.js`，测试代码不会进入交付应用。检查 48 键数量、13 模式操作、机型和语种、精度、矩阵、向量、分布、数学实验、离线文件、存储及横竖屏截图。关闭测试程序后，递增内部构建号覆盖原副本，重启检查记录和大数 Ans。
- 结果保存在 `test-results/apple/`。测试不关闭宿主网络。资源取自应用包，CSP 禁止网络请求，不启用服务端。文件读写测试使用临时文件替代系统对话框，覆盖 JS → Swift → 文件 → Swift → JS 与数据层校验。
- 真机补测时，首次安装后在断网状态打开，计算 6 × 7 并检查答案为 42。长按方向键、转屏和切换系统外观，确认 48 键和菜单无遮挡。导出至设备本地文件夹，取消一次导入，再正式恢复；在另一平台读回同一 JSON。覆盖升级后再次核对记录、变量、表格，再测试卸载。Intel 真机、iPhone、iPad、真实证书、系统文档选择与外部来源下载验证均需要单独核验。
