# Electron 新手入口链 V2：先完成一次操作，再解释它为什么成立

状态：`planned`。覆盖新手先导篇、EP00、EP01、EP02、EP03；尚未生成 V2 配音、时间线或成片。

## 重构原因

旧入口内容已经有运行时、进程和权限的正确解释，但新人需要先把“命令 → 可见结果 → 代码位置”连起来。V2 不把十个主题连续摆在开头，而是用 DeskLab 的一次可操作闭环建立参照：启动窗口、点击按钮读取示例文档、观察 Main 日志、检查打包产物。随后才拆开每一步中的启动、进程与权限边界。

每集固定保留四种画面：真实命令、真实结果、只解释当前动作的代码、对应博客的复盘入口。术语首次出现时必须和结果同屏，例如出现 `Renderer` 时，画面同时显示已经加载的页面和它的进程 PID。

## DeskLab 当前可复现实验

| 动作 | 命令或操作 | 真实结果 | V2 用在什么地方 |
|---|---|---|---|
| 启动窗口 | `npm run start` | Electron 创建 DeskLab 窗口；页面显示 Electron、Chromium、Node.js 版本 | 先导篇、EP01 |
| 取得可录制日志 | `DESKLAB_SMOKE=1 npm run start` | Main 启动、导航、`dom-ready`、IPC 请求和进程指标依次输出 | EP01、EP02、EP03 |
| 读取文件 | 点击“打开示例文档” | Renderer 调用 `window.deskLab.openDemoFile()`，Main 接受 `desklab:read-demo-file` 并返回 85 字节 fixture | 先导篇、EP03 |
| 基础打包 | `npm run package` | Forge 为 macOS arm64 生成 DeskLab 应用目录；基础路径不携带原生数据库模块 | 先导篇、EP00、EP05 |
| 原生模块失败 | `npm run package:with-native` | 当前 `better-sqlite3@11.10.0` 在 Electron 43 的重建失败，错误属于 ABI/V8 兼容问题 | EP07，不提前塞进新手入口 |

基础打包和原生模块失败必须分开讲。前者回答“一个桌面应用目录怎样生成”；后者回答“为什么二进制依赖要按 Electron 与 CPU 重新构建”。不把失败伪装成成功，也不在第一集把 ABI 问题塞给刚接触 Electron 的观众。

## 观看与博客的配对方式

| 视频 | 视频负责建立的东西 | 博客负责补全的东西 | 地址 |
|---|---|---|---|
| 新手先导篇 | 跑通一次窗口、按钮和产物 | 系列学习顺序；专属实操文章待补 | [系列导读](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/) |
| EP00 | 哪些问题会在后续出现；每个问题要看哪种证据 | 十篇文章的故障入口索引 | [系列导读](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/) |
| EP01 | 启动日志如何对应 OS、Main、窗口和页面 | 目录、版本、启动排查命令 | [启动运行时](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/01-electron-startup-runtime.html) |
| EP02 | 一个窗口的 PID 与进程类型怎样读 | 进程指标、采样条件与诊断表 | [多进程模型](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/02-electron-process-model.html) |
| EP03 | 按钮怎样安全地读取示例文件 | Preload、IPC 契约与安全检查项 | [Preload 与 IPC](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/03-electron-preload-ipc-security.html) |

视频说明统一写法：先给“本集配套博客”链接，再写“视频用于看调用顺序；文章用于暂停后核对命令、代码和输出”。不要写空泛的“建议阅读”。

---

## 新手先导篇 V2｜Electron 基础使用：做出第一个可操作窗口

### 开头必须说清的技术点

这一集完成一个具体目标：运行 DeskLab，点击按钮读取应用内 Markdown 文件，再生成一个可双击启动的 macOS 应用目录。这里会看到 `npm run start`、Main、Renderer、Preload 和 `npm run package` 分别在哪一步起作用。

### 场景顺序

| 场 | 只回答的问题 | 可见证据与命令 | 旁白核心 |
|---|---|---|---|
| 01 | 完成后桌面应用是什么样子 | DeskLab 窗口；按钮与文档面板 | 一个网页界面在这里有窗口、受控文件操作和本地应用目录三个结果。 |
| 02 | 怎样把窗口跑起来 | `npm run start`；`package.json` 中的 `electron .` | 命令没有启动开发服务器，而是让 Electron 读取项目入口并创建应用进程。 |
| 03 | 点击按钮发生了什么 | 点击前后的文档面板；`ipc-request-accepted` 与 `ipc-response-sent` | 页面只请求 `openDemoFile`；Preload 转发固定 channel；Main 决定读取固定 fixture。 |
| 04 | 三个文件各自负责什么 | `main.js`、`preload.js`、`renderer.js` 各 8–15 行，不展示无关代码 | Main 创建窗口并持有本地能力；Preload 是窄桥；Renderer 只更新界面。 |
| 05 | 如何得到本地应用目录 | `npm run package` 的成功末段；`out/DeskLab-darwin-arm64/DeskLab.app` | 运行成功和打包成功是不同结果；现在得到的是 macOS 应用目录，不是安装包。 |
| 06 | 下一集从哪里接着看 | 操作闭环回放：命令、窗口、按钮、`out/` | 已经完成页面→窗口→受控本地操作→应用目录；EP01 把启动日志逐行拆开。 |

