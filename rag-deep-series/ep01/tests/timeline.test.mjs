import test from "node:test";
import assert from "node:assert/strict";
import {
  validateCueSource,
  validateTimeline,
  buildTimeline,
} from "../scripts/lib/timeline.mjs";

const valid = [
  {
    id: "s00-c00",
    scene: 0,
    narration: "模型回答，每晚最多报销六百元。",
    subtitle: ["模型回答，每晚最多报销六百元。"],
    visual: {
      focus: "answer",
      action: "reveal-old-answer",
      evidence: "DOC-2024-TRAVEL §3.2",
    },
  },
];

test("accepts a complete cue", () =>
  assert.doesNotThrow(() => validateCueSource(valid)));

test("rejects duplicate ids", () =>
  assert.throws(() => validateCueSource([...valid, ...valid]), /duplicate/i));

test("rejects an empty narration", () => {
  const broken = structuredClone(valid);
  broken[0].narration = " ";
  assert.throws(() => validateCueSource(broken), /empty narration/i);
});

test("rejects a cue without a visual action", () => {
  const broken = structuredClone(valid);
  broken[0].visual.action = "";
  assert.throws(() => validateCueSource(broken), /visual action/i);
});

test("rejects an invalid scene index", () => {
  const broken = structuredClone(valid);
  broken[0].scene = 10;
  assert.throws(() => validateCueSource(broken), /invalid scene/i);
});

test("rejects a caption longer than 36 display units without a deliberate line split", () => {
  const broken = structuredClone(valid);
  broken[0].subtitle = ["这是一个故意写得特别特别长而且没有主动换行的字幕句子因此必须被校验器拒绝掉。"];
  assert.throws(() => validateCueSource(broken), /caption line exceeds 36 units/i);
});

test("builds ordered non-overlapping timing", () => {
  const timeline = buildTimeline(valid, [{ id: "s00-c00", duration: 2.4 }], 0.18);
  assert.deepEqual(
    timeline.cues.map(({ start, end }) => [start, end]),
    [[0, 2.4]],
  );
});

test("rejects overlap after timing construction", () => {
  const timeline = buildTimeline(valid, [{ id: "s00-c00", duration: 2.4 }]);
  timeline.cues.push({
    ...timeline.cues[0],
    id: "s00-c01",
    start: 2.2,
    end: 3,
  });
  timeline.scenes[0].end = 3;
  assert.throws(() => validateTimeline(timeline), /overlap/i);
});

test("rejects duplicate audio-manifest ids", () => {
  assert.throws(
    () => buildTimeline(valid, [
      { id: "s00-c00", duration: 2.4 },
      { id: "s00-c00", duration: 2.5 },
    ]),
    /audio manifest/i,
  );
});

test("rejects a missing audio-manifest id", () => {
  assert.throws(() => buildTimeline(valid, []), /audio manifest/i);
});

test("rejects a non-positive audio duration", () => {
  assert.throws(
    () => buildTimeline(valid, [{ id: "s00-c00", duration: 0 }]),
    /invalid audio duration/i,
  );
});
