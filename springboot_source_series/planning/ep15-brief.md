# EP15 制作简报：依赖注入与循环依赖边界

## 核心问题

Spring 怎样从构造器、字段或方法上的注入点，找到唯一可用的 Bean？当 A 需要 B、B 又需要 A 时，早期引用能解决哪些情况，又为什么不能把所有循环依赖都解掉？

## 必须先建立的模型

- 注入不是“看到类型就随便拿一个”，而是“描述注入点、搜集候选、筛选、选唯一结果、再调用 `getBean()`”。
- 构造器注入发生在原始实例出现之前；字段和方法注入发生在 `populateBean()` 阶段。
- “三级缓存”是三个单例存储角色，不是三份对象副本，也不是通用缓存理论。
- 框架能力与 Boot 默认策略要分开：Framework 的 `allowCircularReferences` 默认为 true；Spring Boot 对应应用级开关默认为 false。

## 源码主线

1. `AutowiredAnnotationBeanPostProcessor.determineCandidateConstructors()` 为实例化阶段提供候选构造器。
2. `postProcessMergedBeanDefinition()` 预先发现并缓存字段、方法注入元数据。
3. `postProcessProperties()` 调用 `InjectionMetadata.inject()`，字段和方法元素各自构造 `DependencyDescriptor`。
4. `DefaultListableBeanFactory.resolveDependency()` 先处理 Optional、ObjectFactory、ObjectProvider、JSR Provider 与懒解析，然后进入 `doResolveDependency()`。
5. `doResolveDependency()` 按快速结果、建议值、名称快速匹配、多元素容器和直接 Bean 候选依次解析。
6. 多个候选时，`determineAutowireCandidate()` 依次考虑 Primary、注入点名称、建议名称、Priority 和唯一默认候选。
7. 候选确定后，`DependencyDescriptor.resolveCandidate()` 回到 `getBean()`，必要时递归创建依赖 Bean。
8. `doCreateBean()` 在单例实例化后、属性填充前登记 `singletonFactory`，工厂可通过 `getEarlyBeanReference()` 返回早期引用。
9. `DefaultSingletonBeanRegistry.getSingleton()` 先查 `singletonObjects`，创建中再查 `earlySingletonObjects`，允许时才调用 `singletonFactories`。

## 循环依赖边界

- 构造器 A ↔ B：A 连原始实例都没有出现就需要 B，无法提供 A 的早期引用。
- 单例字段/方法 A ↔ B：只有开关允许且实例化已完成时，才可能通过早期引用继续。
- prototype 循环：不进入单例早期引用缓存，不能靠这套机制解决。
- 代理与原始引用：早期引用必须与最终暴露对象保持一致；Framework 默认不允许将最终会被包装的 raw bean 强行注入给依赖方。
- 即使技术上可以打开循环引用，也应优先重构职责，不把缓存机制当作建模工具。

## 十场结构

1. 从“一个字段为什么能自动拿到对象”提出问题。
2. 先给出注入点到最终 Bean 的全局地图。
3. 区分构造器注入与字段/方法注入时机。
4. 追踪注入元数据和 `DependencyDescriptor`。
5. 解释 `resolveDependency()` 的特殊类型与通用入口。
6. 解释候选搜集与多候选裁决顺序。
7. 先用 A → B → A 时序图说清问题，再介绍三个单例存储角色。
8. 演示字段/方法单例循环可能如何通过早期引用继续。
9. 对照构造器、prototype、代理包装与 Boot 默认关闭等边界。
10. 回收到“依赖解析的本质是选出并获取候选 Bean”，衔接 EP16 的 BeanPostProcessor。

## 验收重点

- 不说“Spring 能解决循环依赖”这种无边界结论。
- 不把三级缓存讲成三次复制或性能优化。
- 画面先展示时序和角色，再显示 map 名称，避免学员直接迷失在术语里。
- 片头和 9 个场景边界继续按 0.1 秒密度检查双闪。
