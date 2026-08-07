import { episodeCards } from "./episode-cards.mjs";
import { episodeFacts } from "./episode-facts.mjs";
import { sampleById } from "./series-data-samples.mjs";

const accents = ["#326CE5", "#49C17D", "#F2C14E", "#9B7AE8"];
const labels = ["真实问题", "机制入口", "关键语义", "完整链路", "组件边界", "异常路径", "工程证据", "实验闭环", "生产判断"];

function phase(number) {
  if (number <= 5) return { chapter: `运行机制 · ${String(number).padStart(2, "0")}`, accent: accents[0] };
  if (number <= 11) return { chapter: `数据面与版本 · ${String(number).padStart(2, "0")}`, accent: accents[1] };
  if (number <= 17) return { chapter: `CRD 与 Operator · ${String(number).padStart(2, "0")}`, accent: accents[3] };
  return { chapter: `生态与平台 · ${String(number).padStart(2, "0")}`, accent: accents[2] };
}

function visualFor(card, index) {
  const prev = card.beats[Math.max(0, index - 1)];
  const current = card.beats[index];
  const next = card.beats[Math.min(card.beats.length - 1, index + 1)];
  if (index === 0) return { type: "compare", left: { title: "表面现象", rows: [current, "先不要直接重启", "先确认失败阶段"] }, right: { title: "证据驱动", rows: ["期望状态", "实际状态", "负责的控制环"] } };
  if (index === 3) return { type: "flow", nodes: card.beats.slice(1, 6).map((x) => x.replace(/[，。].*$/, "")), highlights: [0, 1, 2, 3, 4] };
  if (index === 4) return { type: "compare", left: { title: "上游责任", rows: [prev, "输入与触发", "同步边界"] }, right: { title: "下游责任", rows: [next, "执行与回写", "异步边界"] } };
  if (index === 7) return { type: "terminal", commands: [card.experiment, "kubectl get events --sort-by=.lastTimestamp", "kubectl get <resource> -o yaml", "# 保存失败前 / 失败中 / 恢复后证据"] };
  if (index === 8) return { type: "ladder", steps: card.beats.slice(-4).map((x) => x.replace(/[，。].*$/, "")) };
  if (index % 2 === 0) return { type: "stack", layers: [prev, current, next, "状态 / Events / 指标"], accentIndex: 1 };
  return { type: "flow", nodes: [prev, current, next].map((x) => x.replace(/[，。].*$/, "")), highlights: [1] };
}

function narrationFor(card, facts, index) {
  const fact = facts[index];
  const prev = card.beats[Math.max(0, index - 1)];
  const next = card.beats[Math.min(card.beats.length - 1, index + 1)];
  const patterns = [
    `这一集先从一个真实工程问题开始：${card.beats[0]}。${fact} 先不要急着套命令或更换组件，我们要把用户看到的现象，映射到期望状态、实际状态和负责修正偏差的控制环。后面每个阶段都回答三个问题：谁写入事实，谁观察变化，失败时留下什么证据。`,
    `第一步看机制入口，也就是“${card.beats[1]}”。${fact} 它承接上游的“${prev}”，并为下游的“${next}”提供输入。生产排障不能把这一层和后续异步结果混成一个成功或失败，否则会在错误组件上浪费时间。`,
    `接着明确关键语义：“${card.beats[2]}”。${fact} 这里最重要的是区分对象记录、控制器观察和真实副作用。对象字段、Conditions、Events 与日志回答的是不同问题，只有把它们放回时间顺序，才能判断系统仍在收敛还是已经停滞。`,
    `现在把“${card.beats[3]}”放进完整链路。${fact} 一条请求或状态变化从上游进入，经过本层转换，再由下游继续处理；每个箭头都可能是 API 写入、缓存传播、节点执行或数据包转发。画图时必须标出同步边界与异步边界，因为它们决定错误返回给谁。`,
    `第五个场景用“${card.beats[4]}”划清组件责任。${fact} 上游完成自己的职责，并不保证下游已经完成；下游失败也不应该让上游无限阻塞。工程上要为每一层定义输入、输出、重试主体和可观察状态，这样系统才能在局部故障后继续恢复。`,
    `随后进入异常路径：“${card.beats[5]}”。${fact} 真实生产环境会出现超时、重复、陈旧状态和并发修改。判断一个机制是否可靠，不能只看理想路径，而要验证失败发生在动作之前、动作之后和状态回写之前时，下一轮是否仍能安全继续。`,
    `第七部分聚焦“${card.beats[6]}”以及可运营证据。${fact} 建议同时保存对象版本、Conditions、Events、关键指标和组件日志，并使用同一时间范围关联。只有单条日志而没有对象前后状态，往往无法证明根因；只有指标而没有控制链，也只能看到症状。`,
    `接下来把“${card.beats[7]}”放进实验。${fact} 本集实验是：${card.experiment}。实验必须包含正常基线、一次可控故障和恢复阶段，并固定组件版本。目标不是截图证明命令跑过，而是让每个状态变化都能对应到一个明确组件和一次明确决策。`,
    `最后用“${card.beats[8]}”形成生产判断。${fact} 适用条件是问题规模和团队能力确实需要这套机制；不适用条件是复杂度大于收益，或关键依赖没有高可用与回退方案。源码阅读只定位到 ${card.sourceHint}，函数级调用链留给后续源码系列。`,
  ];
  return `${patterns[index]} 验证这一段时，还要记录本层输入、输出和等待时间，避免只凭最终结果判断。`;
}

