# Spring Boot 源码全流程 09｜BeanFactory 准备阶段

看懂原始工厂怎样获得表达式、Aware、特殊注入与默认上下文能力

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜一个 Bean 实现 ApplicationContextAware，为什么以后会自动收到当前 Context

上一集的 refresh 全图里，第四个关键动作是 prepareBeanFactory。此时，内部工厂已经能保存 BeanDefinition。可是它还不知道，怎样把当前 ApplicationContext 交给业务对象。假设一个 Bean 实现 ApplicationContextAware。它的定义里没有 applicationContext 这项普通依赖。容器也没有为当前 Context 再创建业务 BeanDefinition。但在初始化前，它仍会收到 setApplicationContext 回调。答案就在 prepareBeanFactory 提前登记的处理器和特殊依赖里。

## 02｜prepareBeanFactory 不创建业务对象，而是给后续创建过程安装运行规则

先把整段源码分成四组。第一组决定类、表达式和资源字符串怎样被解析。第二组建立 Aware 回调，让对象拿到 Environment、资源加载器、事件发布器和 Context。第三组把 BeanFactory 与 Context 等现成对象登记为可解析依赖。第四组加入监听器检测器，处理可选的类织入分支，并登记默认单例。这些动作是在配置类解析和业务单例创建之前安装规则，不是在这里批量 new 对象。

## 03｜ClassLoader、表达式解析器和资源编辑器，先决定工厂怎样理解定义中的字符串

源码第一行把 Context 的 ClassLoader 交给 BeanFactory。以后解析 Bean 类型和判断依赖类型，都使用同一套类可见性。第二行创建 StandardBeanExpressionResolver，让井号大括号表达式可以按 Spring EL 求值。解析器还能访问命名 Bean 与 Environment。第三行登记 ResourceEditorRegistrar。以后 BeanWrapper 可以把字符串转换为 Resource、File、Path、URL、URI 和 Class 等类型。三项能力共同把定义里的类名和字符串，变成对象创建需要的运行时值。

## 04｜井号表达式此时有了解析器，美元占位符仍要等待后续处理器加入解析链

这里有两个常见误读。第一，StandardBeanExpressionResolver 主要处理井号大括号形式的 Spring EL。美元大括号占位符不是这一行独自解决。BeanFactory 会先用 embedded value resolver 解析占位符，再把结果交给表达式解析器。占位符解析链通常由后面的工厂后处理阶段补入。第二，ResourceEditorRegistrar 只负责资源相关类型。它不代表通用 ConversionService 已经接管。finishBeanFactoryInitialization 还会查找名为 conversionService 的 Bean。

## 05｜ApplicationContextAwareProcessor 在初始化前识别 Aware 接口，并按固定顺序回填对象

接下来，prepareBeanFactory 直接加入 ApplicationContextAwareProcessor。它不等后面从 BeanDefinition 创建，而是作为现成的 BeanPostProcessor 进入处理器列表。每个 Bean 初始化前，处理器检查它是否实现 Aware。源码先回调 EnvironmentAware 和 EmbeddedValueResolverAware。随后处理资源、事件与消息接口。最后处理 ApplicationStartupAware 和 ApplicationContextAware。实现这些接口，表示对象主动声明需要容器基础设施，不是普通字段自动注入。

## 06｜ignoreDependencyInterface 只是跳过普通属性装配，真正的 Aware 回调反而已经被保证

紧接着的七次 ignoreDependencyInterface 很容易被看反。它没有关闭 Aware，也没有阻止 setApplicationContext 执行。它只让接口声明的 setter 跳过普通依赖检查和按属性自动装配，因为上一行已经注册专用 Aware 处理器。如果仍把这些 setter 当作普通 JavaBean 属性，容器就会从常规 Bean 候选中再次找值。先登记专用处理器，再忽略普通装配路径，两个动作必须放在一起理解。

## 07｜registerResolvableDependency 把四个现成对象加入按类型解析，但不为它们创建 BeanDefinition

然后源码登记四个 resolvable dependency。BeanFactory 类型映射到内部工厂。ResourceLoader 映射到当前 Context。ApplicationEventPublisher 和 ApplicationContext 也使用当前 Context。DefaultListableBeanFactory 按类型解析依赖时，会把这些特殊值加入候选。因此，构造器或 Autowired 注入点可以拿到 ApplicationContext。注册表里却不需要对应的普通 BeanDefinition。它们不是按名称管理的业务 Bean。MessageSource 则按源码注释走普通 Bean 路径，在后续阶段登记。

## 08｜ApplicationListenerDetector 提前进入处理器链，捕获仅靠类型扫描不易发现的监听器 Bean

prepareBeanFactory 还提前加入 ApplicationListenerDetector。普通顶层监听器通常能按类型找到，但内部 Bean 或 FactoryBean 产物未必能被稳定发现。检测器在合并定义阶段记录监听器是否为单例。对象初始化后，如果它实现 ApplicationListener，就把可用的单例监听器加入 Context。对象销毁前，再从事件广播器移除。后面的 registerListeners 负责静态监听器和监听器 Bean 名称。这个 Detector 则补齐贴近 Bean 生命周期的边界情况。

## 09｜只有发现 loadTimeWeaver 才启用临时类加载器，四个默认上下文对象则按需直接登记

接下来是一条可选分支。当前不能处于 Native Image，工厂还必须存在 loadTimeWeaver。两个条件都满足，Spring 才加入 LoadTimeWeaverAwareProcessor。它还设置临时 ContextTypeMatchClassLoader，帮助类型匹配避免过早触发类织入。普通应用没有这个 Bean，就完全跳过。最后，prepareBeanFactory 检查四个固定名称。若本地不存在，就把 environment、两份系统属性映射和 applicationStartup 作为现成单例登记。它们不经历 BeanDefinition 创建链，也不会覆盖已有同名对象。

## 10｜此刻工厂多了规则、处理器、特殊依赖和默认单例，BeanDefinition 仍等待下一阶段扩展

所以 prepareBeanFactory 返回时，工厂发生了四类变化。它能解析类、表达式和资源，拥有 Aware 与监听器检测处理器，也能解析 Context 特殊依赖。单例池里还出现 Environment 等少量默认对象。但主配置类尚未展开，业务 Bean 也没有批量创建。断点验证时，先查看 BeanDefinitionNames 和 BeanPostProcessor 列表。再查看 resolvableDependencies 与 singletonNames。四张表不能混成一个容器状态。下一步进入 invokeBeanFactoryPostProcessors。ConfigurationClassPostProcessor 会在这里真正改写定义图。
