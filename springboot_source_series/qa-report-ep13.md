# Spring Boot 源码系列 EP13 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：条件注解如何决定配置是否生效
- 主题：`@Conditional`、`ConditionEvaluator`、两个判定阶段、`OnClassCondition`、`OnBeanCondition`与 `ConditionEvaluationReport`
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，76 条字幕，时间线 432.928 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 104/104
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `ConditionEvaluator.shouldSkip()` 对 `@Conditional` 的读取、实例化、排序和 `matches()` 调用主线
- 核对配置类解析阶段使用 `PARSE_CONFIGURATION`，Bean 方法注册阶段使用 `REGISTER_BEAN`
- 核对 `OnBeanCondition` 要求 `REGISTER_BEAN` 阶段
- 核对 `OnClassCondition` 根据条件中明确列出的类名检查类路径
- 核对 `SpringBootCondition.matches()` 生成 `ConditionOutcome`，并向 `ConditionEvaluationReport` 记录结果与原因
- 核对 `ConditionalOnMissingBean` 的默认类型推断、候选资格、搜索策略与已处理 BeanDefinition 边界
- 明确条件匹配的结果仍是“是否登记 BeanDefinition”，不在本集提前讲 Bean 实例创建

## 教学结构

- 开场用用户 Bean 让默认 Bean 退让的现象提出问题
- 第 2 场先给出元数据、判断阶段、条件实现、当前容器和登记决策的全局图
- 按统一条件协议、两阶段、类路径条件、Bean 条件和顺序边界逐步拆解
- 结尾回收到“是否登记 BeanDefinition”，并自然衔接 EP14 的 Bean 创建生命周期

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：432.960 秒；文件大小：30,097,786 字节
- 黑帧段：0；长静音段：0
- 首轮人工检查发现第三场长注解标签互相挤压，已改为短标签阶段图
- 首轮人工检查发现第六场流程节点拆断技术名称，已改为简短节点文案
- 首轮人工检查发现第九场标题孤字换行，已缩短标题
- 仅 EP13 因上述确认问题重新渲染，EP01–EP12 本轮未重新处理
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、重叠、孤字换行或字幕遮挡
- 片名页证据：`qa/ep13/title-frame.png`
- 片头转场证据：`qa/ep13/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep13/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep13/contact-sheet.jpg`

## 成片指纹

- SHA-256：`d2f8ec1527490e5ea8de025c806739f27a7ddd8a297dc114a469a535a6b7b1ef`
