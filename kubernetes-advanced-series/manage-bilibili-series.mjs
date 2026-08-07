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
const mid = cookies.DedeUserID;
const cookieHeader = Object.entries(cookies)
  .map(([name, value]) => `${name}=${value}`)
  .join("; ");
const seriesTitle = "Kubernetes 进阶：机制、扩展与云原生生态";
const seriesDesc =
  "24 集系统讲解 Kubernetes 运行机制、生产数据面、版本治理、CRD、Operator、Gateway API、Cilium、Istio、GitOps、安全、可观测与平台工程。";
const headers = {
  cookie: cookieHeader,
  origin: "https://space.bilibili.com",
  referer: `https://space.bilibili.com/${mid}`,
  "user-agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/138 Safari/537.36",
};

if (!csrf || !mid) throw new Error("Bilibili cookies are missing bili_jct or DedeUserID");

const expectedAids = metadata.map((item) => state.items[item.id]?.aid);
if (expectedAids.some((aid) => !aid)) throw new Error("publish state is missing one or more episode aids");

async function getSeriesList() {
  const response = await fetch(
    `https://api.bilibili.com/x/polymer/web-space/seasons_series_list?mid=${encodeURIComponent(mid)}&page_num=1&page_size=20`,
    { headers },
  );
  const result = await response.json();
  if (result.code !== 0) throw new Error(`series list failed: ${JSON.stringify(result)}`);
  return result.data?.items_lists?.series_list ?? [];
}

async function getSeriesArchives(seriesId) {
  const query = new URLSearchParams({
    mid,
    series_id: String(seriesId),
    only_normal: "true",
    sort: "desc",
    pn: "1",
    ps: "30",
  });
  const response = await fetch(`https://api.bilibili.com/x/series/archives?${query}`, { headers });
  const result = await response.json();
  if (result.code !== 0) throw new Error(`series archives failed: ${JSON.stringify(result)}`);
  return result.data?.archives ?? [];
}

let seriesList = await getSeriesList();
let series = seriesList.find((item) => item.meta?.name === seriesTitle);
let seriesId = series?.meta?.series_id;

if (!seriesId) {
  const form = new FormData();
  form.set("mid", mid);
  form.set("name", seriesTitle);
  form.set("keywords", "Kubernetes,K8s,云原生,Operator,平台工程");
  form.set("description", seriesDesc);
  form.set("aids", expectedAids.join(","));

  const response = await fetch(
    `https://api.bilibili.com/x/series/series/createAndAddArchives?csrf=${encodeURIComponent(csrf)}`,
    {
      method: "POST",
      headers,
      body: form,
    },
  );
  const result = await response.json();
  if (result.code !== 0) throw new Error(`series create failed: ${JSON.stringify(result)}`);
  seriesId = result.data?.series_id;
  if (!seriesId) throw new Error(`series create returned no series_id: ${JSON.stringify(result)}`);
  console.log(`Video list created: ${seriesId}`);

  for (let attempt = 0; attempt < 10 && !series; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    seriesList = await getSeriesList();
    series = seriesList.find(
      (item) => item.meta?.series_id === seriesId || item.meta?.name === seriesTitle,
    );
  }
}

if (!series) throw new Error("video list was created but is not visible in the public series list");

const archives = await getSeriesArchives(seriesId);
const actualAids = new Set(archives.map((archive) => archive.aid));
const missing = expectedAids.filter((aid) => !actualAids.has(aid));
if (missing.length) throw new Error(`video list is missing aids: ${missing.join(", ")}`);
const actualOrder = archives.map((archive) => archive.aid);
if (actualOrder.some((aid, index) => aid !== expectedAids[index])) {
  throw new Error("video list episode order does not match EP01 through EP24");
}

state.series = {
  id: Number(seriesId),
  type: "视频列表",
  title: seriesTitle,
  episodeCount: archives.length,
  verifiedEpisodeCount: expectedAids.length,
  orderVerified: true,
  publicUrl: `https://space.bilibili.com/${mid}/lists/${seriesId}?type=series`,
  verifiedAt: new Date().toISOString(),
  formalSeasonUnavailable: {
    code: 20082,
    message: "您创建的合集个数太多了。",
  },
};
fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
console.log(`Video list verified: ${seriesId}, episodes=${archives.length}`);
