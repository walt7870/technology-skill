# Spring Boot 源码核心类地图

## 1. 启动入口层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `SpringApplication` | `spring-boot` | Spring Boot 启动总控类 | `run()`、`prepareEnvironment()`、`createApplicationContext()`、`refreshContext()` |
| `SpringApplicationRunListeners` | `spring-boot` | 管理一组启动监听器 | `starting()`、`environmentPrepared()`、`contextPrepared()`、`started()`、`ready()` |
| `EventPublishingRunListener` | `spring-boot` | 把启动阶段事件发布为 Spring 事件 | `starting()`、`environmentPrepared()`、`contextLoaded()` |
| `DefaultBootstrapContext` | `spring-boot` | 启动早期上下文，用于 Environment 准备前后共享对象 | `register()`、`get()`、`close()` |
| `ApplicationStartup` | `spring-core` | 记录启动步骤，便于诊断启动耗时 | `start()` |

## 2. 配置与环境层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `ConfigurableEnvironment` | `spring-core` | 保存属性源、Profile 和运行环境 | `getPropertySources()`、`setActiveProfiles()` |
| `MutablePropertySources` | `spring-core` | 管理多个 `PropertySource` 的顺序 | `addFirst()`、`addLast()`、`addBefore()` |
| `ConfigDataEnvironmentPostProcessor` | `spring-boot` | 加载 `application.yml`、Profile 配置和导入配置 | `postProcessEnvironment()` |
| `ConfigDataEnvironment` | `spring-boot` | ConfigData 加载主控对象 | `processAndApply()` |
| `Binder` | `spring-boot` | 把配置属性绑定到 Java 对象 | `bind()` |

## 3. 上下文与 BeanFactory 层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `ConfigurableApplicationContext` | `spring-context` | Spring 应用上下文接口 | `refresh()`、`getBeanFactory()` |
| `AbstractApplicationContext` | `spring-context` | `refresh()` 主流程模板 | `refresh()`、`invokeBeanFactoryPostProcessors()`、`finishBeanFactoryInitialization()` |
| `GenericApplicationContext` | `spring-context` | 通用 ApplicationContext 实现 | `getDefaultListableBeanFactory()` |
| `ServletWebServerApplicationContext` | `spring-boot` | Servlet Web 应用上下文，负责启动内嵌 WebServer | `onRefresh()`、`createWebServer()` |
| `DefaultListableBeanFactory` | `spring-beans` | BeanDefinition 注册表和 Bean 创建核心容器 | `registerBeanDefinition()`、`getBean()`、`preInstantiateSingletons()` |

## 4. BeanDefinition 与配置类解析层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `BeanDefinition` | `spring-beans` | Bean 的元数据描述 | `getBeanClassName()`、`getScope()` |
| `AnnotatedBeanDefinitionReader` | `spring-context` | 注册注解类为 BeanDefinition | `registerBean()` |
| `ClassPathBeanDefinitionScanner` | `spring-context` | 扫描 classpath 中的候选组件 | `doScan()` |
| `ConfigurationClassPostProcessor` | `spring-context` | 解析配置类、`@ComponentScan`、`@Import`、`@Bean` | `postProcessBeanDefinitionRegistry()` |
| `ConfigurationClassParser` | `spring-context` | 配置类解析器 | `parse()`、`processConfigurationClass()` |
| `ConfigurationClassBeanDefinitionReader` | `spring-context` | 把配置类解析结果加载为 BeanDefinition | `loadBeanDefinitions()` |

