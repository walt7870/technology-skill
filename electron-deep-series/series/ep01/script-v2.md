# EP01 V2｜从 `npm run start` 到页面出现：启动日志逐行读

状态：`planned`。本稿对应 V2，未配音、未建立时间线、未渲染。

## S01 一次启动留下了哪些可以读取的事实

### 旁白

这一集跟踪一次真实启动：`npm run start` 如何进入 Electron，Main 如何创建 `BrowserWindow`，`loadFile` 如何让 Renderer 加载 DeskLab 页面。画面直接读取本次运行的时间、PID 和版本，把“窗口出现”拆成能够逐步验证的节点。

为获得稳定日志，DeskLab 以 `DESKLAB_SMOKE=1 npm run start` 运行。第一条记录是 `main-module-loaded`。它带着 Main 的 PID、`darwin/arm64`、Electron 43.3.0、Chromium 150 和 Node.js 24 的版本组合。这里出现的数字只描述这次实验机上的运行时；启动链的结构才是可复用的部分。

### 画面与证据

- 完整命令与第一条 JSON 日志；
- 版本字段逐项高亮，不拆散英文单词；
- 启动链预览：OS → Main → BrowserWindow → Renderer。

## S02 Main 什么时候具备创建窗口的条件

### 旁白

Main 模块加载后，日志依次出现 `app-ready-event`、`when-ready-resolved` 和 `create-window-start`。它们说明 Electron 已准备好使用原生应用资源，`app.whenReady()` 的 Promise 已完成，代码开始构造 `BrowserWindow`。

窗口创建不能简单理解成“打开网页”。Main 先向操作系统申请原生窗口和它的 `webContents`，再为这个窗口设置 Preload、Sandbox、Context Isolation 等运行选项。页面还没有加载时，窗口外壳和 Web 内容已经是两个可以分别检查的对象。

启动问题停在 ready 之前，优先看应用入口和环境；停在窗口创建之后却没有页面，优先看导航和 Renderer。把节点分开，白屏和无窗口才不会被归为同一个故障。

### 画面与证据

- 三条日志和 `main.js` 的 `app.whenReady()`、`new BrowserWindow()`；
- 原生窗口 / `webContents` 双层结构图；
- 停在不同节点的两条排查路径。

## S03 `loadFile` 之后发生了什么

### 旁白

DeskLab 调用 `mainWindow.loadFile('index.html')` 后，日志记录 `renderer-navigation-start`。此时 Renderer 正在导航到项目里的 `file://` 页面。这个 URL 同时解释了为什么 Main 的 IPC handler 能检查发送方：它可以确认请求来自预期的本地页面，而不是任意外部站点。

接着出现 `window-ready-to-show`、`renderer-dom-ready` 和 `renderer-finish-load`。前两者说明窗口已经具备显示条件，页面 DOM 已建立；最后一条表示当前页面资源完成加载。日志还给出 Renderer PID，它与 Main PID 不同，证明页面执行发生在独立的 OS 进程中。

页面没有出现时，先找最后一条已有日志：没有导航，检查 `loadFile` 和路径；导航开始但没有 DOM ready，检查页面资源与 Renderer；页面已完成加载却内容异常，再检查页面脚本和样式。

### 画面与证据

- `file://.../index.html` 日志；
- 三个后续事件组成的时间线；
- Main PID 与 Renderer PID 对照；
- `index.html`、`renderer.js` 的对应位置。

## S04 页面里的运行时信息来自哪里

### 旁白

Renderer 加载后，页面显示 `Electron 43.3.0 · Chromium 150.0.7871.212 · Node.js 24.18.1`。这些值不是写死的文案。Preload 从 `process.versions` 读取运行时信息，通过 `contextBridge` 放到 `window.deskLab.runtime`，Renderer 再把它渲染到面板。

这个小功能同时说明两个边界。第一，Renderer 是页面环境，不能默认访问 Node.js；第二，页面需要的信息可以由 Preload 以普通数据形式提供，不需要把整个 Electron 对象暴露出来。展示版本和读取文件采用同一个原则：页面只得到当前动作所需的数据或方法。

看到版本不符合预期时，先确认日志中的 Main 运行时和页面面板是否一致，再检查是否启动了另一份 Electron、另一份应用目录或缓存产物。

### 画面与证据

- Preload 的 `runtime` 对象；
- Renderer 的版本渲染代码；
- 页面运行时面板；
- Main、Preload、Renderer 的数据流短箭头。

## S05 为什么打包目录远大于网页源码

### 旁白

执行 `npm run package` 后，Forge 输出 `Packaging for arm64 on darwin`，并生成 `DeskLab.app`。源码只有页面、脚本、样式和依赖描述；应用目录还需要 Electron 可执行文件、Chromium 相关资源、Helper 进程和应用资源。网页代码只是这个目录的一部分。

因此，打包不是把 HTML 翻译成原生控件。更准确的描述是：Electron 把应用代码和一套桌面运行时装配成目标平台应用。后面讨论 ASAR、签名和原生模块时，都是在继续检查这份目录里的不同边界。

如果开发态能运行而打包态启动失败，不能只看源码。还要比较入口文件、资源路径、ASAR、原生二进制和目标架构；它们在应用目录中都有实际位置。

### 画面与证据

- `npm run package` 成功末段；
- 源码树与 `DeskLab.app/Contents` 目录并列；
- 框选运行时、应用资源、可执行文件，避免用固定包体数字。

## S06 用日志定位下一步，而不是猜测

### 旁白

这次启动把一条完整链路写成了日志：Main 加载入口，应用进入 ready，窗口开始创建，Renderer 发起导航，页面 DOM 建立并完成加载。每个节点都能对应到一段代码、一个进程或一个可见结果。

启动故障的第一步不是重装所有依赖，而是找到最后一个已经出现的事件。事件之前的部分已经通过，问题更可能位于它和下一节点之间。这个方法同样适用于窗口白屏、打包态路径错误和页面进程异常。

下一集把日志里的 Main PID 和 Renderer PID 放进完整进程表，解释一个窗口为什么同时带出 Browser、Tab、GPU 和 Utility 等不同进程。

### 视频说明配套

配套博客：`https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/01-electron-startup-runtime.html`

说明文案：视频按事件顺序阅读启动日志；博客补充目录、版本信息、命令和启动失败的排查入口；DeskLab 仓库提供同一份可运行代码。
