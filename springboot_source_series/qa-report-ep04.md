# Spring Boot 源码系列 EP04 QA 报告

检查日期：2026-07-15

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：同一个配置写了四遍，到底听谁的
- 主题：`Environment` 与配置源准备
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，73 条字幕，时间线 418.936 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；对比度 101/101
- 严格复查发现旧版正文转场存在场景整体淡入与内部元素透明度淡入叠加；公共模板已取消内部元素的二次透明度重置

## 源码与事实核验

- 按 Spring Boot 4.1.0 `SpringApplication.prepareEnvironment` 核对创建环境、初始配置、两次 `ConfigurationPropertySources.attach`、`environmentPrepared`、默认属性后移、`spring.main` 绑定及环境转换顺序
- 按 Spring Boot 4.1.0 官方外部化配置文档核对常用配置源优先级；视频明确说明画面是普通启动场景的简化栈，完整顺序还包含 Servlet、JNDI、测试和 Devtools 等来源
- `EnvironmentPostProcessorApplicationListener`、`ConfigDataEnvironmentPostProcessor` 和 `processAndApply` 的职责已按 4.1.0 源码逐项核对

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：418.967 秒；文件大小：25,172,659 字节
- 黑帧段：0；长静音段：0
- 片名页和 9 个正文场景边界均按 0.1 秒密度重新抽取 16 帧并逐张检查
- 修复前证据位于 `qa/ep04/transitions/all/`；最终证据位于 `qa/ep04/transitions/strict-fixed/`
- 最终转场均为旧页稳定、单次交叠、新页稳定；未见新页面完整出现后再次变暗、页面回插或跨场景残留
- 8 步主链节点经过两轮返工，消除了英文单词被强制拆开的情况
- 片名页证据：`qa/ep04/title-frame.png`
- 片头转场证据：`qa/ep04/transitions/strict-fixed/opening.jpg`
- 全部正文转场证据：`qa/ep04/transitions/strict-fixed/transition-*.jpg`
- 全片逐场联系表：`qa/ep04/contact-sheet.jpg`

## 成片指纹

- SHA-256：`ad48868ceb867ee1c9b3a3eb2162e8fb6f1e9c16c7efcac86c051ed405ee9976`
