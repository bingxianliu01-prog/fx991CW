# 一个版本下管理 PWA 和原生客户端

[部署流程](DEPLOYMENT.md) · [客户端构建](../CLIENTS.md) · [真机核验](../DEVICE-CHECKLIST.md)

## 版本和来源

- 根目录 `package.json` 为版本来源。`package-lock.json`、`sw.js`、变更记录和 Git 标签必须匹配。v3.4.0 的标签为 `v3.4.0`，网站构建号为 `8fc6e8b1ff1caa1e`。
- `npm run verify` 先检查离线清单并跑核心回归，再生成 `dist/` 和 `build/client-web/`。原生端仅替换入口和桥接层。应用的计算引擎、两个机型、样式、字体、图标和数据逻辑来自相同源码。每个平台从相同标签构建，商店构建号可单独递增。
- `npm run bundle -- --tag v3.4.0` 对照共享资源、构建号、版本与 [CHANGELOG](../CHANGELOG.md)，输出 `build/release/`。网站上传目录只选 `dist/`。PWA ZIP、`release.json` 和 `SHA256SUMS.txt` 进入 GitHub Release。工作流取 `notes.md` 的文字作为版本说明。
- 校验值以实际发布的 ZIP 为准。不同系统压缩库可能生成不同字节的 ZIP。应同时核对构建号和解压文件摘要。SHA-256 用于一致性比对，不能证明软件签名。

## v3.4.0 客户端状态

| 平台 | 现有构建 | 公开附件状态 |
| --- | --- | --- |
| Android | 测试签名 APK | 仅内部测试，需正式签名与设备复核 |
| Windows x64 | 未签名 EXE | 待 Windows 实机安装与升级验证 |
| macOS | 通用 DMG，临时签名 | 未公证，保留作内部验证 |
| iOS / iPadOS | 模拟器及未签名设备工程 | 没有可供用户直接安装的正式 IPA |

CI 不读取开发机的签名目录，不打包私钥，也不会自动把上述产物作为正式附件。发布原生版本前需另行确认分发权限、平台签名、原生包内实际版本和设备测试。iOS 若通过商店或 TestFlight 分发，在同一版本说明中记录获批入口。

## 追加已核准的平台包

在相同标签的工作区中运行上面的验证和打包命令。正式文件名仅接受以下四种，版本随标签变化。

- `fx-999CN-CW-II-Android-v3.4.0.apk`
- `fx-999CN-CW-II-Windows-x64-v3.4.0-Setup.exe`
- `fx-999CN-CW-II-macOS-universal-v3.4.0.dmg`
- `fx-999CN-CW-II-iOS-v3.4.0.ipa`

平台负责人在仓库外记录核验结果。下例默认不通过。完成实际核验并获准公开后再填写对应字段。

```json
{
  "platform": "Android",
  "tag": "v3.4.0",
  "build": "8fc6e8b1ff1caa1e",
  "calculatorSha256": "从本次 release.json 核对",
  "sha256": "实际签名后安装包的 SHA-256",
  "signatureVerified": false,
  "deviceTested": false,
  "approvedForDistribution": false
}
```

执行 `python3 tools/native-asset.py Android <正式安装包路径> <核验记录路径>`。脚本核对版本、文件名、摘要和核验记录，对 APK 和 IPA 还检查内嵌计算引擎。脚本不代替系统签名验证和真机测试。输出在 `build/native-release/v3.4.0/Android/`，包含该包和独立校验文件，不联网、不上传。

核准后将该目录里的安装包及校验文件追加至同一个 GitHub Release，更新说明中的平台状态和适用系统。保留原 PWA 及校验文件，不覆盖同名旧附件。若版本启用了不可变发行版，应在草稿阶段汇齐文件，或把后到的构建留到新版本。不要为了附加文件移动既有标签。

大型文件走 [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)。每份附件需小于 2 GiB，避免占用 Git 历史或 Pages 站点流量。
