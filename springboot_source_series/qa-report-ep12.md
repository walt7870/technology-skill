# Spring Boot 源码系列 EP12 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：自动配置候选怎样进入解析链
- 主题：`AutoConfigurationImportSelector`、`ImportCandidates`、排除、快速预筛与延迟分组
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，71 条字幕，时间线 436.504 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 92/92
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `@EnableAutoConfiguration` 通过 `@Import(AutoConfigurationImportSelector.class)` 接入延迟导入链
- 核对 `getAutoConfigurationEntry()` 的候选加载、去重、排除、过滤和事件通知顺序
- 核对 `ImportCandidates` 从类路径全部同名 `.imports` 资源读取类名、注释与空行处理
- 明确候选清单只保存类名，尚未创建 BeanDefinition 或运行时 Bean
- 核对 `exclude`、`excludeName`、`spring.autoconfigure.exclude` 与替换映射
- 核对 `AutoConfigurationImportFilter` 通过布尔掩码快速预筛，不把它表述为全部条件注解的最终判定
- 核对 `AutoConfigurationGroup` 的合并排除、排序和 Group Entry 回流
- 条件注解的完整判断留到 EP13

## 教学结构

- 开场先区分候选类名、选中配置和最终 Bean 三种状态
- 第 2 场先给出入口、发现、整理、预筛、分组和回流的全局地图
- 候选资源、去重、排除、快速预筛与组内排序逐段解释输入和输出
- 结尾明确候选进入解析链不代表自动配置必然生效

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：436.544 秒；文件大小：29,562,686 字节
- 黑帧段：0；长静音段：0
- 首轮人工检查发现第一场依赖名称被错误呈现为方法式标签，已改为四阶段状态图
- 首轮人工检查发现第七场 `replacements` 在窄节点断词，已改为 `name map`
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、断词、字幕遮挡或无语义装饰线
- EP01–EP11 未发现需要返工的新证据，本轮未重新渲染其成片
- 片名页证据：`qa/ep12/title-frame.png`
- 片头转场证据：`qa/ep12/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep12/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep12/contact-sheet.jpg`

## 成片指纹

- SHA-256：`5ab43ea4e2b85964c812d95838643703df2c7fe33f4b18ec859677845cbc3c59`
