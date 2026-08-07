# Spring Boot 源码全流程 17｜AOP 代理生成源码

从 Advisor 匹配到方法拦截链

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜容器注入的 UserService，可能已经不是构造出来的原始实例

假设 UserService 的 save 方法需要日志或事务增强。Spring 不必把这些代码复制进 UserService。容器可以保留原始目标对象，再创建一个代理对象。其他 Bean 注入 UserService 时拿到代理。调用先进入代理，再由代理决定执行哪些增强，最后才进入目标方法。所以理解 AOP 的第一步，是区分负责业务的 target 和容器对外暴露的 proxy。

## 02｜找候选、判断适用、创建代理、选择策略，再把方法调用交给拦截链

先看完整流程。Bean 初始化完成后，自动代理创建器检查当前对象。它从 BeanFactory 找到候选 Advisor，再判断哪些 Advisor 能用于当前类型。没有匹配结果就返回原对象。有匹配结果则排序，创建 ProxyFactory，装入目标对象、暴露接口和 Advisor。代理工厂再选择 JDK 动态代理或 CGLIB 子类代理。以后调用代理方法时，框架为当前方法取得拦截器链，并让它们依次执行。

## 03｜AbstractAutoProxyCreator 在初始化后调用 wrapIfNecessary

上一集看到，初始化后处理器可以替换当前引用。AbstractAutoProxyCreator 就实现了这个入口。postProcessAfterInitialization 先生成缓存键，并协调上一集提到的早期引用。如果没有已经建立的早期包装，就进入 wrapIfNecessary。基础设施类和明确跳过的对象直接返回。其余对象查询专属拦截器和 Advisor。结果不是 DO_NOT_PROXY 时才创建代理，否则记录无需代理并返回原 Bean。

## 04｜Pointcut 回答在哪里增强，Advice 回答命中后执行什么

这里先把三个概念分开。Pointcut 是匹配规则。它通常包含 ClassFilter 和 MethodMatcher，用来判断目标类与方法。Advice 是命中后要执行的行为，运行时常被适配成 MethodInterceptor。Advisor 把 Pointcut 和 Advice 组合成一个可排序单元。自动代理创建器不是看到某个注解就直接造代理，而是把注解等配置转换为 Advisor，再用统一模型判断它能否应用到当前 Bean。

## 05｜先找全部候选，再筛出当前类可用的 Advisor

Advisor 代理创建器先调用 findCandidateAdvisors。候选通常来自 BeanFactory 中的 Advisor Bean。AopUtils 随后逐个判断是否适用。Pointcut 的 ClassFilter 不匹配，可以立即排除。类通过后，再检查用户类以及它实现的接口中，是否至少有一个方法满足 MethodMatcher。留下的 Advisor 会扩展并排序。只有结果非空，这个 Bean 才需要进入代理创建。

## 06｜目标来源、暴露接口和已排序 Advisor，一起进入代理工厂

createProxy 会新建 ProxyFactory，并复制自动代理创建器的通用配置。它把目标对象包装成 TargetSource，确定需要暴露的接口，再加入已经筛选和排序的 Advisor。ProxyFactory 保存的是一份 advised 配置。真正调用 getProxy 时，它把配置交给 AopProxyFactory。这个分工很重要：前半段决定代理里装什么，后半段才决定用哪一种 Java 机制生成代理。

## 07｜选择不只看业务类有没有接口，还要看代理配置和实际暴露接口

DefaultAopProxyFactory 读取 advised 配置。如果要求代理目标类、启用优化，或没有用户提供的接口，它通常进入类代理分支。目标确实是普通类时，会创建 CGLIB 代理。目标本身是接口、已有 JDK 代理或 lambda 时，仍选择 JDK 代理。其他配置下使用 JDK 动态代理。JDK 代理围绕接口工作。CGLIB 创建目标类子类，因此 final 类不能被继承，final 方法也不能通过覆盖来拦截。

## 08｜代理收到方法调用后，为这个方法取得拦截器，再逐个执行 proceed

代理对象生成后，增强还没有执行。调用者真正调用 save 时，JDK 代理的 invoke 或 CGLIB 的 intercept 才接管请求。框架根据当前方法取得匹配的拦截器链，并创建 MethodInvocation。ReflectiveMethodInvocation 的索引从负一开始。每次 proceed 都取出下一个拦截器。拦截器可以在继续前后加入行为。索引到达链尾时，invokeJoinpoint 才通过反射调用目标方法。

## 09｜只有经过代理的调用才进拦截链，内部自调用会绕过代理

AOP 代理最重要的边界来自调用路径。外部对象拿着代理引用调用方法，入口自然经过拦截链。但目标方法内部使用 this 调用同一个对象的另一个方法，这次调用直接发生在目标对象内部，不会重新回到外层代理。因此对应 Advisor 没有机会介入。私有方法也不属于常规代理可覆盖的调用入口。许多事务失效问题，本质上不是注解没读到，而是调用根本没有经过代理。

## 10｜初始化后筛 Advisor 并生成代理，运行时再按方法执行拦截器链

现在把两条时间线合起来。Bean 创建阶段，AbstractAutoProxyCreator 在初始化后检查当前对象。Advisor 创建器寻找候选、匹配目标类并排序。ProxyFactory 装入目标、接口和 Advisor，再选择 JDK 或 CGLIB 生成代理。运行阶段，每次代理方法调用都会为当前方法取得拦截器链。proceed 逐站执行，最后进入目标方法。下一集把声明式事务放进这套通用机制，看事务 Advisor 怎样开启、提交或回滚事务。
