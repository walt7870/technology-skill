# Quality, publishing, and archive gates

## Episode completion

Do not stop at render success. Match checks to the selected project's pinned versions and local instructions, then verify:

- narration is accurate, concrete, public-facing, and free of production language;
- scenes and captions share the real semantic audio timeline;
- captions do not overlap scenes, isolate punctuation, or leave awkward short final lines;
- runtime/layout/contrast checks and required sampled inspection pass;
- the final encoded video has expected dimensions, frame rate, codecs, no unintended black frame, and no long silence;
- each scene midpoint and important transition has been reviewed;
- script, timeline, QA report, and delivery status agree.

If a template defect appears once, scan the complete series for the same defect.

## Publication evidence

Publishing always needs explicit authorization for the current run. Before upload, show exact title, description, tags, category, cover, local video path, target collection/season, and cadence.

Use precise states:

- `local-only`: no verified remote action;
- `uploaded`: platform received the item, public visibility not proven;
- `scheduled`: platform schedule was observed;
- `published`: public/platform-side state, title, canonical URL or BV ID, and verification time were observed;
- `collection verified`: collection/Season ID, membership count, episode uniqueness, and order were observed.

A local MP4, QA pass, publish plan, prepared upload package, CLI receipt, or unverified report is insufficient for `published`. Blog publication additionally requires the canonical HTTPS URL and a representative page/content check.

## Git archive boundary

Allowed when durable and safe:

- text, source, configs, subtitles, semantic timelines, manifests, QA and publish reports;
- authored SVG/diagrams;
- selected contact sheets or QA images that preserve otherwise unavailable evidence.

Never commit:

- audio/video or bulk frame/screenshot dumps;
- dependencies, virtual environments, browser/package caches, logs, build output, system-font copies;
- cookies, `.env`, tokens, private keys, auth/login profiles, service-account files;
- nested `.git`, files over 100MB, or regenerable binaries.

Do not overcorrect by excluding every PNG/JPG: keep only intentionally selected static evidence; bulk frames remain local.
