import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data.mjs";

const ROOT = process.cwd();
const SERIES = path.join(ROOT, "series");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-14%";
const PITCH = "-12Hz";
const GAP = 0.22;
const TAIL = 1.9;
const only = process.argv[2];

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.status !== 0) throw new Error(`${command} failed with ${result.status}`);
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function durationOf(file) {
  const result = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(`ffprobe failed for ${file}`);
  return Number(result.stdout.trim());
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw.split(/\n\n+/).map((block) => {
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((line) => line.includes(" --> "));
    if (timingIndex < 0) return null;
    const [start, end] = lines[timingIndex].split(" --> ").map(parseClock);
    return {
      start: Number((offset + start).toFixed(3)),
      end: Number((offset + end).toFixed(3)),
      text: lines.slice(timingIndex + 1).join(" ").replace(/<[^>]+>/g, "").trim(),
    };
  }).filter((cue) => cue?.text);
}

function captionLines(value, limit = 36) {
  const units = String(value).trim().match(/[A-Za-z0-9_$./()@+-]+|\s+|./gu) ?? [];
  const unitLength = (unit) => [...unit].length;
  const totalLength = (items) => items.reduce((sum, item) => sum + unitLength(item), 0);
  const lines = [];
  while (totalLength(units) > limit) {
    let splitAt = -1;
    let candidate = -1;
    let width = 0;
    for (let index = 0; index < units.length; index += 1) {
      const nextWidth = width + unitLength(units[index]);
      if (nextWidth > limit) break;
      width = nextWidth;
      splitAt = index + 1;
      if (width >= Math.floor(limit * 0.55) && /[，。！？；：、,;:]|\s/.test(units[index])) {
        candidate = index + 1;
      }
    }
    if (candidate > 0) splitAt = candidate;
    if (splitAt < 1) splitAt = 1;
    lines.push(units.splice(0, splitAt).join("").trim());
    while (units[0] && /^\s+$/.test(units[0])) units.shift();
  }
  if (units.length) lines.push(units.join("").trim());
  if (lines.length > 1) {
    const meaningfulLength = (line) => [...line.replace(/[，。！？；：、,.!?;:\s]/g, "")].length;
    const lastIndex = lines.length - 1;
    const previous = lines[lastIndex - 1].match(/[A-Za-z0-9_$./()@+-]+|\s+|./gu) ?? [];
    const last = lines[lastIndex].match(/[A-Za-z0-9_$./()@+-]+|\s+|./gu) ?? [];
    while (meaningfulLength(last.join("")) < 8 && totalLength(previous) > 18) {
      last.unshift(previous.pop());
    }
    lines[lastIndex - 1] = previous.join("").trim();
    lines[lastIndex] = last.join("").trim();
  }
  return lines;
}

