# Spring Boot 源码系列 EP14 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：Bean 创建生命周期源码
- 主题：`getBean()`、`doGetBean()`、`createBean()`、`doCreateBean()`、实例化、属性填充与初始化
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，71 条字幕，时间线 379.600 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 106/106
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `preInstantiateSingletons()` 的非抽象单例预实例化入口
- 核对 `doGetBean()` 的名称规范化、单例缓存查询、合并定义、`dependsOn` 与作用域分支
- 核对 `createBean()` 的实例化前处理器短路与 `doCreateBean()` 标准创建边界
- 核对 `createBeanInstance()` 对 Supplier、工厂方法、候选构造器和默认构造的选择顺序
- 核对 `doCreateBean()` 的实例化、合并定义后处理、早期引用入口、属性填充、初始化和销毁登记顺序
- 核对 `populateBean()` 中的实例化后回调、自动装配、`postProcessProperties()` 与属性值应用
- 核对 `initializeBean()` 的 Aware、初始化前回调、`afterPropertiesSet()`、自定义 init 与初始化后回调顺序
- 明确原始实例不一定等于最终暴露 Bean，销毁回调在创建时登记、容器关闭时执行

## 教学结构

- 开场先区分 BeanDefinition、原始实例和可用 Bean
- 第 2 场先给出查缓存、读定义、造实例、填属性、初始化、暴露与缓存的全局图
- 先说启动时如何触发创建，再逐层进入 `getBean()` 和 `doCreateBean()`
- 将依赖解析、循环引用和代理细节明确留到 EP15–EP17，避免本集失焦

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：379.627 秒；文件大小：26,372,403 字节
- 黑帧段：0；长静音段：0
- 首轮人工检查发现首场状态名被误画成方法括号，已改为四阶段状态图
- 首轮人工检查发现第 2、8、9 场长英文节点被硬拆词，已改为短标签阶段图
- 首轮人工检查发现第 6 场四选一组件仅显示首字母，已改为四阶段实例化策略图
- 仅 EP14 因上述确认问题重新渲染，EP01–EP13 本轮未重新处理
- 片头和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、错误括号、断词或字幕遮挡
- 片名页证据：`qa/ep14/title-frame.png`
- 片头转场证据：`qa/ep14/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep14/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep14/contact-sheet.jpg`

## 成片指纹

- SHA-256：`c67c8989f0f88fa6b2ebb6b30493e277fdd9fd66567f42a29caccc51cb539125`
