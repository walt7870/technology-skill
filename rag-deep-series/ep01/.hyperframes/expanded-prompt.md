# RAG EP01 Expanded Production Prompt

## Style block

Visual identity: **Evidence Trace Lab** — an editorial evidence desk fused with an observability trace viewer. Calm, precise, tactile, analytical. The viewer follows one question and one evidence fragment instead of reading disconnected slides.

Use only:

- Canvas `#FFFCF2`
- Primary ink `#252422`
- Secondary ink `#403D39`
- Muted structure `#CCC5B9`
- Active evidence `#EB5E28`

Chinese headings and explanatory labels use `PingFang SC`, fallback `Microsoft YaHei`, sans-serif. Trace IDs, code, vectors and metadata use `SF Mono`, fallback `Menlo`, monospace. No other font stack or hex color is allowed.

## Rhythm declaration

`conflict-BREATHE-build-build-TRACE-breathe-FAILURE-resolve`

- **conflict**: the answer arrives confidently and is contradicted by a newer source.
- **BREATHE**: the three memory layers settle into a stable mental model.
- **build / build**: the evidence is indexed, then retrieved.
- **TRACE**: the full request is replayed with one persistent identity.
- **breathe**: the correct answer and citation are allowed to land.
- **FAILURE**: four faults are injected in a faster, mechanical sequence.
- **resolve**: RAG, long context and fine-tuning move into their proper boundaries.

## Global production rules

1. One Cue equals one complete spoken assertion, one primary focus and one visual state change.
2. No permanent chapter navigation. Location is communicated by the fixed trace rail and camera framing.
3. `Q-001`, `DOC-2026-TRAVEL §3.2`, `DOC-2024-TRAVEL §3.2` and `TRACE-RAG-001` preserve shape, typography and identity wherever they appear.
4. The complete system map uses the same coordinates in scenes 02, 07 and 08. Its canonical 1920×1080 safe area is `x=140–1780`, `y=112–850`, with captions reserved below `y=880`. The offline rail sits at `y=300` with anchors `document=220`, `parse=500`, `chunk=790`, `embed=1080`, `index=1380`, `evidence=1640`. The online rail sits at `y=610` with anchors `query=260`, `retrieve=590`, `context=930`, `generate=1270`, `cite=1600`. Scene 02 keeps every online node present as a quiet muted-structure outline; scene 07 activates the chain checkpoint by checkpoint; scene 08 preserves the same DOM anchors and changes only diagnostic state. Nodes are never reflowed or removed between these scenes.
5. Each scene contains 8–10 purposeful elements across background, midground and foreground, but never a grid of identical cards.
6. Each scene uses one shared finite ambient movement. No wall-clock animation, infinite repeat, network fetch or randomness.
7. Build the most information-dense hero frame first. Add motion only after text, labels and connectors fit at 1920×1080.
8. Primary transition: editorial push, 0.35 seconds, `power2.inOut`. Accent transition: shutter into scene 08, 0.28 seconds, `power3.inOut`. Final resolve uses a gentle 0.6-second color hold.
9. Related cues update in place; they do not manufacture a new slide for every sentence.
10. Captions remain in the reserved lower band, maximum two lines. Diagram labels never compete with captions.

## Scene 00 — The confident wrong answer

### Concept

The viewer enters mid-incident, as if opening a support trace after a user complaint. A polished answer stating “600 元” is already present. A newer policy sheet then slides beneath it and exposes “800 元”, turning a plausible answer into visible evidence conflict.

### Mood

Editorial investigation; a red-pencil correction on an official memo. Tension comes from institutional certainty colliding with a newer source, not from alarms or glitch decoration.

### Depth layers and elements

- BG: warm paper canvas with one slow horizontal grain drift.
- BG: oversized ghost label `ANSWER / SOURCE` cropped at the right edge.
- BG: two muted registration rules establishing an evidence desk.
- MG: user question strip carrying `Q-001`.
- MG: model answer sheet with the figure `600 元`.
- MG: old-policy chip `DOC-2024-TRAVEL §3.2`.
- MG: new-policy document sheet with effective date `2026-01-01`.
- FG: active evidence bracket around `800 元`.
- FG: discrepancy mark `600 ≠ 800`.
- FG: trace metadata `CASE / FICTIONAL POLICY`.

### Choreography and Cue handoffs

- `Q-001` SLIDES from the left and locks into the top rail.
- The answer sheet STAMPS into place; `600 元` COUNTS once, then holds.
- The old-policy chip DRAWS a thin provenance line to the answer.
- The new-policy sheet PUSHES upward from below, physically displacing the old sheet.
- `800 元` receives a single marker sweep; the discrepancy rule DRAWS between both values.
- The camera PULLS back only after the contradiction is fully readable.

