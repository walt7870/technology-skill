# EP20 创作简报：一次请求怎样进入 Controller

## 本集回答的问题

端口开始监听后，一次 HTTP 请求怎样穿过 Tomcat、Servlet 链和 Spring MVC，最终调用 Controller 并写回响应？

## 主线

1. 先区分网络入口、Servlet 入口和 MVC 调度入口。
2. 给出 Connector、FilterChain、DispatcherServlet、映射、适配、参数、Controller、返回值的完整地图。
3. 从 Tomcat Connector 进入 Servlet FilterChain。
4. 解释 `DispatcherServlet.doService()` 与 `doDispatch()` 的职责。
5. 解释 `HandlerMapping` 返回 Handler 与拦截器组成的执行链。
6. 解释 `preHandle` 与 `HandlerAdapter` 的分工。
7. 追踪 `RequestMappingHandlerAdapter.invokeHandlerMethod()` 的准备工作。
8. 解释参数解析器怎样组装实参并反射调用 Controller。
9. 解释返回值处理、消息转换、异常解析与完成回调。
10. 用一次请求串起全系列，从 `main()` 收束到 HTTP 响应。

## 源码锚点

- `DispatcherServlet.doService()`
- `DispatcherServlet.doDispatch()`
- `DispatcherServlet.getHandler()`
- `HandlerExecutionChain`
- `DispatcherServlet.getHandlerAdapter()`
- `RequestMappingHandlerAdapter.invokeHandlerMethod()`
- `InvocableHandlerMethod.getMethodArgumentValues()`
- `ServletInvocableHandlerMethod.invokeAndHandle()`
- `RequestResponseBodyMethodProcessor`
- `DispatcherServlet.processDispatchResult()`

## 边界

- 主讲同步 Servlet MVC 的典型 JSON 接口；异步请求只说明会提前退出并在后续调度继续，不展开线程模型。
- Tomcat 网络协议栈只讲到 Connector 将请求交给 Servlet 容器，不展开 Coyote 内部实现。
- 只处理 EP20，不修改已通过 QA 的旧成片。
