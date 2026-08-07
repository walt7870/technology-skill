# Spring Boot 源码全流程：B站发布计划

## 发布设置

- 发布方式：20 集分别投稿，严格按 EP01 到 EP20 的顺序提交。
- 目标合集：`Spring Boot 源码全流程`（投稿完成后在创作中心按顺序归集）。
- 分区：科技 / 计算机技术（分区 ID：231）。
- 类型：自制。
- 转载：禁止转载。
- 标签：`SpringBoot`、`Spring源码`、`Java`、`后端开发`、`编程`、`源码分析`。
- 发布节奏：单线程上传；每集完成并核验后等待 90 秒，再提交下一集。
- 封面：`covers/ep01.jpg` 至 `covers/ep20.jpg`，均为对应视频片头标题帧，1920×1080。
- AI 生成声明：不添加。

## 统一简介尾部

《Spring Boot 源码全流程》共 20 集，基于 Spring Boot 4.1.0、Spring Framework 7.0.8 与 Java 25，从 `SpringApplication.run()` 出发，沿配置、容器、Bean、自动配置、AOP、事务、WebServer 和 Spring MVC 请求链逐层展开。每集围绕一个具体问题，把运行现象、核心类和真实方法调用放在同一条源码路径中说明。

## 分集元数据

### EP01

- 标题：`Spring Boot 源码全流程 01｜一个应用是怎样启动起来的`
- 摘要：一个磁盘上的 Spring Boot 工程，为什么执行 `SpringApplication.run()` 后就能读取配置、创建对象、监听端口并响应请求？本集先建立完整启动地图，讲清 Environment、BeanDefinition、Bean、ApplicationContext、refresh 与 WebServer 各自处在什么位置。
- 视频：`../outputs/springboot-source-ep01.mp4`
- 封面：`covers/ep01.jpg`

### EP02

- 标题：`Spring Boot 源码全流程 02｜run 方法如何编排启动`
- 摘要：从 `SpringApplication.run()` 入口顺着真实调用顺序，拆解 BootstrapContext、监听器、Environment、ApplicationContext、refresh、Runner 与 ReadyEvent。看懂 Boot 如何把多个阶段编排成一条可失败、可观测、可扩展的启动主线。
- 视频：`../outputs/springboot-source-ep02.mp4`
- 封面：`covers/ep02.jpg`

### EP03

- 标题：`Spring Boot 源码全流程 03｜容器未创建，启动事件为何已发生`
- 摘要：ApplicationContext 尚未创建时，Spring Boot 为什么已经能够发布 starting、environmentPrepared 等事件？本集追踪 `SpringApplicationRunListeners`、`EventPublishingRunListener` 与早期事件缓存，说明启动阶段如何向外暴露扩展点。
- 视频：`../outputs/springboot-source-ep03.mp4`
- 封面：`covers/ep03.jpg`

### EP04

- 标题：`Spring Boot 源码全流程 04｜同一配置写四遍，最终听谁的`
- 摘要：命令行、系统属性、环境变量和配置文件同时提供 `server.port` 时，最终值怎样确定？本集讲清 Environment、PropertySource、配置源顺序、宽松绑定，以及 `prepareEnvironment()` 怎样在 Bean 创建前完成配置准备。
- 视频：`../outputs/springboot-source-ep04.mp4`
- 封面：`covers/ep04.jpg`

### EP05

- 标题：`Spring Boot 源码全流程 05｜Spring Boot 怎样找到配置文件`
- 摘要：`application.yml` 并不是被一次性读取的。本集沿 `ConfigDataEnvironmentPostProcessor`、位置解析、资源加载、Profile 激活和 PropertySource 合并，解释包内外配置、prod 文件以及 location 参数怎样共同决定最终结果。
- 视频：`../outputs/springboot-source-ep05.mp4`
- 封面：`covers/ep05.jpg`

### EP06

