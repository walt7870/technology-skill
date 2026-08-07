import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { extraEpisodes } from "./springboot_extra_episodes.mjs";

const root = path.resolve("work/springboot_deep_series");

const css = String.raw`
* { box-sizing: border-box; }
html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #111712; color: #f5f1e8; font-family: sans-serif; }
.mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
#root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #111712; }
.grid { position: absolute; inset: 0; opacity: .18; background-image: linear-gradient(rgba(245,241,232,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,232,.08) 1px, transparent 1px); background-size: 96px 96px; }
.wash { position: absolute; width: 820px; height: 820px; border-radius: 50%; filter: blur(105px); opacity: .20; }
.wash.spring { left: -270px; bottom: -260px; background: #6DB33F; }
.wash.gold { right: -280px; top: -300px; background: #D6A64F; }
.wash.blue { right: 260px; bottom: -420px; background: #587B95; opacity: .12; }
.meta { position: absolute; left: 72px; right: 72px; top: 48px; height: 54px; display: flex; justify-content: space-between; align-items: center; z-index: 30; color: #bfb8aa; font-size: 23px; }
.meta b { color: #f5f1e8; font-weight: 900; }
.scene { position: absolute; inset: 0; padding: 136px 80px 76px; opacity: 0; filter: blur(14px); }
#s1 { opacity: 1; filter: blur(0); }
.scene-content { width: 100%; height: 100%; display: grid; grid-template-columns: .9fr 1.1fr; gap: 56px; align-items: stretch; }
.copy { min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 24px; }
.eyebrow { color: #D6A64F; font-size: 26px; font-weight: 900; letter-spacing: 0; }
h1 { margin: 0; max-width: 820px; font-size: 70px; line-height: 1.10; letter-spacing: 0; font-weight: 900; }
.lead { margin: 0; max-width: 820px; color: #ded7ca; font-size: 29px; line-height: 1.48; font-weight: 360; }
.stage { position: relative; min-height: 760px; padding: 52px; background: rgba(25,34,29,.82); border: 3px solid rgba(245,241,232,.14); overflow: hidden; }
.stage::after { content: ""; position: absolute; inset: 20px; border: 1px solid rgba(245,241,232,.08); pointer-events: none; }
.viz { position: relative; z-index: 2; width: 100%; height: 100%; min-height: 632px; display: flex; align-items: center; justify-content: center; }
.flow { gap: 14px; }
.node { min-width: 145px; max-width: 230px; min-height: 86px; padding: 14px 15px; background: #212c25; border: 2px solid rgba(245,241,232,.17); display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 7px; text-align: center; font-size: 20px; line-height: 1.22; font-weight: 850; overflow-wrap: anywhere; }
.node > span:first-child { white-space: normal; overflow-wrap: anywhere; }
.node .sub { color: #beb7a8; font-size: 18px; font-weight: 720; }
.green { border-color: rgba(109,179,63,.78); }
.gold { border-color: rgba(214,166,79,.78); }
.blue { border-color: rgba(88,123,149,.84); }
.red { border-color: rgba(219,91,71,.82); }
.arrow { flex: 0 0 36px; height: 4px; background: #6DB33F; position: relative; }
.arrow::after { content: ""; position: absolute; right: -2px; top: -8px; border-left: 15px solid #6DB33F; border-top: 10px solid transparent; border-bottom: 10px solid transparent; }
.grid-viz { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-content: center; }
.grid-viz.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.card { min-height: 138px; padding: 21px 22px; background: #212c25; border: 2px solid rgba(245,241,232,.16); display: flex; flex-direction: column; justify-content: center; gap: 10px; }
.card strong { color: #74C04A; font-size: 26px; line-height: 1.18; overflow-wrap: anywhere; }
.card span { color: #ded7ca; font-size: 22px; line-height: 1.34; }
.layers { flex-direction: column; gap: 15px; align-items: stretch; padding: 34px 70px; }
.layer { min-height: 76px; padding: 15px 20px; display: grid; grid-template-columns: 300px 1fr; gap: 18px; align-items: center; background: #212c25; border: 2px solid rgba(245,241,232,.16); }
.layer strong { color: #D6A64F; font-size: 23px; line-height: 1.15; overflow-wrap: anywhere; }
.layer span { color: #ded7ca; font-size: 22px; line-height: 1.33; }
.compare { flex-direction: column; gap: 15px; align-items: stretch; padding: 24px 44px; }
.compare-head, .compare-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.compare-head div { height: 58px; display: flex; align-items: center; justify-content: center; background: #D6A64F; color: #111712; font-size: 25px; font-weight: 900; }
.compare-cell { min-height: 76px; padding: 16px 18px; display: flex; align-items: center; justify-content: center; text-align: center; background: #212c25; border: 2px solid rgba(245,241,232,.16); color: #ded7ca; font-size: 22px; line-height: 1.32; }
.code-viz { flex-direction: column; align-items: stretch; gap: 16px; padding: 32px 54px; }
.code-line { min-height: 58px; padding: 14px 18px; background: #101812; border-left: 6px solid #6DB33F; color: #ded7ca; font-size: 22px; line-height: 1.28; display: flex; align-items: center; }
.code-line b { color: #D6A64F; margin-right: 14px; font-weight: 900; }
audio { display: none; }
`;

