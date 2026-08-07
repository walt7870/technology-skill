# MyBatis 是怎么把一个接口变成 SQL 的？

## Style block

制作一支约 5 分钟、1920x1080、30fps 的中文技术科普视频。整体气质是工程记录、数据库执行链和纸面架构图。严格使用背景 `#F2F0EA`、主墨色 `#172126`、MyBatis 砖红 `#B84A3A`、映射青 `#287E79`、参数黄 `#E7B64D`、JDBC 蓝 `#4D72A8`、风险红 `#B7463E`。中文使用 PingFang SC / Microsoft YaHei，代码和技术标识使用 SF Mono。圆角不超过 7px。

## Rhythm declaration

`hook-HOLD-build-build-FOCUS-build-build-breathe-BOUNDARY-risk-resolve`

前两幕快速建立悬念和定位；中段沿调用链逐层深入；参数替换与执行器是机制峰值；事务和缓存让节奏稍作停顿；故障边界重新提高警觉；最后用完整链路收束。

## Global rules

- 每幕维持左侧章节导航，右侧只展示当前机制。
- 背景持续包含浅网格、超大 SQL 水印、坐标刻度或注册标记中的 2 至 4 项。
- 每幕至少有两个视觉焦点：当前核心节点，以及随讲述变化的证据或结果。
- 主转场为 0.55 秒交叉淡化；章节切换时以更明显的砖红结构线提示。
- 所有入场动效使用可寻址 GSAP 时间轴，位移控制在 8 至 28px。
- 字幕位于底部深色安全带，直接采用 Edge TTS 生成的语义句时间。
- 连线位于节点之后，不穿过文字；代码、SQL 和表格内容保持可读。

## Scene beats

### 01 接口为何能执行 SQL

- Concept：从 `userMapper.findById(7)` 这一行代码切入。接口右侧是数据库收到的预编译 SQL，中间留出一个等待解释的“空盒子”。
- Mood：工程悬疑、调用链追踪。
- BG：浅网格缓慢漂移；巨大 `MAPPER` 水印呼吸；右上角请求编号。
- MG：Java 方法卡、未知代理节点、数据库 SQL 卡。
- FG：调用箭头描边展开；参数 `7` 以黄色令牌落入 SQL。
- Choreography：方法卡 SLIDES；未知节点 SCALES；SQL 卡 DRAWS；参数令牌 DROPS。
- Transition：0.55 秒交叉淡化。

### 02 MyBatis 的位置

- Concept：把手写 JDBC 的重复劳动与 MyBatis 的职责做对比。强调它保留 SQL 控制，只接管映射和样板代码。
- Mood：技术说明书、克制对照。
- BG：数据库表格水印；两条横向结构线轻微脉冲。
- MG：JDBC 长链与 MyBatis 短链并排。
- FG：`SQL 仍由开发者控制` 标签盖章进入。
- Choreography：JDBC 步骤 CASCADE；MyBatis 步骤 SLIDES；结论标签 STAMPS。
- Transition：0.55 秒交叉淡化。

### 03 核心调用链

- Concept：建立 Mapper 代理到数据库的完整管线，形成全片主地图。
- Mood：系统架构蓝图。
- BG：巨大 `EXECUTE` 水印；节点坐标与细刻度缓慢漂移。
- MG：Mapper Proxy、SqlSession、Executor、StatementHandler、JDBC、Database 六个节点。
- FG：ParameterHandler 与 ResultSetHandler 作为上下支路。
- Choreography：主节点从左到右 CASCADE；连线 DRAWS；两个处理器 FLOATS。
- Transition：0.55 秒交叉淡化。

### 04 启动期配置

- Concept：展示 XML 或注解在启动期被解析为 Configuration 中的 MappedStatement，不是每次调用都重新读 XML。
- Mood：档案柜、编译前准备。
- BG：配置文件页纹理；`CONFIGURATION` 水印缓慢横移。
- MG：Mapper XML、Annotation、Configuration、MappedStatement 档案卡。
- FG：`namespace + id` 索引条。
- Choreography：文件页 FANS；配置容器 BUILDS；档案卡 FILES；索引条 TYPES ON。
- Transition：0.55 秒交叉淡化。

### 05 Mapper 代理定位语句

- Concept：接口方法被代理拦截，使用接口全限定名与方法名定位语句，再交给 SqlSession。
- Mood：路由表、精确寻址。
- BG：路由网格与哈希刻度。
- MG：方法签名、MapperProxy、语句 ID、MappedStatement。
- FG：`com.demo.UserMapper.findById` 长标识。
- Choreography：方法签名 SLIDES；代理框 SCALES；标识条 EXPANDS；命中卡 PULSES。
- Transition：0.55 秒交叉淡化。

### 06 参数与动态 SQL

