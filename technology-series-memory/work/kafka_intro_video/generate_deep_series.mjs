import fs from "node:fs";
import path from "node:path";

const root = path.resolve("work/kafka_intro_video");

const css = String.raw`
      * { box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #101411; }
      body { font-family: sans-serif; color: #F2EEE4; }
      .mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #101411; }
      .grid { position: absolute; inset: 0; opacity: .24; background-image: linear-gradient(rgba(242,238,228,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(242,238,228,.09) 1px, transparent 1px); background-size: 80px 80px; }
      .glow { position: absolute; width: 720px; height: 720px; border-radius: 50%; filter: blur(90px); opacity: .22; }
      .g1 { left: -220px; bottom: -260px; background: #E7B75F; }
      .g2 { right: -190px; top: -250px; background: #7AA7C7; }
      .meta { position: absolute; left: 72px; right: 72px; top: 48px; height: 52px; display: flex; justify-content: space-between; align-items: center; color: #B9B3A7; font-size: 23px; z-index: 40; }
      .meta b { color: #F2EEE4; font-weight: 800; }
      .scene { position: absolute; inset: 0; padding: 132px 82px 78px; opacity: 0; filter: blur(16px); }
      #s1 { opacity: 1; filter: blur(0px); }
      .scene-content { width: 100%; height: 100%; display: grid; grid-template-columns: .92fr 1.08fr; gap: 58px; align-items: stretch; }
      .copy { display: flex; flex-direction: column; justify-content: center; gap: 27px; min-width: 0; }
      .eyebrow { color: #E7B75F; font-size: 26px; font-weight: 800; letter-spacing: 0; }
      h1 { margin: 0; font-size: 84px; line-height: 1.08; font-weight: 900; max-width: 800px; }
      .lead { margin: 0; color: #D8D1C4; font-size: 32px; line-height: 1.48; max-width: 780px; font-weight: 360; }
      .note { margin-top: 8px; padding: 22px 28px; border: 2px solid rgba(231,183,95,.55); background: rgba(24,32,28,.78); font-size: 29px; line-height: 1.38; color: #F2EEE4; }
      .stage { position: relative; border: 3px solid rgba(242,238,228,.14); background: rgba(24,32,28,.78); min-height: 760px; overflow: visible; }
      .stage::after { content: ""; position: absolute; inset: 20px; border: 1px solid rgba(242,238,228,.08); pointer-events: none; }
      .ghost { position: absolute; right: 26px; bottom: 0; font-size: 118px; line-height: .8; font-weight: 900; color: rgba(242,238,228,.05); }
      .ghost::before { content: attr(data-text); }
      .node { position: absolute; min-width: 168px; min-height: 78px; padding: 15px 18px; border: 2px solid rgba(242,238,228,.18); background: #202822; display: flex; flex-direction: column; gap: 5px; align-items: center; justify-content: center; text-align: center; font-size: 24px; line-height: 1.25; font-weight: 850; }
      .node .sub { color: #B9B3A7; font-size: 21px; font-weight: 760; }
      .node.red { border-color: rgba(242,92,59,.75); }
      .node.green { border-color: rgba(121,210,140,.72); }
      .node.amber { border-color: rgba(231,183,95,.72); }
      .node.blue { border-color: rgba(122,167,199,.72); }
      .topic { position: absolute; left: 235px; right: 235px; top: 260px; height: 220px; border: 4px solid #F25C3B; background: rgba(242,92,59,.08); display: flex; align-items: center; justify-content: center; color: #F2EEE4; font-size: 44px; font-weight: 900; }
      .partition { position: absolute; left: 118px; right: 118px; height: 86px; border: 2px solid rgba(242,238,228,.2); background: #202822; display: flex; align-items: center; gap: 16px; padding: 0 22px; }
      .pname { width: 80px; height: 48px; display: flex; align-items: center; justify-content: center; color: #101411; background: #E7B75F; font-size: 23px; font-weight: 900; }
      .pname::before { content: attr(data-text); }
      .record { min-width: 62px; height: 40px; padding: 0 12px; border-radius: 999px; background: #79D28C; color: #101411; display: flex; align-items: center; justify-content: center; font-size: 21px; font-weight: 900; }
      .record.red { background: #F25C3B; }
      .record.blue { background: #7AA7C7; }
      .record.amber { background: #E7B75F; }
      .line { position: absolute; height: 4px; background: #79D28C; transform-origin: left center; }
      .vline { position: absolute; width: 4px; background: #79D28C; transform-origin: center top; }
      .pill { position: absolute; height: 48px; padding: 8px 18px; border-radius: 999px; color: #101411; font-size: 22px; font-weight: 900; white-space: nowrap; }
      .pill.green { background: #79D28C; }
      .pill.amber { background: #E7B75F; }
      .pill.red { background: #F25C3B; }
      .pill.blue { background: #7AA7C7; }
      .table { position: absolute; left: 70px; right: 70px; top: 105px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
      .cell { min-height: 150px; padding: 26px; background: #202822; border: 2px solid rgba(242,238,228,.16); }
      .cell strong { display: block; color: #79D28C; font-size: 32px; margin-bottom: 12px; }
      .cell span { color: #D8D1C4; font-size: 24px; line-height: 1.36; }
      audio { display: none; }
`;

