#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = "/Users/niu/project/AI/技术科普";
const BOOK_ROOT = "/Users/niu/Documents/storycreate/书籍拆解";
const COOKIE_PATH = process.env.BILI_COOKIE || path.join(BOOK_ROOT, "publish/bilibili/cookies.json");
const WRAPPER = "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct";
const OUT_DIR = path.join(ROOT, "bilibili-collections");
const STATE_PATH = path.join(OUT_DIR, "collection-state.json");
const args = parseArgs(process.argv.slice(2));
const apply = Boolean(args.apply || args.yes);
const now = new Date();

fs.mkdirSync(OUT_DIR, { recursive: true });

const state = fs.existsSync(STATE_PATH)
  ? JSON.parse(fs.readFileSync(STATE_PATH, "utf8"))
  : { archives: {}, seasons: {}, runs: [] };
const auth = loadCookie(COOKIE_PATH);
const selectedGroupKeys = args.group
  ? new Set(String(args.group).split(",").map((key) => key.trim()).filter(Boolean))
  : null;
const groups = buildGroups().filter((group) => !selectedGroupKeys || selectedGroupKeys.has(group.key));

console.log(`# Bilibili collection ${apply ? "apply" : "dry-run"}`);
console.log(`mid=${auth.mid}`);
console.log(`groups=${groups.length}`);
if (selectedGroupKeys) console.log(`selected=${[...selectedGroupKeys].join(",")}`);

const archives = await fetchArchives();
const archiveIndex = indexArchives(archives);
const seasonsBefore = await getSeasons();
const results = [];

for (const group of groups) {
  const matched = matchGroup(group, archiveIndex);
  const result = {
    key: group.key,
    title: group.title,
    desiredCount: group.items.length,
    matchedCount: matched.items.length,
    missing: matched.missing,
    titleMismatches: matched.items
      .filter((item) => item.expectedTitle && !titlesMatch(item.expectedTitle, item.title))
      .map((item) => ({
        order: item.order,
        bvid: item.bvid,
        expectedTitle: item.expectedTitle,
        actualTitle: item.title,
      })),
    season: null,
    addedCount: 0,
    verifiedCount: 0,
    status: "planned",
  };

  console.log(`\n## ${group.title}`);
  console.log(`matched=${matched.items.length}/${group.items.length}`);
  if (matched.missing.length) {
    console.log(`missing=${matched.missing.map((item) => item.title).join(" | ")}`);
  }

  if (!matched.items.length) {
    result.status = "skipped_no_matches";
    results.push(result);
    continue;
  }

  if (!apply) {
    const existing = findSeason(seasonsBefore, group.title);
    result.season = existing ? summarizeSeason(existing) : null;
    result.status = existing ? "dry_run_existing" : "dry_run_create";
    results.push(result);
    console.log(existing ? `existing season=${existing.season.id}` : "will create season");
    console.log(`first=${matched.items[0].title}`);
    console.log(`last=${matched.items.at(-1).title}`);
    continue;
  }

  await resolveCids(matched.items);
  const seasonResult = await ensureSeason(group, matched.items);
  Object.assign(result, seasonResult);
  results.push(result);
  await sleep(Number(args.groupPauseMs || 1800));
}

const report = {
  mode: apply ? "apply" : "dry-run",
  updatedAt: now.toISOString(),
  updatedAtAsiaShanghai: formatTime(Math.floor(now.getTime() / 1000)),
  mid: auth.mid,
  source: {
    cookiePath: COOKIE_PATH,
    archivesEndpoint: "https://member.bilibili.com/x/web/archives",
    seasonsEndpoint: "https://member.bilibili.com/x2/creative/web/seasons",
  },
  results,
};

