# EP09 创作简报：BeanFactory 准备阶段

## 核心问题

`obtainFreshBeanFactory()` 返回的内部工厂已经能保存定义，为什么 `refresh()` 还要立刻执行 `prepareBeanFactory()`？

## 源码边界

- 版本：Spring Framework 7.0.8
- 主入口：`AbstractApplicationContext.prepareBeanFactory()`
- 直接动作：
  1. 设置 Bean ClassLoader
  2. 设置 `StandardBeanExpressionResolver`
  3. 登记 `ResourceEditorRegistrar`
  4. 提前加入 `ApplicationContextAwareProcessor`
  5. 忽略由七个 Context Aware 接口定义的普通依赖属性
  6. 登记四个 resolvable dependencies
  7. 提前加入 `ApplicationListenerDetector`
  8. 可选启用 LoadTimeWeaver 与临时类型匹配 ClassLoader
  9. 登记四个默认上下文单例

## 必须讲清的边界

- `prepareBeanFactory()` 仍不批量创建业务 Bean。
- `StandardBeanExpressionResolver` 负责 `#{...}`；`${...}` 的占位符解析器来自后续工厂后处理阶段。
- `ResourceEditorRegistrar` 提供字符串到 Resource、File、URL、URI、Class 等资源相关类型的编辑能力，不等于通用 `ConversionService` 已经完成接管。
- `ignoreDependencyInterface()` 只把 Aware setter 排除在普通依赖检查和按属性自动装配之外；真正回调由 `ApplicationContextAwareProcessor` 执行。
- resolvable dependency 是按类型参与依赖解析的特殊候选，不是普通 BeanDefinition。
- environment 等默认对象是直接登记的现成单例；若本地已经存在同名对象，则不会覆盖。

## 叙事顺序

1. 从一个实现 `ApplicationContextAware` 的 Bean 为什么能收到 Context 切入。
2. 先给出四类能力全局地图。
3. 再按源码顺序解释每组动作。
4. 最后用 BeanDefinition、BeanPostProcessor、resolvable dependency、singleton 四张表区分当前工厂状态。

## 下一集接口

EP10 进入 `invokeBeanFactoryPostProcessors()`，追踪 `ConfigurationClassPostProcessor` 怎样把主配置类、组件扫描和 `@Bean` 方法扩展成更多 BeanDefinition。
