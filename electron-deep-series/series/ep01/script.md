# EP01 正式旁白：双击 Electron 应用，系统到底启动了什么

状态：`rendered`、`local-only`
版本基线：Electron 43.3.0 / Electron Forge 7.11.2 / macOS arm64

公开旁白只使用下列“旁白”段落。证据提示不进入配音。

## S01 源码为什么变成 276 MB 的应用

### 旁白

这一集讲 Electron 应用从双击图标到窗口显示的启动链：操作系统怎样装载可执行文件，Main 怎样接管应用入口，`BrowserWindow` 又怎样让 Renderer 加载页面。

屏幕左边是 DeskLab 的源码：一个 HTML 页面，一份样式，Main、Preload 和 Renderer 三段 JavaScript。右边是同一项目打出的 macOS 应用。它占用 276 MB，里面有 Mach-O 可执行文件、Electron Framework、多个 Helper 应用和 `Resources` 目录。真正属于 DeskLab 的代码，被收进一个 227 KB 的 `app.asar`。

这组数字来自 Electron 43.3.0、Electron Forge 7.11.2、macOS arm64 的未签名实验包。它不是 Electron 应用的固定体积，只说明一件事：打包没有把网页转换成一份原生界面代码。产物携带了一套完整运行时。

从双击图标到页面出现，链路经过三个技术边界：操作系统装载 Electron 可执行文件，Main 执行应用入口，`BrowserWindow` 再让 Renderer 加载页面。启动慢、白屏、窗口卡死落在不同边界，必须先把这条链画清楚。

### 证据提示

- 左侧显示 7 个应用源码文件。
- 右侧显示 `.app/Contents` 真实目录，标出 276 MB 与 227 KB。
- 角标注明“单次实验，不代表通用体积”。

## S02 `.app` 不是一个文件

### 旁白

macOS 把 `.app` 显示成一个图标，文件系统里它是一组有固定结构的目录。

`Contents/MacOS/DeskLab` 是操作系统直接执行的 arm64 Mach-O 文件。`Info.plist` 保存应用名称、标识和入口等元数据。`Frameworks` 里有 Electron Framework，还有 Renderer、GPU 等 Helper 应用。`Resources` 里放多语言资源和 `app.asar`。

打开 ASAR，能够找到 `main.js`、`preload.js`、`renderer.js`、`index.html` 和 `styles.css`。这些文件没有变成 AppKit 控件。Electron 在运行时读取它们，Main 仍执行 JavaScript，页面仍由 Chromium 解析 HTML、CSS 和 JavaScript。

Windows 的目录和可执行格式不同，逻辑位置相同：平台可执行文件负责启动，Electron 运行时提供 Chromium 与 Node.js，应用资源提供业务代码。跨平台复用的是上层代码与 Electron API，不是同一份二进制文件直接复制到所有系统。

### 证据提示

- 使用真实文件树逐层展开 `MacOS`、`Frameworks`、`Resources`。
- `file DeskLab` 的结果固定显示 `Mach-O 64-bit executable arm64`。
- ASAR 只列当集相关条目，不讲格式限制。

## S03 操作系统启动的是 Main

### 旁白

可执行文件被装载后，Electron 找到 `package.json` 中的 `main.js`。这段代码运行在 Main，也叫主进程。它不是网页脚本所在的 Renderer。

实验把每个关键事件写成一行 JSON。Main 模块加载时，PID 是 46720。此时 `process.versions` 同时给出 Electron 43.3.0、Chromium 150.0.7871.212、Node.js 24.18.1。Chromium 和 Node.js 来自当前 Electron 运行时，不依赖机器上另外安装的 Chrome 或 Node.js。

约 33 毫秒后，`app` 发出 ready，`app.whenReady()` 随即完成。这个时刻表示 Electron 已经完成创建窗口所需的初始化。应用代码随后调用 `new BrowserWindow()`。

这次实验的毫秒数只用于排列事件，不是启动性能成绩。换一台机器、一次冷启动或增加业务依赖，数字都会变化；调用顺序仍能回答窗口由谁创建。

Main 的职责也由此确定：它接住应用生命周期，创建和管理窗口，调用菜单、对话框、托盘等桌面 API。把 Main 叫成“后台服务”并不准确，因为窗口与应用级事件都要经过它。

### 证据提示

