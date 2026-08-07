# 可移植技术科普工作区实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把当前 13GB 技术科普工作区整理为不含音视频、依赖、缓存或凭据，但能在新 Codex 工作台恢复全部可持续记忆与生产流程的 GitHub 仓库。

**Architecture:** 根级 `AGENTS.md`、`PROJECT_MEMORY.md` 与 `SERIES_INDEX.md` 构成自动加载和渐进披露的记忆入口；项目原始文本、源码、字幕、时间线和 QA/发布记录保持原位。仓库自带可安装技能、记忆清单生成器、引导脚本和索引级校验器，普通 Git 克隆即可冷启动。

**Tech Stack:** Git、POSIX shell、Node.js、Markdown、Codex Agent Skills、GitHub SSH

---

### Task 1: 建立归档契约与失败基线

**Files:**
- Create: `.gitignore`
- Create: `tests/fixtures/forbidden-audio.mp3`
- Create: `tests/fixtures/forbidden-secret.env`
- Create: `tests/fixtures/allowed-memory.md`
- Create: `scripts/verify-repository.sh`

- [ ] **Step 1: 记录技能继承基线**

让独立代理在没有新技能内容的情况下回答：进入此仓库后先读什么、如何定位系列、哪些文件不能提交、何时能称为发布完成。保存其遗漏点，作为技能的 RED 基线。

- [ ] **Step 2: 写入忽略规则**

按扩展名排除音视频，按目录排除依赖、虚拟环境、缓存、临时目录、逐帧输出和系统字体副本；不要整体忽略 `assets/` 或 `output/`。

- [ ] **Step 3: 创建验证器失败夹具**

创建一个允许的记忆文件，以及音频和凭据命名的禁止文件。验证器应以显式路径接收待检查根目录，便于隔离测试。

- [ ] **Step 4: 运行验证器并确认 RED**

Run: `bash scripts/verify-repository.sh tests/fixtures`

Expected: 非零退出；同时报告音频和凭据命名，不能把允许的 Markdown 报为错误。

- [ ] **Step 5: 实现最小验证器并复测 GREEN**

验证器检查：核心入口、音视频扩展名、凭据文件名、嵌套 `.git`、大于 100MB 文件；支持 `--fixture` 跳过核心入口检查。

Run: `bash scripts/verify-repository.sh --fixture tests/fixtures`

Expected: 非零退出并命中两个禁止夹具。删除禁止夹具后再次运行，Expected: exit 0。

- [ ] **Step 6: 提交基础归档契约**

```bash
git add .gitignore scripts/verify-repository.sh tests/fixtures/allowed-memory.md
git commit -m "chore: define repository archive guards"
```

### Task 2: 构建记忆清单和恢复入口

**Files:**
- Create: `scripts/build-memory-inventory.mjs`
- Create: `tests/memory-inventory.test.mjs`
- Create: `memory/inventory.json`
- Create: `README.md`
- Create: `AGENTS.md`
- Create: `PROJECT_MEMORY.md`
- Modify: `SERIES_INDEX.md`
- Modify: `README_RECOVERY.md`

- [ ] **Step 1: 写记忆清单测试**

测试临时目录中的 Markdown/JSON/SRT 会进入清单，MP4/WAV、`.env`、依赖目录和缓存不会进入清单；输出按路径排序并包含文件大小与 SHA-256。

- [ ] **Step 2: 运行清单测试并确认 RED**

Run: `node --test tests/memory-inventory.test.mjs`

Expected: FAIL，因为生成器尚未实现。

- [ ] **Step 3: 实现清单生成器**

导出可测试的扫描函数，并提供 CLI：

```bash
node scripts/build-memory-inventory.mjs . memory/inventory.json
```

- [ ] **Step 4: 运行测试并生成真实清单**

Run: `node --test tests/memory-inventory.test.mjs`

Expected: PASS。

Run: `node scripts/build-memory-inventory.mjs . memory/inventory.json`

Expected: 生成确定性 JSON，重复运行无差异。

- [ ] **Step 5: 整理人和代理入口**

`README.md` 给出 clone、bootstrap、验证和导航；`AGENTS.md` 要求先读根记忆并按任务加载局部文件；`PROJECT_MEMORY.md` 汇总长期方法、工具链、状态语言、发布边界和安全边界。

- [ ] **Step 6: 修正系列索引和恢复说明**

只列实际存在的系列；为每个系列记录状态、入口和发布事实。去除将不存在项目描述为已恢复的陈旧内容，把本机绝对路径改为历史注记或相对路径。

- [ ] **Step 7: 提交记忆入口**

```bash
git add README.md AGENTS.md PROJECT_MEMORY.md SERIES_INDEX.md README_RECOVERY.md memory scripts/build-memory-inventory.mjs tests/memory-inventory.test.mjs
git commit -m "docs: add portable workspace memory entrypoints"
```

### Task 3: 创建并验证仓库技能

**Files:**
- Create: `skills/technology-series-workspace/SKILL.md`
- Create: `skills/technology-series-workspace/references/workspace-map.md`
- Create: `skills/technology-series-workspace/references/quality-and-publishing.md`
- Create: `skills/technology-series-workspace/agents/openai.yaml`
- Create: `docs/skill-tests/technology-series-workspace.md`

- [ ] **Step 1: 保存 RED 基线证据**

