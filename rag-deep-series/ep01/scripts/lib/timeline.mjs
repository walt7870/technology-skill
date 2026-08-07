const round = (value) => Number(value.toFixed(3));

export function displayUnits(text) {
  return [...text].reduce((sum, char) => {
    if (/\s/u.test(char)) return sum;
    if (/[，。！？；：、,.!?;:'"()（）【】\[\]-]/u.test(char)) return sum + 0.5;
    return sum + (/^[\x00-\x7F]$/u.test(char) ? 0.55 : 1);
  }, 0);
}

export function validateCueSource(cues) {
  if (!Array.isArray(cues) || cues.length === 0) throw new Error("cues must be a non-empty array");
  const ids = new Set();
  for (const cue of cues) {
    if (!/^s\d{2}-c\d{2}$/.test(cue.id ?? "")) throw new Error(`invalid cue id: ${cue.id}`);
    if (ids.has(cue.id)) throw new Error(`duplicate cue id: ${cue.id}`);
    ids.add(cue.id);
    if (!Number.isInteger(cue.scene) || cue.scene < 0 || cue.scene > 9) {
      throw new Error(`invalid scene for ${cue.id}`);
    }
    if (!cue.narration?.trim()) throw new Error(`empty narration for ${cue.id}`);
    if (!Array.isArray(cue.subtitle) || cue.subtitle.length < 1 || cue.subtitle.length > 2) {
      throw new Error(`subtitle must contain one or two lines for ${cue.id}`);
    }
    for (const line of cue.subtitle) {
      if (!line.trim() || line.length > 36 || displayUnits(line) > 36) {
        throw new Error(`caption line exceeds 36 units for ${cue.id}: ${line}`);
      }
    }
    if (!cue.visual?.focus?.trim()) throw new Error(`missing visual focus for ${cue.id}`);
    if (!cue.visual?.action?.trim()) throw new Error(`missing visual action for ${cue.id}`);
  }
}

export function validateTimeline(timeline) {
  if (timeline.cues[0]?.start !== 0) throw new Error("timeline must start at zero");
  for (let index = 0; index < timeline.cues.length; index += 1) {
    const cue = timeline.cues[index];
    if (!(cue.end > cue.start)) throw new Error(`invalid range for ${cue.id}`);
    if (index > 0 && cue.start < timeline.cues[index - 1].end) {
      throw new Error(`cue overlap at ${cue.id}`);
    }
    const scene = timeline.scenes.find((item) => item.index === cue.scene);
    if (!scene || cue.start < scene.start || cue.end > scene.end) {
      throw new Error(`cue crosses scene boundary: ${cue.id}`);
    }
  }
}

export function buildTimeline(cues, audioDurations, cueGap = 0.18, sceneGap = 0.42) {
  validateCueSource(cues);
  if (!Array.isArray(audioDurations) || audioDurations.length !== cues.length) {
    throw new Error("audio manifest does not match cue count");
  }
  const durations = new Map(audioDurations.map((item) => [item.id, Number(item.duration)]));
  if (durations.size !== cues.length) throw new Error("audio manifest does not match cue count");
  if (cues.some((cue) => !durations.has(cue.id))) throw new Error("audio manifest does not match cue ids");
  let cursor = 0;
  const timedCues = cues.map((cue, index) => {
    const duration = durations.get(cue.id);
    if (!Number.isFinite(duration) || duration <= 0) throw new Error(`invalid audio duration for ${cue.id}`);
    if (index > 0) cursor += cues[index - 1].scene === cue.scene ? cueGap : sceneGap;
    const start = round(cursor);
    const end = round(cursor + duration);
    cursor = end;
    return { ...cue, start, end, duration: round(duration) };
  });
  const scenes = [...new Set(timedCues.map((cue) => cue.scene))].map((index) => {
    const members = timedCues.filter((cue) => cue.scene === index);
    return {
      index,
      start: members[0].start,
      end: members.at(-1).end,
      duration: round(members.at(-1).end - members[0].start),
    };
  });
  const captions = timedCues.map((cue) => ({
    id: cue.id,
    scene: cue.scene,
    start: cue.start,
    end: cue.end,
    text: cue.subtitle.join("\n"),
    lines: cue.subtitle,
  }));
  const timeline = { duration: round(cursor), scenes, cues: timedCues, captions };
  validateTimeline(timeline);
  return timeline;
}
