#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const durableExtensions = new Set([
  ".c", ".cfg", ".conf", ".cpp", ".css", ".csv", ".cts", ".f", ".f90",
  ".go", ".graphql", ".h", ".html", ".ini", ".java", ".js", ".json",
  ".jsx", ".kt", ".kts", ".md", ".mjs", ".mts", ".properties", ".proto",
  ".py", ".rs", ".sh", ".sql", ".srt", ".svg", ".toml", ".ts", ".tsx",
  ".txt", ".vtt", ".xml", ".yaml", ".yml",
]);

const excludedDirectories = new Set([
  ".git", ".hg", ".svn", ".cache", ".mypy_cache", ".next", ".npm",
  ".nyc_output", ".parcel-cache", ".pytest_cache", ".ruff_cache", ".venv",
  "__pycache__", "build", "coverage", "dist", "env", "node_modules", "tmp", "venv",
]);

function excludedDirectory(name) {
  return excludedDirectories.has(name)
    || name.startsWith(".venv-")
    || name.startsWith(".hf-");
}

function credentialLike(relativePath) {
  const name = path.basename(relativePath).toLowerCase();
  return name === ".env"
    || (name.startsWith(".env.") && name !== ".env.example" && name !== ".env.sample")
    || /^(cookies?|credentials?|secrets?|auth|tokens?)([-_.].*)?\.json$/.test(name)
    || /\.(pem|p12|pfx|key)$/.test(name);
}

async function collectFiles(root, directory, outputPath, files) {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name, "en"));
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    const relativePath = path.relative(root, absolutePath).split(path.sep).join("/");
    if (absolutePath === outputPath) continue;
    if (entry.isDirectory()) {
      if (!excludedDirectory(entry.name)) {
        await collectFiles(root, absolutePath, outputPath, files);
      }
      continue;
    }
    if (!entry.isFile() || credentialLike(relativePath)) continue;
    if (!durableExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    const content = await readFile(absolutePath);
    files.push({
      path: relativePath,
      bytes: content.byteLength,
      sha256: createHash("sha256").update(content).digest("hex"),
    });
  }
}

export async function buildInventory(rootDirectory, outputFile) {
  const root = path.resolve(rootDirectory);
  const outputPath = path.resolve(outputFile);
  const files = [];
  await collectFiles(root, root, outputPath, files);
  files.sort((left, right) => left.path.localeCompare(right.path, "en"));
  const inventory = {
    schemaVersion: 1,
    fileCount: files.length,
    totalBytes: files.reduce((sum, file) => sum + file.bytes, 0),
    files,
  };
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(inventory, null, 2)}\n`);
  return inventory;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === currentFile) {
  const root = process.argv[2] ?? ".";
  const output = process.argv[3] ?? path.join(root, "memory", "inventory.json");
  const inventory = await buildInventory(root, output);
  console.log(`wrote ${inventory.fileCount} memory entries to ${output}`);
}
