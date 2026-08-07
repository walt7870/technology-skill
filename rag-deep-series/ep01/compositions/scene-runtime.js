(() => {
  if (typeof gsap === "undefined") return;

  const focusOffset = (focus) => {
    const score = [...String(focus)].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return {
      x: (score % 3 - 1) * 9,
      y: (Math.floor(score / 3) % 3 - 1) * 7,
      scale: 1 + (score % 2) * 0.008,
    };
  };

  function parseHostVariables(host) {
    if (!host?.dataset.variableValues) return null;
    try {
      return JSON.parse(host.dataset.variableValues);
    } catch (error) {
      console.warn(`[scene runtime] invalid variables for ${host.dataset.compositionId}: ${error.message}`);
      return null;
    }
  }

  function buildSceneTimeline(scope, variables) {
    const innerRoot = scope.matches("[data-composition-id^='scene-']") && !scope.classList.contains("scene-host")
      ? scope
      : scope.querySelector("[data-composition-id^='scene-']");
    const sceneDuration = Number(variables?.sceneDuration || innerRoot?.dataset.duration || 1);
    const cues = JSON.parse(variables?.cuesJson || "[]");
    if (innerRoot) innerRoot.dataset.duration = String(sceneDuration);

    const frame = scope.querySelector(".camera-frame");
    let world = frame?.querySelector(":scope > .camera-world");
    if (frame && !world) {
      world = document.createElement("div");
      world.className = "camera-world";
      while (frame.firstChild) world.appendChild(frame.firstChild);
      frame.appendChild(world);
    }
    if (world) world.setAttribute("data-layout-allow-overflow", "");

    const timeline = gsap.timeline({
      paused: true,
      defaults: { ease: "power2.out", overwrite: "auto" },
    });

    const entranceTargets = scope.querySelectorAll("[data-animate]");
    if (entranceTargets.length) {
      timeline.from(entranceTargets, {
        opacity: 0,
        y: 26,
        duration: 0.52,
        stagger: { amount: 0.22, from: "start" },
        ease: "power3.out",
      }, 0);
    }

    const actionElements = [...scope.querySelectorAll("[data-cue-action]")];
    const inactiveOpacity = 0.52;
    const targetForAction = (action) => actionElements
      .find((element) => element.dataset.cueAction.split(/\s+/u).includes(action));

    for (const cue of cues) {
      const target = targetForAction(cue.visual.action);
      if (!target) {
        console.warn(`[scene cue] missing visual action target: ${cue.id} / ${cue.visual.action}`);
        continue;
      }
      const at = Number(cue.localStart || 0);
      const emphasisDuration = Math.min(0.46, Math.max(0.24, cue.duration * 0.08));
      timeline.set(actionElements, {
        outlineWidth: 0,
        outlineStyle: "solid",
        outlineColor: "#EB5E28",
      }, at);
      timeline.to(actionElements, {
        opacity: inactiveOpacity,
        filter: "saturate(0.42)",
        duration: emphasisDuration,
        ease: "power2.out",
      }, at);
      timeline.fromTo(target,
        { opacity: inactiveOpacity, y: 12, scale: 0.988 },
        {
          opacity: 1,
          filter: "saturate(1)",
          outlineWidth: 3,
          outlineOffset: 6,
          y: 0,
          scale: 1,
          duration: emphasisDuration,
          ease: "power2.out",
          immediateRender: false,
        },
        at,
      );
      if (world) {
        timeline.to(world, {
          ...focusOffset(cue.visual.focus),
          duration: Math.min(0.5, emphasisDuration + 0.08),
          ease: "power2.inOut",
        }, at);
      }
    }
    const finalCueEnd = Number(cues.at(-1)?.localEnd || sceneDuration);
    timeline.to(actionElements, {
      opacity: 1,
      filter: "saturate(1)",
      outlineWidth: 0,
      duration: 0.18,
      ease: "power2.out",
    }, finalCueEnd);

    const ambient = scope.querySelector(".finite-ambient");
    if (ambient) {
      const repeatCount = Math.max(1, Math.floor(sceneDuration / 14));
      timeline.fromTo(ambient,
        { x: -7, opacity: 0.34 },
        { x: 7, opacity: 0.5, duration: 7, ease: "sine.inOut", repeat: repeatCount, yoyo: true },
        0,
      );
    }
    return { timeline, innerRoot };
  }

  window.__timelines = window.__timelines || {};
  const hosts = [...document.querySelectorAll(".scene-host[data-composition-id]")];
  if (hosts.length) {
    for (const host of hosts) {
      const variables = parseHostVariables(host);
      const { timeline, innerRoot } = buildSceneTimeline(host, variables);
      window.__timelines[host.dataset.compositionId] = timeline;
      if (innerRoot?.dataset.compositionId) {
        window.__timelines[innerRoot.dataset.compositionId] = timeline;
      }
    }
    return;
  }

  const root = document.querySelector("[data-composition-id]");
  if (!root) return;
  const variables = window.__hyperframes?.getVariables?.() ?? {};
  const { timeline } = buildSceneTimeline(root, variables);
  window.__timelines[root.dataset.compositionId] = timeline;
})();
