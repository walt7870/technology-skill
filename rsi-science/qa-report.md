# RSI 成片 QA 报告

本地 QA 日期：2026-10-03，当时 `QA passed`、`local-only`。2026-10-07 最新远程状态为 `published`；系列 8 集、日更定时和合集证据见 `publishing/bilibili/series-platform-verification.json`，后六集 QA 见 `series-qa-report.md`。

对象：`output/rsi-science.mp4`，1143.2 秒（19:03.2），77,193,551 字节。
SHA256：`b625891828fd2609008a0261acf68726a6f8e42abb0c35e559b63dcfd73b8b01`。

## 内容与理解覆盖

逐场正式旁白已复核，覆盖定义、研究动机、模型与系统分层、一轮验收、两轮回流、分角色使用、代表性研究、影响与失效边界。第二场先给系统地图，具体例子解释“上轮改进怎样参与下轮改进”。采用本仓库 JPA 和 AI 编程科普的层次区分、具体行为和证据边界经验。

一手资料实际读取范围和逐场判断见 `research/content-review.md`。DGM 数字只用于论文所选 200 道 SWE-bench Verified 任务，20% 至最佳发现版本 50%；基础模型冻结、外部搜索流程固定。Self-Refine 用于答案修订对照；AlphaEvolve 用于可自动评测的程序优化路线。两轮文件工具案例标明机制示意，没有声称实验复现。产业影响采用条件推演，没有声称已经实现通用 RSI 或智能爆炸。

从内容覆盖角度，已提供零基础观众建立概念地图和判断证据所需的解释；不等于掌握研究实现或证明所有观众都能理解。没有真实零基础试看片，不能将覆盖复核表述为观众测试通过。

## 检查结果

| 检查 | 实际结果 | 证据 |
|---|---|---|
| 严格真实时间线 | 0 警告、0 错误；16 场、358 条字幕 | `assets/data/timeline.json`、`captions.srt`；pipeline 的 `check_timeline.py --strict-short-line` |
| 脚本与字幕 | 去标点后完整一致，最长字幕 32 字；真实 WordBoundary | `qa/audio-review.md`、`tools/build_audio.py` |
| 独立语音识别 | Whisper small 16 场，差异逐场审阅；无整句遗漏或截断 | `qa/audio-asr.json`、`qa/audio-review.md` |
| HyperFrames 0.7.54 check | 运行时、布局与对比度通过；1 条维护提示 | `qa/hyperframes-check.json` |
| HyperFrames inspect | 48 次采样、0 问题 | `qa/hyperframes-inspect.json` |
| 浏览器专项检查 | 48 状态、358 字幕、47 边界，0 异常 | `qa/browser-layout.json` |
| 编码与长度 | H.264 High、yuv420p、1920×1080、30fps；AAC 双声道 48kHz；时长与时间线差小于 0.1 秒 | `qa/ffprobe.json`、`qa/final-media.json` |
| 黑帧 | 0 段；blackdetect 持续阈值 0.15 秒、像素阈值 0.02 | `qa/black-detect.txt` |
| 长静音 | 0 段；阈值 -45dB、持续 1.5 秒 | `qa/silence-volume.txt` |
| 最终响度 | -18.16 LUFS，真峰值 -1.20 dBTP，LRA 3.20；未削波 | `qa/final-loudness.txt` |
| 音轨时间一致性 | 5、280、570、850、1100 秒处母带及最终音轨偏移均 0ms；最终相关系数最低 0.99850 | `qa/final-media.json` |
| 最终目视复核 | 48 状态、16 场景中点、47 转场共 141 帧及关键原图通过 | `qa/visual-review.md` 与联系表 |
| 编码画面一致性 | 48 组全部通过，最大平均绝对差 3.5422/255，门限 5/255 | `qa/final-media.json` |

## 检查边界

HyperFrames 生成 HTML 414 行触发 `composition_file_too_large`；源数据与构建代码已经分离，此维护提示不涉及播放缺陷。check 内置 motion 未启用；旧技能目录中的 animation-map helper 不存在，调用失败，没有将其记录为通过。动效检查使用浏览器边界检查与最终编码转场抽帧目视复核。

音频复核采用独立机器听写差异审阅、真实词时间线、响度与信号检查，没有人工全片听感验收；ASR 原始文字相似度 94.86%–100% 不是声音质量评分。内容证据覆盖所用声明，未进行截至当日全部研究的系统综述。本地 QA 当时未上传、排期或发布；后续远程事实由发布报告单独确认。
