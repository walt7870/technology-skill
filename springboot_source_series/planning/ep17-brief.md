# EP17 创作简报：AOP 代理生成源码

## 本集回答的问题

Spring 怎样判断一个 Bean 需要增强，并把 Advisor、代理对象和方法拦截链连接起来？

## 初学者主线

1. 先区分目标对象、代理对象和容器最终引用。
2. 给出“找 Advisor—判断适用—创建 ProxyFactory—选择代理—构建调用链—执行目标方法”的完整地图。
3. 从上一集的 `postProcessAfterInitialization()` 进入 `wrapIfNecessary()`。
4. 解释 Advisor、Pointcut、Advice 的分工。
5. 追踪候选 Advisor 怎样按类和方法匹配并排序。
6. 追踪 ProxyFactory 怎样装入目标、接口和 Advisor。
7. 解释 JDK 动态代理和 CGLIB 子类代理的选择逻辑。
8. 解释方法调用怎样变成 interceptor chain 和 `proceed()`。
9. 明确 self-invocation 等代理边界。
10. 衔接 EP18 的声明式事务。

## 源码锚点

- `AbstractAutoProxyCreator`
- `AbstractAdvisorAutoProxyCreator`
- `AopUtils.findAdvisorsThatCanApply()`
- `ProxyFactory`
- `DefaultAopProxyFactory`
- `DefaultAdvisorChainFactory`
- `ReflectiveMethodInvocation.proceed()`

## 边界与质控

- 本集解释通用 AOP 代理，不展开事务管理器和传播行为。
- 不把“有接口”简单等同于一定使用 JDK 代理；以当前配置和暴露接口共同决定。
- 不改旧成片；只渲染和质检 EP17。
- 片头与每个场景边界逐帧检查双闪。
