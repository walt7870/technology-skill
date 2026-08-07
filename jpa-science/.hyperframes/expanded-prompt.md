# JPA 为什么改个对象就能自动更新数据库？

## Style block

制作一支约 5 分钟、1920×1080、30fps 的中文技术科普视频。整体气质是对象状态实验台、持久化工作单元和数据库同步轨迹。严格使用背景 `#F3F1EB`、主墨色 `#17212B`、规范紫 `#6653A6`、上下文绿 `#2E7D6E`、flush 琥珀 `#D89B38`、JDBC 蓝 `#4A73A7`、风险珊瑚 `#C45145`。中文使用 PingFang SC / Microsoft YaHei，代码和技术标识使用 SF Mono，圆角不超过 7px。

## Rhythm declaration

`hook-HOLD-correct-build-IDENTITY-state-contrast-PEAK-breathe-risk-resolve`

开场用自动 UPDATE 建立悬念；第二幕纠正常见概念误区；第三幕给出全链路；中段围绕持久化上下文逐层下钻；脏检查与 flush 构成机制峰值；关联查询与事务边界重新提高警觉；最后回到完整工程模型。

## Global rules

- 左侧保持四段章节导航：规范与入口、上下文与状态、同步与查询、边界与实践。
- 背景持续包含浅网格、超大状态水印、坐标刻度、事务编号中的 2 至 4 项，并共享一种缓慢环境运动。
- 每幕至少有两个视觉焦点：当前实体或组件，以及状态变化、SQL、查询结果或风险证据。
- 主转场为 0.55 秒交叉淡化；章节切换以规范紫结构线和场景编号变化提示。
- 所有入场动作使用可寻址 GSAP 时间轴，交替使用 SLIDES、DRAWS、STAMPS、FILLS、MORPHS 与 LOCKS。
- 字幕位于底部深色安全带，直接采用逐场 TTS 生成的真实语义时间。
- 所有连线位于节点后方；代码、注解、JPQL、SQL 和混合中英文标签保持完整可读。

## Scene beats

### 01 没有 save 的 UPDATE

- Concept：从观众熟悉的 Spring Boot `@Transactional` 业务方法进入：查用户、改名字、方法结束，没有再次调用 save，数据库却在提交时执行 UPDATE。先让场景和反常现象成立，再提出“谁在跟踪对象、何时翻译成 SQL”。
- Mood：熟悉业务代码中的运行悬疑、对象状态追踪。
- BG：浅网格漂移；巨大 `MANAGED` 水印呼吸；事务编号与提交倒计时。
- MG：带 `@Transactional` 的 Service 方法卡、状态跟踪问号、SQL 卡。
- FG：方法结束标记与 UPDATE 轨迹。
- Choreography：业务方法 SLIDES；问号 SCALES；事务提交线 DRAWS；SQL 卡 FILLS。
- Transition：0.55 秒交叉淡化。

### 02 规范、实现与上层封装

- Concept：将 Jakarta Persistence、Hibernate Provider、Spring Data JPA 三层分开，避免把 JPA 当成一个具体框架。
- Mood：标准分层图、工程边界说明。
- BG：规范条款编号；三层横向标尺。
- MG：Specification、Provider、Repository 三层结构。
- FG：`API ≠ Implementation ≠ Convenience Layer` 结论条。
- Choreography：规范层 EXPANDS；实现层 FILLS；仓储层 SLIDES；结论 STAMPS。
- Transition：0.55 秒交叉淡化。

### 03 完整持久化链路

- Concept：从 Repository 或 EntityManager 进入 Persistence Context，经 Provider、JDBC 到数据库，再把结果实体放回上下文。
- Mood：系统架构蓝图、工作单元闭环。
- BG：巨大 `UNIT OF WORK` 水印；调用坐标缓慢漂移。
- MG：Repository、EntityManager、Persistence Context、Provider、JDBC、Database。
- FG：Mapping Metadata 与 Query 两条支路。
- Choreography：主节点 CASCADE；连线 DRAWS；支路 FLOATS；返回箭头 FILLS。
- Transition：0.55 秒交叉淡化。

### 04 实体映射元数据

- Concept：展示实体类、主键、列、嵌入类型和关联如何形成映射元数据，同时强调实体不是 DTO、注解不是数据库。
- Mood：对象模型与关系模型对照台。
- BG：类结构水印；表格坐标线。
- MG：Java Entity、Mapping Metadata、Relational Table 三段。
- FG：`@Entity`、`@Id`、`@ManyToOne` 标记与字段映射线。
- Choreography：类卡 BUILDS；注解 STAMPS；映射线 DRAWS；表结构 FILLS。
- Transition：0.55 秒交叉淡化。

### 05 持久化上下文与身份一致性

- Concept：同一类型与主键在上下文中只有一个托管实例。两次 find 汇合到同一对象，形成一级缓存与工作单元语义。
- Mood：身份登记台、唯一对象档案。
- BG：主键刻度与实体坐标。
- MG：两次 find、Persistence Context 身份表、同一个 User 实例。
- FG：`same Java identity` 与数据库访问次数。
- Choreography：查询请求 SLIDES；第一次 SQL PULSES；第二次请求 MERGES；实体 LOCKS。
- Transition：0.55 秒交叉淡化。

