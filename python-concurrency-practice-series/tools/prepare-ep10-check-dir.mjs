import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const CHECK_DIR = path.join(ROOT, ".hf-ep10");

fs.rmSync(CHECK_DIR, { recursive: true, force: true });
fs.mkdirSync(CHECK_DIR, { recursive: true });
fs.copyFileSync(path.join(ROOT, "ep10.html"), path.join(CHECK_DIR, "index.html"));
fs.cpSync(path.join(ROOT, "generated", "ep10"), path.join(CHECK_DIR, "generated", "ep10"), {
  recursive: true
});

console.log(`Prepared ${CHECK_DIR}`);
