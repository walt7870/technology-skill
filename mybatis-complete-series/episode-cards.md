# 28 集逐集创作卡

## 01｜MyBatis 是什么：能力、组成与学习地图

- 开场类型：主题定义
- 开场：`MyBatis 是 Java 应用中的持久层框架。它连接业务对象与关系型数据库，让开发者继续编写和控制 SQL，同时统一参数绑定、语句执行、结果映射、会话与事务协作。`
- 核心：MyBatis 的定义；在 Java 应用与数据库之间的位置；Mapper、映射语句、Configuration、SqlSession、Executor 和 Handler；查询与写入、动态 SQL、复杂结果映射、存储过程、缓存、插件、日志；XML、注解与 Java DSL；Spring 和 Spring Boot 集成；它不负责 SQL 优化、索引设计和业务事务建模；全系列四章学习地图。
- 视觉：先显示 Java 应用—MyBatis—JDBC—数据库分层，再展开核心组成与能力地图，最后形成 28 集路线图。

## 02｜最小项目的完整生命周期

- 开场类型：执行轨迹
- 开场：`进程启动后，配置先变成 SqlSessionFactory；请求到达时创建 SqlSession；语句结束后，事务和连接必须回到确定状态。`
- 核心：依赖、配置文件、Mapper、XML；FactoryBuilder；openSession；commit、rollback、close；try-with-resources。
- 视觉：从启动到关闭的时间轴。

## 03｜properties 与 settings

- 开场类型：配置实验
- 开场：`只把 localCacheScope 从 SESSION 改成 STATEMENT，同一个会话里的第二次查询就会重新访问数据库。`
- 核心：属性优先级与默认值；常用 settings；自动映射；懒加载；执行器；超时、fetchSize、空值和枚举。
- 视觉：左右两次运行结果对照。

## 04｜配置组件怎样协作

- 开场类型：源码路径
- 开场：`Configuration 不是一份 XML 的镜像，而是别名、处理器、插件、环境和映射语句共同汇入的运行时注册表。`
- 核心：typeAliases、typeHandlers、objectFactory、plugins、environments、transactionManager、dataSource、databaseIdProvider、mappers。
- 视觉：Configuration 注册表逐层填充。

## 05｜四类 Mapped Statement

- 开场类型：SQL 对照
- 开场：`SELECT 返回对象，UPDATE 返回影响行数；标签不同，但它们共享语句标识、参数映射、超时和执行方式。`
- 核心：select、insert、update、delete；parameterType、resultType/resultMap；statementType；timeout；fetchSize；flushCache/useCache。
- 视觉：四种语句属性表。

## 06｜参数名称从哪里来

- 开场类型：故障现场
- 开场：`BindingException 显示“Parameter 'name' not found”时，SQL 通常没错，真正丢失的是 Java 方法参数的名字。`
- 核心：单参数；多个参数；param1/arg0；`@Param`；对象、Map、集合和数组；useActualParamName。
- 视觉：方法签名到参数 Map 的展开过程。

## 07｜`#{}` 与 `${}`

- 开场类型：SQL 对照
- 开场：`同一段输入走过两条路径：一条变成问号并调用 setString，另一条未经转义直接进入 SQL 文本。`
- 核心：PreparedStatement；ParameterMapping；javaType/jdbcType；null；TypeHandler；动态表名和列名白名单；注入风险。
- 视觉：安全绑定路径与文本替换路径。

## 08｜动态 SQL 基础

- 开场类型：数据形状
- 开场：`四组筛选条件会产生十六种组合，手写字符串拼接最先失控的通常不是条件，而是多余的 AND、WHERE 和逗号。`
- 核心：if；choose/when/otherwise；where；set；trim；条件组合。
- 视觉：条件矩阵收敛成合法 SQL。

## 09｜动态 SQL 进阶

- 开场类型：配置实验
- 开场：`把一个空集合交给 foreach，是否生成括号、是否跳过节点，取决于 nullable 和脚本节点的实际配置。`
- 核心：foreach；bind；OGNL 上下文；注解中的 script；LanguageDriver；XML、FreeMarker、Velocity、Thymeleaf 边界。
- 视觉：动态节点树与最终 SQL。

