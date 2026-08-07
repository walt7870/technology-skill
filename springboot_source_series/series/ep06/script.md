# Spring Boot 源码全流程 06｜ApplicationContext 如何选择和创建

看懂普通任务、Spring MVC 与 WebFlux 为什么使用不同容器

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜同样调用 SpringApplication.run，为什么会得到三种 ApplicationContext

三个项目都只有一段常见的 main 方法，也都调用 SpringApplication.run。第一个只做定时任务，不引入 Web 框架。第二个加入 Spring MVC 和 Tomcat。第三个使用 WebFlux 与 Reactor Netty。启动以后，第一个没有 WebServer，后两个却会创建不同的服务器和上下文。差别不在 main 方法，而在类路径、应用类型和上下文工厂。Spring Boot 必须先判断应用准备采用哪种运行模型，再创建能承载这套模型的 ApplicationContext。

## 02｜ApplicationContext 是管理 Bean 与生命周期的容器，此刻还没有 refresh

ApplicationContext 可以先理解成 Spring 应用的容器。它持有 BeanFactory，也负责环境、资源、事件和生命周期。不同上下文会增加不同能力。Servlet Web 上下文知道怎样管理 ServletWebServer。Reactive 上下文则面向响应式 WebServer。但 createApplicationContext 返回时，容器还没有 refresh。此刻更像拿到一副空的运行骨架。配置来源还要装进去，主配置类还要转成 BeanDefinition，单例 Bean 和服务器也都没有完成创建。

## 03｜应用类型在前，上下文工厂居中，prepareContext 再填充容器

把全局顺序连起来就清楚了。构造 SpringApplication 时，Boot 先根据类路径推导 WebApplicationType。run 开始后，它准备 Environment，并把 spring.main 配置绑定回来，所以显式设置仍有机会改变应用类型。接着 createApplicationContext 把最终类型交给上下文工厂。工厂只负责选择并创建合适的空容器。SpringApplication 随后执行 prepareContext。Environment、Initializer 和主配置来源会在这里放进容器。真正创建 Bean 和启动服务器，要等后面的 refresh。

## 04｜Spring Boot 4.1 按顺序询问 Deducer，用类路径证据决定 WebApplicationType

Spring Boot 四点一把应用类型判断拆成有顺序的 Deducer，也就是类型判定器。MVC 判定器先检查 Servlet 和 DispatcherServlet 等关键类。条件齐全就返回 SERVLET。WebFlux 判定器排在后面。它检查 Reactor 的 Mono 和 DispatcherHandler，成立时返回 REACTIVE。如果这些扩展都不能判定，核心逻辑再检查基础 Servlet 指示类。仍不成立，就得到 NONE。这里检查的是类是否存在，不是去扫描 Controller。

## 05｜MVC 与 WebFlux 同时存在时选择 Servlet，显式配置可以改写结果

如果 MVC 和 WebFlux 同时在类路径上，两套条件都可能成立。但 MVC 判定器的顺序是十，WebFlux 是二十，所以先得到 SERVLET，后面的判定不再执行。这也是一个项目同时引入两套 Starter 时，默认仍按 MVC 启动的原因。自动判定只是默认值。代码可以调用 setWebApplicationType。这个值也能由 spring.main.web-application-type 提供。需要命令行任务而不希望启动服务器时，可以显式设成 none。

## 06｜WebApplicationType 决定上下文能力，而不只是决定一个类名

在普通 JVM 启动模式下，三种类型会对应三种主要上下文。NONE 使用普通的注解配置上下文。它提供常规 Bean 容器能力，不负责内嵌服务器。SERVLET 使用 Servlet WebServer 上下文。后续 refresh 会寻找服务器工厂，并创建 Servlet WebServer。REACTIVE 则使用 Reactive WebServer 上下文，面向响应式服务器。画面给出了三个上下文的完整类名。选择不同容器，是为了让后续生命周期拥有正确的 Web 能力。

## 07｜DefaultApplicationContextFactory 依次询问扩展，第一个非空结果胜出

SpringApplication 默认持有 DefaultApplicationContextFactory。它会通过 SpringFactoriesLoader 找到 ApplicationContextFactory 扩展。WebServer 模块登记了 Reactive 和 Servlet 两个工厂。每个工厂先检查传入类型。类型不匹配就返回 null，匹配才创建自己的上下文。默认工厂依次调用候选者，拿到第一个非空结果就停止。如果所有扩展都不处理，例如应用类型是 NONE，它才回退到普通 AnnotationConfigApplicationContext。这种设计让核心启动流程不必直接依赖具体 Web 模块。

## 08｜生成产物模式会使用更基础的上下文，初始化代码由 AOT 产物提供

源码中还存在一条 AOT 分支。普通 JVM 模式会创建 AnnotationConfig 开头的上下文，继续在运行时处理注解配置。使用生成产物时，非 Web 场景回退为 GenericApplicationContext。Servlet 和 Reactive 工厂也会改用基础 WebServer 上下文。它们的类名不再带 AnnotationConfig 前缀。随后，SpringApplication 加入构建阶段生成的 ApplicationContextInitializer。容器需要的注册工作已经提前变成代码，运行时不再重复同样的注解解析路径。

## 09｜createApplicationContext 只返回未刷新的 Context，prepareContext 才开始填充

回到 run 主链。createApplicationContext 只把最终 WebApplicationType 交给工厂，并确认返回值不为空。接着，Boot 设置 ApplicationStartup。prepareContext 再把上一集准备好的 Environment 放进上下文。然后应用 Initializer，并发送 contextPrepared。早期 BootstrapContext 会在这里关闭，启动参数和 Banner 也会完成登记。普通 JVM 模式还会加载主配置来源。完成这些准备后才调用 refreshContext。因此，看到上下文对象已经 new 出来，不能误以为 Bean 和服务器已经就绪。

## 10｜打印上下文真实类名，就能把依赖、应用类型和运行结果对齐

验证这条链路最直接的方法，是在 run 返回后打印 context.getClass。普通任务会看到 AnnotationConfigApplicationContext。MVC 项目会看到 Servlet WebServer 上下文。只使用 WebFlux 的项目则得到 Reactive WebServer 上下文。再对照依赖树和应用类型配置，就能判断结果来自自动推导还是显式覆盖。现在，正确的容器外壳已经创建并准备好。下一集继续进入 prepareContext 的 load，看看主配置类怎样一步步变成 BeanDefinition。
