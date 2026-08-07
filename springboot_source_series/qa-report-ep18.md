# Spring Boot 源码系列 EP18 QA 报告

检查日期：2026-07-16

发布状态：仅本地成片，未上传、未发布。

## 内容与时间线

- 标题：声明式事务源码链路
- 主题：事务 Advisor、TransactionInterceptor、事务传播、提交回滚与常见失效边界
- 版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25
- 10 个语义场景，66 条字幕，时间线 372.520 秒
- 时间线严格检查通过：0 警告、0 错误，单行最长 34 字符
- HyperFrames 语法、运行时、布局和对比度检查通过；最终对比度 107/107
- 22 点全片稳定画面检查通过：0 错误、0 警告

## 源码与事实核验

- 核对 `ProxyTransactionManagementConfiguration` 注册事务 Advisor 与 `TransactionInterceptor`
- 核对 `TransactionInterceptor.invoke()` 进入 `invokeWithinTransaction()` 的调用链
- 核对标准事务路径：读取事务属性、选择事务管理器、获取事务、执行目标方法、异常完成、清理与提交
- 核对 `AbstractPlatformTransactionManager.getTransaction()` 根据当前事务状态处理传播行为
- 明确 `REQUIRED`、`REQUIRES_NEW`、`NESTED`、`MANDATORY` 与 `NOT_SUPPORTED` 的主要差异
- 明确默认回滚规则为 `RuntimeException` 和 `Error`，受检异常默认提交，除非显式覆盖规则
- 明确 self-invocation、异常被吞、回滚规则不匹配、事务管理器选择错误与 rollback-only 等常见边界

## 教学结构

- 开场先回答 `@Transactional` 为什么不是进入方法后才临时开启事务
- 第 2 场先给出元数据、Advisor、代理、事务管理器和业务方法的全局地图
- 先解释代理调用进入拦截器，再展开 `invokeWithinTransaction()` 主流程
- 将传播行为、资源操作和提交回滚拆成独立场景，降低新手理解负担
- 最后回到代理边界与失效场景，并衔接 EP19 WebServer 启动

## 成片与视觉

- 成片：H.264 1920×1080 30fps + AAC 48kHz 双声道
- 实际时长：372.544 秒；文件大小：27,265,052 字节
- 黑帧段：0；长静音段：0
- 首轮人工中点检查发现第 6 场标题末尾出现单字孤行
- 已缩短该标题，并仅重新渲染 EP18；EP01–EP17 未重新处理
- 片头和 9 个正文边界均按 0.1 秒密度抽取 16 帧并逐张检查
- 最终片头为单向渐显；所有正文边界均为旧页稳定、一次交叠、新页稳定
- 未见双闪、二次变暗、片名回插、页面回切或跨场景残留
- 10 个最终场景中点均已逐张检查，未见溢出、孤行、遮挡或字幕错位
- 片名页证据：`qa/ep18/title-frame.png`
- 片头转场证据：`qa/ep18/transitions/strict/opening.jpg`
- 全部正文转场证据：`qa/ep18/transitions/strict/transition-*.jpg`
- 全片逐场联系表：`qa/ep18/contact-sheet.jpg`

## 成片指纹

- SHA-256：`3b9c40f96fcf0a4afcbbf6ff69fc53158787e9fc19695827370f7f01fccddf24`