### Transition out

Editorial push to the right, 0.35s. The question strip remains visually aligned so the next scene feels like opening the system behind the answer.

## Scene 01 — What RAG adds

### Concept

The answer desk unfolds into three distinct memory surfaces: parameters inside the model, the current prompt context, and an external knowledge index. RAG is framed as evidence delivery into the current input, not magical rewriting of model weights.

### Mood

Museum diagram meets systems notebook: measured, foundational and spacious enough to let definitions settle.

### Depth layers and elements

- BG: paper grain breathing at a slow finite cycle.
- BG: ghost labels `PARAMETER / CONTEXT / EXTERNAL`.
- BG: a muted three-stop baseline.
- MG: parameter-memory block with sealed interior marks.
- MG: current-context window with a visible capacity edge.
- MG: external-index rail with document tabs.
- MG: `Q-001` entering the context window.
- FG: active evidence chip entering from the external rail.
- FG: arrow labeled `augment input`.
- FG: crossed-out micro-label `not retraining`.

### Choreography and Cue handoffs

- The three memory surfaces CASCADE in importance order, not DOM order.
- Parameter memory SEALS; nothing moves into its interior.
- The context window OPENS and receives `Q-001`.
- The external rail EXTENDS, then the evidence chip TRAVELS into the context.
- `not retraining` STAMPS only when that exact boundary is spoken.

### Transition out

The external-index rail extends left-to-right until it becomes the ingestion rail of scene 02. Editorial push, 0.35s.

## Scene 02 — From document to index

### Concept

A full policy document becomes smaller searchable evidence units without losing its identity. The scene establishes the permanent double-rail map: offline indexing above, online question answering below.

### Mood

Precision workshop. The document is processed like a physical specimen through clearly labeled stations.

### Depth layers and elements

- BG: subtle coordinate grid drifting two pixels over the scene duration.
- BG: large ghost word `INDEX` behind the upper rail.
- BG: upper and lower structural rails.
- MG: full `DOC-2026-TRAVEL` document sheet.
- MG: parser station.
- MG: chunking gate producing `§3.1`, `§3.2`, `§3.3`.
- MG: Embedding encoder station.
- MG: vector-index rack.
- FG: metadata tags `region=华东`, `effective=2026-01-01`.
- FG: persistent active chip `DOC-2026-TRAVEL §3.2`.

### Choreography and Cue handoffs

- The document sheet DROPS onto the upper rail.
- Parser rules DRAW across it; the sheet SEPARATES into semantic sections.
- Three chunks FAN apart, while `§3.2` remains in active evidence color.
- Metadata tags CLIP onto `§3.2` without obscuring its text.
- The Embedding station PULSES once; vector ticks appear beside each chunk.
- Chunks SLIDE into fixed index slots. The complete map holds for orientation.

### Transition out

Camera ZOOMS through the vector ticks of `§3.2`, using a CSS scale and blur handoff lasting 0.4s.

## Scene 03 — Similarity is not truth

### Concept

The active chunk and the question appear in a simplified semantic projection. Proximity explains ranking; a separate truth axis is deliberately absent, making the boundary visible rather than merely stated.

### Mood

Scientific illustration with editorial restraint. The projection is explicitly labeled as a teaching metaphor, not a benchmark plot.

### Depth layers and elements

- BG: radial paper tint moving slowly around the plot center.
- BG: ghost label `SEMANTIC PROJECTION`.
- BG: two solid coordinate axes and sparse ticks.
- MG: `Q-001` point with question label.
- MG: new-policy point.
- MG: old-policy point.
- MG: unrelated meal-policy point.
- FG: distance arcs from the query.
- FG: ranking order `1 / 2 / 3`.
- FG: badge `二维投影仅作示意` and boundary text `相关 ≠ 真实`.

### Choreography and Cue handoffs

- Axes DRAW, then the query point DROPS first to set hierarchy.
- Candidate points APPEAR from different directions and settle.
- Distance arcs SWEEP one by one; ranking numbers COUNT into place.
- The new-policy point is closest, but no third or “truth” axis is drawn. `相关 ≠ 真实` STAMPS in a dashed boundary zone outside the lower-right edge of the two-dimensional plot only when the boundary is spoken.
- All points hold without looping drift; only the plot halo breathes.

### Transition out

The ranking numbers slide upward and become the Top-K candidate stack in scene 04. Editorial push, 0.35s.

## Scene 04 — Retrieve and filter Top-K

### Concept

