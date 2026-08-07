# EP10 制作简报：BeanFactoryPostProcessor 与配置类解析

## 本集回答的问题

启动时最初只登记了主配置类和少量基础设施定义，为什么在业务 Bean 尚未批量创建前，容器里的 BeanDefinition 数量已经明显增加？

## 源码边界

- 入口：`AbstractApplicationContext.invokeBeanFactoryPostProcessors()`
- 调度：`PostProcessorRegistrationDelegate.invokeBeanFactoryPostProcessors()`
- 核心处理器：`ConfigurationClassPostProcessor`
- 配置模型写回：`ConfigurationClassBeanDefinitionReader`
- 版本：Spring Framework 7.0.8

本集讲清处理器发现、两阶段回调、顺序约束、配置类候选识别、解析模型写回和配置类增强。`@ComponentScan`、`@Import`、Deferred Import、自动配置候选与条件判断的内部算法分别留到 EP11–EP13。

## 初学者主线

1. 先观察“对象还没创建，定义却变多”的现象。
2. 区分 BeanFactoryPostProcessor 与 BeanDefinitionRegistryPostProcessor。
3. 看懂 PriorityOrdered、Ordered、普通处理器的多轮发现顺序。
4. 跟踪 ConfigurationClassPostProcessor 从候选配置类到配置模型。
5. 跟踪 ConfigurationClassBeanDefinitionReader 把模型写回注册表。
6. 解释工厂回调为何增强部分配置类，以及为什么最后清理元数据缓存。

## 不跨越的边界

- 不在本集展开组件扫描过滤器和候选组件算法。
- 不在本集展开 ImportSelector、DeferredImportSelector 的分组处理。
- 不在本集展开 Boot 自动配置 `.imports` 文件和条件注解。
- 不把“BeanDefinition 增加”误说成“业务 Bean 已创建”。

## 下一集衔接

EP11 进入 `ConfigurationClassParser` 内部，分别追踪 `@ComponentScan`、`@Import` 和配置类模型的递归展开。
