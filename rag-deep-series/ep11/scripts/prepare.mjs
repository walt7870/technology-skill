import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import beats from "../episode.mjs";
const base="../ecommerce-rag-customer-service/";
const sha=p=>crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
const files={frozen:"experiments/ep11/frozen-protocol.json",proposals:"reports/ep11-proposals.json",review:"reports/ep11-proposal-review.json",report:"reports/ep11-lifecycle.json",audit:"reports/ep11-input-audit.json",v2:"reports/ep11-protocol-v2.json",v2audit:"reports/ep11-v2-input-audit.json",v3:"reports/ep11-protocol-v3.json",v3audit:"reports/ep11-v3-input-audit.json",gated:"reports/ep11-gated.json",gateaudit:"reports/ep11-gated-input-audit.json",gateprotocol:"experiments/ep11/protocol-gated.json"};
const evidence=Object.fromEntries(Object.entries(files).map(([k,p])=>[k,JSON.parse(fs.readFileSync(base+p))]));
for(const [r,a] of [["report","audit"],["v2","v2audit"],["v3","v3audit"],["gated","gateaudit"]]){assert.ok(evidence[r].completed_at&&evidence[a].passed);assert.equal(sha(base+files[r]),evidence[a].report_sha256);}
assert.equal(sha(base+files.proposals),evidence.review.input_sha256);
for(const [p,h] of Object.entries(evidence.frozen.fingerprints))assert.equal(sha(base+p),h,p);
for(const [p,h] of Object.entries(evidence.gateprotocol.files))assert.equal(sha(base+p),h,p);
assert.equal(evidence.gated.summary.real_calls,18);assert.equal(evidence.gated.summary.program_refusals,9);
const cues=beats.flatMap((s,i)=>s[2].map((c,j)=>({id:"s"+String(i).padStart(2,"0")+"-c"+j,scene:i,narration:c[0],subtitle:[c[0]],visual:{main:c[1],note:c[2]}})));
assert.equal(cues.length,48);fs.mkdirSync("assets/data",{recursive:true});
fs.writeFileSync("assets/data/cues.json",JSON.stringify(cues,null,2)+"\n");
fs.writeFileSync("assets/data/evidence-snapshot.json",JSON.stringify(evidence,null,2)+"\n");
fs.writeFileSync("script.md","# EP11：LLM Wiki持续知识维护\n\n"+beats.map((s,i)=>"## "+(i+1)+". "+s[0]+"\n\n"+s[2].map(c=>c[0]).join("\n\n")).join("\n\n")+"\n");
console.log(JSON.stringify({scenes:8,cues:48,characters:cues.reduce((n,c)=>n+c.narration.length,0),fingerprints:"verified"}));
