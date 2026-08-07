# Spring Boot 源码系列 EP16 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：BeanPostProcessor 与代理入口
- 主题：处理器发现、分批排序、初始化前后回调、专用子接口与代理入口
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，84 条字幕，时间线 436.840 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时和对比度检查通过；最终对比度 106/106
- 22 点全片检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `refresh()` 在工厂处理器之后、剩余非懒加载单例创建之前注册 BeanPostProcessor
- 核对 `PostProcessorRegistrationDelegate` 对 PriorityOrdered、Ordered、普通处理器和内部处理器的分批注册
- 核对编程式添加处理器只遵循注册顺序，不重新应用排序接口语义
- 核对 `initializeBean()` 中 Aware、初始化前处理、init 方法和初始化后处理的固定顺序
- 核对处理器链把上一站返回值传给下一站，返回 null 时停止当前阶段后续处理
- 核对 `InitDestroyAnnotationBeanPostProcessor` 在初始化前回调中执行检测到的生命周期初始化方法
- 核对初始化后回调可以返回包装引用，代理生成细节留到 EP17
- 核对 MergedDefinition、InstantiationAware、SmartInstantiationAware 和 DestructionAware 等专用扩展点
- 核对处理器依赖过早创建普通 Bean 时，`BeanPostProcessorChecker` 会报告未经过完整处理链

## 教学结构

- 开场先回答“业务类没改，为什么会多出容器能力”
- 第 2 场给出注册、创建、填充、before、init、after 和暴露的完整地图
- 先解释处理器何时注册和怎样排序，再进入单个 Bean 的初始化链
- 用生命周期回调说明增强不等于代理，再把代理作为 after 回调的一种结果
- 最后补充专用子接口和启动时序陷阱，避免新手只记住两个方法名

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：436.867 秒；文件大小：30,312,656 字节
- 黑帧段：0；长静音段：0
- 自动门禁发现第 4 场标题过长和 3 条字幕超长，均在首次渲染前修正
- 片头和 9 个正文边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、遮挡、异常竖线或字幕错位
- EP01–EP15 本轮未重新处理；EP16 未发现需要再次渲染的问题
- 片名页证据：`qa/ep16/title-frame.png`
- 片头转场证据：`qa/ep16/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep16/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep16/contact-sheet.jpg`

## 成片指纹

- SHA-256：`8a93c042d0e28d9266f77852a7d1851f20ba555eafc8b054d96da97a055e27e1`