state.runs.push({
  mode: report.mode,
  updatedAt: report.updatedAt,
  results: results.map((item) => ({
    key: item.key,
    title: item.title,
    matchedCount: item.matchedCount,
    verifiedCount: item.verifiedCount,
    status: item.status,
    seasonId: item.season?.id,
  })),
});
fs.writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`);

const stamp = now.toISOString().replace(/[:.]/g, "-");
const jsonPath = path.join(OUT_DIR, `bilibili-collections-${report.mode}-${stamp}.json`);
const mdPath = path.join(OUT_DIR, `bilibili-collections-${report.mode}-${stamp}.md`);
fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
fs.writeFileSync(mdPath, markdown(report));
console.log(`\njson=${jsonPath}`);
console.log(`markdown=${mdPath}`);

function buildGroups() {
  return [
    {
      key: "python-basics-customer-course",
      title: "Python 基础客户教程：从会运行到能交付（27集）",
      desc: "27 集 Python 基础教程，从运行脚本、表达数据和编写规则开始，逐步覆盖文件处理、异常排查、自动化、模块组织、类与对象，以及第一个可交付工具的完整上手路径。",
      items: pythonBasicsCustomerItems(),
    },
    {
      key: "python-concurrency-practice",
      title: "Python 并发实战：从基础模型到语音工程",
      desc: "19 集面向已有 Python 基础的并发实战系列。从资源边界、线程池、asyncio、进程池、限流背压到批量文件、语音转码、ASR/TTS、GPU 推理和性能诊断，形成可落地的工程判断与排查链路。",
      items: pythonConcurrencyItems(),
    },
    {
      key: "git",
      title: "Git 从原理到协作",
      desc: "18 集系统讲解 Git 基础模型、分支协作、历史整理、远程同步、仓库维护、安全与团队发布流程。",
      items: bvidsFromMarkdown(path.join(ROOT, "git-science/bilibili-publish-report.md")),
    },
    {
      key: "springboot-source",
      title: "Spring Boot 源码全流程",
      desc: "20 集从 SpringApplication.run() 出发，沿配置、容器、Bean、自动配置、AOP、事务、WebServer 与 Spring MVC 请求链逐层展开。",
      items: bvidsFromMarkdown(path.join(ROOT, "springboot_source_series/bilibili-publish-report.md")),
    },
    {
      key: "kubernetes-advanced",
      title: "Kubernetes 进阶：机制、扩展与云原生生态",
      desc: "24 集系统讲解 Kubernetes 运行机制、生产数据面、版本治理、CRD、Operator、Gateway API、Cilium、Istio、GitOps、安全、可观测与平台工程。",
      items: bvidsFromMarkdown(path.join(ROOT, "kubernetes-advanced-series/bilibili-publish-report.md")),
    },
    {
      key: "ai-coding",
      title: "AI 编程深度系列",
      desc: "从 Coding Agent、上下文工程、MCP、任务契约、云端并行、安全治理到团队提效，系统讲清 AI 编程的真实工程方法。",
      items: bvidsFromMarkdown(path.join(ROOT, "ai-coding-tutorial/publish/bilibili/platform-verification-2026-07-20.md")),
    },
    {
      key: "electron-v2",
      title: "Electron 实战：从网页交互到可交付桌面应用",
      desc: "13 集从 Electron 基础使用开始，沿 DeskLab 的启动日志、Preload/IPC、Package/ASAR、原生模块、签名、更新和性能证据，建立从网页交互到可交付桌面应用的工程排障路径。",
      items: bvidsFromMarkdown(path.join(ROOT, "electron-deep-series/publishing/bilibili/v2-release/platform-verification-2026-08-18.md")),
    },
    {
      key: "maven-deep",
      title: "Maven 深入教程（12P）",
      desc: "围绕 Maven POM、生命周期、依赖解析、依赖治理、仓库、插件、构建与发布部署的系统教程。本合集收录 1 个多 P 投稿，内含 12 个分 P。",
      items: [
        {
          order: 1,
          title: "Maven 深入教程：从 POM 到依赖治理与发布部署",
          bvid: "BV1uEK96HEyw",
        },
      ],
    },
    {
      key: "gradle-deep",
      title: "Gradle 深入教程（12P）",
      desc: "围绕 Gradle 构建模型、任务图、缓存、插件、依赖管理、多模块与 CI 优化的系统教程。本合集收录 1 个多 P 投稿，内含 12 个分 P。",
      items: [
        {
          order: 1,
          title: "Gradle 深入教程：从构建模型到缓存、插件与 CI 优化",
          bvid: "BV1d2K96wE4L",
        },
      ],
    },
    {
      key: "kafka-core",
      title: "Kafka 核心原理科普",
      desc: "16 集从 Kafka 的定位、Topic、Partition、Producer、Consumer Group、ISR、事务、存储、吞吐、容量规划、安全治理到生态场景系统讲解。",
      items: kafkaCoreItems(),
    },
    {
      key: "rocketmq-core",
      title: "RocketMQ 核心原理科普",
      desc: "21 集从 RocketMQ 架构、NameServer、Topic、MessageQueue、发送消费、顺序消息、事务消息、延迟重试、存储、高可用到深入学习路线系统讲解。",
      items: rocketmqCoreItems(),
    },
    {
      key: "springboot-deep",
      title: "Spring Boot 深入原理教程（12P）",
      desc: "围绕 Spring Boot 容器启动、自动配置、Bean 生命周期、Web 工程边界与生产排查的系统教程。本合集收录 1 个多 P 投稿，内含 12 个分 P。",
      items: [
        {
          order: 1,
          title: "Spring Boot 深入原理教程：从容器启动到自动配置与工程边界",
          bvid: "BV1YzKo6eEKd",
        },
      ],
    },
    {
      key: "jvm-deep",
      title: "JVM 深入教程（12P）",
      desc: "围绕 JVM 运行入口、类加载、内存模型、GC、调优与排查的系统教程。本合集收录 1 个多 P 投稿，内含 12 个分 P。",
      items: [
        {
          order: 1,
          title: "JVM 深入教程：从运行入口到内存、类加载与 GC 原理",
          bvid: "BV1UaM76XExd",
        },
      ],
    },
    {
      key: "container-management",
      title: "容器与容器管理系统课（14P）",
      desc: "从 Docker 到 Kubernetes 生产实践，系统讲解容器镜像、运行时、编排、网络、存储、发布和运维边界。本合集收录 1 个多 P 投稿，内含 14 个分 P。",
      items: [
        {
          order: 1,
          title: "容器与容器管理系统课：从 Docker 到 Kubernetes 生产实践",
          bvid: "BV1tbNK6LEgq",
        },
      ],
    },
    {
      key: "flutter-deep",
      title: "Flutter 从新手到高手（18P）",
      desc: "从 Dart、Widget、状态管理、渲染、路由、网络、性能、测试到工程化发布的 Flutter 系统教程。本合集收录 1 个多 P 投稿，内含 18 个分 P。",
      items: [
        {
          order: 1,
          title: "Flutter 从新手到高手：从 Dart、Widget 到工程化发布",
          bvid: "BV1nNNM66Esi",
        },
      ],
    },
    {
      key: "togaf-enterprise-architecture",
      title: "TOGAF 企业架构系统课（11P）",
      desc: "从 ADM 到 4A 架构落地，系统讲解企业架构方法、治理、交付物和实际落地路径。本合集收录 1 个多 P 投稿，内含 11 个分 P。",
      items: [
        {
          order: 1,
          title: "TOGAF 企业架构系统课：从 ADM 到 4A 架构落地",
          bvid: "BV1dnKD6pEfW",
        },
      ],
    },
    {
      key: "independent-cognition",
      title: "独立认知心法",
      desc: "围绕内耗、关系、行动、边界、焦虑、自我解释权和日常练习的认知成长系列。",
      items: cognitionItems(),
    },
    {
      key: "dao-de-jing",
      title: "道德经现实启发",
      desc: "用现代生活场景重讲《道德经》中的不争、无为、知止、复归于朴和少私寡欲。",
      items: configItems(/^ep\d+-.*\.json$/, (file) => Number(file.match(/^ep(\d+)/)?.[1] || 999)),
    },
    {
      key: "su-shu",
      title: "素书处世心法",
      desc: "围绕稳定自己、识人取舍、时机、分寸和风险边界的《素书》现实启发。",
      items: configItems(/^su-shu-ep\d+\.json$/, (file) => Number(file.match(/ep(\d+)/)?.[1] || 999)),
    },
    {
      key: "psychology-books",
      title: "心理成长书单拆解",
      desc: "从《被讨厌的勇气》《当下的力量》《认知觉醒》《认知驱动》《高效能人士的七个习惯》等书出发，提炼可实践的心理成长方法。",
      items: [
        "courage-to-be-disliked-ep01.json",
        "power-of-now-ep01.json",
        "cognitive-awakening-ep01.json",
        "cognitive-drive-ep01.json",
        "7-habits-ep01.json",
      ].map((file, index) => configItem(file, index + 1)),
    },
  ].map((group) => ({ ...group, items: compactItems(group.items) }))
    .filter((group) => group.items.length);
}

function bvidsFromMarkdown(file) {
  const text = fs.readFileSync(file, "utf8");
  const rows = [];
  const re = /\|\s*(?:EP)?(\d+)\s*\|\s*([^|]+?)\s*\|\s*\[?(BV[0-9A-Za-z]+)\]?/g;
  let match;
  while ((match = re.exec(text))) {
    rows.push({
      order: Number(match[1]),
      title: stripMarkdown(match[2]).trim(),
      bvid: match[3],
    });
  }
  const bvidFirstRe = /\|\s*(?:EP)?(\d+)\s*\|\s*\[?(BV[0-9A-Za-z]+)\]?\([^)]+\)\s*\|\s*([^|]+?)\s*\|/g;
  while ((match = bvidFirstRe.exec(text))) {
    rows.push({
      order: Number(match[1]),
      title: stripMarkdown(match[3]).trim(),
      bvid: match[2],
    });
  }
  return rows.sort((a, b) => a.order - b.order);
}

function pythonConcurrencyItems() {
  const metadataPath = path.join(
    ROOT,
    "python-concurrency-practice-series/publishing/bilibili/bilibili-metadata.json",
  );
  const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
  return (metadata.episodes || []).map((episode, index) => ({
    order: index,
    title: episode.title,
  }));
}

function pythonBasicsCustomerItems() {
  return [
    ["BV1Xs8J6QERn", "EP00｜这套 Python 基础课会带你从哪里走到哪里"],
    ["BV1R78J64EYv", "EP01｜客户名单为什么要先变成 Python 数据"],
    ["BV1o78J64EG9", "EP02｜脚本明明在电脑里，Python 为什么说找不到"],
    ["BV1ZL8J6ZE3s", "EP03｜同一个 123，为什么有时能算、有时不能算"],
    ["BV1jL8J6fEsd", "EP04｜一张客户表怎样在内存里站稳脚跟"],
    ["BV1iL8J6fEzy", "EP05｜高价值、需回访、资料待补同时命中怎么办"],
    ["BV1dn8J6sEN6", "EP06｜一条正确规则遇到两千行数据会发生什么"],
    ["BV19n8J6sESf", "EP07｜官网、空格官网和 Web 为什么统计成三路"],
    ["BV1dE8J6dEGW", "EP08｜昨天导出的日期和金额为什么一算就报错"],
    ["BV1dE8J6dE2i", "EP09｜复制三次的检查规则，为什么会给出三个答案"],
    ["BV1iA8p6eErj", "EP10｜300 行脚本里，改一条规则为什么会让人害怕"],
    ["BV1qw8p6NEYw", "EP11｜表格看着正常，脚本为什么读出空列"],
    ["BV1Zw8p6NETQ", "EP12｜一大段 JSON 里，客户列表究竟藏在哪"],
    ["BV1eK8p6aELU", "EP13｜新客户表拿到手，为什么不能立刻跑规则"],
    ["BV1eK8p6aEVu", "EP14｜三行客户明细，怎样回答“哪个来源最多”"],
    ["BV1eK8p6aEA1", "EP15｜订单显示已付款，金额却是 0，该相信哪个字段"],
    ["BV1eN8p6AE8w", "EP16｜日报不是把四个数字粘在一起，怎样让人看懂今天发生了什么"],
    ["BV19N8p6AEBh", "EP17｜同一脚本在同事电脑找不到库，问题到底出在哪"],
    ["BV1qo8H6BEZx", "EP18｜一屏红字出现时，第一眼到底该看哪里"],
    ["BV1zo8H6BE6P", "EP19｜一行脏日期，为什么不该让两千行任务半途停掉"],
    ["BV1fd8H6uE2c", "EP20｜脚本昨晚跑过，今天为什么没人知道它做了什么"],
    ["BV1fd8H6uEuc", "EP21｜接口返回 200，为什么客户数据仍然不能直接用"],
    ["BV16d8H6uEhb", "EP22｜文件夹里几十份日报，怎样不重名也不漏掉"],
    ["BV1fF8p6iEPc", "EP23｜每换一个文件就改代码，风险究竟藏在哪里"],
    ["BV1iF8p6iEXF", "EP24｜作者不在场时，同事怎样判断这个工具能不能用"],
    ["BV1Bf8H6TEfD", "EP25｜什么时候该用类，把数据和动作放进同一个对象"],
    ["BV1ff8H6TEPd", "EP26｜学完 Python 基础后，怎样从空目录做出第一个可用工具"],
  ].map(([bvid, title], index) => ({ order: index, title, bvid }));
}

function cognitionItems() {
  const earlyOrder = new Map([
    ["independent-cognition-ep01.json", 1],
    ["independent-cognition-compass.json", 2],
    ["independent-cognition-emotion-chair.json", 3],
    ["independent-cognition-attention-door.json", 4],
  ]);
  return configItems(
    /^independent-cognition.*\.json$/,
    (file) => earlyOrder.get(file) ?? Number(file.match(/^independent-cognition-(\d+)/)?.[1] || 999),
    (file) => !/(schedule|qa|verification|progress|duplicate|batch|upload)/.test(file),
  );
}

function configItems(pattern, orderFn, filterFn = () => true) {
  const dir = path.join(BOOK_ROOT, "publish/bilibili");
  return fs.readdirSync(dir)
    .filter((file) => pattern.test(file))
    .filter(filterFn)
    .map((file) => configItem(file, orderFn(file)))
    .filter(Boolean)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "zh-CN"));
}

function configItem(file, order) {
  const fullPath = path.join(BOOK_ROOT, "publish/bilibili", file);
  if (!fs.existsSync(fullPath)) return null;
  const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  if (!data.title) return null;
  return { order, title: data.title, config: fullPath };
}

function compactItems(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item?.title) return false;
    const key = item.bvid || item.title;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function kafkaCoreItems() {
  return [
    ["BV1fA7N64EiL", "Kafka 核心原理科普 01：Kafka 到底是什么"],
    ["BV1Fc7N6fEnf", "Kafka 核心原理科普 02：Topic 是业务事件入口"],
    ["BV1Jc7N6fESQ", "Kafka 核心原理科普 03：Partition 才是真正的落盘骨架"],
    ["BV1FA7N6bExo", "Kafka 核心原理科普 04：Key、Offset 与顺序边界"],
    ["BV1Fc7N6fEY3", "Kafka 核心原理科普 05：Broker、Cluster 与 Controller"],
    ["BV1P97P6eEwv", "Kafka 核心原理科普 06：Producer 写入路径"],
    ["BV1W97P6eE4Y", "Kafka 核心原理科普 07：副本、ISR 与高水位"],
    ["BV1W97P6eETj", "Kafka 核心原理科普 08：Consumer Group 与 Rebalance"],
    ["BV1fA7N64EV7", "Kafka 核心原理科普 09：投递语义与幂等 Producer"],
    ["BV1A97P6eEow", "Kafka 核心原理科普 10：Kafka 事务机制"],
    ["BV1JA7N6tEJH", "Kafka 核心原理科普 11：Segment、Index 与 Retention"],
    ["BV1C97P6eEfD", "Kafka 核心原理科普 12：高吞吐从哪里来"],
    ["BV1P97P6eEgQ", "Kafka 核心原理科普 13：Topic 与容量规划"],
    ["BV1Fc7N6fEx8", "Kafka 核心原理科普 14：安全、治理与运维观测"],
    ["BV1W97P6eEbG", "Kafka 核心原理科普 15：Streams、Connect 与生态"],
    ["BV1W97P6eEbT", "Kafka 核心原理科普 16：Kafka 适合什么场景"],
  ].map(([bvid, title], index) => ({ order: index + 1, title, bvid }));
}

function rocketmqCoreItems() {
  return [
    ["BV1DH7N65EF3", "RocketMQ 核心原理科普 01：RocketMQ 是什么"],
    ["BV1DJ7N61EUW", "RocketMQ 核心原理科普 02：NameServer、Broker 与路由"],
    ["BV1DJ7N61EeW", "RocketMQ 核心原理科普 03：Topic 与 MessageQueue"],
    ["BV1hP7M6WEZF", "RocketMQ 核心原理科普 04：Producer 发送路径"],
    ["BV1Xw7M6REJZ", "RocketMQ 核心原理科普 05：Consumer Group 与消费模式"],
    ["BV1ST7M6HEzj", "RocketMQ 核心原理科普 06：顺序消息"],
    ["BV18T7M6HEou", "RocketMQ 核心原理科普 07：事务消息"],
    ["BV1hN7M6XE5D", "RocketMQ 核心原理科普 08：延迟消息与定时消息"],
    ["BV1DN7M6XEJk", "RocketMQ 核心原理科普 09：重试与死信队列"],
    ["BV1eZ7T6bEQc", "RocketMQ 核心原理科普 10：存储结构：CommitLog、ConsumeQueue、IndexFile"],
    ["BV1RZ7T6tE1P", "RocketMQ 核心原理科普 11：高可用与主从复制"],
    ["BV1vd7T6fEn8", "RocketMQ 核心原理科普 12：RocketMQ 5.x 消息类型视角"],
    ["BV1vd7T6fEEW", "RocketMQ 核心原理科普 13：RocketMQ 运维与排查"],
    ["BV1Rd7T6fE2E", "RocketMQ 核心原理科普 14：Kafka 与 RocketMQ 怎么选"],
    ["BV1SSj16WENQ", "RocketMQ 核心原理科普 15：CommitLog 写入与刷盘"],
    ["BV1MSj16sEQ3", "RocketMQ 核心原理科普 16：ConsumeQueue 与索引"],
    ["BV1Gkj16FEQo", "RocketMQ 核心原理科普 17：拉取、长轮询与位点"],
    ["BV1Xrj16fEJ8", "RocketMQ 核心原理科普 18：重平衡与队列锁"],
    ["BV1arj16ZEW7", "RocketMQ 核心原理科普 19：主从复制与故障切换"],
    ["BV1Xrj16fEhH", "RocketMQ 核心原理科普 20：事务回查与定时投递"],
    ["BV1Xkj16FEks", "RocketMQ 核心原理科普 21：深入学习路线总览"],
  ].map(([bvid, title], index) => ({ order: index + 1, title, bvid }));
}

async function fetchArchives() {
  const rows = [];
  for (const status of ["is_pubed", "is_pubing"]) {
    for (let pn = 1; pn <= Number(args.maxPages || 35); pn += 1) {
      const url = `https://member.bilibili.com/x/web/archives?status=${status}&pn=${pn}&ps=10&coop=1&interactive=1`;
      const data = await getJson(url, "https://member.bilibili.com/platform/upload-manager/article");
      if (data.code !== 0) throw new Error(`archives failed ${status} p${pn}: ${data.code} ${data.message}`);
      const audits = data.data?.arc_audits || [];
      if (!audits.length) break;
      for (const audit of audits) {
        const archive = audit.Archive || {};
        if (!archive.aid || !archive.bvid) continue;
        rows.push({
          aid: Number(archive.aid),
          bvid: archive.bvid,
          title: archive.title,
          cover: archive.cover,
          state: archive.state,
          stateDesc: archive.state_desc,
          dtime: Number(archive.dtime || 0),
          ptime: Number(archive.ptime || archive.ctime || 0),
          duration: Number(archive.duration || 0),
          sourceStatus: status,
        });
      }
      await sleep(Number(args.pagePauseMs || 650));
    }
  }
  const deduped = new Map();
  for (const row of rows) deduped.set(row.bvid, { ...deduped.get(row.bvid), ...row });
  console.log(`archives=${deduped.size}`);
  return [...deduped.values()];
}

