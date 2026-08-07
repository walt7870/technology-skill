# EP16 创作简报：BeanPostProcessor 与代理入口

## 本集回答的问题

同一个业务类没有修改源码，Spring 为什么还能识别生命周期注解、参与依赖注入，甚至把最终 Bean 换成代理对象？

## 面向新手的讲解顺序

1. 先区分业务对象、处理器链和最终引用。
2. 给出“注册处理器—创建对象—属性填充—初始化前—init—初始化后—暴露结果”的全流程。
3. 说明处理器在 `refresh()` 中何时注册、为什么必须早于普通单例创建。
4. 解释 PriorityOrdered、Ordered、普通处理器和内部处理器的注册顺序。
5. 进入 `initializeBean()`，分别定位 before、init、after。
6. 用 `@PostConstruct` 说明 before 回调可以执行生命周期增强。
7. 说明 after 回调可以返回包装对象，但不提前展开 AOP 匹配细节。
8. 补充 InstantiationAware、Smart、MergedDefinition、DestructionAware 等扩展接口所在阶段。
9. 解释处理器自身过早创建依赖时为什么会导致普通 Bean 错过完整处理链。
10. 收束到“对象引用逐站传递”的核心模型，并衔接 EP17。

## 边界

- 本集聚焦 BeanPostProcessor 的注册、排序、回调位置和返回值语义。
- AOP Advisor 匹配、代理工厂、JDK Proxy 与 CGLIB 放在 EP17。
- 不把所有增强都说成代理；生命周期回调、注入元数据和销毁登记都可能通过处理器完成。

## 源码锚点

- `AbstractApplicationContext.refresh()`
- `PostProcessorRegistrationDelegate.registerBeanPostProcessors()`
- `BeanPostProcessor`
- `AbstractAutowireCapableBeanFactory.initializeBean()`
- `InitDestroyAnnotationBeanPostProcessor`
- `InstantiationAwareBeanPostProcessor`
- `SmartInstantiationAwareBeanPostProcessor`

## 视觉约束

- 只使用短标签流程图、阶段图、代码图和证据卡。
- 不使用会给状态词自动加括号的组件。
- 片名页只出现一次；正文采用单次交叠转场。
- 字幕、场景激活态和口播共用生成后的语义时间线。
