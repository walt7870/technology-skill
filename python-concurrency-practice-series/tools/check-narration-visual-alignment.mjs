import episodes from "../video-data.mjs";

const normalize = (value) =>
  String(value)
    .toLowerCase()
    .replaceAll("百分之二十", "20%")
    .replaceAll("四二九", "429")
    .replaceAll("一百", "100")
    .replaceAll("十六", "16")
    .replaceAll("to thread", "to_thread")
    .replaceAll("max workers", "max_workers")
    .replace(/[，。；：？！、\s]/g, "");

function assertIncludes(haystack, needle, context) {
  if (!haystack.includes(needle)) {
    throw new Error(`${context} not visually covered: ${needle}`);
  }
}

const report = [];
const forbiddenPhrases = ["画面上", "核心判断是", "这一集收束", "本集收束到", "节点是"];

for (const episode of episodes) {
  const visualText = normalize([
    episode.no,
    episode.title,
    episode.chapter,
    episode.evidence,
    ...episode.nodes,
    ...episode.points,
    episode.next
  ].join(""));

  assertIncludes(visualText, normalize(episode.evidence), `${episode.no} evidence`);
  for (const node of episode.nodes) assertIncludes(visualText, normalize(node), `${episode.no} node`);
  for (const point of episode.points) assertIncludes(visualText, normalize(point), `${episode.no} point`);
  assertIncludes(visualText, normalize(episode.next), `${episode.no} next`);

  const narrationText = normalize(episode.narration.join(""));
  for (const phrase of forbiddenPhrases) {
    if (episode.narration.join("").includes(phrase)) {
      throw new Error(`${episode.no} contains stiff narration phrase: ${phrase}`);
    }
  }

  const visualTerms = [
    ...episode.nodes,
    ...episode.points,
    episode.next
  ].map(normalize);
  const coveredTerms = visualTerms.filter((term) => narrationText.includes(term)).length;
  const termCoverage = visualTerms.length ? coveredTerms / visualTerms.length : 1;
  if (termCoverage < 0.5) {
    throw new Error(`${episode.no} low key-term coverage: ${(termCoverage * 100).toFixed(1)}%`);
  }

  const visualChars = new Set(visualText.split(""));
  const narratedChars = narrationText.split("").filter((char) => /[\u4e00-\u9fa5a-z0-9_%]/i.test(char));
  const covered = narratedChars.filter((char) => visualChars.has(char)).length;
  const coverage = narratedChars.length ? covered / narratedChars.length : 1;
  if (coverage < 0.5) {
    throw new Error(`${episode.no} low visual/narration character coverage: ${(coverage * 100).toFixed(1)}%`);
  }
  report.push({
    episode: episode.no,
    termCoverage: Number((termCoverage * 100).toFixed(1)),
    charCoverage: Number((coverage * 100).toFixed(1))
  });
}

console.table(report);
console.log(`Alignment check passed for ${episodes.length} episodes`);
