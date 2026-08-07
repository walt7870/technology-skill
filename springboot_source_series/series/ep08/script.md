# Spring Boot 源码全流程 08｜refresh 十三个关键动作总览

看懂定义、处理器、基础设施与单例怎样被串成可用容器

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜refresh 进入前还只有定义，返回后为什么已经能取得 Bean 并处理事件

上一集结束时，容器已经登记主配置类和基础设施 BeanDefinition，却还没有创建完整的业务对象。进入 refresh 之后，配置类会被解析，后处理器会进入工厂，非懒加载单例会被创建，事件与生命周期设施也会就位。等 refresh 正常返回，ApplicationContext 才真正进入活动状态。这个变化不是一个巨大方法一次完成，而是多个阶段按严格顺序协作。顺序一旦颠倒，后处理器就来不及参与 Bean 创建，监听器也接不到完整事件。

## 02｜源码有十二个模板方法，再加最外层启动锁，组成十三个关键动作

先看完整地图。Spring Framework 七点零点八的 refresh 正常路径，直接调用十二个具名模板方法。这里为了看清并发边界，把最外层启动关闭锁单独算作第一个关键动作。再接十二个模板方法，共十三个关键动作。这是便于理解的讲解编号，不是框架公开的官方编号。它们可以分成五类职责。先进入刷新边界，准备 Context 和 BeanFactory，再执行两类后处理器。随后建立消息与事件等基础设施，最后创建单例并发布刷新完成事件。

## 03｜先锁住刷新边界，再校验 Context，最后取得内部 BeanFactory

第一个动作是取得 startupShutdownLock，并记录当前刷新线程。这样，同一个上下文的 refresh 和 close 不会并发破坏状态。第二个动作 prepareRefresh 会记录启动时间，把 active 设为真，初始化属性源，并校验所有必需配置是否可解析。它还保存早期监听器，并打开 earlyApplicationEvents 容器，让事件在广播器尚未就位时可以暂存。第三个动作是 obtainFreshBeanFactory。它调用子类的 refreshBeanFactory，再返回当前 BeanFactory。至此，刷新有了稳定边界和内部工厂。

## 04｜先给 BeanFactory 装基础能力，再让两类后处理器按顺序接管

第四个动作 prepareBeanFactory，为工厂设置 ClassLoader、表达式解析器和资源编辑器。它直接加入 ApplicationContextAwareProcessor。它还登记 Environment、ApplicationContext 等可解析依赖与默认单例。第五个动作 postProcessBeanFactory，是留给具体 Context 子类的扩展钩子。第六个动作是 invokeBeanFactoryPostProcessors。它会实例化并调用 BeanFactoryPostProcessor。它们处理的是定义，其中最重要的一条路径就是配置类解析。第七个动作是 registerBeanPostProcessors。它把拦截 Bean 创建的处理器按顺序登记进工厂。

## 05｜BeanFactoryPostProcessor 先改图纸，BeanPostProcessor 后参与造对象

这两类 Processor 名字相近，作用点却不同。BeanFactoryPostProcessor 面向 BeanFactory 和 BeanDefinition。它可以在业务对象创建前读取、补充或修改定义。ConfigurationClassPostProcessor 正是在这里解析主配置类，展开组件扫描、导入和 Bean 方法。BeanPostProcessor 面向以后创建出来的每个 Bean。自动注入、初始化回调以及代理入口，都依赖这类处理器。先改图纸，再登记造对象时使用的检查器，最后才能批量实例化。这个顺序是 refresh 的核心约束。

## 06｜消息源、事件广播器、子类刷新钩子和监听器依次就位

第八个动作 initMessageSource 准备消息源。如果没有名为 messageSource 的 Bean，容器会提供一个可用的默认实现。第九个动作是 initApplicationEventMulticaster。它准备事件广播器。没有自定义实现时，就创建 SimpleApplicationEventMulticaster。第十个动作 onRefresh 是子类专属钩子。普通 Context 默认不做事，WebServer Context 会在这里进入服务器创建路径。第十一个动作 registerListeners 登记静态监听器和监听器 Bean 名称。然后把之前暂存的早期事件交给广播器。

## 07｜finishBeanFactoryInitialization 才开始批量创建非懒加载单例

第十二个动作是完成 BeanFactory 初始化。这是定义大规模变成对象的关键点。它先准备单例启动边界，接入可选的转换服务和默认嵌入值解析器。它还会提前初始化少量特殊组件，然后清除临时 ClassLoader。接着，BeanFactory 冻结配置元数据，表示常规定义注册已经完成。最后调用 preInstantiateSingletons，创建剩余的非懒加载单例。构造、依赖注入、初始化和 BeanPostProcessor 回调，都从这里沿着 getBean 链路真正展开。懒加载 Bean 仍然可以留到第一次使用时创建。

## 08｜finishRefresh 启动生命周期组件并发布 ContextRefreshedEvent

第十三个动作是 finishRefresh。它会清理公共与资源缓存，并初始化 LifecycleProcessor。随后调用它的 onRefresh，让生命周期组件进入运行状态。接着发布 ContextRefreshedEvent，表示 Spring Context 的刷新流程完成。这里要区分三条时间线。WebServer Context 可能在前面的 onRefresh 钩子中创建服务器。非懒加载业务 Bean 在第十二个动作集中创建。Spring Boot 的 Runner 和 started 回调还在后面。ApplicationReadyEvent 也要等 refreshContext 返回以后。ContextRefreshed 不等于整个 Boot 应用已经 Ready。

## 09｜任一步抛出异常，refresh 都会停止生命周期、销毁单例并取消活动状态

如果中间任一步抛出 RuntimeException 或 Error，refresh 不会把半成品 Context 留在活动状态。它先尝试停止已经启动的 LifecycleProcessor，避免后台组件继续运行。然后 destroyBeans 销毁已经创建的单例。cancelRefresh 再把 active 重置为假，最后重新抛出原异常。外层 finally 结束启动观测步骤，清除刷新线程并释放锁。异常继续回到 SpringApplication，进入失败事件和故障分析链。这个回滚边界解释了为什么某个 Bean 创建失败时，前面已经创建的单例也会收到销毁回调。

## 10｜定义先被扩展，处理器先被登记，基础设施先就位，最后才批量创建 Bean

把整条链压缩起来就很清楚。先锁住并准备刷新环境，再让工厂级处理器扩展定义。然后登记参与对象创建的 BeanPostProcessor。接着补齐消息、事件、Web 与监听器能力。最后批量创建非懒加载单例，并发布刷新完成事件。观察日志或断点时，可以用三个状态判断位置。先看 BeanDefinition 数量是否继续增长。再看 BeanPostProcessor 是否已经登记。最后看单例池是否开始快速增加。下一步深入 prepareBeanFactory。我们看看原始 BeanFactory 怎样获得表达式解析、Aware 回调和默认上下文组件能力。
