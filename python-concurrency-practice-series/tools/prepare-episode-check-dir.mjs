import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const episodeId = process.argv[2];

if (!episodeId) {
  throw new Error("Usage: node tools/prepare-episode-check-dir.mjs ep00");
}

const CHECK_DIR = path.join(ROOT, `.hf-${episodeId}`);

fs.rmSync(CHECK_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
fs.mkdirSync(CHECK_DIR, { recursive: true });
fs.copyFileSync(path.join(ROOT, `${episodeId}.html`), path.join(CHECK_DIR, "index.html"));
fs.cpSync(path.join(ROOT, "generated", episodeId), path.join(CHECK_DIR, "generated", episodeId), {
  recursive: true
});

console.log(`Prepared ${CHECK_DIR}`);
