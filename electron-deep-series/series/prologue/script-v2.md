# 新手先导篇 V2｜Electron 基础使用：做出第一个可操作窗口

状态：`planned`。本稿对应 V2，未配音、未建立时间线、未渲染。

## S01 完成后，桌面应用是什么样子

### 旁白

这一集完成一个具体目标：运行 DeskLab，点击按钮读取应用里的 Markdown 文件，再生成一个可以双击启动的应用目录。这个过程中会看到 `npm run start`、Main、Renderer、Preload 和 `npm run package` 分别在哪一步起作用。

屏幕上的 DeskLab 有一个桌面窗口、一个“打开示例文档”按钮和一块内容面板。点击按钮后，面板显示 `hello.md` 的内容。这个结果看起来像普通网页交互，但文件不是由页面直接从磁盘读取的；窗口也不是浏览器标签页。它们分别来自 Electron 的不同部分。

先把终点记住：界面仍然由 HTML、CSS 和 JavaScript 构成；Electron 负责让它成为一个系统窗口，并把本地文件操作限制在一条可检查的路径上。

### 画面与证据

- DeskLab 窗口完整画面，按钮、状态文字和文档面板同时可见；
- 代码仓库：`https://github.com/walt7870/DeskLab`；
- 画面角落固定标记本集技术点：运行窗口、受控读取、基础打包。

## S02 一条命令怎样创建窗口

### 旁白

进入 DeskLab 目录后执行 `npm run start`。`package.json` 把这条命令定义为 `electron .`。点号表示当前项目目录：Electron 读取这里的 `package.json`，找到 `main.js`，再启动应用进程。它没有启动前端开发服务器，也没有打开一个普通浏览器标签页；结果是系统上出现 DeskLab 窗口。

窗口出现后，页面会显示这次运行的 Electron、Chromium 和 Node.js 版本。版本由 `process.versions` 在当前进程里给出，因此它能说明这次窗口使用了什么运行时，不能被当成所有 Electron 项目的固定版本。

如果命令没有出现窗口，先看终端有没有进入 `main.js`，再看 Main 是否创建了窗口。页面没有加载和窗口根本没有创建，是两个不同的问题。

### 画面与证据

- 终端：`npm run start`；
- `package.json` 只高亮 `"start": "electron ."`；
- 窗口中的运行时版本面板；
- `main.js` 中 `app.whenReady()`、`new BrowserWindow()`、`loadFile('index.html')` 三处短代码。

## S03 按钮为什么没有直接读取磁盘

### 旁白

点击“打开示例文档”时，页面不会调用 `fs.readFile`。它只调用 `window.deskLab.openDemoFile()`。这个方法来自 `preload.js`，Preload 再把请求送给 Main；Main 确认请求来自本地 DeskLab 页面后，读取固定的 `test-fixtures/hello.md`，把文本返回给页面。

这条链路的意义不在于多写几层代码。Renderer 负责显示页面，它可能处理用户输入、第三方依赖或以后接入的远程内容。把文件能力直接放给页面，页面里的漏洞就可能变成本地文件权限。现在页面只能请求一个名字明确、没有任意路径参数的动作。

屏幕上依次出现三条记录：`ipc-request-accepted`、`ipc-response-sent` 和内容面板里的 Markdown。请求、执行和结果能对上，后续遇到“点击没反应”时，也就知道该看页面、Preload 还是 Main。

### 画面与证据

- 点击前后的 DeskLab 文档面板；
- `renderer.js`、`preload.js`、`main.js` 三列，每列不超过 12 行；
- 实际日志：固定 channel `desklab:read-demo-file`、发送方 `file://`、返回 85 字节；
- 箭头：Renderer → Preload → Main → Renderer，连线不穿过代码文本。

## S04 三个文件如何分工

### 旁白

`main.js` 管应用级事情：等待 Electron ready，创建 `BrowserWindow`，注册 IPC handler，并执行本地文件读取。Main 持有桌面 API 和 Node.js 能力。

`preload.js` 是一条窄桥。它把运行时信息和 `openDemoFile` 放到 `window.deskLab`，但不把 `ipcRenderer` 或整个 Node.js 模块交给页面。页面能做什么，由这里暴露的方法清单决定。

`renderer.js` 只处理界面：绑定按钮、显示读取状态、把返回的 Markdown 放进面板。把三者分开后，可以用一个简单顺序排查：窗口没出现看 Main；按钮没有请求看 Renderer 或 Preload；请求被拒绝或读文件失败看 Main 的日志。

### 画面与证据

- 三列职责表：Main / Preload / Renderer；
- 每列只列“创建窗口”“暴露一个方法”“更新面板”这一个当前动作；
- 页面中的状态由“正在请求”切换成“已读取 85 个字符”。

## S05 运行成功以后，怎样得到应用目录

### 旁白

窗口跑通后执行 `npm run package`。这一步由 Electron Forge 把 DeskLab 代码和 Electron 运行时装配成目标平台应用目录。本机的结果是 macOS arm64 下的 `out/DeskLab-darwin-arm64/DeskLab.app`。它可以被系统当作应用启动。

这不是 DMG 或 MSI 安装器，也不等于应用已经发布。它只证明基础打包链已经生成一个可启动的本地应用目录。把“开发态窗口能跑”“有本地应用目录”“用户能下载安装”分成三种结果，后面讨论打包和发布时才不会混淆。

DeskLab 还保留了一条原生模块实验路径。那条路径会在目标 Electron 版本下重建数据库二进制，并可能失败；它属于 ABI 兼容问题，留到原生模块章节处理，不把第一次打包的成功和失败混在一起。

### 画面与证据

- 终端中 Forge 的 `Packaging for arm64 on darwin` 和成功末段；
- Finder 中 `DeskLab.app` 目录；
- 三格结果卡：开发运行 / 应用目录 / 安装与发布，后两格不填“已发布”。

## S06 把这次操作变成后续参照

### 旁白

现在已经完成一条最小闭环：`npm run start` 创建窗口；页面通过 Preload 请求一个受控文件操作；Main 返回文本；`npm run package` 生成本地应用目录。

这条线会贯穿后续内容。启动日志会解释窗口为什么出现；进程指标会解释谁在运行；IPC 会解释按钮如何获得最小权限；打包、原生模块、签名和更新则解释这份应用怎样可靠交给用户。

遇到问题时，先回到这四个可见结果：窗口、请求日志、内容面板和 `out` 目录。它们分别对应不同边界，比一句“Electron 出问题了”更能指出下一步应该检查哪里。

### 视频说明配套

配套博客：`https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/`

说明文案：视频用于看命令、窗口和调用顺序；博客用于暂停后核对项目文件、运行结果和后续学习路径。
