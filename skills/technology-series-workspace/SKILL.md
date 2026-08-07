---
name: technology-series-workspace
description: Use when inheriting, continuing, auditing, QAing, handing off, archiving, or preparing publication for a technical explainer series inside the technology-skill workspace.
---

# Technology Series Workspace

## Overview

Restore project context progressively, preserve the strongest status evidence, and keep the repository portable. Treat root memory as a router, not as a replacement for the selected series' local facts.

## Inherit the workspace

1. Locate the repository root; never depend on a historical absolute path.
2. Read `AGENTS.md`, `PROJECT_MEMORY.md`, then `SERIES_INDEX.md`.
3. Select one series from the index. Read its nearest `AGENTS.md`/`CLAUDE.md`, then only the authoritative files listed by the index.
4. Resolve conflicting status using the newest, most local, strongest evidence: platform verification > QA/delivery report > production status > plan > filename or artifact existence.
5. State the observed status and current authorization boundary before changing, rendering, uploading, or publishing.

Read `references/workspace-map.md` when locating a project, deciding which status file controls, or updating repository memory.

## Continue production

- Preserve the selected series' framework, timing source, naming, visual language, and pinned tool versions.
- Keep one semantic timing source for scenes, captions, navigation, highlights, and progress.
- Update the series-local status first. Update root memory only for cross-series rules or index changes.
- Use `technical-explainer-video-pipeline` for episode timing/visual QA and `technical-video-series-production` for multi-episode coverage and handoff when those skills are available.

Read `references/quality-and-publishing.md` before QA, completion claims, archiving, upload, scheduling, publishing, or collection work.

## Archive safely

Run before commit or push:

```bash
node scripts/build-memory-inventory.mjs . memory/inventory.json
bash scripts/verify-repository.sh .
node --test tests/*.test.mjs
git diff --check
```

Keep authored diagrams, SVG, and a small number of durable contact sheets or QA images when they carry evidence and remain below repository limits. Exclude bulk frames, screenshots, audio/video, dependencies, virtual environments, caches, system-font copies, credentials, nested Git metadata, and files over 100MB. Never solve this with Git LFS.

## Status quick reference

| Claim | Minimum evidence |
|---|---|
| `rendered` | Final local video exists |
| `QA passed` | Required automated checks and sampled-frame review passed |
| `uploaded` / `scheduled` | Platform-side state was observed |
| `published` | Public status, canonical URL/BV, title, and timestamp verified |
| `collection verified` | Collection ID, count, membership, and order verified |

## Common mistakes

- Loading the entire workspace instead of using the root router and one series.
- Treating a plan, MP4, upload receipt, or Markdown assertion as publication proof.
- Excluding every raster image and thereby deleting durable QA evidence.
- Keeping bulk frame dumps because some key images are allowed.
- Updating root memory while leaving the series-local authority stale.
- Copying cookies, tokens, local login profiles, or historical absolute paths into Git.
