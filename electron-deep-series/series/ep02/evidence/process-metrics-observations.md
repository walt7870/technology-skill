# EP02 进程树实验记录

运行命令：`DESKLAB_SMOKE=1 ./node_modules/.bin/electron .`

2026-08-09，Electron 43.3.0，macOS arm64，单窗口 DeskLab：

```json
{"event":"process-metrics-observed","pid":76631,"processMetrics":[{"type":"Browser","pid":76631,"cpuPercent":0,"workingSetSizeKb":148944},{"type":"GPU","pid":76632,"cpuPercent":0,"workingSetSizeKb":67264},{"type":"Utility","pid":76633,"cpuPercent":0,"workingSetSizeKb":45248},{"type":"Tab","pid":76634,"cpuPercent":0,"workingSetSizeKb":100256}]}
```

`app.getAppMetrics()` 返回的是本次运行中可见的子进程快照。进程类型、PID 和内存属于当前机器、版本和时刻，不外推成固定数量；EP02 用它解释职责与隔离范围。
