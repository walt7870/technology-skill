# JPA 科普视频 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与事实基线

- 标题：JPA 为什么改个对象就能自动更新数据库？
- 主题：Jakarta Persistence、Hibernate Provider、EntityManager、持久化上下文、实体状态、`persist`、`merge`、脏检查、flush、关联加载、事务与并发边界
- 规范基线：Jakarta Persistence 3.2
- 实现参考：Hibernate ORM 7.1
- 12 个语义场景，64 条字幕，时间线 310.992 秒
- 最长字幕 36 字符；无字幕重叠、跨场景或孤立末行
- 脚本未使用“本集先讲”“对于初学者”“面试常问”等制作语言

核对的关键边界：

- Jakarta Persistence 是持久化与对象／关系映射规范，Hibernate 是常见 Provider，Spring Data JPA 是更高层仓储抽象
- 每个 EntityManager 关联一个持久化上下文；同一实体类型与主键在上下文中最多对应一个托管实例
- 实体状态分为 new、managed、detached、removed
- `merge` 把状态复制到托管实例并返回该实例，传入对象不等于返回对象
- 脏检查在 flush 时把受管对象变化翻译成 DML；setter 本身不直接执行 SQL
- flush 负责同步，commit 负责提交；SQL 已执行时事务仍可能回滚
- EntityManager 和持久化上下文不应被多个并发线程共享

## 自动检查

- 严格时间线检查：通过，0 警告、0 错误
- HyperFrames check：运行时、布局、运动规则与对比度通过
- 12 个场景稳定中点布局扫描：0 错误、0 警告
- 22 点全片稳定画面扫描：0 错误、0 警告
- 唯一非阻断结构警告：单文件合成较大，建议未来系列化时拆为子合成；不影响当前运行时或成片
- 动画图脚本未执行成功：本机无法推断 `@hyperframes/producer` 的捆绑版本；改用 22 点扫描、逐场中点和转场抽帧完成运动验证

## 成片

- 视频：H.264，1920×1080，30fps
- 音频：AAC，48kHz，双声道
- 实际时长：311.019 秒
- 文件大小：63,178,797 字节
- 平均码率：1,625,080 bit/s
- 黑帧段：0
- 超过阈值的长静音段：0
- SHA-256：`583baf851902f010aee8b80ccf82078cbd93721ce45fa781e9716e8113db1d6b`

## 人工画面复核

- 已抽取并检查 12 个场景中点
- 已对 11 个场景边界分别抽取前 0.3 秒、边界时刻和后 0.3 秒，共 33 张转场证据
- 针对开场改版，额外抽取前 34 秒的 8 个时间点；确认前 5 秒已明确交代“使用 JPA 的 Spring Boot 服务”，随后才展示没有 save/update 却出现 UPDATE 的反常现象
- 转场表现为旧场景稳定、一次交叉淡化、新场景稳定
- 未见黑场、双闪、二次变暗、页面回切或跨场景残留
- 未见标题孤行、字幕遮挡、代码溢出、节点裁切或连线穿过文字
- 对 `persist/merge`、`flush/commit` 和生产边界场景进行了 1920×1080 原图复核

## 证据文件

- 成片：`output/jpa-science.mp4`
- 脚本：`script.md`
- 统一时间轴：`assets/data/timeline.json`
- 逐场联系表：`qa/contact-sheet.jpg`
- 转场联系表：`qa/transition-sheet.jpg`
- 开场改版联系表：`qa/opening-revision-sheet.jpg`
- 逐场原图：`qa/midpoints/`
- 转场原图：`qa/transitions/`
