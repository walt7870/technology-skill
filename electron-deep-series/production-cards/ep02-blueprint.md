# EP02 一个窗口为什么带出一串进程

状态：`planned`
目标时长：11–13 分钟

## 观众带走什么

能区分 Main、Renderer、GPU 与 Utility Process 的职责，理解崩溃隔离与资源成本来自同一个多进程设计，并知道哪些工作不能堵在 Main。

## 开场旁白草案

> DeskLab 只开了一个窗口，系统监视器里却出现 Main、Renderer、GPU 和辅助进程。更反常的是：让页面死循环，窗口会卡；让 Main 同步算十秒，菜单、窗口创建和 IPC 都跟着停。要解释这种差别，得看三个技术点：进程是谁创建的、各自控制什么，以及阻塞如何穿过应用边界。

## 场景卡

| 场 | 只回答的问题 | 具体内容 | 画面与证据 |
|---|---|---|---|
| 01 | Chromium 为什么选择多进程 | 从单进程故障扩散引出 Browser/Main 控制进程与 Renderer 隔离 | 两次崩溃实验，不做纯历史讲述 |
| 02 | Main 为什么像控制塔 | 窗口、应用生命周期、原生菜单和多数特权 API 都由 Main 协调 | Main 事件流与 UI 行为同步高亮 |
| 03 | 一个窗口是否永远等于一个 Renderer | `BrowserWindow`/Web 内容通常对应独立 Renderer；解释 WebContents 与进程的关系和边界 | `webContents.getOSProcessId()` 与进程树对应 |
| 04 | GPU 和 Utility Process 解决什么 | GPU 负责图形相关工作；Utility Process 承接 CPU 密集或不宜放在 Main 的 Node 任务 | 把索引任务从 Main 移到 Utility 的调用链 |
| 05 | 多进程的代价怎样测 | 比较新开窗口、Renderer 崩溃、Main 阻塞时的内存、响应和影响范围 | 同机同版本实测表；记录 P50，不宣称通用数字 |

## 实验与素材

- Renderer `while(true)` 与 Main 同步 CPU 循环两个受控故障。
- `render-process-gone`、`child-process-gone` 等事件日志按项目版本核验。
- 进程 PID、类型、窗口 ID、WebContents ID 对照表。
- Utility Process 执行 Markdown 索引前后交互响应录像。

## 结尾旁白草案

> 一个窗口背后的进程不是重复劳动。Renderer 把页面故障限制在窗口附近，GPU 和 Utility 把专门工作拆出去，Main 留在中间维护应用秩序。代价是每个进程都有启动和内存成本。排查时先问“哪一个 PID 卡住、谁在等谁”，而不是只看任务管理器里 Electron 进程多不多。

## 事实复核与不展开项

- Renderer 数量必须按实际 WebContents 和当前版本观察，不说“严格一窗一进程”。
- GPU/Utility 的具体进程名与数量以实验机为准。
- 本集不展开进程间接口设计，留给 EP03。