function edgeTts(textFile, mp3, srt) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const result = spawnSync("edge-tts", ["--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--write-media", mp3, "--write-subtitles", srt], { stdio: "inherit" });
    if (result.status === 0 && fs.existsSync(mp3) && fs.existsSync(srt)) return;
    if (attempt < 3) sleep(attempt * 4000);
  }
  throw new Error(`edge-tts failed for ${textFile}`);
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function richText(value) {
  const tokens = [
    "ServletWebServerApplicationContext", "ReactiveWebServerApplicationContext", "ConfigDataEnvironmentPostProcessor",
    "AbstractApplicationContext.refresh", "ApplicationContextFactory", "SpringApplicationRunListeners",
    "SpringApplicationRunListener", "EventPublishingRunListener", "SimpleApplicationEventMulticaster",
    "ApplicationEnvironmentPreparedEvent", "ApplicationContextInitializedEvent", "ApplicationPreparedEvent",
    "ApplicationEventMulticaster", "SpringFactoriesLoader", "ApplicationEvent", "ApplicationListener",
    "EnvironmentPostProcessorApplicationListener", "EnvironmentPostProcessor", "ConfigurationPropertySources",
    "ConfigurableEnvironment", "SimpleCommandLinePropertySource", "DefaultPropertiesPropertySource",
    "ApplicationEnvironment", "StandardEnvironment", "MutablePropertySources", "PropertySource",
    "DefaultApplicationContextFactory", "AnnotationConfigServletWebServerApplicationContext",
    "AnnotationConfigReactiveWebServerApplicationContext", "AnnotationConfigApplicationContext",
    "WebApplicationType", "ApplicationContextFactory",
    "SPRING_APPLICATION_JSON", "ConfigDataEnvironment", "ApplicationConversionService",
    "ConfigDataLocationResolver", "ConfigDataLoader", "StandardConfigDataLocationResolver",
    "StandardConfigDataLoader", "ConfigDataActivationContext", "processAndApply",
    "ConditionalOnMissingBean", "ApplicationReadyEvent", "ApplicationStartedEvent", "ApplicationFailedEvent",
    "ApplicationContextInitializer", "ConfigurableApplicationContext", "DefaultBootstrapContext",
    "RequestMappingHandlerAdapter", "RequestMappingHandlerMapping", "ServletInvocableHandlerMethod",
    "RequestResponseBodyMethodProcessor", "HandlerMethodArgumentResolver", "HandlerMethodReturnValueHandler",
    "HandlerExecutionChain", "HandlerExceptionResolver", "HandlerAdapter", "HandlerMapping", "HandlerMethod",
    "HttpMessageConverter", "WebDataBinderFactory", "ModelFactory", "ModelAndView", "ViewResolver",
    "ServletWebServerFactory", "TomcatServletWebServerFactory", "TomcatWebServer", "WebServerStartStopLifecycle",
    "ServletWebServerInitializedEvent", "WebServerInitializedEvent", "DefaultLifecycleProcessor",
    "LifecycleProcessor", "SmartLifecycle", "Connector", "ServletContextInitializer",
    "BeanFactoryPostProcessor", "BeanPostProcessor", "ApplicationStartup", "ApplicationRunner",
    "CommandLineRunner", "DispatcherServlet", "ApplicationContext", "BeanDefinition", "Environment",
    "ConfigurationClassPostProcessor", "AutowiredAnnotationBeanPostProcessor", "ClassPathBeanDefinitionScanner",
    "AnnotatedBeanDefinitionReader", "AnnotatedGenericBeanDefinition", "BeanDefinitionReaderUtils",
    "AnnotationConfigUtils", "DefaultListableBeanFactory", "BeanDefinitionRegistry", "BeanDefinitionLoader",
    "finishBeanFactoryInitialization", "initApplicationEventMulticaster", "invokeBeanFactoryPostProcessors",
    "registerBeanPostProcessors", "PostProcessorRegistrationDelegate", "ApplicationContextAwareProcessor",
    "obtainFreshBeanFactory", "postProcessBeanFactory", "preInstantiateSingletons", "startupShutdownLock",
    "ContextRefreshedEvent", "LifecycleProcessor", "prepareBeanFactory", "prepareRefresh",
    "initMessageSource", "registerListeners", "finishRefresh", "cancelRefresh", "destroyBeans", "onRefresh",
    "StandardBeanExpressionResolver", "ResourceEditorRegistrar", "ApplicationListenerDetector",
    "LoadTimeWeaverAwareProcessor", "ContextTypeMatchClassLoader", "EmbeddedValueResolverAware",
    "ApplicationEventPublisherAware", "ApplicationStartupAware", "ApplicationContextAware",
    "EnvironmentAware", "ResourceLoaderAware", "MessageSourceAware", "registerResolvableDependency",
    "ignoreDependencyInterface", "setBeanExpressionResolver", "setBeanClassLoader", "registerSingleton",
    "resolvable dependency", "ConversionService", "ClassLoader", "ResourceLoader", "ApplicationEventPublisher",
    "BeanDefinitionRegistryPostProcessor", "ConfigurationClassBeanDefinitionReader", "ConfigurationClassParser",
    "ConfigurationClassEnhancer", "ConfigurationClassUtils", "PriorityOrdered", "Ordered",
    "postProcessBeanDefinitionRegistry", "postProcessBeanFactory", "processConfigBeanDefinitions",
    "loadBeanDefinitions", "clearMetadataCache", "getBeanNamesForType", "FactoryBean",
    "ComponentScan", "ImportSelector", "DeferredImportSelector", "ImportBeanDefinitionRegistrar",
    "ComponentScanAnnotationParser", "ClassPathBeanDefinitionScanner", "DeferredImportSelectorHandler",
    "ConfigurationClass", "ImportStack", "AutoConfigurationImportSelector", "AutoConfigurationImportFilter",
    "AutoConfigurationImportEvent", "AutoConfigurationImportListener", "AutoConfigurationReplacements",
    "AutoConfigurationMetadata", "AutoConfigurationSorter", "AutoConfigurationGroup", "ImportCandidates",
    "EnableAutoConfiguration", "AutoConfiguration", "SourceClass", "spring.autoconfigure.exclude",
    "getAutoConfigurationEntry", "getCandidateConfigurations", "ConfigurationClassFilter",
    "ConditionEvaluator", "SpringBootCondition", "OnClassCondition", "OnBeanCondition",
    "ConditionalOnClass", "ConditionalOnBean", "ConditionalOnMissingBean", "ConditionalOnProperty",
    "ConditionEvaluationReport", "ConditionOutcome", "ConditionContext", "ConfigurationCondition",
    "PARSE_CONFIGURATION", "REGISTER_BEAN", "AnnotatedTypeMetadata", "ConfigurationPhase",
    "processConfigurationClass", "doProcessConfigurationClass", "processImports", "selectImports",
    "FailureAnalyzer", "SpringApplication", "refreshContext", "prepareContext", "prepareEnvironment",
    "ApplicationContext", "BeanFactory", "WebServer", "Framework", "Spring Boot", "Ready", "Started", "Runner",
  ].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return String(value).split(pattern).map((part) => tokens.includes(part) ? `<em>${escapeHtml(part)}</em>` : escapeHtml(part)).join("");
}

function renderFlow(visual) {
  return `<div class="flow flow-${visual.nodes.length}">${visual.nodes.map((node, index) => `<div class="flow-step ${index === visual.active ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><b>${escapeHtml(node)}</b></div>${index < visual.nodes.length - 1 ? '<i class="flow-arrow"></i>' : ""}`).join("")}</div>`;
}

function renderOpening(visual) {
  const column = (label, items, state) => `<div class="opening-column ${state}"><small>${escapeHtml(label)}</small>${items.map((item) => `<code>${escapeHtml(item)}</code>`).join("")}</div>`;
  return `<div class="opening-visual">${column("启动前 · STATIC", visual.before, "before")}<div class="opening-path"><span>SpringApplication.run()</span><i></i><b>?</b></div>${column("启动后 · RUNNING", visual.after, "after")}<div class="opening-phases">${visual.phases.map((phase, index) => `<span><b>0${index + 1}</b>${escapeHtml(phase)}</span>`).join("")}</div></div>`;
}

