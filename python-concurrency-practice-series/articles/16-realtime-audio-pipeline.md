# 实时语音流水线：把录音、VAD、上传、识别放进延迟预算

> 对应视频：EP16《实时语音流水线》  
> 本地视频：`output/ep16.mp4`  
> 本地脚本：`ep16/script.md`  
> 最后核验：2026-08-01

这篇文章是视频的工程展开版。视频负责建立问题现场、工具选择和排查链路；文章补充代码模板、状态字段、指标口径和落地检查清单。

![实时语音流水线延迟预算图](/python/concurrency/ep16-realtime-latency-budget.svg)

这张图把实时语音拆成每一段延迟预算：采集、VAD、上传、识别、回写任何一段超预算都会影响体验。

## 这篇解决什么问题

实时语音的核心是延迟预算。任务不能无限排队，因为等待本身就是失败。

## 流水线结构

采集线程写 ring buffer，VAD 分片，async 上传，ASR 返回增量结果，UI 回写只保留最新状态。

## 排查链路

看 E2E P95、分段延迟、queue_wait、drop_count 和 partial_delay。

## 示例代码

完整示例见：

`examples/ep16/realtime_audio_pipeline.py`

运行：

```bash
python3 examples/ep16/realtime_audio_pipeline.py
```

## 问题、解决方式和工具

| 问题 | 解决方式 | 工具 |
| --- | --- | --- |
| 每个阶段都只能占用一小段预算 | 实时语音的问题不是总耗时，而是每一片音频能不能及时通过。 | 采集 / VAD / 上传 / 识别 / 回写 |
| VAD 决定什么时候把声音变成任务 | VAD 解决的是减少无效上传和控制切片边界。 | speech start / speech end / silence |
| 实时队列满了，不能只等 | 实时背压要有降级策略，因为无限等待本身就是失败。 | drop old / 降采样 / 暂停上传 |
| 实时语音通常混合线程、协程和队列 | 不同阶段选不同工具，目标是延迟预算稳定。 | 线程采集 / async 上传 / 模型队列 |


<!-- concurrency-series-engineering-supplement:start -->
## 工程补充：怎么把这篇用到项目里

**读图方式**

- 实时系统要看每片音频的流动，不只看整段录音最终多久完成。
- 采集线程要保护实时性，网络和 ASR 可以异步，模型推理要用有界队列控制等待。
- partial 结果和 final 结果的延迟要分开观察，它们对应不同的用户感知。

**排查路径**

- 为每个 chunk 记录 capture_ts、vad_ts、send_ts、asr_ts、emit_ts。
- 观察 E2E p95、drop_count、queue_wait、partial_delay 和 final_delay。
- 如果延迟周期性抖动，检查 batch、网络拥塞、GC、CPU 抢占和音频缓冲区。

**问题、证据和解决动作**

| 问题现场 | 先查什么 | 解决动作 |
| --- | --- | --- |
| 识别结果总是慢半拍 | partial_delay、queue_wait | 缩短 batch 等待，优化上传和 ASR 窗口 |
| 音频丢帧或卡顿 | drop_count、capture buffer | 采集线程独立，降低下游反压影响 |
| 无声片段消耗资源 | VAD 命中率、上传字节数 | VAD 过滤和静音跳过 |
| 尾延迟偶发很高 | p99、网络 timeout、队列峰值 | 限流、降级或分离实时/批处理通道 |

**落地边界**

- 实时语音不能用批处理思维无限排队，过期结果即使最终返回也没有价值。
- 每一段延迟预算都要可观测，否则只能凭感觉调参数。
<!-- concurrency-series-engineering-supplement:end -->

## 实战检查清单

- 入口是否有容量边界，而不是无限提交。
- 任务是否有状态字段，失败是否能恢复。
- 每个重试是否有上限、退避和幂等保护。
- 是否记录吞吐、P95、错误率、队列长度和关键资源水位。
- 排查结果是否能指向具体动作：降并发、拆阶段、调 batch、隔离坏文件或回退方案。

## 结尾总结

最后把这一集收回来。

实时语音不是离线文件处理的加速版，而是多阶段在延迟预算内协作。

采集线程保持轻量，ring buffer 保存短窗口；VAD 把声音变成片段；上传和识别通过有界队列推进；过载时要丢旧片、降级或暂停非关键任务。

排查时看 E2E P95、queue_wait、drop_count 和 partial_delay，才能判断体验问题来自哪一段。
