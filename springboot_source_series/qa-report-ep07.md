# Spring Boot 源码系列 EP07 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：Bean 还没创建，容器先登记了什么
- 主题：`SpringApplication.load()` 与 `BeanDefinition` 初始注册
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，73 条字幕，时间线 431.344 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 35 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；对比度 89/89
- 22 点全片抽样检查通过：0 错误、0 警告

## 源码与事实核验

- 按 Spring Boot 4.1.0 `SpringApplication.prepareContext()` 核对 `getAllSources()`、`load()`、`contextLoaded()` 与 `refreshContext()` 的先后关系
- 按 `SpringApplication.load()` 核对从 Context 或内部 BeanFactory 取得 `BeanDefinitionRegistry` 的分支
- 按 `BeanDefinitionLoader` 核对 Class、Package、Resource 与 String 来源的分派顺序
- 按 Spring Framework 7.0.8 `AnnotatedBeanDefinitionReader` 核对主类定义创建、条件判断、作用域、名称和通用注解处理
- 按 `AnnotationConfigUtils.registerAnnotationConfigProcessors()` 核对配置类、自动注入和事件处理等基础设施定义的提前登记
- 按 `BeanDefinitionReaderUtils` 与 `DefaultListableBeanFactory.registerBeanDefinition()` 核对定义校验、覆盖策略与映射更新边界
- 明确 `load()` 只登记定义；组件扫描、`@Bean` 解析和业务单例创建尚未发生

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：431.381 秒；文件大小：26,425,838 字节
- 黑帧段：0；长静音段：0
- 片名页保持单行主标题，无末字悬挂或异常换行
- 三处流程图已使用短职责名，完整类名保留在标题、代码和旁白中；未见英文单词中部断裂
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 初版片头曾发现动画开始前的子元素短暂回显；已在零秒显式设置透明度并重渲染
- 最终片头为单向渐显；全部正文边界均为旧页稳定、一次交叠、新页稳定，未见双闪、二次变暗、片名回插或跨场景残留
- 10 个场景中点已逐张检查；未见溢出、连线穿字、字幕遮挡或无语义装饰线
- 片名页证据：`qa/ep07/title-frame.png`
- 片头转场证据：`qa/ep07/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep07/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep07/contact-sheet.jpg`

## 成片指纹

- SHA-256：`e40e85f9dc6d1d6ef330df030d0ab172dfb11c9decc60f017642119effeb674d`
