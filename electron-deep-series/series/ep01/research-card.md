# EP01 研究卡：双击 Electron 应用，系统到底启动了什么

状态：`draft`
研究日期：2026-08-09（Asia/Shanghai）

## 核心问题

一个包含 HTML、CSS 和 JavaScript 的项目，为什么打包后会变成带可执行文件、Frameworks、Resources 和多个辅助进程的桌面应用？

## 一句话答案

Electron 没有把网页转换成原生控件；它把 Chromium、Node.js、Electron 桌面 API 与应用代码装配成目标平台可启动的应用。操作系统先执行 Main 入口，Main 创建 `BrowserWindow`，窗口中的 `webContents` 再由 Renderer 加载页面。

## 版本锁定

| 项目 | 锁定值 | 证据 |
|---|---|---|
| Electron | 43.3.0 | npm `latest` 与 `package-lock.json` |
| Electron Forge CLI | 7.11.2 | npm `latest` 与 `package-lock.json` |
| Maker ZIP | 7.11.2 | `package-lock.json` |
| 实验平台 | macOS / arm64 | `process.platform`、`process.arch`、`file` |
| Electron 内置 Chromium | 150.0.7871.212 | 打包态 `process.versions.chrome` |
| Electron 内置 Node.js | 24.18.1 | 打包态 `process.versions.node` |
| Node module ABI | 148 | 打包态 `process.versions.modules` |

正式录音继续使用这一组锁定值；若升级依赖，重新生成全部日志、目录和画面。

## 官方事实

1. 每个 Electron 应用只有一个 Main，它是应用入口，运行在 Node.js 环境并控制应用生命周期。[Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model)
2. `BrowserWindow` 创建应用窗口，窗口加载的 Web 内容运行在独立 Renderer 中；Main 通过 `webContents` 与页面交互。[Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model)
3. Renderer 依照 Chromium 支持的 Web 标准运行；直接 Node.js 访问不是当前安全基线。[Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model)
4. 预构建 Electron 二进制的 `resources` 目录可以承载 `app` 或 `app.asar`；应用代码不等于 Electron 运行时本身。[Application Distribution](https://www.electronjs.org/docs/latest/tutorial/application-distribution)
5. ASAR 是 Electron 应用常用的代码归档格式，Electron 的 Node/Chromium API 能读取其中的文件。[ASAR Archives](https://www.electronjs.org/docs/latest/tutorial/asar-archives)

## 本地实验事实

实验代码：`../../examples/desklab/`

### 开发态启动

`DESKLAB_SMOKE=1 ./node_modules/.bin/electron .` 实际观察到：

- Main 模块先执行，PID 44106。
- `app` ready 事件发生在该次启动约 31.1 ms。
- Main 随后创建 `BrowserWindow`。
- 主导航开始于约 95.8 ms。
- Renderer DOM ready 和加载完成发生在约 159.6–159.8 ms，Renderer PID 为 44113。
- 页面 DOM 中读到 `Electron 43.3.0 · Chromium 150.0.7871.212 · Node.js 24.18.1`。

这些毫秒数只证明该次实验中的事件顺序，不代表冷启动基准，也不用于跨机器比较。

### 打包态启动

打包态可执行文件实际观察到：

- Main PID 46720，Renderer PID 46825。
- 页面导航目标为 `DeskLab.app/Contents/Resources/app.asar/index.html`。
- DOM 中的 Electron、Chromium、Node.js 版本与开发态一致。
- 进程从启动到页面加载完成在该次热环境实验中约 169 ms；此数值不进入性能结论。

### macOS 应用结构

Forge Package 产物包含：

- `Contents/MacOS/DeskLab`：Mach-O 64-bit arm64 可执行文件；
- `Contents/Frameworks/Electron Framework.framework`；
- GPU、Renderer、Plugin 等 Helper 应用；
- `Contents/Resources/app.asar`；
- 多语言资源、`Info.plist` 与 `PkgInfo`。

本次未签名、未做体积优化的实验包为 276 MB，`app.asar` 为 227 KB。ASAR 内确认存在 `main.js`、`preload.js`、`renderer.js`、`index.html`、`styles.css`、`package.json` 和 `forge.config.js`。

### 单窗口进程样本

一次打包态运行采到四个相关进程：

| PID | 类型 | RSS 样本 |
|---:|---|---:|
| 45141 | Main | 145392 KB |
| 45152 | GPU helper | 89488 KB |
| 45153 | Network utility | 45488 KB |
| 45154 | Renderer | 102592 KB |

这组 PID 与 RSS 只属于一次样本。本集只用它证明“一个窗口背后不止一个进程”，资源分析留给 EP02 与 EP10。

## 可公开表述与边界

| 可以说 | 不能说 |
|---|---|
| 这次 macOS arm64 实验包为 276 MB | Electron 应用固定就是 276 MB |
| Main、Renderer 使用不同 PID | 每个窗口永远严格对应一个 Renderer 进程 |
| 页面从 `app.asar/index.html` 加载 | ASAR 把网页编译成原生 UI |
| Electron 43.3.0 内置 Chromium 150 与 Node.js 24.18.1 | 系统浏览器或系统 Node.js 提供了这两个运行时 |
| Package 产物能在本机启动 | 应用已经签名、可分发或已发布 |

## 本集不展开

- Preload/IPC 权限设计：EP03。
- Package/Make/Publish 的完整边界：EP05。
- ASAR 限制与完整性：EP06。
- 多进程资源与崩溃隔离：EP02、EP10。
- 代码签名与公证：EP08。
