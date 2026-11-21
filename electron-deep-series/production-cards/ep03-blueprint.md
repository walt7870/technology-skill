# EP03 网页按钮怎样安全读取本地文件

状态：`planned`
目标时长：12–14 分钟

## 观众带走什么

能实现 `Renderer → Preload → IPC → Main → dialog/fs` 的最小能力链，理解 Context Isolation 的两个 JavaScript 世界，并能识别“直接暴露整个 ipcRenderer”为什么危险。

## 开场旁白草案

> Renderer 里的“打开文件”按钮不能直接 `require('fs')`，这是刻意留下的权限断点。可如果 Preload 把一个通用 `send(channel, payload)` 原样交给页面，一次 XSS 就可能获得任意本地能力。安全链路只看三件事：页面能调用哪些方法、IPC 两端怎样校验，以及 Main 如何确认消息来自可信页面。

## 场景卡

| 场 | 只回答的问题 | 具体内容 | 画面与证据 |
|---|---|---|---|
| 01 | Renderer 为什么没有 Node.js 权限 | 对照 Web 世界、Preload 隔离世界和 Main 的能力范围 | 三泳道权限图；实际 `typeof require` 结果 |
| 02 | Context Isolation 隔离了什么 | Preload 与页面拿到不同的 `window`；`contextBridge` 复制/代理有限能力 | 两段最小代码与控制台结果 |
| 03 | “打开文件”怎样走完一次请求响应 | `openFile()` → `ipcRenderer.invoke` → `ipcMain.handle` → `dialog`/读取 → 结构化返回 | 消息时序图与真实 channel 日志 |
| 04 | 为什么通用 IPC 暴露会扩大攻击面 | 注入脚本调用危险通用 channel；改成一方法一能力、参数白名单后被拒绝 | 红队前后对照，使用无害测试目录 |
| 05 | Main 还要校验什么 | 校验 payload、调用来源、当前窗口/导航状态，避免把 Renderer 当可信后端 | 校验函数、拒绝日志、错误返回契约 |

## 实验与素材

- `window.deskLab.openFile()` 的 TypeScript 类型定义。
- 安全版与危险版 Preload 的最小 diff。
- XSS 只读取专门测试文件，不接触真实个人数据。
- 同步 IPC 阻塞演示只做短时可控实验，并说明为何不用。

## 结尾旁白草案

> 页面能打开本地文件，不是因为 Electron 取消了浏览器安全，而是因为我们在权限断点上搭了一座窄桥。Context Isolation 分开两个世界，Preload 只公布 `openFile` 这类明确能力，Main 再验证参数和来源。排查这条链时依次看页面 API、IPC channel 和 Main handler；任何一个“万能接口”，都在把 XSS 的影响面向操作系统放大。

## 事实复核与不展开项

- 使用当前 Electron 官方安全建议复核 sender/navigation 校验方式。
- 不暗示启用 `contextIsolation` 就自动安全；必须展示错误暴露仍然危险。
- CSP、权限请求与 Fuses 在 EP08 集中讲。
