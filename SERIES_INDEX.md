# 技术科普系列索引

更新时间：2026-08-09。状态来自仓库内最近的项目说明、QA 与发布记录；远程状态只采信有平台核验证据的报告。

| 系列 | 当前状态 | 权威入口 |
|---|---|---|
| 声学与智能语音 | EP01–EP14 本地成片与 QA 记录完成；未见发布证据，按 `local-only` | `acoustics-speech-course/README.md`、`course-plan.md`、`qa-report-ep05-ep14.md` |
| AI 编程系列 | 13 集本地成片均通过 QA；前 11 集记录为 B 站定时队列，第 12–13 集 `local-only`；前 14 篇博客已发布，第 15–16 篇本地 | `ai-coding-tutorial/qa-report.md`、`series-plan.md`、`publish/` |
| 前端全链路 | EP01–EP33 本地基础处理完成：原主线 30 集加 React、Vue、Angular 三集框架专项长视频；脚本、深度博客、真实配音、真实时间轴、HyperFrames 工程、draft 成片、字幕/语音一致性检查、自动 QA 和抽帧复核记录均已生成；JD 博客系列导读、33 篇正文和 33 张 SVG 技术流程图已发布并完成 HTTPS 核验；B 站本地发布包、封面、排期表和上传脚本已准备；视频全 33 集仍为 `rendered`、`QA passed`、`local-only`，平台上传、定时和合集绑定待元数据确认后执行 | `frontend-foundations-ecosystem-series/README.md`、`production-status.md`、`series-plan.md`、`coverage-matrix.md`、`research/source-matrix.md`、`series/ep01/`、`series/ep33/`、`articles/`、`frontend-foundations-ecosystem-series/qa/`、`frontend-foundations-ecosystem-series/publishing/bilibili/`、`frontend-foundations-ecosystem-series/publishing/blog-jd/` |
| Git 从原理到协作 | EP01–EP18 QA 通过并已发布；18 个 BV 链接有记录 | `git-science/series-qa-report.md`、`bilibili-publish-report.md` |
| JPA 单集科普 | 单集成片与 QA 完成，`local-only` | `jpa-science/README.md`、`qa-report.md` |
| Kubernetes 进阶 | EP01–EP24 成片 QA 通过并已发布，分集均记录“开放浏览” | `kubernetes-advanced-series/README.md`、`delivery-report.md`、`bilibili-publish-report.md` |
| MyBatis 全链路 | 28 集规划与覆盖矩阵完成；正式 EP01 成片和 QA 完成，其余待生产 | `mybatis-complete-series/README.md`、`series-plan.md`、`coverage-matrix.md` |
| MyBatis 单集试片 | 已被完整系列取代；试片本地 QA 完成，未发布 | `mybatis-science/SUPERSEDED.md`、`qa-report.md` |
| 计算机网络全链路 | EP01–EP32 本地成片与系列 QA 通过；未见发布证据，按 `local-only` | `network-protocol-science/README.md`、`series-plan.md`、`series-qa-report.md` |
| Python 基础客户教程 | EP01–EP24 本地 draft 与自动 QA 完成；未完整人工审片、未发布 | `python-basics-customer-course/production-status.md`、`series-qa-report.md`、`delivery-report.md` |
| Python 基础视频试点 | EP01 的 sample/full 工程与 QA 在本地，用作发音和制作管线试验 | `python-basics-v2-pilot/ep01/production-note.md`、`ep01/full/qa-report.md` |
| Python 并发实战 | EP00–EP18 本地制作完成；配套博客已在线；B 站仅有本地发布包，上传/排期/合集未验证 | `python-concurrency-practice-series/PROJECT_MEMORY.md`、`production-status.md` |
| RAG 深度科普 | EP01 本地成片、自动与人工 QA 完成；未见发布证据，按 `local-only` | `rag-deep-series/ep01/README.md`、`qa-report.md` |
| Spring Boot 源码全流程 | EP01–EP20 本地 QA 完成并已发布；20 个 BV 和 Season ID 8719302 已记录核验 | `springboot_source_series/README.md`、`bilibili-publish-report.md` |

## 参考与辅助目录

- `technology-series-memory/`：从历史备份恢复的 Kafka、RocketMQ、Spring Boot 文本工程、生成器和发布计划，只作为参考，不据此推断当前线上状态。
- `spring-blog-examples/`：Spring 博客示例工程，不是独立视频系列。
- `bilibili-collections/`：B 站合集清理脚本和操作审计；执行任何外部修改前必须重新确认授权与登录态。
- `创作经验总结-技术科普视频.md`：跨系列创作经验原文。

## 状态判定顺序

进入某个系列时，优先读最近的本地指令，然后依次使用生产状态、系列规划/覆盖矩阵、QA 报告、交付报告和平台发布报告。计划、README、文件名或本地存在成片均不能覆盖更强的 QA/平台证据。
