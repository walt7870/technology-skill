# EP02 正式试播 QA 报告

更新时间：2026-08-07 CST

## 产物

- 视频：`output/ep02-full.mp4`
- 音频：`assets/audio/narration.wav`
- 配音稿：`assets/audio/narration-source.md`
- 时间线：`assets/data/timeline.json`
- 抽帧总览：`qa/contact-sheet.jpg`

## 正式规格

- 目标时长：4-6 分钟
- 实际时长：269.312 秒，约 4 分 29 秒
- 发音策略：本集沿用并发系列同款中文男声 `zh-CN-YunjianNeural`，`rate=-8%`，`pitch=-10Hz`；TTS 文本、字幕和画面都直接保留 `Python`，不做同音字替换，不拼接英文发音人。
- 状态：rendered，technical QA passed，local-only。

## 检查结果

- 时间线检查：passed
- 字幕最大长度：24 字符
- HyperFrames check：passed
- HyperFrames inspect：passed
- 视频编码：H.264，1920x1080，30fps
- 音频编码：AAC，48kHz，双声道
- 黑屏检测：`black_segments=0`
- 长静音检测：`long_silence_segments=0`
- 抽帧检查：10 个场景中点抽帧正常，未见空白画面或明显遮挡。

## 注意

这版已经回到并发系列的参考声线，现阶段可直接作为 EP02 样片基线继续推进后续集数。