## 10｜resultType 与自动映射

- 开场类型：数据形状
- 开场：`结果集只有列，没有 Java 属性。user_id 能否进入 userId，取决于列标签、命名规则和自动映射策略。`
- 核心：Map、POJO、基础类型；useColumnLabel；mapUnderscoreToCamelCase；PARTIAL/FULL/NONE；未知列行为。
- 视觉：列到属性的映射表。

## 11｜ResultMap 与不可变对象

- 开场类型：源码路径
- 开场：`ResultSetHandler 读到一行数据后，不一定调用 setter；constructor、idArg 和 arg 可以直接选择构造器。`
- 核心：resultMap；id/result；constructor；参数名映射；columnPrefix；复用与继承；autoMapping 属性。
- 视觉：一行数据进入构造器。

## 12｜association 与 collection

- 开场类型：SQL 对照
- 开场：`联表返回五十行，不代表要创建五十个 Blog。id 映射决定哪些行属于同一个父对象。`
- 核心：一对一、一对多；nested results；去重；ofType/javaType；notNullColumn；resultOrdered；columnPrefix。
- 视觉：扁平联表结果折叠成对象图。

## 13｜懒加载、嵌套查询与 N+1

- 开场类型：资源账本
- 开场：`列表页显示二十篇文章，日志却出现二十一条 SQL；多出来的二十条来自每个对象第一次访问作者属性。`
- 核心：nested select；lazyLoadingEnabled；fetchType；aggressiveLazyLoading；触发方法；N+1；批量预取与联表。
- 视觉：查询计数器从 1 增长到 21。

## 14｜复杂结果边界

- 开场类型：执行轨迹
- 开场：`一条存储过程调用可以返回多个结果集、输出参数和游标，普通的 resultType 已经无法描述完整协议。`
- 核心：discriminator；multiple result sets；resultSets；CALLABLE；IN/OUT/INOUT；Cursor；ResultHandler。
- 视觉：数据库一次返回多条结果通道。

## 15｜主键、复用 SQL 与多数据库

- 开场类型：配置实验
- 开场：`同一个 insert 在 MySQL 可以读取 generated keys，在不支持的数据库上则要先执行 selectKey。`
- 核心：useGeneratedKeys/keyProperty/keyColumn；selectKey BEFORE/AFTER；sql/include/property；databaseId；注解、Provider、SQL Builder。
- 视觉：三种主键生成时序对照。

## 16｜启动解析进入 Configuration

- 开场类型：源码路径
- 开场：`XMLConfigBuilder 完成工作后，文件节点已经消失，留下的是 Environment、TypeHandlerRegistry 和 MappedStatement 等运行时对象。`
- 核心：XMLConfigBuilder；XMLMapperBuilder；MapperAnnotationBuilder；StrictMap；ResultMap 解析；未完成元素重试。
- 视觉：解析器把文档树转换为注册表。

## 17｜MapperProxy 与 MapperMethod

- 开场类型：执行轨迹
- 开场：`代理收到的不是 SQL，而是 Method。它先判断默认方法，再从缓存取得 MapperMethod，最后选择 selectOne 或 selectList。`
- 核心：MapperRegistry；MapperProxyFactory；方法缓存；MapperMethod.SqlCommand；MethodSignature；返回类型分派。
- 视觉：Method 到 SqlSession 方法的路由表。

## 18｜SqlSource 与 BoundSql

- 开场类型：数据形状
- 开场：`MappedStatement 保存的是生成 SQL 的能力；真正交给 JDBC 的文本和参数顺序，存在每次调用产生的 BoundSql 中。`
- 核心：StaticSqlSource、DynamicSqlSource、RawSqlSource；DynamicContext；SqlNode；OGNL；ParameterMapping；additionalParameters。
- 视觉：模板、节点树、BoundSql 三阶段。

## 19｜三种 Executor

- 开场类型：资源账本
- 开场：`连续执行一千次更新，SIMPLE 创建一千次语句，REUSE 复用语句，BATCH 则把数据库往返压到刷新时刻。`
- 核心：BaseExecutor；SIMPLE、REUSE、BATCH；query/update；local cache；deferredLoad；flushStatements；批处理结果。
- 视觉：语句创建次数和网络往返计数。