function renderLayers(visual) {
  return `<div class="layers">${visual.layers.map(([name, items], index) => `<div class="layer ${index === visual.active ? "active" : ""}"><strong>${escapeHtml(name)}</strong><p>${escapeHtml(items)}</p></div>`).join("")}</div>`;
}

function renderModules(visual) {
  return `<div class="modules">${visual.items.map(([name, role], index) => `<div class="module ${index === visual.active ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><code>${escapeHtml(name)}</code><p>${escapeHtml(role)}</p></div>`).join("")}</div>`;
}

function renderStages(visual) {
  return `<div class="stages">${visual.groups.map(([name, ...steps], index) => `<div class="stage ${index === visual.active ? "active" : ""}"><small>PHASE ${String(index + 1).padStart(2, "0")}</small><strong>${escapeHtml(name)}</strong>${steps.map((step) => `<code>${escapeHtml(step)}</code>`).join("")}</div>`).join("")}</div>`;
}

function renderBridge(visual) {
  return `<div class="bridge"><div class="bridge-side boot"><small>SPRING BOOT</small>${visual.left.map((item) => `<code>${escapeHtml(item)}()</code>`).join("")}</div><div class="bridge-focus"><span>CALL</span><strong>${escapeHtml(visual.focus)}</strong><i></i></div><div class="bridge-side framework"><small>SPRING FRAMEWORK</small>${visual.right.map((item) => `<code>${escapeHtml(item)}()</code>`).join("")}</div></div>`;
}

function renderEvidence(visual) {
  return `<div class="evidence evidence-${visual.items.length}">${visual.items.map(([name, role], index) => `<div class="evidence-item"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(name)}</strong><p>${escapeHtml(role)}</p></div>`).join("")}<div class="evidence-loop">源码机制 → 运行现象 → 交叉验证</div></div>`;
}

function renderRoutes(visual) {
  return `<div class="routes">${visual.routes.map(([name, entry], index) => `<div class="route"><span>0${index + 1}</span><strong>${escapeHtml(name)}</strong><code>${escapeHtml(entry)}()</code></div>`).join("")}</div>`;
}

function renderCode(visual) {
  return `<div class="code-panel"><div class="code-title"><i></i><i></i><i></i><span>${escapeHtml(visual.title)}</span></div><ol>${visual.lines.map((line, index) => `<li class="${index === visual.active ? "active" : ""}"><span>${index + 1}</span><code>${escapeHtml(line)}</code></li>`).join("")}</ol></div>`;
}

function renderSequence(visual) {
  const positions = visual.actors.map((_, index) => ((index + 0.5) / visual.actors.length) * 100);
  return `<div class="sequence"><div class="actors" style="grid-template-columns:repeat(${visual.actors.length},1fr)">${visual.actors.map((actor) => `<div><b>${escapeHtml(actor)}</b><i></i></div>`).join("")}</div><div class="messages">${visual.messages.map(([from, to, label], index) => { const left = Math.min(positions[from], positions[to]); const width = Math.abs(positions[to] - positions[from]); return `<div class="message ${index === visual.focus ? "active" : ""}"><span style="left:${left}%;width:${width}%">${escapeHtml(label)}</span><i class="${to > from ? "right" : "left"}" style="left:${left}%;width:${width}%"></i></div>`; }).join("")}</div></div>`;
}

function renderProperty(visual) {
  return `<div class="property"><div class="property-stack">${visual.sources.map((source, index) => `<div class="property-source ${index === visual.active ? "active" : ""}"><span>${index + 1}</span><code>${escapeHtml(source)}</code></div>`).join("")}</div><div class="property-result"><small>ORDERED VIEW</small><strong>ConfigurableEnvironment</strong><p>高优先级来源覆盖同名属性</p></div></div>`;
}

function renderChoice(visual) {
  return `<div class="choices">${visual.options.map(([type, context], index) => `<div class="choice ${index === visual.active ? "active" : ""}"><span>${escapeHtml(type)}</span><code>${escapeHtml(context)}</code><i>${index === visual.active ? "SELECTED" : "AVAILABLE"}</i></div>`).join("")}</div>`;
}

function renderContainer(visual) {
  return `<div class="container-visual"><div class="inputs">${visual.inputs.map((item) => `<code>${escapeHtml(item)}</code>`).join("")}</div><div class="container-shell"><small>CONTEXT SHELL</small><strong>${escapeHtml(visual.shell)}</strong><div><span>BeanDefinition Registry</span><span>Application Listeners</span></div></div></div>`;
}

function renderTimeline(visual) {
  return `<div class="event-timeline"><div class="event-line"></div>${visual.events.map((event, index) => `<div class="event ${index === visual.active ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(event)}</strong></div>`).join("")}</div>`;
}

function renderFailure(visual) {
  return `<div class="failure"><div class="main-path">${visual.main.map((item) => `<code>${escapeHtml(item)}()</code>`).join('<i>→</i>')}</div><div class="failure-drop"><span>EXCEPTION</span><i></i></div><div class="failure-path">${visual.branch.map((item) => `<code>${escapeHtml(item)}</code>`).join('<i>→</i>')}</div></div>`;
}

function renderVisual(visual) {
  const renderers = { opening: renderOpening, flow: renderFlow, layers: renderLayers, modules: renderModules, stages: renderStages, bridge: renderBridge, evidence: renderEvidence, routes: renderRoutes, code: renderCode, sequence: renderSequence, property: renderProperty, choice: renderChoice, container: renderContainer, timeline: renderTimeline, failure: renderFailure };
  if (!renderers[visual.type]) throw new Error(`Unknown visual type: ${visual.type}`);
  return renderers[visual.type](visual);
}

