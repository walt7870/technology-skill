# EP02 SpringApplication.run() 主流程：启动链路怎么被串起来

> 历史分镜草案。当前有效制作稿为 `../series/ep02/script.md`，数据源为 `../series-data.mjs`；主链已按 Spring Boot 4.1.0 更新。

- 建议标题：Spring Boot 源码全流程 02：run 方法到底做了什么
- 建议时长：7-8 分钟
- 核心问题：`SpringApplication.run()` 如何把监听器、环境、上下文、`refresh()`、Runner 和 Ready 事件串成完整启动链路？
- 本集目标：让观众能按源码顺序复述 `run()` 主流程，并知道每一步的设计意义。

## 画面总要求

- 主画面展示 `SpringApplication.run()` 调用链。
- 每讲一个源码步骤，就在流程图中高亮对应节点。
- 右侧展示对应核心类和方法，不放无关装饰卡片。
- 底部动态字幕和当前高亮节点严格同步。

## 源码主链路

```text
SpringApplication.run(String... args)
  -> createBootstrapContext()
  -> getRunListeners(args)
  -> listeners.starting(...)
  -> new DefaultApplicationArguments(args)
  -> prepareEnvironment(...)
  -> configureIgnoreBeanInfo(environment)
  -> printBanner(environment)
  -> createApplicationContext()
  -> prepareContext(...)
  -> refreshContext(context)
  -> afterRefresh(context, args)
  -> listeners.started(context, timeTaken)
  -> callRunners(context, applicationArguments)
  -> listeners.ready(context, timeTakenToReady)
```

## 分镜脚本

### 00:00-00:35 开场：run 不是一个黑盒

**画面**

```text
SpringApplication.run()

不是：
  直接 new 容器
  直接扫描 Bean
  直接启动 Tomcat

而是：
  准备环境 -> 创建上下文 -> refresh -> 应用就绪
```

**旁白**

很多人看到 Spring Boot 启动，只记住一个 `SpringApplication.run()`。但这个方法不是黑盒，它本身就是一条清晰的流水线。它先准备启动上下文和监听器，再准备环境，创建 ApplicationContext，把主类加载进去，最后进入 Spring 容器的 `refresh()` 主流程。

**字幕要点**

```text
run() 是启动编排器，不是所有细节的实现者。
```

### 00:35-01:20 第一步：创建 BootstrapContext

**画面**

```text
run()
  -> DefaultBootstrapContext bootstrapContext = createBootstrapContext()
```

右侧：

```text
DefaultBootstrapContext
用途：
1. 启动早期共享对象
2. Environment 准备前可用
3. 后续关闭并把对象交给 ApplicationContext
```

**旁白**

`run()` 一开始会创建 `DefaultBootstrapContext`。它不是正式的 Spring 容器，而是启动早期的临时上下文。因为这时候 ApplicationContext 还没有创建，但有些对象已经需要在启动阶段共享，比如配置加载、日志、监听器相关对象。BootstrapContext 就是为这个早期阶段准备的。

**字幕要点**

```text
BootstrapContext 是正式容器创建前的早期上下文。
```

### 01:20-02:15 第二步：获取并触发启动监听器

**画面**

```text
getRunListeners(args)
  -> SpringApplicationRunListeners
  -> listeners.starting(bootstrapContext, mainClass)
```

事件序列：

```text
starting
environmentPrepared
contextPrepared
contextLoaded
started
ready
failed
```

**旁白**

接下来，Boot 会拿到 `SpringApplicationRunListeners`，并触发 `starting`。这个地方体现了 Boot 的一个核心设计：启动过程不是封死的，而是在关键节点发布事件。日志系统初始化、配置加载扩展、应用监控，都可以接入这些阶段。默认常见实现是 `EventPublishingRunListener`，它会把启动阶段转换成 Spring 风格的事件发布。

**字幕要点**

```text
启动监听器让 run() 变成可扩展流水线。
```

### 02:15-03:20 第三步：准备 Environment

**画面**

```text
prepareEnvironment(listeners, bootstrapContext, args)
  -> getOrCreateEnvironment()
  -> configureEnvironment()
  -> listeners.environmentPrepared()
  -> bindToSpringApplication()
```

右侧属性源：

```text
commandLineArgs
systemProperties
systemEnvironment
application.yml
application-{profile}.yml
```

**旁白**

然后进入 `prepareEnvironment()`。这一步很关键，因为配置必须在 Bean 创建之前准备好。Boot 会创建或获取 Environment，绑定命令行参数，处理 Profile，并触发 `environmentPrepared` 事件。后续 `ConfigDataEnvironmentPostProcessor` 会在这个阶段把 `application.yml`、Profile 文件和外部配置加载进来。

**字幕要点**

```text
配置必须早于 Bean 创建。
Environment 是配置进入容器的入口。
```

### 03:20-04:05 第四步：创建 ApplicationContext

**画面**

```text
createApplicationContext()
  -> ApplicationContextFactory
  -> 根据 WebApplicationType 选择上下文

SERVLET  -> AnnotationConfigServletWebServerApplicationContext
REACTIVE -> AnnotationConfigReactiveWebServerApplicationContext
NONE     -> AnnotationConfigApplicationContext
```

**旁白**