- 标题：`Spring Boot 源码全流程 06｜同一段 main 为何启动三种容器`
- 摘要：普通任务、Spring MVC 与 WebFlux 都调用同一个 `run()`，为什么会得到不同的 ApplicationContext？本集追踪 WebApplicationType 判定、ApplicationContextFactory 选择与 `prepareContext()`，区分创建容器外壳和真正 refresh 的边界。
- 视频：`../outputs/springboot-source-ep06.mp4`
- 封面：`covers/ep06.jpg`

### EP07

- 标题：`Spring Boot 源码全流程 07｜Bean 未创建，容器先登记了什么`
- 摘要：Spring 为什么不在加载主类时立刻创建所有 Bean？本集从 `prepareContext()` 和 `SpringApplication.load()` 进入，讲清 BeanDefinition、BeanDefinitionRegistry、统一加载器与主配置类注册，建立“先登记定义、后创建对象”的准确模型。
- 视频：`../outputs/springboot-source-ep07.mp4`
- 封面：`covers/ep07.jpg`

### EP08

- 标题：`Spring Boot 源码全流程 08｜refresh 怎样把定义变成可用容器`
- 摘要：进入 `AbstractApplicationContext.refresh()` 前还主要是 BeanDefinition，返回后为什么已经能取得 Bean、处理事件并启动生命周期组件？本集总览 refresh 的十三个关键动作，明确处理器注册、基础设施建立、单例创建和完成刷新的先后关系。
- 视频：`../outputs/springboot-source-ep08.mp4`
- 封面：`covers/ep08.jpg`

### EP09

- 标题：`Spring Boot 源码全流程 09｜BeanFactory 创建 Bean 前的准备`
- 摘要：`prepareBeanFactory()` 不创建业务 Bean，却决定后续对象如何理解表达式、资源、Aware 回调和特殊依赖。本集拆解类加载器、表达式解析器、ApplicationContextAwareProcessor、ResolvableDependency 与默认基础设施的安装过程。
- 视频：`../outputs/springboot-source-ep09.mp4`
- 封面：`covers/ep09.jpg`

### EP10

- 标题：`Spring Boot 源码全流程 10｜配置类怎样变成 BeanDefinition`
- 摘要：容器最初只有主配置类的一份定义，为什么 refresh 途中会展开出大量 BeanDefinition？本集追踪 `invokeBeanFactoryPostProcessors()`、`ConfigurationClassPostProcessor`、配置模型解析和定义写回，说明工厂后处理器如何在对象创建前修改图纸。
- 视频：`../outputs/springboot-source-ep10.mp4`
- 封面：`covers/ep10.jpg`

### EP11

- 标题：`Spring Boot 源码全流程 11｜一个配置类怎样递归展开`
- 摘要：`@ComponentScan`、`@Import`、`@Bean` 和 DeferredImportSelector 为什么会把一个配置类递归扩展成完整定义集合？本集沿 `ConfigurationClassParser` 的解析链，说明扫描、导入、配置方法和去重校验如何协同工作。
- 视频：`../outputs/springboot-source-ep11.mp4`
- 封面：`covers/ep11.jpg`

### EP12

- 标题：`Spring Boot 源码全流程 12｜自动配置从哪里来`
- 摘要：引入一个 Web Starter 后，MVC、JSON 和服务器配置为什么会自动进入容器？本集从自动配置入口追到 `AutoConfigurationImportSelector`、`.imports` 候选、过滤与排序，解释自动配置只是候选配置类进入普通配置解析链的机制。
- 视频：`../outputs/springboot-source-ep12.mp4`
- 封面：`covers/ep12.jpg`

### EP13

- 标题：`Spring Boot 源码全流程 13｜自动配置为何会退让`
- 摘要：用户自己声明一个 Bean 后，框架默认 Bean 为什么会自动退出？本集追踪 `ConditionEvaluator`、SpringBootCondition、OnClassCondition 与 OnBeanCondition，讲清条件判断阶段、BeanDefinition 搜索范围和 `ConditionalOnMissingBean` 的覆盖逻辑。
- 视频：`../outputs/springboot-source-ep13.mp4`
- 封面：`covers/ep13.jpg`

