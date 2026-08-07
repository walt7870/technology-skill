# Spring Boot Source Series Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 产出一套 Spring Boot 源码全流程解读视频系列，从规划、脚本、画面同步到视频渲染和发布素材都可持续扩展。

**Architecture:** 采用独立目录 `springboot_source_series`，规划文档、脚本、工程、输出和发布素材分层存放。每集内容以源码链路为主轴，视频画面以流程图、核心类地图、方法调用链和动态字幕同步呈现。

**Tech Stack:** Markdown planning files, Mermaid flowcharts, HyperFrames video projects, TTS narration, ffprobe validation, frame contact sheet QA.

---

### Task 1: 完成系列规划基线

**Files:**
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/README.md`
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/planning/outline.md`
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/planning/class-map.md`
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/planning/flowcharts.md`

- [x] **Step 1: 建立源码系列目录**

Run:

```bash
mkdir -p /Users/niu/project/AI/技术科普/springboot_source_series/{planning,scripts,work,outputs,publish_bilibili}
```

Expected: 目录存在，且与已发布的 `springboot_deep_series_sync` 分开。

- [x] **Step 2: 写入 20 集主线大纲**

Expected: `outline.md` 包含启动总链路、20 集主题、扩展集候选和每集固定结构。

- [x] **Step 3: 写入核心类地图**

Expected: `class-map.md` 按启动、配置、上下文、自动配置、Bean 创建、AOP、Web 请求分层列出核心类。

- [x] **Step 4: 写入 Mermaid 流程图**

Expected: `flowcharts.md` 包含启动总流程、`run()`、Environment、`refresh()`、自动配置、Bean 生命周期、AOP、Web 请求链路。

### Task 2: 完成前两集可制作脚本

**Files:**
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/scripts/EP01-source-reading-overview.md`
- Create: `/Users/niu/project/AI/技术科普/springboot_source_series/scripts/EP02-springapplication-run.md`

- [x] **Step 1: EP01 脚本写到镜头级**

Expected: EP01 包含片头、源码地图、模块关系、阅读方法、常见误区和镜头规划。

- [x] **Step 2: EP02 脚本写到源码步骤级**

Expected: EP02 按 `SpringApplication.run()` 真实步骤展开，画面和语音逐段同步。

### Task 3: 后续视频制作任务

**Files:**
- Create per episode: `/Users/niu/project/AI/技术科普/springboot_source_series/work/<episode>/index.html`
- Create per episode: `/Users/niu/project/AI/技术科普/springboot_source_series/work/<episode>/episode.source.json`
- Create per episode: `/Users/niu/project/AI/技术科普/springboot_source_series/work/<episode>/sync-plan.json`
- Output per episode: `/Users/niu/project/AI/技术科普/springboot_source_series/outputs/<episode>.mp4`

- [ ] **Step 1: 先制作 EP01 与 EP02 样片**

Run after project files exist:

```bash
npx hyperframes render /Users/niu/project/AI/技术科普/springboot_source_series/work/<episode> --output /Users/niu/project/AI/技术科普/springboot_source_series/outputs/<episode>.mp4
```

Expected: 生成 MP4，语音、字幕、源码链路高亮同步。

- [ ] **Step 2: 抽帧检查**

Run after MP4 exists:

```bash
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 /Users/niu/project/AI/技术科普/springboot_source_series/outputs/<episode>.mp4
```

Expected: 时长在 5-8 分钟区间，视频可播放。

- [ ] **Step 3: QA 检查重点**

Expected:

```text
1. 没有文字覆盖、错位、边缘裁切。
2. 每个语音段对应画面中能看到同一主题。
3. 当前讲的方法或类有高亮。
4. 字幕不遮挡源码链路和主流程图。
5. 标题、角标和进度条不出现无意义提示语。
```