### 结尾总结

DeskLab 的页面仍然是 HTML、CSS 和 JavaScript。Electron 增加的是能被系统启动的运行时、创建窗口的 Main，以及把本地能力限制在 Preload 和 Main 的通道里。以后每次看到“窗口没有出现”“按钮拿不到文件”“打包目录不对”，先回到这四个结果分别检查。

---

## EP00 V2｜Electron 学习地图：看什么证据，解决什么问题

### 开头必须说清的技术点

这一集说明整套系列包含什么，以及怎样使用视频和博客：每个问题都对应 DeskLab 的一个可观察结果、一段代码或命令，以及一篇能暂停复查的文章。

### 场景顺序

| 场 | 只回答的问题 | 可见证据与命令 | 旁白核心 |
|---|---|---|---|
| 01 | 已经跑通了哪条线 | 先导篇的四步闭环 | 后续不是另起炉灶，而是解释同一应用为何能启动、怎样安全调用、如何打包交付。 |
| 02 | 遇到“窗口没有出现”先看什么 | Main 启动日志、`BrowserWindow`、`loadFile` | 运行层回答系统、Main 和 Renderer 哪一段没有走到。 |
| 03 | 遇到“按钮不该有文件权限”先看什么 | `window.deskLab`、Preload、IPC 日志 | 能力层先看页面能调用什么，再看 Main 最终执行什么。 |
| 04 | 遇到“能运行却不能发给用户”先看什么 | `out/`、ASAR、原生模块、签名结果 | 产物与信任层不能由绿色终端日志替代。 |
| 05 | 遇到“卡、慢、更新失败”先看什么 | 进程指标、时间线、更新元数据 | 观测层用 PID、时间和状态机给故障归层。 |
| 06 | 怎样观看整套内容 | 视频→暂停→博客命令/输出→回到 DeskLab | 视频建立因果顺序，博客保留可复制命令和更完整的失败分支。 |

### 结尾总结

这套系列不是十个 Electron API 的目录。它围绕一份 DeskLab：先让应用运行，再限定权限，再检查产物和信任，最后用数据解释运行状态。每次出现问题，都应该能指出它落在哪一层、需要哪一段输出，而不是只得到一个概念名词。

---

## EP01 V2｜从 `npm run start` 到页面出现：启动日志逐行读

### 开头必须说清的技术点

这一集跟踪一次真实启动：`npm run start` 如何进入 Electron，Main 如何创建 `BrowserWindow`，`loadFile` 如何让 Renderer 加载 DeskLab 页面。会直接读取日志中的时间、PID 和版本，而不是用抽象箭头代替结果。

### 场景顺序

| 场 | 只回答的问题 | 可见证据与命令 | 旁白核心 |
|---|---|---|---|
| 01 | 命令启动后第一个进程是谁 | `DESKLAB_SMOKE=1 npm run start` 的 `main-module-loaded`；Electron/Chromium/Node 版本 | 同一个 Main 进程先加载应用入口；版本来自本次运行，不说成所有机器的固定值。 |
| 02 | Main 何时可以创建窗口 | `app-ready-event`、`when-ready-resolved`、`create-window-start` | `app.whenReady()` 前不能假设原生资源已经可用。 |
| 03 | 页面何时开始加载 | `renderer-navigation-start`；`mainWindow.loadFile('index.html')` | 创建窗口和页面导航是两件事；窗口白屏时要先判断日志停在它们哪一边。 |
| 04 | Renderer 何时可见 | `window-ready-to-show`、`renderer-dom-ready`、`renderer-finish-load` 与 Renderer PID | 页面进程由 `webContents` 承载，PID 与 Main 不同。 |
| 05 | 为什么打包后目录变大 | `npm run package`；`DeskLab.app/Contents` 目录对照 | 应用目录包含 Electron 运行时和资源；网页源码只是其中一部分。 |
| 06 | 下一步如何定位启动问题 | 日志节点清单与博客入口 | 先找最后一个已经出现的事件，再回到它和下一个事件之间的代码或产物。 |

### 结尾总结

一次页面出现不是一个黑盒动作：Main 加载入口、等待 ready、创建窗口、发起导航，Renderer 才完成 DOM 和页面加载。启动失败时，不要直接把问题归结为 Electron；日志最后停在哪一个节点，决定下一步要看 Main、窗口导航还是页面代码。

---

## EP02 V2｜一个窗口的四类进程：从 PID 表读职责和影响范围

