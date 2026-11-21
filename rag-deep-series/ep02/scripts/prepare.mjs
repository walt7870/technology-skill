import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import beats from "../episode.mjs";

const engineering = "../ecommerce-rag-customer-service/";
const smoke = JSON.parse(fs.readFileSync(engineering + "reports/ep02-local-smoke-v8.json", "utf8"));
const http = JSON.parse(fs.readFileSync(engineering + "reports/ep02-local-http-v8.json", "utf8"));
assert.equal(smoke.summary.automatic_gate_passed, true);
assert.equal(http.automatic_gate_passed, true);
assert.equal(http.server_stopped, true);
for (const [file, hash] of Object.entries(smoke.fingerprints)) {
  assert.equal(crypto.createHash("sha256").update(fs.readFileSync(engineering + file)).digest("hex"), hash, file + " changed since smoke run");
}
const cues = beats.flatMap((scene, index) => scene[2].map((cue, j) => ({
  id: "s" + String(index).padStart(2, "0") + "-c" + j,
  scene: index, narration: cue[0], subtitle: [cue[0]], visual: {main: cue[1], note: cue[2]}
})));
assert.equal(cues.length, 64);
assert.equal(beats.length, 8);
assert.ok(!/参考某|不从名词表|待核实|论文认为|引用这篇/.test(cues.map(x => x.narration).join("")));
fs.mkdirSync("assets/data", {recursive: true});
fs.writeFileSync("assets/data/cues.json", JSON.stringify(cues, null, 2) + "\n");
fs.writeFileSync("assets/data/evidence-snapshot.json", JSON.stringify({
  scope: "Frozen real-model development evidence, not held-out evaluation",
  fingerprints: smoke.fingerprints, health: http.health,
  returnTrace: http.checks.find(x => x.id === "return").trace,
  unknownTrace: http.checks.find(x => x.id === "unknown").trace,
  orderTrace: http.checks.find(x => x.id === "order").trace,
  withoutEvidence: smoke.without_evidence
}, null, 2) + "\n");
fs.writeFileSync("script.md", "# EP02：在电脑上搭建第一个 RAG 客服\n\n" + beats.map((scene, i) => "## " + (i + 1) + ". " + scene[0] + "\n\n" + scene[2].map(x => x[0]).join("\n\n")).join("\n\n") + "\n");
console.log(JSON.stringify({scenes: beats.length, cues: cues.length, narrationCharacters: cues.reduce((n, x) => n + x.narration.length, 0), evidenceFingerprintsVerified: true}));
