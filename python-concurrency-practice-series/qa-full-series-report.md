# 全系列本地交付 QA 报告

> 检查日期：2026-08-01  
> 范围：EP00-EP18 Python 并发实战科普系列  
> 状态：本地制作完成，未上传、未发布

## 交付范围

| 类别 | 范围 | 位置 |
| --- | --- | --- |
| 视频成片 | EP00-EP18 | `output/ep00.mp4` 到 `output/ep18.mp4` |
| 视频脚本 | EP00-EP18 | `ep00/script.md` 到 `ep18/script.md` |
| 配套博客 | EP00-EP18 | `articles/00-*.md` 到 `articles/18-*.md` |
| 示例代码 | EP00、EP04-EP18 | `examples/ep*/` |
| 视觉抽检 | EP00-EP18 | `generated/ep*/contact-sheet-midpoints.jpg` |
| 同步抽检 | EP00-EP18 | `generated/ep*/sync-check/sync-keyword-sheet.jpg` |

## 内容核验

- 每集开头都先交代：本集讲什么、为什么需要、会解决哪类工程问题，再进入示例和概念。
- 每集结尾都做内容总结，不再使用孤立的章节标签式收尾。
- 后半段 EP11-EP18 均补充了问题诊断和排查链路：先看症状和指标，再对应处理工具。
- 博客内容包含视频入口和脚本入口，并比视频补充更多代码模板、状态字段、排查路径和检查清单。
- 英文技术词和代码标识符按完整 token 呈现，避免一个英文单词被拆成两行字母。

## 后半段主题覆盖

| 集数 | 场景 | 诊断重点 | 处理工具 |
| --- | --- | --- | --- |
| EP11 | 外部服务限流 | `in_flight`、429、`qsize`、`retry_count` | `asyncio.Semaphore`、有界 `Queue`、timeout、backoff、`idempotency_key` |
| EP12 | 批量文件处理 | `files/sec`、`failed_rate`、RSS、`last_checkpoint` | 分批扫描、checkpoint、`ThreadPoolExecutor`、`as_completed`、坏文件隔离 |
| EP13 | 音频预处理 | `returncode`、`stderr`、duration、`temp_size`、disk usage | `ffmpeg` 参数模板、命令池、临时目录、失败样本保留 |
| EP14 | ASR/TTS API 并发 | P95/P99、429、duplicate、cost | `asyncio` 客户端、Semaphore、timeout、状态表、费用台账 |
| EP15 | 本地模型/GPU 推理 | `gpu_util`、memory、`queue_wait`、batch size | 有界队列、batcher、`max_wait_ms`、显存水位、离线/在线策略 |
| EP16 | 实时语音流水线 | E2E P95、chunk lag、`queue_wait`、`drop_count` | ring buffer、VAD 分片、异步上传、队列降级策略 |
| EP17 | 观测与压测 | throughput、P95/P99、error rate、CPU/RSS/GPU | benchmark、对照组、固定输入、重复运行、指标面板 |
| EP18 | GIL 与未来选型 | CPU/core、speedup、error rate、compat | 决策表、baseline、canary、feature flag、fallback |

## 验证结果

| 检查 | 结果 |
| --- | --- |
| `npm run check:tokens` | 通过，英文 token wrapping guard passed |
| `npm run check:episode --ep=ep11` 到 `ep18` | 全部通过，0 lint/runtime/layout/contrast findings |
| `npm run inspect:episode --ep=ep11` 到 `ep18` | 全部通过，`issueCount: 0` |
| `npm run render:episode:draft --ep=ep10` 到 `ep18` | 全部生成本地 MP4 |
| `ffprobe` 视频流 | EP10-EP18 均为 1920x1080、30fps |
| `ffprobe` 音频流 | EP10-EP18 均包含 AAC 音频流，音视频时长匹配 |
| `volumedetect` | EP10-EP18 mean volume 约 -27 dB，非静音 |
| `blackdetect` | EP10-EP18 未检测到 0.5 秒以上黑场 |
| contact sheet 视觉检查 | EP10-EP18 未发现空白、明显遮挡或菜单跑偏 |
| sync keyword sheet 检查 | EP00-EP18 均已生成；EP00-EP18 抽检未发现旁白关键词与画面关键词明显错位 |

## 当前边界

- 当前产物为本地 draft 质量成片，适合内容审阅和后续发布准备。
- 尚未执行平台上传、封面适配、标题简介标签编排。
- 发布前建议再做一次人工通看，重点确认口播节奏、停顿和平台压缩后的文字可读性。
