# 交付报告

## V2 当前交付（2026-08-09）

EP01–EP24 V2 已全部完成高质量本地成片与逐集 QA。成片位于 `series-v2/epXX/output/epXX-v2.mp4`，逐集证据位于 `series-v2/epXX/qa/report.md` 和 `series-v2/epXX/qa/contact-sheet.jpg`。全期总时长约 87 分 30 秒；视频状态为 `local-only`。

## 已交付

Python 基础客户教程一整期 24 集本地制作包与 draft 视频已完成。每集包含：

- `script.md`：口播脚本。
- `storyboard.md`：分镜与画面设计。
- `video-data.mjs`：视频数据草案。
- `assets/audio/`：TTS 音频、WAV 合成音频、SRT 字幕。
- `assets/data/timeline.json`：由 SRT 对齐得到的语义时间线。
- `index.html` 与 `hyperframes.json`：HyperFrames 视频工程。
- `output/epXX.mp4`：本地 draft MP4 视频。
- `articles/*.md`：配套文章。
- `examples/epXX/`：可运行示例代码或数据。
- `production-cards/epXX.md`：制作卡。

## 入口

- 课程说明：`README.md`
- 全期规划：`series-plan.md`
- 覆盖矩阵：`coverage-matrix.md`
- 图文协同：`blog-video-plan.md`
- 制作状态：`production-status.md`
- 校验报告：`series-qa-report.md`
- 视频清单：`video-output-manifest.md`
- 视频生成工具：`tools/build-video-assets.mjs`
- 视频输出：`series/epXX/output/epXX.mp4`
- 视觉抽样总览：`qa/visual-sample/latest-contact-sheet.jpg`

## 当前边界

旧版 `series/epXX/` 交付仍保留作技术记录；当前对外质量基线为已完成 QA 的 `series-v2/`。当前不包含平台压制参数、封面制作或视频平台发布动作。

新版视频已完成逐集独立口播、全屏画面设计、音频、时间线、成片和抽帧复核。

## 博客发布

课程配套博客已发布到 JD 服务器，包含课程导读和 EP01-EP24 共 25 个页面。公开入口与核验证据见 `publishing/blog-jd/publish-report-2026-08-09.md`。

- 课程导读：<https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/index.html>
- 代表性章节：<https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/05-customer-rules-if.html>

该发布只覆盖博客；视频仍保持 `local-only`。