### 06 四种实体状态

- Concept：把 new、managed、detached、removed 做成有方向的状态机，标出 persist、find、detach、clear、remove 和 close。
- Mood：生命周期状态机、精确迁移。
- BG：状态编号与迁移轨迹。
- MG：四个不等尺寸状态节点。
- FG：方法标签和“是否受上下文管理”指示灯。
- Choreography：状态节点 CASCADE；迁移线 DRAWS；当前状态 FILLS；删除标记 STAMPS。
- Transition：0.55 秒交叉淡化。

### 07 persist 与 merge

- Concept：左右对比 persist 与 merge。merge 路径清楚显示 detached object 的状态被复制到另一个 managed instance，返回值成为关键。
- Mood：语义对照、对象身份实验。
- BG：对象地址和主键水印。
- MG：persist 路径、merge 路径、返回实例。
- FG：`input != returned instance` 警示条。
- Choreography：新对象 SLIDES；托管标记 LOCKS；游离状态 COPIES；返回实例 PUNCHES；警示条 STAMPS。
- Transition：0.55 秒交叉淡化。

### 08 脏检查

- Concept：展示加载快照或增强后的变更记录，字段从旧值变为新值，flush 时比较并生成最小必要 DML。
- Mood：状态差异实验室。
- BG：属性 diff 水印；字段校验刻度。
- MG：Loaded State、Current State、Dirty Check、Action Queue。
- FG：`name: Ada → Grace` 与生成的 UPDATE。
- Choreography：快照 FILES；当前状态 MORPHS；差异 HIGHLIGHTS；队列 FILLS；SQL DRAWS。
- Transition：0.55 秒交叉淡化。

### 09 flush 与 commit

- Concept：用事务时间轴区分“执行 SQL”和“事务提交”。展示 AUTO 模式下查询前 flush、提交前 flush，以及执行后仍可 rollback。
- Mood：事务时序仪表、写后同步。
- BG：事务时间刻度；巨大 `FLUSH ≠ COMMIT` 水印。
- MG：内存变更、Action Queue、SQL、COMMIT/ROLLBACK 门。
- FG：AUTO 与 COMMIT 两种规范 flush mode。
- Choreography：队列 STACKS；flush 扫线 SWEEPS；SQL DROPS；提交门 CLOSES；回滚箭头 REVERSES。
- Transition：0.55 秒交叉淡化。

### 10 查询、关联与 N+1

- Concept：JPQL 先被翻译成 SQL。主查询返回多个订单后，循环访问 customer 可能触发多条附加查询；右侧给出 fetch join、EntityGraph、批量和 DTO 四种策略。
- Mood：查询诊断、证据对照。
- BG：SQL 计数器与关联图水印。
- MG：主查询、实体列表、懒加载触发、查询次数。
- FG：`1 + N` 计数与四种修复工具。
- Choreography：主查询 DRAWS；订单行 CASCADE；子查询 COUNTS UP；解决路径 SLIDES。
- Transition：0.55 秒交叉淡化。

### 11 事务、并发与内存

- Concept：用三块不等尺寸诊断区域呈现跨线程共享、长事务上下文膨胀、并发覆盖；用 `@Version`、短事务和分段 flush/clear 对应解决。
- Mood：生产排障、边界审计。
- BG：告警编号；风险刻度缓慢脉冲。
- MG：线程泳道、上下文实体计数、版本冲突。
- FG：`NOT THREAD SAFE`、`@Version`、`flush + clear`。
- Choreography：告警 CASCADE；计数 COUNTS UP；版本冲突 STAMPS；解决条 FILLS。
- Transition：0.55 秒交叉淡化。

### 12 完整模型与选择边界

- Concept：重新连接规范、Provider、EntityManager、持久化上下文、flush、JDBC 与数据库。结论区分 JPA 擅长对象化领域模型，但不负责 SQL 优化、索引与数据库治理。
- Mood：架构收束、工程决策。
- BG：整条链路淡化轮廓；`PERSISTENCE CONTEXT` 水印缓慢收拢。
- MG：完整闭环主图。
- FG：适合与不负责两个结论框。
- Choreography：主链 DRAWS；阶段 LOCKS；边界结论 SLIDES；最后整体轻微淡出。
- Transition：终幕保留 0.8 秒呼吸后淡出。

## Recurring motifs

- 规范紫用于 Jakarta Persistence API、实体映射与标准行为。
- 上下文绿用于 managed 状态、身份映射和工作单元。
- flush 琥珀只用于字段变化、Action Queue、flush 与版本号。
- JDBC 蓝用于真实 SQL、连接与数据库交互。
- 风险珊瑚用于游离对象误用、N+1、线程共享和并发冲突。

## Negative prompt

- 不把 JPA、Hibernate 和 Spring Data JPA 混成同一层。
- 不把持久化上下文只画成普通缓存盒子。
- 不暗示 setter 直接执行 SQL。
- 不把 merge 传入对象画成自动重新受管。
- 不把 flush 与 commit 合并成一个节点。
- 不把懒加载本身等同于 N+1。
- 不使用 IDE 截图、代码雨、空白大画布、逐字变色、重复目录或连线穿字。