The query enters the online rail and pulls back ranked candidates. Metadata filters then remove documents that are semantically close but invalid for region or date.

### Mood

Observability trace viewer without dashboard chrome. Ranking feels operational and inspectable.

### Depth layers and elements

- BG: lower online rail with a shared slow pulse.
- BG: ghost label `RETRIEVE` bleeding off the bottom edge.
- BG: muted score guide lines.
- MG: `Q-001` encoder node.
- MG: candidate stack with three documents.
- MG: Top-K window.
- MG: region filter gate.
- MG: effective-date filter gate.
- FG: active new-policy chip.
- FG: rejected old-policy chip with reason `expired version`.

### Choreography and Cue handoffs

- `Q-001` TRAVELS along the lower rail into the encoder.
- A retrieval pulse RADIATES once; candidates CASCADE in score order.
- The Top-K window CLAMPS around three candidates.
- Region and date gates CLOSE in sequence; rejected chips SLIDE into a muted audit lane.
- `DOC-2026-TRAVEL §3.2` remains active and moves toward the Prompt boundary.

### Transition out

The Top-K window expands into the context container. Editorial push, 0.35s.

## Scene 05 — Where augmentation happens

### Concept

The viewer sees the exact model input assembled: instruction, user question, retrieved evidence and source metadata. Context capacity is represented as a physical container so irrelevant passages visibly consume budget.

### Mood

Typesetter’s composing table meets Prompt debugger. Clear hierarchy, no fake chat application.

### Depth layers and elements

- BG: slow vertical grain drift.
- BG: ghost label `CONTEXT WINDOW`.
- BG: outer capacity frame with tick marks.
- MG: system-instruction block.
- MG: `Q-001` question block.
- MG: active evidence block.
- MG: source metadata line.
- MG: one muted irrelevant passage for the budget demonstration.
- FG: live token-budget ruler.
- FG: boundary label `retrieved evidence becomes input`.

### Choreography and Cue handoffs

- Capacity frame DRAWS from the corners.
- Instruction, question and evidence SLIDE into the container in semantic order.
- The token ruler FILLS after every block; the irrelevant passage briefly squeezes usable space.
- Source metadata TYPES on below the evidence, never inside the answer.
- The full Prompt PULLS into a single bounded packet.

### Transition out

The bounded Prompt packet moves through a narrow model aperture and reappears as the generation surface. Focus pull, 0.4s.

## Scene 06 — Generation and citation

### Concept

The model still generates language; it does not return a database row. The answer inherits “800 元” from the active evidence, while a provenance line must independently connect the claim back to its source.

### Mood

Editorial proof stage. The tone relaxes enough for the correct answer to land, then introduces the risk that fluent text can depart from evidence.

### Depth layers and elements

- BG: paper texture sharing one gentle breathe.
- BG: ghost label `GENERATE / CITE`.
- BG: two-column proofing rule.
- MG: bounded Prompt packet.
- MG: generation line with cursor.
- MG: completed answer sentence.
- MG: active source excerpt.
- FG: highlighted claim `800 元`.
- FG: citation anchor `[DOC-2026-TRAVEL §3.2]`.
- FG: warning fork `use / ignore / distort evidence`.

### Choreography and Cue handoffs

- The answer TYPES in semantic phrases rather than per character karaoke.
- `800 元` receives one marker sweep as it appears.
- Citation anchor DRAWS a route back to the source excerpt.
- The warning fork unfolds only after the correct path is established.
- A brief alternative sentence drifts off-axis to show non-faithful generation, then freezes for comparison.

### Transition out

Camera pulls back through the provenance line to reveal the whole trace. Editorial push, 0.35s.

## Scene 07 — Replay the complete trace

### Concept

All prior mechanisms return to their fixed coordinates. `TRACE-RAG-001` replays Query → Retrieve → Context → Generate → Cite so viewers can name each checkpoint and its observable artifact.

### Mood

Calm systems diagnosis. This is the payoff map, not a summary slide.

### Depth layers and elements

- BG: complete two-rail map with a single shared signal drift.
- BG: ghost trace ID spanning the frame.
- BG: five muted checkpoint rules.
- MG: query node.
- MG: retrieve node.
- MG: context node.
- MG: generate node.
- MG: cite node.
- FG: moving active evidence chip.
- FG: compact artifact labels `query / candidates / prompt / answer / source`.

### Choreography and Cue handoffs

- `TRACE-RAG-001` TYPES on at the top.
- The question packet moves checkpoint by checkpoint; only the current node lights.
- Each checkpoint emits exactly one artifact label when named.
- The evidence chip joins at Retrieve and remains attached through Cite.
- The final map holds long enough to be mentally replayed without animation.

