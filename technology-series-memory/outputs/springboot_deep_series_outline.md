# Spring / Spring Boot 深入原理系列大纲

定位：每集 5 到 10 分钟，面向已经写过 Java 后端、但希望把 Spring 和 Spring Boot 从底层机制到工程运行理解透的人。系列不按零散注解罗列，而是按“为什么这样设计、启动时发生什么、运行时如何协作、关闭时如何收束”来组织。

系列名建议：Spring Boot 深入原理与工程设计

统一标签建议：Spring Boot, Spring Framework, Java 后端, 微服务, 架构设计

## 第01集：Spring 到底解决了什么

核心问题：为什么 Java 应用需要 IoC 容器，Spring 为什么不只是“帮你 new 对象”。

内容结构：
- 传统对象创建的问题：依赖关系散落、构造顺序难控、替换实现困难、测试成本高。
- IoC 与 DI：控制权从业务代码移到容器，业务对象只表达依赖，不负责全局装配。
- BeanDefinition：容器先理解对象蓝图，再创建对象实例。
- Bean 生命周期：实例化、属性填充、Aware 回调、BeanPostProcessor、初始化、销毁。
- 设计模式：工厂、模板方法、策略、代理、观察者在 Spring 中如何出现。
- Spring Boot 的位置：不是替代 Spring，而是把配置、依赖、运行环境和约定打包成可启动应用。

## 第02集：ApplicationContext 启动全链路

核心问题：`SpringApplication.run()` 背后到底跑了哪些阶段。

内容结构：
- 启动入口：main 方法、SpringApplication、ApplicationContext 类型选择。
- Environment 准备：命令行参数、配置文件、Profile、系统环境变量。
- BeanDefinition 加载：扫描、注册、条件判断、配置类解析。
- refresh 主流程：BeanFactory 准备、BeanFactoryPostProcessor、单例 Bean 实例化。
- 事件机制：ApplicationStartingEvent 到 ApplicationReadyEvent 的作用。
- 失败路径：启动失败如何触发 FailureAnalyzer 和上下文关闭。

## 第03集：自动配置为什么能“少写配置”

核心问题：Spring Boot 自动配置不是魔法，而是条件化装配和约定组合。

内容结构：
- Starter 与 AutoConfiguration 的关系：依赖带来能力，自动配置决定是否启用。
- 条件注解：`@ConditionalOnClass`、`@ConditionalOnMissingBean`、`@ConditionalOnProperty`。
- 配置属性绑定：`@ConfigurationProperties` 如何把外部配置变成类型安全对象。
- Import 机制：自动配置类如何进入容器。
- 用户配置优先：为什么自定义 Bean 能覆盖默认行为。
- 设计模式：策略选择、责任链式条件判断、约定优于配置。

## 第04集：Bean 生命周期与扩展点

核心问题：Spring 的强大来自生命周期中的可插拔扩展点。

内容结构：
- BeanDefinitionRegistryPostProcessor 与 BeanFactoryPostProcessor：实例化前改蓝图。
- BeanPostProcessor：实例化后包裹对象、注入代理、触发初始化。
- InitializingBean、`@PostConstruct`、destroy 回调的边界。
- 循环依赖：三级缓存解决的是什么，为什么构造器循环依赖不适合解决。
- 作用域：singleton、prototype、request、session 的真实语义。
- 工程建议：扩展点很强，但越靠底层越要谨慎。

## 第05集：AOP、代理与声明式能力

核心问题：为什么事务、缓存、权限、日志可以“贴”在业务方法外面。

内容结构：
- 横切关注点：业务逻辑之外的通用行为。
- JDK 动态代理与 CGLIB 代理：接口代理和类代理的取舍。
- Pointcut、Advice、Advisor 的协作关系。
- 代理调用边界：同类内部方法调用为什么可能绕过代理。
- 设计模式：代理模式、装饰器、责任链。
- 实战判断：什么时候用 AOP，什么时候直接写显式代码更清楚。

## 第06集：Spring MVC 请求处理链路

核心问题：一个 HTTP 请求从进来到返回，经过了哪些组件。

