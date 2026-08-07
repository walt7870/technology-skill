# EP01 试播样片 QA 报告

更新时间：2026-08-02 22:28 CST

## 产物

- 音色：`en-US-BrianMultilingualNeural`，Male，Sincere / Calm / Approachable
- 发音策略：英文技术词保持英文读音，尤其是 `Python`、`AI`、`Web`
- 配音文本：`assets/audio/sample-narration.txt`
- 音频：`assets/audio/narration.wav`
- 字幕：`assets/audio/narration.srt`
- 时间线：`assets/data/timeline.json`
- 视频：`output/ep01-sample.mp4`
- 抽帧总览：`qa/contact-sheet.jpg`

## 检查结果

- 时间线检查：passed
- 字幕最大长度：24 字符
- HyperFrames check：passed
- HyperFrames inspect：passed
- 视频编码：H.264，1920x1080，30fps
- 音频编码：AAC，48kHz，双声道
- 视频时长：71.552 秒
- 黑屏检测：`black_segments=0`
- 长静音检测：`long_silence_segments=0`

## 内容边界

这是约 72 秒本地 draft 样片，用来验证新版开场、稳定知识类男声、英文技术词读音、字幕节奏和视觉风格。它不是完整 EP01，也未发布。
