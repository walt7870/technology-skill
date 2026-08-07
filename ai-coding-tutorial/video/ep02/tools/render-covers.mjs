import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, "output", "covers");
const episode = path.basename(ROOT);
const content = episode === "ep03"
  ? {
      rail: "AI 编程<br>上下文工程",
      badge: "EP03 / CONTEXT",
      meta: "CONTEXT · RULES · SKILLS · HOOKS",
      title: "让 Agent<br><span>读到正确信息</span>",
      subtitle: "Context Engineering 实战",
      figure: "scene-02.png",
      left: ["MORE CONTEXT", "全仓源码 + 全量日志", "信息越多，噪声也可能越大"],
      right: ["RIGHT CONTEXT", "最小充分工作集", "让证据在正确时机进入"],
      steps: ["任务", "仓库", "检索", "反馈", "沉淀"],
      footer: "上下文不是仓库备份，而是当前决策的工作集。",
    }
  : {
      rail: "AI 编程<br>Agent 机制",
      badge: "EP02 / INTERNALS",
      meta: "MODEL · HARNESS · TOOLS · FEEDBACK",
      title: "Coding Agent<br><span>到底怎样工作</span>",
      subtitle: "模型、工具与验证闭环",
      figure: "scene-02.png",
      left: ["CHAT MODEL", "给出代码建议", "输出仍然停留在文本层"],
      right: ["AGENT SYSTEM", "搜索、编辑、运行、验证", "动作会改变真实环境"],
      steps: ["模型", "Harness", "工具", "反馈", "证据"],
      footer: "模型选择下一步，证据决定能否停止。",
    };

fs.mkdirSync(OUTPUT, { recursive: true });

async function loadPlaywright() {
  const npxRoot = path.join(os.homedir(), ".npm", "_npx");
  for (const entry of fs.readdirSync(npxRoot)) {
    const candidate = path.join(npxRoot, entry, "node_modules", "playwright", "index.mjs");
    if (fs.existsSync(candidate)) return import(pathToFileURL(candidate).href);
  }
  throw new Error("Playwright not found; run a HyperFrames command first.");
}

const shared = `
  @font-face{font-family:PF;src:url("../../assets/fonts/HiraginoSansGB.ttc") format("truetype")}
  @font-face{font-family:Mono;src:url("../../assets/fonts/SFNSMono.ttf") format("truetype")}
  *{box-sizing:border-box;letter-spacing:0}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#F2F0EA;color:#172126;font-family:PF,sans-serif}
  body:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(40,126,121,.12) 2px,rgba(242,240,234,0) 2px),linear-gradient(90deg,rgba(40,126,121,.12) 2px,rgba(242,240,234,0) 2px);background-size:62px 62px}
  .rail{position:absolute;inset:0 auto 0 0;width:270px;padding:58px 34px;background:#172126;color:#F2F0EA}.rail i{display:block;width:24px;height:24px;margin-bottom:42px;background:#B84A3A;transform:rotate(45deg)}.rail b{font-size:29px;line-height:1.4}.rail em{position:absolute;left:35px;bottom:54px;color:#E7B64D;font:900 29px Mono,monospace;font-style:normal}
  .top{position:absolute;left:330px;right:70px;top:46px;display:flex;justify-content:space-between;color:#1D625E;font:800 19px Mono,monospace}.top:after{content:"2026-07-20"}
  h1{position:absolute;left:330px;top:134px;margin:0;font-size:84px;line-height:1.12;font-weight:900}h1 span{color:#B84A3A}.sub{position:absolute;left:336px;top:352px;font-size:34px;font-weight:800}
`;