const colors = ["green", "gold", "blue", "red"];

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

function probeAudioDuration(file) {
  if (!fs.existsSync(file)) return null;
  try {
    const raw = execFileSync("ffprobe", [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1",
      file,
    ], { encoding: "utf8" }).trim();
    const duration = Number(raw);
    return Number.isFinite(duration) ? duration : null;
  } catch {
    return null;
  }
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
  if (scene.kind === "layers") {
    return `<div class="viz layers">${scene.items.map((item) => {
      const [head, desc] = splitPair(item);
      return `<div class="layer"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
    }).join("")}</div>`;
  }
  if (scene.kind === "code") {
    return `<div class="viz code-viz">${scene.items.map((item, index) => {
      const [head, desc] = splitPair(item);
      return `<div class="code-line"><b>${esc(head || String(index + 1))}</b><span>${esc(desc)}</span></div>`;
    }).join("")}</div>`;
  }
  const cols = scene.items.length >= 5 ? " three" : "";
  return `<div class="viz grid-viz${cols}">${scene.items.map((item) => {
    const [head, desc] = splitPair(item);
    return `<div class="card"><strong>${esc(head)}</strong><span>${esc(desc)}</span></div>`;
  }).join("")}</div>`;
}

const episodes = [
  {
    dir: "springboot-deep-ep01-why-spring",
    label: "Spring Boot 深入原理 / 第01集",
    title: "Spring 到底解决了什么",
    theme: "从对象协作到可运行应用",
    duration: 352,
    script: `这一集先不急着背注解。我们从一个更底层的问题开始：一个 Java 应用到底由什么组成？表面看是 Controller、Service、Repository 这些类，实际运行时，它是一张对象协作网络。谁创建谁，谁依赖谁，谁先初始化，谁最后释放资源，出错时谁负责收尾，这些问题如果全靠业务代码自己处理，项目越大，关系越乱。

在没有容器的时候，对象通常在代码里直接 new 出来。A 创建 B，B 创建 C，C 又需要配置、连接池、事务组件和外部客户端。短期看很直观，长期看会出现三个问题。第一，依赖关系散落在各处，改一个实现要翻很多代码。第二，对象创建顺序和生命周期藏在业务逻辑里，很难统一管理。第三，测试时很难替换依赖，因为对象已经在内部写死了。

Spring 解决的核心不是少写几行 new，而是把控制权反过来。业务对象不再负责构建整个世界，它只声明自己需要什么。容器根据配置、注解、条件和类型信息，把对象创建出来，再把依赖注进去。这就是 IoC，控制反转；具体到对象依赖的注入，就是 DI，依赖注入。你写的是业务关系，容器负责装配关系。

容器不是一上来就直接创建所有对象。它会先把类、作用域、构造参数、属性、初始化方法、销毁方法这些信息解析成 BeanDefinition。可以把 BeanDefinition 理解成对象蓝图：还不是对象本身，但已经说明这个对象应该怎么造、什么时候造、造出来之后怎么处理。Spring 的很多扩展点，都是围绕这张蓝图和后续实例化流程展开的。

接着进入 Bean 生命周期。一个常见单例 Bean 会经历实例化、依赖注入、Aware 回调、BeanPostProcessor 前置处理、初始化方法、BeanPostProcessor 后置处理，最后进入可使用状态。应用关闭时，还会走销毁回调。这个流程听起来长，但它的意义很大：Spring 给每个对象留出了统一的扩展通道。你可以在创建前改定义，在初始化前后增强对象，在销毁时释放资源。

