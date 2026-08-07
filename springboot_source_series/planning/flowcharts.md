# Spring Boot 源码系列核心流程图

## 1. 启动总流程

```mermaid
flowchart TD
    A["main()"] --> B["SpringApplication.run()"]
    B --> C["创建 DefaultBootstrapContext"]
    C --> D["listeners.starting()"]
    D --> E["prepareEnvironment()"]
    E --> F["createApplicationContext()"]
    F --> G["prepareContext()"]
    G --> H["load() 注册主类 BeanDefinition"]
    H --> I["refreshContext()"]
    I --> J["AbstractApplicationContext.refresh()"]
    J --> K["finishRefresh()"]
    K --> L["listeners.started()"]
    L --> M["callRunners()"]
    M --> N["listeners.ready()"]
```

## 2. `SpringApplication.run()` 主链路

```mermaid
flowchart TD
    A["SpringApplication.run(String... args)"] --> B["DefaultBootstrapContext bootstrapContext"]
    B --> C["SpringApplicationRunListeners listeners"]
    C --> D["listeners.starting(bootstrapContext, mainClass)"]
    D --> E["ApplicationArguments applicationArguments"]
    E --> F["prepareEnvironment(listeners, bootstrapContext, args)"]
    F --> G["configureIgnoreBeanInfo(environment)"]
    G --> H["printBanner(environment)"]
    H --> I["createApplicationContext()"]
    I --> J["prepareContext(bootstrapContext, context, environment, listeners, args, banner)"]
    J --> K["refreshContext(context)"]
    K --> L["afterRefresh(context, args)"]
    L --> M["listeners.started(context, timeTaken)"]
    M --> N["callRunners(context, applicationArguments)"]
    N --> O["listeners.ready(context, timeTakenToReady)"]
```

## 3. Environment 配置加载

```mermaid
flowchart TD
    A["prepareEnvironment()"] --> B["getOrCreateEnvironment()"]
    B --> C["configureEnvironment()"]
    C --> D["绑定命令行参数"]
    D --> E["listeners.environmentPrepared()"]
    E --> F["EnvironmentPostProcessor"]
    F --> G["ConfigDataEnvironmentPostProcessor"]
    G --> H["读取 application.yml/properties"]
    H --> I["处理 spring.profiles.active"]
    I --> J["加载 profile 专属配置"]
    J --> K["合并 MutablePropertySources"]
    K --> L["bindToSpringApplication(environment)"]
```

## 4. `refresh()` 十三步骨架

```mermaid
flowchart TD
    A["AbstractApplicationContext.refresh()"] --> B["prepareRefresh()"]
    B --> C["obtainFreshBeanFactory()"]
    C --> D["prepareBeanFactory(beanFactory)"]
    D --> E["postProcessBeanFactory(beanFactory)"]
    E --> F["invokeBeanFactoryPostProcessors(beanFactory)"]
    F --> G["registerBeanPostProcessors(beanFactory)"]
    G --> H["initMessageSource()"]
    H --> I["initApplicationEventMulticaster()"]
    I --> J["onRefresh()"]
    J --> K["registerListeners()"]
    K --> L["finishBeanFactoryInitialization(beanFactory)"]
    L --> M["finishRefresh()"]
```

## 5. 自动配置导入

```mermaid
flowchart TD
    A["@SpringBootApplication"] --> B["@EnableAutoConfiguration"]
    B --> C["AutoConfigurationImportSelector"]
    C --> D["ImportCandidates.load()"]
    D --> E["读取 META-INF/spring/*.imports"]
    E --> F["去重与排除 exclude"]
    F --> G["AutoConfigurationImportFilter"]
    G --> H["OnClassCondition 等条件过滤"]
    H --> I["ConfigurationClassParser 继续解析"]
    I --> J["注册自动配置类 BeanDefinition"]
    J --> K["@Bean 方法注册业务 BeanDefinition"]
```

## 6. Bean 生命周期

```mermaid
flowchart TD
    A["getBean()"] --> B["doGetBean()"]
    B --> C["createBean()"]
    C --> D["resolveBeforeInstantiation()"]
    D --> E["doCreateBean()"]
    E --> F["createBeanInstance() 实例化"]
    F --> G["populateBean() 属性填充"]
    G --> H["initializeBean() 初始化"]
    H --> I["Aware 回调"]
    I --> J["BeanPostProcessor before"]
    J --> K["init-method / InitializingBean"]
    K --> L["BeanPostProcessor after"]
    L --> M["可能返回代理对象"]
    M --> N["放入 singletonObjects"]
```

## 7. AOP 与事务代理链路

```mermaid
flowchart TD
    A["Bean 初始化后"] --> B["AbstractAutoProxyCreator.postProcessAfterInitialization()"]
    B --> C["wrapIfNecessary()"]
    C --> D["查找 Advisor"]
    D --> E["判断切点是否匹配 Bean 方法"]
    E --> F["ProxyFactory"]
    F --> G{"接口代理还是类代理"}
    G --> H["JdkDynamicAopProxy"]
    G --> I["CglibAopProxy"]
    H --> J["代理对象进入容器"]
    I --> J
    J --> K["方法调用"]
    K --> L["MethodInterceptor 链"]
    L --> M["TransactionInterceptor"]
    M --> N["开启事务 -> 调用目标方法 -> 提交/回滚"]
```

## 8. WebServer 与请求处理

```mermaid
flowchart TD
    A["ServletWebServerApplicationContext.onRefresh()"] --> B["createWebServer()"]
    B --> C["getWebServerFactory()"]
    C --> D["TomcatServletWebServerFactory.getWebServer()"]
    D --> E["Tomcat.start()"]
    E --> F["HTTP 请求进入容器"]
    F --> G["Filter 链"]
    G --> H["DispatcherServlet.doDispatch()"]
    H --> I["HandlerMapping.getHandler()"]
    I --> J["HandlerAdapter.handle()"]
    J --> K["参数解析 HandlerMethodArgumentResolver"]
    K --> L["Controller 方法"]
    L --> M["返回值处理 HandlerMethodReturnValueHandler"]
    M --> N["响应写回客户端"]
```

