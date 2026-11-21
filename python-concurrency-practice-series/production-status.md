# 制作状态

## 当前目标

- 全部内容规划：完成。
- 正式单集视频：EP00-EP18 已完成本地脚本、博客入口、示例代码、视频工程数据和渲染产物。
- 发布状态：19 集已上传并通过审核，均已设置 B 站定时发布；合集已创建并写入 19 个成员。

## 已完成

| 类别 | 范围 | 文件 |
| --- | --- | --- |
| 系列规划 | EP00-EP18 | `series-plan.md`、`episode-cards.md`、`coverage-matrix.md` |
| 图文协同 | EP00-EP18 | `blog-video-plan.md` |
| 全内容蓝图 | EP00-EP18 | `full-series-content-plan.md` |
| 视频脚本 | EP00-EP18 | `ep00/script.md` 到 `ep18/script.md` |
| 配套博客 | EP00-EP18 | `articles/00-*.md` 到 `articles/18-*.md` |
| 示例代码 | EP00、EP04-EP18 | `examples/ep*/` |
| 本地视频 | EP00-EP18 | `output/ep00.mp4` 到 `output/ep18.mp4`，EP10 另保留 `output/ep10-producer-consumer-task-queue.mp4` |
| QA 素材 | EP00-EP18 | `generated/ep*/contact-sheet-midpoints.jpg`、`generated/ep*/sync-check/sync-keyword-sheet.jpg` |

## 内容标准

- 每集开头先说明主题是什么、解决什么问题、为什么需要，再进入示例和概念。
- 每个问题都配套解决方式和工具：如 Semaphore、Queue、timeout、backoff、checkpoint、ffmpeg、ProcessPoolExecutor、GPU batch、benchmark 等。
- 博客包含本地视频入口和脚本入口，并比视频补充更多模板、状态字段、排查链路和检查清单。

## 发布状态

平台核验完成于 2026-08-09：

- `scheduled`：EP00-EP18 共 19 集，平台状态均为“通过审核，等待发布”，实际 dtime 与排期一致。
- 合集：`Python 并发实战：从基础模型到语音工程`，Season ID `8787437`，后台成员数 `19`。
- 排序写入目标是 EP00 到 EP18；创作中心预览已确认 EP00、EP01、EP02、EP03 位于前四位。定时稿尚未公开，需在首集公开后再用观众侧合集页复核完整 19 集排序。
- 完整证据见 `publishing/bilibili/bilibili-platform-verification-2026-08-09.md`。
- `jd-deployed`：博客已回填 19 个 B 站定时稿链接及合集链接，并于 2026-08-09 部署；线上系列首页和 EP00 页面数据资源均返回 HTTPS 200。
