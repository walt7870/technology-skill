import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/data/timeline.json')));
const beats=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/data/visual-timeline.json')));
const frames=path.join(ROOT,'qa/browser-frames');fs.mkdirSync(frames,{recursive:true});
const browser=await puppeteer.launch({headless:true,protocolTimeout:60000,args:['--no-sandbox']});
const page=await browser.newPage();await page.setViewport({width:1920,height:1080,deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(process.env.QA_URL || 'http://127.0.0.1:4183/',{waitUntil:'networkidle0'});
await page.evaluate(()=>document.fonts.ready);
const issues=[];
async function inspect(t,label,expectedCaption){
  const state=await page.evaluate(({t,expectedCaption})=>{
    window.__rsi.seek(t);
    const visible=el=>{const s=getComputedStyle(el);return s.visibility==='visible'&&Number(s.opacity)>.98;};
    const active=[...document.querySelectorAll('.scene')].filter(visible);
    const captions=[...document.querySelectorAll('.caption')].filter(visible);
    const problems=[];
    for(const el of [...active.flatMap(s=>[...s.querySelectorAll('h1,h3,p,.state-line,.evidence-band,.version,.feedback')]),...captions]){
      const r=el.getBoundingClientRect();
      if(r.left<0||r.right>1920||r.top<0||r.bottom>1080)problems.push(`${el.tagName}: off canvas`);
      const style=getComputedStyle(el);
      const clippedY=style.overflowY!=='visible'&&el.scrollHeight>el.clientHeight+2;
      if(el.scrollWidth>el.clientWidth+2||clippedY)problems.push(`${el.className}: overflow ${el.textContent}`);
    }
    const inTransition=window.__rsi.beats.some((b,i)=>{const a=i>0&&b.sceneIndex!==window.__rsi.beats[i-1].sceneIndex?b.start-.45:b.start;return t>=a&&t<a+.4;});
    if(!inTransition&&active.length!==1)problems.push(`visible scenes ${active.length}`);
    if(captions.length>1)problems.push(`overlapping captions ${captions.length}`);
    if(expectedCaption!==undefined&&captions[0]?.id!==`c${expectedCaption}`)problems.push(`caption mismatch expected c${expectedCaption}`);
    return {active:active.map(s=>s.id),caption:captions[0]?.textContent,problems};
  },{t,expectedCaption});
  issues.push(...state.problems.map(message=>({t,label,message})));
  return state;
}
for(const [i,b] of beats.entries()){
  const t=(b.start+b.end)/2;
  await inspect(t,b.id);
  await page.screenshot({path:path.join(frames,`state-${String(i+1).padStart(2,'0')}.png`)});
}
for(const [i,c] of data.captions.entries())await inspect((c.start+c.end)/2,`caption-${i}`,i);
// Check the settled states around every visual handoff; transition blends are intentional.
for(const [i,b] of beats.entries())if(i>0){await inspect(b.start-.55,`before-${b.id}`);await inspect(b.start+1.2,`after-${b.id}`);}
await page.evaluate(()=>{window.__rsi.seek(7);});await page.screenshot({path:path.join(ROOT,'qa/opening.png')});
await browser.close();
const report={states:beats.length,captions:data.captions.length,boundaries:beats.length-1,errors,issues,ok:!errors.length&&!issues.length};
fs.writeFileSync(path.join(ROOT,'qa/browser-layout.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));if(!report.ok)process.exitCode=1;
