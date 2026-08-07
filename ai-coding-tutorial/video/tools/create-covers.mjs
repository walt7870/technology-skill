import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const episodeDir = path.resolve(process.argv[2] || "");
const configFile = path.join(episodeDir, "project-config.json");
if (!fs.existsSync(configFile)) throw new Error("usage: node video/tools/create-covers.mjs video/epXX");

const config = JSON.parse(fs.readFileSync(configFile, "utf8"));
const timeline = JSON.parse(fs.readFileSync(path.join(episodeDir, "assets/data/timeline.json"), "utf8"));
const ep = path.basename(episodeDir).toUpperCase();
const outDir = path.join(episodeDir, "output", "covers");
fs.mkdirSync(outDir, { recursive: true });

const [mainTitle, titleTail = "可验证交付"] = config.title.split("：");
const minutes = Math.round(timeline.duration / 60);
const figureSceneIndex = config.scenes.findIndex((scene, index) => index > 0 && scene.type === "figure");
const figureFile = `../../assets/figures/scene-${String(figureSceneIndex + 1).padStart(2, "0")}.png`;
const hero = config.scenes[0];
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const base = `<style>
@font-face{font-family:PF;src:url("../../assets/fonts/HiraginoSansGB.ttc") format("truetype")}@font-face{font-family:Mono;src:url("../../assets/fonts/SFNSMono.ttf") format("truetype")}
*{box-sizing:border-box;letter-spacing:0}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#F2F0EA;color:#172126;font-family:PF,sans-serif}body:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(40,126,121,.13) 2px,rgba(242,240,234,0) 2px),linear-gradient(90deg,rgba(40,126,121,.13) 2px,rgba(242,240,234,0) 2px);background-size:62px 62px}.rail{position:absolute;inset:0 auto 0 0;width:270px;padding:58px 34px;background:#172126;color:#F2F0EA}.rail i{display:block;width:24px;height:24px;margin-bottom:42px;background:#B84A3A;transform:rotate(45deg)}.rail b{font-size:29px;line-height:1.4}.rail em{position:absolute;left:35px;bottom:54px;color:#E7B64D;font:900 27px Mono;font-style:normal}.top{position:absolute;left:330px;right:70px;top:46px;display:flex;justify-content:space-between;color:#1D625E;font:800 18px Mono}.top:after{content:"2026-07-21"}h1{position:absolute;left:330px;right:75px;top:124px;margin:0;font-size:74px;line-height:1.12;font-weight:900}h1 span{color:#B84A3A}.sub{position:absolute;left:336px;top:348px;font-size:31px;font-weight:800}.footer{position:absolute;left:340px;right:80px;bottom:70px;padding:24px 32px;background:#172126;color:#FFF;font-size:27px;border-left:8px solid #E7B64D}
</style>`;
const shell = (content, mark) => `<!doctype html><html><head><meta charset="utf-8">${base}</head><body><aside class="rail"><i></i><b>${escape(config.brand).replace(" / ", "<br>")}</b><em>${ep} / ${mark}</em></aside><div class="top"><span>${escape(config.subbrand)}</span></div>${content}</body></html>`;

const variants = [
  shell(`<h1>${escape(mainTitle)}<br><span>${escape(titleTail)}</span></h1><div class="sub">${escape(config.chapters.join(" · "))}</div><div style="position:absolute;left:1035px;right:70px;top:410px;height:470px;overflow:hidden;border:4px solid #287E79;background:#fff;box-shadow:18px 20px 0 #172126"><img src="${figureFile}" style="width:100%;height:100%;object-fit:contain"></div><div style="position:absolute;left:335px;top:500px;display:flex;gap:18px;flex-wrap:wrap;width:620px"><div class="proof"><b>${timeline.scenes.length}</b><span>完整场景</span></div><div class="proof"><b>${minutes}m</b><span>深度科普</span></div><div class="proof"><b>4</b><span>章节闭环</span></div></div><style>.proof{width:185px;padding:24px;background:#172126;color:#fff;border-top:7px solid #287E79}.proof b{display:block;color:#E7B64D;font:900 38px Mono}.proof span{font-size:20px}</style>`, "SYSTEM"),
  shell(`<h1>${escape(mainTitle)}<br><span>${escape(titleTail)}</span></h1><div style="position:absolute;left:335px;right:70px;top:455px;bottom:90px;display:grid;grid-template-columns:1fr 110px 1fr;align-items:center"><div class="panel bad"><small>${escape(hero.promptLabel)}</small><b>${escape(hero.prompt)}</b><p>${escape(hero.promptNote)}</p></div><div class="neq">→</div><div class="panel good"><small>${escape(hero.responseLabel)}</small><b>${escape(hero.response)}</b><p>${escape(hero.responseNote)}</p></div></div><style>.panel{height:360px;padding:38px;border:5px solid #B84A3A;background:#FFF0EA;box-shadow:14px 16px 0 #B84A3A}.panel.good{border-color:#287E79;background:#172126;color:#fff;box-shadow:14px 16px 0 #287E79}.panel small{font:800 18px Mono}.panel b{display:block;margin:34px 0 26px;font-size:36px;line-height:1.25}.panel p{font-size:23px}.neq{text-align:center;color:#B84A3A;font:900 64px Mono}</style>`, "COMPARE"),
  shell(`<h1>${escape(mainTitle)}<br><span>${escape(titleTail)}</span></h1><div class="flow"><div class="line"></div><div class="nodes">${config.chapters.map((chapter, index) => `<div><i></i><b>0${index + 1}</b><span>${escape(chapter)}</span></div>`).join("")}</div></div><div class="footer">${escape(config.scenes.at(-1).points.join("；"))}</div><style>.flow{position:absolute;left:340px;right:80px;top:500px;height:270px}.line{position:absolute;left:100px;right:100px;top:72px;height:8px;background:#172126}.nodes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);gap:30px}.nodes div{text-align:center}.nodes i{display:block;width:52px;height:52px;margin:50px auto 26px;border:7px solid #172126;border-radius:50%;background:#287E79}.nodes div:nth-child(2) i{background:#E7B64D}.nodes div:nth-child(3) i{background:#4D72A8}.nodes div:nth-child(4) i{background:#B84A3A}.nodes b{font:900 22px Mono}.nodes span{display:block;margin-top:10px;font-size:25px;font-weight:800}</style>`, "FLOW")
];

for (let index = 0; index < variants.length; index += 1) {
  const id = String(index + 1).padStart(2, "0");
  const html = path.join(outDir, `cover-${id}.html`);
  const png = path.join(outDir, `cover-${id}.png`);
  fs.writeFileSync(html, variants[index]);
  const result = spawnSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
    "--headless=new", "--hide-scrollbars", "--disable-background-networking",
    "--force-device-scale-factor=1", "--window-size=1920,1080",
    `--screenshot=${png}`, pathToFileURL(html).href
  ], { stdio: "pipe", encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || `Chrome screenshot failed for ${html}`);
}

console.log(`Created 3 cover candidates for ${ep}`);
