# Amphion 音色版检查记录

2026-11-08。状态：`rendered`、`local-only`，不是 `QA passed`。

- 音色：`preset_ts-050-cn-neutral-17000001`（Amphion 预设目录中的自然女声）；实际模型：`emilia-v4-emilia2-cbinit-langid-step-00056384-20261026-r1`。
- 接口：`POST /tts-api/v1/audio/speech`，`language=Chinese`、`response_format=wav`、`max_new_tokens=1024`；每段的 `X-Request-ID`、音频时长和模型信息保存在 `assets/audio/segments/*.json`。
- 音频：逐句串行合成，原始音频 24 kHz 单声道 PCM16，混音转为 48 kHz 双声道；最终响度归一化到 -14.2 LUFS，真峰值 -1.4 dBTP。
- 旁白时长：228.4 秒；11 场、37 条字幕 cue；严格短行检查通过。
- HyperFrames `check` 与 `inspect --samples 22` 通过；轨道密度有 2 条 warning。
- `motion-showreel` 的 `inspect qa` 通过：尺寸、帧率、时长、帧数、音频、黑帧、响度和峰值均通过；该工具生成的联系表在 `qa/motion-review-final-sheet.png`。
- 独立 `whisper-cli` 转写覆盖整集主要句段；DeepSeek Harness、Cordis、step、turn 等术语存在识别偏差，尚未完成逐句人工听审。
- 通用视频检查：`black_segments=0`；发现 1 个长静音区间，需人工确认是否为 Amphion 自然停顿或继续调整音频边界。
- 画面沿用上一版流程图工程，未改动内容事实；未执行 DeepSeek Harness 项目代码，未发布。
