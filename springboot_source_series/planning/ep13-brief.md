# EP13 制作简报：条件注解如何决定配置是否生效

## 本集回答的问题

自动配置候选已经进入 Framework，为什么有的配置被采用，有的被跳过？用户自己声明一个 Bean 后，Boot 又为什么会自动退让？

## 源码边界

- Framework 条件入口：`@Conditional`、`ConditionEvaluator`
- 两个判断阶段：`PARSE_CONFIGURATION` 与 `REGISTER_BEAN`
- Boot 条件基类：`SpringBootCondition`
- 类路径条件：`OnClassCondition`
- Bean 条件：`OnBeanCondition` 与 `@ConditionalOnMissingBean`
- 诊断记录：`ConditionEvaluationReport`
- 版本：Spring Boot 4.1.0、Spring Framework 7.0.8

本集讲条件如何决定配置类或 BeanDefinition 是否进入注册表，不进入 EP14 的 Bean 实例创建过程。

## 初学者主线

1. 从“用户自定义 Bean 后默认 Bean 消失”这个可观察现象切入。
2. 先给出元数据、阶段、上下文、条件结果和注册动作的完整地图。
3. 解释组合条件注解最终都落到 Framework 的 `@Conditional`。
4. 分清配置解析阶段和 Bean 注册阶段。
5. 用类路径条件解释功能模块为什么随依赖出现。
6. 用 MissingBean 解释默认配置怎样对用户实现退让。
7. 说明结果依赖已处理定义和自动配置顺序。
8. 用 ConditionEvaluationReport 收束为可验证证据。

## 不跨越的边界

- 不把条件匹配说成运行时持续轮询。
- 不把“候选未匹配”说成创建 Bean 后再销毁。
- 不把 `OnClassCondition` 的快速导入预筛和 Parser 阶段判断混为一次调用。
- 不承诺 MissingBean 能看到尚未处理的未来 BeanDefinition。
- 不在本集进入构造器、属性填充和初始化。

## 下一集衔接

EP14 从 `getBean()` 与 `doCreateBean()` 开始，追踪一份已经注册的 BeanDefinition 怎样真正变成对象。
