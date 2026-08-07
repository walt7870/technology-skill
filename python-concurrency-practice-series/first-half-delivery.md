# 前半段交付索引

## 范围

按当前系列规划，完整系列从 EP00 到 EP18，共 19 个条目。全部内容规划见 `full-series-content-plan.md`；视频创作先制作 EP00 到 EP09，共 10 集，覆盖：

1. 并发工程全景。
2. 瓶颈判断。
3. 并发、并行、异步、流水线概念边界。
4. Python 并发工具地图。
5. 线程池。
6. 线程安全。
7. asyncio 事件循环。
8. 异步任务编排。
9. 同步阻塞边界。
10. 进程池与 CPU 密集任务。

前半段停在 EP09，是一个自然断点：主要并发模型讲完，后半段进入队列、流水线、限流、背压、文件和语音实战。后半段只规划，不展开完整视频脚本。

## 视频脚本

| 集数 | 文件 | 状态 |
| ---: | --- | --- |
| EP00 | `ep00/script.md` | 已完成 |
| EP01 | `ep01/script.md` | 已完成 |
| EP02 | `ep02/script.md` | 已完成 |
| EP03 | `ep03/script.md` | 已完成 |
| EP04 | `ep04/script.md` | 已完成 |
| EP05 | `ep05/script.md` | 已完成 |
| EP06 | `ep06/script.md` | 已完成 |
| EP07 | `ep07/script.md` | 已完成 |
| EP08 | `ep08/script.md` | 已完成 |
| EP09 | `ep09/script.md` | 已完成 |

## 配套博客

| 集数 | 文件 | 补强重点 |
| ---: | --- | --- |
| EP00 | `articles/00-python-concurrency-engineering-map.md` | 全景地图、选型总表、检查清单 |
| EP01 | `articles/01-find-the-bottleneck-before-concurrency.md` | 瓶颈判断表、观测清单 |
| EP02 | `articles/02-concurrency-parallelism-async-pipeline.md` | 四个概念对照、语音任务映射 |
| EP03 | `articles/03-python-concurrency-tool-map.md` | 工具矩阵、选型路径 |
| EP04 | `articles/04-threadpool-practice.md` | ThreadPoolExecutor 模板、异常收集 |
| EP05 | `articles/05-thread-safety-shared-state.md` | 单写入者、Queue、共享状态 |
| EP06 | `articles/06-asyncio-event-loop-model.md` | 事件循环模型、伪异步识别 |
| EP07 | `articles/07-async-task-orchestration.md` | 任务状态、超时、异常收敛 |
| EP08 | `articles/08-sync-blocking-in-async-system.md` | 阻塞边界、to_thread 模板 |
| EP09 | `articles/09-processpool-cpu-bound-work.md` | 进程池成本、CPU 密集边界 |

## 示例代码

| 集数 | 文件 | 用途 |
| ---: | --- | --- |
| EP00 | `examples/ep00/concurrency_model_selector.py` | 并发模型选择示例 |
| EP04 | `examples/ep04/threadpool_template.py` | 线程池结果和异常收集 |
| EP05 | `examples/ep05/single_writer.py` | Queue + 单写入者 |
| EP06 | `examples/ep06/asyncio_event_loop_demo.py` | 事件循环最小演示 |
| EP07 | `examples/ep07/async_task_orchestration.py` | 异步任务状态收敛 |
| EP08 | `examples/ep08/async_to_thread_boundary.py` | 同步阻塞隔离 |
| EP09 | `examples/ep09/processpool_cpu_template.py` | 进程池 CPU 任务模板 |

## 前半段叙事连贯性

```text
EP00：先给全景地图
  ↓
EP01：先判断瓶颈
  ↓
EP02：澄清并发语言
  ↓
EP03：放出 Python 工具地图
  ↓
EP04：线程池处理等待
  ↓
EP05：线程池带来共享状态风险
  ↓
EP06：asyncio 用事件循环组织大量等待
  ↓
EP07：异步任务需要生命周期管理
  ↓
EP08：同步阻塞会破坏事件循环
  ↓
EP09：CPU 密集任务进入进程池判断
```

## 后半段衔接点

EP09 结尾已经把后半段引向：

- EP10：生产者-消费者与任务队列。
- EP11：限流、背压、重试。
- EP12：批量文件处理。
- EP13：批量语音转码与预处理。
- EP14：ASR/TTS API 并发。
- EP15：本地模型/GPU 推理。
- EP16：实时语音流水线。
- EP17：观测与压测。
- EP18：GIL、free-threading 与未来选型。

## 当前完成边界

- 已完成：EP00-EP18 的整体内容规划；EP00-EP09 的视频脚本文稿、配套博客、关键示例代码。
- 未完成：HyperFrames 视频工程、配音时间轴、实际渲染、联系表 QA、发布素材。
- 停止点：按用户要求视频创作一半后停止；后半段保持规划状态。