### EP14

- 标题：`Spring Boot 源码全流程 14｜Bean 是怎样造出来的`
- 摘要：BeanDefinition 最终怎样变成可以使用的 Java 对象？本集沿 `getBean()`、`doGetBean()`、`createBean()` 与 `doCreateBean()`，拆解实例化、提前暴露、属性填充、初始化、销毁登记和单例缓存写入的完整生命周期。
- 视频：`../outputs/springboot-source-ep14.mp4`
- 封面：`covers/ep14.jpg`

### EP15

- 标题：`Spring Boot 源码全流程 15｜Spring 怎样找到要注入的 Bean`
- 摘要：字段、方法和构造器上的依赖，Spring 怎样从候选 Bean 中确定唯一对象并完成注入？本集讲清 AutowiredAnnotationBeanPostProcessor、DependencyDescriptor、类型匹配、Qualifier、Primary，以及三级缓存能解决和不能解决的循环依赖边界。
- 视频：`../outputs/springboot-source-ep15.mp4`
- 封面：`covers/ep15.jpg`

### EP16

- 标题：`Spring Boot 源码全流程 16｜Spring 怎样增强一个 Bean`
- 摘要：一个普通业务对象为什么能在不修改源码的情况下获得 AOP、事务等增强能力？本集从 BeanPostProcessor 的注册和执行顺序出发，追踪初始化前后回调、InstantiationAware 扩展点与自动代理创建器的接入位置。
- 视频：`../outputs/springboot-source-ep16.mp4`
- 封面：`covers/ep16.jpg`

### EP17

- 标题：`Spring Boot 源码全流程 17｜一个 Bean 怎样变成代理`
- 摘要：带有切面的业务 Bean 在什么时候被替换成代理对象？本集追踪 `AbstractAutoProxyCreator`、Advisor 搜索与匹配、ProxyFactory，以及 JDK 动态代理和 CGLIB 的选择过程，并解释自调用为什么绕过代理。
- 视频：`../outputs/springboot-source-ep17.mp4`
- 封面：`covers/ep17.jpg`

### EP18

- 标题：`Spring Boot 源码全流程 18｜Transactional 怎样生效`
- 摘要：方法上的 `@Transactional` 怎样变成一次真实的开启、提交或回滚操作？本集沿事务 Advisor、TransactionInterceptor、PlatformTransactionManager 与连接资源绑定链路，解释传播行为、异常回滚以及常见事务失效原因。
- 视频：`../outputs/springboot-source-ep18.mp4`
- 封面：`covers/ep18.jpg`

### EP19

- 标题：`Spring Boot 源码全流程 19｜8080 是怎样监听起来的`
- 摘要：内嵌 Tomcat 是在什么时候创建并真正绑定 8080 端口的？本集追踪 `ServletWebServerApplicationContext.onRefresh()`、WebServerFactory、TomcatWebServer 初始化、Lifecycle 启动和 WebServerInitializedEvent，区分服务器对象创建与端口开始监听。
- 视频：`../outputs/springboot-source-ep19.mp4`
- 封面：`covers/ep19.jpg`

### EP20

- 标题：`Spring Boot 源码全流程 20｜请求怎样进入 Controller`
- 摘要：浏览器发来的请求怎样从 DispatcherServlet 找到具体 Controller 方法，再变成 JSON 响应？本集沿 HandlerMapping、HandlerExecutionChain、HandlerAdapter、参数解析、方法调用、返回值处理和异常解析，走完一次 Spring MVC 请求的完整链路。
- 视频：`../outputs/springboot-source-ep20.mp4`
- 封面：`covers/ep20.jpg`
