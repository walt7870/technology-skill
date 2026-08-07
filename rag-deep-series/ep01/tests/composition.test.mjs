import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const sceneRuntime = fs.readFileSync(new URL("../compositions/scene-runtime.js", import.meta.url), "utf8");
const timeline = JSON.parse(fs.readFileSync(new URL("../assets/data/timeline.json", import.meta.url), "utf8"));

test("root declares the locked composition contract", () => {
  assert.match(html, /data-composition-id="rag-ep01"/);
  assert.match(html, /data-width="1920"/);
  assert.match(html, /data-height="1080"/);
});

test("root contains ten ordered non-overlapping scene hosts", () => {
  const hosts = [...html.matchAll(/class="clip scene-host"[^>]*data-composition-src="([^"]+)"[^>]*data-start="([^"]+)"[^>]*data-duration="([^"]+)"/g)]
    .map((match) => ({ src: match[1], start: Number(match[2]), duration: Number(match[3]) }));
  assert.equal(hosts.length, 10);
  for (let index = 0; index < hosts.length; index += 1) {
    assert.equal(hosts[index].src, `compositions/scene-${String(index).padStart(2, "0")}.html`);
    assert.ok(hosts[index].duration > 0);
    if (index > 0) {
      assert.ok(hosts[index - 1].start + hosts[index - 1].duration <= hosts[index].start + 0.0001);
    }
  }
});

test("composition JSON attributes use raw JSON inside single quotes", () => {
  const hostValues = [...html.matchAll(/data-variable-values='([^']+)'/g)].map((match) => match[1]);
  assert.equal(hostValues.length, 10);
  for (const value of hostValues) {
    assert.doesNotThrow(() => JSON.parse(value));
    assert.equal(value.includes("&quot;"), false);
  }

  for (let index = 0; index < 10; index += 1) {
    const scenePath = new URL(`../compositions/scene-${String(index).padStart(2, "0")}.html`, import.meta.url);
    const sceneHtml = fs.readFileSync(scenePath, "utf8");
    const declaration = sceneHtml.match(/data-composition-variables='([^']+)'/)?.[1];
    assert.ok(declaration, `scene ${index} variables declaration`);
    assert.doesNotThrow(() => JSON.parse(declaration));
    assert.equal(declaration.includes("&quot;"), false);
  }
});

test("narration is a separate timed audio clip", () => {
  assert.match(html, /<audio[^>]*class="clip narration"[^>]*data-track-index="3"[^>]*src="assets\/audio\/narration\.wav"/);
});

test("root has exactly one caption clip per cue", () => {
  assert.equal((html.match(/class="clip caption-cue"/g) ?? []).length, timeline.cues.length);
});

test("root registers its paused GSAP timeline", () => {
  assert.match(html, /gsap\.timeline\(\{ paused: true/);
  assert.match(html, /window\.__timelines\["rag-ep01"\] = tl/);
});

test("composition source contains no forbidden timing or nondeterministic patterns", () => {
  for (const forbidden of ["Math.random", "Date.now", "repeat: -1", "data-layer", "data-end", "<br>"]) {
    assert.equal(html.includes(forbidden), false, forbidden);
  }
});

test("scene runtime keeps the current spoken target visually active", () => {
  assert.match(sceneRuntime, /const inactiveOpacity = 0\.52/);
  assert.match(sceneRuntime, /filter: "saturate\(0\.42\)"/);
  assert.match(sceneRuntime, /outlineColor: "#EB5E28"/);
  assert.match(sceneRuntime, /finalCueEnd = Number\(cues\.at\(-1\)\?\.localEnd/);
});