## 5. 自动配置层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `AutoConfigurationImportSelector` | `spring-boot-autoconfigure` | 自动配置导入选择器 | `selectImports()`、`getAutoConfigurationEntry()` |
| `ImportCandidates` | `spring-boot` | 读取自动配置候选列表 | `load()` |
| `AutoConfigurationMetadataLoader` | `spring-boot-autoconfigure` | 读取自动配置元数据 | `loadMetadata()` |
| `AutoConfigurationImportFilter` | `spring-boot-autoconfigure` | 自动配置候选过滤器 | `match()` |
| `ConditionEvaluator` | `spring-context` | 判断条件注解是否匹配 | `shouldSkip()` |
| `SpringBootCondition` | `spring-boot-autoconfigure` | Boot 条件判断基类 | `matches()` |
| `OnClassCondition` | `spring-boot-autoconfigure` | 判断 classpath 是否存在某些类 | `getMatchOutcome()` |
| `OnBeanCondition` | `spring-boot-autoconfigure` | 判断容器中是否已有 Bean | `getMatchOutcome()` |

## 6. Bean 创建与依赖注入层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `AbstractBeanFactory` | `spring-beans` | `getBean()` 主流程 | `doGetBean()` |
| `AbstractAutowireCapableBeanFactory` | `spring-beans` | Bean 创建、注入、初始化核心类 | `createBean()`、`doCreateBean()`、`populateBean()`、`initializeBean()` |
| `ConstructorResolver` | `spring-beans` | 构造器选择和构造器注入 | `autowireConstructor()` |
| `AutowiredAnnotationBeanPostProcessor` | `spring-beans` | 处理 `@Autowired`、`@Value` | `postProcessProperties()` |
| `CommonAnnotationBeanPostProcessor` | `spring-context` | 处理 `@PostConstruct`、`@PreDestroy`、`@Resource` | `postProcessProperties()` |
| `DefaultSingletonBeanRegistry` | `spring-beans` | 单例缓存和循环依赖相关逻辑 | `getSingleton()`、`addSingletonFactory()` |

## 7. AOP 与事务层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `AbstractAutoProxyCreator` | `spring-aop` | 自动代理创建器 | `postProcessAfterInitialization()`、`wrapIfNecessary()` |
| `AnnotationAwareAspectJAutoProxyCreator` | `spring-aop` | 支持 AspectJ 注解的代理创建器 | `findCandidateAdvisors()` |
| `ProxyFactory` | `spring-aop` | 创建代理对象 | `getProxy()` |
| `JdkDynamicAopProxy` | `spring-aop` | JDK 动态代理实现 | `invoke()` |
| `CglibAopProxy` | `spring-aop` | CGLIB 代理实现 | `getProxy()` |
| `TransactionInterceptor` | `spring-tx` | 声明式事务方法拦截器 | `invoke()` |
| `TransactionAspectSupport` | `spring-tx` | 事务创建、提交、回滚模板逻辑 | `invokeWithinTransaction()` |
| `PlatformTransactionManager` | `spring-tx` | 事务管理器接口 | `getTransaction()`、`commit()`、`rollback()` |

## 8. Web 启动与请求处理层

| 类 | 模块 | 职责 | 重点方法 |
| --- | --- | --- | --- |
| `WebServerFactory` | `spring-boot` | 创建 WebServer 的工厂接口 | `getWebServer()` |
| `TomcatServletWebServerFactory` | `spring-boot` | 创建内嵌 Tomcat | `getWebServer()` |
| `DispatcherServlet` | `spring-webmvc` | Spring MVC 前端控制器 | `doDispatch()` |
| `HandlerMapping` | `spring-webmvc` | 根据请求查找处理器 | `getHandler()` |
| `RequestMappingHandlerMapping` | `spring-webmvc` | 维护 `@RequestMapping` 到方法的映射 | `getHandlerInternal()` |
| `HandlerAdapter` | `spring-webmvc` | 调用处理器的适配器 | `handle()` |
| `RequestMappingHandlerAdapter` | `spring-webmvc` | 调用 Controller 方法 | `invokeHandlerMethod()` |
| `HandlerMethodArgumentResolver` | `spring-webmvc` | 解析 Controller 方法参数 | `resolveArgument()` |
| `HandlerMethodReturnValueHandler` | `spring-webmvc` | 处理 Controller 返回值 | `handleReturnValue()` |

