import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { displayUnits, validateCueSource } from "./lib/timeline.mjs";

const scenePlans = [
  {
    actions: [
      ["question", "lock-question"],
      ["answer", "reveal-old-answer-and-open-current-policy"],
      ["policy-conflict", "contrast-current-and-old-policy"],
      ["old-policy", "connect-old-source"],
      ["case-label", "mark-fictional-case-and-deny-real-authority"],
      ["evidence-gap", "expose-missing-current-evidence"],
      ["evidence-route", "define-repair-goal"],
    ],
    evidence: "DOC-2026-TRAVEL §3.2",
  },
  {
    actions: [
      ["memory-map", "reveal-three-memory-layers"],
      ["parameter-memory", "seal-parameter-memory"],
      ["context-window", "route-question-to-context"],
      ["external-index", "open-external-index"],
      ["evidence-chip", "move-evidence-into-context"],
      ["parameter-boundary", "stamp-not-retraining"],
      ["memory-map", "contrast-original-rag"],
      ["memory-map", "broaden-modern-rag"],
    ],
    evidence: "Q-001",
  },
  {
    actions: [
      ["ingestion-rail", "start-ingestion-rail"],
      ["parser", "parse-document-and-flag-dependency"],
      ["chunking", "split-document-into-chunks"],
      ["chunking", "compare-chunk-boundaries"],
      ["embedding", "encode-embedding-vector"],
      ["metadata", "write-vector-and-introduce-metadata"],
      ["metadata", "attach-metadata-and-preserve-identity"],
      ["vector-index", "preserve-identity-and-summarize-index"],
    ],
    evidence: "DOC-2026-TRAVEL §3.2",
  },
  {
    actions: [
      ["semantic-space", "project-query-and-label-teaching-space"],
      ["semantic-space", "place-policy-candidates"],
      ["ranking", "rank-candidates-without-truth-axis"],
      ["stale-candidate", "show-stale-but-relevant-policy"],
      ["truth-boundary", "stamp-relevance-not-truth"],
      ["validity-checks", "list-validity-checks"],
      ["truth-boundary", "close-fact-judgment-boundary"],
    ],
    evidence: "DOC-2024-TRAVEL §3.2",
  },
  {
    actions: [
      ["online-rail", "start-online-query"],
      ["dense-retrieval", "introduce-dpr-dual-encoder"],
      ["candidate-stack", "reveal-top-k-stack"],
      ["candidate-stack", "populate-candidates-and-open-filter"],
      ["metadata-filter", "filter-region-date"],
      ["active-candidate", "bound-filter-and-select-current-policy"],
      ["retrieval-trace", "preserve-retrieval-trace"],
    ],
    evidence: "DOC-2026-TRAVEL §3.2",
  },
  {
    actions: [
      ["prompt-window", "open-prompt-window"],
      ["prompt-zones", "place-system-question-and-source-zones"],
      ["evidence-zone", "augment-with-evidence"],
      ["parameter-boundary", "lock-parameters-and-reveal-budget"],
      ["context-budget", "crowd-window-with-noise"],
      ["position-use", "warn-position-use"],
      ["active-context", "focus-valid-context"],
    ],
    evidence: "DOC-2026-TRAVEL §3.2",
  },
  {
    actions: [
      ["generation-lane", "separate-retrieval-from-generation"],
      ["answer-scope", "type-grounded-answer-scope"],
      ["answer-conclusion", "type-grounded-answer-conclusion"],
      ["amount", "trace-amount-to-evidence"],
      ["citation", "trace-citation-anchor"],
      ["faithfulness-fork", "fork-faithful-and-unfaithful"],
      ["unsupported-claim", "show-unsupported-addition"],
      ["retrieval-generation", "compare-delivery-and-fidelity"],
      ["boundary-stamp", "stamp-no-hallucination-guarantee"],
    ],
    evidence: "DOC-2026-TRAVEL §3.2",
  },
  {
    actions: [
      ["trace-id", "type-trace-id-and-introduce-query"],
      ["query-node", "activate-query-checkpoint"],
      ["retrieve-node", "activate-retrieve-checkpoint"],
      ["context-node", "activate-context-checkpoint"],
      ["generate-node", "activate-generate-checkpoint"],
      ["cite-node", "activate-cite-checkpoint"],
      ["trace-map", "replay-full-chain"],
      ["trace-artifacts", "hold-observable-artifacts"],
      ["trace-artifacts", "expose-debug-artifacts"],
    ],
    evidence: "TRACE-RAG-001",
  },
  {
    actions: [
      ["corpus-gate", "inject-missing-corpus"],
      ["corpus-gate", "propagate-missing-evidence-and-map-remedy"],
      ["chunk-specimen", "introduce-broken-chunk"],
      ["chunk-specimen", "describe-broken-chunk-loss"],
      ["chunk-specimen", "close-broken-chunk-and-open-stale-failure"],
      ["candidate-stack", "inject-stale-retrieval"],
      ["prompt-route", "route-old-evidence-to-prompt"],
      ["answer", "introduce-unfaithful-generation"],
      ["answer", "inject-unfaithful-generation"],
      ["answer-evidence", "compare-answer-with-evidence"],
      ["failure-map", "compare-four-failure-layers"],
      ["remedy-map", "map-remedies-to-layers"],
    ],
    evidence: "DOC-2024-TRAVEL §3.2",
  },
  {
    actions: [
      ["selection-map", "reject-universal-default-and-open-selection"],
      ["rag-lane", "score-rag-fit"],
      ["rag-lane", "show-update-and-trace-benefits"],
      ["rag-lane", "connect-case-to-rag-fit"],
      ["long-context-lane", "define-long-context-fit"],
      ["long-context-lane", "compare-long-context-cost-and-use"],
      ["tradeoff-scale", "compare-research-conditions"],
      ["tradeoff-scale", "balance-rag-long-context-and-open-finetuning"],
      ["fine-tuning-lane", "define-finetuning-fit"],
      ["selection-map", "resolve-selection-criteria"],
      ["selection-map", "resolve-evidence-reliability"],
    ],
    evidence: "Q-001",
  },
];

