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

## 章节

- `foundation/why-spring`：对象装配、HTTP 协议适配、配置绑定，以及容器缺少依赖时的启动失败证据。
