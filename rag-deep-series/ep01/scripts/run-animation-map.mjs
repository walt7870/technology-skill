import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const sourceDir = "/Users/niu/.agents/skills/hyperframes/scripts";
const sourcePath = path.join(sourceDir, "animation-map.mjs");
const outputDir = path.resolve(".hyperframes/anim-map-runner");
const patchedPath = path.join(outputDir, "animation-map-pinned.mjs");

fs.mkdirSync(outputDir, { recursive: true });
process.env.PUPPETEER_EXECUTABLE_PATH ||= "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const source = fs.readFileSync(sourcePath, "utf8");
const patched = source
  .replace(
    'from "./package-loader.mjs"',
    `from "${pathToFileURL(path.join(sourceDir, "package-loader.mjs")).href}"`,
  )
  .replace(
    'hyperframesPackageSpec("@hyperframes/producer")',
    '"@hyperframes/producer@0.7.54"',
  )
  .replace(
    "await initializeSession(session);",
    `try {\n  await initializeSession(session);\n} catch (error) {\n  if (!String(error?.message).includes("Composition has zero duration")) throw error;\n  session.isInitialized = true;\n}\nawait new Promise((resolve) => setTimeout(resolve, 1200));`,
  );

if (patched === source) throw new Error("animation-map patch points were not found");
fs.writeFileSync(patchedPath, patched);
await import(`${pathToFileURL(patchedPath).href}?run=1`);
