import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const metadata = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-metadata.json"), "utf8"));
const state = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-state.json"), "utf8"));

const rows = metadata.map((item) => {
  const entry = state.items[item.id] ?? {};
  const link = entry.bvid
    ? `[${entry.bvid}](https://www.bilibili.com/video/${entry.bvid})`
    : entry.submittedButUnverified
      ? "已提交，待核验"
      : "未发布";
  return `| EP${String(item.number).padStart(2, "0")} | ${item.coverTitle} | ${link} | ${entry.status ?? "—"} |`;
});

const collectionStatus = state.series
  ? `B 站正式合集创建受到账号数量上限限制（平台返回 20082）。已使用公开“视频列表”完成等价归档：

- 视频列表：[${state.series.title}](${state.series.publicUrl})
- 列表 ID：${state.series.id}
- 已核验分集：${state.series.verifiedEpisodeCount}/${metadata.length}
- 说明：视频列表不是创作中心的正式合集，但观众可按系列集中浏览。`
  : `B 站正式合集创建受到账号数量上限限制（平台返回 20082），没有删除或覆盖账号中的既有合集。24 集稿件均已独立发布，尚未建立替代视频列表。`;

const report = `# Kubernetes 进阶系列：B站发布记录

## 发布设置

- 总集数：24 集
- 投稿方式：逐集独立投稿，按 EP01 至 EP24 顺序处理
- 分区：科技 / 计算机技术
- 类型：自制；禁止转载
- 目标合集：Kubernetes 进阶：机制、扩展与云原生生态
- 标签：每集使用 Kubernetes、K8s、云原生、DevOps 与对应主题标签
- AI 生成声明：未添加
- 开始时间：${state.startedAt ?? "—"}
- 完成时间：${state.completedAt ?? "—"}

## 分集链接

| 集数 | 标题 | BV号 | 状态 |
| --- | --- | --- | --- |
${rows.join("\n")}

## 合集状态

${collectionStatus}
`;

fs.writeFileSync(path.join(root, "bilibili-publish-report.md"), report);
console.log(path.join(root, "bilibili-publish-report.md"));
