import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {fileURLToPath} from "node:url";
import {esc} from "./build-lesson.mjs";

const root=path.resolve(fileURLToPath(new URL("..",import.meta.url)));
const out=path.join(root,"publishing/bilibili");
const covers=path.join(out,"covers");
fs.mkdirSync(covers,{recursive:true});
const topics=[
 ["看懂 RAG 全局","从顾客问题到回答",["店铺资料","检索证据","模型回答"]],
 ["搭建本地客服","跑通真实模型",["文件","本地模型","请求记录"]],
 ["文档解析与切块","保住完整条件",["原文","检索片段","条件覆盖"]],
 ["理解 Embedding","相似不等于正确",["文字","向量","距离排序"]],
 ["建立检索基线","关键词、向量与融合",["关键词候选","向量候选","排名融合"],["+","→"]],
 ["从候选到上下文","改写、重排与选择",["候选","重排","模型输入"]],
 ["建立 RAG 评测","证据、断言与行为",["黄金证据","答案断言","逐题评测"]],
 ["Embedding 微调","训练是否真的有用",["正负例","LoRA 训练","新题回归"]],
 ["订单、权限与安全","知识问答不是退款",["身份","访问权限","只读订单"]],
 ["图与多步检索","问题决定复杂度",["关系结构","证据路径","局部 / 全局"]],
 ["LLM Wiki 知识维护","原文、审校与更新",["原始资料","知识页面","持续维护"]],
 ["可复现系统交付","跑通不等于可靠",["隔离启动","失败复现","分层验收"]],
];
const manifest={status:"local-draft-not-upload-ready",collectionName:"RAG 从原理到电商客服实战",timezone:"Asia/Shanghai",
 platformVerified:false,collectionId:null,uploadAuthorized:false,publishDates:null,
 tid:null,categorySelection:"投稿前核对知识/计算机技术分类，不依据历史编号直接填写",copyright:1,
 noReprint:null,credentialSource:null,uploadSpacingSeconds:90,
 blockers:["Final MP4 QA acceptance","All episodes complete listening and independent semantic/motion acceptance","Cover review and publication metadata confirmation","Platform category, collection and publication authorization"],episodes:[]};
for(let i=0;i<12;i++){
 const ep="ep"+String(i+1).padStart(2,"0"),dir=i===0?"ep01-v3":ep;
 const source=path.join(root,dir,"video-description.md"),lines=fs.readFileSync(source,"utf8").split(/\r?\n/);
 const title=lines.find(x=>x.startsWith("标题："))?.slice(3).trim();
 const tags=lines.find(x=>x.startsWith("标签："))?.slice(3).split("、");
 assert.ok(title&&tags?.length,ep+" metadata");
 const desc=lines.filter((x,j)=>j!==0&&!x.startsWith("标题：")&&!x.startsWith("标签：")&&!x.startsWith("状态：")).join("\n").trim();
 assert.ok(!/arxiv|huggingface|karpathy|参考资料|参考文献/i.test(desc),ep+" research leakage");
 const [heading,sub,nodes,operators=["→","→"]]=topics[i];
 const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>${esc(heading)}</title><style>
*{box-sizing:border-box}html,body{margin:0;width:1280px;height:720px;font-family:"PingFang SC",sans-serif;letter-spacing:0;background:#f3f6f4;color:#18221e}.cover{width:1280px;height:720px;padding:52px 64px;position:relative;border-top:12px solid #197b59}.brand{font-size:34px;font-weight:700;color:#197b59}.ep{position:absolute;right:64px;top:53px;font:32px ui-monospace,monospace;color:#56635c}h1{font-size:64px;line-height:1.5;margin:52px 0 18px;max-width:1120px;font-weight:800}h2{font-size:38px;line-height:1.4;margin:0;font-weight:500;color:#56635c}.diagram{display:grid;grid-template-columns:1fr 54px 1fr 54px 1fr;align-items:center;margin-top:58px}.node{height:106px;padding:22px 18px;border-top:5px solid #197b59;background:#e2ebe6;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:600}.node:last-child{background:#f6e7c8;border-color:#b37615}.arrow{font-size:36px;text-align:center;color:#65756b}.footer{position:absolute;bottom:49px;left:64px;font-size:24px;color:#65756b}.rule{position:absolute;bottom:103px;left:64px;right:64px;border-top:1px solid #bdcdc3}
.brand{display:inline-block}
</style><main class="cover"><div class="brand">RAG 实战课</div><div class="ep">EP ${String(i+1).padStart(2,"0")} / 12</div><h1>${esc(heading)}</h1><h2>${esc(sub)}</h2><div class="diagram">${nodes.map((x,j)=>(j?'<span class="arrow">'+operators[j-1]+'</span>':"")+'<div class="node">'+esc(x)+'</div>').join("")}</div><div class="rule"></div><div class="footer">合成电商案例 · 原理、实验与工程边界</div></main></html>`;
 fs.writeFileSync(path.join(covers,ep+".html"),html);
 const video=dir+"/output/"+(i===0?"rag-ep01-v3-revised.mp4":"rag-"+ep+"-final.mp4");
 manifest.episodes.push({order:i+1,ep,title,desc,tags,descriptionSource:dir+"/video-description.md",
  videoPath:video,videoExists:fs.existsSync(path.join(root,video)),coverPath:"publishing/bilibili/covers/"+ep+".png",
  coverReview:"pending",productionStatus:fs.existsSync(path.join(root,video))?"rendered / local-only":"built / local-only",qaAccepted:false,bvid:null});
}
fs.writeFileSync(path.join(out,"bilibili-metadata.draft.json"),JSON.stringify(manifest,null,2)+"\n");
console.log("Prepared 12 local cover HTML files and metadata draft; no upload schedule/script and no platform action");
