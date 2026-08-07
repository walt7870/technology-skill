# EP18 创作简报：声明式事务源码链路

## 本集回答的问题

`@Transactional` 怎样从一段注解元数据，变成代理调用中的开启、提交和回滚？

## 主线

1. 先说明注解本身不会直接操作数据库连接。
2. 给出“属性源—Advisor—代理—Interceptor—事务管理器—业务方法—完成”的完整地图。
3. 解释事务基础设施怎样登记 Advisor 和 Interceptor。
4. 解释事务属性怎样参与 AOP 匹配。
5. 追踪 `invokeWithinTransaction()` 的标准 around advice 流程。
6. 解释传播行为怎样决定加入、挂起、新建或拒绝事务。
7. 解释资源与同步状态的职责边界。
8. 解释正常返回、异常与 rollback rule。
9. 总结常见失效原因。
10. 衔接 EP19 WebServer 启动。

## 源码锚点

- `ProxyTransactionManagementConfiguration`
- `BeanFactoryTransactionAttributeSourceAdvisor`
- `TransactionInterceptor`
- `TransactionAspectSupport.invokeWithinTransaction()`
- `AbstractPlatformTransactionManager.getTransaction()`
- `DefaultTransactionAttribute.rollbackOn()`

## 边界

- 聚焦同步 `PlatformTransactionManager` 主线，响应式事务只说明是独立分支。
- 不把所有数据库细节绑定到单一实现；具体资源开始、提交与回滚由事务管理器模板方法完成。
- 只处理 EP18，不修改旧成片。