const steps = content.steps.map((item, index) => `<div><i></i><b>${String(index + 1).padStart(2, "0")}</b><span>${item}</span></div>`).join("");
const covers = [
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{max-width:720px}.figure{position:absolute;left:1040px;right:70px;top:210px;height:560px;overflow:hidden;border:4px solid #287E79;background:#FFF;box-shadow:18px 20px 0 #172126}.figure img{width:100%;height:100%;object-fit:contain}.proof{position:absolute;left:335px;bottom:90px;display:flex;gap:18px}.proof div{width:210px;padding:24px;background:#172126;color:#FFF;border-top:7px solid #287E79}.proof b{display:block;color:#E7B64D;font:900 38px Mono}.proof span{font-size:20px}
  </style></head><body><aside class="rail"><i></i><b>${content.rail}</b><em>${content.badge}</em></aside><div class="top"><span>${content.meta}</span></div><h1>${content.title}</h1><div class="sub">${content.subtitle}</div><div class="figure"><img src="../../assets/figures/${content.figure}"></div><div class="proof"><div><b>${episode === "ep03" ? "21" : "18"}</b><span>完整场景</span></div><div><b>${episode === "ep03" ? "18" : "12"}</b><span>核心结构图</span></div><div><b>${episode === "ep03" ? "18m" : "17m"}</b><span>深度科普</span></div></div></body></html>`,
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{font-size:78px}.split{position:absolute;left:335px;right:70px;top:470px;bottom:90px;display:grid;grid-template-columns:1fr 110px 1fr;align-items:center}.panel{height:350px;padding:38px;border:5px solid #B84A3A;background:#FFF0EA;box-shadow:14px 16px 0 #B84A3A}.panel.right{border-color:#287E79;background:#172126;color:#FFF;box-shadow:14px 16px 0 #287E79}.panel small{font:800 18px Mono}.panel b{display:block;margin:40px 0 30px;font-size:39px}.panel p{font-size:25px}.neq{text-align:center;color:#B84A3A;font:900 72px Mono}
  </style></head><body><aside class="rail"><i></i><b>${content.rail}</b><em>COMPARE / 02</em></aside><div class="top"><span>${content.meta}</span></div><h1>${content.title}</h1><div class="split"><div class="panel"><small>${content.left[0]}</small><b>${content.left[1]}</b><p>${content.left[2]}</p></div><div class="neq">≠</div><div class="panel right"><small>${content.right[0]}</small><b>${content.right[1]}</b><p>${content.right[2]}</p></div></div></body></html>`,
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{font-size:78px}.flow{position:absolute;left:340px;right:80px;top:500px;height:270px}.line{position:absolute;left:80px;right:80px;top:72px;height:8px;background:#172126}.nodes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);gap:28px}.nodes div{text-align:center}.nodes i{display:block;width:48px;height:48px;margin:52px auto 26px;border:7px solid #172126;border-radius:50%;background:#287E79}.nodes div:nth-child(3) i{background:#E7B64D}.nodes div:nth-child(4) i{background:#4D72A8}.nodes div:nth-child(5) i{background:#B84A3A}.nodes b{font:900 22px Mono}.nodes span{display:block;margin-top:10px;font-size:24px;font-weight:800}.footer{position:absolute;left:340px;right:80px;bottom:84px;padding:26px 34px;background:#172126;color:#FFF;font-size:29px;border-left:8px solid #E7B64D}
  </style></head><body><aside class="rail"><i></i><b>${content.rail}</b><em>FLOW / 03</em></aside><div class="top"><span>${content.meta}</span></div><h1>${content.title}</h1><div class="sub">${content.subtitle}</div><div class="flow"><div class="line"></div><div class="nodes">${steps}</div></div><div class="footer">${content.footer}</div></body></html>`,
];

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({
  headless: true,
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

for (let index = 0; index < covers.length; index += 1) {
  const id = String(index + 1).padStart(2, "0");
  const htmlFile = path.join(OUTPUT, `cover-${id}.html`);
  fs.writeFileSync(htmlFile, covers[index]);
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUTPUT, `cover-${id}.png`) });
}

await browser.close();
console.log(`Rendered ${covers.length} cover candidates to ${OUTPUT}`);
