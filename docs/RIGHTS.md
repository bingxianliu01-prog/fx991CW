# 发布前的资源与隐私核对

此页记录 v3.4.0 源码内能核实的来源和待核事项。公开可访问不代表已获得再分发许可。项目没有为全部代码统一指定开源许可证，详见 [GitHub 仓库许可说明](https://docs.github.com/zh/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)。

| 内容 | 核对结果与发布要求 |
| --- | --- |
| decimal.js、complex.js、jStat、qrcode、dijkstrajs | 随项目保存了 MIT 类声明。分发时保留各组件的版权和许可全文，见 [LICENSES.txt](../LICENSES.txt) 和 [MIT 文本](https://opensource.org/license/mit)。声明只覆盖相应组件。 |
| `logo.woff2`、`key.woff2`、`digit.woff2` | 字体内部名称分别为 Archivo Black、Roboto Condensed、Roboto。项目包含 [Archivo Black](https://github.com/google/fonts/blob/main/ofl/archivoblack/OFL.txt)、[Roboto Condensed](https://github.com/google/fonts/blob/main/ofl/robotocondensed/OFL.txt)、[Roboto](https://github.com/google/fonts/blob/main/ofl/roboto/OFL.txt) 的 OFL 声明。保留署名和许可。已对照 npm 的 `@fontsource/archivo-black@6.0.0`、`@fontsource/roboto-condensed@6.0.1`、`@fontsource/roboto@6.0.1`。三个 WOFF2 文件与对应的 latin 400、600、400 normal 逐字节相同。包内许可仅有空白排版差异。按键字体旧版 Google Inc. 版权行在对应的上游文件中同样存在。 |
| `menu-han.woff2` 和 `tools/menu-han.json` | 从 [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10) 提取、改名的 329 字子集。上游与衍生字库的 OFL 声明随包保留。参见 [OFL 说明](https://openfontlicense.org/ofl-faq/)。 |
| `lcd.woff2`、应用图标 | 字形掩码在 `tools/lcd-font.cjs`，图标由项目的 `icons/calculator.svg` 生成。保留了可重建源文件。未将用户照片或外部商品图打包为素材。 |
| 原始 HTML、计算器程序、面板、商标与界面截图 | 可见 CASIO、型号和 CLASSWIZ 等标识。现有第三方库与字体许可不能证明对原始项目、品牌或产品外观的分发授权。发布者应核实原始来源、改编及公开展示权限，再决定公开范围。非官方说明不能替代授权。 |
| 客户端与构建工具 | 仓库提供平台源码和脚本，不收录 SDK、测试密钥或安装器。分发安装器前应另查所含运行库与平台要求。Windows 脚本保留 Electron 和 Chromium 许可文件。 |

## 隐私检查

- 跟踪文件按路径、扩展名、常见密钥格式、个人路径和备份名称复核。源码中的第三方作者公开署名予以保留，保留的本机路径示例仅描述通用工具位置。
- 不提交 `.signing/`、`.toolchains/`、`.env`、`node_modules/`、安装包、备份、测试日志、用户资料或临时构建目录。发布前核对 `git ls-files`、`git diff --cached --stat` 和 Git 提交身份。
- 本地检查不能证明没有未知授权问题或所有类型的隐私数据。公开仓库、源码、商标图形及原生分发物前仍需获得所有者确认。
