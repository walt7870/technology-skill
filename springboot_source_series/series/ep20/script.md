# Spring Boot 源码全流程 20｜一次请求怎样进入 Controller

从 Connector 到参数解析与响应写回

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜端口收到字节后，还要经过 Servlet 链和 Spring MVC 调度

浏览器访问 users 路径时，Controller 并不会直接从网卡读取数据。Tomcat Connector 先接收连接并解析 HTTP。Servlet 容器再找到当前 Web 应用和 Servlet 映射，让请求经过 FilterChain。Spring MVC 的总入口 DispatcherServlet 就在这条链里。它继续查找处理方法、组织参数并调用 Controller。所以一次请求会连续跨过网络容器、Servlet 规范和 MVC 框架三层。

## 02｜Connector 进入过滤器链，DispatcherServlet 再完成映射与调用

先看完整流程。Connector 把请求交给 Servlet 容器。请求依次经过注册的 Filter，进入 DispatcherServlet。doDispatch 用 HandlerMapping 找到 HandlerExecutionChain。链里的拦截器先执行 preHandle。随后框架选择支持该 Handler 的 HandlerAdapter。适配器准备数据绑定、参数解析和返回值处理，调用 Controller。最后结果被渲染成页面，或通过消息转换器写成 JSON 等响应体。

## 03｜Connector 把 HTTP 请求交给 Web 应用，FilterChain 再进入 DispatcherServlet

上一集启动的 Connector 收到请求后，Tomcat 根据主机、上下文路径和 Servlet 映射定位 Web 应用。它创建请求和响应对象，并构造当前 FilterChain。安全、编码、日志等 Filter 可以在 chain.doFilter 前后工作。链最终进入 DispatcherServlet.service。响应返回时又按调用栈反向穿过 Filter，最后由 Connector 写回客户端。

## 04｜doService 准备请求上下文，doDispatch 执行真正的分发主线

DispatcherServlet 的 service 最终进入 doService。这里暴露 WebApplicationContext 等请求属性，并处理请求路径缓存，随后调用 doDispatch。doDispatch 是同步 MVC 主线。它先检查 multipart 请求，再查找 Handler。没有匹配结果就进入无处理器路径。有结果则执行拦截器和适配器。Controller 返回或抛出异常后，统一交给 processDispatchResult 处理。

## 05｜HandlerMapping 返回 HandlerExecutionChain，其中还包含拦截器

getHandler 会按顺序询问 HandlerMapping。注解控制器通常由 RequestMappingHandlerMapping 处理。它使用启动阶段建立的映射信息，根据路径、HTTP 方法、请求参数和媒体类型等条件寻找匹配项。结果不是立即调用 Controller，而是一个 HandlerExecutionChain。它保存 HandlerMethod，也就是 Bean 和 Java 方法，还附带当前请求适用的拦截器。

## 06｜preHandle 全部通过后，DispatcherServlet 才调用 HandlerAdapter

DispatcherServlet 先按正序执行执行链中的 preHandle。任何一个返回 false，主线立即停止，并对已经成功通过的拦截器触发完成回调。全部通过后，getHandlerAdapter 遍历适配器，选择支持当前 Handler 的实现。HandlerMethod 通常由 RequestMappingHandlerAdapter 处理。适配器让 DispatcherServlet 无需知道注解方法究竟怎样准备参数和处理返回值。

## 07｜RequestMappingHandlerAdapter 装配一次 Controller 调用

RequestMappingHandlerAdapter.handle 进入 invokeHandlerMethod。它创建异步请求管理对象、ServletWebRequest、WebDataBinderFactory 和 ModelFactory。随后把 HandlerMethod 包装成 ServletInvocableHandlerMethod。再装入参数解析器和返回值处理器。数据绑定工厂和参数名发现器也在这里配置。至此，通用调用工具都准备好了，但业务方法还没有执行。

## 08｜每个方法参数先找到支持它的解析器，再组装成实参数组

invokeForRequest 先调用 getMethodArgumentValues。它逐个检查 Controller 方法参数。每个参数都要由支持它的 HandlerMethodArgumentResolver 处理。路径变量从 URI 模板取值。请求参数读取查询串或表单。请求体通常借助 HttpMessageConverter 反序列化。ServletRequest 等原生对象可以直接提供。所有参数组成 Object 数组后，doInvoke 才反射调用真正的 Controller 方法。

## 09｜返回值处理器写响应，异常解析器和完成回调负责收尾

Controller 返回后，框架选择支持该类型的返回值处理器。响应体处理器负责 ResponseBody 语义，再选择 HttpMessageConverter 写出 JSON。ModelAndView 则可能交给 ViewResolver 和 render。异常会进入 HandlerExceptionResolver 链。正常结果处理后，postHandle 和 afterCompletion 按反向顺序执行。异步处理启动时，当前调度会提前退出，等待后续调度继续。

## 10｜从 main 到 HTTP 响应，是启动链和请求链在同一个容器里的接力

现在把二十集连起来。main 调用 SpringApplication.run。启动流程准备监听器、环境和 ApplicationContext。refresh 解析配置类与自动配置，并注册 BeanDefinition。随后创建 Bean，让后处理器完成注入和代理。Web 上下文创建内嵌服务器，finishRefresh 启动端口。请求先经过 Connector、FilterChain 和 DispatcherServlet。映射、拦截器、适配器与解析器继续接力，最终调用 Controller 并写回响应。这就是一个 Spring Boot 应用从磁盘工程变成运行服务的完整主线。
