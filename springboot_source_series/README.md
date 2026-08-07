# Spring Boot 源码全流程解读系列

> 当前制作基线：Spring Boot 4.1.0、Spring Framework 7.0.8、Java 25。EP01–EP20 已完成本地成片和 QA，并于 2026-07-16 全部发布到 B站。

本系列定位为 Spring Boot 源码走读，不再重复基础概念，而是沿着一条真实启动链路展开：从 `SpringApplication.run()` 进入，经过环境准备、上下文创建、BeanDefinition 加载、`refresh()`、自动配置、Bean 生命周期、AOP/事务代理、WebServer 启动，最后到一次 HTTP 请求进入 Controller。

## 系列目标

- 看懂 Spring Boot 应用从 `main()` 到 `ApplicationReadyEvent` 的完整流程。
- 建立 Spring Boot、Spring Framework、Spring MVC、AOP、事务之间的源码关系。
- 认识核心类、核心方法、扩展点和设计取舍。
- 能把源码调用链和日常问题联系起来，例如配置为什么生效、自动配置为什么能覆盖、Bean 为什么被代理、事务为什么失效、请求为什么能进 Controller。

## 目录说明

| 目录 | 说明 |
| --- | --- |
| `planning/` | 总大纲、核心类地图、流程图、执行计划 |
| `series-data.mjs` | 当前有效的分集口播、画面语义与顺序 |
| `build-series.mjs` | TTS、语义时间线、字幕、页面和音频生成器 |
| `series/ep*/` | 可复现的 HyperFrames 工程、口播、音频和时间线 |
| `scripts/` | 早期文案草案；制作以 `series-data.mjs` 和 `series/ep*/script.md` 为准 |
| `outputs/` | 已渲染的本地高质量成片 |
| `qa/` | 联系表、转场抽帧和重点页面抽帧 |
| `publish_bilibili/` | B 站发布文件和元数据；明确确认前不上传 |

## 已完成

| 集数 | 标题 | 时长 | 成片 |
| --- | --- | ---: | --- |
| EP01 | 先建立 Spring Boot 启动全局地图 | 6:29 | `outputs/springboot-source-ep01.mp4` |
| EP02 | `SpringApplication.run` 主流程 | 5:29 | `outputs/springboot-source-ep02.mp4` |
| EP03 | 启动监听器与事件机制 | 6:28 | `outputs/springboot-source-ep03.mp4` |
| EP04 | `Environment` 与配置源准备 | 6:59 | `outputs/springboot-source-ep04.mp4` |
| EP05 | `application.yml` 加载源码 | 7:42 | `outputs/springboot-source-ep05.mp4` |
| EP06 | ApplicationContext 如何选择和创建 | 7:19 | `outputs/springboot-source-ep06.mp4` |
| EP07 | BeanDefinition 加载入口 | 7:11 | `outputs/springboot-source-ep07.mp4` |
| EP08 | `refresh` 十三个关键动作总览 | 7:59 | `outputs/springboot-source-ep08.mp4` |
| EP09 | BeanFactory 创建 Bean 前的准备 | 7:17 | `outputs/springboot-source-ep09.mp4` |
| EP10 | 配置类怎样变成 BeanDefinition | 7:11 | `outputs/springboot-source-ep10.mp4` |
| EP11 | ComponentScan、Import 与配置类递归 | 7:02 | `outputs/springboot-source-ep11.mp4` |
| EP12 | 自动配置候选怎样进入解析链 | 7:17 | `outputs/springboot-source-ep12.mp4` |
| EP13 | 条件注解如何决定配置是否生效 | 7:13 | `outputs/springboot-source-ep13.mp4` |
| EP14 | Bean 创建生命周期源码 | 6:20 | `outputs/springboot-source-ep14.mp4` |
| EP15 | 依赖注入与循环依赖边界 | 6:45 | `outputs/springboot-source-ep15.mp4` |
| EP16 | BeanPostProcessor 与代理入口 | 7:17 | `outputs/springboot-source-ep16.mp4` |
| EP17 | AOP 代理生成源码 | 6:26 | `outputs/springboot-source-ep17.mp4` |
| EP18 | 声明式事务源码链路 | 6:13 | `outputs/springboot-source-ep18.mp4` |
| EP19 | WebServer 启动源码 | 5:54 | `outputs/springboot-source-ep19.mp4` |
| EP20 | 一次请求怎样进入 Controller | 6:07 | `outputs/springboot-source-ep20.mp4` |

质量结论和校验证据见 `qa-report-ep01-ep02.md`、`qa-report-ep03.md`、`qa-report-ep04.md`、`qa-report-ep05.md`、`qa-report-ep06.md`、`qa-report-ep07.md`、`qa-report-ep08.md`、`qa-report-ep09.md`、`qa-report-ep10.md`、`qa-report-ep11.md`、`qa-report-ep12.md`、`qa-report-ep13.md`、`qa-report-ep14.md`、`qa-report-ep15.md`、`qa-report-ep16.md`、`qa-report-ep17.md`、`qa-report-ep18.md`、`qa-report-ep19.md` 和 `qa-report-ep20.md`。

B站逐集链接、BV号、发布设置和最终状态见 `bilibili-publish-report.md`。

## 制作原则

1. 每集都要能落到源码类和方法，不做空泛概念介绍。
2. 画面中必须呈现当前正在讲的源码链路，语音和高亮步骤同步。
3. 每集都保留一张“本集在全链路中的位置”图，避免观众迷路。
4. 对设计原因做解释：不是只说 Spring 做了什么，还要说为什么这样拆。
5. 不在视频中出现“面试”字样，内容按正常技术科普表达。
6. 口播、字幕、步骤高亮共用同一条语义时间线，不伪造逐字卡拉 OK。
7. 锁定源码版本和本地动画依赖，不让 CDN 波动改变渲染结果。
8. 片名页只在开头出现一次，随后单向进入正文，不使用回插式冷开场。
9. 不使用常驻左侧目录、无语义扫描线或穿越内容区的装饰线。
10. 转场出现闪烁时按 0.1 秒密度抽帧，不能只凭播放观感猜测。

完整经验与验收门禁见 `planning/production-lessons.md`。