很多 Spring 能力，本质都是这些扩展点叠出来的。比如 @Autowired 依赖注入，背后需要解析 Bean 的依赖关系。比如 @Transactional，不是改写你的业务方法，而是给目标对象包一层代理，在方法调用前开启事务，调用后提交或回滚。再比如配置属性绑定、生命周期回调、事件发布，也都不是散落在业务代码里的特殊逻辑，而是容器运行过程中的标准动作。

从设计模式角度看，Spring 很像一个模式集合。BeanFactory 和 ApplicationContext 有工厂模式的味道，负责创建和获取对象。refresh 启动流程体现模板方法：整体步骤固定，局部环节允许扩展。BeanPostProcessor 是典型的扩展钩子，也像一条处理链。AOP 依赖代理模式，把事务、缓存、日志、权限这些横切逻辑放在业务方法外面。ApplicationEvent 又体现观察者模式，让组件之间可以通过事件解耦。

理解到这里，Spring Boot 的位置就清楚了。Spring Boot 不是另一个容器，也不是 Spring 的替代品。它是在 Spring Framework 之上，把依赖管理、自动配置、嵌入式 Web 容器、外部化配置、Actuator 观测和打包运行方式整合起来。Spring 负责对象协作和扩展机制，Spring Boot 负责让这些机制用约定的方式快速组成一个可启动、可部署、可观测的应用。

为什么 Spring Boot 能少写配置？因为它会根据类路径、配置属性、已有 Bean 和运行环境做条件判断。比如发现 Web 相关依赖，就准备 Web 应用上下文和嵌入式服务器；发现数据源依赖和连接配置，就尝试配置 DataSource；如果你自己提供了同类型 Bean，默认配置就退让。这不是魔法，而是条件化装配加用户配置优先。

最后把运行期串起来看。启动阶段，Spring Boot 准备 Environment，创建 ApplicationContext，加载 BeanDefinition，刷新容器，实例化单例 Bean，启动 Web 服务器，发布就绪事件。运行阶段，请求进入 DispatcherServlet，调用 Controller 和 Service，事务代理围住数据访问，指标和日志记录运行状态。关闭阶段，应用停止接收新流量，触发上下文关闭，销毁 Bean，释放线程池、连接池和外部资源。

