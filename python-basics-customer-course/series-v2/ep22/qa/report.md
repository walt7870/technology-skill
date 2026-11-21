# EP22 V2 QA 报告

状态：`QA passed`

- 7 个场景、55 条字幕；严格时间线检查通过，最长行 30 字。
- HyperFrames 严格检查通过：运行时、布局、运动和 70 项文字对比度均无错误或告警。
- 成片：`output/ep22-v2.mp4`，1920x1080、30fps、H.264 + AAC、242.77 秒；黑帧 0 段，长静音 0 段。
- 中点帧：`qa/frames/01-map.jpg` 至 `qa/frames/07-ending.jpg`；接触表：`qa/contact-sheet.jpg`。
- 抽帧复核通过：输入输出目录、glob 排序、来源命名、读写循环、幂等策略、汇总报告和收口流程均为完整全屏内容。
