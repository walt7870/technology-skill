# EP01 启动与打包证据

采集日期：2026-08-09（Asia/Shanghai）

## 验收条件

1. Electron 以锁定版本启动 Main。
2. Main 创建 `BrowserWindow` 并触发主页面导航。
3. Renderer 以不同 PID 完成 DOM 加载。
4. 打包态页面从 `Resources/app.asar` 加载。
5. 打包产物包含目标平台可执行文件、Frameworks 与应用代码归档。

## 自动化启动检查

命令：

```bash
npm test
```

结果：1 个测试通过。测试实际启动 Electron，按顺序断言：

```text
main-module-loaded
app-ready-event
when-ready-resolved
create-window-start
renderer-navigation-start
renderer-dom-ready
renderer-finish-load
smoke-ui-observed
before-quit
```

测试还从真实 DOM 读取运行时字符串，并断言 Electron 为 43.3.0。

## 页面渲染证据

开发态以隐藏窗口完成 `webContents.capturePage()`，生成 `desklab-runtime.png`。页面 CSS 视口为 1120×720，macOS 2× 屏幕缩放后 PNG 像素为 2240×1376，人工检查确认：

- 四个启动节点完整可见，没有文字溢出；
- Electron、Chromium、Node.js 版本与日志一致；
- 平台显示为 `darwin / arm64`；
- 页面没有空白区遮挡、断字或连接线穿过文字。

## 打包命令

普通命令：

```bash
npm run package
```

首次执行在 Forge 下载 Electron 打包归档时连接 GitHub 超时，没有产生成功产物。由于 npm 安装已缓存同版本官方 ZIP，本地验证改为：

```bash
ELECTRON_ZIP_DIR=<electron-cache-dir> npm run package
```

第二次执行完成 Copying files、Preparing native dependencies、Finalizing package 与 Packaging application。缓存目录只用于本地离线复用，没有写入项目配置。

## 打包态事件样本

```json
{"event":"main-module-loaded","elapsedMs":0.668,"pid":46720,"platform":"darwin","arch":"arm64","versions":{"electron":"43.3.0","chrome":"150.0.7871.212","node":"24.18.1","modules":"148"}}
{"event":"app-ready-event","elapsedMs":33.243,"pid":46720}
{"event":"create-window-start","elapsedMs":33.357,"pid":46720}
{"event":"renderer-navigation-start","elapsedMs":101.638,"pid":46720,"url":".../DeskLab.app/Contents/Resources/app.asar/index.html"}
{"event":"renderer-dom-ready","elapsedMs":160.951,"pid":46720,"rendererPid":46825}
{"event":"renderer-finish-load","elapsedMs":169.083,"pid":46720,"rendererPid":46825}
{"event":"smoke-ui-observed","elapsedMs":170.282,"pid":46720,"runtimeText":"Electron 43.3.0 · Chromium 150.0.7871.212 · Node.js 24.18.1"}
```

## 产物核验

```text
DeskLab.app/Contents/MacOS/DeskLab
DeskLab.app/Contents/Frameworks/Electron Framework.framework
DeskLab.app/Contents/Frameworks/DeskLab Helper (GPU).app
DeskLab.app/Contents/Frameworks/DeskLab Helper (Renderer).app
DeskLab.app/Contents/Resources/app.asar
DeskLab.app/Contents/Info.plist
```

```text
DeskLab: Mach-O 64-bit executable arm64
DeskLab.app: 276 MB
app.asar: 227 KB
```

`app.asar` 已核对的应用条目：

```text
/forge.config.js
/index.html
/main.js
/package.json
/preload.js
/renderer.js
/styles.css
```

## 当前证据等级

- 源码已检查和修改。
- 自动化启动测试通过。
- Forge Package 已完成。
- 打包态可执行文件已实际启动，页面 DOM 已读取。
- 产物未签名、未安装、未渲染成视频、未发布。
