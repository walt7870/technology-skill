# EP12 V2 QA 报告

状态：`QA passed`

- 7 个场景、58 条字幕；严格时间线检查通过，最长行 30 字。
- HyperFrames 严格检查通过：运行时、布局、运动和 75 项文字对比度均无错误或告警。
- 成片：`output/ep12-v2.mp4`，1920x1080、30fps、H.264 + AAC、241.00 秒；黑帧 0 段，长静音 0 段。
- 中点帧：`qa/frames/01-wall.jpg` 至 `qa/frames/07-ending.jpg`；接触表：`qa/contact-sheet.jpg`。
- 抽帧复核通过：JSON 层级、dict/list 路径、默认值、业务字段与响应状态分层均为完整全屏内容。
