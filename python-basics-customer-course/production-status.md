# 制作状态

更新时间：2026-08-19 CST

## 当前目标

Python 基础客户教程已完成 27 集 V2 本地学习闭环。EP00 课程总览、EP01-EP24 基础到交付主线、EP25 类与对象、EP26 全课程总结与第一项目路线均已生成、渲染和 QA。每集包含独立口播脚本、全屏分镜、视频数据、TTS 音频、SRT 字幕、语义时间线、HyperFrames 工程和 H.264/AAC MP4。

2026-08-09 起，原 EP05-EP24 的批量脚本不再作为对外内容基线：其叙述结构和画面模板重复度过高。新版创作在 `series-v2/` 中完成，采用统一全屏视觉体系和逐集独立叙事；EP01-EP24 V2 已完成统一男声重建、首尾基调重构和本地检查。

## 已完成

| 类别 | 范围 | 文件 |
| --- | --- | --- |
| 一期完整规划 | EP01-EP24 | `series-plan.md` |
| 覆盖矩阵 | EP01-EP24 | `coverage-matrix.md` |
| 分集制作卡 | EP01-EP24 | `episode-cards.md` |
| 图文协同规划 | EP01-EP24 | `blog-video-plan.md` |
| 口播脚本 | EP01-EP24 | `series/ep01/script.md` 到 `series/ep24/script.md` |
| 分镜与画面设计 | EP01-EP24 | `series/ep01/storyboard.md` 到 `series/ep24/storyboard.md` |
| 视频数据草案 | EP01-EP24 | `series/ep01/video-data.mjs` 到 `series/ep24/video-data.mjs` |
| 配套文章 | EP01-EP24 | `articles/01-*.md` 到 `articles/24-*.md` |
| 示例代码 | EP01-EP24 | `examples/ep01/` 到 `examples/ep24/` |
| 本地校验报告 | EP01-EP24 | `series-qa-report.md` |
| 生成工具 | EP05-EP24 | `tools/generate-ep05-ep24-text-packages.mjs` |
| 视频生成工具 | EP01-EP24 | `tools/build-video-assets.mjs` |
| TTS 音频与字幕 | EP01-EP24 | `series/epXX/assets/audio/` |
| 语义时间线 | EP01-EP24 | `series/epXX/assets/data/timeline.json` |
| HyperFrames 工程 | EP01-EP24 | `series/epXX/index.html` 与 `series/epXX/hyperframes.json` |
| MP4 草稿视频 | EP01-EP24 | `series/epXX/output/epXX.mp4` |
| 视频 QA 记录 | EP01-EP24 | `video-qa.log` 与 `series/epXX/qa/` |
| V2 终版成片 | EP01-EP24 | `series-v2/epXX/output/epXX-v2.mp4` |
| V2 逐集 QA | EP01-EP24 | `series-v2/epXX/qa/report.md` 与 `qa/contact-sheet.jpg` |
| V2 新增课程节点 | EP00、EP25、EP26 | `series-v2/ep00/`、`series-v2/ep25/`、`series-v2/ep26/` |
| 27 集课程架构 | EP00-EP26 | `series-v2/course-architecture.md` |
| 视觉抽帧总览 | EP01-EP24 | `qa/visual-sample/latest-contact-sheet.jpg` |
| 已发布博客 | 课程导读 + EP01-EP24 | `publishing/blog-jd/publish-report-2026-08-09.md` |
| 博客内容整理 | EP00、EP25、EP26 与 27 集导读路径 | `/Users/niu/project/blog/docs/docs/devlanguage/python/basics-series/` |

## 未完成

- B 站上传、定时发布与合集绑定已完成；公开视频上线结果待对应发布时间后核验。

## 博客发布状态

博客已发布到 JD 服务器，并完成公开 HTTPS 地址与代表性页面内容核验。核验证据见 `publishing/blog-jd/publish-report-2026-08-09.md`。

2026-08-15 已在本地博客源补齐 EP00、EP25、EP26，并将导读更新为 27 集路线；这些变更尚未重新部署或做线上 URL 核验，不能表述为已发布。

## 状态表述

当前可表述为：V2 全 27 集均已生成统一男声的 MP4，完成时间线、HyperFrames、编码/黑帧/静音检查；每集开头明确技术点，中段给出解释与例子，结尾独立总结；27 集已通过 B 站 CLI 投稿并设置定时发布时间，合集已创建并核验 27 集成员。配套博客已发布并完成核验。

不能表述为：27 集已经全部公开上线，或已完成逐秒完整审片。