- 时间轴从 `main-module-loaded` 走到 `app-ready-event`、`when-ready-resolved`。
- `process.versions` 使用真实值，不出现“最新版”。
- Main 代码只保留 `app.whenReady()` 与 `new BrowserWindow()` 相关行。

## S04 BrowserWindow 创建窗口，Renderer 加载页面

### 旁白

`BrowserWindow` 同时连接两种对象。外层是操作系统管理的桌面窗口，内层的 `webContents` 负责导航和渲染 Web 内容。

DeskLab 创建窗口后调用 `loadFile('index.html')`。打包态日志记录的目标不是源码目录，而是 `DeskLab.app/Contents/Resources/app.asar/index.html`。Electron 对 ASAR 路径做了运行时适配，Chromium 可以继续加载页面及其样式和脚本。

主导航开始时，Main PID 仍是 46720。DOM ready 时，`webContents.getOSProcessId()` 返回 46825。两个 PID 直接证明 Main 与当前页面运行在不同进程。

页面里显示的运行时版本来自 Preload 暴露的一小段只读数据。Renderer 负责把它写进 DOM。自动化测试没有停在“窗口对象创建成功”，而是从真实 DOM 读回这行文字：Electron 43.3.0，Chromium 150.0.7871.212，Node.js 24.18.1。页面加载链由此闭合。

如果可执行文件已经启动，却没有创建 `BrowserWindow`，问题停在 Main。窗口存在但导航事件失败，要检查 URL、文件路径或协议。`did-finish-load` 已触发而页面空白，检查目标 HTML、Renderer 脚本和样式。三个位置对应三组不同证据。

### 证据提示

- 双泳道显示 Main PID 46720 与 Renderer PID 46825。
- 高亮 `renderer-navigation-start` 中的 `app.asar/index.html`。
- DOM 读取结果与窗口里的版本行保持一致。

## S05 Electron 到底提供了什么

### 旁白

这条启动链解释了 Electron 的实际分工。

Chromium 提供页面渲染、Web 标准和开发者工具。Node.js 为 Main 提供模块系统、文件与网络等运行能力。Electron 把两者嵌入桌面应用，并补上窗口、菜单、托盘、系统对话框和应用生命周期 API。应用自己的 HTML、CSS 和 JavaScript 运行在这套环境里。

它与普通网站的差别不在页面语法，而在运行时由谁交付。网站依赖用户已经安装的浏览器。Electron 应用把指定版本的 Chromium、Node.js 和 Electron 一起交给用户，所以开发者能控制运行环境，也必须承担包体、进程资源、安全更新和多平台构建。

它与原生桌面框架的差别也不能压成一句“性能高低”。Electron 的界面主要由 Chromium 渲染，原生框架直接使用平台 UI 技术；团队能否复用 Web 工程、是否需要深度系统能力、能否承担运行时成本，才决定选型。

这次 276 MB 实验不能证明 Electron 一定臃肿，也不能证明体积可以忽略。它给出了可追踪的组成：应用代码归档只有 227 KB，其余主要来自运行时、Frameworks、Helper 与资源。优化必须对准组成，而不是删除几行 CSS 后期待包体出现数量级变化。

### 证据提示

- 三层结构固定为 Chromium、Node.js、Electron API，右侧连接应用代码。
- 网站、Electron、原生框架只比较“运行时由谁交付”和“UI/系统能力来源”。
- 276 MB 与 227 KB 使用比例条，并保留实验限定。

## S06 回到双击图标

### 旁白

双击 DeskLab 图标，操作系统执行 `Contents/MacOS/DeskLab`；Electron 装载内置的 Chromium 与 Node.js；Main 运行 `main.js`，等待应用 ready，再创建 `BrowserWindow`；窗口的 `webContents` 建立 Renderer，从 `app.asar` 加载 `index.html`，最终把页面绘制出来。

所以，Electron 打包不是把网页变成原生控件，而是把应用代码与桌面运行时装配成目标平台应用。排查启动问题时，按可执行文件、Main、窗口导航、Renderer 四个位置收集证据。

进程表还留下一个具体问题：一个窗口运行时，同时出现 Main、Renderer、GPU 和 Network Utility。它们为什么要分开，卡住其中一个会影响谁，需要沿着多进程模型继续追。

### 证据提示

- 回放开场的四节点启动链，每个节点替换成已经验证的文件、事件与 PID。
- 结尾停在真实进程表的四行，不加口号或关注引导。