function splitLongSentence(sentence, limit = 67) {
  if (displayUnits(sentence) <= limit && sentence.length <= limit) return [sentence];
  const chars = [...sentence];
  const breakpoints = chars
    .map((char, index) => (/[，；：]/u.test(char) ? index + 1 : -1))
    .filter((index) => index > 0);
  const target = chars.length / 2;
  const pivot = breakpoints.sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
  if (!pivot) throw new Error(`cannot split long sentence: ${sentence}`);
  return [
    ...splitLongSentence(chars.slice(0, pivot).join(""), limit),
    ...splitLongSentence(chars.slice(pivot).join(""), limit),
  ];
}

function sceneSentences(body) {
  const segmenter = new Intl.Segmenter("zh-CN", { granularity: "sentence" });
  return [...segmenter.segment(body)]
    .map(({ segment }) => segment.trim())
    .filter(Boolean)
    .flatMap((sentence) => splitLongSentence(sentence));
}

function balance(sentences, count) {
  if (sentences.length < count) throw new Error(`need ${count} chunks, only ${sentences.length} sentences`);
  const chunks = [];
  let cursor = 0;
  for (let index = 0; index < count; index += 1) {
    const remainingChunks = count - index;
    const remaining = sentences.slice(cursor);
    const remainingUnits = remaining.reduce((sum, item) => sum + displayUnits(item), 0);
    const target = remainingUnits / remainingChunks;
    if (remainingChunks === 1) {
      chunks.push(remaining.join(""));
      cursor = sentences.length;
      break;
    }
    const members = [sentences[cursor]];
    let units = displayUnits(sentences[cursor]);
    cursor += 1;
    while (cursor < sentences.length - (remainingChunks - 1)) {
      const next = sentences[cursor];
      const nextUnits = units + displayUnits(next);
      if (nextUnits > 68 || Math.abs(nextUnits - target) > Math.abs(units - target)) break;
      members.push(next);
      units = nextUnits;
      cursor += 1;
    }
    chunks.push(members.join(""));
  }
  if (cursor !== sentences.length) throw new Error(`unassigned sentences: ${sentences.length - cursor}`);
  return chunks;
}

function captionLines(text) {
  if (displayUnits(text) <= 36 && text.length <= 36) return [text];
  if (displayUnits(text) > 72 || text.length > 72) throw new Error(`cue exceeds two caption lines: ${text}`);
  const chars = [...text];
  const candidates = chars
    .map((char, index) => (/[，。！？；：、]/u.test(char) ? index + 1 : -1))
    .filter((index) => index > 0)
    .concat(chars.map((_, index) => index + 1));
  const valid = candidates
    .map((index) => [chars.slice(0, index).join(""), chars.slice(index).join("")])
    .filter(([left, right]) =>
      left && right &&
      left.length <= 36 && right.length <= 36 &&
      displayUnits(left) <= 36 && displayUnits(right) <= 36)
    .sort((a, b) => Math.abs(displayUnits(a[0]) - displayUnits(a[1])) - Math.abs(displayUnits(b[0]) - displayUnits(b[1])));
  if (!valid[0]) throw new Error(`cannot split caption: ${text}`);
  return valid[0];
}

const script = fs.readFileSync(new URL("../script.md", import.meta.url), "utf8");
const sections = script.split(/^## \d{2}｜[^\n]+$/mu).slice(1);
if (sections.length !== 10) throw new Error(`expected 10 script sections, got ${sections.length}`);

const cues = sections.flatMap((section, scene) => {
  const body = section.trim().replace(/\n+/gu, " ");
  const plan = scenePlans[scene];
  const chunks = balance(sceneSentences(body), plan.actions.length);
  return chunks.map((narration, index) => ({
    id: `s${String(scene).padStart(2, "0")}-c${String(index).padStart(2, "0")}`,
    scene,
    narration,
    subtitle: captionLines(narration),
    visual: {
      focus: plan.actions[index][0],
      action: plan.actions[index][1],
      evidence: plan.evidence,
    },
  }));
});

validateCueSource(cues);
for (let index = 1; index < cues.length; index += 1) {
  if (cues[index].visual.action === cues[index - 1].visual.action) {
    throw new Error(`consecutive visual action reused at ${cues[index].id}`);
  }
}
if (cues.length < 65 || cues.length > 85) throw new Error(`cue count out of range: ${cues.length}`);

const output = path.resolve(fileURLToPath(new URL("../assets/data/cues.json", import.meta.url)));
fs.writeFileSync(output, `${JSON.stringify(cues, null, 2)}\n`);
console.log(JSON.stringify({ cues: cues.length, scenes: sections.length, output }, null, 2));
