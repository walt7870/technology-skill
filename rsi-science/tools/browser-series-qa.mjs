import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer';
import episodes from './remaining-episodes.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.wav':'audio/wav','.png':'image/png'};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file=path.resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.stat(file,(err,stat)=>{if(err||!stat.isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}`;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
try{
 for(const e of episodes.filter(e=>process.argv.length<3||process.argv.slice(2).includes(e.ep))){
  const dir=path.join(root,'series',e.ep);
  await new Promise((resolve,reject)=>{
   const child=spawn('node',['tools/browser-qa.mjs'],{cwd:dir,env:{...process.env,QA_URL:`${base}/series/${e.ep}/`},stdio:'inherit'});
   child.on('error',reject);child.on('exit',code=>code===0?resolve():reject(Error(`${e.ep} layout QA failed`)));
  });
  const browser=await puppeteer.launch({headless:true,args:['--no-sandbox']});
  try{
   const page=await browser.newPage();await page.setViewport({width:1146,height:717,deviceScaleFactor:1});
   const short={ep03:'递归反馈\n进入软件循环',ep04:'三条自改路线\n证据到哪里？',ep05:'分数涨了\n能力就涨了吗？',ep06:'RSI、AGI\n与智能爆炸',ep07:'RSI 会影响谁？\n收益、成本与责任',ep08:'AI 自我升级？\n用四问检查证据'}[e.ep];
   await page.setContent(`<html lang="zh-CN"><style>*{box-sizing:border-box;letter-spacing:0}body{margin:0;background:#F4F6F5;color:#18241F;font-family:'PingFang SC',sans-serif;padding:56px 64px;width:1146px;height:717px}.brand{font-size:35px;color:#206C53;border-bottom:3px solid #CBD5CF;padding-bottom:24px}.ep{margin-top:38px;font-size:34px;color:#345F9A}h1{font-size:76px;line-height:1.35;margin:20px 0 34px}.foot{font-size:29px;color:#52635A;border-top:3px solid #206C53;padding-top:24px}</style><body><div class="brand">RSI 递归自我改进</div><div class="ep">${e.ep.toUpperCase()} / 08</div><h1>${esc(short).replaceAll('\n','<br>')}</h1><div class="foot">原理 · 实践 · 证据 · 影响</div></body></html>`);
   await page.evaluate(()=>document.fonts.ready);
   const overflow=await page.evaluate(()=>[...document.querySelectorAll('h1,.brand,.foot')].some(el=>el.scrollWidth>el.clientWidth||el.getBoundingClientRect().bottom>717));
   if(overflow)throw Error(`${e.ep} cover overflow`);
   await page.screenshot({path:path.join(dir,`publishing/bilibili/${e.ep}-cover.jpg`),type:'jpeg',quality:94});
  }finally{await browser.close();}
 }
}finally{await new Promise(resolve=>server.close(resolve));}
