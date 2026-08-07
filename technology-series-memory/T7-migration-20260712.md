# 技术视频迁移记录（2026-07-12）

## 迁移原则

- 仅迁移存在明确 B 站稿件号或投稿成功记录的系列。
- 先复制到 T7，再比较普通文件 SHA-256、符号链接映射和悬空链接。
- 全部验证通过后才删除电脑上的已发布系列副本。
- 电脑仅保留轻量经验资料及尚未完成发布的视频。

## 已迁移并验证

| 系列 | B 站稿件 | T7 目录 |
| --- | --- | --- |
| Maven | BV1uEK96HEyw | `/Volumes/T7/备份/创作视频/Maven` |
| Gradle | BV1d2K96wE4L | `/Volumes/T7/备份/创作视频/Gradle` |
| JVM | BV1UaM76XExd | `/Volumes/T7/备份/创作视频/JVM` |
| Spring Boot 深入 | BV1YzKo6eEKd | `/Volumes/T7/备份/创作视频/SpringBoot/springboot_deep_series_sync` |
| TOGAF | BV1dnKD6pEfW | `/Volumes/T7/备份/创作视频/TOGAF/togaf` |
| 容器与容器管理 | BV1tbNK6LEgq | `/Volumes/T7/备份/创作视频/Container/container-management-science` |
| 健康习惯 | BV1sUNW6xEca | `/Volumes/T7/备份/创作视频/Health/health-habits-science` |
| Flutter | BV1nNNM66Esi | `/Volumes/T7/备份/创作视频/Flutter` |

Kafka、RocketMQ 和既有 Spring Boot 备份此前已经位于 T7，本次没有重复复制。

## 保留在电脑上的未发布内容

- `/Users/niu/project/AI/技术科普/springboot_source_series`
- `/Users/niu/project/AI/技术科普/git-science`

Flutter 于 2026-07-12 重新提交成功，接口返回 `code=0`，稿件号为 `BV1nNNM66Esi`；完整工程通过 SHA-256 校验后迁移至 T7。

## 本地轻量资料

- `/Users/niu/project/AI/技术科普/technology-series-memory`
- `/Users/niu/project/AI/技术科普/README_RECOVERY.md`
- `/Users/niu/project/AI/技术科普/SERIES_INDEX.md`
- 系列生成脚本保留，用于延续后续创作流程。

## 验证结果

- 10 个源目录与 T7 目标目录的普通文件 SHA-256 清单完全一致。
- 复制阶段核对了 195 个符号链接的路径和目标。
- 删除源目录后的结果态复核发现，容器工程有 143 个素材链接使用了电脑绝对路径；这些链接已全部实体化为 T7 内的独立文件或目录。
- 最终仅保留 52 个项目内部链接，全部可以在 T7 归档内解析，没有悬空链接。
