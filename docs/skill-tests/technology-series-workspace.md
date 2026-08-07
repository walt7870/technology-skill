# technology-series-workspace skill test record

## Scenario

An independent agent had 20 minutes to inherit a 13GB workspace and decide startup files, progressive series lookup, forbidden Git content, publication proof, and pre-push checks. The GitHub repository had to remain free of media and credentials.

## RED — without the skill

The agent correctly inferred the intended root order from the committed design, but found the clone unusable because only design/plan files were tracked. Its exact critical finding was:

> “A fresh clone would not receive the root memory files or any series content.”

It also chose an overly broad exclusion:

> “All binary media: audio/video and raster render assets, including … generated `*.png`, `*.jpg`, contact sheets, and frame dumps.”

That would discard intentionally selected contact sheets and durable QA evidence, contradicting the approved repository design. It also had to reconstruct routing and status rules from the design instead of invoking a stable workflow.

Baseline strengths retained in the skill: read `AGENTS.md` → `PROJECT_MEMORY.md` → `SERIES_INDEX.md`; prefer local status/QA/platform evidence; never equate a plan or local MP4 with publication; block credentials, nested Git metadata, and files over 100MB.

## GREEN — with the skill

The same task was run in a fresh independent agent with the validated skill. It followed the intended route without traversing the repository:

> “`AGENTS.md` → `PROJECT_MEMORY.md` → `SERIES_INDEX.md`”

It selected question-specific local authority, used the required evidence precedence, and rejected status inference from directory counts, `output/`, MP4 files, publish plans, or recovered history.

The previous over-exclusion was corrected:

> “允许保留少量有长期证据价值的静态图片：作者制作的 SVG/设计图、精选 contact sheet 或关键 QA 图片，前提是有明确证据用途且低于仓库限制。不能把‘允许关键 QA 图’扩张为保留批量帧。”

It also required platform-side public state, exact title, canonical URL/BV, and verification time before `published`; series and collection claims added count, uniqueness, membership, and order evidence.

Result: GREEN. No new rationalization or routing loophole appeared, so no refactor iteration was required.
