# Spring Boot 源码系列 EP11 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：ComponentScan、Import 与配置类递归
- 主题：`ConfigurationClassParser`、`ComponentScanAnnotationParser`、`ImportSelector` 与 `DeferredImportSelector`
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，67 条字幕，时间线 421.600 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 97/97
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `processConfigurationClass()` 的条件跳过、已有候选合并与父类递归边界
- 核对 `doProcessConfigurationClass()` 对成员配置类、属性源、组件扫描、导入、资源、Bean 方法、接口与父类的处理顺序
- 核对 `ComponentScanAnnotationParser` 的 scanner 设置、包范围解析、默认包和 `doScan()` 调用
- 明确扫描会立即登记 BeanDefinition，扫描结果中的配置候选会递归回到 Parser
- 核对 `processImports()` 对普通配置类、`ImportSelector`、`ImportBeanDefinitionRegistrar` 和 `DeferredImportSelector` 的分流
- 明确 Registrar 保存在配置模型中，由 Reader 稍后调用，不是 Parser 当场写入定义
- 核对延迟导入的排队、排序、分组、`selectImports()` 和结果回流
- 核对 `ConfigurationClass` 模型内容与 `ImportStack` 循环导入检查
- 不在本集展开 Boot 自动配置候选加载与条件过滤，分别留到 EP12 和 EP13

## 教学结构

- 从“一个主配置类为什么展开成整张定义图”进入，不直接抛出方法细节
- 第 2 场先给出候选边界、类内结构、展开关系和模型收集的全局地图
- 扫描、立即导入、Registrar 和延迟导入分开讲解，每段都说明输入、输出与是否立即写注册表
- 最后用配置模型、循环检查和 Reader 衔接收束，再进入 EP12

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：421.632 秒；文件大小：29,245,437 字节
- 黑帧段：0；长静音段：0
- 首轮人工联系表检查发现第 4 场 `@ComponentScan` 从单词中间断开，已改成短标签并重新渲染
- 首轮人工检查发现第 7 场长 Registrar 类名与右侧说明重叠，已改为简短角色标签
- 第 3、8、9 场的主标题曾出现不自然换行，已收紧标题并重新检查
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、连线穿字、字幕遮挡或无语义装饰线
- EP01–EP10 最终版既有质检未发现本次问题，本轮未重新渲染其成片
- 片名页证据：`qa/ep11/title-frame.png`
- 片头转场证据：`qa/ep11/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep11/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep11/contact-sheet.jpg`

## 成片指纹

- SHA-256：`334cf237e621ce7307d71d5ebb30cd72cb071a0a62a41f3de0bdaa422084073a`
