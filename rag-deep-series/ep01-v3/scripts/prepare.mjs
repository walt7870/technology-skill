import fs from "node:fs";
import beats from "../episode.mjs";
fs.mkdirSync("assets/data", {recursive:true});
const cues = beats.flatMap((b, scene) => b[2].map((c,i) => ({
  id: "s"+String(scene).padStart(2,"0")+"-c"+i, scene,
  narration:c[0], subtitle:[c[0]], visual:{main:c[1], note:c[2]}
})));
fs.writeFileSync("assets/data/cues.json", JSON.stringify(cues,null,2)+"\n");
fs.writeFileSync("script.md", "# EP01：RAG 电商智能客服全景\n\n"+beats.map((b,i)=>"## "+(i+1)+". "+b[0]+"\n\n"+b[2].map(c=>c[0]).join("\n\n")).join("\n\n")+"\n");
