# EP01 源码阅读总览：Spring Boot 把 Spring 包装了什么

> 历史分镜草案。当前有效制作稿为 `../series/ep01/script.md`，数据源为 `../series-data.mjs`。

- 建议标题：Spring Boot 源码全流程 01：先建立启动全局地图
- 建议时长：6-7 分钟
- 核心问题：Spring Boot 启动到底不是“一个 run 方法”那么简单，它把哪些 Spring 能力组织到了一条可扩展的启动流水线里？
- 本集目标：让观众在读源码前先拿到地图，知道 Spring Boot、Spring Framework、Spring MVC、AOP、事务这些模块在启动链路中的位置。

## 画面总要求

- 左侧固定展示“启动主链路”，当前讲到哪一段就高亮哪一段。
- 右侧展示“核心类地图”，避免只听语音看不到关键类。
- 底部动态字幕只放当前句核心信息，不要遮挡流程图。
- 每个镜头最多展示 6-8 个核心节点，复杂流程分镜展开。

## 分镜脚本

### 00:00-00:25 开场：为什么源码要先看全局地图

**画面**

```text
Spring Boot 源码全流程

main()
  -> SpringApplication.run()
  -> Environment
  -> ApplicationContext
  -> refresh()
  -> Bean 创建
  -> 自动配置
  -> WebServer
  -> DispatcherServlet
```

**旁白**

这一期开始，我们不再从“Spring Boot 是什么”讲起，而是直接进入源码。读 Spring Boot 源码最容易卡住的地方，是一上来就扎进某个方法，然后很快迷路。更稳的方式，是先拿到全局地图：启动入口在哪里，配置什么时候加载，容器什么时候创建，自动配置什么时候导入，Bean 什么时候实例化，WebServer 又是在什么阶段启动。

**字幕要点**

```text
先拿地图，再进源码。
Spring Boot 启动是一条可扩展流水线。
```

### 00:25-01:15 Spring Boot 与 Spring Framework 的关系

**画面**

```text
Spring Boot
  - SpringApplication
  - 自动配置
  - Starter
  - 内嵌 WebServer
  - Actuator

Spring Framework
  - ApplicationContext
  - BeanFactory
  - IoC
  - AOP
  - MVC
  - Transaction
```

**旁白**

Spring Boot 不是替代 Spring Framework。它更像是在 Spring Framework 之上，补了一套应用启动、默认装配和生产工程能力。真正创建 Bean 的还是 BeanFactory，真正管理上下文的还是 ApplicationContext，真正处理 Web 请求的还是 Spring MVC。Boot 做的事情，是把这些能力按常见应用形态组织起来，让应用能从一个 main 方法稳定启动。

**字幕要点**

```text
Boot 负责组织启动。
Framework 负责容器、AOP、MVC、事务等基础能力。
```

### 01:15-02:20 启动主链路概览

**画面**

```text
main()
  -> SpringApplication.run()
  -> prepareEnvironment()
  -> createApplicationContext()
  -> prepareContext()
  -> refreshContext()
  -> callRunners()
  -> ApplicationReadyEvent
```

右侧核心类：

```text
SpringApplication
DefaultBootstrapContext
SpringApplicationRunListeners
ConfigurableEnvironment
ConfigurableApplicationContext
AbstractApplicationContext
```

**旁白**

从源码入口看，主线其实很清楚。`main()` 调用 `SpringApplication.run()`，Boot 先创建启动早期上下文，再通知监听器启动。然后准备 Environment，也就是配置和 Profile。接着创建 ApplicationContext，把环境、监听器、启动参数和主类放进去。真正重的部分，是 `refreshContext()`，它会进入 Spring Framework 的 `refresh()` 主流程。最后执行 Runner，发布 Ready 事件，应用才算真正可用。

**字幕要点**

```text
run() 负责串流程。
refresh() 负责启动 Spring 容器。
Ready 事件表示应用可用。
```

### 02:20-03:15 为什么 `refresh()` 是源码主战场

**画面**

```text
AbstractApplicationContext.refresh()
  1. prepareRefresh
  2. obtainFreshBeanFactory
  3. prepareBeanFactory
  4. invokeBeanFactoryPostProcessors
  5. registerBeanPostProcessors
  6. onRefresh
  7. finishBeanFactoryInitialization
  8. finishRefresh
```

**旁白**

