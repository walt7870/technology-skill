# Technology Skill Workspace

这是技术科普视频与配套内容的可移植工作区。仓库保存长期记忆、系列规划、文稿、源码、配置、字幕、时间线、QA 与发布记录；音视频、依赖、缓存、凭据和可再生大型产物只保留在本机。

## 新工作台快速开始

```bash
git clone git@github.com:walt7870/technology-skill.git
cd technology-skill
bash scripts/bootstrap-workspace.sh
bash scripts/verify-repository.sh .
```

Codex 进入仓库后按以下顺序恢复上下文：

1. `AGENTS.md`：工作规则与记忆路由。
2. `PROJECT_MEMORY.md`：跨系列长期记忆。
3. `SERIES_INDEX.md`：系列状态和权威入口。
4. 当前任务涉及的系列本地说明、状态、QA 或发布记录。

不要一次性加载全部项目。优先从索引定位单个系列，再读取最本地的文件。

## 仓库入口

- `PROJECT_MEMORY.md`：创作方法、工具链、质量门禁和状态语言。
- `SERIES_INDEX.md`：所有现有系列及其当前状态。
- `skills/technology-series-workspace/`：可安装的工作区继承与生产技能。
- `memory/inventory.json`：受控文本/源码记忆的确定性清单和 SHA-256。
- `README_RECOVERY.md`：历史迁移与恢复来源。
- `docs/superpowers/`：本仓库整理工作的设计和实施计划。

## 仓库边界

版本控制纳入文稿、源码、配置、字幕、时间线、QA/发布记录和少量不可替代的设计/QA 图片。以下内容禁止提交：

- 音频和视频；
- `node_modules`、虚拟环境、缓存与临时目录；
- 逐帧输出、系统字体副本和大型可再生二进制；
- Cookie、Token、密钥、`.env` 和其他登录材料；
- 嵌套 `.git` 目录；
- 大于 100MB 的文件。

提交前运行：

```bash
node scripts/build-memory-inventory.mjs . memory/inventory.json
bash scripts/verify-repository.sh .
node --test tests/*.test.mjs
git diff --check
```

## 状态原则

`rendered`、`QA passed`、`uploaded`、`scheduled`、`published` 必须分开表述。只有平台侧实际核验通过，才能写 `published`；本地存在成片或发布计划不构成发布证据。
