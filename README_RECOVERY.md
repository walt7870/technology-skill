# Technology Workspace Recovery

本工作区最初从历史备份中恢复，并在 2026 年持续扩展为技术科普系列的稳定创作目录。

## 历史恢复来源

原始文本记忆曾来自外接存储中的 Codex 历史工作区备份。恢复后的长期参考位于仓库相对目录：

`technology-series-memory/`

最初恢复范围包括：

- Kafka：入门样片与一分钟延续系列；
- RocketMQ：一分钟系列、Kafka 对比内容和五分钟深度系列；
- Spring Boot：五分钟深度系列与相关大纲。

迁移明细见 `technology-series-memory/T7-migration-20260712.md`。

## 恢复原则

- 保留 Markdown、文本、JSON、HTML、JavaScript、CSS、Python、Shell、SRT/VTT 等可继续工作的记忆和源码。
- 不把历史音视频、依赖、虚拟环境、缓存或旧 `.git` 元数据带入可移植仓库。
- `technology-series-memory/` 是历史参考；新的系列工作保存在仓库根目录下的独立同级目录。
- 当前工作状态以 `SERIES_INDEX.md` 和各系列最近的状态/QA/发布报告为准，历史输出计划不自动等同于线上事实。

## 新环境恢复

```bash
git clone git@github.com:walt7870/technology-skill.git
cd technology-skill
bash scripts/bootstrap-workspace.sh
bash scripts/verify-repository.sh .
```

绝对本机路径仅属于历史迁移上下文；所有日常操作入口均使用仓库相对路径。
