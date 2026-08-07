# EP14 制作简报：Bean 创建生命周期源码

## 核心问题

一份已经登记的 `BeanDefinition`，怎样被 `getBean()` 链路读取，经过实例化、属性填充、初始化和后处理，最终成为容器对外返回的 Bean？

## 新手前置

- 先用“查档案、造对象、装依赖、做初始化、放入单例缓存”建立全局图。
- 明确“实例化”只是调用构造器或工厂方法，不等于 Bean 已完整可用。
- 明确“初始化”是实例化之后的特定阶段，不是整个创建流程的别名。
- 本集只点出依赖解析、早期引用和代理钩子，详细机制分别留给 EP15–EP17。

## 源码主线

1. `finishBeanFactoryInitialization()` 调用 `preInstantiateSingletons()`。
2. `DefaultListableBeanFactory` 遍历非抽象单例定义，对普通 Bean 触发 `getBean()`。
3. `AbstractBeanFactory.doGetBean()` 规范化名称，先查单例缓存，再获取合并定义、处理 `dependsOn` 和作用域。
4. 单例路径通过 `getSingleton(beanName, ObjectFactory)` 保证创建和缓存边界，再调用 `createBean()`。
5. `createBean()` 解析类并允许实例化前处理器短路返回；否则进入 `doCreateBean()`。
6. `createBeanInstance()` 在 Supplier、工厂方法、构造器注入和默认构造之间选择实例化策略。
7. `doCreateBean()` 依次处理合并定义、早期引用入口、`populateBean()`、`initializeBean()` 和销毁回调登记。
8. `initializeBean()` 依次执行 Aware、初始化前处理器、初始化方法和初始化后处理器。

## 事实边界

- `getBean()` 可能直接返回已存在的单例，不是每次都创建。
- `createBean()` 和 `doCreateBean()` 不能当成同一层；前者有实例化前短路扩展点。
- `populateBean()` 不只是拷贝 XML 属性；注解注入处理器也在这个阶段介入。
- `postProcessAfterInitialization()` 可能返回包装对象，容器最终暴露的引用不一定等于最初的原始实例。
- 销毁回调在创建时登记，真正执行发生在容器关闭等销毁阶段。

## 验收重点

- 开场必须先说明为什么“定义存在”还不等于“对象可用”。
- 第 2 场必须给出全局创建地图，后续每个方法都能放回地图。
- 画面区分 raw instance 和 exposed Bean，不把两者混成一个节点。
- 严格复核片头和 9 个场景边界，确认无双闪、回切或片名页回插。
