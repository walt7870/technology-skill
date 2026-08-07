# Spring Boot 源码系列 EP05 QA 报告

检查日期：2026-07-15

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：Spring Boot 怎样找到配置文件
- 主题：`application.yml` 与 Config Data 加载全流程
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，71 条字幕，时间线 461.584 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 36 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；对比度 89/89

## 源码与事实核验

- 按 Spring Boot 4.1.0 `ConfigDataEnvironment.processAndApply()` 核对初始导入、激活上下文、无 Profile 处理、Profile 推导、带 Profile 处理和应用到 Environment 的顺序
- 按 `ConfigDataEnvironment.DEFAULT_SEARCH_LOCATIONS` 核对包内、当前目录、`config` 目录和一级子目录的默认搜索范围
- 按 `StandardConfigDataLocationResolver` 核对默认配置名、普通资源与 Profile 资源的解析职责
- 按 `StandardConfigDataLoader` 核对资源加载、`PropertySourceLoader` 调用及 Profile 专用资源标记
- 按官方外部化配置文档核对 `spring.config.name`、`spring.config.location`、`spring.config.additional-location`、`optional:` 和 Profile 覆盖规则

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：461.611 秒；文件大小：27,027,965 字节
- 黑帧段：0；长静音段：0
- 初版片名页出现标题末字单独换行，已将主标题收紧为单行并完成最终重渲染
- 最终片名页和 9 个正文场景边界均按 0.1 秒密度抽取 16 帧检查
- 所有边界均为旧页稳定、一次交叠、新页稳定；未见新页完整出现后再次变暗、双闪、页面回插或跨场景残留
- 10 个场景中点已逐张检查，未见文字溢出、孤立标点、装饰竖线、左侧目录或连线穿字
- 片名页证据：`qa/ep05/title-frame.png`
- 片头转场证据：`qa/ep05/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep05/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep05/contact-sheet.jpg`

## 成片指纹

- SHA-256：`e9c4798c4d5783d59db284b82b9c1199fcfddbd2a345b1e6504fbdc894f1db5f`
