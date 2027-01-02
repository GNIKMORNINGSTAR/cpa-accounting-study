# 学无止境 · 离线客户端

本分支为 v42 验收候选。请使用空白测试配置与虚构数据，保留已有应用和浏览器数据。实测范围见[核验报告](../content/PLATFORM-20270102.md)。生产发布、正式签名和上架均未执行。

## 共用同一份课程

`docs/` 是 Pages 的静态应用和内容源。运行 `node scripts/build-clients.cjs` 会按 PWA 资源清单生成 `clients/dist/`，核对页面和缓存版本，换入 [native-adapter.js](shared/native-adapter.js)，移除浏览器安装和 Service Worker 入口。三端随包交付 58 个文件，原生应用离线启动无需先联网。新增课程请先按[导入说明](../content/IMPORT.md)复核，再重新生成三端安装资源。禁止向 dist 放备份、凭据或个人资料。遇到意外文件时脚本会失败，请先查明来源。

评估过 Capacitor。它能减少移动端桥接维护，但此项目已有无打包器的静态资源清单和离线机制，仍须自行限制导航、凭据操作和文件范围。此次用系统 WebView 加小型适配层，Android 可直接用 SDK 离线编译，iOS 可直接打开 Xcode。Windows 用固定版本 Electron，代价是分发包较大，优势是浏览器版本可复现且能离线安装。三个客户端都需要持续跟踪 WebView 或 Chromium 安全更新，特别要复测导航来源、系统存储及文件读写。没有引入远程执行脚本或自动更新服务。

- 核心共用题号、考点、卡片、FSRS-6、成绩统计与私有仓库加密协议。答题草稿跟随设备和科目。语言词卡仍单独保存在本机。系统安全存储仅保护选择记住的同步凭据，本地学习记录和导出文件仍应当作私密资料保管。
- 网页通过 PWA 更新。客户端通过相同应用标识、稳定来源和签名的安装包升级。Windows 使用隔离渲染进程、受限本地协议与系统 safeStorage。Android 使用受限 HTTPS 本地资源映射、Keystore 和文档选择器。iOS 使用 WKWebView 和固定回环端口 49261 保持同源，每次启动更换资源路径并校验 Host，使用本机解锁后可用的 Keychain 条目。端口冲突时不应改用其他来源去读写原账本。
- 系统存储不可用时，不会回退到 Web Storage 保存原生凭据。可继续本机学习。测试系统密钥失效、覆盖安装或迁移前先导出并在隔离环境验证备份。不要卸载旧应用、删除用户目录或清站点数据来修复同步。

## Web 与复测

在仓库根目录执行。需要 Node 24、Git、Bash、Python 3 以及[浏览器依赖](../content/IMPORT.md)。本机预览服务监听 3000，仅用于隔离测试环境，禁用远程同步和外部数据请求，请勿导入个人备份。

```bash
node scripts/build-clients.cjs
node scripts/product-coverage.cjs
node scripts/check-pwa-upgrade.cjs
node scripts/check-sync-upgrade.cjs
CONTENT_BASE=origin/main bash scripts/verify-content.sh origin/content/dot-audit-applied-20270102 audit 2
STRICT_LAYOUT=1 node scripts/visual-review.cjs docs /tmp/study-review
node scripts/preview.cjs
```

## Windows x64

在 Linux 上准备 Python 3.11+、Node 24、curl 和 NSIS 3.11。构建脚本按 SHA-256 核对 Electron 45.8.3 的 Windows x64 发布包，可用 `--electron-zip` 指定本地归档，用 `--makensis` 指定编译器。结果在 `clients/windows/build/`，安装到当前用户目录。安装程序尚未签名，软件信任提示须由 Windows 验收人员判断，勿关闭系统安全保护。

```bash
python3 clients/windows/build.py
node scripts/build-clients.cjs
ELECTRON_PATH=/path/to/linux/electron xvfb-run -a node clients/windows/smoke.cjs /tmp/desktop.png
```

第二项测试在 Linux 上实际运行 Electron。还需在隔离的 Windows 10/11 x64 上运行安装程序，检查首次断网启动、系统凭据保存与清除、Alt+Left、文件对话框、关闭后恢复及覆盖安装。Wine 的窗口记录不能证明 Windows 绘制成功。

## Android

使用 Linux、Bash 4+、JDK 21、OpenSSL、zip、Android SDK Platform 35 和 Build Tools 35.0.0。设置 `ANDROID_HOME` 或 `ANDROID_SDK_ROOT`，也可指定 `ANDROID_PLATFORM_JAR` 和 `ANDROID_BUILD_TOOLS`。

```bash
bash clients/android/build-preview.sh
adb install clients/android/build/Study-Android-preview.apk
adb shell am start -n io.github.gnikmorningstar.study.preview/io.github.gnikmorningstar.study.StudyActivity
```

后两条仅在连接空白测试设备后执行。最低 API 26，需使用支持解包和安全同步的新版 Android System WebView。验证系统返回、输入法、横竖屏、断网重启、Keystore、系统文件导入和 Word 导出。可用 `bash clients/android/test-activity.sh` 离线复测 Activity。需在 `ROBOLECTRIC_HOME/lib` 提供 Robolectric 4.14.1、JUnit 4 及其完整 JAR/AAR 依赖，在其上级放 `android-all-instrumented-15-robolectric-12650502-i7.jar`。

本次 APK 使用临时测试签名。默认脚本每次生成独立测试证书，结束后清理。**本次 APK 无法被另一次随机签名的 APK 原位覆盖**。如要持续内测，应先确定固定测试证书，再从首个稳定测试包开始验证升级。脚本支持通过外部安全环境传入 `STUDY_PREVIEW_KEYSTORE` 和 `STUDY_PREVIEW_PASSWORD`，别名为 `studypreview`。禁止将证书、密码或正式签名配置放入仓库。

## iPhone 和 iPad

需要 macOS、Xcode、iOS 17 或更高版本的模拟器运行时及 Node 24。完整源码解压后在根目录执行。iOS 单独工程包已附相邻 dist，可先用 Xcode 打开 `clients/ios/Study.xcodeproj` 并选择 Study 和模拟器。打包前以脚本传入资源版本作为构建号。

```bash
node scripts/build-clients.cjs
bash clients/ios/simulator.sh
xcrun simctl list devices available
bash clients/ios/simulator.sh "$SIMULATOR_UDID"
```

最后一条需先将选定模拟器的 UDID 赋给环境变量。脚本关闭签名、核对打包首页，并在指定设备时安装和启动。分别检查 iPhone 和 iPad 分屏、安全区、键盘、后台恢复、系统文档选择器和 Keychain。真机要另行确认受信任的 Team、Bundle ID、签名和设备授权。

## 退出候选版本

保持候选分支及测试设备隔离，放弃试验即可继续使用原正式站。若将来已发布而需要回滚，先导出备份，保留原始 UID、快照、全部追加批次及新版事件，再以兼容的旧界面和更高的缓存版本或构建号重新打包。先在模拟账本验证前后投影。旧客户端没有 ACCA 卡片界面，请使用新版查看相应复习记录。禁止用旧备份覆盖远端或清除新事件。
