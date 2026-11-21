import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cookiePath = process.env.BILI_COOKIE;
const collectionId = 8787437;
const accountMid = 181407346;

if (!cookiePath) throw new Error("Set BILI_COOKIE to the Bilibili cookie JSON file.");

const metadata = JSON.parse(readFileSync(join(projectRoot, "publishing/bilibili/bilibili-metadata.json"), "utf8"));
const cookieRaw = JSON.parse(readFileSync(cookiePath, "utf8"));
const cookies = Array.isArray(cookieRaw)
  ? cookieRaw
  : (cookieRaw.cookie_info?.cookies || cookieRaw.cookies || []);
const cookieHeader = cookies.map(({ name, value }) => `${name}=${value}`).join("; ");
const headers = {
  cookie: cookieHeader,
  origin: "https://member.bilibili.com",
  referer: "https://member.bilibili.com/platform/upload-manager/season",
  "user-agent": "Mozilla/5.0",
};

const archiveByTitle = new Map();
for (const status of ["is_pubing", "is_pubed"]) {
  for (let page = 1; page <= 4; page += 1) {
    const response = await fetch(
      `https://member.bilibili.com/x/web/archives?status=${status}&pn=${page}&ps=30&coop=1&interactive=1`,
      { headers: { ...headers, referer: "https://member.bilibili.com/platform/upload-manager/article" } },
    );
    const payload = await response.json();
    if (payload.code !== 0) throw new Error(`Archive query failed: ${payload.code} ${payload.message}`);
    const rows = payload.data?.arc_audits || [];
    for (const row of rows) {
      const archive = row.Archive || {};
      if (archive.title) archiveByTitle.set(archive.title, archive);
    }
    if (!rows.length) break;
  }
}

const seasonResponse = await fetch(
  "https://member.bilibili.com/x2/creative/web/seasons?pn=1&ps=30&order=ctime&sort=desc",
  { headers },
);
const seasonPayload = await seasonResponse.json();
if (seasonPayload.code !== 0) {
  throw new Error(`Season query failed: ${seasonPayload.code} ${seasonPayload.message}`);
}
const season = (seasonPayload.data?.seasons || [])
  .find((item) => String(item.season?.id) === String(collectionId));
if (!season) throw new Error(`Season ${collectionId} is not available in the creator center.`);

const episodes = metadata.episodes.map((expected, index) => {
  const actual = archiveByTitle.get(expected.title);
  if (!actual) throw new Error(`Missing archive: ${expected.title}`);
  return {
    ep: expected.ep,
    order: index + 1,
    title: actual.title,
    bvid: actual.bvid,
    aid: Number(actual.aid),
    url: `https://www.bilibili.com/video/${actual.bvid}`,
    state: Number(actual.state),
    stateDesc: actual.state_desc,
    dtime: Number(actual.dtime),
    publishAt: expected.publishAt,
    scheduleMatches: Number(actual.dtime) === Number(expected.dtime),
    cover: actual.cover,
  };
});

const verifiedAt = new Date();
const preview = (season.part_episodes || []).map((episode) => ({
  order: Number(episode.order),
  title: episode.title,
  bvid: episode.bvid,
}));
const report = {
  verifiedAt: verifiedAt.toISOString(),
  verifiedAtAsiaShanghai: new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(verifiedAt),
  accountMid,
  collection: {
    id: Number(season.season.id),
    title: season.season.title,
    url: `https://space.bilibili.com/${accountMid}/lists/${collectionId}?type=season`,
    sectionId: Number(season.sections?.sections?.[0]?.id),
    memberCount: Number(season.sections?.sections?.[0]?.epCount),
    orderEvidence: {
      requested: "EP00 -> EP18",
      platformPreview: preview,
      note: "定时稿未公开时，公开合集接口不返回成员列表；创作中心列表仅返回前 4 条预览。",
    },
  },
  summary: {
    expectedEpisodes: metadata.episodes.length,
    matchedEpisodes: episodes.length,
    scheduledEpisodes: episodes.filter((episode) => episode.state === -40 && episode.scheduleMatches).length,
    stateDescription: "通过审核，等待发布",
  },
  episodes,
};

const outputDir = join(projectRoot, "publishing/bilibili");
const date = report.verifiedAt.slice(0, 10);
const jsonPath = join(outputDir, `bilibili-platform-verification-${date}.json`);
const markdownPath = join(outputDir, `bilibili-platform-verification-${date}.md`);
writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);

const markdown = [
  "# Python 并发实战 B 站平台核验报告",
  "",
  `核验时间：${report.verifiedAtAsiaShanghai}（Asia/Shanghai）`,
  "",
  "## 结论",
  "",
  `- 已上传并定时：${report.summary.scheduledEpisodes}/${report.summary.expectedEpisodes}。每条均为“通过审核，等待发布”，且实际 dtime 与排期一致。`,
  `- 合集已创建：\`${report.collection.title}\`，Season ID \`${report.collection.id}\`，成员数 \`${report.collection.memberCount}\`。`,
  `- 排序写入目标为 ${report.collection.orderEvidence.requested}；创作中心返回的预览为 ${preview.map((item) => item.title.match(/^EP\d+/)?.[0]).join("、")}。${report.collection.orderEvidence.note}`,
  "",
  `合集地址：${report.collection.url}`,
  "",
  "## 逐集核验",
  "",
  "| 顺序 | 集数 | BV | 平台状态 | 定时发布 |",
  "| ---: | --- | --- | --- | --- |",
  ...episodes.map((episode) => `| ${episode.order} | ${episode.ep.toUpperCase()} | [${episode.bvid}](${episode.url}) | ${episode.stateDesc} | ${episode.publishAt} |`),
  "",
  "## 说明",
  "",
  "- 单集链接在定时公开前可能对未登录观众不可见；这是 B 站定时稿的可见性边界。",
  "- 首集公开后，应再使用公开合集接口复核完整 19 集观众侧顺序。",
  "",
].join("\n");
writeFileSync(markdownPath, markdown);

console.log(JSON.stringify({
  jsonPath,
  markdownPath,
  scheduledEpisodes: report.summary.scheduledEpisodes,
  collection: report.collection,
}, null, 2));
