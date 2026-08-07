# Spring Boot 源码系列 EP20 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：一次请求怎样进入 Controller
- 主题：Connector、FilterChain、DispatcherServlet、处理器映射、参数解析与响应写回
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，65 条字幕，时间线 367.144 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 112/112
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 Tomcat Connector 将请求交给 Servlet Web 应用和 FilterChain 的职责边界
- 核对 `DispatcherServlet.doService()` 进入 `doDispatch()` 的同步分发主线
- 核对 `getHandler()` 返回包含 Handler 和拦截器的 `HandlerExecutionChain`
- 核对 `preHandle` 正序执行、失败短路，以及完成回调反序执行
- 核对 `getHandlerAdapter()` 为 HandlerMethod 选择 `RequestMappingHandlerAdapter`
- 核对 `invokeHandlerMethod()` 装配请求、绑定、模型、参数解析器和返回值处理器
- 核对 `getMethodArgumentValues()` 逐参数选择解析器并由 `doInvoke()` 调用 Controller
- 核对 `invokeAndHandle()` 选择返回值处理器，以及响应体消息转换路径
- 核对 `processDispatchResult()` 的异常解析、视图渲染和完成回调
- 明确异步处理启动时当前调度提前返回，由后续调度继续完成

## 教学结构

- 开场先区分网络入口、Servlet 入口和 MVC 调度入口
- 第 2 场先给出 Connector 到响应写回的完整地图
- 先从 Tomcat 和 FilterChain 进入 DispatcherServlet，再讲 MVC 内部映射与适配
- 将参数解析、Controller 反射调用和返回值处理拆成独立场景
- 最后一场回收 EP01–EP20，把启动链和请求链连成一次完整运行

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：367.168 秒；文件大小：27,360,331 字节
- 黑帧段：0；长静音段：0
- 首轮人工中点检查发现第 5 场层级图底部裁切、第 7 场标题断词，以及第 2 场英文节点断词
- 已调整为适合当前信息密度的阶段图、缩短标题和节点，并仅重新渲染 EP20；EP01–EP19 未重新处理
- 片头和 9 个正文边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、孤行、遮挡或字幕错位
- 片名页证据：`qa/ep20/title-frame.png`
- 片头转场证据：`qa/ep20/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep20/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep20/contact-sheet.jpg`

## 成片指纹

- SHA-256：`4699f97d75e4bf45e0e31cd8b83ea7a385ac15962f84f9e89544d17cee704a4c`