配置准备好以后，Boot 才创建 ApplicationContext。这里不是固定创建一种容器，而是根据应用类型选择。如果 classpath 里有 Servlet Web 相关依赖，就创建 Servlet Web 上下文；如果是 Reactive，就创建响应式上下文；如果都不是，就是普通注解上下文。也就是说，应用类型会影响后续是否启动内嵌 WebServer。

**字幕要点**

```text
ApplicationContext 类型取决于 WebApplicationType。
```

### 04:05-05:05 第五步：prepareContext() 把启动材料放进上下文

**画面**

```text
prepareContext(...)
  -> context.setEnvironment(environment)
  -> applyInitializers(context)
  -> listeners.contextPrepared(context)
  -> load(context, sources)
  -> listeners.contextLoaded(context)
```

右侧：

```text
sources 通常包含主启动类
例如：DemoApplication.class
```

**旁白**

ApplicationContext 创建出来以后，还不能直接 refresh。`prepareContext()` 会把 Environment 设置进去，执行 ApplicationContextInitializer，发布 contextPrepared，然后把主启动类作为 source 加载进去。这里的 load 并不是马上创建业务对象，而是把主类注册成 BeanDefinition，为后面的配置类解析做准备。

**字幕要点**

```text
prepareContext 是 refresh 前的装配阶段。
主启动类先注册为 BeanDefinition。
```

### 05:05-06:15 第六步：refreshContext() 进入真正的容器启动

**画面**

```text
refreshContext(context)
  -> refresh(context)
  -> AbstractApplicationContext.refresh()

refresh 关键步骤：
1. invokeBeanFactoryPostProcessors
2. registerBeanPostProcessors
3. onRefresh
4. finishBeanFactoryInitialization
5. finishRefresh
```

**旁白**

`refreshContext()` 是分水岭。它会调用 Spring Framework 的 `AbstractApplicationContext.refresh()`。从这里开始，配置类解析、自动配置导入、BeanPostProcessor 注册、单例 Bean 实例化、WebServer 启动都会陆续发生。也就是说，Boot 前面是在搭舞台，`refresh()` 才是 Spring 容器真正启动。

**字幕要点**

```text
refreshContext 是 Boot 主线进入 Spring 容器主线的入口。
```

### 06:15-07:05 第七步：started、Runner、ready

**画面**

```text
afterRefresh(context, args)
listeners.started(context, timeTaken)
callRunners(context, applicationArguments)
listeners.ready(context, timeTakenToReady)
```

右侧：

```text
ApplicationRunner
CommandLineRunner
ApplicationStartedEvent
ApplicationReadyEvent
```

**旁白**

容器 refresh 完成后，Boot 会发布 started 事件，然后执行 `ApplicationRunner` 和 `CommandLineRunner`。这些 Runner 适合做应用启动后的初始化动作。Runner 执行完，Boot 才发布 ready 事件。这里要注意，started 表示容器已经启动，ready 更接近应用已经准备好对外提供服务。

**字幕要点**

```text
started：容器已启动。
ready：应用已就绪。
```

### 07:05-07:40 失败路径：failed 事件为什么重要

**画面**

```text
try {
  run 主流程
} catch (Throwable ex) {
  handleRunFailure(...)
  listeners.failed(context, ex)
}
```

**旁白**

`run()` 还有一条失败路径。任何启动阶段异常，都会进入 `handleRunFailure()`，并触发 failed 事件。这就是为什么启动失败时，日志系统、失败分析器和监听器还能给出诊断信息。启动流程不仅要能成功串起来，也要能在失败时留下足够线索。

**字幕要点**

```text
failed 事件让启动失败也可诊断。
```

### 07:40-08:00 小结

**画面**

```text
run() 主线小结

BootstrapContext
  -> RunListeners
  -> Environment
  -> ApplicationContext
  -> prepareContext
  -> refreshContext
  -> Runner
  -> Ready
```

**旁白**

这一集我们把 `run()` 的主链路走完了。下一集继续看启动监听器和事件机制，因为它解释了 Spring Boot 为什么能在启动过程的多个节点开放扩展。

**字幕要点**

```text
下一集：启动监听器与事件机制。
```

## 本集核心类

| 类 | 作用 |
| --- | --- |
| `SpringApplication` | 启动主流程编排 |
| `DefaultBootstrapContext` | 启动早期上下文 |
| `SpringApplicationRunListeners` | 启动监听器集合 |
| `EventPublishingRunListener` | 把启动阶段发布为事件 |
| `DefaultApplicationArguments` | 封装命令行参数 |
| `ConfigurableEnvironment` | 配置与 Profile |
| `ApplicationContextFactory` | 创建不同类型的上下文 |
| `ConfigurableApplicationContext` | Spring 应用上下文 |
| `ApplicationRunner` | 容器启动后的业务初始化入口 |
| `CommandLineRunner` | 基于命令行参数的启动后执行入口 |

## 画面同步检查

- 讲 BootstrapContext 时，画面只高亮 `createBootstrapContext()`，不要提前高亮 Environment。
- 讲 Environment 时，必须同步显示配置源列表。
- 讲 ApplicationContext 选择时，必须展示 Servlet、Reactive、None 三种类型。
- 讲 `refreshContext()` 时，画面切到 `refresh()` 主流程骨架。
- 讲 started 和 ready 时，要明确区分二者语义，避免观众误以为 started 就是完全可用。
