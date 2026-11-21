# EP05 V2 QA 报告

状态：`QA passed`

- 7 个场景、62 条字幕；严格时间线检查通过，最长行 30 字。
- HyperFrames 严格检查通过：运行时、布局、运动和 86 项文字对比度均无错误或告警。
- 成片：`output/ep05-v2.mp4`，1920x1080、30fps、H.264 + AAC、260.7 秒；黑帧 0 段，长静音 0 段。
- 中点帧：`qa/frames/01-overlap.jpg` 至 `qa/frames/07-results.jpg`；接触表：`qa/contact-sheet.jpg`。
- 人工抽帧复核通过：重叠标签、`if`/`elif`、`and`/`or` 与边界表均为完整全屏内容。