内容结构：
- Servlet 容器与 DispatcherServlet 的边界。
- HandlerMapping 如何找到 Controller。
- HandlerAdapter 如何调用方法并处理参数绑定。
- MessageConverter 如何完成 JSON 序列化和反序列化。
- Filter、Interceptor、ControllerAdvice 的层级差异。
- 异常处理与统一响应：不要让异常直接泄漏到接口层。

## 第07集：数据访问与事务底层逻辑

核心问题：`@Transactional` 不是简单 try-catch，它依赖代理、事务管理器和资源绑定。

内容结构：
- DataSource、连接池、JdbcTemplate、JPA Repository 的分层。
- PlatformTransactionManager 的职责。
- ThreadLocal 资源绑定：同一线程内复用连接和事务上下文。
- 传播行为：REQUIRED、REQUIRES_NEW、NESTED 的实际含义。
- 回滚规则：运行时异常、受检异常和手动回滚。
- 常见坑：自调用、异步线程、过长事务、事务包住远程调用。

## 第08集：配置体系、Profile 与外部化配置

核心问题：Spring Boot 应用如何在不同环境中保持同一套代码。

内容结构：
- 配置来源优先级：命令行、环境变量、配置文件、默认值。
- Profile 的作用：切换配置集合，而不是复制业务代码。
- Binder 与类型转换：字符串配置如何绑定到强类型对象。
- 配置校验：启动时失败比运行时失败更可控。
- Secrets 与敏感配置：为什么不能把密码写进仓库。
- 与 Spring Cloud Config、Kubernetes ConfigMap/Secret 的关系。

## 第09集：运行期观测、健康检查与诊断

核心问题：应用启动成功不等于运行健康。

内容结构：
- Actuator：health、metrics、info、env、loggers 的用途。
- Micrometer：指标抽象如何对接 Prometheus 等后端。
- 日志、指标、链路追踪三者分别解决什么问题。
- 健康检查：liveness 和 readiness 的差异。
- 线程池、连接池、GC、接口延迟如何联动定位问题。
- 生产建议：暴露端点要有权限边界。

## 第10集：启动优化、运行性能与优雅停机

核心问题：Spring Boot 工程的生命周期不止启动，还包括运行成本和退出收束。

内容结构：
- 启动耗时来源：类路径扫描、自动配置、Bean 初始化、外部连接。
- Lazy Initialization 的收益和风险。
- AOT 与 Native Image 的方向：减少反射和运行时推断成本。
- 线程池、连接池、Tomcat/Jetty/Undertow 参数对吞吐的影响。
- 优雅停机：停止接收新请求，等待处理中请求完成，再释放资源。
- 容器化部署：探针、滚动发布、预热与流量摘除。

## 第11集：Spring Security 的过滤器链设计

核心问题：认证、授权为什么放在过滤器链里，SecurityContext 如何贯穿请求。

内容结构：
- DelegatingFilterProxy 与 FilterChainProxy。
- SecurityFilterChain 的匹配与执行顺序。
- AuthenticationManager、AuthenticationProvider、UserDetailsService。
- SecurityContextHolder 与线程边界。
- CSRF、CORS、Session、JWT 的场景取舍。
- 方法级权限与 Web 权限的分层。

## 第12集：Spring 体系的工程边界与架构取舍

核心问题：Spring 能解决很多基础设施问题，但不能替代业务建模和架构判断。

内容结构：
- 分层架构：Controller、Service、Repository 的职责边界。
- 模块化：按技术分包还是按业务能力分包。
- 领域模型：贫血模型、充血模型、应用服务的取舍。
- 同步调用、异步事件、消息队列的选择。
- 单体、模块化单体、微服务的演进路径。
- 最终总结：把 Spring 当工具箱，而不是把业务塞进注解里。

## 官方口径参考

- Spring Framework Reference：IoC Container、Bean lifecycle、AOP、Transaction Management、Spring MVC。
- Spring Boot Reference：SpringApplication、Externalized Configuration、Auto-configuration、Actuator、Graceful Shutdown。
- Spring Security Reference：Filter chain、Authentication、Authorization。
