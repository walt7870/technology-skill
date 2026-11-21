# EP10 performance observations

环境：DeskLab，Electron 43.3.0，Chromium 150.0.7871.212，Node 24.18.1，macOS arm64，1120×720，2026-08-09。

一次 smoke 运行的事件时间：`app-ready-event` 59.290 ms，`create-window-start` 59.403 ms，`window-ready-to-show` 266.541 ms，`renderer-dom-ready` 266.637 ms，`renderer-finish-load` 267.767 ms。该次 Browser PID 62770，GPU 62772，Utility 62773，Tab 62774。

该次 `app.getAppMetrics()` 工作集快照为 Browser 149,392 KB、GPU 67,728 KB、Utility 45,248 KB、Tab 102,464 KB。数字只描述这次机器、版本、窗口和采样时刻，不作为通用 Electron 内存基准；后续性能实验按冷/热启动、窗口数量和同一文件重复采样。
