# EP01 双击 Electron 应用，系统到底启动了什么

状态：`planned`
目标时长：11–13 分钟

## 观众带走什么

能画出 `OS → Electron 可执行文件 → Main → BrowserWindow → Renderer` 启动链，知道 Chromium、Node.js 和 Electron API 分别在哪里工作，并能解释为什么“网页打成原生应用”这个说法不准确。

## 开场旁白草案

> 开发目录里只有 HTML、CSS 和 JavaScript，安装后的 DeskLab 却带着可执行文件、Frameworks 和 `Resources`。双击到窗口出现，中间不是一次网页转换，而是三段真实启动：系统装载 Electron 运行时，Main 执行应用入口，BrowserWindow 再导航到 Renderer 页面。把这三段分开，才看得懂后面的打包、性能和安全问题。

## 场景卡

| 场 | 只回答的问题 | 具体内容 | 画面与证据 |
|---|---|---|---|
| 01 | 安装包里为什么不只有前端文件 | 拆开 DeskLab 应用目录，标出可执行文件、Chromium/Electron 运行资源、`Resources/app.asar` | 开发目录与打包目录左右对照；真实文件树 |
| 02 | 系统首先启动谁 | 从 Finder/Explorer 双击到 OS 创建 Main 进程；Main 是 Node.js 环境中的应用入口 | 启动日志带 PID 和高精度时间；进程树首节点 |
| 03 | 窗口从哪里来 | `app.whenReady()` 后创建 `BrowserWindow`；窗口壳和 Web 内容不是同一层 | 8–12 行真实 `main.ts`；生命周期时间线 |
| 04 | Renderer 什么时候出现 | `loadFile`/`loadURL` 触发导航并建立 Renderer；前端 bundle 在 Chromium 环境运行 | `did-start-navigation`、`dom-ready`、`did-finish-load` 日志 |
| 05 | Electron 和浏览器/PWA 的边界在哪里 | Electron 交付自己的运行时和桌面 API；Web/PWA 依赖系统浏览器能力；不做绝对优劣结论 | 能力—成本二维图，只使用当集证据 |

## 实验与素材

- `process.versions` 页面，展示 Electron/Chrome/Node 的实际组合。
- 开发态 `electron .` 与打包态应用的启动日志。
- macOS `.app/Contents` 或 Windows `resources` 目录的真实文件树。
- `ps`/系统监视器进程树，不使用手绘假进程名。

## 结尾旁白草案

> 开场那份安装目录之所以比网页源码复杂，是因为 Electron 交付的不是一张“网页皮肤”，而是一套能被系统启动的运行时。Main 接住应用生命周期，BrowserWindow 创建窗口，Renderer 才负责页面。先把这条链记住：以后看到启动慢、窗口白屏或包体变大，才能判断问题落在运行时、主入口还是页面加载，而不是笼统怪罪“套壳”。

## 事实复核与不展开项

- 用项目锁定版本的 `process.versions`，不口播“当前最新版”。
- 不在本集展开 IPC、安全配置和 ASAR 限制，只建立位置关系。
- 文件目录画面必须来自最终实验产物，不用概念性假目录。