function indexArchives(rows) {
  const byBvid = new Map();
  const byTitle = new Map();
  for (const row of rows) {
    byBvid.set(row.bvid, row);
    if (!byTitle.has(row.title)) byTitle.set(row.title, []);
    byTitle.get(row.title).push(row);
  }
  return { byBvid, byTitle };
}

function matchGroup(group, archiveIndex) {
  const items = [];
  const missing = [];
  for (const item of group.items) {
    const archive = item.bvid
      ? archiveIndex.byBvid.get(item.bvid)
      : archiveIndex.byTitle.get(item.title)?.[0];
    if (!archive) {
      missing.push(item);
      continue;
    }
    items.push({ ...archive, expectedTitle: item.title, order: item.order });
  }
  items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "zh-CN"));
  return { items, missing };
}

async function resolveCids(items) {
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const cached = state.archives[item.bvid];
    if (cached?.cid && cached?.aid === item.aid) {
      Object.assign(item, cached);
      continue;
    }
    const result = spawnSync(WRAPPER, ["-u", COOKIE_PATH, "show", item.bvid], {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    if (result.status !== 0) {
      throw new Error(`show failed for ${item.bvid}: ${result.stderr || result.stdout}`);
    }
    const detail = JSON.parse(result.stdout);
    const cid = Number(detail.videos?.[0]?.cid || 0);
    if (!cid) throw new Error(`missing cid for ${item.bvid}`);
    Object.assign(item, {
      aid: Number(detail.archive?.aid || item.aid),
      cid,
      cover: detail.archive?.cover || item.cover,
      state: detail.archive?.state ?? item.state,
      stateDesc: detail.archive?.state_desc || item.stateDesc,
      title: detail.archive?.title || item.title,
    });
    state.archives[item.bvid] = {
      aid: item.aid,
      cid: item.cid,
      bvid: item.bvid,
      title: item.title,
      cover: item.cover,
      state: item.state,
      stateDesc: item.stateDesc,
      checkedAt: new Date().toISOString(),
    };
    console.log(`cid ${index + 1}/${items.length} ${item.bvid} ${cid}`);
    await sleep(Number(args.showPauseMs || 350));
  }
}

async function ensureSeason(group, items) {
  let seasons = await getSeasons();
  let entry = findSeason(seasons, group.title);
  if (!entry) {
    const form = new URLSearchParams({
      title: group.title,
      desc: group.desc,
      cover: items[0].cover,
      season_price: "0",
      csrf: auth.csrf,
    });
    const data = await postForm("https://member.bilibili.com/x2/creative/web/season/add", form);
    if (data.code !== 0) throw new Error(`season create failed for ${group.title}: ${JSON.stringify(data)}`);
    const seasonId = typeof data.data === "object" ? data.data?.id || data.data?.season_id : data.data;
    console.log(`created season=${seasonId}`);
    for (let attempt = 0; attempt < 12 && !entry; attempt += 1) {
      await sleep(1800);
      seasons = await getSeasons();
      entry = seasons.find((item) => String(item.season?.id) === String(seasonId)) || findSeason(seasons, group.title);
    }
  }

  if (!entry) throw new Error(`season is not visible after create: ${group.title}`);
  const section = entry.sections?.sections?.[0];
  if (!section?.id) throw new Error(`season has no default section: ${group.title}`);

  const listedEpisodeCount = Number(section.epCount || 0);
  const existingAids = listedEpisodeCount >= items.length
    ? new Set(items.map((item) => Number(item.aid)))
    : new Set((entry.part_episodes || []).map((episode) => Number(episode.aid)));
  const episodesToAdd = items
    .filter((item) => !existingAids.has(Number(item.aid)))
    .map((item) => ({
      title: item.title,
      aid: Number(item.aid),
      cid: Number(item.cid),
      charging_pay: 0,
    }));

  for (let index = 0; index < episodesToAdd.length; index += 10) {
    const batch = episodesToAdd.slice(index, index + 10);
    const url = `https://member.bilibili.com/x2/creative/web/season/section/episodes/add?csrf=${encodeURIComponent(auth.csrf)}`;
    const data = await postJson(url, { sectionId: section.id, episodes: batch });
    if (data.code !== 0 && data.code !== 20080) {
      throw new Error(`season add failed for ${group.title}: ${JSON.stringify(data)}`);
    }
    console.log(`added ${batch.length} to ${entry.season.id}`);
    await sleep(Number(args.addPauseMs || 1500));
  }

  seasons = await getSeasons();
  entry = seasons.find((item) => item.season?.id === entry.season.id) || findSeason(seasons, group.title);
  const verifiedEpisodeCount = Number(entry.sections?.sections?.[0]?.epCount || entry.part_episodes?.length || 0);
  const verifiedCount = Math.min(verifiedEpisodeCount, items.length);
  const missing = verifiedEpisodeCount >= items.length ? [] : items.slice(verifiedEpisodeCount);
  const status = missing.length ? "created_or_updated_with_missing" : "verified";
  state.seasons[group.key] = {
    id: entry.season.id,
    title: entry.season.title,
    sectionId: section.id,
    episodeCount: verifiedEpisodeCount,
    verifiedCount,
    status,
    checkedAt: new Date().toISOString(),
  };
  return {
    season: summarizeSeason(entry),
    addedCount: episodesToAdd.length,
    verifiedCount,
    missingAfterApply: missing.map((item) => ({ title: item.title, bvid: item.bvid, aid: item.aid })),
    status,
  };
}

async function getSeasons() {
  const all = [];
  for (let pn = 1; pn <= 10; pn += 1) {
    const data = await getJson(
      `https://member.bilibili.com/x2/creative/web/seasons?pn=${pn}&ps=30&order=ctime&sort=desc`,
      "https://member.bilibili.com/platform/upload-manager/season",
    );
    if (data.code !== 0) throw new Error(`season list failed: ${JSON.stringify(data)}`);
    const rows = data.data?.seasons || [];
    all.push(...rows);
    if (rows.length < 30) break;
  }
  return all;
}

function findSeason(seasons, title) {
  return seasons.find((item) => item.season?.title === title);
}

function summarizeSeason(entry) {
  const section = entry.sections?.sections?.[0];
  return {
    id: entry.season?.id,
    title: entry.season?.title,
    state: entry.season?.state,
    reviewStatus: entry.checkin?.season_status,
    episodeCount: Number(section?.epCount || entry.part_episodes?.length || 0),
  };
}

async function getJson(url, referer) {
  const response = await fetch(url, { headers: baseHeaders(referer) });
  return response.json();
}

async function postForm(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { ...baseHeaders("https://member.bilibili.com/platform/upload-manager/season"), "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  return response.json();
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { ...baseHeaders("https://member.bilibili.com/platform/upload-manager/season"), "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return response.json();
}

function baseHeaders(referer) {
  return {
    cookie: auth.cookieHeader,
    origin: "https://member.bilibili.com",
    referer,
    "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/138 Safari/537.36",
  };
}

function loadCookie(file) {
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  const list = Array.isArray(raw) ? raw : (raw.cookie_info?.cookies || raw.cookies || []);
  const map = Object.fromEntries(list.map((item) => [item.name, item.value]));
  if (!map.bili_jct) throw new Error("Missing bili_jct in cookie file.");
  if (!map.DedeUserID) throw new Error("Missing DedeUserID in cookie file.");
  return {
    csrf: map.bili_jct,
    mid: map.DedeUserID,
    cookieHeader: list.map((item) => `${item.name}=${item.value}`).join("; "),
  };
}

function markdown(report) {
  const lines = [
    "# B站合集整理报告",
    "",
    `模式：${report.mode}`,
    `账号：${report.mid}`,
    `时间：${report.updatedAtAsiaShanghai}`,
    "",
    "| 合集 | 匹配 | 新增 | 核验 | 状态 | Season ID |",
    "|---|---:|---:|---:|---|---:|",
  ];
  for (const row of report.results) {
    lines.push([
      escapeCell(row.title),
      `${row.matchedCount}/${row.desiredCount}`,
      row.addedCount ?? 0,
      row.verifiedCount ?? 0,
      row.status,
      row.season?.id ?? "",
    ].join(" | ").replace(/^/, "| ").replace(/$/, " |"));
  }
  lines.push("");
  for (const row of report.results.filter((item) => item.missing?.length)) {
    lines.push(`## 未匹配：${row.title}`);
    for (const item of row.missing) lines.push(`- ${item.title}`);
    lines.push("");
  }
  for (const row of report.results.filter((item) => item.titleMismatches?.length)) {
    lines.push(`## 标题待整理：${row.title}`);
    for (const item of row.titleMismatches) {
      lines.push(`- EP${String(item.order).padStart(2, "0")} ${item.bvid}`);
      lines.push(`  - 期望：${item.expectedTitle}`);
      lines.push(`  - 线上：${item.actualTitle}`);
    }
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

function stripMarkdown(value) {
  return String(value || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`/g, "");
}

function escapeCell(value) {
  return String(value || "").replaceAll("|", "\\|");
}

function titlesMatch(expected, actual) {
  const normalizedExpected = normalizeTitle(expected);
  const normalizedActual = normalizeTitle(actual);
  return normalizedExpected === normalizedActual
    || normalizedActual.includes(normalizedExpected)
    || normalizedExpected.includes(normalizedActual);
}

function normalizeTitle(value) {
  return String(value || "")
    .replace(/[｜|:：\s]/g, "")
    .replace(/^EP?0?\d+/i, "")
    .trim();
}

function formatTime(value) {
  if (!value) return "";
  return new Date(value * 1000).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });
}

function parseArgs(input) {
  const out = { _: [] };
  for (let i = 0; i < input.length; i += 1) {
    const item = input[i];
    if (!item.startsWith("--")) {
      out._.push(item);
      continue;
    }
    const key = item.slice(2);
    const next = input[i + 1];
    if (!next || next.startsWith("--")) out[key] = true;
    else {
      out[key] = next;
      i += 1;
    }
  }
  return out;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
