import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const metadata = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-metadata.json"), "utf8"));
const stateFile = path.join(publishDir, "publish-state.json");
const state = JSON.parse(fs.readFileSync(stateFile, "utf8"));
const cookieData = JSON.parse(
  fs.readFileSync("/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json", "utf8"),
);
const cookies = Object.fromEntries(cookieData.cookie_info.cookies.map((cookie) => [cookie.name, cookie.value]));
const csrf = cookies.bili_jct;
const cookieHeader = Object.entries(cookies)
  .map(([name, value]) => `${name}=${value}`)
  .join("; ");
const seasonTitle = "Kubernetes 进阶：机制、扩展与云原生生态";
const seasonDesc =
  "24 集系统讲解 Kubernetes 运行机制、生产数据面、版本治理、CRD、Operator、Gateway API、Cilium、Istio、GitOps、安全、可观测与平台工程。";
const headers = {
  cookie: cookieHeader,
  origin: "https://member.bilibili.com",
  referer: "https://member.bilibili.com/platform/upload-manager/season",
  "user-agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/138 Safari/537.36",
};

async function getSeasons() {
  const response = await fetch(
    "https://member.bilibili.com/x2/creative/web/seasons?pn=1&ps=30&order=ctime&sort=desc",
    { headers },
  );
  const result = await response.json();
  if (result.code !== 0) throw new Error(`season list failed: ${JSON.stringify(result)}`);
  return result.data.seasons ?? [];
}

let seasons = await getSeasons();
let entry = seasons.find((item) => item.season.title === seasonTitle);

if (!entry) {
  const form = new URLSearchParams({
    title: seasonTitle,
    desc: seasonDesc,
    cover: state.items.ep01.coverUrl,
    season_price: "0",
    csrf,
  });
  const response = await fetch("https://member.bilibili.com/x2/creative/web/season/add", {
    method: "POST",
    headers: { ...headers, "content-type": "application/x-www-form-urlencoded" },
    body: form,
  });
  const result = await response.json();
  if (result.code !== 0) throw new Error(`season create failed: ${JSON.stringify(result)}`);
  state.season = { id: result.data, title: seasonTitle, createdAt: new Date().toISOString() };
  fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
  console.log(`Season created: ${result.data}`);

  for (let attempt = 0; attempt < 10 && !entry; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    seasons = await getSeasons();
    entry = seasons.find((item) => item.season.id === result.data || item.season.title === seasonTitle);
  }
}

if (!entry) throw new Error("season was created but is not visible in season list");
const section = entry.sections?.sections?.[0];
if (!section) throw new Error("season has no default section");

const existingAids = new Set((entry.part_episodes ?? []).map((episode) => episode.aid));
const episodes = metadata
  .filter((item) => !existingAids.has(state.items[item.id].aid))
  .map((item) => ({
    title: `EP${String(item.number).padStart(2, "0")}｜${item.coverTitle}`,
    aid: state.items[item.id].aid,
    cid: state.items[item.id].cid,
    charging_pay: 0,
  }));

for (let index = 0; index < episodes.length; index += 10) {
  const batch = episodes.slice(index, index + 10);
  const response = await fetch(
    `https://member.bilibili.com/x2/creative/web/season/section/episodes/add?csrf=${encodeURIComponent(csrf)}`,
    {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ sectionId: section.id, episodes: batch }),
    },
  );
  const result = await response.json();
  if (result.code !== 0) throw new Error(`season episode add failed: ${JSON.stringify(result)}`);
  console.log(`Added ${batch.length} episodes`);
  await new Promise((resolve) => setTimeout(resolve, 1_500));
}

seasons = await getSeasons();
entry = seasons.find((item) => item.season.id === entry.season.id);
const actual = entry?.part_episodes ?? [];
const actualAids = new Set(actual.map((episode) => episode.aid));
const missing = metadata.filter((item) => !actualAids.has(state.items[item.id].aid));
if (missing.length) throw new Error(`season missing episodes: ${missing.map((item) => item.id).join(", ")}`);

state.season = {
  id: entry.season.id,
  title: entry.season.title,
  status: entry.season.state,
  reviewStatus: entry.checkin?.season_status,
  sectionId: section.id,
  episodeCount: actual.length,
  verifiedAt: new Date().toISOString(),
};
fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
console.log(`Season verified: ${entry.season.id}, episodes=${actual.length}, state=${entry.season.state}`);