所以学 Spring，不要只把它当注解集合。真正的主线是：容器接管对象创建和协作，生命周期提供扩展点，代理承载声明式能力，事件和配置把工程运行串起来，Spring Boot 再把这些机制组织成现代 Java 应用的启动和运维模型。抓住这条线，后面看自动配置、事务、Web 请求链路和优雅停机，就不会被零散概念牵着走。`,
    scenes: [
      ["开场", "Spring 先解决对象协作", "一个 Java 应用不是一堆孤立类，而是一张对象依赖和生命周期网络。", "flow", ["Controller::入口", "Service::业务", "Repository::数据", "Infrastructure::资源"]],
      ["问题", "直接 new 会把关系写散", "对象创建、依赖替换、初始化顺序和测试替身都会藏进业务代码。", "grid", ["依赖散落::实现替换困难", "顺序隐藏::启动过程不可控", "测试困难::依赖已经写死", "收尾分散::资源释放不统一"]],
      ["反转", "IoC 把控制权交给容器", "业务对象只声明需要什么，容器负责创建、装配、初始化和销毁。", "compare", ["自己创建对象::容器装配对象", "代码里 new::声明依赖", "关系分散::关系集中", "替换困难::按类型和条件选择"], "传统写法", "Spring"],
      ["蓝图", "BeanDefinition 是对象蓝图", "容器先解析类、作用域、依赖、初始化和销毁信息，再决定怎么创建 Bean。", "layers", ["Class 信息::从扫描、配置类或手动注册而来", "依赖描述::构造参数、属性、候选 Bean", "作用域::singleton、prototype、request", "生命周期::init、destroy、回调方法"]],
      ["生命周期", "Bean 不是一步创建完成", "实例化之后还有依赖注入、Aware 回调、后置处理器和初始化阶段。", "flow", ["实例化", "依赖注入", "Aware 回调", "初始化", "可使用"]],
      ["扩展点", "强大来自生命周期钩子", "Spring 在关键节点开放扩展，让框架能力可以统一织入对象创建流程。", "grid", ["BeanFactoryPostProcessor::改蓝图", "BeanPostProcessor::包对象", "FactoryBean::自定义产物", "ApplicationEvent::事件解耦"]],
      ["代理", "声明式能力依靠代理", "@Transactional 不改业务代码，而是在方法外层包一层事务边界。", "flow", ["调用方", "代理对象", "事务边界", "目标方法", "提交/回滚"]],
      ["模式", "Spring 是设计模式集合", "工厂、模板方法、策略、代理、观察者，都在容器运行过程中自然出现。", "grid", ["工厂模式::创建和获取 Bean", "模板方法::refresh 固定骨架", "策略模式::条件化选择实现", "代理模式::AOP 横切能力", "观察者模式::应用事件"]],
      ["Boot", "Spring Boot 负责变成应用", "Boot 不替代 Spring，它把依赖、配置、Web 容器、观测和打包方式整合起来。", "layers", ["Spring Framework::容器、AOP、事务、MVC", "Auto Configuration::按条件给默认配置", "Embedded Server::内嵌 Tomcat 等容器", "Actuator::健康、指标、诊断"]],
      ["自动配置", "少写配置不是魔法", "Boot 根据类路径、配置属性、已有 Bean 和运行环境做条件判断。", "code", ["OnClass::类路径存在才生效", "OnProperty::配置打开才启用", "OnMissingBean::用户没提供才兜底", "User Bean::自定义配置优先"]],
      ["运行链路", "启动、运行、关闭是一条线", "理解生命周期，就能看懂启动流程、请求处理、事务边界和优雅停机。", "flow", ["启动", "刷新容器", "处理请求", "观测运行", "关闭释放"]],
      ["总结", "别把 Spring 学成注解表", "主线是容器、生命周期、扩展点、代理和 Boot 工程化。", "grid", ["容器::接管对象协作", "生命周期::统一扩展通道", "代理::声明式能力", "Boot::可启动可观测应用"]],
    ],
  },
];

episodes.push(...extraEpisodes);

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
    <div class="grid"></div><div class="wash spring"></div><div class="wash gold"></div><div class="wash blue"></div>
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
    tl.to(".grid", { x: -110, y: 110, duration: 24, ease: "none", repeat: 18, yoyo: true }, 0);
    tl.to(".wash.spring", { scale: 1.10, x: 58, y: -34, duration: 10, ease: "sine.inOut", repeat: 42, yoyo: true }, 0);
    tl.to(".wash.gold", { scale: 1.07, x: -54, y: 44, duration: 12, ease: "sine.inOut", repeat: 35, yoyo: true }, 0);
    tl.to(".wash.blue", { scale: 1.06, x: -42, y: -36, duration: 14, ease: "sine.inOut", repeat: 30, yoyo: true }, 0);
    function safeFromTo(selector, fromVars, toVars, at) {
      const targets = gsap.utils.toArray(selector);
      if (targets.length) tl.fromTo(targets, fromVars, toVars, at);
    }
    function enter(sel, t) {
      safeFromTo(sel + " .eyebrow", { x: -54, opacity: 0 }, { x: 0, opacity: 1, duration: .46, ease: "expo.out" }, t + .18);
      safeFromTo(sel + " h1", { y: 66, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .76, ease: "power3.out" }, t + .30);
      safeFromTo(sel + " .lead", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .64, ease: "power2.out" }, t + .62);
      safeFromTo(sel + " .stage", { x: 82, opacity: 0, scale: .985 }, { x: 0, opacity: 1, scale: 1, duration: .84, ease: "back.out(1.10)" }, t + .34);
      safeFromTo(sel + " .node, " + sel + " .card, " + sel + " .compare-head, " + sel + " .compare-row, " + sel + " .layer, " + sel + " .code-line", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .52, ease: "power4.out", stagger: .052 }, t + .90);
      safeFromTo(sel + " .arrow", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .56, ease: "circ.out", stagger: .055 }, t + 1.02);
    }
    starts.forEach((t, i) => enter(scenes[i], t));
    for (let i = 0; i < scenes.length - 1; i++) {
      const t = starts[i + 1] - .62;
      tl.to(scenes[i], { opacity: 0, filter: "blur(14px)", duration: .62, ease: "power2.inOut" }, t);
      tl.to(scenes[i + 1], { opacity: 1, filter: "blur(0px)", duration: .62, ease: "power2.inOut" }, t);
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
      check: "npx --yes hyperframes@0.6.119 lint && npx --yes hyperframes@0.6.119 validate && npx --yes hyperframes@0.6.119 inspect --samples 14",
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
