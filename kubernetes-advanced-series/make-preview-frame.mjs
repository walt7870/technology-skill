import fs from "node:fs";
import path from "node:path";

const id = process.argv[2] ?? "ep01";
const at = Number(process.argv[3] ?? 26.9);
const dir = path.join(process.cwd(), "series", id);
let html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
html = html.replace(`data-composition-id="${id}"`, `data-composition-id="${id}-style-preview" data-no-timeline`);
html = html.replace(/data-duration="[0-9.]+"/, 'data-duration="1"');
html = html.replace(/<audio id="narration"[^>]*><\/audio>/, "");
html = html.replace(new RegExp(`window\\.__timelines=window\\.__timelines\\|\\|\\{};window\\.__timelines\\["${id}"\\]=tl;`), `tl.seek(${at});tl.pause();`);
fs.writeFileSync(path.join(dir, "style-preview.html"), html);
console.log(path.join(dir, "style-preview.html"));
