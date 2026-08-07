# Spring Boot 源码全流程 18｜声明式事务源码链路

从事务 Advisor 到提交与回滚

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜Transactional 先变成匹配规则，真正的事务动作发生在代理调用时

在 service 方法上写 Transactional，并不会让注解对象自己打开数据库连接。启动阶段，Spring 把注解解析能力、匹配规则和事务拦截器组装成 AOP 基础设施。Bean 创建时，事务 Advisor 参与上一集的代理匹配。运行阶段，调用经过代理并命中事务方法，才会进入事务拦截器。它在业务方法前后调用事务管理器。

## 02｜读取事务属性、命中 Advisor、进入代理、取得事务，再执行业务和完成事务

先看完整流程。TransactionAttributeSource 读取方法和目标类上的事务属性。事务 Advisor 用它判断当前 Bean 是否需要代理。代理创建完成后，调用事务方法会进入 TransactionInterceptor。拦截器重新取得当前方法的事务属性。然后选择 TransactionManager，并请求 TransactionStatus。随后它继续执行拦截器链和目标方法。正常返回走提交，异常按回滚规则处理，最后清理当前调用绑定的事务信息。

## 03｜代理事务配置同时提供事务 Advisor、属性源和 TransactionInterceptor

代理事务管理配置会登记基础设施 Bean。事务 Advisor 持有属性源，并把事务拦截器作为 Advice。属性源负责回答某个方法有哪些传播、隔离、只读、超时和回滚规则。Advisor 借此参与自动代理匹配。Interceptor 则保存同一个属性源，并在需要时使用明确配置或容器解析出的事务管理器。

## 04｜事务 Pointcut 只让存在事务属性的方法进入 Advisor 适用范围

事务 Advisor 的 Pointcut 会询问 TransactionAttributeSource。它结合当前方法和最具体目标类查找事务属性。只要类中存在可匹配的事务方法，Advisor 就能进入当前 Bean 的候选增强集合。没有事务属性的方法不会凭空获得事务语义。Bean 若没有任何适用 Advisor，也不会仅仅因为项目启用了事务管理就被统一包装成代理。

## 05｜TransactionInterceptor 把调用交给 invokeWithinTransaction

事务拦截器的 invoke 先确定真实目标类。然后进入 invokeWithinTransaction。同步路径先读取事务属性，并选择事务管理器。接着 createTransactionIfNecessary 取得事务。之后 proceedWithInvocation 继续 AOP 链，通常最终进入业务方法。抛出异常时先完成异常事务，再原样抛出。finally 清理 TransactionInfo。正常返回后才调用 commitTransactionAfterReturning。

## 06｜getTransaction 先看现有事务，再决定加入、挂起、新建或拒绝

事务管理器的 getTransaction 先取得当前资源状态。它再判断是否已经存在事务。有现有事务时，REQUIRED 通常参与它。REQUIRES_NEW 会挂起当前事务并新建一个。NESTED 常通过保存点实现，但需要管理器允许和资源支持。MANDATORY 没有现有事务就报错。NOT_SUPPORTED 遇到事务则挂起，并在无事务状态下运行。所以传播行为描述的是调用边界之间怎样协作。

## 07｜通用模板处理传播和状态，具体事务管理器负责资源的 begin、commit 与 rollback

TransactionAspectSupport 不直接写死 JDBC 或其他资源操作。PlatformTransactionManager 提供统一合同。抽象事务管理器处理传播、同步和 TransactionStatus。真正的开始、提交、回滚与清理，再交给具体模板方法。Status 记录当前作用域是否新事务、是否持有保存点，以及是否标记 rollback-only。这样同一套声明式事务链可以适配不同资源策略。

## 08｜completeTransactionAfterThrowing 会先询问 rollbackOn，再决定回滚还是提交

业务方法正常返回，标准路径提交事务。方法抛出异常时，异常完成逻辑不会机械地全部回滚。DefaultTransactionAttribute 默认只对 RuntimeException 和 Error 返回 true。受检异常默认按提交处理，因为它通常被视为声明过的业务结果。rollbackFor 和 noRollbackFor 等规则可以覆盖默认判断。事务也可能被参与者标记 rollback-only，外层提交时最终转为回滚。

## 09｜调用没过代理、异常被吞掉或回滚规则不匹配，都会改变最终结果

现在可以系统理解事务失效。内部自调用绕过代理，拦截器根本没有执行。业务代码把异常吃掉并正常返回，外层看到的就是提交路径。抛出受检异常但没有配置回滚规则，默认仍可能提交。多数据源场景选错事务管理器，控制的可能不是当前资源。参与事务的内层把状态设为 rollback-only。外层正常提交时，也可能收到意外回滚异常。

## 10｜事务本质是一个带属性匹配和完成规则的 around advice

现在把整条链收回来。事务属性源把注解转成 TransactionAttribute。事务 Advisor 用这些属性参与代理匹配。代理方法调用进入 TransactionInterceptor。invokeWithinTransaction 选择管理器并取得事务状态，再继续业务调用。返回和异常分别进入提交或按规则完成的路径，最后清理当前作用域。声明式事务因此不是一套脱离 AOP 的魔法，而是一个完整的 around advice。下一集回到启动阶段，追踪内嵌 WebServer 怎样监听端口。
