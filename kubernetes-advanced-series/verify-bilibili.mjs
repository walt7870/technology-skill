import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const metadata = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-metadata.json"), "utf8"));
const stateFile = path.join(publishDir, "publish-state.json");
const state = JSON.parse(fs.readFileSync(stateFile, "utf8"));
const wrapper = "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct";
const cookies = "/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json";
const failures = [];

for (const item of metadata) {
  const entry = state.items[item.id];
  if (!entry?.bvid) {
    failures.push(`${item.id}: missing bvid`);
    continue;
  }
  const result = spawnSync(wrapper, ["-u", cookies, "show", entry.bvid], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (result.status !== 0) {
    failures.push(`${item.id}: show failed`);
    continue;
  }
  const detail = JSON.parse(result.stdout);
  const archive = detail.archive;
  const checks = {
    title: archive.title === item.title,
    description: archive.desc === item.description,
    tags: archive.tag === item.tags.join(","),
    category: archive.tid === 231,
    copyright: archive.copyright === 1,
    noReprint: archive.no_reprint === 1,
    cover: Boolean(archive.cover),
    video: detail.videos.length === 1 && detail.videos[0].fail_code === 0,
  };
  for (const [name, ok] of Object.entries(checks)) {
    if (!ok) failures.push(`${item.id}: ${name} mismatch`);
  }
  state.items[item.id] = {
    ...entry,
    status: archive.state_desc,
    aid: archive.aid,
    cid: detail.videos[0]?.cid,
    coverUrl: archive.cover,
    duration: archive.duration,
    verifiedAt: new Date().toISOString(),
    metadataVerified: Object.values(checks).every(Boolean),
  };
  console.log(`${item.id.toUpperCase()} ${entry.bvid} ${archive.state_desc} metadata=${state.items[item.id].metadataVerified ? "OK" : "FAIL"}`);
}

fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("24 集 B站稿件元数据全部通过。");
