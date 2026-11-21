# EP02 生产状态

更新时间：2026-10-07（Asia/Shanghai）。

当前状态：`QA passed`、`published`；正式稿 `BV19cHW6LESC` 已绑定合集 `9235646`，顺序第 2；当前完整 8 集 EP01→EP08 成员和顺序已核验。仍有一条重复稿 `BV1dcHW6LEck` 公开，`BV1XwHW6yE13` 已为“已删除”，本次没有执行该删除。

- 8 场正式旁白，Edge `zh-CN-YunyangNeural`，真实 WordBoundary 字幕 160 条。
- 真实音频与时间线时长 523.208 秒，字幕最长 32 字。
- HyperFrames 0.7.54 check/inspect 通过，浏览器状态检查 24 个语义状态、160 条字幕、23 个边界，0 错误。
- 成片 `output/rsi-ep02.mp4`：523.233 秒、1920×1080、30fps、H.264 High、yuv420p、AAC 双声道 48kHz。
- 最终媒体 QA：黑帧 0 段，阈值 -45dB 且持续 1.5 秒以上的长静音 0 段，5 个全片音画采样点偏移 0ms。
- 独立 Whisper small ASR 相似度：0.933–0.993；最低场为 s05，未发现整句遗漏，差异已保留在 `qa/audio-asr.json`。
- 24 个编码状态与浏览器参考帧平均绝对差均小于 5/255；8 个场景中点和 69 个转场帧已抽取。
- 2026-10-07 早期 CLI 核验：账号「薛定牛」UID 181407346；3 条 EP02 均为“开放浏览”，公开 API 的标题、BV 和 UP 主匹配，ptime 为 2026-10-06 20:30（Asia/Shanghai）。
- 保留目标：`BV19cHW6LESC`。用户确认删除的重复稿：`BV1dcHW6LEck`、`BV1XwHW6yE13`。
- 早期删除 `BV1dcHW6LEck` 时，平台返回 `340022：验证码错误`；立即停止，未尝试第二条删除，当时两条均仍公开。
- 同日后续核验 `BV1XwHW6yE13` 已为 `state=-100`，没有将外部变化归功于此前失败请求。CLI 按明确指定的正式 aid/BV 绑定 EP02，核验合集成员数 2、顺序正确；旧 EP02 专用脚本的“必须只剩一条才绑定”条件已由系列级正式 ID 核验替代。
- 最新证据：`../../publishing/bilibili/series-platform-verification.json`；后续成员变化以该系列级核验为准。
- 平台证据：`publishing/bilibili/platform-audit-2026-10-07.json`；删除响应：`publishing/bilibili/duplicate-cleanup-attempt-2026-10-07.json`。