### Transition out

The trace freezes. A shutter closes over the map and opens on the same coordinates in diagnostic mode, 0.28s, `power3.inOut`.

## Scene 08 — Four failure injections

### Concept

The same stable map is not replaced; four controlled faults are injected into it. Each fault shows where evidence quality breaks and how the wrong state propagates downstream.

### Mood

Failure laboratory: brisk, mechanical and legible. Urgency comes from state changes, not red alarm colors outside the palette.

### Depth layers and elements

- BG: same complete map with one restrained scan drift.
- BG: ghost label `FAULT INJECTION`.
- BG: four numbered fault markers.
- MG: missing-corpus gate.
- MG: broken-chunk specimen.
- MG: old-version candidate stack.
- MG: non-faithful answer fork.
- FG: active fault indicator using `#EB5E28`.
- FG: downstream propagation path.
- FG: compact diagnosis labels `corpus / chunk / retrieve / generate`.

### Choreography and Cue handoffs

- Fault 1 CLOSES the corpus gate; downstream nodes become empty, not “wrong”.
- Fault 2 TEARS one chunk between a condition and its amount; the retrieval result becomes incomplete.
- Fault 3 SWAPS the new-policy chip for the old version; the error flows into Prompt and answer.
- Fault 4 keeps retrieval correct but bends the generated claim away from its source.
- After each injection, the trace RESETS to the same stable coordinates before the next fault.

### Transition out

Four fault markers collapse into four decision dimensions: update, scale, cost and traceability. Editorial push, 0.35s.

## Scene 09 — Choose the right mechanism

### Concept

RAG, long context and fine-tuning occupy three distinct work surfaces. They are sorted by what must change: evidence, input capacity or model behavior. The old-policy chip returns at the end, pointing toward the retrieval-quality episode without turning the close into a chapter advertisement.

### Mood

Resolved editorial decision table. Confident and restrained; no checklist wall.

### Depth layers and elements

- BG: warm paper canvas with a final slow settle.
- BG: ghost label `CHOOSE THE BOUNDARY`.
- BG: three asymmetric work surfaces.
- MG: RAG surface labeled `更新证据 / 可追溯`.
- MG: long-context surface labeled `一次性完整输入`.
- MG: fine-tuning surface labeled `改变行为与任务能力`.
- MG: decision axes `更新频率 / 语料规模 / 成本 / 权限`.
- FG: `Q-001` placed on the RAG surface.
- FG: active new-policy evidence and muted old-policy evidence.
- FG: closing rule `先找到证据，再判断答案`.

### Choreography and Cue handoffs

- Three work surfaces SLIDE in with visibly different weights and widths.
- Decision axes DRAW one at a time; each mechanism moves to its appropriate region.
- `Q-001` and the new evidence settle on RAG because recency and provenance matter.
- The old-policy chip rises from the audit lane, showing that retrieval quality remains unresolved.
- The closing rule types on as one complete line and holds. Final elements may fade together only after the hold.

### Transition out

Gentle 0.6-second color hold, then a single final fade to the canvas color. No new motion language or call-to-action.

## Recurring motifs

- **Question identity:** `Q-001` always uses primary ink type inside a bounded strip.
- **Active evidence:** `DOC-2026-TRAVEL §3.2` always uses the active evidence color and a 6px evidence-chip corner.
- **Rejected evidence:** `DOC-2024-TRAVEL §3.2` keeps the same geometry but uses secondary ink and muted structure.
- **Trace identity:** `TRACE-RAG-001` always uses the monospace stack and tabular numerals.
- **Evidence route:** a single 3px structural line connects source, Prompt, claim and citation; it never crosses body text.
- **Camera:** stable coordinates are preferred to layout replacement. Zoom and push reveal detail without changing the map’s topology.

## Negative prompt

- No permanent left navigation or duplicated chapter list.
- No one static diagram covering multiple unrelated assertions.
- No future node highlights before its Cue.
- No dashboard UI. No neon, cyan-on-dark, purple-blue gradients, glassmorphism, soft dashboard card grids, code rain, decorative particles or fake terminal noise.
- No unverified benchmark numbers, fake latency, invented similarity scores or product claims.
- No claim that vector databases understand truth or that RAG eliminates hallucination.
- No GraphRAG, Self-RAG, CRAG, reranker or hybrid-search module in EP01 except as explicitly deferred concepts.
- No crossed connectors, caption overlap, isolated punctuation, unreadable code, tiny metadata or unexplained blank canvas.
- No `Math.random()`, `Date.now()`, infinite repeats, asynchronous timeline construction or wall-clock animations.