function generatedEpisode(card) {
  const facts = episodeFacts[card.id];
  if (!facts || facts.length !== 9) throw new Error(`${card.id} facts must contain 9 entries`);
  const p = phase(card.number);
  const scenes = card.beats.map((beat, index) => ({
    key: `beat-${index + 1}`, label: labels[index], title: beat, summary: facts[index], narration: narrationFor(card, facts, index), visual: visualFor(card, index), evidence: index === 7 ? `实验：${card.experiment}` : facts[index],
  }));
  scenes.splice(8, 0,
    { key: "failure", label: "故障复盘", title: "把理想路径翻转成故障树", summary: "在动作前、动作后、状态回写前分别注入失败，验证系统是否仍可恢复。", narration: `本集的故障复盘不只准备一个标准答案。围绕“${card.beats[5]}”，分别在上游输入错误、核心组件不可用、下游执行失败和状态回写冲突四个位置注入故障。每次记录用户症状、对象差异、Events、队列或数据面指标，再判断临时止血和永久修复是否相同。如果重启能暂时恢复，也要继续解释为什么偏差会再次出现。然后把故障持续时间分成发现、隔离、恢复和重新收敛四段，确认哪一段消耗了主要错误预算。最后反问：如果同一故障发生在发布窗口、节点容量不足或另一个可用区同时异常时，现有恢复动作是否仍然安全。复盘结论必须能转化成监控、演练或配置变更，而不只是写一句加强观察。`, visual: { type: "compare", left: { title: "故障位置", rows: ["动作之前", "副作用之后", "状态回写之前"] }, right: { title: "恢复证明", rows: ["重试不重复副作用", "状态最终可解释", "依赖恢复后自动收敛"] } }, evidence: "故障树：输入 → 控制/数据面 → 外部依赖 → 状态反馈。" },
    { key: "boundary", label: "选型边界", title: "先证明问题，再承担复杂度", summary: "高级能力的收益必须覆盖版本、依赖、升级、回退与值班成本。", narration: `最后补一条选型边界。${card.subtitle} 并不意味着所有集群都要引入最复杂的实现。决策时先写清当前故障、规模或治理缺口，再比较内置能力、较简单方案和完整生态组件。对任何进入 API 同步路径、节点数据面或外部资源生命周期的扩展，都要准备兼容矩阵、灰度验证、监控指标和回退步骤。这样技术先进性才会转化为可运营能力。评审材料还要写清谁负责升级，谁在夜间接收告警，依赖停止维护时怎样迁移，以及混跑期允许多长。一个方案只有在常态成本、故障成本和退出成本都能被团队承担时，才真正适合生产。上线后的第一个验收指标，应当直接对应最初写下的问题和 SLO。`, visual: { type: "stack", layers: ["问题与 SLO", "机制收益", "故障半径", "升级与回退成本"], accentIndex: 0 }, evidence: `源码边界：${card.sourceHint}` },
  );
  return { id: card.id, title: card.title, shortTitle: card.title.replace("Kubernetes ", ""), chapter: p.chapter, accent: p.accent, durationTarget: "8–12 分钟", scenes };
}

export const episodes = episodeCards.map((card) => sampleById.get(card.id) ?? generatedEpisode(card));
export const episodeById = new Map(episodes.map((episode) => [episode.id, episode]));