## 20｜三个 Handler 落到 JDBC

- 开场类型：源码路径
- 开场：`RoutingStatementHandler 选择实现后，prepare、parameterize、query 三个阶段分别由不同处理器接管。`
- 核心：StatementHandler；ParameterHandler；ResultSetHandler；PreparedStatementHandler；key generator；多结果集处理。
- 视觉：JDBC 操作按阶段拆分。

## 21｜类型、对象与反射体系

- 开场类型：数据形状
- 开场：`数据库返回 VARCHAR，领域对象需要枚举，构造器又没有无参版本；三种不匹配由三个扩展点分别解决。`
- 核心：TypeHandlerRegistry；BaseTypeHandler；Enum handlers；ObjectFactory；Reflector；MetaClass；MetaObject；ObjectWrapper。
- 视觉：类型转换、对象创建、属性写入三条链。

## 22｜SqlSession 与事务边界

- 开场类型：故障现场
- 开场：`两个线程共享 DefaultSqlSession 时，执行器、本地缓存和连接状态也被共享；错误不是偶发，而是生命周期设计已经失效。`
- 核心：DefaultSqlSession 非线程安全；SqlSessionFactory；JdbcTransaction/ManagedTransaction；autoCommit；commit/rollback/close；连接范围。
- 视觉：两个线程争用一个会话与正确隔离对照。

## 23｜一级缓存与二级缓存

- 开场类型：配置实验
- 开场：`同一查询第二次没有出现在数据库日志里；执行 update 后再次查询，SQL 又出现了。缓存键和失效动作解释了整个过程。`
- 核心：PerpetualCache；CacheKey；localCacheScope；clear 条件；namespace cache；cache-ref；decorators；TransactionalCache。
- 视觉：缓存命中、失效、提交三个状态。

## 24｜插件、日志与异常

- 开场类型：源码路径
- 开场：`插件只能拦截 Executor、StatementHandler、ParameterHandler 和 ResultSetHandler 的特定方法；拦截点之外的行为不会自动经过插件。`
- 核心：Interceptor/Plugin/Invocation；代理链顺序；修改 SQL 的风险；LogFactory；日志实现选择；ErrorContext；异常翻译入口。
- 视觉：四类扩展点与代理链。

## 25｜性能、安全与测试

- 开场类型：资源账本
- 开场：`一次请求的数据库成本由 SQL 次数、扫描行数、返回行数、连接占用时间和对象数量共同组成。`
- 核心：分页与 RowBounds 边界；Cursor/ResultHandler；fetchSize、timeout；批处理；N+1；`${}`；慢 SQL；集成测试与真实数据库证据。
- 视觉：请求成本仪表与排查顺序。

## 26｜MyBatis-Spring

- 开场类型：边界判断
- 开场：`Spring 容器里不应该把 DefaultSqlSession 当普通单例注入；SqlSessionTemplate 才是可共享的会话入口。`
- 核心：SqlSessionFactoryBean；SqlSessionTemplate；MapperFactoryBean；MapperScan；异常转换；线程安全；直接 API 的限制。
- 视觉：Spring Bean 到真实事务会话的代理关系。

## 27｜Spring 事务、Boot 与批处理

- 开场类型：配置实验
- 开场：`事务管理器和 SqlSessionFactory 使用不同 DataSource 时，注解仍会生效，但 MyBatis 不会加入那条事务。`
- 核心：DataSourceTransactionManager；事务同步；Boot 自动扫描；properties/customizers；VFS；多数据源；lazy mapper；Spring Batch。
- 视觉：正确与错误的数据源绑定图。

## 28｜Dynamic SQL、Generator 与演进路线

- 开场类型：SQL 对照
- 开场：`同一条动态查询可以写成 XML 节点树，也可以写成类型安全 DSL；Generator 2.0 默认选择的是后者。`
- 核心：Dynamic SQL 2.0 的 select/insert/update/delete、join、subquery、Kotlin；Generator target runtime；插件；生成代码边界；版本选择。
- 视觉：XML、DSL、生成器三条工作流收束为同一 Mapper。
