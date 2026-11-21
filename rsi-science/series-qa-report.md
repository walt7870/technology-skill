# RSI EP03–EP08 系列 QA

2026-10-07（Asia/Shanghai）：六集全部 `QA passed`。远程发布状态由 `publishing/bilibili/series-platform-verification.json` 单独确认。

| 集数 | 最终时长（秒） | 真实字幕数 | 编码与画面 QA |
|---|---:|---:|---|
| EP03 | 430.251 | 126 | 通过 |
| EP04 | 424.725 | 129 | 通过 |
| EP05 | 420.333 | 119 | 通过 |
| EP06 | 407.595 | 115 | 通过 |
| EP07 | 428.928 | 122 | 通过 |
| EP08 | 407.808 | 122 | 通过 |

合计 2519.640 秒（41 分 59.64 秒）、36 场、108 个语义画面状态、733 条真实 Edge WordBoundary 字幕。每集沿用 HyperFrames 0.7.54、Edge zh-CN-YunyangNeural 配音及已有模板。

每集严格时间线检查、HyperFrames check 和 24 点 inspect、浏览器逐状态/字幕/边界检查均通过。最终视频为 H.264 yuv420p、1920×1080、30fps，AAC 48kHz 双声道；黑帧和长静音均为 0 段。18 个编码状态与浏览器参考帧的平均绝对像素差均小于 5/255；6 个场景中点、51 个转场前/中/后抽帧、开头和封面已逐集目视检查。交叉淡化会短暂显示前后内容，稳定状态未见裁切或遮挡。

母带前后 5 点偏移均为 0ms；最终 AAC 音轨 5 点偏移均约 21.3125ms，小于一帧。独立 Whisper small 已完成全部 36 场，逐集最低相似度为 0.953、0.9358、0.9369、0.9593、0.9481、0.9408；差异已审阅，主要为同音、专名和数字表示，未发现整句遗漏或场景截断。

内容事实复核见 `research/remaining-content-review.md`：教学案例、假设算例、条件推演及虚构消息均标明范围；Self-Refine、AlphaEvolve、DGM 不互相替代，也不把局部改进直接外推为 AGI 或持续加速。

各集 `series/epNN/qa-report.md` 与 `qa/{final-media,browser-layout,audio-asr,manual-review}.json` 保存媒体指纹和检查证据。未进行人工全片试听、真实小白试看片或独立论文复现，不声称这些已完成。
