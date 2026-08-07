# Spring Boot 源码系列 EP06 QA 报告

检查日期：2026-07-15

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：同一段 main，为何启动出三种容器
- 主题：`ApplicationContext` 的选择、创建与准备边界
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，77 条字幕，时间线 438.976 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；对比度 92/92

## 源码与事实核验

- 按 Spring Boot 4.1.0 `SpringApplication` 核对构造阶段类型推导、Environment 准备、`spring.main` 绑定、`createApplicationContext()`、`prepareContext()` 与 `refreshContext()` 的顺序
- 按 `WebApplicationType.deduce()`、`WebMvcWebApplicationTypeDeducer` 和 `WebFluxWebApplicationTypeDeducer` 核对类路径指示类、判定顺序以及 MVC 优先规则
- 按 `DefaultApplicationContextFactory` 核对通过 `SpringFactoriesLoader` 遍历候选工厂、第一个非空结果胜出和 NONE 场景默认回退
- 按 WebServer 模块的 `spring.factories` 核对 Reactive 与 Servlet 上下文工厂的注册关系
- 按 `ServletWebServerApplicationContextFactory` 与 `ReactiveWebServerApplicationContextFactory` 核对三种 WebApplicationType 对应的 Context、Environment 与 AOT 分支

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：439.000 秒；文件大小：26,493,704 字节
- 黑帧段：0；长静音段：0
- 片名页保持单行主标题，无末字悬挂或异常换行
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 所有边界均为旧页稳定、一次交叠、新页稳定；未见双闪、二次变暗、片名回插或跨场景残留
- 10 个场景中点已逐张检查；三种 Context 完整类名均约束在卡片内部，未见溢出、连线穿字或字幕遮挡
- 片名页证据：`qa/ep06/title-frame.png`
- 片头转场证据：`qa/ep06/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep06/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep06/contact-sheet.jpg`

## 成片指纹

- SHA-256：`b17940e63c50e05cabefc35d75428cd1285fff28568c3867e6c80eb544266372`
