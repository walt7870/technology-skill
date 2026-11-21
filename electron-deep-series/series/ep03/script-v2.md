# EP03 V2｜一次点击怎样安全读取文件：把日志、代码和结果连起来

状态：`planned`。本稿对应 V2，未配音、未建立时间线、未渲染。

## S01 点击之后，页面实际拿到了什么

### 旁白

这一集只跟踪 DeskLab 的一个动作：点击“打开示例文档”。页面最终显示 `hello.md` 的内容，但它没有直接读取磁盘。我们沿着一次真实请求，确认 Renderer 能调用什么、Preload 交出去什么、Main 最后执行什么。

点击前，面板提示等待操作；点击后，状态文字显示“正在经由 Preload 请求 Main”，随后变成“已读取 85 个字符”，文档面板出现 Markdown 内容。先看到这个结果，再回到代码解释它的权限边界。

如果页面可以直接拿到完整 `fs` 或任意 IPC channel，页面里的 XSS 或依赖漏洞也可能把能力延伸到本地系统。DeskLab 只开放一个固定动作，就是为了让这条边界看得见。

### 画面与证据

- 点击前后窗口录制，保持按钮、状态和文档面板同屏；
- `hello.md` 的实际内容；
- 本集技术点：Renderer、Preload、Main、固定 IPC channel。

## S02 Renderer 能调用什么，不能调用什么

### 旁白

`renderer.js` 绑定按钮后调用的是 `window.deskLab.openDemoFile()`。这个对象不是浏览器自动提供的，也不是 Node.js 全部 API；它由 Preload 明确放到页面全局对象上。Renderer 在这里负责发起业务动作和更新界面。

窗口配置启用了 `contextIsolation` 和 `sandbox`，同时关闭 `nodeIntegration`。这意味着页面脚本不应该把 Node.js 当成默认后端。页面需要本地能力时，应该拿到一个形状清晰的方法，而不是拿到足以执行任意操作的底层对象。

因此排查页面按钮时，第一步不是找 `fs`，而是列出页面新增了哪些 `window` 方法。方法名、参数和返回值，就是 Renderer 真实拥有的能力范围。

### 画面与证据

- `renderer.js` 中按钮事件和 `openDemoFile()`；
- `BrowserWindow` 的三个安全配置；
- 页面权限清单：`runtime` 数据、`openDemoFile` 方法，没有通用 `ipcRenderer`。

## S03 Preload 怎样把能力做成一条窄桥

### 旁白

`preload.js` 使用 `contextBridge.exposeInMainWorld()` 创建 `window.deskLab`。其中 `runtime` 是普通数据，`openDemoFile` 固定调用 `ipcRenderer.invoke('desklab:read-demo-file')`。页面只能请求这个已命名 channel，不能自己传一个 channel 字符串去调用未知功能。

“暴露一个方法”和“暴露一个通用 send 函数”差别很大。前者把业务动作、参数和返回值写进接口；后者把选择系统能力的权力交给页面。接口越窄，审计时越容易知道页面究竟能做什么，撤销某项能力时也越不容易误伤其他功能。

Preload 不是绕过安全的后门。它的价值是把页面需要的最小能力变成一份可读、可测试的契约，最终授权仍然留给 Main。

### 画面与证据

- `preload.js` 的 `contextBridge` 与固定 channel；
- 安全接口 / 通用 send 的最小对比，不展示可执行危险命令；
- 契约卡：无路径参数、返回文本 Promise、固定 channel。

## S04 Main 怎样验证并读取 fixture

### 旁白

Main 用 `ipcMain.handle('desklab:read-demo-file', ...)` 接收请求。handler 先读取发送方 URL，确认它以 `file://` 开头；不符合预期的请求会记录 `ipc-request-rejected` 并抛出错误。通过后，Main 记录 `ipc-request-accepted`，读取应用内固定路径的 `hello.md`，再记录 `ipc-response-sent` 和返回字节数。

这里的 fixture 路径由应用代码决定，页面没有传入任意文件名。真实产品里的“打开文件”还需要对选择结果、路径范围、文件类型和导航状态做更完整校验，但核心顺序不变：页面请求，Main 验证，Main 执行，页面只收到需要的结果。

这也解释了为什么 Main 不能把 Renderer 当可信后端。页面脚本和用户输入处在更靠近不可信内容的一侧，最终系统能力必须在 Main 收口。

### 画面与证据

- `main.js` handler：channel、sender URL、`fs.readFile`；
- 真实日志：accepted → response sent，标出 channel 和 85 字节；
- 页面不能传任意路径 / Main 固定 fixture 的边界图。

## S05 页面结果怎样和日志逐项对上

### 旁白

一次点击现在有四个可比对的位置：Renderer 发起 `openDemoFile()`；Preload 使用固定 `invoke`；Main 记录 accepted 和 response；Renderer 更新面板。这四处时间顺序一致，才说明按钮、桥、handler 和返回值没有在中间断开。

遇到“点击没反应”，先看页面状态有没有变成请求中；再看 Main 有没有 accepted 日志；有 accepted 却没有 response 时，检查文件读取或错误分支；日志完成但面板没有更新，再回到 Renderer 的 Promise 处理。每一步都由实际结果缩小范围。

这比把所有问题都叫作“IPC 不通”更有用。IPC 是传递机制，真正需要找的是请求在哪一段停止，或者哪一段接受了不该接受的能力。

### 画面与证据

- 四段顺序图和对应源码位置；
- 三条故障入口：无页面状态 / 无 accepted / 无面板结果；
- 每条入口只连接当前需要看的日志或代码。

## S06 窄接口怎样控制漏洞影响范围

### 旁白

DeskLab 的页面拿到文件内容，不等于它获得了文件系统。它只能请求一个固定操作，Preload 不交出通用 IPC，Main 仍然检查发送方并决定读取目标。每一层都限制了页面漏洞继续向系统能力扩展的范围。

安全并不会因为打开一个选项自动完成。Context Isolation、Sandbox、禁止不受控导航、内容安全策略、参数校验和最小化接口需要共同工作。这里建立的是最容易验证的一条主线：先把页面能调用的能力收窄，再让 Main 对每次请求做最后判断。

窗口关闭、重新激活和第二次启动时，Main 还要管理另一类边界：应用生命周期。下一集会从关闭一个窗口却没有完全退出应用的现象，继续检查 Main 持有的资源和事件顺序。

### 视频说明配套

配套博客：`https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/03-electron-preload-ipc-security.html`

说明文案：视频跟踪一次真实点击在四个位置留下的结果；博客补充 Preload、IPC 契约和安全检查项；DeskLab 仓库提供可运行的固定 fixture 实验。