function scriptMarkdown(episode) {
  return `# Spring Boot 源码全流程 ${String(episode.number).padStart(2, "0")}｜${episode.title}\n\n${episode.subtitle}\n\n版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25\n\n` + episode.scenes.map((scene, index) => `## ${String(index + 1).padStart(2, "0")}｜${scene.heading}\n\n${scene.text}`).join("\n\n");
}

function sceneMarkup(scene, timeline) {
  const coverTitle = timeline.episode.coverTitle ?? timeline.episode.title;
  const coverSubtitle = timeline.episode.coverSubtitle ?? timeline.episode.subtitle;
  const titleCard = scene.index === 0 ? `<div class="opening-title-card"><small>SPRING BOOT 源码全流程</small><strong>${escapeHtml(coverTitle)}</strong><span>EP${String(timeline.episode.number).padStart(2, "0")} · ${escapeHtml(coverSubtitle)}</span></div>` : "";
  return `<section class="scene ${scene.index === 0 ? "is-first" : ""}" id="scene-${scene.index}">
    <div class="scene-grid" data-layout-ignore></div><div class="ghost" data-layout-ignore>${escapeHtml(scene.kicker)}</div>
    <main><div class="main-inner"><header><div class="scene-meta"><span>SPRING BOOT SOURCE · EP ${String(timeline.episode.number).padStart(2, "0")}</span><b>${String(scene.index + 1).padStart(2, "0")} / ${String(timeline.scenes.length).padStart(2, "0")}</b></div><div class="kicker">${escapeHtml(scene.kicker)}</div><h1>${escapeHtml(scene.heading)}</h1><p>${escapeHtml(scene.summary)}</p></header><div class="visual-box"><div class="diagram-core">${renderVisual(scene.visual)}</div></div></div></main>
    ${titleCard}
  </section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map((scene) => sceneMarkup(scene, timeline)).join("\n");
  const captions = timeline.captions.map((cue, index) => `<div class="caption" id="caption-${index}">${cue.lines.map((line) => `<span>${richText(line)}</span>`).join("")}</div>`).join("\n");
  const payload = JSON.stringify(timeline).replaceAll("<", "\\u003c");
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>${escapeHtml(timeline.episode.title)}</title><script src="assets/vendor/gsap.min.js"></script><style>
  .scene{grid-template-columns:1fr!important}.scene main{grid-column:1}.main-inner{padding:48px 108px 206px!important;gap:22px!important}.scene-meta{display:flex;align-items:center;justify-content:space-between;margin:0 0 14px;padding:0 0 12px;border-bottom:2px solid #4b6b72;color:#aab9bc;font:17px SFMono,monospace;letter-spacing:1px}.scene-meta span{color:#9ad66d}.scene-meta b{color:#f2c14e;font-weight:650;font-variant-numeric:tabular-nums}.main-inner h1{max-width:1600px!important}.main-inner header p{max-width:1500px!important}.progress{left:0!important}.caption-stage{z-index:100!important;left:210px!important;right:210px!important}.caption{max-width:1500px!important}.visual-box{padding-left:42px!important;padding-right:42px!important}
  .opening-visual{display:grid;grid-template-columns:1fr 230px 1fr;grid-template-rows:1fr auto;gap:24px;width:100%;align-items:center}.opening-column{display:grid;gap:12px;padding:24px;border:2px solid #4b6b72;background:#14262e}.opening-column.after{border-color:#6db33f}.opening-column small{color:#aab9bc;font:16px SFMono,monospace}.opening-column code{padding:12px 14px;background:#0c151b;color:#f3f7f6;font:18px SFMono,monospace}.opening-path{text-align:center}.opening-path span{display:block;color:#f2c14e;font:18px SFMono,monospace}.opening-path i{display:block;height:3px;margin:22px 0;background:#4e8fcc}.opening-path b{display:grid;place-items:center;width:56px;height:56px;margin:auto;border:2px solid #f2c14e;border-radius:50%;color:#f2c14e;font:30px SFMono,monospace}.opening-phases{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.opening-phases span{display:flex;align-items:center;gap:14px;padding:13px 18px;border:2px solid #4b6b72;background:#14262e;font-size:20px}.opening-phases b{color:#f2c14e;font:16px SFMono,monospace}.opening-title-card{position:absolute;z-index:90;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:#101820;opacity:1;visibility:visible}.opening-title-card:before{content:"";width:96px;height:7px;background:#6db33f}.opening-title-card small{color:#9ad66d;font:22px SFMono,monospace;letter-spacing:4px}.opening-title-card strong{max-width:1280px;color:#f3f7f6;text-align:center;font-size:78px;line-height:1.15;font-weight:900}.opening-title-card span{color:#f2c14e;font:24px SFMono,monospace}.evidence-4{grid-template-columns:repeat(4,1fr)}
  @font-face{font-family:"PingFang SC";src:local("PingFang SC")}@font-face{font-family:"Noto Sans CJK SC";src:local("Noto Sans CJK SC")}@font-face{font-family:"SFMono";src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#101820;font-family:"PingFang SC","Noto Sans CJK SC",sans-serif}.video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#101820;color:#f3f7f6}.scene{position:absolute;inset:0;display:grid;grid-template-columns:408px 1fr;overflow:hidden;background:#101820;opacity:0;visibility:hidden}.scene.is-first{opacity:1;visibility:visible}.scene-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(75,107,114,.12) 1px,rgba(75,107,114,0) 1px),linear-gradient(90deg,rgba(75,107,114,.12) 1px,rgba(75,107,114,0) 1px);background-size:48px 48px;opacity:.24}.ghost{position:absolute;right:-12px;top:5px;color:#6db33f;font:900 132px/1 "PingFang SC";letter-spacing:-.05em;opacity:.07;white-space:nowrap}.scene aside{position:relative;z-index:2;padding:38px 28px 44px;background:#111d25;border-right:2px solid #29434a}.brand{display:grid;grid-template-columns:1fr auto;gap:7px 10px;padding-bottom:20px;border-bottom:2px solid #29434a}.brand span{grid-column:1/-1;color:#6db33f;font:17px SFMono,monospace;letter-spacing:2px}.brand strong{font-size:31px;font-weight:850}.brand small{align-self:end;color:#f2c14e;font:17px SFMono,monospace}ol{display:grid;gap:4px;margin:20px 0 0;padding:0;list-style:none}ol li{display:grid;grid-template-columns:40px 1fr;align-items:center;min-height:52px;padding:6px 10px;border:2px solid rgba(75,107,114,0);border-radius:6px;color:#839397}ol li span{font:15px SFMono,monospace;color:#aab9bc}ol li b{font-size:18px;font-weight:530}ol li.active{border-color:#f2c14e;background:#1d3038;color:#f3f7f6}ol li.active span{color:#f2c14e}.scene-count{position:absolute;left:30px;bottom:34px}.scene-count b{color:#f2c14e;font:60px SFMono,monospace}.scene-count span{margin-left:10px;color:#aab9bc;font:18px SFMono,monospace}.scene main{position:relative;z-index:2;overflow:hidden}.main-inner{display:flex;flex-direction:column;width:100%;height:100%;padding:46px 62px 206px;gap:26px}.main-inner header{flex:none}.kicker{display:inline-flex;padding:9px 15px;border:2px solid #6db33f;background:#172a33;color:#9ad66d;font:700 21px SFMono,monospace}h1{max-width:1335px;margin:14px 0 8px;font-size:54px;line-height:1.14;font-weight:900;letter-spacing:-.025em}header p{margin:0;max-width:1260px;color:#aab9bc;font-size:25px;line-height:1.4;font-weight:380}.visual-box{position:relative;display:flex;flex:1;min-height:0;padding:30px 34px;border:2px solid #385961;border-radius:8px;background:#172a33;box-shadow:0 24px 60px rgba(0,0,0,.28);overflow:hidden}.scan{position:absolute;top:0;bottom:0;width:3px;background:#6db33f;box-shadow:0 0 24px #6db33f;opacity:.3}.diagram-core{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;width:100%;min-width:0;min-height:0}.flow{display:flex;align-items:center;justify-content:center;width:100%}.flow-step{display:grid;place-items:center;align-content:center;width:176px;min-height:126px;padding:16px;border:2px solid #4b6b72;border-radius:7px;background:#14262e;text-align:center}.flow-step span{color:#aab9bc;font:15px SFMono,monospace}.flow-step b{margin-top:10px;overflow-wrap:anywhere;font:650 21px/1.25 SFMono,monospace}.flow-step.active{border-color:#f2c14e;background:#26363b;box-shadow:0 0 0 6px rgba(242,193,78,.08)}.flow-arrow{width:35px;height:3px;background:#4e8fcc;position:relative}.flow-arrow:after{content:"";position:absolute;right:-1px;top:-6px;border-left:11px solid #4e8fcc;border-top:7px solid rgba(78,143,204,0);border-bottom:7px solid rgba(78,143,204,0)}.flow-8 .flow-step{width:136px;min-height:118px}.flow-8 .flow-step b{font-size:18px}.flow-5 .flow-step{width:210px}.layers{display:grid;gap:24px;width:min(1120px,100%)}.layer{display:grid;grid-template-columns:280px 1fr;align-items:center;min-height:146px;border:2px solid #4b6b72;background:#14262e}.layer strong{padding:0 30px;color:#aab9bc;font-size:32px}.layer p{height:100%;display:flex;align-items:center;margin:0;padding:0 34px;border-left:2px solid #4b6b72;color:#f3f7f6;font:23px/1.5 SFMono,monospace}.layer.active{border-color:#6db33f}.layer.active strong{color:#9ad66d}.modules{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;width:min(1120px,100%)}.module{min-height:142px;padding:22px;border:2px solid #4b6b72;background:#14262e}.module span{color:#aab9bc;font:15px SFMono,monospace}.module code{display:block;margin-top:10px;color:#7eb2df;font:21px/1.3 SFMono,monospace}.module p{margin:12px 0 0;color:#aab9bc;font-size:20px}.module.active{grid-column:span 2;border-color:#6db33f}.module.active code{color:#9ad66d;font-size:27px}.stages{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;width:100%}.stage{display:flex;flex-direction:column;min-height:268px;padding:24px;border:2px solid #4b6b72;background:#14262e}.stage small{color:#aab9bc;font:15px SFMono,monospace}.stage strong{margin:12px 0 24px;font-size:32px}.stage code{margin-top:11px;padding:12px;background:#0c151b;color:#aab9bc;font:18px SFMono,monospace}.stage.active{border-color:#f2c14e}.stage.active strong{color:#f2c14e}.bridge{display:grid;grid-template-columns:1fr 230px 1fr;align-items:center;width:100%}.bridge-side{display:grid;gap:14px;padding:26px;border:2px solid #4b6b72;background:#14262e}.bridge-side small{margin-bottom:8px;color:#aab9bc;font:17px SFMono,monospace}.bridge-side code{padding:11px 15px;background:#0c151b;color:#f3f7f6;font:19px SFMono,monospace}.bridge-side.boot{border-color:#6db33f}.bridge-side.framework{border-color:#4e8fcc}.bridge-focus{text-align:center}.bridge-focus span{color:#aab9bc;font:15px SFMono,monospace}.bridge-focus strong{display:block;margin:12px 0;color:#f2c14e;font:22px SFMono,monospace}.bridge-focus i{display:block;height:4px;background:#f2c14e}.evidence{display:grid;grid-template-columns:repeat(5,1fr);gap:15px;width:100%}.evidence-item{min-height:180px;padding:20px;border:2px solid #4b6b72;background:#14262e}.evidence-item span{color:#aab9bc;font:14px SFMono,monospace}.evidence-item strong{display:block;margin:14px 0;color:#9ad66d;font-size:25px}.evidence-item p{margin:0;color:#aab9bc;font-size:19px}.evidence-loop{grid-column:1/-1;padding:15px;border:2px solid #f2c14e;color:#f2c14e;text-align:center;font:22px SFMono,monospace}.routes{display:grid;grid-template-columns:1fr 1fr;gap:20px;width:min(1100px,100%)}.route{display:grid;grid-template-columns:60px 1fr;gap:6px 15px;padding:22px;border:2px solid #4b6b72;background:#14262e}.route span{grid-row:1/3;color:#f2c14e;font:30px SFMono,monospace}.route strong{font-size:25px}.route code{color:#7eb2df;font:19px SFMono,monospace}.code-panel{width:min(1100px,100%);border:2px solid #4b6b72;background:#0c151b}.code-title{display:flex;align-items:center;gap:9px;padding:14px 18px;border-bottom:2px solid #263f46}.code-title i{width:13px;height:13px;border-radius:50%;background:#4b6b72}.code-title i:first-child{background:#ee6c5d}.code-title i:nth-child(2){background:#f2c14e}.code-title i:nth-child(3){background:#6db33f}.code-title span{margin-left:12px;color:#aab9bc;font:16px SFMono,monospace}.code-panel ol{display:block;margin:0;padding:18px 0;list-style:none}.code-panel li{display:grid;grid-template-columns:58px 1fr;min-height:46px;align-items:center;padding:0 22px;border-left:5px solid rgba(0,0,0,0)}.code-panel li span{color:#aab9bc;font:17px SFMono,monospace}.code-panel li code{color:#d8e5e3;font:22px SFMono,monospace;white-space:pre}.code-panel li.active{border-left-color:#f2c14e;background:#26363b}.code-panel li.active code{color:#f2c14e}.sequence{position:relative;width:100%;height:100%;min-height:350px}.actors{display:grid;grid-template-columns:repeat(3,1fr);height:100%}.actors div{position:relative;text-align:center}.actors b{display:inline-block;min-width:230px;padding:14px 18px;border:2px solid #4b6b72;background:#14262e;font:20px SFMono,monospace}.actors i{position:absolute;left:50%;top:58px;bottom:0;border-left:2px dashed #4b6b72}.messages{position:absolute;inset:90px 0 10px;display:grid;grid-auto-rows:88px}.message{position:relative}.message span{position:absolute;top:3px;text-align:center;color:#aab9bc;font:18px SFMono,monospace}.message i{position:absolute;top:42px;height:3px;background:#4e8fcc}.message i.right:after{content:"";position:absolute;right:-2px;top:-6px;border-left:11px solid #4e8fcc;border-top:7px solid rgba(78,143,204,0);border-bottom:7px solid rgba(78,143,204,0)}.message i.left:before{content:"";position:absolute;left:-2px;top:-6px;border-right:11px solid #4e8fcc;border-top:7px solid rgba(78,143,204,0);border-bottom:7px solid rgba(78,143,204,0)}.message.active span{color:#f2c14e}.message.active i{height:5px;background:#f2c14e}.property{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:center;width:min(1080px,100%)}.property-stack{display:grid;gap:9px}.property-source{display:grid;grid-template-columns:46px 1fr;align-items:center;min-height:58px;border:2px solid #4b6b72;background:#14262e}.property-source span{padding-left:15px;color:#aab9bc;font:15px SFMono,monospace}.property-source code{color:#f3f7f6;font:20px SFMono,monospace}.property-source.active{border-color:#f2c14e}.property-result{padding:35px;border:2px solid #6db33f;background:#14262e}.property-result small{color:#9ad66d;font:16px SFMono,monospace}.property-result strong{display:block;margin:18px 0;color:#f3f7f6;font:25px SFMono,monospace}.property-result p{color:#aab9bc;font-size:21px}.choices{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;width:100%}.choice{display:flex;flex-direction:column;min-height:230px;padding:26px;border:2px solid #4b6b72;background:#14262e}.choice span{color:#aab9bc;font:18px SFMono,monospace}.choice code{margin:28px 0;overflow-wrap:anywhere;color:#f3f7f6;font:21px/1.45 SFMono,monospace}.choice i{margin-top:auto;color:#aab9bc;font:15px SFMono,monospace}.choice.active{border-color:#f2c14e}.choice.active span,.choice.active i{color:#f2c14e}.container-visual{display:grid;grid-template-columns:390px 1fr;gap:45px;align-items:center;width:min(1100px,100%)}.inputs{display:grid;gap:10px}.inputs code{padding:13px 16px;border:2px solid #4b6b72;background:#0c151b;color:#aab9bc;font:18px SFMono,monospace}.container-shell{padding:35px;border:3px solid #6db33f;background:#14262e}.container-shell small{color:#9ad66d;font:16px SFMono,monospace}.container-shell strong{display:block;margin:18px 0;color:#f3f7f6;font:25px SFMono,monospace}.container-shell div{display:grid;grid-template-columns:1fr 1fr;gap:12px}.container-shell span{padding:18px;border:2px solid #4b6b72;color:#aab9bc;font-size:18px}.event-timeline{position:relative;display:grid;grid-template-columns:repeat(6,1fr);gap:12px;width:100%;padding-top:42px}.event-line{position:absolute;left:6%;right:6%;top:77px;height:4px;background:#4e8fcc}.event{position:relative;z-index:2;text-align:center}.event span{display:grid;place-items:center;width:68px;height:68px;margin:auto;border:3px solid #4e8fcc;border-radius:50%;background:#172a33;color:#f3f7f6;font:18px SFMono,monospace}.event strong{display:block;margin-top:22px;color:#aab9bc;font-size:18px;line-height:1.35}.event.active span{border-color:#f2c14e;color:#f2c14e;box-shadow:0 0 0 8px rgba(242,193,78,.08)}.event.active strong{color:#f2c14e}.failure{display:flex;flex-direction:column;align-items:center;width:100%}.main-path,.failure-path{display:flex;align-items:center;justify-content:center;gap:12px;width:100%}.main-path code,.failure-path code{padding:16px;border:2px solid #4b6b72;background:#0c151b;color:#f3f7f6;font:18px SFMono,monospace}.main-path i,.failure-path i{color:#4e8fcc;font-style:normal}.failure-drop{display:grid;place-items:center;margin:28px}.failure-drop span{padding:10px 18px;border:2px solid #ee6c5d;color:#ee6c5d;font:18px SFMono,monospace}.failure-drop i{height:46px;border-left:4px solid #ee6c5d}.failure-path code{border-color:#ee6c5d;color:#f5a097}.failure-path i{color:#ee6c5d}.progress{position:absolute;z-index:50;left:408px;right:0;top:0;height:7px;background:#263f46}.progress-fill{height:100%;transform-origin:left;background:#6db33f}.caption-stage{position:absolute;z-index:60;left:472px;right:76px;bottom:78px;min-height:120px;display:grid;place-items:center}.caption{position:absolute;display:grid;gap:2px;max-width:1320px;padding:14px 30px;border:2px solid #385961;border-radius:7px;background:#0c151b;box-shadow:0 18px 42px rgba(0,0,0,.42);color:#f3f7f6;text-align:center;font-size:29px;line-height:1.36;font-weight:570;opacity:0;visibility:hidden}.caption span{display:block}.caption em{color:#f2c14e;font-style:normal}.version{position:absolute;z-index:70;right:34px;top:28px;color:#aab9bc;font:15px SFMono,monospace;letter-spacing:.5px}
  </style></head><body><div class="video" data-composition-id="${timeline.episode.id}" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">${scenes}<div class="progress"><div class="progress-fill"></div></div><div class="caption-stage">${captions}</div><div class="version">BOOT 4.1.0 / FRAMEWORK 7.0.8 / JAVA 25</div><audio id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="3" src="assets/audio/narration.wav" data-volume="1"></audio><script>
  const data=${payload};
  const tl=gsap.timeline({paused:true});
  tl.set(".progress-fill",{scaleX:0},0);
  data.scenes.forEach((scene,index)=>{
    const id="#scene-"+index;
    const start=scene.start;
    if(index===0){
      tl.set(id,{opacity:1,visibility:"visible"},0);
    }else{
      const transitionStart=Math.max(0,start-.45);
      const old="#scene-"+(index-1);
      tl.set(id,{visibility:"visible"},transitionStart);
      tl.fromTo(id,{opacity:0,x:44},{opacity:1,x:0,duration:.45,ease:"power2.out",immediateRender:false},transitionStart);
      tl.to(old,{opacity:0,x:-32,duration:.45,ease:"power2.in"},transitionStart);
      tl.set(old,{opacity:0,visibility:"hidden"},start);
    }
    if(index===0){
      tl.set(id+" main",{opacity:0},0);
      tl.set(id+" main",{opacity:1},3.2);
    }else{
      const entranceStart=Math.max(0,start-.45);
      tl.fromTo(id+" header",{y:18},{y:0,duration:.55,ease:"expo.out",immediateRender:false},entranceStart);
      tl.fromTo(id+" .visual-box",{scale:.985},{scale:1,duration:.62,ease:"power3.out",immediateRender:false},entranceStart+.04);
      tl.fromTo(id+" .diagram-core",{x:12},{x:0,duration:.68,ease:"sine.out",immediateRender:false},entranceStart+.08);
    }
  });
  tl.set(".opening-title-card small,.opening-title-card strong,.opening-title-card span",{opacity:0},0);
  tl.fromTo(".opening-title-card small",{opacity:0,y:18},{opacity:1,y:0,duration:.42,ease:"power2.out",immediateRender:false},.15);
  tl.fromTo(".opening-title-card strong",{opacity:0,y:26},{opacity:1,y:0,duration:.58,ease:"expo.out",immediateRender:false},.3);
  tl.fromTo(".opening-title-card span",{opacity:0,y:16},{opacity:1,y:0,duration:.46,ease:"sine.out",immediateRender:false},.55);
  tl.to(".opening-title-card",{xPercent:-100,duration:.55,ease:"power2.inOut"},3.2);
  tl.set(".opening-title-card",{visibility:"hidden"},3.75);
  data.captions.forEach((cue,index)=>{
    const id="#caption-"+index;
    const fade=Math.min(.16,Math.max(.08,(cue.end-cue.start)*.12));
    tl.set(id,{visibility:"visible"},cue.start);
    tl.fromTo(id,{opacity:0,y:7},{opacity:1,y:0,duration:fade,ease:"power2.out",immediateRender:false},cue.start);
    tl.to(id,{opacity:0,y:-4,duration:fade,ease:"power2.in"},Math.max(cue.start+fade,cue.end-fade));
    tl.set(id,{opacity:0,visibility:"hidden"},cue.end);
  });
  tl.to(".progress-fill",{scaleX:1,duration:data.duration,ease:"none"},0);
  const last="#scene-"+(data.scenes.length-1);
  tl.to(last,{opacity:0,duration:.7,ease:"power2.in"},Math.max(0,data.duration-.7));
  window.__timelines=window.__timelines||{};
  window.__timelines["${timeline.episode.id}"]=tl;
  </script></div></body></html>`;
}