- Concept：清楚对比 `#{}` 形成 `?` 占位符并由 TypeHandler 绑定，与 `${}` 直接拼接文本的风险。动态 SQL 只负责选择片段。
- Mood：安全审查、SQL 装配台。
- BG：SQL token 水印；黄色参数粒子缓慢漂移。
- MG：模板 SQL、BoundSql、PreparedStatement 三段转换。
- FG：安全的 `#{id}` 路径与危险的 `${order}` 路径。
- Choreography：模板 TYPES ON；占位符 MORPHS；参数令牌 DROPS；风险条 FLASHES once。
- Transition：0.55 秒交叉淡化。

### 07 执行器落到 JDBC

- Concept：沿 Executor、StatementHandler、ParameterHandler、JDBC Driver 到数据库展示真实执行路径，并解释 SIMPLE、REUSE、BATCH 的差别。
- Mood：机械流水线。
- BG：执行批次编号；蓝色驱动线缓慢推进。
- MG：主执行管线。
- FG：三种 Executor 策略标签与 `prepare → bind → execute` 状态条。
- Choreography：执行管线 BUILDS；状态条 FILLS；策略标签 CASCADE。
- Transition：0.55 秒交叉淡化。

### 08 结果如何变成对象

- Concept：ResultSet 的行和列经 TypeHandler 与 ResultMap 变成 Java 对象。嵌套映射和嵌套查询以两条不同路径展示。
- Mood：数据翻译、结构映射。
- BG：表格行号；巨大 `RESULT MAP` 水印呼吸。
- MG：结果表、ResultMap 映射线、User 对象卡。
- FG：`user_id → userId` 与 `status → enum` 两个例子。
- Choreography：数据行 RISES；映射线 DRAWS；对象字段 FILLS。
- Transition：0.55 秒交叉淡化。

### 09 SqlSession 与事务边界

- Concept：展示 DefaultSqlSession 不能跨线程共享，以及 MyBatis-Spring 如何用 SqlSessionTemplate 把实际会话绑定到当前事务。
- Mood：生命周期泳道图。
- BG：请求时间轴；线程编号缓慢移动。
- MG：请求 A、请求 B 两条泳道，事务边界框。
- FG：共享 DefaultSqlSession 的红色禁用标记；SqlSessionTemplate 的安全代理。
- Choreography：泳道 DRAWS；会话卡 SLIDES；禁用标记 STAMPS；事务框 EXPANDS。
- Transition：0.55 秒交叉淡化。

### 10 一级与二级缓存

- Concept：一级缓存绑定 SqlSession，二级缓存绑定 namespace 且需要显式启用。更新、提交、回滚和关闭会影响缓存状态。
- Mood：两层仓库、事务门禁。
- BG：缓存键水印；命中率刻度轻微脉冲。
- MG：Session Local Cache 与 Namespace Cache 两层结构。
- FG：命中、失效、提交后写入三种事件。
- Choreography：缓存层 STACKS；键值条 SLIDES；失效扫线 SWEEPS once。
- Transition：0.55 秒交叉淡化。

### 11 常见性能与安全问题

- Concept：把 `${}` 注入、N+1、超大结果集、错误批处理与“只看框架日志不看数据库计划”放进诊断面板。
- Mood：生产排障、风险审计。
- BG：告警编号；红色风险刻度缓慢闪烁。
- MG：四个不等尺寸诊断区域，避免平均卡片网格。
- FG：SQL 次数、返回行数、执行计划、事务范围四个观测指标。
- Choreography：告警 CASCADE；指标 COUNTS UP；诊断顺序 DRAWS。
- Transition：0.55 秒交叉淡化。

### 12 完整模型与选择边界

- Concept：重新连接接口、映射、参数、执行、结果和事务。给出适用判断：需要精细控制 SQL 时 MyBatis 很合适，但它不会替代 SQL 设计与数据库治理。
- Mood：架构收束、工程决策。
- BG：整条调用链的淡化轮廓；`SQL CONTROL` 水印缓慢收拢。
- MG：完整闭环主图。
- FG：适合与不负责两个结论框。
- Choreography：主链 DRAWS；六个阶段 LOCKS；边界结论 SLIDES；最后整体轻微淡出。
- Transition：终幕保留 0.8 秒呼吸后淡出。

## Recurring motifs

- 砖红用于 Mapper 和框架控制点。
- 映射青用于对象与结果映射。
- 参数黄只用于参数值、占位符与缓存键。
- JDBC 蓝只用于数据库驱动和真实执行。
- 左侧章节导航持续显示四段：入口与定位、映射与执行、会话与缓存、边界与实践。

## Negative prompt

- 不做 IDE 截图、后台仪表盘仿制或代码雨。
- 不把 MyBatis 描述为自动生成 SQL 的全自动 ORM。
- 不把 `${}` 与 `#{}` 说成等价写法。
- 不暗示 DefaultSqlSession 可以被单例共享。
- 不使用连线穿过文字、孤立标点字幕、逐字卡拉 OK、空白大画布或重复目录。
