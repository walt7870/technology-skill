import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, "output", "covers");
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
  .rail{position:absolute;left:0;top:0;bottom:0;width:265px;padding:58px 34px;background:#172126;color:#FFF}.rail i{display:block;width:24px;height:24px;margin-bottom:42px;background:#B84A3A;transform:rotate(45deg)}.rail b{font-size:28px;line-height:1.35}.rail span{position:absolute;left:35px;bottom:54px;color:#E7B64D;font:900 34px Mono,monospace}
  .top{position:absolute;left:315px;right:64px;top:44px;display:flex;justify-content:space-between;color:#1D625E;font:800 20px Mono,monospace}.accent{color:#B84A3A}.yellow{color:#E7B64D}.mono{font-family:Mono,monospace}
  h1{position:absolute;left:320px;top:130px;margin:0;font-size:86px;line-height:1.12;font-weight:900}.sub{position:absolute;left:325px;top:355px;font-size:34px;font-weight:750}.tag{display:inline-block;padding:10px 18px;background:#172126;color:#FFF;font:800 22px Mono,monospace}
`;

const covers = [
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{max-width:610px}.sub{top:348px;max-width:610px}.figure{position:absolute;left:930px;right:70px;top:230px;height:518px;overflow:hidden;border:4px solid #287E79;background:#FFF;box-shadow:18px 20px 0 #172126}.figure img{width:100%;height:100%;object-fit:contain;object-position:center}.proof{position:absolute;left:325px;bottom:92px;display:grid;grid-template-columns:repeat(3,220px);gap:16px}.proof div{padding:22px;border-top:6px solid #287E79;background:#172126;color:#FFF}.proof b{display:block;font:900 35px Mono,monospace;color:#E7B64D}.proof span{font-size:20px}
  </style></head><body><aside class="rail"><i></i><b>AI 编程<br>工程实战</b><span>01 / CODEX</span></aside><div class="top"><span>BROWNFIELD · SPRING BOOT</span><span>VERIFIABLE DELIVERY</span></div><h1>让 Codex<br><span class="accent">可验证交付</span></h1><div class="sub">从一句需求，到真实红灯和 16 个测试</div><div class="figure"><img src="../../assets/figures/scene-09.png"></div><div class="proof"><div><b>5</b><span>真实 Git 节点</span></div><div><b>16</b><span>最终测试通过</span></div><div><b>23m</b><span>完整实战教程</span></div></div></body></html>`,
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{max-width:1450px;font-size:82px}.split{position:absolute;left:325px;right:70px;top:470px;bottom:94px;display:grid;grid-template-columns:1fr 80px 1fr;align-items:center}.prompt{height:360px;padding:42px;border:5px solid #B84A3A;background:#FFF0EA;box-shadow:14px 16px 0 #B84A3A}.prompt span,.evidence span{font:800 19px Mono,monospace}.prompt b{display:block;margin:46px 0;font-size:38px}.prompt em{font-size:23px;color:#7C4A42}.neq{text-align:center;color:#B84A3A;font:900 72px Mono,monospace}.evidence{height:360px;padding:36px;background:#172126;color:#FFF;border:4px solid #287E79}.evidence b{display:block;margin:24px 0 32px;color:#E7B64D;font:900 60px Mono,monospace}.evidence div{padding:12px 0;border-bottom:1px solid #42605E;font-size:22px}.stamp{position:absolute;right:110px;top:350px;padding:14px 26px;border:5px double #B84A3A;background:#F2F0EA;color:#B84A3A;font-size:28px;font-weight:900;transform:rotate(-2deg)}
  </style></head><body><aside class="rail"><i></i><b>AI 编程<br>工程实战</b><span>02 / EVIDENCE</span></aside><div class="top"><span>生成速度不是交付质量</span><span>LOCAL ONLY · REAL TESTS</span></div><h1>AI 编程<span class="accent">不等于</span>生成代码</h1><div class="stamp">证据决定完成</div><div class="split"><div class="prompt"><span>BAD PROMPT</span><b>帮我增加取消订单接口</b><em>范围？状态？错误？验证？</em></div><div class="neq">≠</div><div class="evidence"><span>ENGINEERING DELIVERY</span><b>16 / 0 / 0</b><div>失败测试先真实失败</div><div>Review 修正领域不变量</div><div>真实 HTTP 路径已观察</div></div></div></body></html>`,
  `<!doctype html><html><head><meta charset="utf-8"><style>${shared}
    h1{max-width:1300px}.timeline{position:absolute;left:335px;right:80px;top:480px;height:330px}.line{position:absolute;left:65px;right:65px;top:102px;height:8px;background:#172126}.nodes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);gap:24px}.node{text-align:center}.node i{display:block;width:48px;height:48px;margin:82px auto 28px;border:7px solid #172126;border-radius:50%;background:#287E79}.node:nth-child(2) i{background:#B84A3A}.node:nth-child(3) i{background:#4D72A8}.node:nth-child(4) i{background:#E7B64D}.node:nth-child(5) i{background:#287E79}.node b{display:block;font:800 21px Mono,monospace}.node span{display:block;margin-top:12px;font-size:19px}.footer{position:absolute;left:340px;right:80px;bottom:82px;padding:25px 34px;background:#172126;color:#FFF;font-size:27px}.footer b{color:#E7B64D}
  </style></head><body><aside class="rail"><i></i><b>AI 编程<br>工程实战</b><span>03 / GIT TRACE</span></aside><div class="top"><span>CODEX · AGENTIC ENGINEERING</span><span>FROM PROMPT TO PROOF</span></div><h1>从需求到交付<br><span class="accent">保留每个证据节点</span></h1><div class="sub"><span class="tag">BASELINE → RED → GREEN → REVIEW → FINAL</span></div><div class="timeline"><div class="line"></div><div class="nodes"><div class="node"><i></i><b>e081137</b><span>8 tests</span></div><div class="node"><i></i><b>4328c1f</b><span>真实红灯</span></div><div class="node"><i></i><b>9e4a379</b><span>13 tests</span></div><div class="node"><i></i><b>0d3a019</b><span>16 tests</span></div><div class="node"><i></i><b>48582bb</b><span>本地交付</span></div></div></div><div class="footer"><b>Agent 停止生成</b>，不等于工程任务完成。</div></body></html>`
];

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ headless: true, executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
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
