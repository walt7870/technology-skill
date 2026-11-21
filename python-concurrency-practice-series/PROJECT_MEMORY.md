# Python 并发实战系列项目记忆

更新时间：2026-08-09 08:26 CST

## 项目定位

- 系列名称：Python 并发实战：从基础模型到语音工程
- 目标读者/观众：有一定 Python 基础，希望深入学习并发实战、诊断链路和语音类工程场景的人。
- 内容形态：视频 + 博客 + 示例代码 + B 站发布包 + 博客站点发布。
- 视频负责建立直观判断；博客必须包含视频入口，并且比视频更深入，补代码、工具、排查链路、状态字段和检查清单。

## 已形成的内容标准

- 开头不能突兀。每集先讲清楚：这集讲什么、为什么会有这个东西、它解决什么工程问题，再进入示例和概念。
- 过渡要像工程排查自然推进，不要像读稿或念目录。
- 不要出现“画面上展示的是...”这类制作说明。画面应自然承接语音内容。
- 音频内容和视频内容必须严格对应。说到什么，画面应尽量出现对应概念、流程、表格、代码、指标或工具。
- 理论方向可以保留，但不能空。每集都要讲问题、诊断方式、解决工具、落地取舍。
- 说问题时要说怎么解决，用什么工具解决。
- 结尾要总结本集真正讲过的内容和可带走的工程判断。
- 一个英文单词不要拆到两行里。
- 左侧菜单如果歪、挤、重复，就改为全屏内容展示，并在每个章节用大标题过渡。
- 不需要无意义装饰标签，例如只写“整体定位 · EPXX”的黑色小块，除非它承载实际信息。

## 系列结构

- EP00：Python 并发工程全景图
- EP01：先判断瓶颈：I/O、CPU、API、GPU、内存
- EP02：并发、并行、异步、流水线
- EP03：Python 并发工具地图
- EP04：线程与线程池实战
- EP05：线程安全与共享状态
- EP06：asyncio 事件循环模型
- EP07：异步任务编排
- EP08：同步库与异步系统边界
- EP09：进程池与 CPU 密集任务
- EP10：生产者-消费者与任务队列
- EP11：限流、背压、重试
- EP12：批量文件处理与断点恢复
- EP13：批量语音转码与预处理
- EP14：ASR/TTS API 并发实战
- EP15：本地模型/GPU 推理并发
- EP16：实时语音流水线
- EP17：性能观测与压测
- EP18：GIL、free-threading 与未来选型

## 关键路径

- 项目目录：`/Users/niu/project/AI/技术科普/python-concurrency-practice-series`
- 视频输出：`output/epXX.mp4`
- 视频脚本：`epXX/script.md`
- 视频数据：`epXX/video-data.mjs`
- 博客文章：`articles/*.md`
- 示例代码：`examples/epXX/*.py`
- 博客生成脚本：`tools/prepare-blog-docs.mjs`
- B 站发布包：`publishing/bilibili/`
- jd 发布记录：`publishing/blog-jd/publish-prep-2026-08-01.md`
- 博客仓库：`/Users/niu/project/blog/docs`
- 博客源码输出：`/Users/niu/project/blog/docs/docs/devlanguage/python/`

## 博客状态

- 已生成 Python 专区首页和并发系列首页。
- 已生成 EP00 到 EP18 共 19 篇系列文章。
- 已接入 VitePress 侧边栏。
- 本地 `npm run docs:build` 已通过。
- 线上入口已发布：`https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/`
- 2026-08-09 已按真实 B 站定时稿回填 19 个单集链接和合集链接，并重新部署到 jd；线上系列页 HTTPS 200，EP00 页面数据资源可读取 BV `BV1ueu56UEFd` 与合集 ID `8787437`。
- 2026-08-02 09:42 CST 已通过 `./dep.sh` 发布到 jd，系列入口、Python 首页、EP14 页面均返回 200。
- 远端 `/opt/blog/dist/docs/devlanguage/python/concurrency-series/` 存在 20 个 HTML：系列首页 + EP00 到 EP18。

## jd 发布状态

博客仓库固定发布脚本：

```bash
cd /Users/niu/project/blog/docs
./dep.sh
```

已知阻塞：

- `ssh jd ...` 是错误/旧别名路径，返回 `Permission denied (publickey,password)`。
- `ssh vspjd ...` 是错误/旧别名路径，返回 `Could not resolve hostname vspjd`。
- 正确发布入口是博客仓库的 `dep.sh`。
- 2026-08-02 早些时候博客服务器曾在 SSH 握手时关闭连接，根因是服务端 sshd `MaxStartups 10:30:100` 被大量 preauth 请求占满，日志出现 `beginning MaxStartups throttling` 和 `drop connection #10`。

以后如果再次出现连接偶发失败，先查 `ssh -vvv` 是否有 `Exceeded MaxStartups`，再看服务端 `journalctl -u ssh -u sshd --since '2 hours ago'`。
只有当 jd 发布完成并且线上 HTTPS URL 返回 200，才能标记为已发布。

## B 站状态

- 已生成并执行本地投放包：`publishing/bilibili/`。
- `scheduled`：EP00-EP18 共 19 集已在 B 站通过审核并进入定时发布；实际 dtime 与排期一致。逐集 BV、状态和时间见 `publishing/bilibili/bilibili-platform-verification-2026-08-09.md`。
- 合集已创建：Python 并发实战：从基础模型到语音工程，Season ID `8787437`，后台成员数 `19`。
- 写入顺序为 EP00 到 EP18；创作中心预览确认前四项依次为 EP00、EP01、EP02、EP03。因为全部是尚未公开的定时稿，公开合集接口暂不能返回全量成员；首集公开后再回查观众侧完整排序，届时才能标记为 `collection verified`。
- 博客生成器已消费核验报告，19 篇文章均回填各自 B 站定时稿链接和合集链接。

## 下次继续时的优先级

1. 若用户说线上 404：先查 jd 是否已部署，不要重写博客内容。
2. 若用户说视频浅：补诊断工具、排查链路、解决方案和具体代码/命令。
3. 若用户说音画不匹配：从 `script.md`、`video-data.mjs`、`timeline.json` 和抽帧图一起查。
4. 若用户说继续发布：先运行 `BILI_COOKIE=/path/to/cookies.json node tools/verify-bilibili-publication.mjs` 回查实际状态；首集公开后补做公开合集顺序核验。
5. 若用户说继续创作：沿用全屏章节内容、大标题过渡、严格音画对应、自然开头和结尾总结的标准。
