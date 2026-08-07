# 第 01 集｜MyBatis 是什么：能力、组成与学习地图

## 00｜MyBatis 是什么

MyBatis 是 Java 应用中的持久层框架。它连接业务对象与关系型数据库。开发者继续编写和控制 SQL。框架统一参数绑定、语句执行、结果映射、会话与事务协作。它不隐藏数据库，而是集中管理 SQL 与 Java 代码的转换。

## 01｜它位于系统哪一层

在常见 Java 应用中，Controller 接收请求。Service 编排业务，Mapper 负责数据访问。MyBatis 位于 Mapper 与 JDBC 之间。向上，它接收 Java 方法和参数。向下，它使用 JDBC 连接数据库。数据库仍负责解析 SQL、选择计划、读取索引和执行事务。

## 02｜它包含哪些核心部分

Mapper 接口提供 Java 调用入口。XML、注解或 Java DSL 描述 SQL。Configuration 保存框架设置和映射信息。SqlSession 提供执行与事务入口。Executor 组织查询和更新。多个 Handler 分别处理语句、参数和结果。TypeHandler 转换 Java 类型与 JDBC 类型。

## 03｜它能完成哪些数据操作

MyBatis 可以执行查询、插入、更新和删除。它也能调用存储过程、读取生成主键和处理批量更新。大量结果可以使用游标或结果处理器逐步读取。简单查询可映射为基础类型、Map 或普通对象。复杂查询可组装一对一、一对多和多层对象结构。

## 04｜SQL 可以怎样编写

SQL 可以放在 Mapper XML 中。它也可以写在注解或 Provider 方法里。条件较多时，可以使用 if、choose 和 where。set 与 foreach 负责更新列和集合。MyBatis 还提供 SQL Builder。独立的 MyBatis Dynamic SQL 则提供类型安全 DSL。不同写法最终都会生成 SQL 文本和参数列表。

## 05｜一次调用大致怎样运行

业务代码调用 Mapper 方法后，动态代理先定位映射语句。映射配置根据参数生成 BoundSql。参数处理器把 Java 值绑定到预编译语句。Executor 通过 JDBC 发起查询或更新。数据库返回结果后，结果处理器按 ResultMap 创建对象。TypeHandler 完成其中的类型转换。

## 06｜映射能力解决什么问题

数据库结果由行和列组成。Java 代码使用对象、属性、集合和枚举。MyBatis 可以自动匹配简单列名。ResultMap 可明确指定构造器、属性、关联对象和集合。它还支持分支映射、多结果集和输出参数。复杂数据库结果因此可以进入清晰的 Java 模型。

## 07｜运行期还有哪些能力

MyBatis 提供会话级一级缓存。它也支持按 Mapper namespace 配置二级缓存。三种 Executor 对应普通执行、语句复用和批处理。插件可以拦截执行器与几个核心 Handler。日志能够输出语句、参数和结果数量。使用这些能力时，仍要明确事务和一致性边界。

## 08｜它怎样进入 Spring 应用

MyBatis-Spring 会创建会话工厂。这个工厂就是 SqlSessionFactory。它还管理线程安全的 SqlSessionTemplate。Mapper 也会被注册为 Spring Bean。MyBatis 因此可以参与 Spring 事务。持久层异常也能转换为 Spring 数据访问异常。Spring Boot Starter 负责识别数据源。它也会扫描 Mapper 并装配常用组件。

## 09｜它的生态还包括什么

MyBatis Generator 可根据数据库表生成模型和基础代码。它主要减少重复 CRUD。MyBatis Dynamic SQL 提供类型安全 DSL。DSL 会生成完整语句和参数。它同时支持 Java 与 Kotlin。社区还提供脚本语言驱动和框架集成。核心框架、Spring 集成与这些工具各有职责。

## 10｜它不替代哪些工作

MyBatis 不会自动选择索引，也不会把低效 SQL 变快。它同样不会替应用决定事务边界。错误的动态 SQL 仍会产生全表扫描。文本替换仍可能造成注入。嵌套查询也可能形成 N 加一。数据库设计、SQL 质量和生产观测仍属于工程责任。

## 11｜后续内容怎样展开

完整理解 MyBatis 可以分成四层。第一层是配置、语句和参数。第二层是动态 SQL 与结果映射。第三层沿代理和 BoundSql 进入执行内核。这里还包括 Executor 与多个 Handler。第四层处理缓存、插件、性能和安全。Spring 事务与生态工具也位于这一层。后续内容会沿这条路径逐层展开。
