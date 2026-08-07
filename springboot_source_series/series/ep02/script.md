# Spring Boot 源码全流程 02｜SpringApplication.run 主流程

按 Spring Boot 4.1.0 源码走完启动编排与失败路径

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜一行 run，如何串起完整启动流程？

打开一个最常见的 Spring Boot 启动类，main 方法里通常只有一句 SpringApplication.run。它看起来像一个简单的启动按钮，但返回之前，Spring Boot 已经走过一条完整流水线。它先准备启动计时、早期上下文和监听器，再准备配置环境，创建并装配 ApplicationContext。随后把控制权交给 Spring 容器完成 refresh，最后运行 Runner 并发布 Ready 事件。沿着 Spring Boot 四点一的真实方法顺序往下走，就能看清这些阶段为什么存在，又是怎样被串起来的。

## 02｜Boot 4.1 先创建 Startup，并启用受控的关闭钩子

在 Spring Boot 四点一的源码中，run 首先创建 Startup。它用于记录启动到 started 和 ready 的耗时。如果配置允许注册关闭钩子，它还会启用关闭钩子的追加能力。这里需要固定版本阅读，因为旧版本常见的 StopWatch 结构已经不同。源码课程不能只背一张多年不变的流程图。

## 03｜BootstrapContext 保存正式容器出现前需要共享的对象

接着创建 DefaultBootstrapContext。它服务于正式 ApplicationContext 出现之前的早期阶段。BootstrapRegistryInitializer 可以向其中注册对象。然后 run 获取启动监听器集合。对应的类型是 SpringApplicationRunListeners。随后调用 starting。此时 Environment 和 ApplicationContext 都还没有准备好，所以最早期监听器不能依赖普通 Bean。

## 04｜Environment 在上下文创建前完成配置源合并

prepareEnvironment 先获取或创建 ConfigurableEnvironment。随后加入命令行参数，并附加配置属性视图。environmentPrepared 事件会触发 EnvironmentPostProcessor。ConfigDataEnvironmentPostProcessor 负责 application 配置和 Profile。配置源是有顺序的，同名属性由优先级更高的来源覆盖。这个阶段发生在上下文创建之前。

## 05｜ApplicationContextFactory 根据应用类型选择上下文

环境准备完成后，run 打印 Banner，再通过 ApplicationContextFactory 创建上下文。Servlet Web 应用需要能启动 Servlet WebServer 的上下文。Reactive 应用使用另一套实现，非 Web 程序则不需要服务器容器。上下文创建后，ApplicationStartup 也会被设置进去，为 refresh 阶段记录启动步骤。

## 06｜prepareContext 把环境、初始化器、监听器和主类装进容器外壳

prepareContext 会把 Environment 绑定到上下文。随后执行 ApplicationContextInitializer。它还会通知监听器 contextPrepared，并注册启动参数等单例。随后 load 把主类和其他 primary sources 注册为 BeanDefinition。最后 contextLoaded 让监听器知道定义已经装入。注意，这里主要是在准备容器和元数据，并不等于所有业务 Bean 都已经创建。

## 07｜refreshContext 把控制权交给 AbstractApplicationContext.refresh

refreshContext 随后调用上下文的 refresh。这里从 Boot 编排切入 Spring Framework 核心。refresh 会准备 BeanFactory，并执行 BeanFactoryPostProcessor。随后注册 BeanPostProcessor，初始化事件广播器，再调用子类 onRefresh。最后实例化剩余非懒加载单例并完成刷新。Servlet WebServer 也会在 Web 上下文的刷新过程中启动。

## 08｜Started 在 Runner 之前，Ready 在 Runner 之后

refresh 返回后，Boot 记录 started 耗时，并发布 ApplicationStartedEvent。随后应用被认为处于存活状态。接着 callRunners 按顺序执行两个 Runner。它们分别是 ApplicationRunner 和 CommandLineRunner。Runner 完成以后，Boot 才发布 ApplicationReadyEvent。随后 Readiness 切换为接受流量。Started 表示上下文已经刷新，Ready 才更接近应用可对外服务。

## 09｜任何启动异常都会进入 handleRunFailure 并留下诊断入口

run 的主流程被异常处理包围。环境准备、上下文刷新或 Runner 执行失败，都会进入 handleRunFailure。Boot 会尝试关闭已经创建的上下文，并发布 ApplicationFailedEvent。FailureAnalyzer 会把常见故障转换成更具体的描述和行动建议。端口占用就是典型例子。失败路径也是启动协议的一部分。

## 10｜一条 run 主线，可以同时用源码、事件和运行现象验证

现在可以把 run 收成一条可验证的主链。先创建 Startup 和 BootstrapContext，再通知 starting。随后准备 Environment，创建并装配 ApplicationContext，然后执行 refresh。最后发布 started，运行 Runner，再发布 ready。下一步深入 RunListeners 和事件机制，就能解释 Boot 为什么能在正式容器创建前后持续开放扩展点。
