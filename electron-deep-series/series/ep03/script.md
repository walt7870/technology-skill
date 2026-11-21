# EP03 网页按钮怎样安全读取本地文件

状态：`rendered`、`local-only`

## S01 Renderer 为什么没有 fs

### 旁白

这一集讲网页按钮怎样安全读取本地文件：Renderer、Preload 和 Main 如何分工，IPC 请求又怎样经过校验后返回结果。

DeskLab 页面里的“打开文件”按钮，不能直接 `require('fs')`。当前窗口启用了 `sandbox`、`contextIsolation`，并关闭 `nodeIntegration`；Renderer 看到的是 Web API，Main 才拥有 Node.js 和桌面 API。这个权限断点把网页脚本与本地文件系统隔开，也把能力申请集中到一条可以审计的链路。这里集中看三个问题：页面能调用什么，Preload 传递什么，Main 怎样拒绝不合规的请求。

Renderer 仍然要按普通网页的威胁模型处理。它会解析 HTML、执行前端依赖，也可能展示用户输入或远程内容；只要其中一处出现脚本注入，攻击代码就和正常页面代码拥有同样的前端权限。关闭 Node Integration 的意义，是让这次注入停留在 Web 能力范围内。真正需要文件、剪贴板或系统对话框时，再经过显式授权的桥。

### 证据提示

- `examples/desklab/main.js` 的 webPreferences；Renderer 中 `typeof require` 结果可补录。

## S02 Context Isolation 隔离了哪两个世界

### 旁白

开启 `contextIsolation` 后，Preload 和页面脚本不再共享同一个 JavaScript 全局对象。Preload 可以加载 Electron 模块，再通过 `contextBridge.exposeInMainWorld()` 放出一组有限方法；页面拿到的是代理后的 `window.deskLab`，不是 `ipcRenderer` 本身。这个设计的关键是能力列表可读、可测、可收回。暴露一个方法和暴露一条任意 channel，权限边界完全不同。

桥上的接口形状也属于安全设计。`openDemoFile()` 没有路径参数，只能请求读取应用准备好的示例文件；返回值是一段文本 Promise，页面拿不到文件句柄和 Electron 对象。对带参数的能力，可以只接收由明确字段组成的普通对象，并在 Preload 先做一次类型收窄。冻结暴露对象可以阻止页面意外改写接口，但最终授权仍由 Main 决定。

### 证据提示

- `preload.js` 只暴露 `runtime` 与 `openDemoFile`；不暴露通用发送函数。

## S03 一次打开文件请求怎样走完

### 旁白

点击按钮后，Renderer 调用 `window.deskLab.openDemoFile()`；Preload 把调用转成 `ipcRenderer.invoke('desklab:read-demo-file')`。Main 用 `ipcMain.handle()` 接收请求，检查发送方 URL，再读取固定测试文件，把内容作为结构化结果返回。日志中的顺序是 request accepted、response sent、smoke observed，页面最终读到 85 字节的 Markdown。请求响应模型让错误能够回到页面，也让 Main 保留最后的权限决定权。

`invoke` 和 `handle` 传递的是经过序列化的消息，不是两个进程共享同一个 JavaScript 对象。大文件直接塞进返回值会增加复制、内存和等待成本，更适合返回受控文件标识，再按块读取或让 Main 执行后续操作。每次请求附带业务请求编号，日志就能把 Renderer 点击、Main 校验、文件读取和最终响应串成一条链，也能识别超时到底发生在哪一段。

### 证据提示

- `series/ep03/evidence/ipc-observations.md`；当前实验只读固定 fixture，不触碰用户文件。

## S04 为什么通用 send 会放大 XSS

### 旁白

如果 Preload 暴露 `send(channel, payload)`，页面脚本就能自己选择 channel 和参数。页面一旦被注入，攻击代码可以把原本只允许打开文件的能力扩展到执行命令、读取任意路径或发送凭据。安全的做法是按业务动作命名方法，固定 channel，在 Main 解析参数并拒绝未知字段。能力桥越窄，页面漏洞能够触达的系统面越小。

通用接口还会破坏审计。代码搜索只能看到很多 `send()`，无法直接判断某个页面究竟拥有多少系统能力；重命名 channel 或修改参数结构时，也容易留下旧调用。窄接口让权限出现在方法名里，例如 `chooseWorkspace()`、`readDocument(id)` 和 `saveDocument(id, content)`。每项能力可以独立测试、记录调用来源，并在产品需求变化时单独撤销。

### 证据提示

- 画面展示危险版与安全版 Preload 的最小 diff；攻击只使用无害测试目录。

## S05 Main 还要验证什么

### 旁白

Main 不能把 Renderer 当成可信后端。它至少要验证发送方对应的窗口和导航状态，限制路径范围，检查参数类型，并为拒绝返回明确错误。导航到外部页面后，原来的 `openDemoFile` 能力是否继续存在，也要由应用策略决定。CSP、禁止不受控导航、最小化权限和沙箱是多层防线；单独打开 `contextIsolation` 不能替代这些检查。

路径能力尤其要防止看似合法的绕行。把相对路径拼到工作区之前要规范化，再确认结果仍位于允许目录；符号链接、大小写差异和编码形式都可能越过只做字符串前缀的检查。发送方验证也不能只看一个可伪造的业务字段，应从 IPC 事件关联到实际 `webContents`，再核对它属于哪个窗口、当前加载哪个来源。

### 证据提示

- 主进程记录接受与拒绝原因；安全策略按目标版本复核。

## S06 回到网页按钮

### 旁白

页面能够读取本地文件，是因为权限断点上有一座窄桥。Context Isolation 分开两个世界，Preload 只公布 `openDemoFile` 这类明确能力，Main 再验证来源和参数，IPC 把结果送回页面。排查时沿着页面 API、channel、Main handler 三个位置收集证据；看到万能接口、未校验路径或把整个 `ipcRenderer` 暴露给页面，就应当立即收窄。窗口关闭后是否退出，则由应用生命周期事件决定：窗口状态与应用状态必须分开记录。

一次完整审计可以从页面反向追踪：列出 `window` 上新增的能力，定位每个 Preload 方法固定使用的 channel，再检查 Main handler 的来源、参数、路径和错误分支。页面只获得完成业务动作所需的最小结果，Preload 不泄露底层传输对象，Main 对所有输入保持怀疑。三层各守一道边界，XSS 才不会直接变成本地代码权限。

### 证据提示

- 结尾给出三处排障入口，不重复场景目录。