把 Task 1 独立代理的原始回答和明确遗漏写入测试记录。技能重点纠正：未读根记忆就遍历全仓、把 render 当完成、把计划当发布、提交音视频或凭据、依赖本机绝对路径。

- [ ] **Step 2: 初始化技能骨架**

使用 `skill-creator/scripts/init_skill.py` 创建符合规范的目录和 `agents/openai.yaml`，技能名为 `technology-series-workspace`。

- [ ] **Step 3: 写最小技能与引用**

`SKILL.md` 只保存继承工作区、任务路由、状态更新和完成门禁。详细仓库地图与质量/发布边界分别放入一级 `references/`。

- [ ] **Step 4: 技能结构校验**

Run: `python3 /Users/niu/.codex/skills/.system/skill-creator/scripts/quick_validate.py skills/technology-series-workspace`

Expected: `Skill is valid!`

- [ ] **Step 5: 用相同继承任务复测 GREEN**

让新独立代理显式使用仓库技能回答相同问题。要求其定位根记忆、选择局部文件、正确区分状态、排除音视频/凭据并给出验证命令。把原始结果和差异写入测试记录。

- [ ] **Step 6: 提交技能**

```bash
git add skills docs/skill-tests
git commit -m "feat: add portable technology workspace skill"
```

### Task 4: 添加安全引导并纳管项目源码

**Files:**
- Create: `scripts/bootstrap-workspace.sh`
- Modify: `.gitignore`
- Modify: `memory/inventory.json`
- Preserve source tree under all existing top-level series directories

- [ ] **Step 1: 写 bootstrap 行为检查**

在临时技能目录运行 bootstrap：首次安装建立指向仓库技能的符号链接；重复运行保持幂等；目标存在且不是同源链接时返回非零且不覆盖。

- [ ] **Step 2: 实现并验证 bootstrap**

Run: `CODEX_SKILLS_DIR="$(mktemp -d)" bash scripts/bootstrap-workspace.sh`

Expected: 安装技能，打印可用/缺失的 Node、Python、Git、ffmpeg、ffprobe、HyperFrames 环境信息，不安装依赖或读取凭据。

- [ ] **Step 3: 处理嵌套仓库元数据**

把 `ai-coding-tutorial/demo/order-service/.git` 移到仓库外的明确备份目录，保留其工作树源码，确认父仓库不会生成 gitlink。

- [ ] **Step 4: 预览待纳管文件**

Run: `git add -n .`

检查没有音视频、虚拟环境、`node_modules`、缓存、临时文件、系统字体副本或凭据文件。

- [ ] **Step 5: 纳管并生成最终清单**

Run: `git add . && node scripts/build-memory-inventory.mjs . memory/inventory.json && git add memory/inventory.json`

- [ ] **Step 6: 提交项目归档**

```bash
git commit -m "archive: preserve technology series source and memory"
```

### Task 5: 本地安全与完整性验证

**Files:**
- Verify: `.gitignore`
- Verify: `scripts/verify-repository.sh`
- Regenerate: `memory/inventory.json`

- [ ] **Step 1: 运行仓库验证器**

Run: `bash scripts/verify-repository.sh .`

Expected: exit 0，核心入口存在，无禁止类型、凭据命名、嵌套 Git 或超大文件。

- [ ] **Step 2: 运行自动化测试与技能校验**

```bash
node --test tests/memory-inventory.test.mjs
python3 /Users/niu/.codex/skills/.system/skill-creator/scripts/quick_validate.py skills/technology-series-workspace
```

Expected: 全部通过。

- [ ] **Step 3: 扫描潜在秘密**

在 Git 索引中的文本文件上搜索私钥头、常见 Token/Secret 赋值、Cookie 文件和 `.env`；人工复核命中，不能只依赖文件名。

- [ ] **Step 4: 检查 Git 完整性**

```bash
git diff --check
git status -sb
git ls-files -z | xargs -0 -n1 test -f
git count-objects -vH
```

Expected: 无 whitespace 错误、无缺失索引文件，待推送状态可解释。

- [ ] **Step 5: 提交验证修复**

仅在验证产生必要修复时提交：

```bash
git commit -am "fix: satisfy portable workspace verification"
```

### Task 6: 推送并执行冷克隆验收

**Files:**
- No source changes expected

- [ ] **Step 1: 确认远端仍为空或可快进**

Run: `git ls-remote origin`

Expected: 空输出，或远端 `main` 是本地祖先；否则停止，不强制推送。

- [ ] **Step 2: 推送 main**

Run: `git push -u origin main`

Expected: 普通推送成功并建立 upstream。

- [ ] **Step 3: 冷克隆**

在 `mktemp -d` 创建的明确临时父目录中 clone 远端，避免复用当前工作树。

- [ ] **Step 4: 验证冷克隆恢复路径**

在冷克隆中运行：

```bash
bash scripts/verify-repository.sh .
node --test tests/memory-inventory.test.mjs
cold_skills_dir="$(mktemp -d)"
CODEX_SKILLS_DIR="$cold_skills_dir" bash scripts/bootstrap-workspace.sh
```

Expected: 全部 exit 0，技能链接指向冷克隆，根记忆和所有索引路径可解析。

- [ ] **Step 5: 核验远端提交**

Run: `git ls-remote origin refs/heads/main`

Expected: SHA 与本地 `git rev-parse HEAD` 一致。
