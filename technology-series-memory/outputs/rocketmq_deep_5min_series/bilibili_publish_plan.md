# B站发布计划：RocketMQ 深入原理系列

系列名称：RocketMQ 深入原理

发布节奏：确认后从第 01 集开始发布；每隔 5 分钟发布下一集。若发布页支持定时发布，则按 5 分钟间隔设置定时；若不支持，则逐集发布并等待间隔。

建议分区：科技 / 软件应用

统一标签：RocketMQ, 消息队列, 分布式系统, 后端开发, 架构设计

统一简介前缀：

这是「RocketMQ 深入原理」系列，用连续几集把 RocketMQ 从架构分层、消息模型、发送链路、存储内核、消费机制、可靠性能力到容量评估串起来。每一集围绕一个核心问题展开，重点解释为什么这样设计、底层怎么协作、工程上要看哪些边界。

---

## 第01集

标题：RocketMQ 深入原理 01：整体架构为什么这样分层

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep01-architecture.mp4

简介：这一集从整体架构看 RocketMQ：NameServer、Broker、Producer、Consumer 分别承担什么职责，为什么路由发现、数据读写和业务消息能力要这样分层。

## 第02集

标题：RocketMQ 深入原理 02：Topic、MessageQueue 与并发边界

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep02-topic-messagequeue.mp4

简介：这一集讲 Topic 和 MessageQueue 的真实分工：Topic 表达业务分类，MessageQueue 决定并行、局部顺序、消费分配和 Offset 维度。

## 第03集

标题：RocketMQ 深入原理 03：Producer 发送全链路与吞吐来源

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep03-producer-send-path.mp4

简介：这一集拆开 Producer 发送链路：路由获取、队列选择、网络请求、Broker 校验、CommitLog 追加、刷盘复制和返回结果如何共同影响吞吐。

## 第04集

标题：RocketMQ 深入原理 04：CommitLog、Page Cache 与刷盘

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep04-commitlog-pagecache-flush.mp4

简介：这一集进入存储内核：CommitLog 为什么集中顺序追加，MappedFile 和 Page Cache 怎样降低写入成本，刷盘策略如何定义可靠边界。

## 第05集

标题：RocketMQ 深入原理 05：ConsumeQueue、IndexFile 与读路径

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep05-consumequeue-indexfile.mp4

简介：这一集讲消费读路径：消息主体统一写入 CommitLog 后，ConsumeQueue 如何建立按 Topic 和队列消费的视图，IndexFile 如何辅助按 Key 查询。

## 第06集

标题：RocketMQ 深入原理 06：Consumer、长轮询、Offset 与重平衡

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep06-consumer-offset-rebalance.mp4

简介：这一集讲 Consumer 侧机制：Push 背后的拉取模型、长轮询降低空转、Offset 管理进度，以及重平衡为什么会带来重复和迁移窗口。

## 第07集

标题：RocketMQ 深入原理 07：可靠投递、重复消费与业务幂等

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep07-reliability-idempotency.mp4

简介：这一集讲可靠性边界：发送超时、消费重试、位点提交和重平衡为什么可能带来重复，业务唯一键和状态机如何兜住最终正确性。

## 第08集

标题：RocketMQ 深入原理 08：事务消息的设计边界

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep08-transaction-message.mp4

简介：这一集讲事务消息：半消息、本地事务、提交回滚、事务回查怎样衔接状态变化和消息可见性，以及它不能替代哪些业务补偿。

## 第09集

标题：RocketMQ 深入原理 09：定时消息、重试与死信

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep09-timer-retry-dlq.mp4

简介：这一集讲业务消息能力：定时投递、消费重试和死信队列如何支撑超时关闭、失败恢复和问题隔离，同时也带来状态管理和流量放大成本。

## 第10集

标题：RocketMQ 深入原理 10：高可用、复制、Controller 与容量压测

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/rocketmq_deep_5min_series/rocketmq-deep-ep10-ha-controller-capacity.mp4

简介：这一集收束到上线边界：主从复制、同步异步复制、故障切换、Controller、监控指标和容量压测如何共同决定真实可用性。
