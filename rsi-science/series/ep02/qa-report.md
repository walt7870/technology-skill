# EP02 QA 报告

本地 QA 日期：2026-10-05（Asia/Shanghai），当时 `QA passed`、`local-only`。2026-10-07 最新远程状态为 `published`，正式 BV19cHW6LESC 已在 8 集合集中排第 2；远程证据见 `../../publishing/bilibili/series-platform-verification.json`。

上述为 QA 当日状态。2026-10-07 已核验为 `published`，但有重复稿，详见 `production-status.md` 和 `publishing/bilibili/platform-audit-2026-10-07.json`；本报告不证明重复清理或合集绑定完成。

对象：`output/rsi-ep02.mp4`，523.233 秒（8:43.2），SHA256 `8e4a74da8af27b879ebf69292ee94e5a3c050db79eac83c1ceb0d275cf39ad8c`。

| 检查 | 结果 | 证据 |
|---|---|---|
| 严格真实时间线 | 0 警告、0 错误；8 场、160 条字幕 | `assets/data/timeline.json`、`captions.srt`、`check_timeline.py --strict-short-line` |
| HyperFrames check | 通过；运行时、布局、对比度 93/93 | `qa/hyperframes-check.json` |
| HyperFrames inspect | 24 个采样，`ok: true`；14 条为工具信息提示 | `qa/hyperframes-inspect.json` |
| 浏览器专项检查 | 24 状态、160 字幕、23 边界，0 错误 | `qa/browser-layout.json` |
| 独立 ASR | Whisper small 相似度 0.933–0.993；最低 s05 | `qa/audio-asr.json` |
| 编码与长度 | H.264 High、yuv420p、1920×1080、30fps；AAC 双声道 48kHz；时长差小于 0.1 秒 | `qa/ffprobe.json`、`qa/final-media.json` |
| 黑帧 | 0 段 | `qa/black-detect.txt` |
| 长静音 | 0 段，阈值 -45dB、持续 1.5 秒 | `qa/silence-volume.txt` |
| 音画同步 | 5 个全片采样点偏移 0ms，相关系数 0.99921–0.99985 | `qa/final-media.json` |
| 抽帧复核 | 24 个状态、8 个场景中点、69 个转场帧；编码参考帧最大平均绝对差 3.0267/255 | `qa/final-media.json`、`qa/visual-contact-*.jpg` |

内容边界：四类改动对象、工具层示例和闭环是解释性机制；没有把 EP02 表述为 RSI 实验复现，也没有声称完成真实小白试看片。
