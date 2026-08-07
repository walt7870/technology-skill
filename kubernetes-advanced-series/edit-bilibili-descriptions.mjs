import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const metadata = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-metadata.json"), "utf8"));
const state = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-state.json"), "utf8"));
const wrapper = "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct";
const cookiesFile = "/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json";
const cookieData = JSON.parse(fs.readFileSync(cookiesFile, "utf8"));
const cookies = Object.fromEntries(cookieData.cookie_info.cookies.map((cookie) => [cookie.name, cookie.value]));
const csrf = cookies.bili_jct;
const cookieHeader = Object.entries(cookies)
  .map(([name, value]) => `${name}=${value}`)
  .join("; ");
const selected = new Set(process.argv.slice(2));

if (!csrf) throw new Error("Missing bili_jct");

function show(bvid) {
  const result = spawnSync(wrapper, ["-u", cookiesFile, "show", bvid], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return JSON.parse(result.stdout);
}

for (const item of metadata) {
  if (selected.size && !selected.has(item.id)) continue;
  const entry = state.items[item.id];
  if (!entry?.bvid) continue;

  const detail = show(entry.bvid);
  const archive = detail.archive;
  const payload = {
    aid: archive.aid,
    copyright: archive.copyright,
    source: archive.source ?? "",
    tid: archive.tid,
    cover: String(archive.cover ?? "").replace(/^http:/, ""),
    title: item.title,
    desc_format_id: 0,
    desc: item.description,
    desc_v2: [{ raw_text: item.description, biz_id: "", type: 1 }],
    dynamic: item.dynamic,
    subtitle: { open: 0, lan: "" },
    tag: item.tags.join(","),
    videos: detail.videos.map((video) => ({
      title: video.title,
      filename: video.filename,
      desc: video.desc ?? "",
    })),
    dtime: null,
    dolby: archive.dolby ?? 0,
    hires: archive.hires ?? 0,
    no_reprint: 1,
    is_only_self: 0,
    charging_pay: 0,
  };

  const response = await fetch(`https://member.bilibili.com/x/vu/web/edit?csrf=${encodeURIComponent(csrf)}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie: cookieHeader,
      origin: "https://member.bilibili.com",
      referer: "https://member.bilibili.com/platform/upload-manager/article",
      "user-agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/138 Safari/537.36",
    },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (result.code !== 0) throw new Error(`${item.id.toUpperCase()} edit failed: ${JSON.stringify(result)}`);

  await new Promise((resolve) => setTimeout(resolve, 2_000));
  const verified = show(entry.bvid);
  if (verified.archive.desc !== item.description) {
    throw new Error(`${item.id.toUpperCase()} description verification failed`);
  }
  console.log(`${item.id.toUpperCase()} description updated (${item.description.length} chars)`);
}
