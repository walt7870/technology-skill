# Spring Boot 源码全流程 07｜BeanDefinition 加载入口

看懂主配置类如何在 Bean 创建前进入容器注册表

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜ApplicationContext 刚准备好，Spring 为什么不立刻 new 出所有 Bean

上一集创建好的 ApplicationContext，此时还只是一副等待填充的容器骨架。Spring 已经知道启动入口是 UserApplication。它没有马上 new 出 UserService、Controller 和其他业务对象，而是先登记一批 BeanDefinition。可以把 BeanDefinition 理解成对象的创建档案。里面记录类型、作用域、懒加载等信息。Bean 则是以后按这份档案创建出来的运行时对象。先登记定义、再统一创建对象，让 Spring 有机会在实例化之前检查并改写整张配置图。

## 02｜BeanDefinition 是创建档案，Registry 是目录，BeanFactory 才负责后续生产

先建立三个角色。BeanDefinition 保存怎样创建一个 Bean。BeanDefinitionRegistry 是定义注册表，负责按名称保存和查询这些档案。BeanFactory 在后面的 refresh 中读取定义，解决依赖并创建实例。比如主配置类被登记后，注册表里会出现一个名称和一份定义。但这不代表主配置对象已经存在。注册表像目录，BeanDefinition 像建造图纸，最终 Bean 才是按图纸建成的对象。这样就能分清 load 和实例化的边界。

## 03｜prepareContext 收集 sources，load 把配置来源交给定义注册表

位置也要看清。prepareContext 先设置 Environment，执行 Initializer，并登记启动参数。普通 JVM 启动路径随后调用 getAllSources，收集主配置来源和额外来源。来源不能为空，接着进入 load。此时 refresh 还没有开始。load 的任务不是创建业务对象，而是把这些来源翻译成 BeanDefinition，放进当前上下文持有的注册表。等定义装载完成，监听器才收到 contextLoaded，主链再进入 refreshContext。

## 04｜SpringApplication.load 从 Context 取出 BeanDefinitionRegistry，再创建统一加载器

SpringApplication.load 首先要拿到 BeanDefinitionRegistry。如果 ApplicationContext 自己实现了这个接口，就直接使用。否则，对于 AbstractApplicationContext，它会取出内部 BeanFactory，并把它作为注册表。常见的 DefaultListableBeanFactory 同时具备这项能力。如果上下文无法提供注册表，启动会直接失败。找到统一接口以后，Boot 创建 BeanDefinitionLoader。所有 sources 都会交给它。这样，上层启动流程不必关心定义最终存在哪一种具体容器里。

## 05｜BeanDefinitionLoader 根据来源类型，分派给注解、扫描、XML 或 Groovy 读取器

BeanDefinitionLoader 是一个分派门面。来源是 Class，就交给 AnnotatedBeanDefinitionReader。来源是 Package，就让 ClassPathBeanDefinitionScanner 扫描包。来源是 Resource，可以按文件类型使用 XML 或 Groovy 读取器。字符串来源会先解析占位符，再依次尝试把它当成类名、资源位置或包名。Spring Boot 因而能用一条 load 主链容纳多种配置形式。常见应用传入的 primary source 是启动主类，所以接下来聚焦 Class 这条路径。

## 06｜UserApplication.class 被包装成 AnnotatedGenericBeanDefinition，而不是被实例化

对 UserApplication.class，加载器先判断它是否适合注册。然后调用注解定义读取器的 register 方法。读取器进入 doRegisterBean，创建 AnnotatedGenericBeanDefinition。这份定义保留了主类以及它的注解元数据。ConditionEvaluator 会判断条件是否要求跳过。随后解析作用域，生成 Bean 名称，并处理 Lazy、Primary 等通用注解。到这里仍然只有元数据和定义对象。构造方法没有被调用，UserApplication 实例也没有产生。

## 07｜BeanDefinitionReaderUtils 把名称与定义交给 Registry，DefaultListableBeanFactory 保存结果

读取器把 Bean 名称和定义组合成 BeanDefinitionHolder，需要时再应用作用域代理。BeanDefinitionReaderUtils 随后调用注册表的 registerBeanDefinition。以 DefaultListableBeanFactory 为例，它会校验定义，检查同名定义能否覆盖，再更新内部映射和名称列表。这里发生的是登记，不是生产。注册成功只说明容器可以按名称找到主配置类的创建档案。真正调用构造方法、填充属性和执行生命周期回调，都在后续阶段。

## 08｜AnnotatedBeanDefinitionReader 创建时，已经预约了配置类解析与依赖注入处理器

还有一个容易忽略的动作。注解定义读取器构造时，会调用注解配置工具注册处理器。它向注册表补充配置类处理器、自动注入处理器和事件方法处理器等基础设施定义。它们的完整类名显示在画面中。注意，这里只是把处理器的 BeanDefinition 先登记进去。配置类处理器要等 refresh 推进到后处理阶段才会工作。那时才会解析 SpringBootApplication 背后的配置类、组件扫描和导入。现在只是把解析器预约好。

## 09｜load 结束后有主类和基础设施定义，但业务 Bean 与单例池仍未完整生成

所以 load 刚结束时，注册表里通常已经能看到 userApplication。配置类处理器、自动注入处理器等基础设施定义也已经出现。但主类上的组件扫描还没有展开，UserService 和 Controller 也不能因此被说成已经创建。Spring Boot 还会在 prepareContext 较早位置登记 springApplicationArguments。Banner 也可能作为早期单例加入。这和主配置类的 BeanDefinition 加载是两条不同动作。判断进度时，要分别观察定义名称和单例名称，不能只看一个 containsBean。

## 10｜在 refresh 前查看定义与单例，就能亲眼确认先登记、后解析、再实例化

验证这条边界，可以在 SpringApplication.load 返回处打断点。查看 BeanDefinition 名称列表，会发现主配置类和基础设施定义已经出现。再看单例名称列表，会发现两份列表并不相等。继续执行 refresh，配置类解析、BeanPostProcessor 注册、单例创建才会依次发生。到这里，空容器已经拿到第一批创建档案，却还没有成为完整可用的应用。接下来进入 AbstractApplicationContext.refresh。我们用一张全局地图，看清容器启动的十三个关键步骤。
