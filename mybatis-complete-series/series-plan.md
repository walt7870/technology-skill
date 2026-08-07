# MyBatis 全链路科普系列

## 系列定位

- 系列名：MyBatis 全链路：从 SQL 映射到执行内核
- 集数：28 集
- 单集目标：4 至 6 分钟
- 受众：有 Java 与 SQL 基础，希望系统理解 MyBatis 的开发者
- 技术基线：
  - MyBatis Core 3.5.19
  - MyBatis-Spring 4.x / 3.x 的共同机制
  - MyBatis Spring Boot Starter 4.0
  - MyBatis Dynamic SQL 2.0
  - MyBatis Generator 2.0
- 发布状态：本地制作，不自动发布

## 第一章：建立完整使用模型

1. MyBatis 是什么：能力、组成与全系列学习地图
2. 最小项目的完整生命周期：启动、调用、提交、关闭
3. properties 与 settings：默认值怎样改变运行行为
4. aliases、handlers、environments 与 mappers：配置组件怎样协作
5. select、insert、update、delete：Mapped Statement 的共同结构
6. 参数解析：单参数、多参数、对象、Map 与 `@Param`

## 第二章：SQL 与结果映射

7. `#{}` 与 `${}`：预编译绑定和文本替换的真实差异
8. 动态 SQL 基础：if、choose、where、set 与 trim
9. 动态 SQL 进阶：foreach、bind、script、OGNL 与 LanguageDriver
10. resultType 与自动映射：一行数据怎样进入对象
11. ResultMap 深入：constructor、id、result 与不可变对象
12. association 与 collection：一对一、一对多和联表去重
13. 懒加载、嵌套查询与 N+1：便利背后的查询代价
14. discriminator、多结果集、存储过程与 Cursor：复杂结果边界
15. 主键、SQL 片段、databaseId、注解与 SQL Builder

## 第三章：执行内核

16. 启动解析：XML 和注解怎样进入 Configuration
17. MapperProxy 与 MapperMethod：接口方法怎样定位语句
18. SqlSource、DynamicContext 与 BoundSql：SQL 生成的中间形态
19. Executor：SIMPLE、REUSE、BATCH 与查询缓存入口
20. StatementHandler、ParameterHandler 与 ResultSetHandler
21. TypeHandler、ObjectFactory、MetaObject 与反射体系
22. SqlSession、Transaction 与 Connection：资源和线程边界
23. 一级缓存与二级缓存：CacheKey、namespace 和事务可见性
24. 插件、日志与异常：扩展点、拦截范围和可观测性

## 第四章：生产与生态

25. 性能、安全与测试：分页、流式读取、注入、超时和回归证据
26. MyBatis-Spring：SqlSessionFactoryBean、Template 与 Mapper 注入
27. Spring 事务、Boot 自动配置、多数据源与 Spring Batch
28. Dynamic SQL、Generator、Kotlin 与版本演进路线

## 完成标准

- 每集开场与上一集的入口类型不同。
- 每集脚本有具体 SQL、对象、调用轨迹或配置证据。
- 每集时间轴由真实配音字幕生成。
- 每集输出视频、脚本、时间轴、联系表和 QA 结果。
- 全系列覆盖矩阵不存在未归属的官方核心主题。
