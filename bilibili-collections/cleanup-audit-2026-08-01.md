# B站内容整理与清理审计

时间：2026-08-01 08:30 左右（Asia/Shanghai）

## 已完成合集

| 合集 | Season ID | 状态 |
|---|---:|---|
| Kafka 核心原理科普 | 8719379 | 16/16 已加入并核验 |
| RocketMQ 核心原理科普 | 8719380 | 21/21 已加入并核验 |
| Maven 深入教程（12P） | 8719342 | 1 个投稿已加入；该投稿内含 12 个分 P |
| Gradle 深入教程（12P） | 8719346 | 1 个投稿已加入；该投稿内含 12 个分 P |
| Spring Boot 深入原理教程（12P） | 8719381 | 1 个投稿已加入；该投稿内含 12 个分 P |
| JVM 深入教程（12P） | 8719384 | 1 个投稿已加入；该投稿内含 12 个分 P |
| 容器与容器管理系统课（14P） | 8719385 | 1 个投稿已加入；该投稿内含 14 个分 P |
| Flutter 从新手到高手（18P） | 8719387 | 1 个投稿已加入；该投稿内含 18 个分 P |
| TOGAF 企业架构系统课（11P） | 8719389 | 1 个投稿已加入；该投稿内含 11 个分 P |

完整核验报告：`/Users/niu/project/AI/技术科普/bilibili-collections/bilibili-collections-apply-2026-08-01T00-14-51-006Z.md`

说明：

- B站正式合集按稿件计数，不按同一稿件内的分 P 计数。
- 上述多 P 课程已把合集标题补上 `（xxP）`，避免列表页看起来像只有 1 集。
- 最新核验报告：`/Users/niu/project/AI/技术科普/bilibili-collections/bilibili-collections-apply-2026-08-01T06-40-36-447Z.md`

## 本地重复源清理

已从正式发布源移出：

| 原路径 | 新路径 | 原因 |
|---|---|---|
| `/Volumes/T7/备份/创作视频/Kafka/kafka_series_deep` | `/Volumes/T7/备份/创作视频/_duplicate_or_superseded_sources/Kafka/kafka_series_deep` | EP01-EP04 与 `kafka_full_series` 对应视频 SHA256 完全一致 |
| `/Volumes/T7/备份/创作视频/Kafka/kafka_two_episode_sample` | `/Volumes/T7/备份/创作视频/_duplicate_or_superseded_sources/Kafka/kafka_two_episode_sample` | 早期样片源，被正式 16 集 Kafka 系列覆盖 |

保留正式源：

- `/Volumes/T7/备份/创作视频/Kafka/kafka_full_series`
- `/Volumes/T7/备份/创作视频/RocketMQ/rocketmq_core_series`

## 暂缓发布内容

`/Volumes/T7/备份/创作视频/RocketMQ/rocketmq_deep_5min_series` 线上未命中，属于未发布内容，但本轮不排期发布。

原因：

- 10 个视频均为 1920x1080、H.264、30fps、AAC，未发现黑屏。
- 关键帧联系表显示画面排版基本正常。
- 当前发布门槛重新检查发现 10 集均触发 `long_silence_segments=1`，多数为结尾约 2.0-2.7 秒静音。
- 因用户明确要求清理质量有问题内容，本系列先标记为 `待修复/暂不发布`。

关键帧联系表：

- `/Volumes/T7/备份/创作视频/RocketMQ/rocketmq_deep_5min_series/stills/final/contact-sheet.jpg`

## 线上重复稿件

创作中心去重后发现 2 个真实重复标题。合集当前保留的是后发布的 `true-landscape` 新版；旧版不再作为合集源。

| 标题 | 保留新版 | 待下架/删除旧版 | 判断 |
|---|---|---|---|
| 真正让你变强的，是做成一件有用的事｜认知驱动 | BV1wxT966EnM | BV1KVT96UECm | 新版分 P 标题含 `true-landscape`，合集状态已记录新版 |
| 你不是不努力，只是还没看清自己｜认知觉醒 | BV1FxT966E6e | BV1xVT96UEyB | 新版分 P 标题含 `true-landscape`，合集状态已记录新版 |

说明：

- 这两个旧版目前仍是 `开放浏览`。
- 本轮未直接调用删除接口，避免不可逆误删。
- 建议在 B站创作中心先将旧版改为仅自己可见或删除，再回跑合集核验。

## 标题整理

RocketMQ 核心系列 EP15-EP21 已加入合集，原线上标题为文件 slug，本轮已批量改为规范中文标题，并回读确认简介、标签、封面均未变化。

| BV | 原标题 | 新标题 | 回读状态 |
|---|---|---|---|
| BV1SSj16WENQ | `rocketmq-ep15-commitlog-flush` | `RocketMQ 核心原理科普 15：CommitLog 写入与刷盘` | 开放浏览 |
| BV1MSj16sEQ3 | `rocketmq-ep16-consumequeue-index` | `RocketMQ 核心原理科普 16：ConsumeQueue 与索引` | 开放浏览 |
| BV1Gkj16FEQo | `rocketmq-ep17-pull-offset` | `RocketMQ 核心原理科普 17：拉取、长轮询与位点` | 开放浏览 |
| BV1Xrj16fEJ8 | `rocketmq-ep18-rebalance-lock` | `RocketMQ 核心原理科普 18：重平衡与队列锁` | 开放浏览 |
| BV1arj16ZEW7 | `rocketmq-ep19-ha-replication` | `RocketMQ 核心原理科普 19：主从复制与故障切换` | 修改内容待审核 |
| BV1Xrj16fEhH | `rocketmq-ep20-transaction-timer-deep` | `RocketMQ 核心原理科普 20：事务回查与定时投递` | 修改内容待审核 |
| BV1Xkj16FEks | `rocketmq-ep21-deep-roadmap` | `RocketMQ 核心原理科普 21：深入学习路线总览` | 修改内容待审核 |

复扫结果：

- 全账号 231 个稿件中，技术 slug 标题模式扫描结果：0 个。
- RocketMQ 核心合集核验：21/21。
- 最新合集核验报告：`/Users/niu/project/AI/技术科普/bilibili-collections/bilibili-collections-apply-2026-08-01T00-26-47-118Z.md`
