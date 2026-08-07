# Spring Boot 源码系列 EP15 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：依赖注入与循环依赖边界
- 主题：注入点发现、`DependencyDescriptor`、候选裁决、递归 `getBean()` 与早期单例引用
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，72 条字幕，时间线 404.728 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 102/102
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `AutowiredAnnotationBeanPostProcessor.determineCandidateConstructors()` 参与构造器注入选择
- 核对 `postProcessMergedBeanDefinition()` 查找并缓存注入元数据，`postProcessProperties()` 调用 `InjectionMetadata.inject()`
- 核对字段和方法参数怎样形成 `DependencyDescriptor`
- 核对 `resolveDependency()` 对 Optional、ObjectFactory、ObjectProvider、Provider 与懒解析的分支
- 核对 `doResolveDependency()` 的候选搜集、多元素解析和单候选裁决
- 核对 `determineAutowireCandidate()` 依次考虑 Primary、依赖名称、建议名称、Priority 和唯一默认候选
- 核对完整单例、早期引用和引用工厂的职责，以及 `getEarlyBeanReference()` 的参与位置
- 明确构造器循环、prototype 循环、早期与最终代理不一致等能力边界
- 明确 Spring Framework 的循环引用底层开关默认开启，而 Spring Boot 应用级配置默认关闭

## 教学结构

- 开场从“字段为什么会有值”进入，先说明注入不是按类型随机取对象
- 第 2 场先给出发现注入点、描述需求、搜索候选、裁决、获取和写入的完整地图
- 先解释三种注入时机，再进入元数据、特殊类型和多候选裁决
- 最后才引入循环依赖，把它解释为递归 `getBean()` 产生的特殊时序
- 将 BeanPostProcessor 的注册、排序和初始化前后增强留到 EP16

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：404.757 秒；文件大小：27,916,873 字节
- 黑帧段：0；长静音段：0
- 首轮人工检查发现第 3 场状态标签被误画成方法括号，已改为短标签阶段图
- 首轮人工检查发现第 4 场长标签重叠和底部裁切，已改为短标签阶段图
- 首轮人工检查发现第 5 场标题孤行且状态标签被误画成方法括号，已缩短标题并改为阶段图
- 仅 EP15 因上述确认问题重新渲染，EP01–EP14 本轮未重新处理
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、错误括号、断词或字幕遮挡
- 片名页证据：`qa/ep15/title-frame.png`
- 片头转场证据：`qa/ep15/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep15/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep15/contact-sheet.jpg`

## 成片指纹

- SHA-256：`3254cdd0609a95a8a595e61780248802a37e60be99628c008cda3206d712f0ef`
