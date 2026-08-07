# Spring Boot 源码系列 EP17 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：AOP 代理生成源码
- 主题：自动代理入口、Advisor 匹配、ProxyFactory、JDK/CGLIB 与运行时拦截器链
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，65 条字幕，时间线 385.816 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 103/103
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `AbstractAutoProxyCreator.postProcessAfterInitialization()` 与 `wrapIfNecessary()` 的代理入口
- 核对基础设施类、跳过对象、无适用 Advisor 和需要代理四类结果
- 核对 `AbstractAdvisorAutoProxyCreator.findEligibleAdvisors()` 的候选、适用性和排序流程
- 核对 `AopUtils.canApply()` 对 ClassFilter、MethodMatcher、用户类及接口方法的检查
- 核对 `ProxyFactory` 装入目标来源、暴露接口与 Advisor，再交给 AopProxyFactory
- 核对 `DefaultAopProxyFactory` 对目标类模式、用户接口、接口目标、已有 JDK 代理和 lambda 的分支
- 核对 `ReflectiveMethodInvocation.proceed()` 逐个执行拦截器，链尾才进入目标方法
- 明确代理创建发生在 Bean 生命周期，增强执行发生在以后每次代理方法调用
- 明确内部 self-invocation 不重新经过外层代理，以及 final 类和 final 方法的类代理边界

## 教学结构

- 开场先区分 target、proxy 和容器最终引用
- 第 2 场先给出匹配、建代理、选策略和运行时调用的完整地图
- 先从 EP16 的初始化后回调进入，再解释 Advisor 三个组成概念
- 将“创建代理”和“执行增强”拆成两条时间线，避免初学者混淆
- 最后用 self-invocation 收束代理边界，并衔接 EP18 事务

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：385.856 秒；文件大小：27,150,832 字节
- 黑帧段：0；长静音段：0
- 首轮人工中点检查发现第 5 场超长类名造成不自然断行，第 9 场标题末尾孤行
- 已缩短两处标题，并仅重新渲染 EP17；EP01–EP16 未重新处理
- 片头和 9 个正文边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、孤行、遮挡或字幕错位
- 片名页证据：`qa/ep17/title-frame.png`
- 片头转场证据：`qa/ep17/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep17/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep17/contact-sheet.jpg`

## 成片指纹

- SHA-256：`afd835aac2a33d3742f894765271c13898a2986521a1f24f15eb5911832a04d6`