### 开头必须说清的技术点

这一集读取 DeskLab 实际输出的 `processMetrics`，把 Browser、Tab、GPU 和 Utility 四类进程与页面窗口、Main 和任务职责对应起来。目标是能从一个卡顿现象先判断影响范围。

### 场景顺序

| 场 | 只回答的问题 | 可见证据与命令 | 旁白核心 |
|---|---|---|---|
| 01 | 一个窗口实际产生了哪些进程 | `process-metrics-observed` 的 JSON；Browser、GPU、Utility、Tab 四行 | 进程类型和 PID 来自当前一次 macOS arm64 运行，不把数量说成跨平台常量。 |
| 02 | 哪一行对应 Main，哪一行对应页面 | `main-module-loaded.pid` 与 `renderer-dom-ready.rendererPid` 对照 | Main 的 PID 与页面的 Tab PID 不同；窗口对象、`webContents` 和 OS PID 也不是同一个概念。 |
| 03 | 为什么页面卡与 Main 卡后果不同 | 两个短时、可控的阻塞时间线 | 页面阻塞优先影响对应窗口；Main 阻塞会让窗口创建、菜单和 IPC 一起排队。 |
| 04 | GPU 和 Utility 在什么时候值得看 | 当前指标与 Markdown 索引任务示意 | 它们不是“多出来的垃圾进程”，但每个进程都有启动、内存和消息成本。 |
| 05 | 怎么记录一次可比较的测量 | 动作、窗口数、版本、PID、工作集、时间点表 | 只看任务管理器最大一行不能得出应用总成本；数据必须带采样条件。 |
| 06 | 进程模型怎样帮助排查 | 单窗口白屏、全局菜单无响应、合成异常三条入口 | 先命名卡住的是谁，再找对应日志和代码，不用“Electron 进程很多”代替诊断。 |

### 结尾总结

多进程让 Renderer 的页面问题不会自动等同于 Main 的应用问题，也把 GPU、工具任务和页面执行拆到不同边界。它的价值不是进程数量本身，而是让“哪一个 PID 在等待、用户受到多大范围影响”有可验证答案。

---

## EP03 V2｜一次点击怎样安全读取文件：把日志、代码和结果连起来

### 开头必须说清的技术点

这一集只跟踪一个动作：点击 DeskLab 的“打开示例文档”。页面为什么不能直接读取磁盘，`window.deskLab.openDemoFile()` 怎样经过 Preload 和 IPC 进入 Main，Main 又怎样验证发送方并返回内容。

### 场景顺序

| 场 | 只回答的问题 | 可见证据与命令 | 旁白核心 |
|---|---|---|---|
| 01 | 点击后的结果是什么 | 按钮、状态文字、文档面板 | 先看到 Renderer 得到 Markdown 内容，再倒推它为什么有这项能力。 |
| 02 | 页面究竟能调用什么 | `renderer.js` 的 `window.deskLab.openDemoFile()`；`typeof require` 结果 | Renderer 不是 Node.js 后端；它只有 Preload 明确暴露的页面接口。 |
| 03 | Preload 交出去的是什么 | `contextBridge.exposeInMainWorld` 与固定 `ipcRenderer.invoke` channel | 暴露一个业务方法与暴露任意 `send(channel, payload)` 的权限边界完全不同。 |
| 04 | Main 怎样接到并执行请求 | `ipcMain.handle`、sender URL 校验、`fs.readFile` | Main 读取固定 fixture；请求日志带 channel、发送方 URL 与返回字节数。 |
| 05 | 日志和页面结果怎样对应 | `ipc-request-accepted` → `ipc-response-sent` → 面板内容 | 同一条请求能在页面、Preload、Main 三个位置找到；这就是后续排错的路径。 |
| 06 | 哪种写法会把权限放大 | 安全桥与通用 `send` 的最小 diff；无害 fixture | 万能 IPC 让页面自行挑选能力；窄接口把可调用操作写进方法名和参数契约。 |

### 结尾总结

页面拿到文件内容并不表示它获得了文件系统。Renderer 只调用一项公开方法，Preload 使用固定 channel，Main 仍然验证发送方并决定读哪个文件。安全排查从页面 API、Preload channel、Main handler 三个位置连起来；任何一个万能入口都会扩大页面漏洞能抵达的系统范围。

## V2 产物门槛

1. 每集脚本写成独立 `script-v2.md`，所有命令、输出和代码行号必须从当前 DeskLab 复核。
2. 先录制真实终端与窗口结果，再写入 HyperFrames；程序化图只解释已经出现的证据。
3. 语音、字幕、场景高亮共享新的真实时间轴，英文命令与术语保持完整字幕单元。
4. V2 成片完成完整人工听感与视频 QA 前，旧成片仍是唯一的 `rendered` 版本；所有 Bilibili 发布包保持停用。
