import path from "node:path";
import {fileURLToPath} from "node:url";
process.env.RAG_EPISODE_DIR = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
await import("../../ep01-v3/scripts/build-audio.mjs");
