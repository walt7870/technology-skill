# Kubernetes 进阶系列

《Kubernetes 进阶：机制、扩展与云原生生态》共 24 集，每集目标时长 8–12 分钟。系列面向已经掌握 Pod、Deployment、Service 等基础资源的后端开发、运维、SRE 与平台工程人员。

## 目录

- `series-plan.md`：24 集课程结构与制作批次。
- `production-cards/`：24 集逐集语义时间轴、实验、故障与完成定义。
- `research/source-matrix.md`：一手资料矩阵与版本化事实。
- `version-appendix.md`：2026-07-16 版本快照与每批制作前复核项。
- `experiment-matrix.md`：重复调谐、冲突、删除、重启、依赖失败与升级验证矩阵。
- `glossary.md`：统一术语和叙述口径。
- `.hyperframes/expanded-prompt.md`：统一画面、节奏和分集制作提示。
- `series-data-*.mjs`：分集旁白、场景和可视化数据。
- `series/<ep>/`：单集脚本、时间轴、音频、HTML、输出与 QA。
- `series/<ep>/script.md`：由实际旁白生成的配套深度文章初稿。
- `experiments/`：实验说明、命令和 `AppRelease` Operator 案例。

## 当前已验证基线

- 24 集全部完成真实语音时间轴，单集 11 场景，时长 8:03–9:31。
- 24 集严格布局、运行时、对比度与 22 点抽样均为 0 问题。
- EP01：483.4 秒，11 场景，55 条字幕。
- EP15：486.7 秒，11 场景，54 条字幕。
- 24 集均已生成 1920×1080 / 30fps 高质量成片；全量黑帧、冻帧、音轨与抽帧检查由 `npm run qa:series` 和 `npm run validate:videos` 执行。
- `experiments/apprelease` 已通过 Go 编译和重复 Reconcile 幂等测试。

## 视觉方向

- 浅冷灰纸面、白色内容卡、强标题层级和轻阴影，整体接近技术杂志信息图。
- 淡红/淡绿双栏表达错误方案与收敛方案；横向编号卡表达架构流水线。
- Kubernetes 蓝与章节色只承担边线、进度和状态强调，避免深色控制台与 Logo 墙。

## 制作顺序

1. 资料矩阵、术语表和 24 集脚本卡。
2. EP01 与 EP15 样片。
3. 每批 6 集生成、检查、渲染和抽帧审阅。
4. 配套文章与实验结果同步校准。

## 常用命令

```bash
npm run build -- ep01
npm run check:episode -- ep01
npm run render:episodes -- ep01 --quality=high
npm run qa:samples
npm run qa:series
npm run validate:videos
npm run cards
```

项目只在本地制作和验证；发布需要单独授权。
