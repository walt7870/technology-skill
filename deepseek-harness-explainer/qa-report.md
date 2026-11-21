# 试片检查记录

2026-11-08。状态：`rendered`、`local-only`，不是 `QA passed`。

- 文件：`output/deepseek-harness.mp4`；时长 215.787 秒；1920×1080、H.264、30 fps，AAC 双声道 48 kHz。
- 音频：Edge TTS `zh-CN-YunyangNeural`、rate +2%、pitch +0Hz；11 段及服务返回的 SRT 保留在 `assets/audio/`。无背景音乐和音效。
- 时间线：11 场、37 条字幕，严格短行检查通过；字幕行在真实 cue 内断行，未按字数推算时间。
- HyperFrames 0.7.54：`check` 通过，2 条轨道元素密度警告；`inspect --samples 22` 通过。
- `check_video.sh`：black_segments=0，long_silence_segments=0。
- 从最终 MP4 提取 11 场中点并检查 `qa/contact-sheet.jpg`；首轮发现箭头提前出现，已修复并重新导出，最终联系表未见该问题。
- 限制：未完整观看及试听、未逐一复核所有场景转场，未做独立 ASR 比对。统一流程图版式较重复；长语音 cue 会让部分图形节点出现偏晚，画面密度及语音同步值得后续人工审听调整。
- 内容以固定版本官方 README、架构和安全说明为依据，示例任务未实际执行。发布前需要重新核对产品版本及功能。
