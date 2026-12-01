# 技术科普工作区代理规则

> 视频创作总仓：本机 `/Users/niu/project/video-studio`（GitHub 私有 `walt7870/video-studio`）。开工先读总仓 `AGENTS.md`、`sessions/USER-PREFERENCES.md`、`catalog/INDEX.md`；跨品类规范、技能、会话摘要与 T7 存储规则以总仓为准，本文件只补充本工作区细节。


## 进入仓库

先读 `PROJECT_MEMORY.md`，再读 `SERIES_INDEX.md`。从索引选择当前系列，只加载该系列列出的权威文件；不要遍历或一次性读取整个仓库。

进入具体系列后，优先级如下：

1. 最近的 `AGENTS.md` 或 `CLAUDE.md`；
2. `PROJECT_MEMORY.md`、`production-status.md` 或 `README.md`；
3. `series-plan.md`、`coverage-matrix.md`、生产卡；
4. 当前单集脚本、时间线、配置与 QA；
5. 发布报告只回答远程状态，不用计划文件推断发布成功。

需要继承、创建、继续、QA 或交接技术科普系列时，使用仓库技能 `technology-series-workspace`。实际制作单集时同时遵循本机可用的 `technical-explainer-video-pipeline`；多集系列遵循 `technical-video-series-production`。

## 事实与状态

- `planned`：只有规划。
- `built`：文稿、音频、时间线和工程存在。
- `rendered`：成片存在，但 QA 未完成。
- `QA passed`：自动检查与要求的抽帧复核通过。
- `local-only`：没有经平台核验的远程发布。
- `uploaded`、`scheduled`、`published`：只能依据平台侧证据。
- `collection verified`：必须核验合集 ID、成员数和顺序。

若不同文档冲突，采用证据更强、时间更新且更贴近项目的记录；同时修正陈旧入口，避免继续传播矛盾。

## 修改规则

- 保持各系列现有架构、命名和工具版本；修改前读相邻实现与测试。
- 新增长期事实先更新系列本地状态文件；只有跨系列规则或索引变化才更新根 `PROJECT_MEMORY.md`/`SERIES_INDEX.md`。
- 公开旁白不得出现制作语言；每场只回答一个问题；字幕、场景与高亮必须共享真实语音时间轴。
- 渲染成功不是完成。必须依据系列 QA 契约检查时间线、布局、编码、黑帧、静音和场景采样。
- 发布是显式授权动作。上传前展示元数据和目标；上传后核验真实平台状态。

## Git 安全边界

不要提交音视频、依赖、虚拟环境、缓存、逐帧输出、系统字体、日志、凭据、嵌套 Git 元数据或超大文件。关键联系表/设计图片可以保留，批量帧图应排除。

提交或推送前至少运行：

```bash
node scripts/build-memory-inventory.mjs . memory/inventory.json
bash scripts/verify-repository.sh .
node --test tests/*.test.mjs
git diff --check
```

不得强制推送，不得把 secret scan 的命中当作无关警告直接忽略。
