# B站发布计划：RocketMQ 核心原理科普

系列名称：RocketMQ 核心原理科普

发布方式：14 个视频分别发布为单集；如果 B 站发布页支持合集/系列，则放入独立的「RocketMQ 核心原理科普」系列。

发布节奏：从第 01 集到第 14 集，每隔 1 分钟发布/提交 1 集，期间每集提交前后核对标题，避免重复上传。

建议分区：科技 / 软件应用

统一标签：RocketMQ, 消息队列, 分布式系统, 后端开发, 架构设计

统一简介模板：

这是「RocketMQ 核心原理科普」系列的第 {集数} 集，用一分钟左右讲清楚一个关键概念。系列会从架构、Topic、MessageQueue、Producer、Consumer、顺序消息、事务消息、延迟消息、重试死信、存储、高可用、运维和 Kafka 对比逐步展开，帮助你建立 RocketMQ 的整体框架和原理理解。

---

## 第01集

标题：RocketMQ 核心原理科普 01：RocketMQ 是什么

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep01-overview.mp4

简介：这一集从整体视角理解 RocketMQ：它同样有 Topic、Producer、Consumer、Broker，但更贴近业务消息场景，重点覆盖事务、定时、顺序、重试和死信等能力。

## 第02集

标题：RocketMQ 核心原理科普 02：NameServer、Broker 与路由

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep02-architecture.mp4

简介：这一集讲 RocketMQ 的基础架构：NameServer 负责路由发现，Broker 负责消息存储和读写，Producer 与 Consumer 通过路由信息找到对应节点。

## 第03集

标题：RocketMQ 核心原理科普 03：Topic 与 MessageQueue

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep03-topic-queue.mp4

简介：这一集讲 Topic 与 MessageQueue：Topic 做消息分类，MessageQueue 承载并行、顺序和消费分配，和 Kafka 的 Partition 有相似处也有差异。

## 第04集

标题：RocketMQ 核心原理科普 04：Producer 发送路径

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep04-producer-send.mp4

简介：这一集讲 Producer 发送路径：从 NameServer 拉取路由，再按同步、异步或单向模式发送，并通过队列选择影响吞吐、可靠性和顺序。

## 第05集

标题：RocketMQ 核心原理科普 05：Consumer Group 与消费模式

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep05-consumer-model.mp4

简介：这一集讲 Consumer Group 与消费模式：集群消费分摊队列，广播消费让每个实例都收到消息，同时解释 PushConsumer 背后的长轮询模型。

## 第06集

标题：RocketMQ 核心原理科普 06：顺序消息

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep06-order-message.mp4

简介：这一集讲顺序消息：同一业务 Key 进入同一 MessageQueue，消费者按队列串行处理，从而保证局部有序，而不是全 Topic 全局有序。

## 第07集

标题：RocketMQ 核心原理科普 07：事务消息

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep07-transaction.mp4

简介：这一集讲事务消息：先发送消费者不可见的半消息，再根据本地事务结果提交或回滚，异常时由 Broker 发起事务回查。

## 第08集

标题：RocketMQ 核心原理科普 08：延迟消息与定时消息

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep08-delay-timer.mp4

简介：这一集讲延迟消息与定时消息：订单超时关闭、支付结果检查、提醒触发等业务场景为什么更适合 RocketMQ 的消息模型。

## 第09集

标题：RocketMQ 核心原理科普 09：重试与死信队列

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep09-retry-dlq.mp4

简介：这一集讲重试与死信队列：消费失败后如何控制重试节奏，什么时候进入死信，以及这些机制如何服务业务补偿和排查。

## 第10集

标题：RocketMQ 核心原理科普 10：存储结构：CommitLog、ConsumeQueue、IndexFile

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep10-storage.mp4

简介：这一集讲存储结构：CommitLog 保存消息主体，ConsumeQueue 建立消费索引，IndexFile 支持按 Key 查询，并对比 Kafka 的 Partition Log。

## 第11集

标题：RocketMQ 核心原理科普 11：高可用与主从复制

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep11-ha.mp4

简介：这一集讲高可用：Broker 主从复制、同步和异步复制、故障切换，以及它和 Kafka Partition Leader/Follower 模型的差异。

## 第12集

标题：RocketMQ 核心原理科普 12：RocketMQ 5.x 消息类型视角

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep12-message-types.mp4

简介：这一集从 RocketMQ 5.x 消息类型视角梳理普通、顺序、延迟/定时、事务消息，强调按业务问题选择消息能力。

## 第13集

标题：RocketMQ 核心原理科普 13：RocketMQ 运维与排查

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep13-ops.mp4

简介：这一集讲线上运维与排查：重点看发送失败、消费堆积、重试、死信、复制延迟和 Broker 状态，建立全链路诊断思路。

## 第14集

标题：RocketMQ 核心原理科普 14：Kafka 与 RocketMQ 怎么选

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/rocketmq/rocketmq-ep14-kafka-comparison.mp4

简介：最后一集集中对比 Kafka 与 RocketMQ：一个更偏事件流和回放生态，一个更偏业务消息流程，按场景而不是名气做选型。
