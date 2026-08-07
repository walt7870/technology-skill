import fs from "node:fs";
import path from "node:path";
import puppeteer from "/Users/niu/project/AI/技术科普/springboot_source_series/node_modules/puppeteer/lib/puppeteer/puppeteer.js";
import { episodeCards } from "./episode-cards.mjs";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const coversDir = path.join(publishDir, "covers");
fs.mkdirSync(coversDir, { recursive: true });

const phaseInfo = [
  { max: 5, name: "运行机制", accent: "#326CE5", soft: "#E7EEFF" },
  { max: 11, name: "数据面与版本", accent: "#239A78", soft: "#E4F3ED" },
  { max: 17, name: "CRD 与 Operator", accent: "#7957C8", soft: "#EFE9FA" },
  { max: 24, name: "生态与平台", accent: "#B77A08", soft: "#F7EFD9" },
];

const topicTags = {
  ep01: ["控制器", "分布式系统"],
  ep02: ["APIServer", "Webhook"],
  ep03: ["etcd", "ServerSideApply"],
  ep04: ["Informer", "Reconcile"],
  ep05: ["Scheduler", "Kubelet"],
  ep06: ["容器网络", "Service"],
  ep07: ["CSI", "容器存储"],
  ep08: ["高可用", "PDB"],
  ep09: ["HPA", "容量规划"],
  ep10: ["KEP", "版本发布"],
  ep11: ["集群升级", "运维"],
  ep12: ["CRI", "扩展机制"],
  ep13: ["CRD", "平台工程"],
  ep14: ["CRD", "版本迁移"],
  ep15: ["Operator", "Reconcile"],
  ep16: ["Operator", "控制器"],
  ep17: ["Operator", "CloudNativePG"],
  ep18: ["GatewayAPI", "Ingress"],
  ep19: ["Cilium", "eBPF"],
  ep20: ["Istio", "服务网格"],
  ep21: ["GitOps", "ArgoCD"],
  ep22: ["Kubernetes安全", "供应链安全"],
  ep23: ["可观测性", "OpenTelemetry"],
  ep24: ["平台工程", "Crossplane"],
};

const coverTitles = {
  ep01: "为什么它是分布式控制系统",
  ep02: "一次 API 请求经历了什么",
  ep03: "etcd 与 API 一致性",
  ep04: "控制器如何持续发现变化",
  ep05: "Pod 从提交到运行",
  ep06: "网络数据面完整路径",
  ep07: "存储数据面完整路径",
  ep08: "高可用不只是增加副本",
  ep09: "弹性与容量规划",
  ep10: "Kubernetes 版本如何产生",
  ep11: "生产集群如何安全升级",
  ep12: "Kubernetes 扩展体系",
  ep13: "设计真正可用的 CRD",
  ep14: "CRD 版本演进与兼容",
  ep15: "Operator 的运行模型",
  ep16: "生产级 Reconcile",
  ep17: "Operator 生命周期管理",
  ep18: "Gateway API 下一代入口",
  ep19: "Cilium 与 eBPF 网络",
  ep20: "Istio 服务网格深入",
  ep21: "GitOps 控制循环",
  ep22: "策略、安全与供应链",
  ep23: "Kubernetes 可观测体系",
  ep24: "从集群到内部开发平台",
};

function phase(number) {
  return phaseInfo.find((item) => number <= item.max);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function concise(value) {
  return String(value).replace(/[，。；：].*$/, "");
}

const metadata = episodeCards.map((card) => {
  const p = phase(card.number);
  const number = String(card.number).padStart(2, "0");
  const shortTitle = coverTitles[card.id];
  const description =
    `${card.subtitle}。本集从“${card.beats[0]}”切入，重点讲清：${card.beats[1]}、${card.beats[3]}和${card.beats[5]}。实验验证：${card.experiment}。最后给出排障顺序、生产边界与源码阅读入口。`;
  const tags = ["Kubernetes", "K8s", "云原生", "DevOps", ...topicTags[card.id]];
  return {
    id: card.id,
    number: card.number,
    phase: p.name,
    accent: p.accent,
    soft: p.soft,
    title: `Kubernetes 进阶 ${number}｜${shortTitle}`,
    coverTitle: shortTitle,
    coverSubtitle: card.subtitle,
    description,
    dynamic: `Kubernetes 进阶 EP${number}：${shortTitle}`,
    tags,
    keywords: [concise(card.beats[1]), concise(card.beats[3]), concise(card.beats[8])],
    video: path.join(root, "series", card.id, "output", `kubernetes-advanced-${card.id}.mp4`),
    cover: path.join(coversDir, `${card.id}.jpg`),
  };
});

fs.writeFileSync(path.join(publishDir, "publish-metadata.json"), `${JSON.stringify(metadata, null, 2)}\n`);

const plan = [
  "# Kubernetes 进阶系列：B站发布计划",
  "",
  "## 发布设置",
  "",
  "- 发布方式：24 集分别投稿，严格按 EP01 到 EP24 顺序提交。",
  "- 目标合集：`Kubernetes 进阶：机制、扩展与云原生生态`（投稿完成后在创作中心归集）。",
  "- 分区：科技 / 计算机技术（分区 ID：231）。",
  "- 类型：自制；禁止转载。",
  "- 发布节奏：单线程上传；每集核验后等待 90 秒再提交下一集。",
  "- 封面：1920×1080 浅色技术杂志信息图，按四阶段使用不同强调色。",
  "- AI 生成声明：不添加。",
  "",
  "## 分集标题、摘要与文件",
  "",
  ...metadata.flatMap((item) => [
    `### EP${String(item.number).padStart(2, "0")} ${item.coverTitle}`,
    "",
    `- 标题：\`${item.title}\``,
    `- 摘要：${item.description.replace("\n\n", " ")}`,
    `- 标签：${item.tags.map((tag) => `\`${tag}\``).join("、")}`,
    `- 视频：\`${item.video}\``,
    `- 封面：\`${item.cover}\``,
    "",
  ]),
];
fs.writeFileSync(path.join(publishDir, "publish-plan.md"), `${plan.join("\n")}\n`);

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

