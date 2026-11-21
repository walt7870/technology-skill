# 视频输出清单

> 当前对外质量基线已切换为 `series-v2/`；本文件下方的 `series/` 表格保留作旧版历史清单。

## V2 清单（2026-08-15）

- 范围：EP00–EP26；状态：高质量本地成片、逐集 QA 通过、`local-only`。
- 输出：`series-v2/epXX/output/epXX-v2.mp4`。
- QA 证据：`series-v2/epXX/qa/report.md`、`series-v2/epXX/qa/contact-sheet.jpg`。
- 统一规格：H.264 1920x1080 30fps，AAC 48kHz 双声道；全期总时长 6920.812 秒（约 115 分 20.8 秒）。

更新时间：2026-08-15 CST

## 范围

- 课程：Python 基础客户教程：从会运行到能交付
- 范围：EP01-EP24
- 状态：本地 draft 视频已生成；自动视频 QA 通过；local-only
- 输出规格：MP4，H.264，1920x1080，30fps，AAC 48kHz
- 总时长：约 78 分 33 秒

## 输出列表

| 集数 | 时长 | 文件大小 | 输出文件 | 自动 QA |
| --- | ---: | ---: | --- | --- |
| EP01 | 3:56 | 10.3 MB | `series/ep01/output/ep01.mp4` | passed |
| EP02 | 3:00 | 7.8 MB | `series/ep02/output/ep02.mp4` | passed |
| EP03 | 2:49 | 7.4 MB | `series/ep03/output/ep03.mp4` | passed |
| EP04 | 2:52 | 7.6 MB | `series/ep04/output/ep04.mp4` | passed |
| EP05 | 3:10 | 8.2 MB | `series/ep05/output/ep05.mp4` | passed |
| EP06 | 3:09 | 8.0 MB | `series/ep06/output/ep06.mp4` | passed |
| EP07 | 3:20 | 8.4 MB | `series/ep07/output/ep07.mp4` | passed |
| EP08 | 3:17 | 8.3 MB | `series/ep08/output/ep08.mp4` | passed |
| EP09 | 3:29 | 8.7 MB | `series/ep09/output/ep09.mp4` | passed |
| EP10 | 3:23 | 8.5 MB | `series/ep10/output/ep10.mp4` | passed |
| EP11 | 3:19 | 8.1 MB | `series/ep11/output/ep11.mp4` | passed |
| EP12 | 3:23 | 8.5 MB | `series/ep12/output/ep12.mp4` | passed |
| EP13 | 3:14 | 8.3 MB | `series/ep13/output/ep13.mp4` | passed |
| EP14 | 3:11 | 8.1 MB | `series/ep14/output/ep14.mp4` | passed |
| EP15 | 3:19 | 8.5 MB | `series/ep15/output/ep15.mp4` | passed |
| EP16 | 3:25 | 8.7 MB | `series/ep16/output/ep16.mp4` | passed |
| EP17 | 3:15 | 8.0 MB | `series/ep17/output/ep17.mp4` | passed |
| EP18 | 3:18 | 8.3 MB | `series/ep18/output/ep18.mp4` | passed |
| EP19 | 3:08 | 8.0 MB | `series/ep19/output/ep19.mp4` | passed |
| EP20 | 3:11 | 8.0 MB | `series/ep20/output/ep20.mp4` | passed |
| EP21 | 3:31 | 8.7 MB | `series/ep21/output/ep21.mp4` | passed |
| EP22 | 3:21 | 8.4 MB | `series/ep22/output/ep22.mp4` | passed |
| EP23 | 3:18 | 8.1 MB | `series/ep23/output/ep23.mp4` | passed |
| EP24 | 3:15 | 8.2 MB | `series/ep24/output/ep24.mp4` | passed |

## QA 证据

- 工程检查：`qa-generation.log`
- 视频检查：`video-qa.log`
- 分集媒体流：`series/epXX/qa/ffprobe.json`
- 分集视频检查：`series/epXX/qa/video-check.txt`
- 视觉抽样总览：`qa/visual-sample/latest-contact-sheet.jpg`

## 边界

当前为本地 draft 视频产物，未进行人工逐集完整审片、封面制作、终版压制或发布。
