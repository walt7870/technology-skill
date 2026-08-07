import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve("work/rocketmq_deep_5min_series");

const css = String.raw`
* { box-sizing: border-box; }
html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #101411; color: #f2eee4; font-family: sans-serif; }
.mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
#root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #101411; }
.grid { position: absolute; inset: 0; opacity: .20; background-image: linear-gradient(rgba(242,238,228,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(242,238,228,.08) 1px, transparent 1px); background-size: 80px 80px; }
.glow { position: absolute; width: 780px; height: 780px; border-radius: 50%; filter: blur(96px); opacity: .18; }
.g1 { left: -280px; bottom: -300px; background: #E7B75F; }
.g2 { right: -250px; top: -290px; background: #7AA7C7; }
.meta { position: absolute; left: 72px; right: 72px; top: 48px; height: 52px; display: flex; align-items: center; justify-content: space-between; color: #b9b3a7; font-size: 23px; z-index: 50; }
.meta b { color: #f2eee4; font-weight: 900; }
.scene { position: absolute; inset: 0; padding: 132px 82px 78px; opacity: 0; filter: blur(14px); }
#s1 { opacity: 1; filter: blur(0); }
.scene-content { width: 100%; height: 100%; display: grid; grid-template-columns: .92fr 1.08fr; gap: 58px; align-items: stretch; }
.copy { display: flex; flex-direction: column; justify-content: center; gap: 24px; min-width: 0; }
.eyebrow { color: #E7B75F; font-size: 26px; font-weight: 900; letter-spacing: 0; }
h1 { margin: 0; max-width: 840px; font-size: 74px; line-height: 1.10; letter-spacing: 0; font-weight: 900; }
.lead { margin: 0; max-width: 810px; color: #d8d1c4; font-size: 30px; line-height: 1.48; font-weight: 360; }
.stage { position: relative; min-height: 760px; padding: 54px; border: 3px solid rgba(242,238,228,.14); background: rgba(24,32,28,.78); overflow: hidden; }
.stage::after { content: ""; position: absolute; inset: 20px; border: 1px solid rgba(242,238,228,.08); pointer-events: none; }
.viz { position: relative; z-index: 2; width: 100%; height: 100%; min-height: 630px; display: flex; align-items: center; justify-content: center; }
.flow { gap: 10px; padding: 0 30px; }
.flow .node { min-width: 126px; max-width: 170px; min-height: 78px; padding: 12px 12px; font-size: 18px; }
.flow .node .sub { font-size: 16px; }
.flow .arrow { flex: 0 0 30px; }
.node { min-width: 150px; max-width: 220px; min-height: 84px; padding: 14px 16px; border: 2px solid rgba(242,238,228,.18); background: #202822; display: flex; flex-direction: column; gap: 7px; align-items: center; justify-content: center; text-align: center; font-size: 20px; line-height: 1.22; font-weight: 850; overflow-wrap: anywhere; }
.node > span:first-child { white-space: nowrap; }
.node .sub { color: #b9b3a7; font-size: 18px; font-weight: 720; }
.node.green { border-color: rgba(121,210,140,.72); }
.node.amber { border-color: rgba(231,183,95,.72); }
.node.blue { border-color: rgba(122,167,199,.72); }
.node.red { border-color: rgba(242,92,59,.72); }
.arrow { flex: 0 0 38px; height: 4px; background: #79d28c; position: relative; }
.arrow::after { content: ""; position: absolute; right: -2px; top: -8px; border-left: 15px solid #79d28c; border-top: 10px solid transparent; border-bottom: 10px solid transparent; }
.grid-viz { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-content: center; }
.grid-viz.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.card { min-height: 140px; padding: 22px; border: 2px solid rgba(242,238,228,.16); background: #202822; display: flex; flex-direction: column; justify-content: center; gap: 10px; }
.card strong { color: #79d28c; font-size: 27px; line-height: 1.18; overflow-wrap: anywhere; }
.card span { color: #d8d1c4; font-size: 22px; line-height: 1.34; }
.compare { flex-direction: column; gap: 16px; align-items: stretch; padding: 26px 46px; }
.compare-head, .compare-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.compare-head div { height: 58px; display: flex; align-items: center; justify-content: center; background: #E7B75F; color: #101411; font-size: 25px; font-weight: 900; }
.compare-cell { min-height: 82px; padding: 18px 20px; display: flex; align-items: center; justify-content: center; text-align: center; background: #202822; border: 2px solid rgba(242,238,228,.16); color: #d8d1c4; font-size: 23px; line-height: 1.32; }
.storage { flex-direction: column; gap: 16px; align-items: stretch; padding: 40px 82px; }
.layer { min-height: 76px; padding: 16px 22px; display: grid; grid-template-columns: 210px 1fr; gap: 18px; align-items: center; background: #202822; border: 2px solid rgba(242,238,228,.16); }
.layer strong { color: #E7B75F; font-size: 24px; }
.layer span { color: #d8d1c4; font-size: 22px; line-height: 1.33; }
audio { display: none; }
`;

const colors = ["green", "amber", "blue", "red"];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function splitPair(value) {
  const [head, ...rest] = String(value).split("::");
  return [head, rest.join("::") || ""];
}

