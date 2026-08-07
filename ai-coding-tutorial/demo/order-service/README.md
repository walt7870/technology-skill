# Spring Blog Examples

Spring / Spring Boot 系列文章共用的订单示例工程。示例不是相互孤立的代码片段；后续章节会在同一业务模型上逐步加入容器扩展点、事务、Web、测试和 Boot 生产能力。

当前基线使用 Java 17、Spring Boot 3.5 和 Spring Framework 6.2，便于在生产常用版本上直接运行。正文源码分析以 Spring Boot 4.1、Spring Framework 7.0 为主，并单独说明版本差异。

## 运行

```bash
mvn test
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=18080
```

另开终端创建订单：

```bash
curl -i http://localhost:18080/api/orders \
  -H 'Content-Type: application/json' \
  -d '{"customerId":"C-1001","totalAmount":199.00}'
```

响应头中的 `Location` 包含订单地址。使用它取消订单：

```bash
curl -i -X POST http://localhost:18080/api/orders/{id}/cancel
```

- `CREATED` 订单转为 `CANCELLED` 并返回 `200`。
- 重复取消保持幂等，继续返回 `200/CANCELLED`。
- 未找到订单返回 `404/ORDER_NOT_FOUND`。
- `PAID` 订单在领域层拒绝取消，并映射为 `409/ORDER_CANNOT_BE_CANCELLED`。

## AI 编程实战节点

```text
baseline -> failing-tests -> initial-implementation -> review-correction -> final
```

任务契约、实施计划、PR 描述和验证证据位于 `docs/`。这些节点用于博客第 09 至 11 篇和配套视频，展示“先定义、再失败、后实现、再审查”的完整过程。

## 章节

- `foundation/why-spring`：对象装配、HTTP 协议适配、配置绑定，以及容器缺少依赖时的启动失败证据。
