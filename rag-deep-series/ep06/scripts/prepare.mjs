import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import beats from "../episode.mjs";
const base="../ecommerce-rag-customer-service/";
const sha=p=>crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
const audit=JSON.parse(fs.readFileSync(base+"reports/ep06-input-audit.json"));
for(const [f,h] of Object.entries(audit.report_sha256))assert.equal(sha(base+"reports/"+f),h,f);
assert.equal(audit.pair_count,188);assert.equal(audit.max_effective_pair_tokens,73);assert.ok(audit.all_pairs_untruncated);
const evidence={audit};
for(const [key,file] of Object.entries({retrieval:"ep05-retrieval.json",rerank:"ep06-rerank.json",rewrite:"ep06-rewrite-explicit.json",context:"ep06-context-structured.json",rewriteInitial:"ep06-rewrite.json",contextInitial:"ep06-context.json"})){
 const r=JSON.parse(fs.readFileSync(base+"reports/"+file));
 if(["rerank","rewrite","context"].includes(key))for(const [p,h] of Object.entries(r.code_fingerprints))assert.equal(sha(base+p),h,p);
 evidence[key]=r;
}
const cues=beats.flatMap((s,i)=>s[2].map((c,j)=>({id:"s"+String(i).padStart(2,"0")+"-c"+j,scene:i,narration:c[0],subtitle:[c[0]],visual:{main:c[1],note:c[2]}})));
assert.equal(cues.length,48);fs.mkdirSync("assets/data",{recursive:true});
fs.writeFileSync("assets/data/cues.json",JSON.stringify(cues,null,2)+"\n");
fs.writeFileSync("assets/data/evidence-snapshot.json",JSON.stringify(evidence,null,2)+"\n");
fs.writeFileSync("script.md","# EP06：重排、改写与上下文\n\n"+beats.map((s,i)=>"## "+(i+1)+". "+s[0]+"\n\n"+s[2].map(c=>c[0]).join("\n\n")).join("\n\n")+"\n");
console.log(JSON.stringify({scenes:8,cues:48,characters:cues.reduce((n,c)=>n+c.narration.length,0),fingerprints:"verified"}));
