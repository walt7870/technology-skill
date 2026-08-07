import fs from "node:fs";
import path from "node:path";

const root = path.resolve("work/mq_explainer_series");

const css = String.raw`
      * { box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #101411; }
      body { font-family: sans-serif; color: #F2EEE4; }
      .mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #101411; }
      .grid-bg { position: absolute; inset: 0; opacity: .22; background-image: linear-gradient(rgba(242,238,228,.09) 1px, rgba(16,20,17,0) 1px), linear-gradient(90deg, rgba(242,238,228,.09) 1px, rgba(16,20,17,0) 1px); background-size: 80px 80px; }
      .glow { position: absolute; width: 760px; height: 760px; border-radius: 50%; filter: blur(95px); opacity: .20; }
      .g1 { left: -260px; bottom: -280px; background: #E7B75F; }
      .g2 { right: -230px; top: -270px; background: #7AA7C7; }
      .meta { position: absolute; left: 72px; right: 72px; top: 48px; height: 52px; display: flex; justify-content: space-between; align-items: center; color: #B9B3A7; font-size: 23px; z-index: 40; }
      .meta b { color: #F2EEE4; font-weight: 900; }
      .scene { position: absolute; inset: 0; padding: 132px 82px 78px; opacity: 0; filter: blur(16px); }
      #s1 { opacity: 1; filter: blur(0); }
      .scene-content { width: 100%; height: 100%; display: grid; grid-template-columns: .92fr 1.08fr; gap: 58px; align-items: stretch; }
      .copy { display: flex; flex-direction: column; justify-content: center; gap: 26px; min-width: 0; }
      .eyebrow { color: #E7B75F; font-size: 26px; font-weight: 900; letter-spacing: 0; }
      h1 { margin: 0; max-width: 820px; font-size: 80px; line-height: 1.08; font-weight: 900; letter-spacing: 0; }
      .lead { margin: 0; max-width: 780px; color: #D8D1C4; font-size: 31px; line-height: 1.48; font-weight: 360; }
      .takeaway { margin-top: 6px; padding: 20px 26px; border: 2px solid rgba(231,183,95,.55); background: rgba(24,32,28,.78); color: #F2EEE4; font-size: 27px; line-height: 1.38; }
      .stage { position: relative; min-height: 760px; padding: 56px; border: 3px solid rgba(242,238,228,.14); background: rgba(24,32,28,.78); overflow: visible; }
      .stage::after { content: ""; position: absolute; inset: 20px; border: 1px solid rgba(242,238,228,.08); pointer-events: none; }
      .ghost { position: absolute; right: 28px; bottom: 10px; font-size: 104px; line-height: .8; font-weight: 900; color: rgba(242,238,228,.055); z-index: 0; }
      .viz { position: relative; z-index: 2; width: 100%; height: 100%; min-height: 630px; display: flex; align-items: center; justify-content: center; }
      .flow { gap: 16px; }
      .node { min-width: 154px; max-width: 210px; min-height: 86px; padding: 15px 16px; display: flex; flex-direction: column; gap: 7px; align-items: center; justify-content: center; text-align: center; border: 2px solid rgba(242,238,228,.18); background: #202822; color: #F2EEE4; font-size: 21px; line-height: 1.22; font-weight: 850; overflow-wrap: anywhere; }
      .node .sub { color: #B9B3A7; font-size: 19px; font-weight: 720; }
      .node.red { border-color: rgba(242,92,59,.72); }
      .node.green { border-color: rgba(121,210,140,.72); }
      .node.amber { border-color: rgba(231,183,95,.72); }
      .node.blue { border-color: rgba(122,167,199,.72); }
      .arrow { flex: 0 0 44px; height: 4px; background: #79D28C; position: relative; }
      .arrow::after { content: ""; position: absolute; right: -2px; top: -8px; border-left: 16px solid #79D28C; border-top: 10px solid rgba(0,0,0,0); border-bottom: 10px solid rgba(0,0,0,0); }
      .grid-viz { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-content: center; }
      .grid-viz.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .card { min-height: 148px; padding: 24px; border: 2px solid rgba(242,238,228,.16); background: #202822; display: flex; flex-direction: column; gap: 12px; justify-content: center; }
      .card strong { color: #79D28C; font-size: 28px; line-height: 1.16; overflow-wrap: anywhere; }
      .card span { color: #D8D1C4; font-size: 23px; line-height: 1.35; }
      .logs { flex-direction: column; gap: 24px; align-items: stretch; padding: 40px 70px; }
      .log-row { height: 86px; display: flex; align-items: center; gap: 18px; padding: 0 22px; border: 2px solid rgba(242,238,228,.20); background: #202822; }
      .log-name { flex: 0 0 88px; height: 48px; display: flex; align-items: center; justify-content: center; background: #E7B75F; color: #101411; font-size: 22px; font-weight: 900; }
      .record { min-width: 58px; height: 40px; padding: 0 12px; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: #79D28C; color: #101411; font-size: 20px; font-weight: 900; }
      .record.red { background: #F25C3B; }
      .record.blue { background: #7AA7C7; }
      .record.amber { background: #E7B75F; }
      .compare { flex-direction: column; gap: 16px; align-items: stretch; padding: 26px 46px; }
      .compare-head, .compare-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .compare-head div { height: 58px; display: flex; align-items: center; justify-content: center; background: #E7B75F; color: #101411; font-size: 25px; font-weight: 900; }
      .compare-cell { min-height: 82px; padding: 18px 20px; display: flex; align-items: center; justify-content: center; text-align: center; background: #202822; border: 2px solid rgba(242,238,228,.16); color: #D8D1C4; font-size: 23px; line-height: 1.32; }
      .storage { flex-direction: column; gap: 18px; align-items: stretch; padding: 46px 86px; }
      .layer { min-height: 80px; padding: 17px 24px; display: grid; grid-template-columns: 220px 1fr; gap: 18px; align-items: center; background: #202822; border: 2px solid rgba(242,238,228,.16); }
      .layer strong { color: #E7B75F; font-size: 25px; }
      .layer span { color: #D8D1C4; font-size: 23px; line-height: 1.34; }
      .replica { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-content: center; }
      .broker { min-height: 255px; padding: 22px; border: 2px solid rgba(122,167,199,.58); background: #202822; display: flex; flex-direction: column; gap: 15px; }
      .broker strong { color: #F2EEE4; font-size: 29px; }
      .tag { display: inline-flex; min-height: 42px; padding: 8px 14px; align-items: center; justify-content: center; border-radius: 999px; color: #101411; background: #79D28C; font-size: 20px; font-weight: 900; }
      .tag.red { background: #F25C3B; }
      .tag.blue { background: #7AA7C7; }
      .tag.amber { background: #E7B75F; }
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
  const kind = scene.kind || "grid";
  if (kind === "flow") {
    const items = scene.items || [];
    return `<div class="viz flow">${items.map((item, index) => {
      const [head, sub] = splitPair(item);
      const node = `<div class="node ${colors[index % colors.length]}"><span>${esc(head)}</span>${sub ? `<span class="sub">${esc(sub)}</span>` : ""}</div>`;
      return index < items.length - 1 ? `${node}<div class="arrow"></div>` : node;
    }).join("")}</div>`;
  }
  if (kind === "logs") {
    return `<div class="viz logs">${(scene.items || []).map((item, rowIndex) => {
      const [name, values] = splitPair(item);
      return `<div class="log-row"><div class="log-name mono">${esc(name)}</div>${values.split(/\s+/).filter(Boolean).map((v, i) => `<div class="record ${colors[(rowIndex + i) % colors.length]}">${esc(v)}</div>`).join("")}</div>`;
    }).join("")}</div>`;
  }
  if (kind === "compare") {
    const left = scene.left || "Kafka";
    const right = scene.right || "RocketMQ";
    const rawItems = scene.items || [];
    const rows = rawItems.every((item) => !String(item).includes("::")) && rawItems.length % 2 === 0
      ? rawItems.reduce((acc, item, index) => {
          if (index % 2 === 0) acc.push(`${item}::${rawItems[index + 1]}`);
          return acc;
        }, [])
      : rawItems;
    return `<div class="viz compare"><div class="compare-head"><div>${esc(left)}</div><div>${esc(right)}</div></div>${rows.map((item) => {
      const [l, r] = splitPair(item);
      return `<div class="compare-row"><div class="compare-cell">${esc(l)}</div><div class="compare-cell">${esc(r)}</div></div>`;
    }).join("")}</div>`;
  }
  if (kind === "storage") {
    return `<div class="viz storage">${(scene.items || []).map((item) => {
      const [head, desc] = splitPair(item);
      return `<div class="layer"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
    }).join("")}</div>`;
  }
  if (kind === "replica") {
    return `<div class="viz replica">${(scene.items || []).map((item, index) => {
      const [head, desc] = splitPair(item);
      const tags = desc.split(/\s+/).filter(Boolean);
      return `<div class="broker"><strong>${esc(head)}</strong>${tags.map((tag, i) => `<span class="tag ${colors[(index + i) % colors.length]}">${esc(tag)}</span>`).join("")}</div>`;
    }).join("")}</div>`;
  }
  const cols = (scene.items || []).length >= 5 ? " three" : "";
  return `<div class="viz grid-viz${cols}">${(scene.items || []).map((item) => {
    const [head, desc] = splitPair(item);
    return `<div class="card"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
  }).join("")}</div>`;
}

const kafkaMore = [
  {
    dir: "kafka-ep05-cluster-controller",
    code: "K05",
    label: "Kafka 科普 / 第05集",
    title: "Broker、Cluster 与 Controller",
    theme: "主题：谁在管理整个集群",
    script: "这一集看 Kafka 集群。Broker 是真正存数据和处理请求的节点，多个 Broker 组成 Cluster。Topic 的 Partition 会分布在不同 Broker 上，每个分区还有 Leader 和 Follower。Producer 和 Consumer 实际都和 Leader 交互。Controller 负责分区 Leader 选举、节点变更和元数据协调。早期 Kafka 依赖 ZooKeeper 管理元数据，新版本逐步转向 KRaft，让 Kafka 自己通过 Raft 管理控制面。理解这一层，才能看懂为什么 Broker 挂了以后，客户端还能继续读写。",
    scenes: [
      ["集群", "Broker 是 Kafka 的工作节点", "每个 Broker 承担请求处理、日志存储、复制同步和网络传输。", "flow", ["Producer::写入请求", "Broker::存储与转发", "Consumer::读取请求"]],
      ["分布", "Partition 分散在多个 Broker", "Topic 不是存在一台机器上，而是被拆成多个分区散落到集群。", "logs", ["P0::B1 leader B2 replica", "P1::B2 leader B3 replica", "P2::B3 leader B1 replica"]],
      ["控制面", "Controller 负责元数据变化", "节点上下线、Leader 切换、分区迁移，都需要一个控制者协调。", "grid", ["Leader 选举::决定哪个副本对外服务", "元数据广播::把拓扑变化通知客户端", "故障处理::Broker 掉线后重新分配职责", "集群视图::维护 Topic 和 Partition 状态"]],
      ["KRaft", "KRaft 把控制面收回 Kafka", "新的架构用 Raft 管理元数据，减少外部 ZooKeeper 依赖。", "compare", ["ZooKeeper 模式::外部系统保存元数据", "KRaft 模式::Kafka 控制器仲裁元数据"], "旧模式", "新模式"],
      ["总结", "先分清数据面和控制面", "Broker 处理数据读写，Controller 处理集群决策，两者合起来才是完整 Kafka。", "grid", ["数据面::读写日志与复制数据", "控制面::管理元数据和故障切换", "客户端::根据元数据找到 Leader", "可靠性::依赖副本和选举机制"]],
    ],
  },
  {
    dir: "kafka-ep06-producer-write-path",
    code: "K06",
    label: "Kafka 科普 / 第06集",
    title: "Producer 写入路径",
    theme: "主题：消息怎样进入分区",
    script: "Producer 写入 Kafka 时，不是来一条就立刻发一条。客户端会先拿到 Topic 元数据，知道每个 Partition 的 Leader 在哪个 Broker。消息根据 Key、轮询或自定义分区器进入某个分区。然后 Producer 会在本地批量聚合，配合 linger.ms、batch.size 和 compression，把多条消息合并成更大的请求。真正发到 Broker 后，acks 决定等待到什么程度才算成功。acks 为零最快但不可靠，acks 为一等 Leader 写入，acks 为 all 会等待同步副本确认。吞吐、延迟和可靠性，就是在这里做权衡。",
    scenes: [
      ["路径", "Producer 先找 Leader", "客户端根据元数据把请求发给对应 Partition 的 Leader。", "flow", ["元数据::Topic 路由", "分区器::选择 Partition", "Leader::接收写入", "日志::追加消息"]],
      ["分区", "Key 影响路由稳定性", "同一个 Key 通常落入同一分区，便于保持局部顺序。", "logs", ["P0::A B C", "P1::7788 7788 7788", "P2::X Y Z"]],
      ["批量", "批量发送换取吞吐", "linger.ms 等一等，batch.size 攒一攒，compression 减少网络字节。", "grid", ["linger.ms::等待更多消息进入批次", "batch.size::控制批次最大容量", "compression::减少网络和磁盘压力", "buffer.memory::限制客户端缓冲区"]],
      ["确认", "acks 决定写入确认强度", "等待越多副本确认，可靠性越强，延迟也可能更高。", "grid", ["acks=0::不等确认，风险最高", "acks=1::Leader 写入即成功", "acks=all::同步副本确认后成功", "retries::失败后自动重试"]],
      ["取舍", "写入性能是组合参数", "Producer 调优不能只看一个参数，要把批量、压缩、确认和重试放在一起看。", "compare", ["低延迟::小批次，少等待，确认较弱", "高可靠::acks=all，幂等，足够副本"], "速度优先", "可靠优先"],
    ],
  },
  {
    dir: "kafka-ep07-replica-isr",
    code: "K07",
    label: "Kafka 科普 / 第07集",
    title: "副本、ISR 与高水位",
    theme: "主题：Kafka 怎样避免读到不安全数据",
    script: "Kafka 的可靠性靠副本机制。每个 Partition 有一个 Leader 和多个 Follower，客户端读写 Leader，Follower 从 Leader 拉取数据。ISR 是跟得上的副本集合，也就是 In Sync Replicas。acks 为 all 时，Leader 通常要等 ISR 中足够副本确认后才返回成功。高水位 High Watermark 表示已经被安全复制、消费者可以看到的位置。Leader 后面可能还有尚未复制完成的数据，不能随便暴露给消费者。理解 ISR 和高水位，就能理解 Kafka 为什么既能高吞吐，又能控制故障时的数据一致性边界。",
    scenes: [
      ["副本", "一个分区有多个副本", "Leader 对外服务，Follower 跟随复制，副本分散到不同 Broker。", "replica", ["Broker 1::P0 Leader P1 Follower", "Broker 2::P0 Follower P2 Leader", "Broker 3::P0 Follower P1 Leader"]],
      ["ISR", "ISR 表示还跟得上的副本", "副本落后太多就会被移出 ISR，避免拖慢安全确认。", "grid", ["Leader::接收读写请求", "Follower::从 Leader 拉取日志", "ISR::同步状态健康的副本", "Lag::副本落后的距离"]],
      ["高水位", "High Watermark 是可见边界", "消费者只能读到已经安全复制的位置，后面的数据还不稳定。", "logs", ["P0::0 1 2 HW 4 5", "可见::0 1 2", "未提交::4 5"]],
      ["故障", "Leader 故障后重新选举", "新 Leader 要从安全副本中产生，减少丢数据和数据倒退。", "flow", ["Leader 掉线", "Controller 发现", "ISR 中选举", "客户端刷新路由"]],
      ["总结", "副本不是备份这么简单", "它同时影响写入确认、故障切换、消费者可见位置和数据一致性。", "grid", ["可靠性::多副本容忍节点故障", "一致性::高水位限制可读范围", "可用性::Leader 切换继续服务", "成本::复制会消耗网络和磁盘"]],
    ],
  },
  {
    dir: "kafka-ep08-consumer-group",
    code: "K08",
    label: "Kafka 科普 / 第08集",
    title: "Consumer Group 与 Rebalance",
    theme: "主题：消费并行是怎样分配的",
    script: "Kafka 的消费并行主要靠 Consumer Group。一个 Group 里可以有多个 Consumer，同一个 Partition 在同一时刻只能分配给组内一个 Consumer。这样既能并行消费，又能避免同一组内重复处理。Consumer 加入、退出、超时，或者 Topic 分区变化时，都会触发 Rebalance。Rebalance 会重新分配 Partition，期间可能短暂停顿。要减少抖动，需要合理设置 session.timeout、heartbeat.interval 和 max.poll.interval，也要避免消费者处理太慢。理解 Group，才能理解 Kafka 的扩容方式：加 Consumer 只能提升到 Partition 数量上限。",
    scenes: [
      ["分组", "Consumer Group 是消费进度的单位", "同一个 Group 共享一份分区分配和 Offset 进度。", "flow", ["Topic", "Group A::服务在线", "Consumer 1", "Consumer 2"]],
      ["分配", "一个 Partition 只给组内一个 Consumer", "组内避免重复，组间可以独立读取同一份事件。", "logs", ["P0::Consumer-1", "P1::Consumer-2", "P2::Consumer-1", "P3::Consumer-2"]],
      ["扩容", "Consumer 数量受 Partition 限制", "Consumer 多于 Partition 时，多出来的实例会空闲。", "compare", ["4 个 Partition::最多 4 路并行", "6 个 Consumer::有 2 个会空闲"], "分区", "消费者"],
      ["重平衡", "Rebalance 重新分配分区", "成员变化会触发重新分配，带来短暂停顿和状态迁移成本。", "flow", ["心跳异常", "成员变更", "重新分配", "恢复消费"]],
      ["实践", "消费稳定性看心跳和处理时长", "处理逻辑太慢，可能让协调器误判消费者已经失联。", "grid", ["heartbeat.interval::定期证明自己还活着", "session.timeout::心跳失效判定时间", "max.poll.interval::两次 poll 的最长间隔", "assignor::分区分配策略"]],
    ],
  },
  {
    dir: "kafka-ep09-delivery-semantics",
    code: "K09",
    label: "Kafka 科普 / 第09集",
    title: "投递语义与幂等 Producer",
    theme: "主题：至少一次、最多一次、精确一次",
    script: "Kafka 常见的投递语义有三类。最多一次，是先提交进度再处理，失败时可能丢消息。至少一次，是先处理再提交，失败重试时可能重复。精确一次不是魔法，它要求 Producer、Broker、Consumer 和下游处理共同配合。Producer 端的幂等能力会给写入请求加序列号，Broker 可以识别重试造成的重复写入。它解决的是单个 Producer 到单个分区的重复写入问题。真正端到端的精确一次，还需要事务和下游系统的语义配合。不要只记名词，要看失败发生在哪一步。",
    scenes: [
      ["语义", "投递语义来自失败顺序", "先处理还是先提交 Offset，会决定丢失和重复的风险。", "grid", ["最多一次::可能丢，不重复", "至少一次::不轻易丢，可能重复", "精确一次::需要事务和幂等配合", "端到端::还取决于下游系统"]],
      ["最多一次", "先提交再处理会丢数据", "提交成功后进程崩溃，消息不会再被读取。", "flow", ["读取消息", "提交 Offset", "处理业务", "进程崩溃"]],
      ["至少一次", "先处理再提交会重复", "处理成功后提交失败，重启后会再次处理同一条消息。", "flow", ["读取消息", "处理业务", "提交失败", "重新消费"]],
      ["幂等", "幂等 Producer 识别重复写入", "序列号让 Broker 判断重试请求是不是已经写过。", "logs", ["P0::seq0 seq1 seq2 retry2", "Broker::保留 seq0 seq1 seq2"]],
      ["边界", "精确一次要看完整链路", "Kafka 内部能提供事务能力，但业务数据库、缓存和外部接口也要配合。", "compare", ["Kafka 内部::幂等和事务可控", "业务外部::需要幂等键或事务协调"], "消息系统", "业务系统"],
    ],
  },
  {
    dir: "kafka-ep10-transactions",
    code: "K10",
    label: "Kafka 科普 / 第10集",
    title: "Kafka 事务机制",
    theme: "主题：读处理写怎样成为一个原子过程",
    script: "Kafka 事务主要解决流式处理里的读、处理、写一致性。一个应用从输入 Topic 读消息，处理后写到输出 Topic，同时还要提交输入 Offset。如果写出成功但 Offset 没提交，会重复处理；如果 Offset 提交了但写出失败，又会丢结果。事务把输出消息和 Offset 提交放到同一个原子边界里。Producer 需要配置 transactional.id，事务协调器会管理事务状态。Consumer 使用 read_committed 时，只读取已提交事务的数据。这个机制适合 Kafka 到 Kafka 的流处理链路，但并不自动包住所有外部数据库操作。",
    scenes: [
      ["问题", "流处理有两个结果要同时成功", "输出消息和输入 Offset 必须一起提交，才能避免链路不一致。", "flow", ["输入 Topic", "处理逻辑", "输出 Topic", "提交 Offset"]],
      ["事务", "事务把写出和进度绑在一起", "要么输出消息可见且 Offset 提交，要么都不可见。", "grid", ["transactional.id::标识事务 Producer", "事务协调器::记录事务状态", "sendOffsetsToTransaction::把 Offset 纳入事务", "commitTransaction::原子提交结果"]],
      ["隔离", "read_committed 只读已提交数据", "未提交事务里的消息不会暴露给严格消费者。", "logs", ["可见::0 1 2 commit", "隐藏::3 4 pending", "回滚::5 abort"]],
      ["边界", "事务不是跨系统万能锁", "Kafka 事务强在 Kafka 内部流处理，外部数据库还需要自己的幂等或事务设计。", "compare", ["Kafka Topic::事务可控", "外部数据库::需要本地事务或幂等键"], "内部", "外部"],
      ["总结", "事务解决的是处理链一致性", "它让消费进度和输出结果对齐，而不是让所有业务副作用自动精确一次。", "grid", ["适合::Kafka 到 Kafka 流处理", "不适合::随意包住外部接口", "代价::吞吐和延迟会受影响", "关键::隔离级别和事务边界"]],
    ],
  },
  {
    dir: "kafka-ep11-storage-log",
    code: "K11",
    label: "Kafka 科普 / 第11集",
    title: "存储结构：Segment、Index、Retention",
    theme: "主题：日志怎样在磁盘上组织",
    script: "Kafka 的底层存储围绕追加日志展开。每个 Partition 对应一组日志文件，日志会被切成多个 Segment。Segment 不是只有数据文件，还会有 Offset Index 和 Time Index，帮助按 Offset 或时间快速定位大概位置。Kafka 写入是顺序追加，适合磁盘吞吐；读取时通过索引定位，再顺序扫描。Retention 决定数据保留多久或保留多大。Log Compaction 则按 Key 保留较新的值，适合状态快照类 Topic。理解存储结构，就能理解 Kafka 为什么擅长大吞吐事件流，而不是随机更新数据库。",
    scenes: [
      ["日志", "Partition 是一组日志段", "日志不断追加，达到大小或时间阈值后切成新的 Segment。", "storage", ["Partition", "Segment-000 存历史消息", "Segment-001 继续追加", "Segment-002 当前活跃段"]],
      ["索引", "索引帮助快速定位", "Offset Index 和 Time Index 只定位附近位置，之后仍然顺序扫描。", "grid", ["log 文件::保存消息数据", "index 文件::Offset 到物理位置", "timeindex 文件::时间到 Offset", "顺序扫描::从附近位置继续读取"]],
      ["保留", "Retention 控制删除旧段", "Kafka 不是无限存储，清理策略要和业务回放窗口匹配。", "grid", ["retention.ms::按时间保留", "retention.bytes::按大小保留", "segment.bytes::控制段大小", "cleanup.policy::delete 或 compact"]],
      ["压缩", "Log Compaction 按 Key 保留新值", "相同 Key 的旧值可以被清理，保留更接近最新状态的日志。", "logs", ["压缩前::A1 B1 A2 C1 A3", "压缩后::B1 C1 A3"]],
      ["边界", "Kafka 适合追加，不适合随机修改", "它追求顺序写、批量读和可回放，而不是像数据库一样原地更新。", "compare", ["Kafka::追加日志，保留历史", "数据库::随机查询，原地更新"], "事件日志", "业务数据库"],
    ],
  },
  {
    dir: "kafka-ep12-performance",
    code: "K12",
    label: "Kafka 科普 / 第12集",
    title: "高吞吐从哪里来",
    theme: "主题：顺序写、批量、页缓存和零拷贝",
    script: "Kafka 高吞吐不是单靠一个技巧。第一是顺序追加，磁盘顺序写比随机写友好得多。第二是批量，Producer 批量发送，Broker 批量写入，Consumer 批量拉取。第三是页缓存，Kafka 很多读写依赖操作系统 Page Cache，让热数据直接从内存返回。第四是零拷贝，文件数据可以更少经过用户态拷贝，降低 CPU 消耗。再加上压缩、分区并行和网络顺序传输，Kafka 才能支撑大规模事件流。调优时要同时看吞吐、延迟、CPU、磁盘和网络，而不是只追一个指标。",
    scenes: [
      ["组合", "Kafka 高吞吐靠组合拳", "顺序写、批量、缓存、零拷贝和分区并行一起工作。", "grid", ["顺序追加::减少随机磁盘开销", "批量处理::摊薄网络和系统调用", "Page Cache::热数据走内存", "零拷贝::降低 CPU 拷贝成本"]],
      ["顺序写", "日志追加适合磁盘", "Kafka 不做原地更新，写入路径更接近持续追加。", "logs", ["P0::0 1 2 3 4 new", "磁盘::顺序追加"]],
      ["批量", "批量是吞吐的核心杠杆", "批越大，单位消息成本越低，但等待时间也可能变长。", "flow", ["Producer Batch", "Network Request", "Broker Append", "Consumer Fetch"]],
      ["缓存", "Page Cache 让热数据更快", "刚写入的数据常在页缓存里，消费者读取时不一定真的打到磁盘。", "storage", ["Producer", "写入日志同时进入 Page Cache", "Consumer", "从 Page Cache 读取热数据"]],
      ["调优", "不要只调一个参数", "批量、压缩、分区、ACK、磁盘和网络要一起观测。", "grid", ["吞吐::messages/s 和 bytes/s", "延迟::端到端等待时间", "资源::CPU、磁盘、网络", "稳定性::请求队列和复制延迟"]],
    ],
  },
  {
    dir: "kafka-ep13-topic-planning",
    code: "K13",
    label: "Kafka 科普 / 第13集",
    title: "Topic 与容量规划",
    theme: "主题：分区数量不是越多越好",
    script: "设计 Kafka Topic 时，要同时考虑业务语义和容量。Topic 先按事件类型划分，让消费者能清楚知道自己订阅的是什么。Partition 数量决定并行上限，也影响单分区顺序范围。分区太少，吞吐和消费者并行受限；分区太多，会增加元数据、文件句柄、内存、重平衡和恢复成本。副本因子影响可用性和存储成本，保留策略影响磁盘容量。一个实用做法是先估算峰值写入、消息大小、保留时长和消费并行，再决定分区和副本，而不是上线后凭感觉扩。",
    scenes: [
      ["语义", "先让 Topic 表达事件类型", "名称应该说清数据是什么，而不是只反映某个服务名。", "grid", ["好名称::order_created", "坏倾向::all_messages", "消费者视角::能快速判断是否订阅", "治理视角::便于权限和血缘管理"]],
      ["分区", "Partition 决定并行上限", "写入、读取和顺序边界都和分区数量相关。", "logs", ["P0::C1", "P1::C2", "P2::C3", "P3::C4"]],
      ["成本", "分区太多也会变贵", "元数据、文件句柄、Leader 选举和 Rebalance 都会变重。", "grid", ["元数据::Controller 维护更多状态", "文件句柄::每个分区有多个日志文件", "恢复时间::故障后迁移更多副本", "重平衡::消费者分配更复杂"]],
      ["容量", "容量要从峰值倒推", "用消息大小、峰值流量和保留窗口估算磁盘与网络压力。", "flow", ["峰值 QPS", "平均消息大小", "保留时长", "磁盘容量"]],
      ["总结", "Topic 设计是长期约束", "分区、Key、保留策略和消费者组都会影响后续扩容方式。", "grid", ["业务语义::决定 Topic 边界", "吞吐目标::决定分区规模", "可用性::决定副本因子", "回放窗口::决定保留策略"]],
    ],
  },
  {
    dir: "kafka-ep14-security-ops",
    code: "K14",
    label: "Kafka 科普 / 第14集",
    title: "安全、治理与运维观测",
    theme: "主题：线上 Kafka 看什么",
    script: "Kafka 上线后，核心不只是能跑，还要可观测、可治理、可恢复。安全上通常会配置认证、授权和传输加密，限制谁能读写哪些 Topic。治理上要管理 Topic 命名、权限、保留策略和 Schema 演进，避免消息格式随意变化。运维上重点看 Broker 磁盘、网络、请求延迟、Under Replicated Partitions、ISR 抖动、Consumer Lag 和 Controller 状态。Consumer Lag 很重要，但它不是唯一指标。Lag 增加可能是消费者慢，也可能是上游突然放量、下游卡住或 Rebalance 频繁。要从整条链路看问题。",
    scenes: [
      ["安全", "先控制谁能读写", "认证确认身份，授权限制资源，TLS 保护传输。", "grid", ["认证::确认客户端是谁", "授权::限制 Topic 操作", "加密::保护网络传输", "审计::追踪访问行为"]],
      ["治理", "消息格式要可演进", "字段新增、删除和类型变化都可能影响消费者。", "grid", ["Topic 命名::稳定表达业务事件", "Schema::约束消息结构", "兼容性::保护旧消费者", "生命周期::保留和清理规则"]],
      ["观测", "线上先看副本和延迟", "副本不同步、请求变慢、磁盘逼近上限，都可能放大故障。", "grid", ["URP::副本不足", "ISR 抖动::复制不稳定", "Request Latency::请求延迟", "Disk Usage::磁盘使用率"]],
      ["Lag", "Consumer Lag 要结合上下游看", "Lag 上升不一定是消费者代码问题，也可能是流量或下游压力。", "flow", ["Producer 放量", "Broker 堆积", "Consumer 处理", "下游写入"]],
      ["恢复", "运维目标是可恢复", "扩容、迁移、限流、降级和重放都要提前设计。", "grid", ["扩容::增加 Broker 或分区", "迁移::重新分配副本", "限流::保护集群资源", "重放::从 Offset 恢复处理"]],
    ],
  },
  {
    dir: "kafka-ep15-stream-ecosystem",
    code: "K15",
    label: "Kafka 科普 / 第15集",
    title: "Kafka Streams、Connect 与生态",
    theme: "主题：Kafka 不只是消息队列",
    script: "很多人只把 Kafka 当消息队列，但它的生态更接近事件流平台。Kafka Connect 用来连接外部系统，比如数据库、搜索、对象存储和数仓，把数据导入或导出 Kafka。Kafka Streams 是客户端侧流处理库，可以做过滤、聚合、Join 和状态计算。ksqlDB 则提供更接近 SQL 的流式查询方式。生态能力的价值，是让 Kafka 成为数据流动的中枢，而不只是应用之间的缓冲区。也要注意边界：复杂计算、超大状态和强事务场景，可能更适合专门的流计算框架或数据库系统。",
    scenes: [
      ["定位", "Kafka 更像事件流平台", "消息只是入口，持续流动的数据才是核心。", "flow", ["业务系统", "Kafka", "流处理", "数据系统"]],
      ["Connect", "Connect 负责系统连接", "Source 把外部数据写入 Kafka，Sink 把 Kafka 数据写到外部系统。", "compare", ["Source Connector::数据库到 Kafka", "Sink Connector::Kafka 到数仓"], "导入", "导出"],
      ["Streams", "Streams 做应用内流处理", "它是客户端库，不是单独集群，适合嵌入服务做实时计算。", "grid", ["过滤::只保留关心事件", "聚合::按 Key 计算状态", "Join::关联多条流", "状态存储::保存中间结果"]],
      ["平台", "生态让数据流动标准化", "统一通过 Topic 组织事件，多个系统围绕事件流协作。", "flow", ["CDC", "Topic", "实时看板", "搜索索引"]],
      ["边界", "生态不是万能替代品", "复杂计算、超大状态、强查询仍要选择合适系统。", "compare", ["Kafka 生态::流动和分发", "专门系统::复杂计算和查询"], "事件流", "计算存储"],
    ],
  },
  {
    dir: "kafka-ep16-scenarios",
    code: "K16",
    label: "Kafka 科普 / 第16集",
    title: "Kafka 适合什么场景",
    theme: "主题：强项和边界",
    script: "Kafka 最适合大吞吐、可回放、多消费者的事件流场景。比如日志采集、埋点、订单事件分发、实时数仓、CDC 数据同步和流式计算。它的优势是吞吐高、生态强、保留历史、消费者彼此独立。它不适合所有消息场景。比如大量细粒度延迟消息、复杂按消息状态管理、强业务事务工作流，或者需要非常简单的运维模型时，Kafka 可能不是最省心的选择。选型时不要只问谁性能高，要问事件是否需要长期保留，是否有多路消费，是否需要回放，是否能接受分区内顺序这个模型。",
    scenes: [
      ["强项", "Kafka 擅长事件流", "高吞吐、可回放、多订阅，是它的核心优势。", "grid", ["日志采集::大量追加写入", "埋点分析::多系统读取", "CDC::数据库变更流", "实时数仓::持续导入"]],
      ["多路", "一份事件可以服务多个系统", "消费者组之间互不影响，每个系统维护自己的进度。", "flow", ["订单事件", "风控", "通知", "数仓"]],
      ["回放", "保留历史带来恢复能力", "新应用可以从旧 Offset 开始读，故障后也能重放。", "logs", ["事件流::0 1 2 3 4 5 6", "新服务::从 2 开始"]],
      ["边界", "不是所有消息都适合 Kafka", "延迟任务、复杂状态和强业务工作流要谨慎。", "grid", ["延迟消息::不是 Kafka 原生强项", "任务队列::单条任务状态较重", "全局顺序::需要额外设计", "小团队运维::成本可能偏高"]],
      ["选型", "用问题反推技术", "是否需要回放、多路消费、大吞吐和事件平台生态，是 Kafka 选型关键。", "compare", ["适合::事件流、日志、数仓", "谨慎::任务调度、强事务流程"], "优先选择", "另做评估"],
    ],
  },
];

const rocket = [
  {
    dir: "rocketmq-ep01-overview",
    code: "R01",
    label: "RocketMQ 科普 / 第01集",
    title: "RocketMQ 是什么",
    theme: "主题：面向业务消息的分布式消息系统",
    script: "RocketMQ 是面向业务消息场景设计的分布式消息系统。它同样支持 Topic、Producer、Consumer、Broker 这些概念，但设计重心和 Kafka 不完全一样。Kafka 更像事件流平台，强调日志、吞吐、回放和生态；RocketMQ 更强调业务消息能力，比如事务消息、定时消息、顺序消息、重试和死信队列。一个粗略理解是：Kafka 擅长把海量事件变成可回放的数据流，RocketMQ 擅长支撑电商、交易、订单这类业务流程里的可靠消息。后面我们按架构、模型、存储、可靠性和场景逐层拆开。",
    scenes: [
      ["定位", "RocketMQ 更贴近业务消息", "它关注消息可靠投递、业务状态衔接和失败补偿。", "grid", ["可靠消息::降低业务链路丢失风险", "定时消息::按时间触发消费", "事务消息::连接本地事务和消息发送", "死信队列::沉淀无法成功消费的消息"]],
      ["对比", "Kafka 和 RocketMQ 关注点不同", "两者都能做消息，但抽象重点不同。", "compare", ["事件流、日志、回放", "业务消息、事务、定时"], "Kafka", "RocketMQ"],
      ["角色", "核心角色并不陌生", "Producer 发送消息，Broker 存储消息，Consumer 消费消息。", "flow", ["Producer", "Broker", "Consumer", "业务系统"]],
      ["能力", "RocketMQ 内置更多业务消息能力", "事务、延迟、重试、死信和顺序，都是常见业务链路会遇到的问题。", "grid", ["事务消息::先半消息，再确认提交", "延迟消息::到时间后再投递", "顺序消息::按队列保持顺序", "重试死信::失败后可控补偿"]],
      ["开局", "先按业务流程理解它", "如果 Kafka 是事件时间线，RocketMQ 更像业务动作的可靠传递层。", "compare", ["Kafka::数据流中枢", "RocketMQ::业务消息中枢"], "事件流", "业务消息"],
    ],
  },
  {
    dir: "rocketmq-ep02-architecture",
    code: "R02",
    label: "RocketMQ 科普 / 第02集",
    title: "NameServer、Broker 与路由",
    theme: "主题：RocketMQ 怎样找到消息存储节点",
    script: "RocketMQ 的架构里，NameServer 负责轻量级路由发现。Broker 启动后会向 NameServer 注册自己的 Topic 路由信息，Producer 和 Consumer 从 NameServer 拉取路由，再直接连接 Broker。NameServer 本身通常是无状态的，多台之间不强同步，这让它比较简单。Broker 才是真正存消息、处理发送和消费请求的节点。对比 Kafka，Kafka 客户端通常从 Broker 获取集群元数据，控制面依赖 Controller；RocketMQ 则把路由发现单独抽成 NameServer。理解这个差异，后面看扩容和故障恢复会更清晰。",
    scenes: [
      ["路由", "NameServer 负责发现 Broker", "客户端先拿路由，再直连 Broker 发送和消费。", "flow", ["Broker 注册", "NameServer", "Producer 拉路由", "Broker 写入"]],
      ["无状态", "NameServer 设计很轻", "多台 NameServer 之间不强依赖，客户端可以连接多个地址。", "grid", ["路由注册::Broker 定期上报", "路由查询::客户端主动拉取", "轻量部署::多节点提升可用性", "无强同步::简化控制面"]],
      ["Broker", "Broker 是数据面核心", "消息存储、刷盘、消费拉取、重试和定时都围绕 Broker 展开。", "grid", ["存储消息::CommitLog 和队列索引", "处理发送::接收 Producer 请求", "处理消费::响应 Consumer 拉取", "管理重试::维护失败消息流转"]],
      ["对比", "路由发现方式不同", "Kafka 元数据更多由 Broker 和 Controller 体系承载，RocketMQ 单独使用 NameServer。", "compare", ["Broker/Controller 元数据", "NameServer 路由发现"], "Kafka", "RocketMQ"],
      ["总结", "NameServer 管路由，Broker 管数据", "这条边界是理解 RocketMQ 架构的入口。", "flow", ["NameServer::路由", "Broker::存储", "Producer::发送", "Consumer::消费"]],
    ],
  },
  {
    dir: "rocketmq-ep03-topic-queue",
    code: "R03",
    label: "RocketMQ 科普 / 第03集",
    title: "Topic 与 MessageQueue",
    theme: "主题：RocketMQ 的并行单位",
    script: "RocketMQ 里 Topic 也是消息分类，但真正承载并行的是 MessageQueue。一个 Topic 会有多个队列，队列分布在不同 Broker 上。Producer 发送消息时，会根据路由选择某个 MessageQueue；Consumer 消费时，也会分配到若干队列。这个结构和 Kafka 的 Topic 加 Partition 很像：Kafka 的 Partition 是存储、顺序和并行边界；RocketMQ 的 MessageQueue 也承担类似职责。差异在于 RocketMQ 的业务消息能力更多围绕队列展开，比如顺序消息会要求同一业务 Key 进入同一个队列，并由消费者按队列串行处理。",
    scenes: [
      ["模型", "Topic 下面是 MessageQueue", "Topic 表示消息分类，MessageQueue 承担并行和顺序边界。", "logs", ["Q0::0 1 2", "Q1::0 1 2", "Q2::0 1 2"]],
      ["分布", "队列可以分布在不同 Broker", "一个 Topic 的多个队列可以落到多台 Broker 上。", "replica", ["Broker A::Q0 Q3", "Broker B::Q1 Q4", "Broker C::Q2 Q5"]],
      ["发送", "Producer 按路由选择队列", "普通消息可以轮询，顺序消息通常按业务 Key 选择固定队列。", "flow", ["Producer", "路由信息", "MessageQueue", "Broker"]],
      ["对比", "MessageQueue 类似 Kafka Partition", "两者都是并行和局部顺序的关键边界。", "compare", ["Partition 决定并行和顺序", "MessageQueue 决定并行和顺序"], "Kafka", "RocketMQ"],
      ["总结", "队列数量决定消费并行度", "扩容消费者之前，要先看 Topic 下有多少可分配队列。", "grid", ["并行度::队列数量限制上限", "顺序性::单队列内更容易保持", "负载均衡::队列分配给消费者", "规划::按吞吐和业务 Key 设计"]],
    ],
  },
  {
    dir: "rocketmq-ep04-producer-send",
    code: "R04",
    label: "RocketMQ 科普 / 第04集",
    title: "Producer 发送路径",
    theme: "主题：同步、异步、单向与队列选择",
    script: "RocketMQ Producer 发送消息前，会先从 NameServer 获取 Topic 路由。普通发送可以同步、异步或单向。同步发送等待结果，适合重要消息；异步发送通过回调拿结果，适合高吞吐但仍关心成功失败；单向发送不等待响应，延迟低但可靠性弱。发送时还要选择 MessageQueue，普通消息可以轮询，顺序消息会按业务 Key 固定到同一队列。对比 Kafka，Kafka Producer 更强调批量、压缩、acks 和分区器；RocketMQ Producer 更常被业务直接感知发送模式、队列选择和事务消息入口。",
    scenes: [
      ["路由", "发送前先拿 Topic 路由", "Producer 通过 NameServer 知道哪些 Broker 有目标队列。", "flow", ["Producer", "NameServer", "路由表", "Broker"]],
      ["模式", "三种发送模式取舍不同", "同步看结果，异步看回调，单向追求低延迟。", "grid", ["同步发送::等待 Broker 响应", "异步发送::回调处理结果", "单向发送::不等待返回", "批量发送::减少请求开销"]],
      ["队列", "队列选择影响顺序和负载", "普通消息均衡分散，顺序消息按 Key 固定队列。", "logs", ["Q0::order-1 order-1", "Q1::order-2 order-2", "Q2::order-3 order-3"]],
      ["对比", "Producer 关注点不一样", "Kafka 偏批量日志写入，RocketMQ 偏业务发送模式和消息类型。", "compare", ["batch、compression、acks", "send mode、queue、message type"], "Kafka", "RocketMQ"],
      ["总结", "发送不是只调用 send", "路由、模式、队列选择和失败处理共同决定可靠性。", "grid", ["路由发现::找到 Broker", "发送模式::决定等待方式", "队列选择::影响顺序", "异常处理::重试或补偿"]],
    ],
  },
  {
    dir: "rocketmq-ep05-consumer-model",
    code: "R05",
    label: "RocketMQ 科普 / 第05集",
    title: "Consumer Group 与消费模式",
    theme: "主题：集群消费和广播消费",
    script: "RocketMQ Consumer 也有 Consumer Group。常见模式有集群消费和广播消费。集群消费下，同一个 Group 内的多个 Consumer 共同分摊队列，一条消息通常只被组内一个实例处理。广播消费下，组内每个 Consumer 都会收到一份消息，适合本地缓存刷新这类场景。RocketMQ 的 PushConsumer 不是 Broker 主动推到客户端，本质上仍然是客户端长轮询拉取，只是 API 形态像推送。对比 Kafka，Kafka 的 Consumer Group 也是分区分配模型；RocketMQ 这里对应的是队列分配模型。理解消费模式，才能避免重复消费和并行度误判。",
    scenes: [
      ["分组", "Consumer Group 是负载均衡单位", "同组实例共同分摊 Topic 下的 MessageQueue。", "logs", ["Q0::Consumer-A", "Q1::Consumer-B", "Q2::Consumer-A"]],
      ["集群", "集群消费分摊消息", "同一条消息通常只被同组一个 Consumer 处理。", "grid", ["适合::订单处理、库存扣减", "特点::组内负载均衡", "风险::仍需业务幂等", "扩容::受队列数量限制"]],
      ["广播", "广播消费每个实例都收到", "适合配置刷新、本地缓存更新，不适合普通业务扣减。", "grid", ["适合::缓存刷新", "特点::每个实例都消费", "注意::处理逻辑必须可重复", "进度::各实例独立维护"]],
      ["Push", "PushConsumer 本质仍是拉取", "客户端长轮询拉 Broker，API 让业务像接收推送。", "flow", ["Consumer 长轮询", "Broker 挂起请求", "消息到达", "返回消费"]],
      ["对比", "分配单位不同，思想相近", "Kafka 分配 Partition，RocketMQ 分配 MessageQueue。", "compare", ["Consumer Group 分配 Partition", "Consumer Group 分配 MessageQueue"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep06-order-message",
    code: "R06",
    label: "RocketMQ 科普 / 第06集",
    title: "顺序消息",
    theme: "主题：局部顺序怎样落到队列上",
    script: "RocketMQ 的顺序消息强调局部有序。比如同一个订单的创建、支付、发货、完成，必须按顺序处理。发送端需要把同一业务 Key 的消息路由到同一个 MessageQueue，消费端再按队列顺序处理。如果多个消费者同时抢同一队列，就会破坏顺序，所以顺序消费会围绕队列加锁和串行处理。这个模型和 Kafka 的分区内有序非常相似：Kafka 要把同一个 Key 放到同一 Partition，RocketMQ 要把同一个 Key 放到同一 MessageQueue。两者都不天然保证整个 Topic 全局有序。",
    scenes: [
      ["局部", "顺序通常是业务维度内顺序", "订单维度有序，不等于整个 Topic 全局有序。", "flow", ["创建", "支付", "发货", "完成"]],
      ["路由", "同一 Key 进入同一队列", "发送端按订单号等业务 Key 选择固定 MessageQueue。", "logs", ["Q0::order-7 创建 支付 发货", "Q1::order-8 创建 支付", "Q2::order-9 创建"]],
      ["消费", "顺序消费要按队列串行", "同一队列不能被多个消费者同时并发处理。", "grid", ["队列锁::避免多个实例同时处理", "串行处理::保证队列内顺序", "失败暂停::失败会影响后续消息", "吞吐限制::顺序越强并行越少"]],
      ["对比", "RocketMQ 队列内有序，Kafka 分区内有序", "两者都需要业务 Key 映射到稳定的并行单元。", "compare", ["Key -> Partition", "Key -> MessageQueue"], "Kafka", "RocketMQ"],
      ["取舍", "顺序和吞吐天然冲突", "顺序范围越大，并行空间越小；只保证必要的业务维度。", "grid", ["小范围顺序::订单维度", "大范围顺序::吞吐明显下降", "失败影响::后续消息等待", "设计原则::只保必要顺序"]],
    ],
  },
  {
    dir: "rocketmq-ep07-transaction",
    code: "R07",
    label: "RocketMQ 科普 / 第07集",
    title: "事务消息",
    theme: "主题：半消息、提交、回查",
    script: "RocketMQ 事务消息解决的是本地事务和消息发送的一致性。流程不是先执行本地事务再随便发消息，而是先发送半消息。半消息对消费者不可见，Broker 暂存起来。Producer 执行本地事务后，根据结果提交或回滚这条半消息。如果 Producer 执行完本地事务后宕机，Broker 会发起事务回查，让 Producer 根据本地事务状态决定提交还是回滚。对比 Kafka 事务，Kafka 更偏流处理里的读处理写原子性；RocketMQ 事务消息更贴近业务系统本地事务和消息通知之间的一致性。",
    scenes: [
      ["问题", "本地事务和消息发送要对齐", "订单入库成功但消息没发，或者消息发了但订单没提交，都会出问题。", "flow", ["本地事务", "消息发送", "下游消费", "业务一致"]],
      ["半消息", "先发送消费者不可见的半消息", "Broker 保存半消息，但不会立刻投递给 Consumer。", "flow", ["Producer", "半消息", "Broker 暂存", "Consumer 不可见"]],
      ["提交", "本地事务决定提交或回滚", "事务成功就提交消息，失败就回滚消息。", "grid", ["COMMIT::消息变为可消费", "ROLLBACK::消息被丢弃", "UNKNOWN::等待回查", "回查::确认本地事务状态"]],
      ["回查", "回查处理异常窗口", "Producer 崩溃或网络异常时，Broker 会询问本地事务结果。", "flow", ["Broker 回查", "Producer 查询本地状态", "提交或回滚", "消费者可见"]],
      ["对比", "两种事务解决的问题不同", "Kafka 偏流处理链路，RocketMQ 偏业务本地事务和消息一致。", "compare", ["读处理写原子性", "本地事务加消息通知"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep08-delay-timer",
    code: "R08",
    label: "RocketMQ 科普 / 第08集",
    title: "延迟消息与定时消息",
    theme: "主题：为什么 RocketMQ 常用于业务定时触发",
    script: "延迟消息是 RocketMQ 很常用的能力。业务发送一条消息，但不希望立刻被消费，而是在未来某个时间点投递。典型场景是订单超时关闭、支付结果检查、优惠券到期提醒。早期 RocketMQ 常见的是固定延迟级别，新版本也支持更灵活的定时消息能力。对比 Kafka，Kafka 原生模型是追加日志和按 Offset 消费，并不是以精确延迟投递为中心。Kafka 可以通过应用层、调度服务或特殊 Topic 实现延迟效果，但 RocketMQ 在业务消息里更直接。选型时，如果大量依赖定时触发，RocketMQ 往往更顺手。",
    scenes: [
      ["定义", "延迟消息不是立刻消费", "消息先进入 Broker，等到时间后再投递给消费者。", "flow", ["发送消息", "Broker 等待", "时间到达", "Consumer 消费"]],
      ["场景", "业务系统常需要未来触发", "订单超时、支付检查、提醒通知都很典型。", "grid", ["订单关闭::超过时间未支付", "支付检查::延后确认结果", "提醒通知::到期前触达", "补偿任务::稍后重试处理"]],
      ["实现", "定时能力降低应用复杂度", "业务不用自己维护大量定时任务表和扫描线程。", "compare", ["应用自己扫表::实现复杂，压力集中", "Broker 定时投递::消息系统承担触发"], "自建", "RocketMQ"],
      ["对比", "Kafka 不是原生延迟队列模型", "Kafka 可以实现延迟，但通常要额外应用层设计。", "compare", ["追加日志和 Offset 消费", "延迟和定时消息更直接"], "Kafka", "RocketMQ"],
      ["边界", "延迟消息也要看精度和规模", "延迟精度、堆积规模和 Broker 压力都要评估。", "grid", ["精度::是否需要秒级或更细", "规模::大量定时消息会占资源", "可靠性::到期后仍需消费成功", "补偿::失败后进入重试流程"]],
    ],
  },
  {
    dir: "rocketmq-ep09-retry-dlq",
    code: "R09",
    label: "RocketMQ 科普 / 第09集",
    title: "重试与死信队列",
    theme: "主题：消费失败以后怎么办",
    script: "业务消息系统必须认真处理消费失败。RocketMQ 在集群消费模式下，消费者返回失败或抛异常后，消息不会简单消失，而是进入重试流程。系统会按照一定策略延迟后再次投递。重试多次仍然失败，就会进入死信队列，也就是 DLQ。死信队列不是垃圾桶，而是问题消息的隔离区，方便后续人工排查、修复数据或补偿处理。对比 Kafka，Kafka 的失败处理更多由应用自己控制 Offset、重试 Topic 或死信 Topic。RocketMQ 把重试和死信作为业务消息能力内置得更明显。",
    scenes: [
      ["失败", "消费失败不能直接丢", "网络异常、下游超时、数据不合法都可能导致失败。", "flow", ["Consumer 处理", "业务异常", "返回失败", "等待重试"]],
      ["重试", "失败消息会再次投递", "重试间隔给下游恢复时间，也避免马上打爆系统。", "grid", ["延迟重试::稍后再次消费", "最大次数::避免无限循环", "幂等处理::防止重复副作用", "监控告警::及时发现堆积"]],
      ["死信", "多次失败进入 DLQ", "死信队列用于隔离长期处理不了的问题消息。", "flow", ["消费失败", "多次重试", "进入 DLQ", "人工补偿"]],
      ["对比", "失败处理责任边界不同", "Kafka 常由应用设计重试和死信 Topic，RocketMQ 提供更直接的内置流程。", "compare", ["应用管理 Offset 和重试 Topic", "内置重试与 DLQ 流程"], "Kafka", "RocketMQ"],
      ["实践", "重试必须配合幂等", "只要有重试，就必须假设同一条业务消息会被处理多次。", "grid", ["幂等键::业务唯一标识", "状态机::防止状态倒退", "限流::保护下游", "补偿::死信后的恢复流程"]],
    ],
  },
  {
    dir: "rocketmq-ep10-storage",
    code: "R10",
    label: "RocketMQ 科普 / 第10集",
    title: "存储结构：CommitLog、ConsumeQueue、IndexFile",
    theme: "主题：RocketMQ 怎样把消息放到磁盘上",
    script: "RocketMQ 的存储核心是 CommitLog、ConsumeQueue 和 IndexFile。CommitLog 是消息主体的顺序追加文件，所有 Topic 的消息都会写入这里。ConsumeQueue 是面向 Topic 和队列的逻辑消费索引，里面记录消息在 CommitLog 中的位置、大小和 Tag Hash，Consumer 通过它快速按队列读取。IndexFile 则支持按 Key 查询消息。这个设计和 Kafka 有明显差异：Kafka 通常按 Partition 组织日志文件；RocketMQ 用统一 CommitLog 承载主体，再用 ConsumeQueue 建立各队列的消费视图。它们都在追求顺序写和高吞吐，但组织方式不同。",
    scenes: [
      ["主体", "CommitLog 保存消息主体", "消息顺序追加到 CommitLog，减少随机写压力。", "storage", ["CommitLog", "保存完整消息内容", "顺序追加", "提升写入吞吐"]],
      ["队列", "ConsumeQueue 是消费索引", "它按 Topic 和队列组织，指向 CommitLog 中的真实消息。", "storage", ["ConsumeQueue", "CommitLog Offset", "消息大小", "Tag Hash"]],
      ["查询", "IndexFile 支持按 Key 查找", "业务排查时，可以通过消息 Key 定位消息。", "grid", ["Key::业务唯一标识", "IndexFile::Key 到物理位置", "排查::定位消息轨迹", "注意::不是通用数据库索引"]],
      ["对比", "存储组织方式不同", "Kafka 按 Partition 日志组织，RocketMQ 用 CommitLog 加消费索引。", "compare", ["Partition Log", "CommitLog + ConsumeQueue"], "Kafka", "RocketMQ"],
      ["总结", "两者都重视顺序写", "底层结构不同，但目标都是让写入和读取尽量高效。", "grid", ["顺序写::提升磁盘吞吐", "索引定位::减少扫描范围", "队列视图::服务消费进度", "消息查询::辅助排查问题"]],
    ],
  },
  {
    dir: "rocketmq-ep11-ha",
    code: "R11",
    label: "RocketMQ 科普 / 第11集",
    title: "高可用与主从复制",
    theme: "主题：Broker 挂了以后怎么办",
    script: "RocketMQ 高可用主要围绕 Broker 主从复制和故障切换。传统部署里 Broker 可以有 Master 和 Slave，Master 处理写入，Slave 复制数据并承担读流量或容灾。复制可以同步也可以异步，同步更可靠，异步吞吐和延迟更友好但故障时风险更高。新一些的部署也会使用 DLedger 等方式做自动选主。对比 Kafka，Kafka 的副本是 Partition 级别，Leader 和 Follower 围绕分区工作；RocketMQ 常从 Broker 组的主从关系理解。核心问题一样：写入确认、复制延迟、故障切换和数据丢失边界。",
    scenes: [
      ["主从", "Broker 可以组成主从结构", "Master 处理写入，Slave 复制数据用于容灾和读扩展。", "replica", ["Master::写入 复制源", "Slave A::同步副本", "Slave B::容灾副本"]],
      ["复制", "同步和异步是可靠性取舍", "同步复制更稳，异步复制更快但故障窗口更大。", "compare", ["同步复制::确认更可靠，延迟更高", "异步复制::吞吐更好，风险更高"], "可靠优先", "性能优先"],
      ["切换", "故障后要恢复可写能力", "自动选主能力决定 Broker 故障时恢复速度。", "flow", ["Master 故障", "检测异常", "选出新 Master", "客户端更新路由"]],
      ["对比", "副本粒度的理解不同", "Kafka 常按 Partition Leader，RocketMQ 常按 Broker 主从组理解。", "compare", ["Partition Leader/Follower", "Broker Master/Slave"], "Kafka", "RocketMQ"],
      ["实践", "高可用要看复制延迟", "不是有副本就安全，关键看落后多少、切换多快、客户端如何恢复。", "grid", ["复制延迟::判断数据风险", "刷盘策略::影响落盘可靠性", "选主机制::影响恢复时间", "路由刷新::影响客户端恢复"]],
    ],
  },
  {
    dir: "rocketmq-ep12-message-types",
    code: "R12",
    label: "RocketMQ 科普 / 第12集",
    title: "RocketMQ 5.x 消息类型视角",
    theme: "主题：普通、顺序、延迟、事务",
    script: "从使用者角度看，RocketMQ 可以按消息类型理解。普通消息用于常规异步解耦。顺序消息用于同一业务 Key 的状态流转。延迟或定时消息用于未来触发。事务消息用于本地事务和消息通知的一致性。这个分类非常贴近业务需求。Kafka 也能通过 Topic、Key、事务和应用逻辑实现很多能力，但它的原生抽象更偏日志流；RocketMQ 把这些消息类型放得更靠前。学习 RocketMQ 时，不要只记 API，要把消息类型和业务问题对应起来：我是在解耦、保序、延迟触发，还是做事务一致性。",
    scenes: [
      ["类型", "按业务问题选择消息类型", "不同类型对应不同可靠性和时序需求。", "grid", ["普通消息::异步解耦", "顺序消息::状态按序流转", "延迟消息::未来时间触发", "事务消息::本地事务一致性"]],
      ["普通", "普通消息解决异步解耦", "下游不用阻塞上游主流程，但需要处理重复和失败。", "flow", ["下单", "发送消息", "通知服务", "积分服务"]],
      ["特殊", "特殊类型解决特殊约束", "顺序、延迟和事务本质都是业务约束进入消息系统。", "grid", ["顺序::谁必须先后发生", "延迟::什么时候才能发生", "事务::是否和本地状态一致", "重试::失败后怎样补偿"]],
      ["对比", "RocketMQ 把业务消息类型前置", "Kafka 更常用通用日志模型加应用层设计组合能力。", "compare", ["通用 Topic + Key + 事务", "明确消息类型能力"], "Kafka", "RocketMQ"],
      ["总结", "先问业务约束，再选消息类型", "不要用一种普通消息硬扛所有问题。", "grid", ["解耦::普通消息", "保序::顺序消息", "定时::延迟消息", "一致::事务消息"]],
    ],
  },
  {
    dir: "rocketmq-ep13-ops",
    code: "R13",
    label: "RocketMQ 科普 / 第13集",
    title: "RocketMQ 运维与排查",
    theme: "主题：线上重点看哪些信号",
    script: "RocketMQ 线上排查要围绕发送、存储、消费和重试链路。发送侧看失败率、响应时间、路由是否正确。Broker 侧看磁盘使用、刷盘耗时、复制延迟、CommitLog 堆积和队列堆积。消费侧看消费 TPS、消费耗时、堆积量、重试次数和死信数量。业务侧还要看幂等、状态机和下游依赖。和 Kafka 一样，Lag 或堆积只是结果，不是原因。原因可能是上游流量增长、Broker 压力、消费者线程不够、下游慢、消息体过大，或者失败重试打出了雪崩。排查要沿链路逐段定位。",
    scenes: [
      ["链路", "排查要按链路走", "发送、Broker、消费、下游，每一段都可能成为瓶颈。", "flow", ["Producer", "Broker", "Consumer", "下游系统"]],
      ["发送", "发送侧看失败和延迟", "路由异常、超时、Broker 忙都会体现在发送端。", "grid", ["发送失败率::是否大量失败", "响应时间::Broker 是否变慢", "路由刷新::是否找到正确队列", "消息大小::是否超出预期"]],
      ["Broker", "Broker 侧看存储和复制", "磁盘、刷盘、复制延迟直接影响可靠性和吞吐。", "grid", ["磁盘使用::容量风险", "刷盘耗时::落盘压力", "复制延迟::主从风险", "队列堆积::消费压力"]],
      ["消费", "消费侧看堆积和重试", "消费慢不一定是线程少，也可能是下游慢或失败重试过多。", "grid", ["消费耗时::业务处理慢不慢", "堆积量::是否追不上上游", "重试次数::失败是否放大", "死信数量::是否需要人工处理"]],
      ["对比", "Kafka 和 RocketMQ 都要看全链路", "Kafka 常看 Consumer Lag，RocketMQ 常看堆积、重试和死信，但本质都是链路诊断。", "compare", ["Lag、副本、请求延迟", "堆积、重试、死信、复制"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep14-kafka-comparison",
    code: "R14",
    label: "RocketMQ 科普 / 第14集",
    title: "Kafka 与 RocketMQ 怎么选",
    theme: "主题：核心差异和典型场景",
    script: "最后集中对比一下。Kafka 的核心抽象是分布式追加日志，强项是高吞吐事件流、长时间保留、多消费者回放和生态集成。RocketMQ 的核心体验更偏业务消息，强项是事务消息、延迟定时消息、顺序消息、重试死信和业务补偿。Kafka 的 Partition 是存储、并行和顺序边界；RocketMQ 的 MessageQueue 承担类似角色。Kafka 更常用于日志、埋点、CDC、实时数仓和流处理平台；RocketMQ 更常用于电商交易、订单状态流转、支付后通知、超时关闭和可靠异步解耦。选型不是谁替代谁，而是业务问题更像事件流，还是更像业务消息流程。",
    scenes: [
      ["抽象", "一个偏事件流，一个偏业务消息", "两者都能传消息，但默认思路不同。", "compare", ["分布式追加日志", "业务消息传递"], "Kafka", "RocketMQ"],
      ["并行", "Partition 和 MessageQueue 是相似边界", "它们都影响并行度、局部顺序和消费分配。", "compare", ["Topic -> Partition", "Topic -> MessageQueue"], "Kafka", "RocketMQ"],
      ["能力", "内置能力侧重点不同", "Kafka 强在流平台生态，RocketMQ 强在业务消息类型。", "compare", ["回放、流处理、Connect 生态", "事务、定时、重试、死信"], "Kafka", "RocketMQ"],
      ["场景", "按场景选，不按名气选", "事件数据平台更偏 Kafka，交易业务消息更偏 RocketMQ。", "compare", ["日志、埋点、CDC、数仓", "订单、支付、延迟、事务消息"], "Kafka", "RocketMQ"],
      ["结论", "问题模型决定技术选择", "需要长期事件流和多路回放，优先看 Kafka；需要业务消息能力和补偿流程，重点看 RocketMQ。", "grid", ["事件流::Kafka 更自然", "业务流程::RocketMQ 更直接", "顺序模型::都只保证局部顺序", "可靠性::都要配合业务幂等"]],
    ],
  },
  {
    dir: "rocketmq-ep15-commitlog-flush",
    code: "R15",
    label: "RocketMQ 深入 / 第15集",
    title: "CommitLog 写入与刷盘",
    theme: "主题：消息先进入内存还是磁盘",
    script: "这一集往 Broker 里面看。Producer 发送成功，不是简单把消息丢进队列，而是 Broker 先做校验、分配队列、编码消息，再把一段完整记录追加到 CommitLog。CommitLog 常走 MappedFile，也就是内存映射文件，写入先进入操作系统 Page Cache，再由刷盘线程把脏页推进磁盘。同步刷盘会等待落盘结果，可靠性边界更硬，延迟更高；异步刷盘先返回，吞吐更好，但机器异常时可能丢最后一小段。真正判断发送成功靠不靠谱，要同时看刷盘策略、复制方式和返回时机。RocketMQ 的高吞吐来自顺序追加、批量刷盘和 Page Cache，不是每条消息都随机写磁盘。",
    scenes: [
      ["入口", "发送成功背后是追加 CommitLog", "Broker 收到消息后，先编码成记录，再顺序追加到 CommitLog。", "flow", ["Producer::发送", "Broker::编码", "CommitLog::追加", "Result::返回"]],
      ["内存映射", "MappedFile 降低写入成本", "消息先写入 Page Cache，随后由系统和刷盘线程推进到磁盘。", "storage", ["用户态::消息编码与追加位置", "Page Cache::顺序写入先落内存", "磁盘文件::刷盘后真正持久化"]],
      ["刷盘策略", "同步刷盘和异步刷盘边界不同", "同步更稳，异步更快，取舍在延迟和故障丢失窗口之间。", "compare", ["等待刷盘确认::先返回再后台刷盘", "延迟更高::吞吐更友好", "丢失窗口更小::异常时风险更大"], "同步刷盘", "异步刷盘"],
      ["吞吐来源", "性能来自顺序追加和批量刷盘", "避免随机写，把多条消息合并成连续磁盘流量。", "grid", ["顺序追加::减少磁盘寻址", "Page Cache::吸收瞬时写入", "批量刷盘::摊薄 fsync 成本", "预分配文件::减少运行时扩容"]],
      ["结论", "写入可靠性要看返回点", "理解返回前是否刷盘、是否复制，才能判断发送成功的真实可靠边界。", "grid", ["只写缓存::速度快但窗口大", "刷到磁盘::单机更稳", "复制确认::跨节点更稳", "业务幂等::仍然必须做"]],
    ],
  },
  {
    dir: "rocketmq-ep16-consumequeue-index",
    code: "R16",
    label: "RocketMQ 深入 / 第16集",
    title: "ConsumeQueue 与索引",
    theme: "主题：为什么统一日志还可以按队列消费",
    script: "RocketMQ 不是每个队列都单独保存一份消息主体。消息主体集中追加到 CommitLog，然后后台派发线程解析 CommitLog，为每个 Topic 下的 MessageQueue 构建 ConsumeQueue。ConsumeQueue 不是消息全文，而是很薄的消费索引，通常只记录 CommitLog 物理位置、消息大小和 Tag Hash。消费者按队列拉取时，先扫 ConsumeQueue，再回到 CommitLog 读取消息主体。这样写入路径保持统一顺序追加，消费路径又能按队列并行前进。IndexFile 面向 Key 查询，用哈希槽加链式结构定位消息，适合排查和补偿，不适合替代正常消费。这个设计的核心，是把写入吞吐和消费视图分开。",
    scenes: [
      ["拆开看", "主体和消费视图是分离的", "CommitLog 保存消息主体，ConsumeQueue 保存队列视角。", "storage", ["CommitLog::所有消息主体顺序追加", "Dispatch::后台派发构建索引", "ConsumeQueue::队列消费位置表", "IndexFile::按 Key 辅助查询"]],
      ["ConsumeQueue", "它是一张薄索引表", "每条索引指向 CommitLog 的物理偏移和消息大小。", "logs", ["CQ0::pos size tag", "CQ1::pos size tag", "CQ2::pos size tag"]],
      ["读取路径", "消费时先找索引再读主体", "Consumer 不扫描整个 CommitLog，而是按分配到的队列读取索引。", "flow", ["Consumer::拉取", "ConsumeQueue::定位", "CommitLog::读主体", "业务处理::返回结果"]],
      ["Key 查询", "IndexFile 不是消费主路径", "Key 查询依赖哈希索引，适合排查定位，不适合替代正常消费。", "grid", ["keys 字段::建议放业务唯一标识", "Hash Slot::快速定位入口", "冲突链::可能需要回溯", "排查用途::不替代队列消费"]],
      ["对比", "Kafka 和 RocketMQ 的日志组织不同", "Kafka 按 Partition 存日志；RocketMQ 用统一 CommitLog 加多个消费视图。", "compare", ["Partition Log", "CommitLog + ConsumeQueue", "按分区读写", "主体集中写入"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep17-pull-offset",
    code: "R17",
    label: "RocketMQ 深入 / 第17集",
    title: "拉取、长轮询与位点",
    theme: "主题：PushConsumer 为什么仍然离不开拉取",
    script: "RocketMQ 的 PushConsumer 看起来像服务端主动推送，底层仍然离不开客户端拉取和长轮询。Consumer 发起拉取请求，如果 Broker 立刻有消息，就马上返回；如果暂时没有，Broker 会挂起请求，等新消息到达或超时后再返回。这样比频繁空轮询更省资源，也能保持较低延迟。消费位点记录某个 Consumer Group 在某个 MessageQueue 上读到哪里，不是整个 Topic 的一个全局进度。位点提交太早，业务失败时容易丢处理；提交太晚，重启或重平衡后会重复处理。并发消费通常追求吞吐，顺序消费还要考虑队列锁和提交节奏。所以 RocketMQ 的消费语义最终仍要配合业务幂等。",
    scenes: [
      ["本质", "PushConsumer 底层仍然是拉取", "API 像推送，但客户端和 Broker 之间靠拉取请求驱动。", "compare", ["API 形态像推送", "网络层仍有拉取", "业务写监听器", "客户端维护循环"], "表象", "底层"],
      ["长轮询", "没有消息时请求会挂起", "Broker 等到新消息到达或超时，再把结果返回给 Consumer。", "flow", ["PullRequest::到达", "Broker::挂起", "NewMsg/Timeout::触发", "Consumer::处理"]],
      ["位点", "Offset 是组内队列进度", "位点不是全局数字，而是 Group 加 MessageQueue 维度的进度。", "logs", ["MQ0::100 101 102", "MQ1::210 211 212", "MQ2::35 36 37"]],
      ["提交时机", "早提交和晚提交风险不同", "提交过早怕业务没处理完，提交过晚怕故障后重复消费。", "compare", ["可能丢处理", "可能重复处理", "延迟更低", "恢复更保守"], "早提交", "晚提交"],
      ["结论", "位点只解决从哪读，不保证业务只做一次", "真正的可靠处理还要靠幂等、状态机和失败补偿。", "grid", ["Offset::记录读取位置", "Ack::表达处理结果", "重试::修复临时失败", "幂等::兜住重复执行"]],
    ],
  },
  {
    dir: "rocketmq-ep18-rebalance-lock",
    code: "R18",
    label: "RocketMQ 深入 / 第18集",
    title: "重平衡与队列锁",
    theme: "主题：消费者扩缩容时发生了什么",
    script: "同一个 Consumer Group 里，MessageQueue 会被分配给不同 Consumer。新实例加入、旧实例退出、Topic 队列数量变化，都会触发重平衡。重平衡的目标是让队列在组内尽量均匀，但切换瞬间会有暂停、重复和顺序风险。普通并发消费重点看重复处理，旧实例可能刚处理完但位点还没提交，新实例接手后就会再读一遍。顺序消费还要多一层队列锁：同一时刻最好只有一个消费者处理某个队列，否则同一业务 Key 的顺序可能被打乱。RocketMQ 会帮你做分配和锁竞争，但业务仍要控制消费耗时、幂等、优雅下线和队列数量规划。",
    scenes: [
      ["分配", "队列会被分给组内实例", "并行度上限通常受 MessageQueue 数量影响。", "replica", ["Consumer A::MQ0 MQ3", "Consumer B::MQ1 MQ4", "Consumer C::MQ2 MQ5"]],
      ["触发", "成员变化会触发重平衡", "扩容、缩容、队列变化，都可能让队列迁移到别的实例。", "flow", ["成员变化::join/leave", "Rebalance::重新分配", "Queue Move::队列迁移", "Resume::继续消费"]],
      ["代价", "切换瞬间要接受重复边界", "旧实例处理中的消息、位点提交时机和新实例接手，会形成重复窗口。", "grid", ["暂停拉取::避免同时处理", "提交位点::减少回放范围", "重复消费::必须可重入", "优雅下线::缩短风险窗口"]],
      ["顺序", "顺序消费需要队列锁", "同一个 MessageQueue 被串行处理，才能维持队列内顺序。", "compare", ["并发处理", "队列加锁", "吞吐更高", "顺序更稳"], "普通消费", "顺序消费"],
      ["结论", "重平衡不是异常，是扩缩容成本", "设计队列数、消费耗时和幂等策略时，要提前考虑重平衡。", "grid", ["队列数::决定并行天花板", "处理时长::影响迁移速度", "幂等设计::承受重复", "下线流程::先停拉取再退出"]],
    ],
  },
  {
    dir: "rocketmq-ep19-ha-replication",
    code: "R19",
    label: "RocketMQ 深入 / 第19集",
    title: "主从复制与故障切换",
    theme: "主题：发送成功和多副本确认的距离",
    script: "RocketMQ 的高可用要看 Broker 组、复制方式和故障切换。传统主从模型里，Master 负责写入，Slave 从 Master 拉取或接收复制数据。异步复制下，Master 写成功就可能先返回，吞吐和延迟更友好，但 Master 突然故障时，Slave 可能还差一段数据。同步复制会等待从节点确认，丢失窗口更小，但写入延迟更高。自动切换方案能缩短恢复时间，但仍要理解复制延迟、选主时间和客户端路由刷新。这里最容易误解的是：多副本不等于每次发送都已经多副本落稳，关键要看返回前等到了哪一步。高可用不是一个开关，而是一组一致性和可用性的取舍。",
    scenes: [
      ["结构", "高可用围绕 Broker 组展开", "Master 处理写入，Slave 保存副本并参与容灾。", "replica", ["Master::写入 CommitLog", "Slave A::复制数据", "Slave B::容灾读取"]],
      ["异步复制", "异步复制吞吐友好但有窗口", "Master 返回成功时，Slave 可能还没有追到最新位置。", "flow", ["Write::Master", "Return::先返回", "Replicate::后台追赶", "Lag::形成窗口"]],
      ["同步复制", "同步复制等待副本确认", "可靠边界更硬，但发送延迟会被复制链路放大。", "compare", ["等待 Slave ACK", "先返回再复制", "丢失窗口更小", "吞吐延迟更好"], "同步复制", "异步复制"],
      ["切换", "故障切换还包括路由刷新", "选主完成后，Producer 和 Consumer 需要拿到新的 Broker 路由。", "flow", ["故障检测", "选主/切换", "NameServer 路由", "客户端刷新"]],
      ["对比", "Kafka 和 RocketMQ 的副本粒度不同", "Kafka 常按 Partition Leader 理解；RocketMQ 常按 Broker 主从组理解。", "compare", ["Partition Leader", "Broker Master", "ISR/HW 语义", "复制与切换策略"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep20-transaction-timer-deep",
    code: "R20",
    label: "RocketMQ 深入 / 第20集",
    title: "事务回查与定时投递",
    theme: "主题：业务消息能力背后的代价",
    script: "最后补两类很有 RocketMQ 特色的能力。事务消息不是魔法，它靠半消息、二次确认和事务回查把本地事务结果补回来。半消息先对消费者不可见，本地事务成功就提交，失败就回滚；如果 Producer 失联，Broker 会回查事务状态。注意回查不是重新执行业务动作，而是查询本地事务最终结果，所以本地事务表和幂等设计很关键。定时或延迟消息也不是让消费者睡一会儿，而是 Broker 按时间管理不可见消息，到点后再进入可消费队列。它们让业务使用更顺手，但也带来状态扫描、回查幂等、时间精度、堆积和容量规划问题。用这些高级能力时，要同时设计兜底补偿。",
    scenes: [
      ["事务", "半消息先不可见", "Producer 先发送半消息，消费者暂时看不到。", "flow", ["HalfMsg::暂存", "LocalTX::本地事务", "Commit/Rollback::二次确认", "Visible::可消费"]],
      ["回查", "Producer 失联后 Broker 会回查", "回查不是重新执行业务，而是查询本地事务最终状态。", "grid", ["事务表::保存业务状态", "CheckListener::返回最终结果", "提交::消息可见", "回滚::消息丢弃"]],
      ["定时", "定时消息按时间转为可消费", "消息先处于不可见状态，到达投递时间后再进入正常消费链路。", "storage", ["Delay Topic::保存未来消息", "Timer Service::按时间扫描触发", "Real Queue::到点后可拉取"]],
      ["代价", "高级能力会消耗 Broker 状态管理", "回查、扫描、延迟堆积都会占用资源，不能当作无限免费的能力。", "grid", ["回查幂等::不能重复改状态", "时间精度::不是硬实时", "堆积容量::未来消息也占存储", "补偿任务::兜住异常路径"]],
      ["结论", "能力越业务化，越要设计边界", "RocketMQ 把复杂度下沉到消息系统，但业务仍要理解状态、时间和补偿。", "compare", ["通用日志模型", "业务消息能力", "应用层组合", "Broker 内置机制"], "Kafka", "RocketMQ"],
    ],
  },
  {
    dir: "rocketmq-ep21-deep-roadmap",
    code: "R21",
    label: "RocketMQ 深入 / 第21集",
    title: "深入学习路线总览",
    theme: "主题：从会用到理解内核",
    script: "这一集把 RocketMQ 的深入学习路线收束成一张图。第一层先看架构：NameServer 只管路由发现，Broker 才管存储和请求处理，Producer、Consumer 都要从路由开始。第二层看数据模型：Topic 是业务分类，MessageQueue 是并行、顺序和消费分配边界。第三层看写入和存储：CommitLog 负责顺序追加，Page Cache 和刷盘决定返回点，ConsumeQueue 把统一日志变成队列消费视图。第四层看消费：长轮询、位点提交、重平衡和队列锁，决定延迟、重复和顺序边界。第五层再看事务、定时、重试、死信和高可用。学到这里，才算从 API 走到了系统设计。",
    scenes: [
      ["总览", "先建立一张分层地图", "不要从零散 API 开始背，先知道每一层解决什么问题。", "storage", ["架构层::NameServer、Broker、客户端", "模型层::Topic、MessageQueue、Group", "内核层::CommitLog、索引、复制"]],
      ["模型", "MessageQueue 是关键边界", "并行度、局部顺序、消费分配和重平衡，都绕不开 MessageQueue。", "grid", ["Topic::业务分类入口", "MessageQueue::并行与顺序边界", "ConsumerGroup::协作消费范围", "Offset::队列维度进度"]],
      ["写入", "存储路径要按数据流串起来", "发送成功、刷盘、复制和消费可见性，要放到一条链路里理解。", "flow", ["Producer::发送", "CommitLog::追加", "ConsumeQueue::派发", "Consumer::拉取"]],
      ["可靠", "可靠性不是一个配置项", "重复、丢失、顺序、事务和故障切换，都要看系统边界和业务兜底。", "grid", ["刷盘复制::决定丢失窗口", "重试死信::处理失败消息", "事务回查::补本地状态", "幂等补偿::兜住重复执行"]],
      ["路线", "最后用场景反推技术选择", "订单、支付、超时关闭、状态流转这些场景，才能真正检验你是否理解 RocketMQ。", "compare", ["先问业务问题", "再选消息能力", "看吞吐和回放", "看可靠和补偿"], "学习顺序", "落地判断"],
    ],
  },
];

function normalizeScene(scene) {
  return {
    eyebrow: scene[0],
    title: scene[1],
    lead: scene[2],
    kind: scene[3],
    items: scene[4],
    left: scene[5],
    right: scene[6],
  };
}

function makeHtml(ep) {
  const scenes = ep.scenes.map(normalizeScene);
  const duration = 60;
  const starts = scenes.map((_, i) => i * (duration / scenes.length));
  const sceneHtml = scenes.map((scene, index) => {
    const id = `s${index + 1}`;
    return `      <section id="${id}" class="scene">
        <div class="scene-content">
          <div class="copy">
            <div class="eyebrow mono">${esc(scene.eyebrow)}</div>
            <h1>${esc(scene.title)}</h1>
            <p class="lead">${esc(scene.lead)}</p>
            ${index === scenes.length - 1 ? `<div class="takeaway">${esc(scene.lead)}</div>` : ""}
          </div>
          <div class="stage">
            ${renderViz(scene)}
          </div>
        </div>
      </section>`;
  }).join("\n\n");
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>${css}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${duration}" data-width="1920" data-height="1080">
      <div class="grid-bg"></div><div class="glow g1"></div><div class="glow g2"></div>
      <div class="meta mono"><span><b>${esc(ep.label)}</b> ${esc(ep.title)}</span><span>${esc(ep.theme)}</span></div>
      <audio id="narration" data-start="0" data-duration="60" data-track-index="0" src="assets/narration.wav" data-volume="1"></audio>

${sceneHtml}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      const scenes = ${JSON.stringify(scenes.map((_, i) => `#s${i + 1}`))};
      const starts = ${JSON.stringify(starts)};
      const dur = ${duration};
      tl.to(".grid-bg", { x: -80, y: 80, duration: 15, ease: "none", repeat: 3, yoyo: true }, 0);
      tl.to(".g1", { scale: 1.10, x: 58, y: -36, duration: 7, ease: "sine.inOut", repeat: 7, yoyo: true }, 0);
      tl.to(".g2", { scale: 1.08, x: -50, y: 48, duration: 8, ease: "sine.inOut", repeat: 6, yoyo: true }, 0);
      function safeFromTo(selector, fromVars, toVars, at) {
        const targets = gsap.utils.toArray(selector);
        if (targets.length) tl.fromTo(targets, fromVars, toVars, at);
      }
      function enter(sel, t) {
        safeFromTo(sel + " .eyebrow", { x: -58, opacity: 0 }, { x: 0, opacity: 1, duration: .42, ease: "expo.out" }, t + .18);
        safeFromTo(sel + " h1", { y: 68, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .72, ease: "power3.out" }, t + .28);
        safeFromTo(sel + " .lead", { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .58, ease: "power2.out" }, t + .58);
        safeFromTo(sel + " .takeaway", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .52, ease: "circ.out" }, t + 1.15);
        safeFromTo(sel + " .stage", { x: 86, opacity: 0, scale: .985 }, { x: 0, opacity: 1, scale: 1, duration: .82, ease: "back.out(1.12)" }, t + .32);
        safeFromTo(sel + " .node, " + sel + " .card, " + sel + " .log-row, " + sel + " .compare-head, " + sel + " .compare-row, " + sel + " .layer, " + sel + " .broker", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .48, ease: "power4.out", stagger: .055 }, t + .82);
        safeFromTo(sel + " .record, " + sel + " .tag", { scale: .2, opacity: 0 }, { scale: 1, opacity: 1, duration: .34, ease: "back.out(1.7)", stagger: .03 }, t + 1.04);
        safeFromTo(sel + " .arrow", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .52, ease: "circ.out", stagger: .06 }, t + .95);
      }
      starts.forEach((t, i) => enter(scenes[i], t));
      for (let i = 0; i < scenes.length - 1; i++) {
        const t = starts[i + 1] - .50;
        tl.to(scenes[i], { opacity: 0, filter: "blur(16px)", duration: .50, ease: "power2.inOut" }, t);
        tl.to(scenes[i + 1], { opacity: 1, filter: "blur(0px)", duration: .50, ease: "power2.inOut" }, t);
      }
      tl.to(scenes[scenes.length - 1], { opacity: 0, filter: "blur(10px)", duration: .9, ease: "sine.inOut" }, dur - 1);
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
}

const episodes = [...kafkaMore, ...rocket];

for (const ep of episodes) {
  const dir = path.join(root, ep.dir);
  fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
  fs.writeFileSync(path.join(dir, "script.txt"), ep.script, "utf8");
  fs.writeFileSync(path.join(dir, "index.html"), makeHtml(ep), "utf8");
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

fs.writeFileSync(path.join(root, "series_manifest.json"), JSON.stringify(episodes.map((ep) => ({
  dir: ep.dir,
  code: ep.code,
  label: ep.label,
  title: ep.title,
  theme: ep.theme,
})), null, 2), "utf8");
