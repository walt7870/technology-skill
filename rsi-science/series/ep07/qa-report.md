# EP07 QA 报告

2026-10-07T07:13:35.944Z：本地 QA passed（当时 local-only）。 最新平台状态 scheduled / 通过审核，等待发布；BV1WFpM6REUZ，2026-10-12 20:30（Asia/Shanghai）原生定时；远程证据见 ../../publishing/bilibili/series-platform-verification.json。

- 6 场、18 语义画面状态、122 条真实 WordBoundary 字幕；时间线 strict-short-line 无警告或错误。
- HyperFrames 0.7.54 check 与 24 点 inspect 通过；瞬时交叉淡化提示已结合转场图复核。浏览器逐字幕、逐状态与边界检查通过。
- 最终成片 428.928 秒，1920×1080、30fps、H.264 yuv420p、AAC 48kHz 双声道；黑帧 0，长静音 0（-45dB / 1.5s）。
- 母带 5 点偏移均为 0ms；编码音轨 5 点偏移 21.3125/21.3125/21.3125/21.3125/21.3125ms，小于 1 帧。
- 独立 Whisper small 6 场全部完成，相似度 0.9481–0.9871；差异审阅无整句遗漏。
- 最终编码 18 状态与参考帧平均绝对像素差最大 3.0262/255，低于 5 门限；复核 6 场中点、51 转场帧、开头与封面。
- SHA256：eb88d00b38b907ceea7851c3f4d52809cc95102c71921b309b851927ee3ebc9a

证据：qa/final-media.json、browser-layout.json、audio-asr.json、manual-review.json 与最终联系表。内容事实见 ../../research/remaining-content-review.md。未人工全片试听，未执行真实观众试看片或论文复现，不声称这些完成。远程状态以系列 publishing/bilibili/series-platform-verification.json 为准。
