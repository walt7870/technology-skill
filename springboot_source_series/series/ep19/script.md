# Spring Boot 源码全流程 19｜WebServer 启动源码

从创建内嵌 Tomcat 到端口监听

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜创建内嵌 Tomcat，不等于端口已经开始接收请求

启动日志里先出现 Tomcat initialized，稍后才出现 Tomcat started。它们不是一句话的两种写法。Spring Boot 先创建并初始化内嵌服务器，让 Servlet 上下文和应用组件准备好。等 ApplicationContext 即将完成 refresh，再通过生命周期组件真正启动 Connector。端口从这时才进入监听状态。所以本集要追踪的是两段相连但职责不同的源码。

## 02｜Web 上下文找工厂，工厂造 Tomcat，生命周期组件再启动端口

先看完整流程。应用被判断为 Servlet Web 应用后，会使用 ServletWebServerApplicationContext。refresh 进入 onRefresh 时，上下文寻找唯一的 ServletWebServerFactory。默认实现通常是 TomcatServletWebServerFactory。工厂创建 Tomcat、Connector、Servlet Context 和 WebServer 包装。上下文再登记启动停止生命周期组件。refresh 收尾时，LifecycleProcessor 启动它，端口开始监听，随后发布 WebServer 初始化事件。

## 03｜onRefresh 调用 createWebServer 创建内嵌服务器

EP08 看过，refresh 为子类保留 onRefresh。Servlet Web 上下文覆盖这个方法。它先调用父类实现，再进入 createWebServer。如果这一步失败，会包装成 Unable to start web server。通用 ApplicationContext 因此不必知道 Tomcat。Web 上下文则把服务器创建安排在 BeanFactory 后处理器完成之后、普通单例预实例化之前。

## 04｜getWebServerFactory 要求 BeanFactory 里只有一个工厂

createWebServer 先从当前 BeanFactory 按类型查找 ServletWebServerFactory。数量为零，说明应用被当成 Servlet Web 应用，却没有可用的服务器实现。数量大于一，框架也不会随便挑选，而是直接报告多个工厂。只有恰好一个时才取出 Bean。常见 Tomcat 依赖会通过自动配置提供 TomcatServletWebServerFactory。替换 Jetty 等实现，本质上就是换掉这层工厂。

## 05｜Tomcat 工厂创建 Connector、Context，再返回 TomcatWebServer

工厂的 getWebServer 先创建临时目录和 Tomcat。createTomcat 新建默认 Connector，设置协议，并把 server.port 等配置写入 Connector。接着 prepareContext 创建 Web 应用 Context，加入 ServletContextInitializer。最后工厂返回 TomcatWebServer。Spring 上层只依赖 WebServer 接口，Tomcat 的配置细节被收在工厂和包装对象里。

## 06｜TomcatWebServer 初始化容器时，会暂时移除 Connector

这里最容易误解。TomcatWebServer 的构造方法会调用 initialize，内部甚至执行 tomcat.start。但 Context 的启动监听器会先把 Service Connector 移除，并把 bindOnInit 设为 false。这样可以触发 Servlet Context 初始化和启动异常检查，却不会让 HTTP Connector 提前绑定端口。也就是说，Tomcat 的内部容器已经做过初始化，不代表对外端口已经开放。

## 07｜createWebServer 把启动停止职责注册为 SmartLifecycle 单例

工厂返回 WebServer 后，createWebServer 不直接在原地调用 start。它把 WebServer 保存到上下文，并向 BeanFactory 注册两个单例。一个负责优雅停机，另一个 WebServerStartStopLifecycle 负责启动和停止。它实现 SmartLifecycle，并声明专用 phase。这样 WebServer 能和其他生命周期 Bean 一起按阶段启动，也能在关闭时按相反顺序停止。

## 08｜LifecycleProcessor 在 refresh 收尾阶段调用 WebServer 的 start

普通非懒加载单例创建完成后，refresh 进入 finishRefresh。它初始化 LifecycleProcessor，并调用 onRefresh。处理器按 phase 启动可自动启动的 SmartLifecycle。WebServerStartStopLifecycle.start 随即调用 webServer.start。TomcatWebServer 会把先前移除的 Connector 加回 Service，完成延迟加载并检查 Connector 状态。到这里，配置端口才真正开始监听。

## 09｜端口启动成功后发布事件，绑定失败则沿 refresh 失败链回收服务器

生命周期组件在 start 成功后，才发布 ServletWebServerInitializedEvent。监听者可以从已经运行的 WebServer 读取实际端口，这对 server.port 等于零的随机端口尤其重要。如果 Connector 绑定失败，TomcatWebServer 会识别端口占用并抛出异常。异常继续让 refresh 失败，Servlet Web 上下文会尝试 stop 和 destroy，避免留下半启动资源。

## 10｜onRefresh 创建服务器，finishRefresh 启动并公布实际端口

现在把主线收回来。Servlet Web 上下文在 onRefresh 中取得唯一工厂。Tomcat 工厂建立 Connector 和 Context，并返回 WebServer。构造阶段先初始化 Servlet 容器，但移除 Connector，防止过早接流量。上下文把 WebServer 交给 SmartLifecycle。finishRefresh 再统一调用 start，恢复 Connector、监听端口并发布事件。下一集从这个已监听入口继续，追踪一次 HTTP 请求怎样穿过 Servlet 链并进入 Controller。
