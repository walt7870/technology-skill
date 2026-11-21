# TS-004 音色版检查记录

2026-11-08。状态：`rendered`、`local-only`。2026-11-09 纠正：此版构建曾触发旧 Edge 配音路径，整集使用同一 Amphion 音色的声明不可靠；请使用 `../visual-v2/` 的重拼版本。

- 推荐音色：`preset_ts-004-cn-neutral-000001`（Amphion 预设目录，TS-004）；选择依据是同一技术试听段的实际合成、独立转写和节奏比较。
- 实际模型：`emilia-v4-emilia2-cbinit-langid-step-00056384-20261026-r1`；逐句串行合成，元数据保存在 `assets/audio/segments/*.json`。
- 旁白时长：221.4 秒；11 场、35 条字幕 cue；严格短行检查通过。
- `motion-showreel` `inspect qa`：尺寸、30fps、时长、帧数、音频、黑帧、响度（-14.8 LUFS）和真峰值（-2 dBTP）均通过；联系表见 `qa/ts004-final-review-sheet.png`。
- HyperFrames `check`、22 点 inspect 及技术视频检查通过；轨道密度提示 2 条 warning。
- 独立转写覆盖主要句段；英文产品名和术语仍建议人工试听确认。静音区间与中文讲解中的自然停顿已保留，尚未完成完整听审。
- 未执行 DeepSeek Harness 项目代码，未发布。
