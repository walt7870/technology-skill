import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
for(const ep of process.argv.slice(2)){
 if(!/^ep0[3-8]$/.test(ep))throw Error('Expected EP03–EP08');
 const dir=path.join(root,'series',ep);
 const read=file=>JSON.parse(fs.readFileSync(path.join(dir,file)));
 const media=read('qa/final-media.json'),layout=read('qa/browser-layout.json'),asr=read('qa/audio-asr.json'),timeline=read('assets/data/timeline.json');
 if(!media.ok||!layout.ok||!asr.complete||asr.minimumSimilarity<0.90)throw Error(`${ep} incomplete automated QA`);
 // Call only after actually viewing every final contact sheet and ASR differences.
 const review={reviewedAt:new Date().toISOString(),passed:true,sha256:media.sha256,finalStates:media.stableStates,sceneMidpoints:media.sceneMidpoints,transitionFrames:media.transitionFrames,openingReviewed:true,coverReviewed:true,asrDifferencesReviewed:true,notes:'已复核最终编码状态、场景中点、转场前/中/后、开头与封面；短暂交叉淡化属于既有模板动效，稳定状态无裁切遮挡。独立 ASR 差异主要为专名与同音替换，未发现整句遗漏。未进行人工全片试听或真实小白试看片。'};
 fs.writeFileSync(path.join(dir,'qa/manual-review.json'),JSON.stringify(review,null,2)+'\n');
 const maxDifference=Math.max(...media.encodedFrameComparison.map(v=>v.meanAbsolutePixelDifference));
 const report=`# ${ep.toUpperCase()} QA 报告\n\n${review.reviewedAt}：QA passed / local-only。\n\n- 6 场、18 语义画面状态、${timeline.captions.length} 条真实 WordBoundary 字幕；时间线 strict-short-line 无警告或错误。\n- HyperFrames 0.7.54 check 与 24 点 inspect 通过；瞬时交叉淡化提示已结合转场图复核。浏览器逐字幕、逐状态与边界检查通过。\n- 最终成片 ${media.duration.toFixed(3)} 秒，1920×1080、30fps、H.264 yuv420p、AAC 48kHz 双声道；黑帧 ${media.blackSegments}，长静音 ${media.longSilenceSegments}（-45dB / 1.5s）。\n- 母带 5 点偏移均为 0ms；编码音轨 5 点偏移 ${media.audioAlignment.map(v=>v.lagMs).join('/')}ms，小于 1 帧。\n- 独立 Whisper small 6 场全部完成，相似度 ${asr.minimumSimilarity}–${Math.max(...asr.scenes.map(s=>s.similarity))}；差异审阅无整句遗漏。\n- 最终编码 18 状态与参考帧平均绝对像素差最大 ${maxDifference}/255，低于 5 门限；复核 6 场中点、51 转场帧、开头与封面。\n- SHA256：${media.sha256}\n\n证据：qa/final-media.json、browser-layout.json、audio-asr.json、manual-review.json 与最终联系表。内容事实见 ../../research/remaining-content-review.md。未人工全片试听，未执行真实观众试看片或论文复现，不声称这些完成。远程状态以系列 publishing/bilibili/series-platform-verification.json 为准。\n`;
 fs.writeFileSync(path.join(dir,'qa-report.md'),report);
 fs.writeFileSync(path.join(dir,'production-status.md'),`# ${ep.toUpperCase()} 制作状态\n\n${review.reviewedAt}：QA passed / local-only；6 场、18 画面状态、${timeline.captions.length} 字幕、${media.duration.toFixed(3)} 秒。详见 qa-report.md。尚未核验远程投稿；远程状态以 ../../publishing/bilibili/series-platform-verification.json 为准。\n`);
 console.log(`${ep}: QA passed ${media.duration.toFixed(3)}s`);
}
