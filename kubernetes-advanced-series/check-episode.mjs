import path from "node:path";
import { spawnSync } from "node:child_process";

const id = process.argv[2];
if (!/^ep\d{2}$/.test(id ?? "")) throw new Error("Usage: npm run check:episode -- ep01");
const dir = path.join(process.cwd(), "series", id);
const check = spawnSync("npx", ["--yes", "hyperframes@0.7.54", "check", "--json"], { cwd: dir, encoding: "utf8" });
process.stdout.write(check.stdout ?? ""); process.stderr.write(check.stderr ?? "");
if (check.status !== 0) process.exit(check.status ?? 1);
const inspect = spawnSync("npx", ["--yes", "hyperframes@0.7.54", "inspect", ".", "--samples", "22", "--json"], { cwd: dir, encoding: "utf8" });
process.stdout.write(inspect.stdout ?? ""); process.stderr.write(inspect.stderr ?? "");
process.exit(inspect.status ?? 1);
