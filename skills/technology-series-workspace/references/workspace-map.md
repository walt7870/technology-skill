# Workspace map and authority

## Startup path

| File | Purpose | Update when |
|---|---|---|
| `AGENTS.md` | Automatic agent rules and reading order | Repository-wide operating rules change |
| `PROJECT_MEMORY.md` | Cross-series durable knowledge | A method or boundary applies across series |
| `SERIES_INDEX.md` | Current series directory, state, and authority | A series is added, renamed, superseded, or changes state |
| `README_RECOVERY.md` | Historical migration provenance | A new recovery or migration occurs |
| `memory/inventory.json` | Deterministic durable-file inventory | Before commit/push after memory changes |

Always use repository-relative paths. Historical absolute paths are evidence, not operational entrypoints.

## Series-local authority

Answer the question with the narrowest authoritative file that exists:

| Question | Prefer |
|---|---|
| Current work state | `PROJECT_MEMORY.md`, then `production-status.md`, then `README.md` |
| Intended coverage | `series-plan.md`, `coverage-matrix.md`, production cards |
| Episode content | Current episode `script.md`, storyboard, timeline, config |
| QA/completion | Episode QA, `series-qa-report.md`, `delivery-report.md` |
| Remote publication | Platform-specific publish report with URLs/IDs and verification facts |

Do not infer status from directory counts, an `output/` file, a publish plan, or an older recovered memory. If sources conflict, report the conflict, select the stronger/newer evidence, and repair the stale router when authorized.

## Memory update rule

1. Record episode facts in the episode directory.
2. Roll series-wide facts into the series status/QA/delivery report.
3. Update `SERIES_INDEX.md` only when the series summary or authority changes.
4. Update root `PROJECT_MEMORY.md` only for reusable cross-series knowledge.
5. Regenerate `memory/inventory.json` last.

This keeps progressive disclosure usable and prevents duplicated status from drifting.
