import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import puppeteer from 'puppeteer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = '/Users/niu/project/blog/docs/.vitepress/dist';
const origin = 'https://niuwancheng.cn/blog/';
const article = 'docs/ai/rsi/01-recursive-self-improvement.html';
const files = ['docs/ai/rsi/index.html', article, 'ai/rsi/two-round-feedback.svg'];
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
const checks = [];
for (const file of files) {
  const response = await fetch(new URL(file, origin), {signal:AbortSignal.timeout(30000)});
  const body = Buffer.from(await response.arrayBuffer());
  const local = fs.readFileSync(path.join(dist, file));
  const check = {url:response.url, status:response.status, contentType:response.headers.get('content-type'), sha256:sha256(body), matchesLocal:sha256(body)===sha256(local)};
  checks.push(check);
  if (!response.ok || !check.matchesLocal || !response.url.startsWith('https://niuwancheng.cn/')) throw Error(JSON.stringify(check));
}

const screenshots = path.join(root, 'qa/blog-published');
fs.mkdirSync(screenshots, {recursive:true});
const browser = await puppeteer.launch({headless:true});
const views = [];
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  for (const [name, width, height] of [['desktop',1440,1000], ['mobile',390,844]]) {
    await page.setViewport({width,height});
    await page.goto(new URL(article,origin).href, {waitUntil:'networkidle0',timeout:45000});
    await page.waitForSelector('.vp-doc h1');
    const result = await page.evaluate(() => ({
      title:document.querySelector('.vp-doc h1')?.textContent,
      images:[...document.querySelectorAll('.vp-doc img')].map(image=>({src:image.src,ok:image.complete&&image.naturalWidth>0})),
      hasVideoLink:!!document.querySelector('.vp-doc a[href="https://www.bilibili.com/video/BV1BXHe6nET2"]'),
      hasSidebarEntry:[...document.querySelectorAll('.VPSidebar a')].some(a=>a.href.includes('/docs/ai/rsi/01-recursive-self-improvement')),
      horizontalOverflow:document.documentElement.scrollWidth>innerWidth+2,
    }));
    if (!result.title?.includes('RSI') || result.images.some(image=>!image.ok) || !result.hasVideoLink || !result.hasSidebarEntry || result.horizontalOverflow) throw Error(JSON.stringify(result));
    await page.screenshot({path:path.join(screenshots,`${name}.png`)});
    await page.$eval('.vp-doc img', image=>image.scrollIntoView({block:'center'}));
    await page.screenshot({path:path.join(screenshots,`${name}-diagram.png`)});
    views.push({name,...result});
  }
  await page.setViewport({width:1440,height:1000});
  await page.goto(new URL('docs/ai/rsi/',origin).href,{waitUntil:'networkidle0'});
  const link = await page.$('.vp-doc a[href*="01-recursive-self-improvement"]');
  if(!link) throw Error('Article link missing from published topic index.');
  await link.click();
  await page.waitForFunction(()=>location.pathname.includes('01-recursive-self-improvement') && document.querySelector('.vp-doc h1')?.textContent.includes('RSI'));
  if(errors.length) throw Error(JSON.stringify(errors));
  const report={verifiedAt:new Date().toISOString(),status:'published',https:checks,browser:{views,indexToArticleNavigation:true,errors}};
  fs.writeFileSync(path.join(root,'publishing/blog-jd/public-verification.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
} finally {
  await browser.close();
}