const episodes = [
  {
    dir: "ep02-topic-partition",
    pkg: "ep02-topic",
    ep: "第02集",
    title: "Topic 是什么",
    theme: "主题：Topic 不是一条队列",
    duration: 60,
    audioDuration: "56.904",
    script: "这一集只讲 Topic。Topic 是 Kafka 给一类事件起的名字，比如订单创建、支付成功、用户行为。它不是磁盘上的一条大队列，而是一个逻辑入口。生产者按 Topic 写入事件，消费者也按 Topic 订阅事件。一个 Topic 可以被很多系统同时读取，而且它们互不影响。库存服务关心订单事件，通知服务也关心订单事件，数据分析可能晚一点再读同一批事件。设计 Topic 时，粒度不能太粗，也不能太碎。太粗会让消费者收到大量无关数据，太碎又会增加管理成本。更合理的方式，是按清晰的业务事件来命名，让 Topic 表达这类数据是什么。",
    scenes: [
      ["开场", "Topic 是事件的名字", "它是业务语义上的分类，不是物理上的一条大队列。", `<div class="ghost mono" data-text="TOPIC"></div><div class="topic">order_created</div><div class="pill amber" style="left:295px;top:190px;">逻辑入口</div><div class="pill green" style="left:476px;top:520px;">一类事件</div>`],
      ["写入", "生产者按 Topic 写入", "订单、支付、用户行为这些变化，先被写成事件，再进入对应 Topic。", `<div class="ghost mono" data-text="WRITE"></div><div class="node red" style="left:80px;top:160px;">订单服务</div><div class="node amber" style="left:80px;top:330px;">支付服务</div><div class="node green" style="left:80px;top:500px;">行为采集</div><div class="topic" style="left:405px;right:130px;top:285px;">events</div><div class="line red" style="left:248px;top:200px;width:157px;"></div><div class="line amber" style="left:248px;top:370px;width:157px;"></div><div class="line green" style="left:248px;top:540px;width:157px;"></div>`],
      ["订阅", "多个系统独立读取", "同一份事件可以被库存、通知、分析服务分别消费，彼此不抢进度。", `<div class="ghost mono" data-text="SUBSCRIBE"></div><div class="topic" style="left:120px;right:455px;top:280px;">order_events</div><div class="node green" style="right:90px;top:120px;">库存服务</div><div class="node amber" style="right:90px;top:310px;">通知服务</div><div class="node blue" style="right:90px;top:500px;">数据分析</div><div class="line green" style="left:475px;top:160px;width:395px;"></div><div class="line amber" style="left:475px;top:350px;width:395px;"></div><div class="line blue" style="left:475px;top:540px;width:395px;"></div>`],
      ["保留", "Topic 里的数据可以保留", "Kafka 会按保留策略保存事件，所以新系统上线后，也能从历史位置开始读取。", `<div class="ghost mono" data-text="RETENTION"></div><div class="partition" style="top:220px;"><div class="pname mono" data-text="Topic"></div><div class="record amber">0</div><div class="record amber">1</div><div class="record amber">2</div><div class="record amber">3</div><div class="record amber">4</div><div class="record amber">5</div></div><div class="pill green" style="left:250px;top:390px;">保留策略</div><div class="pill blue" style="left:500px;top:390px;">历史回放</div><div class="node green" style="left:335px;top:510px;width:250px;"><span>新应用</span><span class="sub">从旧事件开始读</span></div>`],
      ["总结", "Topic 设计要贴近业务事件", "好的 Topic 名称应该让人一眼看懂：这类数据是什么，谁会使用它。", `<div class="ghost mono" data-text="DESIGN"></div><div class="table"><div class="cell"><strong>语义清晰</strong><span>用业务事件命名，而不是技术缩写。</span></div><div class="cell"><strong>粒度合适</strong><span>避免一个 Topic 装进所有消息。</span></div><div class="cell"><strong>便于订阅</strong><span>让消费者只读取真正关心的数据。</span></div></div><div class="note" style="position:absolute;left:70px;right:70px;bottom:70px;">一句话：Topic 是一类事件的逻辑入口，不是 Kafka 真正的并发边界。</div>`],
    ],
  },
  {
    dir: "ep03-partition-deep",
    pkg: "ep03-partition-deep",
    ep: "第03集",
    title: "Partition 为什么是骨架",
    theme: "主题：Partition 决定吞吐和扩展",
    duration: 60,
    audioDuration: "58.320",
    script: "上一集说 Topic 是逻辑入口，这一集看真正落盘的 Partition。一个 Topic 会被拆成多个 Partition，每个 Partition 都是一条只追加的日志。消息写进去以后，只会追加到末尾，并得到一个递增的 Offset。Partition 的价值不只是存储。第一，它让数据可以分散到不同 Broker 上，集群能够横向扩展。第二，它让生产和消费可以并行，不同分区可以同时写、同时读。第三，它定义了顺序边界：Kafka 只承诺单个 Partition 内有序。Partition 也不是越多越好。分区太多会增加元数据、文件句柄、调度和重平衡成本。它是吞吐和管理成本之间的设计取舍。",
    scenes: [
      ["承接", "Topic 会被拆成多个 Partition", "Topic 是逻辑分类，Partition 才是实际存储和并发的单位。", `<div class="ghost mono" data-text="SPLIT"></div><div class="topic" style="top:120px;height:120px;">order_events</div><div class="vline" style="left:470px;top:240px;height:70px;"></div><div class="partition" style="top:320px;"><div class="pname mono" data-text="P0"></div><div class="record">0</div><div class="record">1</div><div class="record">2</div></div><div class="partition" style="top:450px;"><div class="pname mono" data-text="P1"></div><div class="record red">0</div><div class="record red">1</div><div class="record red">2</div></div><div class="partition" style="top:580px;"><div class="pname mono" data-text="P2"></div><div class="record blue">0</div><div class="record blue">1</div><div class="record blue">2</div></div>`],
      ["日志", "每个 Partition 都是追加日志", "消息只追加到末尾，Offset 在分区内递增。", `<div class="ghost mono" data-text="APPEND"></div><div class="partition" style="top:285px;"><div class="pname mono" data-text="P1"></div><div class="record amber">0</div><div class="record amber">1</div><div class="record amber">2</div><div class="record amber">3</div><div class="record red">new</div></div><div class="pill green mono" style="left:420px;top:420px;">append only</div><div class="pill amber mono" style="left:300px;top:510px;">offset: 0 -> 1 -> 2 -> 3</div>`],
      ["分布", "Partition 可以分散到 Broker", "不同分区落在不同节点上，Kafka 才能靠加机器扩展容量和吞吐。", `<div class="ghost mono" data-text="BROKER"></div><div class="node red" style="left:90px;top:160px;"><span>Broker 1</span><span class="sub">P0</span></div><div class="node green" style="left:390px;top:160px;"><span>Broker 2</span><span class="sub">P1</span></div><div class="node blue" style="left:690px;top:160px;"><span>Broker 3</span><span class="sub">P2</span></div><div class="partition" style="top:420px;"><div class="pname mono" data-text="Topic"></div><div class="record red">P0</div><div class="record">P1</div><div class="record blue">P2</div></div><div class="pill amber" style="left:340px;top:585px;">横向扩展</div>`],
      ["并行", "分区带来并行读写", "生产者可以写不同分区，消费者也可以按分区并行读取。", `<div class="ghost mono" data-text="PARALLEL"></div><div class="node red" style="left:70px;top:150px;">Producer A</div><div class="node red" style="left:70px;top:335px;">Producer B</div><div class="node red" style="left:70px;top:520px;">Producer C</div><div class="partition" style="left:330px;right:270px;top:155px;"><div class="pname mono" data-text="P0"></div><div class="record">写入</div></div><div class="partition" style="left:330px;right:270px;top:340px;"><div class="pname mono" data-text="P1"></div><div class="record red">写入</div></div><div class="partition" style="left:330px;right:270px;top:525px;"><div class="pname mono" data-text="P2"></div><div class="record blue">写入</div></div><div class="node green" style="right:45px;top:335px;width:210px;"><span>Consumers</span><span class="sub">并行读取</span></div>`],
      ["取舍", "Partition 不是越多越好", "分区越多，并发潜力越大；但元数据、文件句柄和重平衡成本也会上升。", `<div class="ghost mono" data-text="TRADEOFF"></div><div class="table"><div class="cell"><strong>更多并发</strong><span>分区越多，可并行读写的单位越多。</span></div><div class="cell"><strong>更多成本</strong><span>元数据、文件句柄、调度成本增加。</span></div><div class="cell"><strong>需要规划</strong><span>按吞吐、消费者数量和增长预期设计。</span></div></div><div class="note" style="position:absolute;left:70px;right:70px;bottom:70px;">一句话：Partition 是 Kafka 存储、并行和顺序边界的共同单位。</div>`],
    ],
  },
  {
    dir: "ep04-key-offset-order",
    pkg: "ep04-key-offset-order",
    ep: "第04集",
    title: "Key、Offset 和顺序",
    theme: "主题：顺序只在分区内成立",
    duration: 60,
    audioDuration: "56.856",
    script: "这一集把 Key、Offset 和顺序放在一起看。Producer 写消息时，可以带一个 Key，比如用户编号或者订单编号。Kafka 会根据 Key 选择 Partition，所以同一个 Key 的消息通常会进入同一个分区。这样就能保证这个业务维度内的顺序。注意，这不是整个 Topic 的全局顺序。因为一个 Topic 由多个 Partition 组成，不同分区可以并行写入、并行消费。Offset 是消费者在某个 Partition 上读到的位置，它只在单个分区内有意义。消费者提交 Offset，Kafka 就知道下一次从哪里继续读。所以顺序、回放和消费进度，都要带着 Partition 一起理解。",
    scenes: [
      ["开场", "Key 决定消息进入哪个分区", "同一个业务维度使用稳定 Key，相关事件通常会落到同一个 Partition。", `<div class="ghost mono" data-text="KEY"></div><div class="node green" style="left:90px;top:130px;">orderId=7788</div><div class="node amber" style="left:360px;top:130px;">hash(key)</div><div class="pill green mono" style="left:640px;top:145px;">route -> P1</div><div class="line" style="left:258px;top:170px;width:102px;"></div><div class="line" style="left:528px;top:170px;width:112px;"></div><div class="partition" style="top:325px;"><div class="pname mono" data-text="P0"></div><div class="record">A</div><div class="record">B</div></div><div class="partition" style="top:455px;border-color:#79D28C;"><div class="pname mono" data-text="P1"></div><div class="record red">7788</div><div class="record red">7788</div><div class="record red">7788</div></div><div class="partition" style="top:585px;"><div class="pname mono" data-text="P2"></div><div class="record blue">C</div><div class="record blue">D</div></div>`],
      ["局部有序", "顺序只在单个 Partition 内成立", "同一个分区是一条日志，所以 P1 内的事件可以按 Offset 顺序读取。", `<div class="ghost mono" data-text="ORDER"></div><div class="partition" style="top:250px;border-color:#79D28C;"><div class="pname mono" data-text="P1"></div><div class="record red">0</div><div class="record red">1</div><div class="record red">2</div><div class="record red">3</div><div class="record red">4</div></div><div class="pill green" style="left:335px;top:390px;">分区内有序</div><div class="note" style="position:absolute;left:150px;right:150px;bottom:145px;">如果要保证某个订单的状态顺序，就让这个订单相关事件使用同一个 Key。</div>`],
      ["全局无序", "整个 Topic 不保证全局有序", "多个 Partition 会并行工作，所以不同分区之间没有统一的全局顺序。", `<div class="ghost mono" data-text="NO GLOBAL"></div><div class="partition" style="top:190px;"><div class="pname mono" data-text="P0"></div><div class="record">1</div><div class="record">3</div><div class="record">5</div></div><div class="partition" style="top:350px;"><div class="pname mono" data-text="P1"></div><div class="record red">2</div><div class="record red">4</div><div class="record red">6</div></div><div class="partition" style="top:510px;"><div class="pname mono" data-text="P2"></div><div class="record blue">1</div><div class="record blue">2</div><div class="record blue">7</div></div><div class="pill red" style="left:300px;top:665px;">跨分区：不承诺全局有序</div>`],
      ["进度", "Offset 是消费进度", "Offset 记录的是某个消费者在某个 Partition 上读到哪里。", `<div class="ghost mono" data-text="OFFSET"></div><div class="partition" style="top:230px;"><div class="pname mono" data-text="P0"></div><div class="record amber">0</div><div class="record amber">1</div><div class="record amber">2</div><div class="record amber">3</div><div class="record amber">4</div></div><div class="vline" style="left:520px;top:315px;height:110px;"></div><div class="node green" style="left:420px;top:430px;width:230px;"><span>Consumer A</span><span class="sub mono">offset=3</span></div><div class="pill blue" style="left:350px;top:590px;">下次从 4 开始读取</div>`],
      ["总结", "Key、Offset、顺序都离不开 Partition", "Key 影响路由，Offset 记录进度，顺序边界由 Partition 决定。", `<div class="ghost mono" data-text="MODEL"></div><div class="table"><div class="cell"><strong>Key</strong><span>决定消息通常进入哪个分区。</span></div><div class="cell"><strong>Offset</strong><span>记录某个分区上的消费位置。</span></div><div class="cell"><strong>顺序</strong><span>只保证单个 Partition 内成立。</span></div></div><div class="note" style="position:absolute;left:70px;right:70px;bottom:70px;">一句话：想讲清 Kafka 的顺序性，就必须先讲清 Partition。</div>`],
    ],
  },
];

