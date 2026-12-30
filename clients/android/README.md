# Android 离线客户端

## 如何使用

在安卓设备上打开发布包中的 `fx-999CN-CW-II-Android-v3.4.0-test.apk`，通过系统安装程序完成安装。若设备限制安装请停止，遵循设备管理策略。启动器中显示「CW 科学计算器」或「CW Calculator」。本包使用本地测试签名，未上架或通过厂商审核。供本地评估的 API 下限为 Android 9（API 28），编译和目标 API 均为 36。无需 GMS。系统需能运行较新的 Android System WebView，建议使用系统提供的当前版本。仅兼容 APK 的 HarmonyOS 才适用，尚未在 Mate 40 Pro 真机验证。

- 进入国行计算按 1。点太阳能板上的「···」切换到国际版、导出或导入 JSON。应用数据留在当前应用的 WebView 本地存储。首次迁移时请从 PWA 主动导出 JSON，再在客户端选择该文件、核对并确认恢复。
- 文件操作走[系统文档选择器](https://developer.android.com/training/data-storage/shared/documents-files)，仅请求本地文件，限制为 2 MiB。系统未提供可用的文档选择器时，显示文件操作失败提示。无需外部存储读写权限。
- 系统返回键优先取消恢复或关闭弹窗，再交给模拟器返回键。在主屏幕按返回，应用退到后台。设备旋转不重建活动。液晶和数字键会根据去掉系统栏、切口后的可用宽高重排。
- 客户端不自动联网更新。升级应保留 `io.cwcalc.offline` 包名、测试密钥、WebView 原点和存储路径，使用更大的 versionCode 覆盖安装。卸载会移除应用私有存储，请先备份到应用之外。签名不同的安装包无法直接覆盖。

## 构建

从项目根目录运行。需要 Python 3.9+、Node 20+、JDK 21、Android SDK 的 `platforms;android-36` 和 `build-tools;36.0.0`。设置 `ANDROID_HOME` 和 `JAVA_HOME`，也可自动识别常见 Android SDK 位置及 macOS 上已安装的 Unity Android 模块。无 Gradle、Maven 或外部 Web 运行时下载。

```sh
npm run release
node tools/client-web.cjs
python3 clients/android/build.py
python3 clients/android/test.py packages/fx-999CN-CW-II-Android-v3.4.0-unsigned.apk
```

默认仅生成不可直接安装的未签名 APK。确认需要本项目专用测试签名后，才执行以下步骤。

```sh
python3 clients/android/build.py --test-sign
python3 clients/android/test.py
node clients/android/web-test.cjs
```

测试签名仅使用本机的 `.signing/android/`（已排除在源码、安装包与版本控制之外）。首次使用时生成新测试密钥。请在私密、安全位置备份整个目录，以便同签名升级。换机器时若直接新生成密钥，则新 APK 无法覆盖本次安装。需要正式分发时按发布方的授权流程使用独立证书处理未签名产物。参阅 [Android apksigner](https://developer.android.com/tools/apksigner)。

## 结构和验证范围

只维护 Java 宿主、Manifest 和 XML 启动图标。共用数学、键盘和数据文件来自 `build/client-web/`。选择系统 WebView 以直接使用平台的文档选择器和返回手势，免去插件、同步 Web 目录及依赖下载。构建脚本通过 aapt2、javac、D8、zipalign、apksigner 生成单一通用包。版本取自根 package.json，versionCode 为 主版本 × 10000 + 次版本 × 100 + 修订号。

依照 [Android 加载应用内内容](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content) 的同源模型，使用本地拦截实现固定 HTTPS 原点。只返回构建时列入清单的资产，其他请求返回本地错误。清单不申请 INTERNET 权限。禁止 file/content 导航、外部框架和混合内容。[原生桥接](https://developer.android.com/privacy-and-security/risks/insecure-webview-native-bridges)只实现导入、导出，文件由用户选择。不存在按任意路径读写文件的接口。

- `test.py` 验证签名、对齐、Manifest、DEX、22 个资源对比、Java 文件读写和路由白名单。测试签名包验证 APK v3，压缩包完整性由 ZIP 校验和逐字节对照验证。
- `web-test.cjs` 使用 macOS 上的 unzip、Playwright 与本机 Chrome，模拟离线 WebView 屏幕，从 APK 中直接读取每个资源并匹配 CSP。以 448×924、420×840、824×392、DPR 3 覆盖 [Mate 40 Pro 屏幕比例](https://consumer.huawei.com/en/community/details/topicId-136523/)和预留系统区域后的示例尺寸。备份选择器回调在浏览器测试中模拟。
- 可另行使用隔离的 AVD 作原生检查。浏览器测试无法证明 Android 系统生命周期、文件选择器、系统 WebView、华为手势或安装策略可用。实际测试状态以根目录报告为准。

## 原生模拟器复测

使用独立、无需用户数据的 Android 15（API 35）ARM64 模拟器，AVD 名称 `CWTest340`。ADB 服务器须独立运行在 localhost:5689，模拟器须使用 5684 端口。将 `adb` 加入 PATH，设定临时模拟器的本项目专用用户目录，确认应用不存在。模拟器设置飞行模式且 Wi-Fi 关闭后，在项目根目录执行以下命令。

```sh
export ANDROID_SERIAL=emulator-5684
export ADB_SERVER_SOCKET=tcp:localhost:5689
python3 clients/android/emulator.py --serial emulator-5684 --full
```

脚本拒绝其他序列号、AVD 名称和已存在的目标包，仅在专用模拟器内执行安装、触控、旋转、退出重启、同版覆盖安装、文件选择器导出恢复和卸载。保留测试专用的 Downloads JSON，截图及 UI 树在 `test-results/android/avd/`。本次测试使用 1344 × 2772、480 dpi、系统 WebView 124.0.6367.219。初次尝试 `-gpu swiftshader` 时 Chromium 报着色器链接警告并出现缺块，改同一 AVD 为 `-gpu host` 后，同一 APK 完整显示。此项为模拟器渲染兼容性限制，真机 GPU 仍待验证。

2026-12-30，`--full` 使用上述 API 35 AVD 和打包后的测试 APK 完成验证。UI 树中的 48 个按键有不同中心坐标。首次安装即断网启动，实际触控 6 × 7 得 42。横竖屏、管理面板和返回键保留结果。强制停止再打开，Ans + 1 得 43。同一版本 `adb install -r` 覆盖后 Ans + 1 得 44，尚未验证跨版本 Android 覆盖升级。系统文件选择器导出 JSON 后先输入 8，再恢复备份并计算 Ans + 1 得 45。嵌套百万项求和显示 1.666671667 × 10¹⁷。机器切换至国际版后按 `tests/modes.cjs` 的 13 个模式案例逐项触控通过，最后正常卸载。系统 WebView 日志有离线 DNS、SharedStorage 和 `variations_seed_loader.cc` 的 `Seed missing signature` 信息，未发现应用崩溃。APK 文件本身已独立通过 apksigner v3 签名验证。

## 待真机检查

1. 在 Mate 40 Pro / HarmonyOS 4.2 上记录 WebView 版本。飞行模式下关闭 Wi-Fi，安装本地 APK，首次启动并验证中文主屏幕与 6 × 7 = 42。
2. 用手势和三键导航分别核对竖屏、横屏、分屏、挖孔边缘、曲面边缘，检查菜单可滚动、48 键和系统返回操作。旋转时验证未提交的算式仍在。
3. 测试双机型、双语言、矩阵向量、复数、概率分布、求和、数学实验和外接键盘。记录与同版本 PWA 相同输入的屏幕和 Ans。
4. 保存变量、历史记录及表格，导出 JSON，取消导入，再导入 PWA 备份。将导出文件传到桌面版恢复。尝试错误格式、超过 2 MiB 和不可写目录，确认提示和原始数据。
5. 退到后台、强制关闭、重启手机、以相同签名升级，分别确认数据和离线计算。备份后卸载，在干净安装中恢复 JSON。

### 从 PWA 向 Android 迁移的复测

使用上文同一台已断网的空白测试 AVD，确保测试应用已卸载。在项目根目录执行下面两条命令。第一条在独立 Chrome 测试配置中运行原有按键案例并断网导出 JSON，第二条只接受专用的 CWTest340 模拟器。

```sh
node tests/migration.cjs
python3 clients/android/migration.py --serial emulator-5684
```

脚本通过系统选择器导入，强停进程并重开，再把数据导出到 Downloads。逐字段比较答案、变量、记录、表格、统计、函数及数组。最后检查 Ans + 1 得 322 并卸载测试应用。
