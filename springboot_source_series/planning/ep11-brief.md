# EP11 制作简报：ComponentScan、Import 与配置类递归

## 本集回答的问题

主配置类起初只是一个候选入口，为什么解析结束后，注册表会出现组件、导入配置和 Bean 方法等更多定义？

## 源码边界

- 递归解析：`ConfigurationClassParser`
- 组件扫描：`ComponentScanAnnotationParser`
- 普通与延迟导入：`ImportSelector` 与 `DeferredImportSelector`
- 配置类模型：`ConfigurationClass`
- 版本：Spring Framework 7.0.8

本集只讲 Parser 怎样展开配置图。Boot 自动配置候选从哪里读取、怎样过滤，留到 EP12；条件注解的匹配时机留到 EP13。

## 初学者主线

1. 先把配置类理解成一张待展开的配置图。
2. 先看 Parser 整体顺序，再分别进入扫描与导入。
3. 说清扫描会立即登记定义，但不会在此时创建业务对象。
4. 把 `@Import` 拆成普通配置类、Selector、Registrar 和延迟 Selector 四个分支。
5. 解释延迟导入为什么先排队，等首批候选解析完再分组处理。
6. 用模型内容和循环检查收束，衔接自动配置导入链。

## 不跨越的边界

- 不把扫描到 BeanDefinition 误说成已创建 Bean。
- 不把 `ImportBeanDefinitionRegistrar` 误说成 Parser 当场执行。
- 不在本集展开 `.imports` 候选加载与条件过滤。
- 不将讲解编号误说成框架官方阶段编号。

## 下一集衔接

EP12 追踪 `AutoConfigurationImportSelector`，看 Boot 怎样读取自动配置候选、排除与过滤，再把结果送回配置类解析链。