如果 `SpringApplication.run()` 是启动总导演，那 `refresh()` 就是容器真正开工的地方。配置类解析、BeanDefinition 注册、BeanFactory 后处理器、BeanPostProcessor 注册、单例 Bean 实例化、内嵌 Tomcat 启动，都会在这里或者它调用的步骤里发生。所以这一套源码系列，会反复回到 `refresh()`，把它拆成一段一段看。

**字幕要点**

```text
run() 是 Boot 主线。
refresh() 是 Spring 容器主线。
```

### 03:15-04:15 自动配置在源码中的位置

**画面**

```text
@SpringBootApplication
  -> @EnableAutoConfiguration
  -> AutoConfigurationImportSelector
  -> ImportCandidates.load()
  -> 条件过滤
  -> 自动配置类 BeanDefinition
```

**旁白**

自动配置不是魔法。它本质上是配置类解析过程的一部分。`@SpringBootApplication` 里包含 `@EnableAutoConfiguration`，它会通过 `AutoConfigurationImportSelector` 找到候选自动配置类，再根据 classpath、已有 Bean、配置属性等条件做过滤。符合条件的自动配置类，会继续被当作配置类解析，最终注册出一批 BeanDefinition。

**字幕要点**

```text
自动配置 = 候选配置类 + 条件过滤 + BeanDefinition 注册。
```

### 04:15-05:15 Bean 从定义到对象的过程

**画面**

```text
BeanDefinition
  -> getBean()
  -> createBean()
  -> 实例化
  -> 属性填充
  -> 初始化
  -> BeanPostProcessor
  -> 代理对象
  -> singletonObjects
```

**旁白**

Spring 里一个 Bean 不是扫描到类就立刻 new 出来。前半段是 BeanDefinition，也就是元数据；后半段才是对象创建。对象创建时会经历构造器选择、依赖注入、Aware 回调、初始化方法、BeanPostProcessor 增强。AOP 和事务代理，也是在这个生命周期里把原始对象包装成代理对象。

**字幕要点**

```text
先有 BeanDefinition，后有 Bean 对象。
代理对象通常在 BeanPostProcessor 阶段产生。
```

### 05:15-06:10 Web 应用如何接上请求链路

**画面**

```text
ServletWebServerApplicationContext
  -> onRefresh()
  -> createWebServer()
  -> TomcatServletWebServerFactory
  -> Tomcat.start()
  -> DispatcherServlet
  -> HandlerMapping
  -> HandlerAdapter
  -> Controller
```

**旁白**

如果是 Web 应用，ApplicationContext 会选择 Servlet Web 类型。它在 `refresh()` 的 `onRefresh()` 阶段创建并启动内嵌 Tomcat。应用启动完成后，请求先进入 Servlet 容器，再进入 Spring MVC 的 `DispatcherServlet`。所以 Spring Boot 的启动链路，最后会和 Spring MVC 的请求处理链路接起来。

**字幕要点**

```text
WebServer 在 refresh() 中启动。
请求由 DispatcherServlet 进入 MVC 链路。
```

### 06:10-06:40 本集小结和下一集入口

**画面**

```text
下一集
SpringApplication.run() 主流程

重点：
1. 启动监听器什么时候触发
2. Environment 什么时候准备
3. ApplicationContext 什么时候创建
4. refreshContext 为什么是分水岭
```

**旁白**

这一集先建立地图。后面每一集都会沿着这张图往下钻。下一集我们进入 `SpringApplication.run()` 本身，看它怎样把监听器、环境、上下文、refresh 和 Ready 事件串起来。

**字幕要点**

```text
下一集进入 run() 源码主流程。
```

## 本集核心类

| 类 | 作用 |
| --- | --- |
| `SpringApplication` | Boot 启动总控 |
| `DefaultBootstrapContext` | 启动早期上下文 |
| `SpringApplicationRunListeners` | 启动阶段监听器集合 |
| `ConfigurableEnvironment` | 配置和 Profile 容器 |
| `ConfigurableApplicationContext` | Spring 应用上下文 |
| `AbstractApplicationContext` | `refresh()` 主流程模板 |
| `DefaultListableBeanFactory` | BeanDefinition 注册与 Bean 创建核心容器 |
| `DispatcherServlet` | Spring MVC 请求入口 |

## 质量检查

- 片头不要只放大标题，必须同时显示启动主链路。
- 每次提到一个类，画面右侧类地图要出现对应类名。
- 讲 `refresh()` 时必须显示它是 Spring Framework 的流程，不要误导成 Boot 独有流程。
- 字幕不要遮挡 `refresh()` 步骤和 Bean 生命周期图。
