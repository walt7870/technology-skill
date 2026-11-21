import fs from "node:fs";
import path from "node:path";
import {createRequire} from "node:module";
import {fileURLToPath,pathToFileURL} from "node:url";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
const require=createRequire(process.env.RAG_MEDIA_RUNTIME||import.meta.url);
const puppeteer=require("puppeteer-core"),sharp=require("sharp");
const root=path.resolve(fileURLToPath(new URL("..",import.meta.url)));
const dir=path.join(root,"publishing/bilibili/covers");
assert.ok(process.env.RAG_CHROME,"Set RAG_CHROME to existing Chrome executable");
const browser=await puppeteer.launch({executablePath:process.env.RAG_CHROME,headless:true});
const report={scope:"Local 1280x720 cover layout and pixels; semantic review separately",covers:[]};
try{
 const page=await browser.newPage();await page.setViewport({width:1280,height:720,deviceScaleFactor:1});
 for(let i=1;i<=12;i++){
  const name="ep"+String(i).padStart(2,"0");
  await page.goto(pathToFileURL(path.join(dir,name+".html")).href);await page.evaluate(()=>document.fonts.ready);
  const issues=await page.evaluate(()=>[...document.querySelectorAll("h1,h2,.node,.brand,.ep,.footer")].flatMap(e=>{
   const r=e.getBoundingClientRect();return r.left<0||r.right>1280||r.top<0||r.bottom>720||e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1?[{text:e.textContent,width:e.clientWidth,scrollWidth:e.scrollWidth,height:e.clientHeight,scrollHeight:e.scrollHeight,rect:{left:r.left,right:r.right,top:r.top,bottom:r.bottom}}]:[];}));
  assert.deepEqual(issues,[],name+" overflow");
  const overlaps=await page.evaluate(()=>{
   const elements=[...document.querySelectorAll("h1,h2,.node,.brand,.ep,.footer")];
   const found=[];for(let a=0;a<elements.length;a++)for(let b=a+1;b<elements.length;b++){
    const x=elements[a].getBoundingClientRect(),y=elements[b].getBoundingClientRect();
    if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>1&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>1)found.push([elements[a].textContent,elements[b].textContent]);
   }return found;
  });
  assert.deepEqual(overlaps,[],name+" text overlap");
  const output=path.join(dir,name+".png");await page.screenshot({path:output});
  const stats=await sharp(output).stats();assert.ok(stats.channels.some(c=>c.stdev>20),name+" blank");
  const hash=file=>createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  report.covers.push({episode:i,width:1280,height:720,layout:"passed",textOverlap:"passed",nonblank:"passed",
   html_sha256:hash(path.join(dir,name+".html")),png_sha256:hash(output)});
 }
 const tiles=await Promise.all(report.covers.map(async(c)=>({input:await sharp(path.join(dir,"ep"+String(c.episode).padStart(2,"0")+".png")).resize(320,180).toBuffer(),left:((c.episode-1)%3)*320,top:Math.floor((c.episode-1)/3)*180})));
 await sharp({create:{width:960,height:720,channels:3,background:"#ffffff"}}).composite(tiles).jpeg({quality:90}).toFile(path.join(dir,"contact-sheet.jpg"));
 fs.writeFileSync(path.join(dir,"cover-layout-check.json"),JSON.stringify(report,null,2)+"\n");
 console.log("Rendered 12 covers; layout and nonblank checks passed; contact sheet needs visual review");
}finally{await browser.close();}
