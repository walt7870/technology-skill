# Spring Boot 源码全流程解读：20 集主线大纲

> 实作版本基线：Spring Boot 4.1.0、Spring Framework 7.0.8、Java 25。时长以真实 TTS 语义时间线为准，表内时长只作选题规划参考。

## 学习主线

```text
main()
  -> SpringApplication.run()
  -> 创建 BootstrapContext
  -> 发布启动事件
  -> 准备 Environment
  -> 创建 ApplicationContext
  -> 加载 BeanDefinition
  -> prepareContext()
  -> refresh()
  -> BeanFactoryPostProcessor
  -> BeanPostProcessor
  -> Bean 实例化、依赖注入、初始化
  -> 自动配置 Bean 生效
  -> AOP / 事务代理生成
  -> WebServer 启动
  -> DispatcherServlet 接管请求
  -> ApplicationReadyEvent
```

## 集数规划

| 集数 | 标题 | 时长建议 | 讲解重点 | 观众收获 |
| --- | --- | ---: | --- | --- |
| EP01 | 源码阅读总览：Spring Boot 把 Spring 包装了什么 | 6-7 分钟 | 全局地图、源码模块、启动链路、阅读方法 | 知道从哪里读源码、先抓哪几条主线 |
| EP02 | `SpringApplication.run()` 主流程 | 7-8 分钟 | `run()` 的主干步骤、监听器、环境、上下文、refresh | 能把启动过程拆成几段，而不是只记一个入口 |
| EP03 | 启动监听器与事件机制 | 6-7 分钟 | `SpringApplicationRunListeners`、`EventPublishingRunListener`、`ApplicationEventMulticaster` | 理解 Boot 如何在启动阶段开放扩展点 |
| EP04 | Environment 与配置源准备 | 7-8 分钟 | `ConfigurableEnvironment`、`PropertySource`、Profile、命令行参数 | 理解配置值从哪里来、优先级如何决定 |
| EP05 | `application.yml` 加载源码 | 7-8 分钟 | `ConfigDataEnvironmentPostProcessor`、ConfigData API、Profile 文件合并 | 理解 Boot 2.4 以后配置加载模型 |
| EP06 | ApplicationContext 如何选择和创建 | 6-7 分钟 | `ApplicationContextFactory`、Servlet/Reactive/普通上下文 | 明白不同应用类型为什么上下文不同 |
| EP07 | BeanDefinition 加载入口 | 7-8 分钟 | `AnnotatedBeanDefinitionReader`、`ClassPathBeanDefinitionScanner`、主类注册 | 理解 Bean 还没创建前，容器先登记什么 |
| EP08 | `refresh()` 十三步总览 | 8-9 分钟 | `AbstractApplicationContext.refresh()` 主流程 | 建立 Spring 容器启动的核心骨架 |
| EP09 | BeanFactory 准备阶段 | 6-7 分钟 | `prepareBeanFactory()`、类型转换、表达式、Aware、默认组件 | 理解 BeanFactory 如何具备创建 Bean 的能力 |
| EP10 | BeanFactoryPostProcessor 与配置类解析 | 8-9 分钟 | `invokeBeanFactoryPostProcessors()`、`ConfigurationClassPostProcessor` | 理解 `@Configuration`、`@Bean` 为什么能变成 BeanDefinition |
| EP11 | `@ComponentScan`、`@Import` 与配置类模型 | 8-9 分钟 | `ConfigurationClassParser`、`ComponentScanAnnotationParser`、`DeferredImportSelector` | 理解注解驱动装配的解析过程 |
| EP12 | 自动配置导入全链路 | 8-9 分钟 | `AutoConfigurationImportSelector`、`.imports`、候选配置、过滤 | 看懂自动配置从哪里来 |
| EP13 | 条件注解如何决定配置是否生效 | 7-8 分钟 | `ConditionEvaluator`、`SpringBootCondition`、`OnClassCondition`、`OnBeanCondition` | 理解 `ConditionalOnMissingBean` 的覆盖逻辑 |
| EP14 | Bean 创建生命周期源码 | 8-9 分钟 | `getBean()`、`doCreateBean()`、实例化、属性填充、初始化 | 理解一个 Bean 从定义到对象的全过程 |
| EP15 | 依赖注入与循环依赖边界 | 8-9 分钟 | `AutowiredAnnotationBeanPostProcessor`、构造器/字段注入、三级缓存 | 知道依赖如何解析，哪些循环依赖不能解决 |
| EP16 | BeanPostProcessor 与代理入口 | 7-8 分钟 | 初始化前后增强、`postProcessBeforeInitialization`、`postProcessAfterInitialization` | 理解 Spring 如何在不改业务类的情况下增强对象 |
| EP17 | AOP 代理生成源码 | 8-9 分钟 | `AbstractAutoProxyCreator`、Advisor 匹配、JDK Proxy、CGLIB | 理解代理对象为什么替换原始 Bean |
| EP18 | 声明式事务源码链路 | 8-9 分钟 | `TransactionInterceptor`、`PlatformTransactionManager`、传播行为 | 理解事务边界、失效原因、回滚链路 |
| EP19 | WebServer 启动源码 | 7-8 分钟 | `ServletWebServerApplicationContext`、`TomcatServletWebServerFactory` | 理解内嵌 Tomcat 如何被容器启动 |
| EP20 | 一次 HTTP 请求进入 Controller | 8-9 分钟 | `DispatcherServlet`、`HandlerMapping`、`HandlerAdapter`、参数解析、返回值处理 | 把 Spring Boot 启动结果和 Web 请求处理连起来 |

## 扩展集候选

| 候选主题 | 建议插入位置 | 拆分原因 |
| --- | --- | --- |
| MVC 参数绑定源码 | EP20 后 | `HandlerMethodArgumentResolver` 可以单独细讲 |
| 统一异常处理源码 | EP20 后 | `HandlerExceptionResolver`、`@ControllerAdvice` 是 Web 排查高频点 |
| Actuator 端点注册源码 | EP19 后 | 连接可观测与生产诊断 |
| Spring Security 过滤器链源码 | EP20 后 | `FilterChainProxy` 与 MVC 链路不是一条链 |
| Starter 与自定义自动配置 | EP13 后 | 可以把自动配置机制落到工程实践 |
| AOT 与 Native Image | 全系列后 | 属于 Spring Boot 3 深水区 |

## 每集固定结构

1. **位置图**：本集位于完整启动链路的哪一段。
2. **问题入口**：这一集解决一个具体问题，例如“配置为什么能在 Bean 创建前生效”。
3. **源码链路**：显示核心方法调用链，当前讲到哪一步就高亮哪一步。
4. **核心类地图**：列出本集 5-8 个核心类，说明职责。
5. **设计解释**：解释 Spring 为什么把流程拆成这种扩展点。
6. **小结回扣**：回到全流程图，说明下一集接哪里。
