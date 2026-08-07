import { spawnSync } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const result = spawnSync("node", ["qa-samples.mjs", ...episodes.map((x) => x.id)], { cwd: process.cwd(), stdio: "inherit" });
process.exit(result.status ?? 1);