function renderViz(scene) {
  if (scene.kind === "flow") {
    return `<div class="viz flow">${scene.items.map((item, index) => {
      const [head, sub] = splitPair(item);
      const node = `<div class="node ${colors[index % colors.length]}"><span>${esc(head)}</span>${sub ? `<span class="sub">${esc(sub)}</span>` : ""}</div>`;
      return index < scene.items.length - 1 ? `${node}<div class="arrow"></div>` : node;
    }).join("")}</div>`;
  }
  if (scene.kind === "compare") {
    return `<div class="viz compare"><div class="compare-head"><div>${esc(scene.left)}</div><div>${esc(scene.right)}</div></div>${scene.items.map((item) => {
      const [l, r] = splitPair(item);
      return `<div class="compare-row"><div class="compare-cell">${esc(l)}</div><div class="compare-cell">${esc(r)}</div></div>`;
    }).join("")}</div>`;
  }
  if (scene.kind === "storage") {
    return `<div class="viz storage">${scene.items.map((item) => {
      const [head, desc] = splitPair(item);
      return `<div class="layer"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
    }).join("")}</div>`;
  }
  const cols = scene.items.length >= 5 ? " three" : "";
  return `<div class="viz grid-viz${cols}">${scene.items.map((item) => {
    const [head, desc] = splitPair(item);
    return `<div class="card"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
  }).join("")}</div>`;
}

function probeAudioDuration(file) {
  if (!fs.existsSync(file)) return null;
  try {
    const raw = execFileSync("ffprobe", [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=nk=1:nw=1",
      file,
    ], { encoding: "utf8" }).trim();
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

const episodes = [
  {
    dir: "rocketmq-deep-ep01-architecture",
    label: "RocketMQ 深入原理 / 第01集",
    title: "整体架构为什么这样分层",
    theme: "从路由、存储到客户端直连",
    duration: 302,
    script: `这一集从全局架构开始，把 RocketMQ 为什么这样分层讲清楚。先看四个角色：NameServer、Broker、Producer 和 Consumer。很多人会把 NameServer 理解成一个很重的协调中心，其实它更像轻量路由目录。Broker 启动后把自己的 Topic、队列和地址信息注册到 NameServer，Producer 和 Consumer 定期从 NameServer 拉取路由，然后直接连接 Broker 发送和拉取消息。也就是说，消息的真正读写不经过 NameServer，NameServer 只参与发现路径，这样它自身可以做得很轻，多个 NameServer 之间也不需要强同步。

为什么要这样设计？核心原因是消息系统最怕控制面拖住数据面。如果所有发送和消费都要先经过一个中心节点，中心节点就会变成吞吐瓶颈，也会放大故障影响。RocketMQ 把路由发现和消息读写拆开，客户端拿到路由后直连 Broker，Broker 承担真正的网络请求、消息存储、索引派发、消费拉取、重试死信、定时投递和复制。这个边界很重要：NameServer 解决去哪找节点，Broker 解决消息怎么可靠存下来、怎么被消费。

再看 Producer。Producer 发送前会先拿 Topic 路由，路由里包含哪些 Broker 上有这个 Topic、每个 Broker 上有多少 MessageQueue。普通消息可以轮询选择队列，顺序消息会按业务 Key 固定到某个队列。发送失败时，Producer 会结合路由刷新、故障规避和重试策略寻找可用 Broker。这里能看出 RocketMQ 的设计倾向：客户端不是完全无脑的管道，它会承担一部分路由缓存、队列选择和失败恢复逻辑，从而减少中心组件压力。

Consumer 也是类似。PushConsumer 表面像服务端推送，底层仍然是客户端拉取加长轮询。Consumer 从 NameServer 获取路由，再和 Broker 建立拉取关系。Broker 如果立刻有消息就返回，没有消息就挂起请求，等新消息到达或超时再返回。这样比不停空轮询更省资源，也比纯定时拉取延迟更低。Consumer Group 内部再把 MessageQueue 分配给不同实例，形成并行消费。

这种架构的优势在业务消息场景里很明显。第一，路由发现简单，NameServer 容易水平部署，故障时影响范围有限。第二，Broker 专注存储和消费，能够围绕 CommitLog、ConsumeQueue、Page Cache 和刷盘复制做深度优化。第三，客户端直连 Broker，减少转发链路，发送和拉取消耗更可控。第四，业务消息能力可以集中沉淀在 Broker 侧，比如事务回查、延迟投递、重试和死信，而不是让每个业务系统自己重复实现。

当然，这种设计也有取舍。NameServer 多节点之间不做强一致同步，就意味着客户端看到的路由可能存在短暂滞后。Broker 刚下线、Topic 刚扩容、队列刚变化时，客户端需要靠定期刷新和失败重试逐步收敛。这个取舍不是缺陷，而是把强一致控制面的复杂度换成更简单的路由模型和更高的数据面吞吐。只要客户端重试、超时、路由刷新配置合理，短暂不一致可以被工程机制吸收。

和 Kafka 对比会更清楚。Kafka 的元数据更多围绕 Broker 和 Controller 体系展开，Partition Leader、ISR、高水位这些概念和日志复制强绑定。RocketMQ 则把路由发现单独抽成 NameServer，把业务消息能力更多放在 Broker 和客户端协议里。两者都可以做高吞吐消息系统，但默认思路不同：Kafka 更像分布式日志平台，RocketMQ 更像面向业务流程的可靠消息系统。

最后落到容量和并发。讨论 RocketMQ 能承受多少并发，不能只问几台机器能跑多少 TPS。架构层先看数据面是否被中心节点卡住；RocketMQ 的发送和消费直连 Broker，所以容量主要从 Broker 数量、每个 Topic 的 MessageQueue 数、消息大小、刷盘策略、复制模式、网络带宽、磁盘能力和客户端并发来推。NameServer 通常不是吞吐瓶颈，Broker 才是容量评估核心。理解这条边界，后面看存储、消费和高可用就不会散。`,
    scenes: [
      ["开场", "四个角色先分清", "NameServer 管路由，Broker 管数据，Producer 和 Consumer 直连 Broker。", "flow", ["NameServer::路由目录", "Producer::发送", "Broker::存储读写", "Consumer::拉取"]],
      ["路由", "NameServer 是轻量目录", "Broker 注册路由，客户端拉取路由，消息读写不经过 NameServer。", "storage", ["Broker 注册::Topic、队列、地址", "客户端拉取::缓存路由表", "数据面直连::发送和消费走 Broker"]],
      ["边界", "控制面不能拖住数据面", "路由发现和消息读写拆开，避免中心节点成为吞吐瓶颈。", "compare", ["中心化转发::路由发现 + 直连", "路径更长::数据面更短", "中心压力大::Broker 承担数据面", "故障放大::客户端重试收敛"], "重控制面", "RocketMQ"],
      ["Broker", "Broker 才是核心工作节点", "网络请求、CommitLog、索引派发、重试、定时和复制都集中在 Broker。", "grid", ["请求处理::发送与拉取", "存储内核::CommitLog", "消费视图::ConsumeQueue", "高级能力::事务定时"]],
      ["Producer", "发送端不只是管道", "Producer 缓存路由、选择队列、处理失败和重试。", "flow", ["拉取路由", "选择队列", "发送 Broker", "失败重试"]],
      ["Consumer", "Push 背后仍是拉取", "Consumer 通过长轮询降低空转，同时保持较低消费延迟。", "flow", ["拉取请求", "Broker 挂起", "新消息/超时", "返回处理"]],
      ["优势", "业务能力沉到 Broker", "事务、定时、重试、死信这些能力由消息系统统一承载。", "grid", ["事务回查::补本地状态", "定时投递::未来触发", "重试死信::失败隔离", "消息轨迹::排查链路"]],
      ["取舍", "路由可能短暂滞后", "多 NameServer 简化部署，也要求客户端靠刷新和重试收敛。", "grid", ["优点::简单、轻量、易扩展", "代价::短暂路由滞后", "补偿::超时、重试、刷新", "边界::不承载消息读写"]],
      ["对比", "Kafka 与 RocketMQ 思路不同", "Kafka 更偏日志平台，RocketMQ 更偏业务消息流程。", "compare", ["Broker/Controller 元数据::NameServer 路由发现", "Partition 日志::MessageQueue + CommitLog", "日志流处理生态::业务消息能力", "高吞吐日志订阅::事务、定时、重试"], "Kafka", "RocketMQ"],
      ["容量", "并发主要看 Broker 数据面", "容量评估要看 Broker、队列数、消息大小、刷盘复制、网络磁盘和客户端并发。", "grid", ["Broker 数量::横向扩展", "MessageQueue::并行边界", "刷盘复制::可靠性成本", "压测指标::TPS、RT、堆积"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep02-topic-messagequeue",
    label: "RocketMQ 深入原理 / 第02集",
    title: "Topic、MessageQueue 与并发边界",
    theme: "业务分类、队列分配和局部顺序",
    duration: 305,
    script: `这一集深入 Topic 和 MessageQueue。很多人刚接触 RocketMQ 时，会把 Topic 直接理解成并发单位，觉得一个 Topic 越多消费者越能并发。这个说法只说对了一半。Topic 首先是业务分类，它表达这一类消息是什么，比如订单事件、支付结果、库存变更。真正决定并行、顺序、消费分配和位点记录的，是 Topic 下面的 MessageQueue。

先看 Topic 的职责。Topic 是生产和消费双方约定的语义边界，Producer 把某类业务消息发到 Topic，Consumer 订阅 Topic。它像一张业务标签，而不是一个实际线程池。一个 Topic 通常会在多个 Broker 上创建多个 MessageQueue，每个队列都是可被分配、可独立记录消费进度的逻辑单元。也就是说，Topic 决定消息归类，MessageQueue 决定这一类消息如何被并行处理。

MessageQueue 至少承担四个角色。第一，它是并行单位。一个 Consumer Group 里，同一时刻一个 MessageQueue 通常只分给一个消费者实例，所以队列数往往决定同组消费者的并行上限。第二，它是局部顺序边界。同一个队列里的消息有顺序，整个 Topic 里多个队列之间没有全局顺序。第三，它是重平衡单位。消费者实例增加或减少时，系统迁移的是队列归属。第四，它是位点维度，消费进度以 ConsumerGroup、Topic、MessageQueue 为组合来记录。

顺序消息可以把这个设计看得更清楚。比如同一个订单的创建、支付、发货、完成必须按顺序处理，发送端就要用订单号这类业务 Key，把同一订单路由到同一个 MessageQueue。消费端再按队列串行处理。这样能保证同一订单的局部顺序，但不能保证所有订单的全局顺序。全局顺序意味着整个 Topic 只有一个队列，吞吐会被主动压低，业务上通常也没有必要。

队列数量怎么规划？一个朴素方法是先从消费能力反推。假设单条消息平均处理二十毫秒，一个消费线程理想状态一秒能处理五十条。如果一个实例有十个线程，大概是五百条每秒。再考虑下游接口、数据库写入、失败重试和网络抖动，实际要打折。MessageQueue 数量至少要能支撑目标 Consumer 实例分配，否则实例再多也拿不到队列。比如同组有八个消费者实例，但 Topic 只有四个队列，最多只有四个实例真正消费。

但队列不是越多越好。队列多会带来更多路由元数据、更多 ConsumeQueue 文件、更多重平衡计算、更多位点记录，也会让故障恢复时的迁移更碎。队列过少，消费并行上限不够；队列过多，调度和运维成本上升。所以更合理的思路是：按峰值吞吐和未来扩容余量设置队列数，再结合 Broker 数量均匀分布。不要只为了看起来高并发，把队列数开到离谱。

和 Kafka 对比，RocketMQ 的 MessageQueue 与 Kafka 的 Partition 很像：都承担局部顺序、并行和消费进度边界。但 RocketMQ 的业务消息能力会更围绕队列展开，尤其是顺序消费、重试和死信这些场景。理解这个模型后，就能回答很多实践问题：为什么消费者数量超过队列数没有提升，为什么顺序消息吞吐会下降，为什么重平衡时可能出现短暂重复消费，以及为什么 Topic 规划其实是在规划未来容量。`,
    scenes: [
      ["开场", "Topic 不是并发单位", "Topic 表达业务分类，MessageQueue 才决定并行、顺序、位点和重平衡。", "flow", ["Topic::业务语义", "MessageQueue::并行边界", "ConsumerGroup::分配消费", "Offset::记录进度"]],
      ["Topic", "Topic 先解决分类问题", "Producer 和 Consumer 通过 Topic 约定消息类型，但它不直接等于处理线程。", "grid", ["订单事件::业务类别", "支付结果::订阅约定", "库存变更::消息语义", "不是线程池::不决定并行"]],
      ["队列", "MessageQueue 有四个角色", "它同时是并行单位、局部顺序边界、重平衡单位和位点维度。", "grid", ["并行单位::分给实例", "顺序边界::队列内有序", "重平衡单位::迁移归属", "位点维度::记录进度"]],
      ["分配", "队列数限制同组并行", "同一 Consumer Group 里，队列通常不会同时分给多个实例。", "compare", ["4 个队列::8 个队列", "最多 4 路并行::最多 8 路并行", "实例空闲可能出现::实例利用更充分", "扩容上限较低::扩容余量更好"], "队列少", "队列足"],
      ["顺序", "局部顺序靠业务 Key", "同一业务 Key 固定进入同一队列，消费端再按队列串行处理。", "flow", ["订单号", "选择队列", "队列内追加", "串行消费"]],
      ["全局", "全局顺序很贵", "整个 Topic 全局有序通常意味着只用一个队列，吞吐会被主动压低。", "compare", ["全局顺序::局部顺序", "一个队列::多个队列", "吞吐受限::并行可扩展", "少数场景需要::大多数业务够用"], "全局", "局部"],
      ["估算", "消费能力从耗时反推", "消费能力约等于并行处理数除以单条平均处理耗时，再扣除下游和重试成本。", "storage", ["单条耗时::平均处理时间", "并行处理数::线程与队列共同限制", "净消费速率::扣掉新增流量和重试"]],
      ["规划", "队列不是越多越好", "过多队列会增加文件、元数据、重平衡和位点管理成本。", "grid", ["路由元数据::更多维护", "ConsumeQueue::更多文件", "重平衡::更碎迁移", "位点记录::更多维度"]],
      ["对比", "类似 Partition，但场景取向不同", "Kafka Partition 更偏日志流边界，RocketMQ MessageQueue 更贴近业务消费边界。", "compare", ["Partition::MessageQueue", "日志分片::消费队列", "流处理生态强::业务消息能力强", "Key 分区::Key 固定队列"], "Kafka", "RocketMQ"],
      ["总结", "规划 Topic 就是在规划容量", "看懂队列模型，才能解释并发上限、顺序取舍、重平衡和消费堆积。", "grid", ["分类::Topic", "并行::MessageQueue", "顺序::业务 Key", "容量::队列与耗时"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep03-producer-send-path",
    label: "RocketMQ 深入原理 / 第03集",
    title: "Producer 发送全链路与吞吐来源",
    theme: "从路由选择到 Broker 追加写入",
    duration: 305,
    script: `这一集看 Producer 发送全链路。一条消息从业务代码调用 send，到最终返回发送成功，中间不是简单写个网络包。它要经历路由获取、队列选择、网络请求、Broker 校验、CommitLog 追加、刷盘或复制策略判断，最后才把结果返回给 Producer。理解这条链路，才能理解吞吐从哪里来，也能知道发送超时时该查哪里。

第一步是路由。Producer 会从 NameServer 获取 Topic 的路由信息，里面包含这个 Topic 分布在哪些 Broker 上，每个 Broker 有哪些 MessageQueue。Producer 会把路由缓存在本地，定期刷新，发送失败时也可能触发更新。这样做的好处是，正常发送不需要每条消息都访问 NameServer，数据面可以直接打到 Broker。

第二步是队列选择。普通消息通常可以轮询不同 MessageQueue，让流量分散到多个 Broker 和多个队列。顺序消息则要按业务 Key 选择固定队列，比如订单号、用户号、支付单号。队列选择看似简单，其实影响后面的顺序、热点和负载均衡。如果某些 Key 特别热，会把大量消息压到同一队列，吞吐就会被局部热点限制。

第三步是发送模式。同步发送会等待 Broker 返回结果，调用方能明确知道成功或失败，适合重要链路。异步发送把等待结果交给回调，适合高吞吐但仍需确认的场景。单向发送只管把请求发出去，不等待结果，吞吐高但可靠性边界最弱。三种模式没有绝对好坏，区别在于业务能不能接受不确定结果，以及是否需要压低请求延迟。

到 Broker 之后，消息会进入请求处理链路。Broker 要做 Topic 权限、消息大小、属性、队列、存储状态等校验，然后构造内部消息格式，追加到 CommitLog。RocketMQ 的吞吐优势很大程度来自这里：写入路径尽量变成顺序追加，而不是随机写。消息先进入 Page Cache，操作系统帮忙吸收写入峰值，再根据配置执行同步刷盘或异步刷盘。

发送成功到底代表什么，要看刷盘和复制策略。异步刷盘下，Broker 返回成功可能只代表消息已经写入内存映射区域和 Page Cache，极端宕机会有丢失窗口。同步刷盘下，要等刷盘完成后再返回，可靠性更强但延迟更高。主从复制也一样，异步复制吞吐更好，同步复制会等待从节点确认，返回点更稳但成本更高。不要只问发送成功，而要问成功时消息已经到了哪一层。

吞吐来源可以拆成几块：客户端并发让请求不断流入；批量发送减少请求头和网络往返；多 MessageQueue 分散队列维度；CommitLog 顺序追加提升磁盘吞吐；Page Cache 吸收短期波峰；异步刷盘减少请求等待时间。但这些优化不是免费午餐。消息越大，网络和磁盘越容易成为瓶颈；刷盘越严格，延迟越明显；热点 Key 越集中，单队列越容易排队。

容量评估时不要背固定数字。真正该问的是：平均消息大小是多少，峰值流量是多少，发送成功的可靠边界要求是什么，Broker 是同步还是异步刷盘，主从是同步还是异步复制，网络带宽和磁盘写入能力是多少，客户端连接数和线程数是否足够。用这些条件压测出来的 TPS，才是你系统里的答案。`,
    scenes: [
      ["开场", "发送成功不是一步完成", "Producer 发送要经过路由、队列、网络、Broker 写入、刷盘复制和结果返回。", "flow", ["send", "路由", "队列", "Broker", "返回"]],
      ["路由", "Producer 缓存 Topic 路由", "正常发送不逐条访问 NameServer，客户端拿到路由后直连 Broker。", "storage", ["NameServer::提供 Topic 路由", "Producer::本地缓存和刷新", "Broker::承接数据写入"]],
      ["队列", "队列选择决定负载与顺序", "普通消息轮询分散流量，顺序消息按业务 Key 固定队列。", "compare", ["轮询队列::按 Key 固定", "负载更均匀::局部顺序稳定", "不保证同 Key 有序::同 Key 进入同队列", "适合普通事件::适合订单状态"], "普通", "顺序"],
      ["模式", "三种发送模式边界不同", "同步、异步、单向发送在吞吐、等待和可靠反馈上取舍不同。", "grid", ["同步发送::等待结果", "异步发送::回调确认", "单向发送::不等返回", "批量发送::减少往返"]],
      ["Broker", "写入前要先校验", "Broker 会检查权限、大小、Topic、队列和存储状态，再构造内部消息。", "flow", ["请求处理", "消息校验", "构造格式", "追加日志"]],
      ["追加", "吞吐来自顺序追加", "CommitLog 把写入尽量变成顺序写，降低随机写成本。", "storage", ["CommitLog::统一追加", "Page Cache::吸收写入", "MappedFile::映射文件", "刷盘线程::落到磁盘"]],
      ["返回点", "成功返回要看配置", "异步刷盘、同步刷盘、异步复制、同步复制会改变成功返回的可靠边界。", "compare", ["异步刷盘::同步刷盘", "延迟低::可靠边界更强", "可能有丢失窗口::等待磁盘确认", "适合吞吐优先::适合可靠优先"], "异步", "同步"],
      ["瓶颈", "高吞吐由多因素组成", "客户端并发、批量、队列数、Page Cache、磁盘和网络共同决定上限。", "grid", ["客户端并发::持续注入", "批量发送::摊薄开销", "队列分布::减少热点", "磁盘网络::最终上限"]],
      ["风险", "热点 Key 会打穿局部队列", "某些业务 Key 过热时，会把压力集中到单个 MessageQueue。", "flow", ["热门 Key", "固定队列", "局部排队", "消费堆积"]],
      ["总结", "容量要按条件压测", "消息大小、刷盘复制、网络磁盘和客户端并发，决定真实发送能力。", "grid", ["消息大小::影响带宽", "刷盘策略::影响延迟", "复制模式::影响返回", "压测结果::才是答案"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep04-commitlog-pagecache-flush",
    label: "RocketMQ 深入原理 / 第04集",
    title: "CommitLog、Page Cache 与刷盘",
    theme: "统一追加、内存映射和可靠边界",
    duration: 305,
    script: `这一集进入存储内核：CommitLog、MappedFile、Page Cache 和刷盘。RocketMQ 没有把每个 Topic、每个队列的消息主体都分散存一份，而是把消息主体集中追加到 CommitLog。这样做的第一目的，是让写入路径尽可能顺序化。磁盘怕大量随机写，顺序追加可以更好利用磁盘吞吐，也让 Broker 的写入模型更简单。

CommitLog 会按文件分段，每个文件有固定大小。Broker 写入时，会找到当前可写的 MappedFile，把消息编码后追加进去。MappedFile 本质上利用内存映射文件，把文件的一段映射到进程地址空间。应用看起来像在写内存，底层由操作系统负责把脏页管理到 Page Cache，再在合适时机写回磁盘。这个设计把应用层和操作系统缓存能力连接起来，是高吞吐的重要基础。

Page Cache 有两个好处。第一，它能吸收短时间写入峰值。业务流量不是每秒都均匀，Page Cache 可以先接住写入，再慢慢刷盘。第二，它让读写都能利用操作系统缓存，刚写入不久的消息被消费时，很可能还在内存中，读路径会非常快。但 Page Cache 也带来可靠性边界：如果消息只进了页缓存，还没有真正刷到磁盘，机器异常断电时可能丢失。

于是就有刷盘策略。异步刷盘下，发送线程把消息追加到内存映射区域后，刷盘线程异步把数据落盘。它吞吐好、延迟低，但存在极端故障丢失窗口。同步刷盘下，发送请求要等待刷盘完成，成功返回更稳，但延迟会变高，吞吐也会下降。业务如果是日志采集、行为事件，可能更偏异步；如果是核心资金状态、关键交易通知，就要谨慎选择更强的可靠边界。

还有一个常见概念叫 TransientStorePool。它可以让消息先写入堆外内存池，再由专门线程提交到 FileChannel，最后刷盘。它的目标是减少 Page Cache 竞争和抖动，在特定场景优化写入链路。但它也让路径变得更长，配置时要理解数据从堆外内存、文件通道到磁盘的每一层，否则很容易误判发送成功的含义。

文件预分配也很重要。Broker 如果等写满后才临时创建新 CommitLog 文件，就可能在高峰期被文件创建和磁盘初始化拖住。所以 RocketMQ 会提前准备下一段文件，让写入切换更平滑。存储系统很多优化都不是神秘算法，而是在避免运行时突然做昂贵动作：避免随机写、避免临时扩容、避免同步等待过多、避免锁住 Page Cache 太久。

线上排查时，要盯几个指标。putMessageEntireTimeMax 能反映写入整体耗时；pageCacheLockTimeMills 如果偏高，说明 Page Cache 或存储锁竞争可能影响写入；CommitLog 目录磁盘水位决定还能写多久；刷盘耗时和磁盘 util 决定落盘是否跟得上。只调线程数通常救不了存储瓶颈，磁盘、文件系统、刷盘策略和消息大小才是关键。

所以，CommitLog 的设计可以总结成一句话：用统一顺序追加换高吞吐，用 Page Cache 换低延迟，用刷盘和复制策略定义可靠边界。理解这三层之后，再看 ConsumeQueue、IndexFile 和消费路径，就会明白 RocketMQ 为什么能同时支持统一写入和多队列消费。`,
    scenes: [
      ["开场", "消息主体集中写 CommitLog", "统一追加减少随机写，让 Broker 写入路径更简单、更容易做高吞吐。", "flow", ["消息", "CommitLog", "Page Cache", "刷盘", "磁盘"]],
      ["结构", "CommitLog 按文件分段", "每个 MappedFile 承载一段连续日志，写满后切换下一段。", "storage", ["CommitLog::消息主体", "MappedFile::固定大小分段", "预分配::提前准备文件"]],
      ["映射", "MappedFile 像写内存", "内存映射把文件区域映射到进程地址空间，底层由操作系统管理页缓存。", "flow", ["应用写入", "内存映射", "Page Cache", "磁盘回写"]],
      ["缓存", "Page Cache 吸收波峰", "写入先进入页缓存，短期峰值不必每条都同步等待磁盘。", "grid", ["吸收峰值::降低等待", "读写复用::热消息更快", "系统管理::减少应用复杂度", "风险边界::断电窗口"]],
      ["刷盘", "异步和同步取舍不同", "异步刷盘吞吐好，同步刷盘返回边界更强。", "compare", ["异步刷盘::同步刷盘", "低延迟::等待落盘", "吞吐更好::可靠更稳", "有丢失窗口::成本更高"], "异步", "同步"],
      ["池化", "TransientStorePool 是另一层缓冲", "堆外内存池能优化特定写入路径，但也增加状态层次。", "storage", ["堆外内存::先接消息", "Commit::提交到文件通道", "Flush::最终刷盘"]],
      ["预分配", "高峰期不能临时做重活", "提前创建文件，减少写满切换时的抖动。", "flow", ["当前文件", "即将写满", "预备文件", "平滑切换"]],
      ["监控", "存储瓶颈看这些指标", "写入最大耗时、Page Cache 锁、磁盘水位和刷盘耗时比线程数更关键。", "grid", ["putMessageTime::写入耗时", "pageCacheLock::锁竞争", "磁盘水位::容量风险", "flush 耗时::落盘压力"]],
      ["容量", "消息大小会改写结论", "1KB 小消息和 100KB 大消息的网络、缓存、磁盘压力完全不同。", "compare", ["小消息::大消息", "请求开销明显::带宽压力明显", "批量更有效::磁盘占用更快", "TPS 可更高::TPS 会下降"], "1KB", "100KB"],
      ["总结", "吞吐和可靠由三层定义", "统一追加给吞吐，Page Cache 给延迟，刷盘复制定义可靠边界。", "grid", ["顺序追加::吞吐", "Page Cache::低延迟", "刷盘策略::落盘边界", "复制策略::副本边界"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep05-consumequeue-indexfile",
    label: "RocketMQ 深入原理 / 第05集",
    title: "ConsumeQueue、IndexFile 与读路径",
    theme: "统一写入如何支撑多队列消费",
    duration: 305,
    script: `上一集讲了消息主体集中写入 CommitLog，这一集看一个关键问题：既然消息都写在同一条 CommitLog 里，Consumer 怎么按 Topic 和 MessageQueue 并行消费？答案是 ConsumeQueue。它不是消息全文，而是一层很薄的逻辑消费索引。每个 Topic 下的每个 MessageQueue 都有自己的 ConsumeQueue，里面记录消息在 CommitLog 里的物理偏移、消息大小和 Tag Hash。

Broker 写入 CommitLog 后，会有派发流程把这条消息解析出来，按照 Topic 和队列维度写入对应的 ConsumeQueue。这样，写入路径仍然保持统一顺序追加，消费路径却能按队列建立独立视图。Consumer 拉取某个 MessageQueue 时，不需要扫描整个 CommitLog，只要读取这个队列的 ConsumeQueue 条目，再根据物理偏移回到 CommitLog 取消息主体。

这个设计很像数据库里的主表和索引。CommitLog 是保存完整消息的主存储，ConsumeQueue 是按消费维度建立的索引。好处是写入简单、读取消费视图清晰。代价是系统需要维护派发一致性：CommitLog 已经写入，ConsumeQueue 也要及时构建，否则消费者看不到新消息。Broker 恢复时，也可能需要根据 CommitLog 重新恢复消费队列索引。

读路径可以拆开看。Consumer 请求某个队列的某个 offset。Broker 先定位 ConsumeQueue 条目，拿到 CommitLog offset 和消息大小，再读 CommitLog 内容。对于热数据，这些内容可能还在 Page Cache 中，读取很快。对于冷数据，如果磁盘随机读变多，延迟会明显上升。所以消费堆积时间越长，恢复时越可能从热读变成冷读，消费速度也会下降。

过滤也要理解边界。Tag 过滤比较轻，因为 ConsumeQueue 里有 Tag Hash，可以先做一层粗过滤。SQL 属性过滤能力更灵活，但 Broker 端要解析和判断更多属性，成本更高。过滤不是免费功能，如果把大量复杂筛选压到 Broker，可能影响整体消费吞吐。业务上更推荐 Topic 和 Tag 合理规划，复杂规则谨慎使用。

IndexFile 是另一类索引，主要支持按 Key 查询消息。它通常用于问题排查、消息轨迹、补偿查询，而不是正常消费主路径。IndexFile 可以通过哈希槽和链式结构找到某个 Key 对应的消息位置，但它不应该替代 Consumer 的队列消费模型。正常消费要沿着 MessageQueue 的 offset 前进，按 Key 查询更适合定位某一条业务消息。

容量评估时，读能力不只看消费者线程数。要看 ConsumeQueue 是否连续命中，CommitLog 读取是否还在 Page Cache，消息大小多大，消费者处理多快，下游是否限流。堆积也不能只看条数，十万条 1KB 消息和十万条 100KB 消息不是一个恢复难度。更实用的口径是计算堆积字节量和净消费速率，估算恢复时间。

所以 ConsumeQueue 的核心价值，是把写入吞吐和消费视图拆开。Broker 写入时只追求统一追加，消费时再通过轻量索引按队列推进。这个模型解释了 RocketMQ 为什么能同时支持高吞吐写入、队列并行消费、按 Key 查询和消息排查，也解释了为什么存储、索引和消费进度必须一起看。`,
    scenes: [
      ["开场", "统一写入需要消费视图", "CommitLog 保存主体，ConsumeQueue 提供按 Topic 和队列消费的索引。", "flow", ["CommitLog", "Dispatch", "ConsumeQueue", "Consumer"]],
      ["索引", "ConsumeQueue 很薄", "它记录物理偏移、消息大小和 Tag Hash，不保存消息全文。", "storage", ["物理偏移::CommitLog 位置", "消息大小::读取长度", "Tag Hash::过滤辅助"]],
      ["派发", "写入后要构建队列索引", "Broker 从 CommitLog 解析消息，再写入对应 Topic 和 MessageQueue 的 ConsumeQueue。", "flow", ["追加消息", "解析分发", "写队列索引", "可被拉取"]],
      ["类比", "像主表和索引", "CommitLog 是主存储，ConsumeQueue 是消费维度的索引。", "compare", ["CommitLog::ConsumeQueue", "保存完整消息::保存索引条目", "统一顺序追加::按队列排列", "写入主路径::消费视图"], "主体", "索引"],
      ["读取", "Consumer 先读索引再读主体", "拉取请求定位队列 offset，再回 CommitLog 读取消息内容。", "flow", ["队列 offset", "ConsumeQueue", "物理 offset", "CommitLog"]],
      ["冷热", "堆积越久越可能冷读", "热数据可能在 Page Cache 中，冷数据会增加磁盘读取压力。", "grid", ["热消息::缓存命中", "冷消息::磁盘读取", "堆积时间::影响恢复", "消息大小::影响吞吐"]],
      ["过滤", "过滤不是免费能力", "Tag 过滤较轻，复杂 SQL 过滤会增加 Broker 判断成本。", "compare", ["Tag 过滤::SQL 过滤", "Hash 辅助::属性判断", "成本较低::灵活但更重", "适合常规分类::适合少量复杂规则"], "Tag", "SQL"],
      ["IndexFile", "Key 查询不是消费主路径", "IndexFile 面向排查和补偿，正常消费仍按队列 offset 推进。", "storage", ["Key 查询::定位消息", "问题排查::找业务链路", "补偿场景::辅助检索"]],
      ["容量", "堆积要看字节和速率", "恢复时间约等于堆积量除以净消费速率，消息大小必须算进去。", "grid", ["消息条数::不够", "堆积字节::更真实", "净消费速率::扣新增", "恢复时间::容量口径"]],
      ["总结", "写入吞吐和消费视图分离", "统一 CommitLog 保持写入简单，ConsumeQueue 让消费按队列并行前进。", "grid", ["统一写入::高吞吐", "队列索引::并行消费", "Key 索引::定位排查", "位点推进::恢复依据"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep06-consumer-offset-rebalance",
    label: "RocketMQ 深入原理 / 第06集",
    title: "Consumer、长轮询、Offset 与重平衡",
    theme: "Push 背后的拉取模型和重复边界",
    duration: 305,
    script: `这一集看 Consumer。RocketMQ 里常说 PushConsumer，但它的底层并不是 Broker 主动把消息硬推到客户端，而是客户端拉取加长轮询。Consumer 向 Broker 发起拉取请求，如果当前队列有新消息，Broker 立刻返回；如果没有，就把请求挂起一段时间，等新消息到达或超时再返回。这样既避免频繁空轮询，又比固定间隔拉取延迟更低。

为什么要用这种模型？真正的服务端推送需要 Broker 管理大量客户端状态和连接推送节奏，复杂度更高。长轮询把主动权留给客户端，Broker 只在有消息或超时时响应，既能保持消费端流控能力，也能减少空转。Consumer 如果处理不过来，可以降低拉取频率、减少并发、暂停队列；Broker 不需要盲目把消息塞给一个已经拥堵的客户端。

再看 Offset。消费进度不是只按 Topic 记录，而是按 ConsumerGroup、Topic、MessageQueue 这个组合记录。因为同一个 Topic 可以被多个 Consumer Group 独立消费，每个队列也有自己的进度。一个组消费到哪里，不影响另一个组；同组里每个队列推进到哪里，也要单独维护。这个模型支撑了多订阅方互不影响，也解释了为什么重平衡会围绕队列进行。

位点提交有风险边界。处理前提交，系统认为消息已经消费，后面处理失败可能丢处理。处理后提交，失败重试时可能重复消费。自动提交省事，但异常窗口不容易精细控制；手动确认更可控，但业务代码必须处理好异常、超时和批量提交。消息系统通常能保证消息尽量不丢，但很难保证业务处理绝不重复，所以消费者幂等是必须项。

重平衡发生在消费者实例变化、队列数量变化、订阅关系变化等场景。比如一个组里新增消费者，部分 MessageQueue 会从旧实例迁移到新实例。迁移过程中，旧实例可能刚处理完但位点还没提交，新实例又从旧位点开始拉取，于是出现重复消费。普通消费可以靠幂等吸收；顺序消费更复杂，因为还要保证同一个队列同一时间只被一个实例有序处理。

顺序消费里的队列锁，就是为了解决队列迁移和并发处理对顺序的破坏。消费端拿到队列后，需要获得对应锁，再按队列串行消费。这个机制保证局部顺序，但天然降低并发度。如果业务一边要求严格顺序，一边要求极高吞吐，就要回到业务 Key 设计，把不同实体拆到不同队列，而不是幻想一个队列同时高速并行又保持顺序。

消费容量可以用一个简单框架估算：单实例线程数乘以每线程处理能力，再受 MessageQueue 数量、下游接口、数据库和重试流量限制。堆积恢复时间要用净消费速率计算，也就是消费总速率减去新增消息速率。如果新增每秒两千条，消费每秒三千条，净恢复速度只有一千条每秒。重试和慢下游还会继续打折。

所以 Consumer 的核心不是“多起几个实例”。真正要看长轮询是否正常、队列数是否足够、位点提交是否合理、重平衡是否频繁、顺序消费是否被热点 Key 卡住、下游是否能承受。理解这些，才能把消费堆积从一个模糊告警，拆成可以定位的工程问题。`,
    scenes: [
      ["开场", "Push 背后仍是拉取", "Consumer 通过拉取加长轮询获得低空转和低延迟。", "flow", ["Consumer 拉取", "Broker 挂起", "新消息到达", "返回消费"]],
      ["原因", "主动权留在客户端", "Consumer 可以控制拉取频率、并发和暂停，Broker 不盲目推送。", "grid", ["流控能力::消费端控制", "连接状态::Broker 更轻", "空转减少::请求可挂起", "延迟较低::新消息唤醒"]],
      ["位点", "Offset 是三元维度", "消费进度按 ConsumerGroup、Topic、MessageQueue 组合记录。", "storage", ["ConsumerGroup::独立订阅方", "Topic::消息类别", "MessageQueue::队列进度"]],
      ["提交", "提交早晚都有风险", "早提交可能丢处理，晚提交可能重复消费。", "compare", ["处理前提交::处理后提交", "失败可能丢处理::失败可能重复", "延迟低::语义更稳", "风险在丢::风险在重"], "早提交", "晚提交"],
      ["重平衡", "队列归属会迁移", "实例上线下线或队列变化时，MessageQueue 会在消费者之间重新分配。", "flow", ["实例变化", "触发重平衡", "迁移队列", "重新拉取"]],
      ["重复", "重复消费来自窗口期", "旧实例未提交、新实例重新拉取，可能造成同一消息再次处理。", "grid", ["消费重试::处理失败", "提交延迟::进度滞后", "实例迁移::队列换主", "网络超时::结果不确定"]],
      ["顺序", "顺序消费需要队列锁", "同一队列串行处理能保序，但会牺牲并发吞吐。", "compare", ["普通消费::顺序消费", "并发更高::队列串行", "可重复处理::需队列锁", "幂等吸收::保局部顺序"], "普通", "顺序"],
      ["容量", "消费能力要扣新增流量", "恢复堆积看净消费速率，不是看总消费速率。", "storage", ["总消费速率::消费者处理能力", "新增流量::持续进入", "净恢复速率::两者差值"]],
      ["瓶颈", "多实例不一定有效", "队列数、下游耗时、热点 Key 和重平衡频率都会限制扩容效果。", "grid", ["队列数::并行上限", "下游耗时::处理上限", "热点 Key::局部排队", "重平衡::迁移抖动"]],
      ["总结", "消费堆积要拆链路", "长轮询、Offset、重平衡、顺序锁和下游能力共同决定消费稳定性。", "grid", ["拉取模型::低空转", "位点模型::进度边界", "重平衡::重复来源", "幂等设计::最终兜底"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep07-reliability-idempotency",
    label: "RocketMQ 深入原理 / 第07集",
    title: "可靠投递、重复消费与业务幂等",
    theme: "消息系统能兜底什么，不能兜底什么",
    duration: 305,
    script: `这一集讲可靠性。消息系统经常被期待成“绝对不丢、绝对不重、绝对有序”的基础设施，但真实工程里更准确的说法是：它能降低丢失风险，提供重试、复制、刷盘和死信机制，但不能替代业务幂等和状态机。只要网络会超时、进程会宕机、下游会失败，重复消费就一定要被当成正常情况设计。

先看发送可靠性。Producer 发送时可能遇到网络超时、Broker 繁忙、路由过期、写入失败。客户端会根据配置重试，可能换 Broker、换队列，或者重新发送同一条业务消息。如果第一次发送其实已经被 Broker 写入，只是响应在网络上丢了，第二次重试就可能产生重复。这不是 RocketMQ 特有问题，而是分布式系统里“结果不确定”的经典场景。

存储可靠性取决于刷盘和复制。异步刷盘吞吐高，但异常断电可能丢失尚未落盘的数据；同步刷盘返回边界更强，但延迟更高。异步复制让主节点快速返回，但主挂掉时从节点可能落后；同步复制能降低主从差距，但吞吐和延迟成本更高。所以可靠性不是一句“开启高可用”就结束，而是要明确发送成功时，消息至少到达了哪一层。

消费可靠性更多体现在失败处理。Consumer 处理失败后，可以稍后重试；多次失败后进入死信队列。重试让临时故障有恢复机会，比如下游接口短暂不可用。死信让长期失败消息被隔离，不再无限冲击主消费链路。但重试也会放大流量，尤其故障恢复时，新消息、旧堆积和重试消息同时涌来，下游很容易被第二次打垮。

重复消费来源很多。发送重试可能重复写入；消费处理成功但提交位点失败，可能重复拉取；重平衡时队列迁移，可能从旧 offset 继续；Broker 返回超时，客户端不知道真实结果；业务下游部分成功，整体流程又重试。任何一个环节只要有不确定窗口，都可能让同一业务事件被处理多次。

因此业务幂等是核心。常见做法有几类：用业务唯一键做去重，比如订单号加事件类型；用状态机限制状态只能按合法方向迁移，比如已支付不能再回到待支付；用去重表记录已处理消息；用数据库唯一索引兜底；用版本号或乐观锁避免旧事件覆盖新状态。幂等不是简单忽略重复，而是在重复到来时得到同样的业务结果。

可靠性还要关注可观测性。发送失败率、重试次数、死信数量、消费耗时、堆积增长、主从差值、刷盘耗时，都能告诉你风险发生在哪一层。如果死信增加，不要只清队列；要看是消息格式问题、业务状态不合法、下游限流，还是消费者版本不兼容。死信不是垃圾桶，而是问题隔离和补偿入口。

最后总结：RocketMQ 提供的是一组可靠性工具箱，刷盘复制降低丢失，重试死信处理失败，位点记录管理进度，事务消息连接本地事务。但业务系统必须承认重复、设计幂等、记录状态、监控异常。只有消息系统和业务状态机一起工作，可靠投递才不会停留在口号。`,
    scenes: [
      ["开场", "可靠不是绝对不重", "消息系统降低丢失风险，但业务必须接受重复并设计幂等。", "flow", ["发送", "存储", "消费", "幂等"]],
      ["发送", "发送超时会制造不确定", "第一次可能已经成功，只是响应丢失，重试就可能形成重复。", "grid", ["网络超时::结果未知", "Broker 繁忙::需要重试", "路由过期::刷新再发", "响应丢失::可能重复"]],
      ["存储", "刷盘复制定义返回边界", "发送成功时消息到达哪一层，取决于刷盘和主从复制策略。", "compare", ["异步刷盘::同步刷盘", "异步复制::同步复制", "吞吐优先::可靠优先", "窗口更大::成本更高"], "性能", "可靠"],
      ["消费", "失败处理靠重试和死信", "短故障靠重试恢复，长期失败进入死信隔离。", "flow", ["消费失败", "延迟重试", "多次失败", "死信队列"]],
      ["放大", "重试会放大流量", "故障恢复时，新流量、堆积和重试可能同时冲击下游。", "storage", ["新消息::持续进入", "历史堆积::等待恢复", "重试消息::额外放大"]],
      ["来源", "重复来自多个窗口", "发送重试、位点提交、重平衡、网络超时和下游部分成功都可能重复。", "grid", ["发送重试::重复写", "提交失败::重复拉", "重平衡::重新分配", "下游超时::状态不明"]],
      ["幂等", "业务唯一键是第一道门", "用订单号、事件类型、消息 Key 或业务流水号识别同一事件。", "flow", ["业务 Key", "查重", "状态判断", "幂等写入"]],
      ["状态机", "状态只能合法迁移", "已支付不能回到待支付，已完成不能被旧事件覆盖。", "grid", ["唯一索引::防重复插入", "去重表::记录处理", "版本号::防旧覆盖", "乐观锁::并发控制"]],
      ["监控", "死信是补偿入口", "死信增加要分析原因，而不是简单清空。", "grid", ["格式错误::生产问题", "状态非法::业务问题", "下游限流::容量问题", "版本不兼容::发布问题"]],
      ["总结", "可靠性是系统协作", "RocketMQ 提供工具箱，最终正确性还要靠业务幂等和状态机。", "grid", ["刷盘复制::降丢失", "重试死信::隔离失败", "Offset::管理进度", "幂等状态::最终兜底"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep08-transaction-message",
    label: "RocketMQ 深入原理 / 第08集",
    title: "事务消息的设计边界",
    theme: "半消息、二次确认和事务回查",
    duration: 305,
    script: `这一集讲事务消息。RocketMQ 的事务消息经常被误解成分布式事务万能解，好像用了它，本地数据库和消息投递就能天然强一致。实际它解决的是一个更具体的问题：本地事务成功后，消息通知不能丢；本地事务失败时，消息不能被消费者看到。它通过半消息、二次确认和事务回查，把业务本地状态和消息可见性连接起来。

标准流程是这样的。Producer 先发送一条半消息到 Broker。半消息会被存储起来，但对 Consumer 不可见。Broker 返回半消息写入成功后，Producer 执行业务本地事务，比如更新订单状态、写入事务表。然后 Producer 根据本地事务结果，向 Broker 发送提交或回滚。如果提交，消息变成可消费；如果回滚，消息被丢弃或标记不可投递。

关键问题在异常路径。假设半消息发送成功，本地事务也成功了，但 Producer 在发送提交确认前宕机，Broker 怎么知道这条消息该不该投递？这就是事务回查。Broker 会在一段时间后向 Producer 发起回查，请 Producer 根据本地事务最终状态回答提交、回滚或未知。注意，回查不是让 Producer 重新执行业务动作，而是查询已经落地的本地状态。

所以事务消息的正确使用，通常需要本地事务表。业务执行本地事务时，把业务状态和事务消息状态一起落到数据库。回查时只查这张表或业务主表，判断这个事务到底成功还是失败。如果回查逻辑里重新扣库存、重新改订单，那就是严重错误，因为回查可能多次发生，必须天然幂等。

事务消息的边界也要说清楚。它不能保证消费者处理一定成功，也不能把消费者侧数据库操作纳入同一个强事务。它保证的是本地事务结果和消息可见性之间尽量一致：本地事务成功，消息最终应该可见；本地事务失败，消息不应该被消费。至于消费者拿到消息后怎么处理失败，仍然要靠重试、死信和业务幂等。

和 Kafka 事务对比，思路也不同。Kafka 事务更多服务于流处理读写链路，让一组写入和 offset 提交具备原子性，适合流式计算里精确一次语义。RocketMQ 事务消息更贴近业务系统里的“数据库本地事务加消息通知”问题。一个偏流处理日志语义，一个偏业务事件通知语义，不能只看名字都叫事务。

容量上，事务消息一定比普通消息更重。它多了半消息存储、二次确认、事务状态检查、回查调度和回查请求。Producer 端还要维护事务监听器，本地事务表也要能承受查询压力。如果回查堆积或本地事务表慢，Broker 就会长期拿不到最终状态，影响事务消息可见性。

实践建议是：核心状态变更可以用事务消息，比如订单创建后发支付超时检查、支付成功后通知履约；但不要把它当万能一致性工具。设计时必须明确事务状态表、回查幂等、超时策略、回滚路径、消费者幂等和死信补偿。事务消息真正解决的是“业务状态和消息通知如何可靠衔接”，不是替代所有分布式事务设计。`,
    scenes: [
      ["开场", "事务消息不是万能事务", "它连接本地事务结果和消息可见性，不包办消费者侧处理。", "flow", ["半消息", "本地事务", "提交/回滚", "消费者可见"]],
      ["半消息", "先存储但不可消费", "半消息写入 Broker 后，对 Consumer 暂时不可见。", "storage", ["Broker 存储::半消息落地", "Consumer::暂不可见", "等待确认::提交或回滚"]],
      ["本地", "本地事务决定最终状态", "Producer 执行业务数据库事务，再根据结果二次确认。", "flow", ["写半消息", "执行本地事务", "确认状态", "提交消息"]],
      ["异常", "提交前宕机怎么办", "本地事务成功但确认失败时，Broker 需要事务回查。", "grid", ["半消息成功::已存储", "本地成功::状态已变", "确认丢失::Broker 未知", "回查机制::查询结果"]],
      ["回查", "回查只能查状态", "回查逻辑不能重做业务动作，必须查询本地事务最终结果。", "compare", ["错误回查::正确回查", "重新执行业务::查询事务表", "可能重复扣减::幂等返回状态", "副作用很大::只读判断"], "错误", "正确"],
      ["事务表", "本地事务表是关键", "业务状态和事务消息状态一起落库，回查才有依据。", "storage", ["业务主表::订单状态", "事务表::消息状态", "唯一键::防重复", "更新时间::排查依据"]],
      ["边界", "消费者处理不在同一事务", "事务消息保证可见性衔接，消费失败仍靠重试死信和幂等。", "grid", ["可保证::消息可见性", "不保证::消费成功", "仍需要::消费者幂等", "仍需要::失败补偿"]],
      ["对比", "Kafka 事务语义不同", "Kafka 偏流处理读写原子性，RocketMQ 偏本地事务加消息通知。", "compare", ["流处理读写::本地事务通知", "offset 原子提交::半消息回查", "日志语义::业务语义", "管道一致性::状态衔接"], "Kafka", "RocketMQ"],
      ["容量", "事务消息成本更高", "半消息、二次确认、回查调度和事务表查询都会降低吞吐。", "grid", ["半消息::额外存储", "二次确认::多一次交互", "回查::调度压力", "事务表::查询压力"]],
      ["总结", "解决状态与通知衔接", "事务消息适合关键业务事件，但必须配合事务表、回查幂等和补偿机制。", "grid", ["半消息::先隐藏", "本地事务::定结果", "回查::补异常", "幂等补偿::兜底"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep09-timer-retry-dlq",
    label: "RocketMQ 深入原理 / 第09集",
    title: "定时消息、重试与死信",
    theme: "业务能力背后的状态管理成本",
    duration: 305,
    script: `这一集讲 RocketMQ 很有业务特色的能力：定时消息、延迟消息、重试和死信。很多业务喜欢 RocketMQ，就是因为它不只是保存消息，还能帮业务处理未来触发、失败重试和异常隔离。比如订单三十分钟未支付自动关闭、会员到期提醒、支付结果补偿检查、下游接口失败后稍后再试，这些都可以用消息能力承接。

先看延迟和定时消息。延迟消息表达的是“过一段时间再投递”，定时消息表达的是“到某个时间点再投递”。早期实现常见固定延迟级别，比如几秒、几十秒、几分钟；更灵活的定时能力可以支持指定投递时间。无论哪种，核心都是 Broker 需要保存一批未来消息，等时间满足后再把它们转为可消费消息。

这里有个重要边界：到期投递不是硬实时。Broker 需要扫描、调度、转投递，系统负载、时间轮或定时存储结构、消息堆积、刷盘压力都会影响触发精度。如果业务要求毫秒级严格调度，消息队列通常不是最合适的定时器。RocketMQ 更适合业务级延迟触发，比如秒级、分钟级的补偿和状态流转。

重试机制则解决消费失败。当 Consumer 返回失败或抛异常，消息会进入重试流程，稍后再次投递给同一 Consumer Group。重试不是立即无限循环，而是要有间隔和次数控制，否则下游故障时会被持续打爆。多次重试仍失败后，消息会进入死信队列。死信队列的意义是把毒性消息隔离出来，让主消费链路恢复前进。

死信不是垃圾桶。进入死信的消息通常代表业务或系统存在需要处理的问题：消息格式消费者不认识，业务状态不允许执行，下游依赖持续失败，或者代码发布导致兼容性问题。死信要有告警、查询、人工处理和补偿重放流程。直接清空死信，等于把问题证据删掉。

定时和重试都会带来容量压力。未来消息越多，Broker 需要管理的状态越多；到期时间越集中，到期峰值越大；重试消息越多，失败流量越容易反复冲击同一下游。一个常见故障模式是下游服务挂了十分钟，消息大量重试和堆积；下游刚恢复，正常新流量、历史堆积、重试流量同时压上来，导致二次雪崩。

所以设计重试策略时，要结合下游恢复能力。可以设置合理退避间隔，限制最大重试次数，对不可恢复错误直接转死信，对限流错误延后重试。定时消息也要评估未来消息总量和到期分布，不要让所有订单都整点集中触发。容量评估不只看生产 TPS，还要看未来某一刻会释放多少消息。

总结一下，定时、重试和死信体现了 RocketMQ 偏业务消息的优势：它把很多流程控制能力沉到消息系统里，减少业务系统重复造轮子。但这些能力背后是 Broker 的状态管理、扫描调度、重投递和隔离补偿成本。用得好，是业务可靠性的工具；用得粗糙，就会把失败流量放大成系统风险。`,
    scenes: [
      ["开场", "业务消息不只是传输", "定时、重试和死信让消息系统参与业务流程控制。", "grid", ["超时关闭::未来触发", "提醒通知::定时投递", "失败重试::稍后再试", "死信隔离::人工补偿"]],
      ["定时", "未来消息需要状态管理", "Broker 保存未来消息，到期后再转为可消费消息。", "flow", ["写入定时消息", "等待时间", "到期触发", "正常消费"]],
      ["边界", "到期投递不是硬实时", "扫描、负载、堆积和调度结构都会影响触发精度。", "grid", ["扫描周期::触发延迟", "系统负载::调度抖动", "消息堆积::释放变慢", "业务适用::秒级分钟级"]],
      ["重试", "失败后不要立刻打爆下游", "重试要有间隔、次数和退避策略。", "flow", ["消费失败", "进入重试", "延后投递", "再次消费"]],
      ["死信", "死信是问题隔离入口", "多次失败后进入死信队列，主链路可以继续前进。", "storage", ["重试次数耗尽::进入 DLQ", "隔离毒性消息::保护主链路", "人工补偿::查询重放"]],
      ["误区", "死信不能直接清空", "死信通常代表格式、状态、依赖或版本问题。", "grid", ["格式错误::协议问题", "状态非法::业务问题", "依赖失败::下游问题", "版本变更::兼容问题"]],
      ["放大", "失败流量会二次冲击", "新流量、历史堆积和重试流量可能在恢复时叠加。", "storage", ["新消息::正常进入", "历史堆积::等待恢复", "重试流量::反复冲击"]],
      ["容量", "定时要看未来峰值", "评估未来消息总量、到期分布、扫描能力和下游承载。", "grid", ["未来总量::状态规模", "到期分布::峰值压力", "扫描能力::触发速度", "下游能力::真实瓶颈"]],
      ["策略", "不同失败要不同处理", "不可恢复错误直接隔离，临时错误延后重试，限流错误要退避。", "compare", ["不可恢复::临时故障", "进入死信::延后重试", "人工排查::自动恢复", "避免循环冲击::控制频率"], "硬失败", "软失败"],
      ["总结", "业务能力背后有成本", "定时、重试和死信很强，但要把状态管理和失败放大算进去。", "grid", ["定时::状态成本", "重试::流量放大", "死信::补偿入口", "监控::风险前置"]],
    ],
  },
  {
    dir: "rocketmq-deep-ep10-ha-controller-capacity",
    label: "RocketMQ 深入原理 / 第10集",
    title: "高可用、复制、Controller 与容量压测",
    theme: "从故障边界到可复现压测方法",
    duration: 305,
    script: `最后一集把高可用和容量压测串起来。高可用不是多部署几台机器就结束，而是要明确故障发生时，消息写到哪一层、从节点差多少、客户端多久刷新路由、消费者如何恢复、堆积多久能消化。容量也不是问别人一台 Broker 能跑多少 TPS，而是用固定条件压测出自己系统的边界。

先看主从复制。RocketMQ Broker 可以有 Master 和 Slave。Producer 通常写 Master，Slave 从 Master 复制 CommitLog。异步复制下，Master 写入后可以较快返回，从节点慢慢追；吞吐和延迟更好，但 Master 故障时可能有复制差距。同步复制下，Master 要等待 Slave 确认到一定位置再返回，可靠边界更强，但延迟更高。选择哪种模式，取决于业务能否接受故障时的丢失窗口。

故障切换涉及多个步骤。系统要发现 Master 异常，选择新的可写节点，更新路由，客户端刷新路由后重新发送或拉取。这个过程不会在业务无感知的零时间内完成。Producer 可能短暂发送失败，Consumer 可能拉取异常，NameServer 或 Controller 侧的元数据也需要收敛。客户端重试、超时和路由刷新配置，就是高可用的一部分。

新版本里 Controller 或类似自动切换能力，可以减少人工介入，让故障切换更自动化。但自动切换不等于没有一致性边界。你仍然要关心复制延迟、提交点、旧主是否可能恢复、客户端是否拿到新路由，以及故障期间是否出现重复发送或重复消费。自动化解决的是恢复速度，不是取消分布式系统的物理限制。

监控指标要围绕数据面和复制面。生产 TPS、发送 RT、消费 QPS、消费堆积、CommitLog 写入耗时、Page Cache 锁耗时、主从复制差值、磁盘使用率、线程池队列、重试和死信数量，都是判断系统是否健康的入口。单看 CPU 不够，因为消息系统的瓶颈经常在磁盘、网络、Page Cache、下游消费或复制延迟。

容量压测要可复现。第一步固定消息大小，比如 1KB、4KB、100KB 分别测，不要混在一起。第二步固定 Topic 和 MessageQueue 数量。第三步固定刷盘和复制策略。第四步逐步增加 Producer 并发，观察 TPS、RT、Broker 写入耗时、网络和磁盘。第五步加入 Consumer，观察消费净速率和堆积恢复。最后再做故障切换压测，看主从差距和客户端恢复时间。

配置能承受多少并发，没有脱离环境的统一答案。相同 Broker 数量下，1KB 异步刷盘小消息和 100KB 同步刷盘大消息，结果可能差一个数量级。SSD、云盘、本地盘、万兆网络、Topic 数量、队列分布、消息属性大小、过滤方式、消费者处理耗时，都会改变结论。工程上要给出的是“在这些条件下，系统稳定承受多少流量，延迟和堆积如何变化”。

整个 RocketMQ 系列到这里可以收束成一张图：NameServer 负责轻量路由，Broker 负责数据面，CommitLog 负责统一写入，ConsumeQueue 负责消费视图，Consumer Group 负责并行消费，事务、定时、重试、死信负责业务可靠性，高可用和压测负责上线后的边界验证。真正理解 RocketMQ，不是记住名词，而是知道每个设计为什么存在、解决什么问题、又把成本转移到了哪里。`,
    scenes: [
      ["开场", "高可用不是多部署几台", "要看复制边界、故障切换、路由刷新和堆积恢复。", "flow", ["写入", "复制", "切换", "恢复"]],
      ["复制", "主从复制有返回边界", "异步复制吞吐好，同步复制可靠边界更强但成本更高。", "compare", ["异步复制::同步复制", "Master 快速返回::等待 Slave 确认", "复制差距可能更大::差距更小", "吞吐延迟更好::可靠性更稳"], "异步", "同步"],
      ["切换", "故障切换需要收敛时间", "发现故障、选新节点、更新路由、客户端刷新都需要时间。", "flow", ["发现故障", "选择新主", "更新路由", "客户端重试"]],
      ["Controller", "自动切换减少人工介入", "自动化提升恢复速度，但复制延迟和一致性边界仍然存在。", "grid", ["故障检测::更自动", "选主流程::少人工", "路由更新::需收敛", "一致边界::仍要评估"]],
      ["客户端", "重试和超时也是高可用", "Producer 和 Consumer 的路由刷新、超时、重试决定故障时的体验。", "storage", ["Producer::发送重试", "Consumer::拉取恢复", "路由缓存::定期刷新", "超时配置::故障感知"]],
      ["监控", "指标要覆盖数据面", "TPS、RT、堆积、写入耗时、复制差值和死信数量要一起看。", "grid", ["生产 TPS::入口压力", "发送 RT::写入延迟", "消费堆积::恢复压力", "复制差值::高可用风险"]],
      ["压测", "压测必须固定条件", "消息大小、Topic、队列数、刷盘复制策略不固定，结果就不可比较。", "storage", ["消息大小::1KB/4KB/100KB", "队列数量::并行边界", "刷盘复制::可靠成本", "并发阶梯::逐步加压"]],
      ["故障", "必须做故障切换压测", "只测正常吞吐不够，还要看主从差距和客户端恢复时间。", "flow", ["正常压测", "杀主节点", "观察切换", "计算恢复"]],
      ["结论", "没有脱离环境的固定 TPS", "硬件、网络、刷盘、复制、消息大小和消费耗时都会改变结果。", "grid", ["硬件磁盘::物理上限", "网络带宽::传输上限", "消息大小::吞吐换算", "下游耗时::消费上限"]],
      ["总览", "理解设计和成本转移", "RocketMQ 的每个组件都在解决一个问题，同时带来新的边界。", "grid", ["NameServer::路由", "Broker::数据面", "CommitLog::写入", "ConsumeQueue::消费"]],
    ],
  },
];

const scriptExpansions = {
  "rocketmq-deep-ep02-topic-messagequeue": `\n\n落地时还有两个细节很容易被忽略。第一，队列数一旦上线后频繁调整，会触发客户端路由刷新和 Consumer Group 重平衡，所以它不是一个随手改的参数。扩容前要先看当前队列是否已经均匀分布在 Broker 上，再看消费者实例是否真的受队列数限制。如果瓶颈在下游数据库，增加 MessageQueue 只会让更多请求同时打到数据库。第二，业务 Key 的离散度要提前验证。订单号通常比较均匀，但商户号、城市号、活动号可能天然倾斜。顺序消息如果用低离散度 Key，会把热点压到少数队列。排查时可以按队列观察生产写入量和消费堆积，如果某几个队列明显高，就不是整体容量不足，而是路由维度设计出了热点。`,
  "rocketmq-deep-ep03-producer-send-path": `\n\n排查发送慢时，可以按这条链路逐层定位。先看客户端侧：是否批量太小、同步发送并发不足、连接数不够，或者业务线程被发送等待占满。再看路由和队列：是否所有流量集中到少数 Broker，是否因为故障规避导致可选队列变少。然后看 Broker：putMessage 耗时是否升高，Page Cache 锁是否变长，磁盘 util 和网络带宽是否接近上限。最后看可靠性配置：同步刷盘、同步复制、跨机房复制都会增加等待时间。真正成熟的压测报告，不只写 TPS，还要把消息大小、发送模式、刷盘模式、复制模式、队列数、客户端并发和 P99 延迟一起写清楚。`,
  "rocketmq-deep-ep04-commitlog-pagecache-flush": `\n\n工程实践里，存储问题往往不是突然出现的。磁盘水位升高会先影响文件预分配和清理空间；Page Cache 抖动会先表现为写入最大耗时变长；刷盘线程跟不上会让异步刷盘的风险窗口变大；主从复制变慢又会让同步复制的发送延迟升高。排查时不要只看平均延迟，平均值会掩盖偶发卡顿。更应该看最大写入耗时、P99 延迟、磁盘 await、util、脏页比例、CommitLog 清理速度和 Broker 日志里的存储告警。存储层一旦被打满，上层再多线程也只是把排队换个位置。`,
  "rocketmq-deep-ep05-consumequeue-indexfile": `\n\n线上还有一个常见误区：看到消费慢，就立刻扩消费者。扩容之前要先判断慢在哪里。如果 ConsumeQueue 读取很快，但消费者处理耗时很长，瓶颈在业务逻辑或下游。如果读取 CommitLog 时冷读多，说明堆积时间太久，恢复阶段磁盘读会拖慢消费。如果 Tag 或 SQL 过滤规则复杂，Broker 端过滤也可能消耗明显。排查堆积时，建议同时看每个队列的最大 offset、消费 offset、堆积条数、消息平均大小和消费耗时分布。只看总堆积条数，很容易忽略某个队列倾斜或者某类大消息拖慢恢复。`,
  "rocketmq-deep-ep06-consumer-offset-rebalance": `\n\n重平衡还会影响发布和扩缩容策略。如果一次性重启整个 Consumer Group，所有队列都要重新分配，短时间内重复消费和消费空窗都会增加。更稳的方式是滚动发布，让队列逐步迁移，并观察堆积和失败率。如果使用顺序消费，还要特别关注锁续约和处理耗时：单条消息处理太久，会让队列长时间被一个实例占住，其他实例无法分担。容量设计时，不要只看线程池大小，还要看每个 MessageQueue 的处理耗时是否均匀。队列维度的慢，才是很多消费堆积的真正根因。`,
  "rocketmq-deep-ep07-reliability-idempotency": `\n\n幂等设计最好在建模阶段完成，而不是出事故后临时补。比如支付成功消息，可以用支付单号作为唯一键，先判断当前订单是否已经处于已支付或更后状态，再决定是否执行更新。库存扣减可以用业务流水号加唯一索引，保证同一流水不会重复扣减。通知类消息可以记录发送批次和目标对象，避免重复通知。还要区分可重试错误和不可重试错误：数据库死锁、网络超时可以重试，消息字段缺失、状态机不允许通常应该尽快进入死信。把错误分类做清楚，重试才不会变成放大故障的机器。`,
  "rocketmq-deep-ep08-transaction-message": `\n\n事务消息上线前，建议做三类故障演练。第一，半消息发送成功后，Producer 在本地事务前宕机，验证回查是否能返回回滚或未知。第二，本地事务成功后，提交确认前宕机，验证回查是否能根据事务表提交消息。第三，Broker 多次回查时，验证回查逻辑是否无副作用、可重复执行。还要监控事务回查次数、未知状态数量、半消息堆积和事务表查询耗时。如果这些指标异常，说明业务状态和消息状态正在脱节。事务消息不是少写代码，而是把异常路径显性化，必须认真处理每条岔路。`,
  "rocketmq-deep-ep09-timer-retry-dlq": `\n\n定时和重试还要和业务峰值错开。比如大量订单都按整点创建，如果统一三十分钟后关闭，关闭消息也会在整点后集中到期。更稳的做法是让触发时间带一点自然分布，或者在消费端做限速和批量处理。重试策略也要避免固定短间隔反复冲击故障下游，可以使用逐步退避，并把明显不可恢复的消息尽早隔离。死信处理要形成闭环：告警、查询、定位原因、修复代码或数据、按批次重放。没有重放和审计流程的死信队列，只是把失败藏到了另一个地方。`,
  "rocketmq-deep-ep10-ha-controller-capacity": `\n\n最后给一个可执行的容量验收口径。先做单 Broker 基准，固定 1KB 消息、异步刷盘、异步复制，测出理想写入上限。再切到业务真实消息大小和真实刷盘复制策略，观察吞吐下降多少。接着增加 Topic 和 MessageQueue 数，验证路由和队列调度成本。然后加入消费者，把业务处理耗时、数据库写入和外部接口都放进来，测净消费速率。最后做故障场景：杀 Master、断网络、打满磁盘水位、让下游变慢，记录恢复时间和堆积峰值。这样的结果，才配得上说这套 RocketMQ 集群能承接多少并发。`,
};

for (const ep of episodes) {
  if (scriptExpansions[ep.dir]) {
    ep.script += scriptExpansions[ep.dir];
  }
}

function makeHtml(ep) {
  const starts = ep.scenes.map((_, i) => i * (ep.duration / ep.scenes.length));
  const sceneHtml = ep.scenes.map((scene, index) => {
    const model = { eyebrow: scene[0], title: scene[1], lead: scene[2], kind: scene[3], items: scene[4], left: scene[5], right: scene[6] };
    return `<section id="s${index + 1}" class="scene">
  <div class="scene-content">
    <div class="copy">
      <div class="eyebrow mono">${esc(model.eyebrow)}</div>
      <h1>${esc(model.title)}</h1>
      <p class="lead">${esc(model.lead)}</p>
    </div>
    <div class="stage">${renderViz(model)}</div>
  </div>
</section>`;
  }).join("\n");
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1920, height=1080" />
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <style>${css}</style>
</head>
<body>
  <div id="root" data-composition-id="main" data-start="0" data-duration="${ep.duration}" data-width="1920" data-height="1080">
    <div class="grid"></div><div class="glow g1"></div><div class="glow g2"></div>
    <div class="meta mono"><span><b>${esc(ep.label)}</b> ${esc(ep.title)}</span><span>${esc(ep.theme)}</span></div>
    <audio id="narration" data-start="0" data-duration="${ep.duration}" data-track-index="0" src="assets/narration.wav" data-volume="1"></audio>
    ${sceneHtml}
  </div>
  <script>
    window.__timelines = window.__timelines || {};
    const tl = gsap.timeline({ paused: true });
    const scenes = ${JSON.stringify(ep.scenes.map((_, i) => `#s${i + 1}`))};
    const starts = ${JSON.stringify(starts)};
    const dur = ${ep.duration};
    tl.to(".grid", { x: -90, y: 90, duration: 22, ease: "none", repeat: 13, yoyo: true }, 0);
    tl.to(".g1", { scale: 1.10, x: 58, y: -36, duration: 9, ease: "sine.inOut", repeat: 32, yoyo: true }, 0);
    tl.to(".g2", { scale: 1.08, x: -50, y: 48, duration: 11, ease: "sine.inOut", repeat: 26, yoyo: true }, 0);
    function safeFromTo(selector, fromVars, toVars, at) {
      const targets = gsap.utils.toArray(selector);
      if (targets.length) tl.fromTo(targets, fromVars, toVars, at);
    }
    function enter(sel, t) {
      safeFromTo(sel + " .eyebrow", { x: -58, opacity: 0 }, { x: 0, opacity: 1, duration: .45, ease: "expo.out" }, t + .20);
      safeFromTo(sel + " h1", { y: 68, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .78, ease: "power3.out" }, t + .32);
      safeFromTo(sel + " .lead", { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .62, ease: "power2.out" }, t + .64);
      safeFromTo(sel + " .stage", { x: 86, opacity: 0, scale: .985 }, { x: 0, opacity: 1, scale: 1, duration: .86, ease: "back.out(1.12)" }, t + .36);
      safeFromTo(sel + " .node, " + sel + " .card, " + sel + " .compare-head, " + sel + " .compare-row, " + sel + " .layer", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .52, ease: "power4.out", stagger: .055 }, t + .92);
      safeFromTo(sel + " .arrow", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .56, ease: "circ.out", stagger: .06 }, t + 1.04);
    }
    starts.forEach((t, i) => enter(scenes[i], t));
    for (let i = 0; i < scenes.length - 1; i++) {
      const t = starts[i + 1] - .6;
      tl.to(scenes[i], { opacity: 0, filter: "blur(14px)", duration: .6, ease: "power2.inOut" }, t);
      tl.to(scenes[i + 1], { opacity: 1, filter: "blur(0px)", duration: .6, ease: "power2.inOut" }, t);
    }
    tl.to(scenes[scenes.length - 1], { opacity: 0, filter: "blur(10px)", duration: 1, ease: "sine.inOut" }, dur - 1);
    window.__timelines["main"] = tl;
  </script>
</body>
</html>`;
}

for (const ep of episodes) {
  const dir = path.join(root, ep.dir);
  fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
  const audioDuration = probeAudioDuration(path.join(dir, "assets", "narration.wav"));
  if (audioDuration) {
    ep.duration = Math.ceil(audioDuration) + 1;
  }
  fs.writeFileSync(path.join(dir, "script.txt"), ep.script, "utf8");
  fs.writeFileSync(path.join(dir, "index.html"), makeHtml(ep), "utf8");
  fs.writeFileSync(path.join(dir, "episode.json"), JSON.stringify(ep, null, 2), "utf8");
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({
    name: ep.dir,
    private: true,
    type: "module",
    scripts: {
      check: "npx --yes hyperframes@0.6.119 lint && npx --yes hyperframes@0.6.119 validate && npx --yes hyperframes@0.6.119 inspect --samples 12",
      render: "npx --yes hyperframes@0.6.119 render"
    }
  }, null, 2), "utf8");
}

fs.writeFileSync(path.join(root, "manifest.json"), JSON.stringify(episodes.map((ep) => ({
  dir: ep.dir,
  label: ep.label,
  title: ep.title,
  theme: ep.theme,
  duration: ep.duration,
})), null, 2), "utf8");
