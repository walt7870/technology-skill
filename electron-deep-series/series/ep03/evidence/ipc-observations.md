# EP03 IPC 安全链路实验记录

运行命令：`DESKLAB_SMOKE=1 ./node_modules/.bin/electron .`

Renderer 只调用 `window.deskLab.openDemoFile()`；Preload 通过 `contextBridge` 暴露这一项能力，Main 只接受 `file://` 发送方并读取固定测试文件：

```text
ipc-request-accepted  channel=desklab:read-demo-file
ipc-response-sent    channel=desklab:read-demo-file bytes=85
smoke-ipc-observed   demoFileText=# DeskLab IPC fixture …
```

当前实现没有把 `ipcRenderer` 或通用 `send(channel, payload)` 交给页面。拒绝路径、参数白名单和真实 `dialog` 交互将在 EP03 的安全对照实验中补齐；这里先固定最小能力桥的可运行基线。
