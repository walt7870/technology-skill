import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { buildInventory } from "../scripts/build-memory-inventory.mjs";

test("inventory includes durable memory and excludes local artifacts", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "technology-memory-"));
  await mkdir(path.join(root, "series", "ep01", "assets"), { recursive: true });
  await mkdir(path.join(root, "node_modules", "pkg"), { recursive: true });
  await writeFile(path.join(root, "README.md"), "# workspace\n");
  await writeFile(path.join(root, "series", "ep01", "timeline.json"), '{"ok":true}\n');
  await writeFile(path.join(root, "series", "ep01", "caption.srt"), "1\n00:00:00,000 --> 00:00:01,000\n你好\n");
  await writeFile(path.join(root, "series", "ep01", "assets", "video.mp4"), "media");
  await writeFile(path.join(root, ".env"), "TOKEN=secret\n");
  await writeFile(path.join(root, "node_modules", "pkg", "index.js"), "ignored\n");

  const inventoryPath = path.join(root, "memory", "inventory.json");
  const first = await buildInventory(root, inventoryPath);
  const second = await buildInventory(root, inventoryPath);
  const persisted = JSON.parse(await readFile(inventoryPath, "utf8"));

  assert.deepEqual(first, second);
  assert.deepEqual(first, persisted);
  assert.deepEqual(
    first.files.map((file) => file.path),
    ["README.md", "series/ep01/caption.srt", "series/ep01/timeline.json"],
  );
  assert.ok(first.files.every((file) => Number.isInteger(file.bytes) && file.bytes > 0));
  assert.ok(first.files.every((file) => /^[a-f0-9]{64}$/.test(file.sha256)));
});
