import fs from "node:fs";
import path from "node:path";
import { episodeCards } from "./episode-cards.mjs";

const root = process.cwd();
const out = path.join(root, "production-cards");
fs.mkdirSync(out, { recursive: true });

const phases = [
  [1, 5, "第一阶段：运行机制"],
  [6, 11, "第二阶段：生产数据面与版本治理"],
  [12, 17, "第三阶段：CRD 与 Operator"],
  [18, 24, "第四阶段：生态与平台化"],
];

function phaseOf(number) { return phases.find(([a, b]) => number >= a && number <= b)?.[2]; }
function timing(index) {
  const start = index === 0 ? 0 : 35 + (index - 1) * 55;
  const end = index === 0 ? 35 : start + 55;
  const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return `${clock(start)}–${clock(end)}`;
}

for (const ep of episodeCards) {
  const beats = ep.beats.map((beat, index) => `| ${timing(index)} | ${String(index + 1).padStart(2, "0")} | ${beat} | 结论、机制图、证据或边界 |`).join("\n");
  const flow = ep.beats.slice(1, 8).join(" → ");
  const markdown = `# ${ep.id.toUpperCase()}｜${ep.title}\n\n> ${phaseOf(ep.number)}｜目标时长 8–12 分钟｜前置：Pod、Deployment、Service 基础\n\n## 本集承诺\n\n- 真实工程问题：围绕“${ep.beats[0]}”建立问题。\n- 核心判断：${ep.subtitle}\n- 完整流：${flow}\n- 实验：${ep.experiment}\n- 源码边界：${ep.sourceHint}\n\n## 语义时间轴\n\n| 时间 | 场景 | 叙事任务 | 画面必须交付 |\n|---|---:|---|---|\n${beats}\n\n## 主图规格\n\n- 左侧保持本集 9 个语义锚点，当前锚点高亮。\n- 右侧只放一张主关系图；节点名称必须与旁白术语一致。\n- 箭头区分控制流、数据流与状态回写；失败路径使用珊瑚红。\n- 底部证据栏显示命令、Conditions、Events、指标或兼容边界。\n\n## 实验与证据\n\n1. 在固定版本的 Kind 集群中执行：${ep.experiment}\n2. 实验前保存对象 YAML 与组件版本；实验中记录 Events、Conditions 和关键日志。\n3. 注入一个失败并记录“期望、实际、控制器动作、恢复条件”四列证据。\n4. 文章保留完整命令、YAML、输出片段与环境清理步骤；视频只解释证据如何支持结论。\n\n## 生产故障脚本\n\n- 症状：从用户可见现象开始，不提前透露根因。\n- 定位：沿“${flow}”逐层缩小。\n- 根因：明确是控制面、数据面、扩展组件还是外部依赖。\n- 恢复：区分临时止血、永久修复和回滚边界。\n- 复盘：补充能更早发现问题的指标、策略或演练。\n\n## 适用与不适用\n\n- 适用：需要理解机制、建立生产排障证据或做平台选型的团队。\n- 不适用：只需要复制 YAML 完成一次部署的入门场景。\n- 选型规则：先证明问题存在，再引入复杂扩展；把控制面同步依赖视为高风险。\n\n## 源码阅读提示\n\n${ep.sourceHint}。当前集只定位组件、模块职责、处理流程和关键数据结构；函数级调用链进入后续源码系列。\n\n## 完成定义\n\n- [ ] 旁白真实时长 8–12 分钟。\n- [ ] 主图、控制/数据流、实验、故障与边界完整。\n- [ ] 版本信息进入独立附录，正文不硬编码易变状态。\n- [ ] HyperFrames 严格检查与 22 点抽样均为 0 问题。\n- [ ] 成片通过黑帧、冻帧、音轨、字幕和抽帧检查。\n`;
  fs.writeFileSync(path.join(out, `${ep.id}.md`), markdown);
}

console.log(`generated ${episodeCards.length} production cards in ${out}`);
