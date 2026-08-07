# Spring Boot 深入原理与工程设计视频清单

输出目录：`/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/springboot_deep_series`

质检记录：
- 已完成 12 集 MP4 渲染。
- 已完成 HyperFrames `lint` / `validate` / `inspect --samples 12` 检查；12 集均为 `0 layout issues`。
- 已抽取每集 4 张关键帧，生成总览图：`/Users/niu/Documents/Codex/2026-06-21/10-kakfa/outputs/springboot_deep_series/stills/final/contact-sheet.jpg`。
- 文本检查未发现“面试”字样。
- EP01-EP02 为 30fps；EP03-EP12 为 15fps。内容以图文讲解和轻动画为主，时长与配音已按最终音频校准。

| 集数 | 标题 | 时长 | 视频文件 |
|---|---|---:|---|
| EP01 | Spring 到底解决了什么 | 05:51 | `springboot-deep-ep01-why-spring.mp4` |
| EP02 | ApplicationContext 启动全链路 | 05:37 | `springboot-deep-ep02-applicationcontext-startup.mp4` |
| EP03 | 自动配置为什么能少写配置 | 05:03 | `springboot-deep-ep03-autoconfiguration.mp4` |
| EP04 | Bean 生命周期与扩展点 | 04:48 | `springboot-deep-ep04-bean-lifecycle-extension.mp4` |
| EP05 | AOP、代理与声明式能力 | 04:44 | `springboot-deep-ep05-aop-proxy-declarative.mp4` |
| EP06 | Spring MVC 请求处理链路 | 04:59 | `springboot-deep-ep06-springmvc-request-chain.mp4` |
| EP07 | 数据访问与事务底层逻辑 | 04:55 | `springboot-deep-ep07-transaction-resource-binding.mp4` |
| EP08 | 配置体系、Profile 与外部化配置 | 04:52 | `springboot-deep-ep08-configuration-profile.mp4` |
| EP09 | 运行期观测、健康检查与诊断 | 04:33 | `springboot-deep-ep09-actuator-observability.mp4` |
| EP10 | 启动优化、运行性能与优雅停机 | 04:36 | `springboot-deep-ep10-performance-graceful-shutdown.mp4` |
| EP11 | Spring Security 的过滤器链设计 | 04:43 | `springboot-deep-ep11-spring-security-chain.mp4` |
| EP12 | Spring 体系的工程边界与架构取舍 | 04:58 | `springboot-deep-ep12-architecture-boundaries.mp4` |

## 内容覆盖

1. Spring 解决的问题：IoC、DI、BeanDefinition、生命周期、设计模式、Spring Boot 的位置。
2. 启动链路：`SpringApplication.run`、Environment、BeanDefinition 加载、refresh、事件和失败收尾。
3. 自动配置：Starter、AutoConfiguration、条件注解、配置属性绑定、用户配置优先。
4. Bean 生命周期：蓝图修改、后处理器、初始化和销毁、循环依赖、作用域与工程边界。
5. AOP 与代理：横切关注点、JDK/CGLIB、Advisor、调用边界、事务缓存权限等声明式能力。
6. Spring MVC：Servlet 容器、DispatcherServlet、HandlerMapping、HandlerAdapter、MessageConverter、Filter/Interceptor/Advice。
7. 数据访问与事务：TransactionManager、ThreadLocal 资源绑定、传播行为、回滚规则、连接池容量与跨系统边界。
8. 配置体系：PropertySource 优先级、Profile、Binder、校验、敏感配置、容量参数。
9. 运行期观测：Actuator、Micrometer、health、liveness/readiness、日志指标追踪、告警和安全边界。
10. 性能与停机：启动成本、Lazy、AOT、线程池/连接池/队列、吞吐估算、K8s 优雅停机。
11. Spring Security：DelegatingFilterProxy、SecurityFilterChain、AuthenticationManager、授权、SecurityContext、Session/JWT 取舍。
12. 工程架构：分层、模块化、领域模型、同步/异步/消息、单体到微服务演进、框架和业务边界。