function prepareEpisode(episode) {
  const dir = path.join(SERIES, episode.id);
  const audio = path.join(dir, "assets", "audio");
  const dataDir = path.join(dir, "assets", "data");
  const vendorDir = path.join(dir, "assets", "vendor");
  fs.mkdirSync(audio, { recursive: true });
  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(vendorDir, { recursive: true });
  fs.copyFileSync(path.join(ROOT, "node_modules", "gsap", "dist", "gsap.min.js"), path.join(vendorDir, "gsap.min.js"));
  const silence = path.join(audio, "silence.wav");
  const tail = path.join(audio, "tail.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "sine=frequency=70:sample_rate=48000,volume=0.12,aformat=channel_layouts=stereo,afade=t=out:st=0.9:d=1.0", "-t", String(TAIL), tail]);
  const captions = [];
  const timedScenes = [];
  const concat = [];
  let cursor = 0;

  episode.scenes.forEach((scene, index) => {
    const id = String(index).padStart(2, "0");
    const textFile = path.join(audio, `scene-${id}.txt`);
    const mp3 = path.join(audio, `scene-${id}.mp3`);
    const srt = path.join(audio, `scene-${id}.srt`);
    const wav = path.join(audio, `scene-${id}.wav`);
    const nextText = `${scene.text}\n`;
    const changed = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== nextText;
    fs.writeFileSync(textFile, nextText);
    if (changed || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
      edgeTts(textFile, mp3, srt);
      sleep(1200);
    }
    if (changed || !fs.existsSync(wav)) run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    const duration = durationOf(wav);
    const sceneCaptions = parseSrt(srt, cursor).map((cue) => ({ ...cue, lines: captionLines(cue.text) }));
    const tooLong = sceneCaptions.find((cue) => cue.lines.length > 2);
    if (tooLong) throw new Error(`${episode.id} scene ${index + 1} caption exceeds two lines: ${tooLong.text}`);
    captions.push(...sceneCaptions);
    timedScenes.push({ ...scene, index, start: Number(cursor.toFixed(3)), end: Number((cursor + duration).toFixed(3)), duration: Number(duration.toFixed(3)) });
    concat.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    cursor += duration;
    if (index < episode.scenes.length - 1) {
      concat.push(`file '${silence.replaceAll("'", "'\\''")}'`);
      cursor += GAP;
    }
  });

  concat.push(`file '${tail.replaceAll("'", "'\\''")}'`);
  cursor += TAIL;

  const concatFile = path.join(audio, "concat.txt");
  const narration = path.join(audio, "narration.wav");
  fs.writeFileSync(concatFile, `${concat.join("\n")}\n`);
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);
  const timeline = {
    episode: {
      id: episode.id,
      number: episode.number,
      title: episode.title,
      subtitle: episode.subtitle,
      coverTitle: episode.coverTitle,
      coverSubtitle: episode.coverSubtitle,
    },
    sourceBaseline: { springBoot: "4.1.0", springFramework: "7.0.8", java: "25" },
    scenes: timedScenes,
    captions,
    duration: Number(durationOf(narration).toFixed(3)),
    voice: { name: VOICE, rate: RATE, pitch: PITCH },
  };
  fs.writeFileSync(path.join(dataDir, "timeline.json"), JSON.stringify(timeline, null, 2));
  fs.writeFileSync(path.join(dir, "script.md"), `${scriptMarkdown(episode)}\n`);
  fs.writeFileSync(path.join(dir, "index.html"), buildHtml(timeline));
  fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" } }, null, 2));
  fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: episode.id, name: `Spring Boot 源码全流程-${episode.id}` }, null, 2));
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: `springboot-source-${episode.id}`, private: true, type: "module", scripts: { check: "npx --yes hyperframes@0.7.54 check", render: "npx --yes hyperframes@0.7.54 render" } }, null, 2));
  console.log(`${episode.id}: ${timeline.duration.toFixed(2)}s, scenes=${timeline.scenes.length}, captions=${timeline.captions.length}`);
}

fs.mkdirSync(SERIES, { recursive: true });
const selected = only ? episodes.filter((episode) => episode.id === only) : episodes;
if (!selected.length) throw new Error(`Unknown episode ${only}`);
selected.forEach(prepareEpisode);