function makeHtml(ep) {
  const starts = ep.scenes.map((_, i) => i * (ep.duration / ep.scenes.length));
  const sceneHtml = ep.scenes.map((scene, index) => {
    const id = `s${index + 1}`;
    return `      <section id="${id}" class="scene">
        <div class="scene-content">
          <div class="copy">
            <div class="eyebrow mono">${scene[0]}</div>
            <h1>${scene[1]}</h1>
            <p class="lead">${scene[2]}</p>
          </div>
          <div class="stage">
            ${scene[3]}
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
    <div id="root" data-composition-id="main" data-start="0" data-duration="${ep.duration}" data-width="1920" data-height="1080">
      <div class="grid"></div><div class="glow g1"></div><div class="glow g2"></div>
      <div class="meta mono"><span><b>卡夫卡科普 / ${ep.ep}</b> ${ep.title}</span><span>${ep.theme}</span></div>
      <audio id="narration" data-start="0" data-duration="${ep.audioDuration}" data-track-index="0" src="assets/narration.wav" data-volume="1"></audio>

${sceneHtml}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      const scenes = ${JSON.stringify(ep.scenes.map((_, i) => `#s${i + 1}`))};
      const starts = ${JSON.stringify(starts)};
      const dur = ${ep.duration};
      tl.to(".grid", { x: -80, y: 80, duration: 15, ease: "none", repeat: Math.floor(dur / 15) - 1, yoyo: true }, 0);
      tl.to(".g1", { scale: 1.1, x: 55, y: -35, duration: 7, ease: "sine.inOut", repeat: Math.floor(dur / 7) - 1, yoyo: true }, 0);
      tl.to(".g2", { scale: 1.08, x: -46, y: 48, duration: 8, ease: "sine.inOut", repeat: Math.floor(dur / 8) - 1, yoyo: true }, 0);
      function safeFromTo(selector, fromVars, toVars, at) {
        const targets = gsap.utils.toArray(selector);
        if (targets.length) tl.fromTo(targets, fromVars, toVars, at);
      }
      function enter(sel, t) {
        safeFromTo(sel + " .eyebrow", { x: -58, opacity: 0 }, { x: 0, opacity: 1, duration: .42, ease: "expo.out" }, t + .18);
        safeFromTo(sel + " h1", { y: 68, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .72, ease: "power3.out" }, t + .28);
        safeFromTo(sel + " .lead", { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .58, ease: "power2.out" }, t + .58);
        safeFromTo(sel + " .stage", { x: 86, opacity: 0, scale: .985 }, { x: 0, opacity: 1, scale: 1, duration: .8, ease: "back.out(1.12)" }, t + .32);
        safeFromTo(sel + " .topic, " + sel + " .partition, " + sel + " .node, " + sel + " .pill, " + sel + " .hashbox, " + sel + " .cell, " + sel + " .note", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .48, ease: "power4.out", stagger: .06 }, t + .82);
        safeFromTo(sel + " .record", { scale: .2, opacity: 0 }, { scale: 1, opacity: 1, duration: .34, ease: "back.out(1.7)", stagger: .035 }, t + 1.05);
        safeFromTo(sel + " .line", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .56, ease: "circ.out", stagger: .05 }, t + .94);
        safeFromTo(sel + " .vline", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: .56, ease: "circ.out", stagger: .05 }, t + .94);
      }
      starts.forEach((t, i) => enter(scenes[i], t));
      for (let i = 0; i < scenes.length - 1; i++) {
        const t = starts[i + 1] - .55;
        tl.to(scenes[i], { opacity: 0, filter: "blur(16px)", duration: .55, ease: "power2.inOut" }, t);
        tl.to(scenes[i + 1], { opacity: 1, filter: "blur(0px)", duration: .55, ease: "power2.inOut" }, t);
      }
      tl.to(scenes[scenes.length - 1], { opacity: 0, filter: "blur(10px)", duration: .9, ease: "sine.inOut" }, dur - 1);
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
}

for (const ep of episodes) {
  const dir = path.join(root, ep.dir);
  fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
  fs.writeFileSync(path.join(dir, "script.txt"), ep.script, "utf8");
  fs.writeFileSync(path.join(dir, "index.html"), makeHtml(ep), "utf8");
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({
    name: ep.pkg,
    private: true,
    type: "module",
    scripts: {
      dev: "npx --yes hyperframes@0.6.119 preview",
      check: "npx --yes hyperframes@0.6.119 lint && npx --yes hyperframes@0.6.119 validate && npx --yes hyperframes@0.6.119 inspect",
      render: "npx --yes hyperframes@0.6.119 render",
      publish: "npx --yes hyperframes@0.6.119 publish"
    }
  }, null, 2), "utf8");
}
