# EP07｜BeanDefinition 加载入口

## 本集要回答的问题

`ApplicationContext` 已经创建但尚未 `refresh` 时，Spring Boot 怎样把启动主类等配置来源转换成 `BeanDefinition`，容器此刻究竟登记了什么，又有哪些对象仍未创建。

## 小白先行的讲解顺序

1. 从“为什么不立刻 new 出所有 Bean”这一具体疑问进入。
2. 先区分 `BeanDefinition`、`BeanDefinitionRegistry` 与 Bean 实例。
3. 放回 `prepareContext → load → refresh` 的启动位置。
4. 说明 `SpringApplication.load` 怎样从 Context 取得注册表。
5. 展示 `BeanDefinitionLoader` 对 Class、Package、Resource 和 String 的分派。
6. 聚焦主类的 `AnnotatedBeanDefinitionReader.register` 路径。
7. 展开定义创建、名称与作用域处理、最终落表过程。
8. 解释读取器为何提前登记配置类解析、自动注入和事件处理等基础设施定义。
9. 明确组件扫描、`@Bean` 解析和业务单例此时尚未完成。
10. 用定义名称与单例名称的断点证据收束，过渡到 EP08 的 `refresh()` 十三步总览。

## 源码基线

- Spring Boot 4.1.0 `SpringApplication.prepareContext()`、`load()`
- Spring Boot 4.1.0 `BeanDefinitionLoader`
- Spring Framework 7.0.8 `AnnotatedBeanDefinitionReader`
- Spring Framework 7.0.8 `AnnotationConfigUtils.registerAnnotationConfigProcessors()`
- Spring Framework 7.0.8 `BeanDefinitionReaderUtils.registerBeanDefinition()`
- Spring Framework 7.0.8 `DefaultListableBeanFactory.registerBeanDefinition()`

## 关键边界

- `load()` 登记定义，不创建业务 Bean。
- 主类注册不等于组件扫描已经执行。
- `ConfigurationClassPostProcessor` 此时只是作为基础设施定义被登记；配置类解析留到 EP10。
- 早期单例 `springApplicationArguments` 和可选 Banner 与主类的 BeanDefinition 注册不是同一动作。

## 画面和验收约束

- 片名页只出现一次，不回插。
- 不使用左侧目录、扫描线或贯穿画面的装饰线。
- 定义与实例始终使用不同层级和标签，避免概念混淆。
- 片头和全部九处正文边界按 0.1 秒密度抽帧检查。
