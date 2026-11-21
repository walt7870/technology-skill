# 视觉重制版记录

2026-11-09。状态：`rendered`、`local-only`；完整听审与逐转场检查未完成，未标记 `QA passed`。

- 本版重新设计全部 11 场：代码任务、Agent 环、工具管线、测试反馈、插件插槽、Cordis 服务、配置叠层、会话事件、安全边界和任务回归。示意代码与测试结果不是实测。
- 重新从 37 个 Amphion 原始片段拼接音轨；每份回执均为 `preset_ts-004-cn-neutral-000001` 和 `emilia-v4-emilia2-cbinit-langid-step-00056384-20261026-r1`。时长 233.2 秒。
- 严格时间线检查、HyperFrames 22 点布局检查通过；`check_video.sh` 报 black_segments=0、long_silence_segments=0。
- 输出 1920×1080、H.264、30fps、AAC；motion-showreel 检查的综合响度 -12.6 LUFS、真峰值 -2.2 dBTP。
- 已查看从最终画面导出的 24 格联系表，确认不同场景实际进入成片；未完整观看、试听或逐一审查转场。字幕与动画使用句段边界，不是词级同步。
- 上一版 `voice-amphion-ts004` 曾由错误构建路径触发 Edge TTS，其整集 TS-004 声明不可靠；本版直接从保存的 Amphion 分段重新拼接。
