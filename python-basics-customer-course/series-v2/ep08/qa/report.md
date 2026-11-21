# EP08 V2 QA 报告

状态：`QA passed`

- 7 个场景、64 条字幕；严格时间线检查通过，最长行 30 字。
- HyperFrames 严格检查通过：运行时、布局、运动和 90 项文字对比度均无错误或告警。
- 成片：`output/ep08-v2.mp4`，1920x1080、30fps、H.264 + AAC、263.47 秒；黑帧 0 段，长静音 0 段。
- 中点帧：`qa/frames/01-opening.jpg` 至 `qa/frames/07-result.jpg`；接触表：`qa/contact-sheet.jpg`。
- 抽帧复核通过：文本解析、金额转换、日期差、缺失/异常分支与浮点边界均为完整全屏内容。
