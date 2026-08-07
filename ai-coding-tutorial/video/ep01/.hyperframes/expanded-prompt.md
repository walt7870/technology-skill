# Expanded Prompt

Create a 20-scene, 20-25 minute Chinese technical explainer titled “AI 编程实战：让 Codex 从需求走到可验证交付”. The audience is professional developers. Use the existing MyBatis/JPA light structural style, not a marketing page: warm light-gray technical canvas, deep green navigation rail, teal primary flow, blue external/runtime systems, yellow current evidence, coral failure paths. The composition must feel like a precise engineering workbench.

Use 1920×1080 at 30fps. A single deterministic GSAP timeline drives all scenes, transitions, image motion, progress and captions. Use `fromTo` for every entrance, attach all ambient motion to the seekable timeline, never use random values or wall-clock animation, and hard-hide captions at their semantic end. Do not stack entrance and ambient transforms on the same element: animate the image wrapper for entrance and the child image for the slow 1.0→1.035 push.

The left 300px rail carries four chapters: 委托与理解, 先红再绿, Review 与验证, 交付边界. The right stage has a 52-64px title, a large 1490×630 evidence area, and a 84px conclusion strip. Captions occupy a dedicated dark band at the bottom. Use PingFang SC for Chinese and SF Mono for code/data. Keep letter spacing at zero. No gradients, decorative orbs, bokeh, tiny IDE screens, nested cards or generic centered hero layouts.

Narrative order:
1. Open with the bad prompt “帮我增加取消订单接口” and immediately challenge the false completion signal.
2. Show the engineering loop and task contract.
3. Establish real local baseline `e081137`, 8 tests pass.
4. Read the repository map and existing request chain.
5. Show the implementation plan and non-goals.
6. Save failing tests at `4328c1f` and display the observed 10 test-compilation errors.
7. Explain the cancellation state machine and red-green-refactor loop.
8. Show repository lookup and initial implementation `9e4a379` with 13 tests.
9. Review and move the state invariant to `Order.cancel()` at `0d3a019`, resulting in 16 tests.
10. Display actual final Java code, Maven evidence and actual HTTP observations.
11. Review the diff in risk-first order.
12. Connect five Git nodes into the final evidence chain at `48582bb`.
13. End with the local-only boundary and six-part definition of done.

Reuse 14 selected blog figures as actual image assets and give every figure perspective depth, a restrained shadow and slow seekable movement. Use six programmatic evidence panels for Prompt, Git baseline, compiler failure, Java code, Maven test and HTTP results. Evidence panels must show real values from the local demo repository, not invented terminal decoration.

Transition system: use a 0.42s horizontal push for 60-70% of related scene changes; use a 0.52s medium blur crossfade at chapter changes; use two hard cuts only at the opening disruption and real failing-test impact. Transitions are the exit; do not animate individual scene elements out. The final scene may fade to the deep-green background.

Generate Chinese TTS per scene using `zh-CN-YunjianNeural`, rate -8%, pitch -12Hz, with 0.35s scene gaps. Parse the generated SRT as the single semantic timing source. Split captions at Chinese punctuation so each visible group is at most 28 characters and never crosses scene boundaries. No music.

QA must include HyperFrames lint/validate/check, inspect with 22 samples, H.264/AAC verification, black-frame and long-silence detection, all 20 scene midpoints, all 19 transitions, a contact sheet, and representative full-resolution review of compiler, code, Maven and HTTP scenes. Produce three local cover candidates in the same style. Never create a remote repository, PR, upload or publication schedule.

