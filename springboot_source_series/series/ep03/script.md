# Spring Boot 源码全流程 03｜启动监听器与事件机制

看懂容器创建前后的事件如何持续传递

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜ApplicationContext 还没创建，日志和配置扩展已经开始工作

启动一个 Spring Boot 应用时，日志系统很早就已经开始工作，配置扩展也会在 Bean 创建前介入。奇怪的是，这时正式的 ApplicationContext 甚至还没有出现。普通的容器事件当然无法完成这件事。Spring Boot 需要一条独立于正式容器、又能在容器创建后继续传递通知的启动链。理解这条链，才能看清日志、配置、监控和可用性状态究竟在什么时候接入。

## 02｜RunListener 是生命周期回调，ApplicationEvent 是对外发布的事件

这里先区分两个容易混在一起的概念。SpringApplicationRunListener 是 run 方法内部使用的生命周期回调接口。它的方法名直接对应启动阶段，例如 starting、environmentPrepared 和 ready。ApplicationEvent 则是发布给 ApplicationListener 的事件对象。默认实现 EventPublishingRunListener 会把前一种回调翻译成后一种事件。可以把它理解为：run 方法先报告阶段变化，再由事件发布器把消息送给真正关心这个阶段的监听器。

## 03｜SpringApplicationRunListener 在每次 run 时从 spring.factories 装载

SpringApplicationRunListener 不是普通 Bean，因为它必须在容器创建前就能工作。Spring Boot 通过 SpringFactoriesLoader 从 META-INF 下的 spring.factories 装载实现。四点一版本默认注册 EventPublishingRunListener。接口还规定，实现类需要接收 SpringApplication 和启动参数的构造器，并且每次 run 都会创建新的监听器实例。因此它属于本次启动过程，而不是容器里长期存在的单例 Bean。

## 04｜SpringApplicationRunListeners 把多个监听器组织成一个有序集合

run 方法拿到的不是单个监听器，而是 SpringApplicationRunListeners 集合。每个启动阶段，最终都会进入 doWithListeners。它会按顺序调用每个启动监听器。同时，ApplicationStartup 会记录对应的启动步骤。这样，扩展通知和启动耗时观测共用同一组阶段边界。某个阶段为什么慢，也就可以落到具体的 startup step，而不只是看到总启动时间。

## 05｜前三个事件由内部广播器发送，因为正式事件广播器尚不存在

构造时，它会创建一个早期事件广播器。它的实现是 SimpleApplicationEventMulticaster。ApplicationStartingEvent 最先发出。Environment 准备好后，紧接着发出环境准备完成事件。上下文对象创建并执行初始化器后，再发出上下文初始化事件。这几个时刻都早于 refresh。正式容器自己的事件广播器，还不能承担工作。因此，早期广播器会把消息送给预先注册的监听器。

## 06｜contextLoaded 把应用监听器接入 Context，再发布 Prepared 事件

prepareContext 加载主类等 BeanDefinition 后，会调用 contextLoaded。此时，事件发布器遍历 SpringApplication 持有的监听器。然后，它把这些监听器加入正式 ApplicationContext。如果监听器实现了 ApplicationContextAware，还会先注入当前上下文。随后，早期广播器发布 ApplicationPreparedEvent。它表示 BeanDefinition 已经装入，但 refresh 还没有开始。这个边界非常重要：准备完成不等于 Bean 已经创建。

## 07｜refresh 之后，事件改由 ApplicationContext.publishEvent 发布

当 refresh 完成后，正式 ApplicationContext 已经拥有自己的 ApplicationEventMulticaster。EventPublishingRunListener 不再使用早期广播器，而是调用 context.publishEvent。这里不是两套互不相关的事件系统，而是同一条启动通知链在不同阶段选择不同运输工具。早期广播器跨过容器尚未可用的空档，正式上下文接管后续事件，并沿用已经加入其中的 ApplicationListener。

## 08｜Started、Liveness、Runner、Ready 和 Readiness 有严格顺序

refresh 返回后，正式上下文会发布 ApplicationStartedEvent。紧接着，Liveness 被设为 CORRECT。随后 run 方法执行 ApplicationRunner 和 CommandLineRunner。只有 Runner 全部完成，ApplicationReadyEvent 才会发布。然后，Readiness 才切换为 ACCEPTING_TRAFFIC。因此 Started 只说明上下文已经刷新，Ready 才表示启动任务已经走完。健康检查和流量门禁必须区分这两个时刻。

## 09｜即使 Context 不活跃，ApplicationFailedEvent 仍要尽量送达

启动失败时，正式上下文可能还没有创建，也可能已经存在但没有激活。如果上下文仍然活跃，failed 会直接调用 context.publishEvent。否则，事件发布器会回到早期广播器。它会先补入上下文里已经登记的监听器。然后，再发送 ApplicationFailedEvent。它还设置 LoggingErrorHandler，避免某个失败监听器再次抛错时掩盖最初异常。失败通知必须尽量可靠，因为诊断信息恰恰在这时最重要。

## 10｜事件时间线把日志、配置、Runner 和流量状态连接成可验证证据

现在可以用事件顺序验证启动过程。需要监听 Starting 或 EnvironmentPrepared，就不能只声明一个普通 Bean，因为那些事件发生时容器还不存在。监听器应提前交给 SpringApplication，或者通过 spring.factories 注册。只关心 Started、Ready 等后期事件时，正式上下文中的监听器才来得及接收。下一集我们沿 EnvironmentPrepared 继续向下。届时会看清命令行参数、系统环境和 application 配置，如何在 Bean 创建前组成最终 Environment。
