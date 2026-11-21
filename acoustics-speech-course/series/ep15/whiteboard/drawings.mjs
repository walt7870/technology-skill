const p = d => `<path class="ink" d="${d}"/>`;
const label=(x,y,t,size=38)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${t}</text>`;
const circle=(x,y,r)=>p(`M${x-r} ${y} C${x-r-3} ${y-r*1.3} ${x+r+4} ${y-r*1.3} ${x+r} ${y} C${x+r+3} ${y+r*1.3} ${x-r-4} ${y+r*1.3} ${x-r} ${y}`);
const box=(x,y,w,h)=>p(`M${x} ${y+3} Q${x+w*.5} ${y-3} ${x+w} ${y} L${x+w-2} ${y+h} Q${x+w*.5} ${y+h+4} ${x+2} ${y+h-1} Z`);
const arrow=(x,y,x2,y2)=>p(`M${x} ${y} Q${(x+x2)/2} ${y-8} ${x2} ${y2} M${x2-17} ${y2-12} L${x2} ${y2} L${x2-19} ${y2+10}`);
const cross=(x,y)=>`<g class="mark">${p(`M${x-25} ${y-25} L${x+25} ${y+25} M${x+25} ${y-25} L${x-25} ${y+25}`)}</g>`;
const check=(x,y)=>`<g class="mark">${p(`M${x-25} ${y} L${x-5} ${y+23} L${x+35} ${y-35}`)}</g>`;
function person(x,y,mood='happy',pose='point',scale=1) {
  const mouth=mood==='sad'?p('M-17 15 Q0 -1 17 15'):mood==='think'?p('M-14 11 L12 9'):p('M-18 7 Q0 30 18 7');
  const arms=pose==='stop'?'M-3 84 L-74 57 L-75 18 M4 88 L73 89 L73 43':pose==='listen'?'M-2 81 L-54 60 L-35 3 M3 85 L53 115':pose==='balance'?'M0 83 L-83 52 M0 83 L83 49':'M0 82 L-64 111 M2 81 L67 55 L102 57';
  return `<g class="person" transform="translate(${x} ${y}) scale(${scale})">${circle(0,0,40)}${p('M-13 -5 L-12 -1 M13 -5 L14 -1')}${mouth}${p('M0 42 Q-7 97 0 143 M0 143 L-55 214 M0 143 L49 214')}${p(arms)}</g>`;
}
function bubble(x,y,text,w=330) {
  return `<g>${p(`M${x-w/2} ${y-30} Q${x-w/2-20} ${y-95} ${x} ${y-90} Q${x+w/2+20} ${y-93} ${x+w/2} ${y-30} Q${x+w/2-6} ${y+8} ${x-35} ${y+7} L${x-75} ${y+45} L${x-70} ${y+3} Q${x-w/2-10} ${y+1} ${x-w/2} ${y-30}`)}${label(x,y-31,text,35)}</g>`;
}
function door(x,y,open=false) {
  const leaf=open?`M${x+10} ${y+13} L${x+100} ${y+60} L${x+102} ${y+249} L${x+10} ${y+210} Z`:`M${x+10} ${y+14} L${x+170} ${y+15} L${x+172} ${y+211} L${x+11} ${y+212} Z`;
  return `<g>${p(`M${x-5} ${y+224} L${x-4} ${y} Q${x+92} ${y-4} ${x+188} ${y+2} L${x+188} ${y+223} M${x-33} ${y+226} L${x+218} ${y+226}`)}${p(leaf)}${circle(x+(open?77:145),y+121,5)}</g>`;
}
function mic(x,y) { return `<g>${box(x-27,y-46,54,95)}${p(`M${x-45} ${y+12} Q${x-48} ${y+77} ${x} ${y+77} Q${x+48} ${y+77} ${x+44} ${y+12} M${x} ${y+77} L${x} ${y+124} M${x-42} ${y+124} L${x+42} ${y+124}`)}</g>`; }
function fan(x,y) {
  return `<g>${circle(x,y,90)}${circle(x,y,15)}<g class="fan-blades">${p(`M${x} ${y-15} C${x-50} ${y-106} ${x+78} ${y-84} ${x+50} ${y-19} Z M${x+15} ${y+2} C${x+122} ${y+5} ${x+40} ${y+100} ${x-2} ${y+50} Z M${x-12} ${y+12} C${x-73} ${y+105} ${x-118} ${y-15} ${x-50} ${y-34} Z`)}</g>${p(`M${x} ${y+92} L${x-7} ${y+159} M${x-67} ${y+160} Q${x} ${y+152} ${x+70} ${y+163}`)}</g>`;
}
function wave(x,y,w=400,h=55,noise=false) {
  const points=Array.from({length:73},(_,i)=>{
    const envelope=noise?1:(.28+.72*Math.sin(i/72*Math.PI)**2);
    const v=noise?Math.sin(i*2.57)*.7+Math.sin(i*1.27)*.25:Math.sin(i*1.5)*Math.cos(i*.13);
    return `${i?'L':'M'}${(x+i*w/72).toFixed(1)} ${(y+v*h*envelope).toFixed(1)}`;
  }).join(' ');
  return p(points);
}
function strip(x,y,n=10,values=false) {
  return Array.from({length:n},(_,i)=>`<g class="frame-cell">${box(x+i*79,y,69,95)}${wave(x+i*79+8,y+47,51,18,i<2||i>7)}${values?label(x+i*79+34,y+143,['0.1','0.2','0.8','0.9','0.8','0.7','0.9','0.8','0.2','0.1'][i],30):''}</g>`).join('');
}
const svg=body=>`<svg viewBox="0 0 1520 560" xmlns="http://www.w3.org/2000/svg" aria-label="原创 VAD 手绘机制示意">${body}</svg>`;

export function drawing(id,j) {
  let body='';
  if(id==='gate') {
    body=person(240,225,j<2?'sad':'happy')+mic(430,320)+door(750,225,j>=2)+person(660,275,'think','stop',.62);
    if(j===0)body+=bubble(295,145,'帮我订票')+label(1120,300,'“我订票”？',48)+cross(1190,390);
    if(j===1)body+=bubble(295,145,'我还没说完…')+person(1135,245,'happy','point')+bubble(1170,150,'好的！',210);
    if(j>=2)body+=label(845,150,'VAD',70)+label(650,495,'有没有语音？',42)+arrow(970,335,1080,335)+box(1110,250,230,160)+label(1225,316,'ASR',62)+label(1225,370,'语音识别',34);
    if(j===3)body+=label(845,92,'语音活动检测',34);
    if(j===4)body+=label(1225,495,'说了什么？',42)+check(880,400);
  }
  if(id==='loud') {
    if(j<3) {
      body=fan(330,245)+person(1100,230,'think','listen')+mic(1260,323)+label(330,120,'很响的风扇',44)+label(1100,120,'轻轻说话',44);
      body+=wave(225,465,230,40,true)+wave(998,465,210,12);
      body+=j===0?door(600,220,true)+label(688,145,'只看响度？',42):door(600,220,false)+label(688,145,'只看响度？',42);
      if(j===0)body+=cross(330,398);
      if(j===1)body+=cross(1110,420);
      if(j===2)body+=label(330,530,'大声 ≠ 人声',40)+label(1100,530,'小声 ≠ 无语音',40);
    } else {
      body=person(220,260,'happy','listen')+wave(380,325,230,50)+arrow(660,320,742,320)+circle(850,305,85)+p('M911 373 L968 434')+label(850,290,'能量',36)+label(850,340,'频谱',36)+label(500,460,'声学线索',42);
      if(j>=4){body+=arrow(974,295,1060,295);const nodes=[[1120,210],[1120,340],[1210,170],[1210,280],[1210,390],[1300,220],[1300,340]];body+=nodes.map(([x,y])=>circle(x,y,15)).join('');for(let a=0;a<2;a++)for(let b=2;b<5;b++)body+=p(`M${nodes[a][0]+15} ${nodes[a][1]} L${nodes[b][0]-15} ${nodes[b][1]}`);for(let a=2;a<5;a++)for(let b=5;b<7;b++)body+=p(`M${nodes[a][0]+15} ${nodes[a][1]} L${nodes[b][0]-15} ${nodes[b][1]}`);body+=label(1210,460,'学习型模型',42);}
      if(j===5)body+=label(760,530,'判断可能出错',42);
    }
  }
  if(id==='frames') {
    body=person(230,225)+mic(390,310)+arrow(410,200,490,200)+strip(520,230,10,j>=3)+label(915,145,'连续声音 → 小片段',48);
    if(j>=2)body+=p('M521 354 L521 385 L589 385 L589 354')+label(555,440,'20 ms',34)+label(1175,440,'帧长示例',32);
    if(j>=3)body+=label(915,505,j===3?'是 / 否，或语音分数':j===4?'分数：模型觉得有多像语音':'一帧 ≠ 一句话',42);
  }
  if(id==='start') {
    if(j<4) {
      body=person(225,255,j===0?'sad':'think','stop')+p('M470 430 L470 140 M470 430 L1360 430')+p('M500 390 L550 385 L590 393 L635 355 L675 244 L705 236 L720 218 L755 216 L790 212 L825 220 L865 225 L900 215 L935 290 L980 275 L1020 255 L1060 350 L1110 380 L1160 393 L1210 384 L1280 390')+label(470,104,'语音分数（示意）',36);
      body+=p('M500 230 L1330 230')+label(1420,242,j===0?'单一门槛':'开门门槛',32);
      if(j>=1)body+=p('M500 358 L1330 358')+label(1420,370,'保持门槛',32);
      body+=label(850,510,j===0?'一抖就开关？':j===1?'开门严格 · 保持宽一些':j===2?'连续满足条件，再确认':'确认时，开头已经过去',42);
      if(j===0)body+=cross(210,485);
      if(j===2)body+=p('M720 145 L720 455 M805 145 L805 455 M890 145 L890 455')+check(900,100);
    } else {
      body=person(230,230)+mic(410,280)+p('M500 355 L1330 355')+strip(500,215,10)+label(890,130,'前置缓冲',58)+label(925,425,'保留最近一小段声音',42);
      body+=p('M560 500 C690 545 790 540 850 483 M830 490 L850 483 L846 504')+label(630,480,'把开头补回来',36)+check(1300,445);
      if(j===5)body+=circle(355,470,28)+circle(438,470,28)+p('M326 445 L322 413 L470 413 L470 501 L322 501 L322 488')+label(1130,515,'循环录音的小回放带',36);
    }
  }
  if(id==='end') {
    body=person(220,245,'think','listen')+label(885,100,'一句话里，也会有停顿',50)+p('M460 390 L1360 390')+wave(500,300,230,60)+wave(1030,300,240,60)+label(605,455,'帮我订一张',39)+label(1170,455,'去上海的票',39)+label(865,455,'想一想…',36);
    body+=p('M782 220 L782 375 M977 220 L977 375')+circle(875,260,49)+p('M875 230 L875 260 L900 270 M861 199 L889 199');
    if(j===1)body+=cross(875,360);
    if(j>=2)body+=p('M506 500 Q900 522 1290 500')+label(900,550,j===2?'接着说，就继续保留':'持续无语音，再考虑结束',36);
    if(j>=4)body+=label(875,160,'600 ms（示例）',35);
    if(j===5){body=person(755,265,'think','balance')+circle(755,215,98)+label(365,230,'等得短',50)+label(365,300,'快 · 容易打断',40)+label(1160,230,'等得长',50)+label(1160,300,'完整 · 延迟增加',40)+p('M430 425 Q780 452 1110 425')+label(760,530,'端点等待：速度与完整性的取舍',40);}
  }
  if(id==='balance') {
    if(j<2){body=person(755,230,'think','balance')+door(260,190,j===0)+door(1080,190,false)+label(355,115,'太宽松',50)+label(1170,115,'太严格',50)+label(355,480,'误检：噪声进来',40)+label(1170,480,'漏检：语音被挡',40);body+=j===0?wave(320,285,110,35,true)+cross(520,335):cross(1000,335)+label(980,215,'轻声…',34);}
    if(j===2)body=person(250,240,'think','listen')+mic(420,300)+box(650,130,600,340)+label(950,210,'拿实际录音检查',48)+label(950,295,'漏字 / 误触发',42)+label(950,380,'结束延迟',42)+check(1300,390);
    if(j===3)body=box(270,155,340,230)+person(440,218,'happy','point',.5)+p('M315 440 L560 440 M430 385 L430 440')+label(440,500,'电视里的人声',42)+arrow(655,300,760,300)+door(805,175,true)+label(902,125,'VAD',60)+person(1230,240,'think','stop')+bubble(1230,140,'是我吗？',230);
    if(j>=4)body=person(220,230)+mic(405,285)+door(650,170,true)+person(590,245,'happy','point',.6)+label(743,110,'VAD',70)+arrow(897,290,990,290)+box(1010,200,325,160)+wave(1040,280,265,45)+label(742,470,'发现语音',44)+label(1180,470,'保住完整片段',44)+check(1200,140)+label(875,540,j===4?'语音检测 + 起止策略':'别把一句话夹断',42);
  }
  return svg(body);
}
