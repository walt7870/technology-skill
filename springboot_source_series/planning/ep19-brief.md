# EP19 创作简报：WebServer 启动源码

## 本集回答的问题

Spring 容器和内嵌 Tomcat 怎样配合，最终让配置的端口真正开始监听？

## 主线

1. 先区分“创建 WebServer”和“开始接收请求”两个时刻。
2. 给出 Web 上下文、工厂、Tomcat、生命周期和端口事件的完整地图。
3. 从 `refresh()` 中的 `onRefresh()` 进入 `createWebServer()`。
4. 解释为什么容器中必须恰好有一个 `ServletWebServerFactory`。
5. 追踪工厂创建 Connector、Servlet Context 和 `TomcatWebServer`。
6. 解释构造阶段为何会初始化 Tomcat，却暂时移除 Connector。
7. 追踪 `finishRefresh()` 如何通过 `SmartLifecycle` 真正启动端口。
8. 解释启动后事件与实际端口的关系。
9. 说明端口占用、工厂缺失、工厂重复和初始化失败的失败边界。
10. 衔接 EP20：端口监听后，一次 HTTP 请求怎样进入 Controller。

## 源码锚点

- `ServletWebServerApplicationContext.onRefresh()`
- `ServletWebServerApplicationContext.createWebServer()`
- `ServletWebServerApplicationContext.getWebServerFactory()`
- `TomcatServletWebServerFactory.getWebServer()`
- `TomcatWebServer.initialize()`
- `WebServerStartStopLifecycle.start()`
- `AbstractApplicationContext.finishRefresh()`
- `ServletWebServerInitializedEvent`

## 边界

- 主讲 Servlet + Tomcat 路径；Jetty、Undertow 和响应式服务器只说明遵循相同抽象，不展开实现。
- 明确 Spring Boot 4.1.0 中“初始化 Tomcat”和“Connector 真正监听”是两个阶段。
- 只处理 EP19，不修改已通过 QA 的旧成片。
