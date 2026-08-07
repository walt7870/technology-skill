# Spring Boot 源码系列 EP09 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：BeanFactory 创建 Bean 前的准备
- 主题：`AbstractApplicationContext.prepareBeanFactory()`
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，74 条字幕，时间线 437.104 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；对比度 88/88
- 22 点全片抽样检查通过：0 错误、0 警告

## 源码与事实核验

- 按 Spring Framework 7.0.8 `AbstractApplicationContext.prepareBeanFactory()` 的执行顺序核对本集内容
- 核对 Bean ClassLoader、`StandardBeanExpressionResolver` 和 `ResourceEditorRegistrar` 的注册职责
- 区分 `#{}` 表达式解析与 `${}` 占位符的嵌入值解析，避免把两个机制混为一谈
- 明确资源编辑器负责资源类型转换，不将其泛化为接管整个 `ConversionService`
- 核对 `ApplicationContextAwareProcessor` 直接加入 BeanPostProcessor 链，并解释 Aware 回调的实际执行位置
- 明确 `ignoreDependencyInterface` 跳过的是普通属性依赖检查或自动装配，不会禁用已经由处理器保证的 Aware 回调
- 核对四类可解析依赖：`BeanFactory` 指向当前工厂，`ResourceLoader`、`ApplicationEventPublisher`、`ApplicationContext` 指向当前上下文；它们不是普通 BeanDefinition
- 核对 `ApplicationListenerDetector` 在 Bean 生命周期中的监听器识别职责
- 核对可选的 `LoadTimeWeaver` 分支，以及 environment、systemProperties、systemEnvironment、applicationStartup 四个默认单例的兜底注册逻辑
- 明确本阶段只完成 BeanFactory 的通用化准备，BeanDefinition 扩展和普通单例创建仍在后续阶段

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：437.141 秒；文件大小：28,469,331 字节
- 黑帧段：0；长静音段：0
- 片名页原稿曾出现末字单独换行，已缩短标题并重新渲染，最终主标题保持单行
- 第 7 场原纵向层级布局出现底部裁切，已改为四列阶段布局并重新渲染，最终页面完整可见
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；全部正文边界均为旧页稳定、一次交叠、新页稳定，未见双闪、二次变暗、片名回插或跨场景残留
- 10 个场景中点已逐张检查；未见溢出、连线穿字、字幕遮挡或无语义装饰线
- EP01–EP08 此前质检未发现本次问题，本轮未重新渲染或修改其成片
- 片名页证据：`qa/ep09/title-frame.png`
- 片头转场证据：`qa/ep09/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep09/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep09/contact-sheet.jpg`

## 成片指纹

- SHA-256：`66b8980add8c48020bf39a847ea04537e3814cbe5820960c2ca631b4c1fd711b`
