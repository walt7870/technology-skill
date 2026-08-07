# B站发布计划：Kafka 核心原理科普

系列名称：Kafka 核心原理科普

发布方式：16 个视频分别发布为单集，并加入同一个系列/合集。

建议分区：科技 / 计算机技术

统一标签：Kafka, 消息队列, 分布式系统, 后端开发, 架构设计

统一简介模板：

这是「Kafka 核心原理科普」系列的第 {集数} 集，用一分钟左右把一个关键概念讲清楚。系列会从事件日志、Topic、Partition、Producer、Consumer、Broker、副本、事务、存储、性能和典型场景逐步展开，帮助你建立 Kafka 的整体框架和原理理解。

---

## 第01集

标题：Kafka 核心原理科普 01：Kafka 到底是什么

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep01-what-is-kafka.mp4

简介：这一集从整体视角理解 Kafka。Kafka 不只是传统消息队列，更像企业级事件时间线：业务变化先写成事件，再由不同系统按自己的节奏读取、回放和处理。

## 第02集

标题：Kafka 核心原理科普 02：Topic 是业务事件入口

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep02-topic.mp4

简介：这一集只讲 Topic。Topic 是 Kafka 对一类事件的逻辑命名，生产者按 Topic 写入，消费者按 Topic 订阅，关键在于业务边界清晰，粒度不要过粗或过碎。

## 第03集

标题：Kafka 核心原理科普 03：Partition 才是真正的落盘骨架

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep03-partition-deep.mp4

简介：这一集深入 Partition。Topic 会拆成多个 Partition，每个 Partition 是只追加日志，它决定了横向扩展、并行读写和单分区有序的边界。

## 第04集

标题：Kafka 核心原理科普 04：Key、Offset 与顺序边界

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep04-key-offset-order.mp4

简介：这一集把 Key、Offset 和顺序放在一起看。同一个 Key 通常进入同一 Partition，Offset 记录消费者在分区内的位置，顺序和回放都要带着 Partition 理解。

## 第05集

标题：Kafka 核心原理科普 05：Broker、Cluster 与 Controller

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep05-cluster-controller.mp4

简介：这一集看 Kafka 集群。Broker 是数据节点，多个 Broker 组成 Cluster，Controller 负责 Leader 选举、节点变化和元数据协调，KRaft 则让控制面逐步回到 Kafka 内部。

## 第06集

标题：Kafka 核心原理科普 06：Producer 写入路径

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep06-producer-write-path.mp4

简介：这一集讲 Producer 怎样写入 Kafka。消息会先定位 Topic 元数据和 Partition Leader，再经过分区器、批量聚合、压缩和 acks 确认，最终追加到 Broker 日志。

## 第07集

标题：Kafka 核心原理科普 07：副本、ISR 与高水位

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep07-replica-isr.mp4

简介：这一集讲可靠性。Partition 有 Leader 和 Follower，ISR 表示同步健康的副本集合，高水位 High Watermark 决定消费者能看到哪些已经安全复制的数据。

## 第08集

标题：Kafka 核心原理科普 08：Consumer Group 与 Rebalance

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep08-consumer-group.mp4

简介：这一集讲 Kafka 的消费并行。Consumer Group 让多个 Consumer 分摊 Partition，Rebalance 会在成员变化或分区变化时重新分配消费任务。

## 第09集

标题：Kafka 核心原理科普 09：投递语义与幂等 Producer

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep09-delivery-semantics.mp4

简介：这一集讲最多一次、至少一次和精确一次。幂等 Producer 通过序列号识别重试重复写入，但端到端一致性还要结合事务和下游系统能力。

## 第10集

标题：Kafka 核心原理科普 10：Kafka 事务机制

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep10-transactions.mp4

简介：这一集讲 Kafka 事务。事务把输出消息和输入 Offset 提交放在同一个原子边界里，适合 Kafka 到 Kafka 的流式处理链路。

## 第11集

标题：Kafka 核心原理科普 11：Segment、Index 与 Retention

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep11-storage-log.mp4

简介：这一集讲 Kafka 的磁盘组织。Partition Log 会切成 Segment，索引用来加快定位，Retention 决定数据保留时间和清理策略。

## 第12集

标题：Kafka 核心原理科普 12：高吞吐从哪里来

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep12-performance.mp4

简介：这一集讲性能来源。Kafka 的高吞吐来自顺序写、批量发送、压缩、页缓存、零拷贝和分区并行，而不是某一个单独参数。

## 第13集

标题：Kafka 核心原理科普 13：Topic 与容量规划

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep13-topic-planning.mp4

简介：这一集讲容量规划。Partition 数量会影响并行度、吞吐、文件句柄、元数据、Rebalance 成本和未来扩容空间，不是越多越好。

## 第14集

标题：Kafka 核心原理科普 14：安全、治理与运维观测

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep14-security-ops.mp4

简介：这一集讲线上治理。Kafka 运维要看认证授权、配额、Topic 规范、Consumer Lag、副本状态、请求延迟和磁盘水位。

## 第15集

标题：Kafka 核心原理科普 15：Streams、Connect 与生态

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep15-stream-ecosystem.mp4

简介：这一集讲 Kafka 生态。Kafka 不只是消息中间件，Streams 支持流式处理，Connect 连接外部系统，Schema Registry 管理数据契约。

## 第16集

标题：Kafka 核心原理科普 16：Kafka 适合什么场景

视频路径：/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/mq_explainer_series/kafka/kafka-ep16-scenarios.mp4

简介：这一集总结 Kafka 的强项和边界。它适合事件流、日志采集、埋点、数据管道和可回放场景，但不是所有业务消息模型的最佳答案。