for (const item of metadata) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  page.setDefaultNavigationTimeout(0);
  const keywordCards = item.keywords
    .map(
      (keyword, index) => `
        <div class="keyword">
          <small>0${index + 1}</small>
          <strong>${escapeHtml(keyword)}</strong>
        </div>`,
    )
    .join("");
  const html = `<!doctype html>
  <html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <style>
      *{box-sizing:border-box}
      html,body{margin:0;width:1920px;height:1080px;overflow:hidden}
      body{font-family:"PingFang SC","Hiragino Sans GB",sans-serif;color:#17232d;background:#edf2f4}
      .cover{position:relative;width:100%;height:100%;padding:70px 82px 66px;background:
        radial-gradient(circle at 88% 8%,${item.accent}20,transparent 28%),
        linear-gradient(135deg,#f6f8f9 0%,#eaf0f2 100%)}
      .cover:before{content:"";position:absolute;left:0;top:0;width:100%;height:14px;background:linear-gradient(90deg,${item.accent},#239a78,#d7a227)}
      .top{display:flex;justify-content:space-between;align-items:flex-start}
      .series{display:flex;align-items:center;gap:18px;color:#60717a;font-size:26px;letter-spacing:2px}
      .series i{display:block;width:62px;height:8px;background:${item.accent};border-radius:99px}
      .episode{padding:18px 24px;border-radius:16px;background:${item.accent};color:#fff;font-size:29px;font-weight:800;box-shadow:0 18px 40px ${item.accent}30}
      .content{display:grid;grid-template-columns:1.36fr .64fr;gap:66px;margin-top:66px}
      .brand{margin:0;color:#17232d;font-family:Georgia,"Times New Roman",serif;font-size:112px;line-height:.9;letter-spacing:-6px}
      .brand span{color:${item.accent}}
      h1{max-width:1160px;margin:44px 0 24px;font-size:76px;line-height:1.12;letter-spacing:-2px}
      .subtitle{max-width:1090px;color:#52636d;font-size:31px;line-height:1.55}
      .side{display:grid;gap:20px;align-content:center}
      .phase{padding:28px 32px;border-radius:22px;background:${item.soft};border:1px solid ${item.accent}40;box-shadow:0 17px 36px rgba(57,77,88,.08)}
      .phase small{display:block;color:${item.accent};font-size:18px;font-weight:800;letter-spacing:3px}
      .phase strong{display:block;margin-top:10px;font-size:38px}
      .keyword{display:grid;grid-template-columns:52px 1fr;align-items:center;min-height:105px;padding:18px 24px;border:1px solid #d4dfe2;border-radius:18px;background:rgba(255,255,255,.94);box-shadow:0 13px 30px rgba(57,77,88,.08)}
      .keyword small{color:${item.accent};font-size:21px;font-weight:800}
      .keyword strong{font-size:23px;line-height:1.28;overflow-wrap:anywhere;word-break:break-word}
      .footer{position:absolute;left:82px;right:82px;bottom:50px;display:flex;justify-content:space-between;align-items:center;color:#71818a;font-size:22px}
      .footer b{color:${item.accent};letter-spacing:2px}
    </style>
  </head>
  <body>
    <main class="cover">
      <div class="top">
        <div class="series"><i></i>KUBERNETES ADVANCED SERIES</div>
        <div class="episode">EP${String(item.number).padStart(2, "0")}</div>
      </div>
      <div class="content">
        <section>
          <h2 class="brand">Kubernetes<span>.</span></h2>
          <h1>${escapeHtml(item.coverTitle)}</h1>
          <div class="subtitle">${escapeHtml(item.coverSubtitle)}</div>
        </section>
        <aside class="side">
          <div class="phase"><small>CHAPTER</small><strong>${escapeHtml(item.phase)}</strong></div>
          ${keywordCards}
        </aside>
      </div>
      <div class="footer"><span>机制 · 扩展 · 生态 · 平台工程</span><b>K8S / CLOUD NATIVE</b></div>
    </main>
  </body>
  </html>`;
  await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 0 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: item.cover, type: "jpeg", quality: 94 });
  await page.close();
  console.log(`${item.id.toUpperCase()} cover ready`);
}

await browser.close();
console.log(path.join(publishDir, "publish-plan.md"));
