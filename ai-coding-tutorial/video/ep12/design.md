# Design System

## Visual identity

- Mood: light editorial technical canvas, precise, calm, evidence-led.
- Canvas: 1920×1080, 30 fps, lower 124 px reserved for captions.
- Background: `#F2F0EA`; raised surface: `#F8F7F2`; evidence surface: `#172126`.
- Primary flow: `#287E79`; deep green: `#1D625E`; external system blue: `#4D72A8`.
- Current/attention: `#E7B64D`; exception/danger: `#B84A3A`.
- Structural gray-green: `#8EA19D`, `#49645F`, `#263B3E`.

## Typography

- Chinese display/body: local `HiraginoSansGB.ttc`, family `PF`.
- Technical labels/data/code: local `SFNSMono.ttf`, family `Mono`.
- Headlines 50–72 px, 900 weight; body/captions 28–34 px; labels 17–22 px.
- Use extreme weight contrast and tabular numerals for metrics. Do not substitute web UI font sizes.

## Layout and depth

- Persistent 300 px dark chapter rail; stage uses 70 px horizontal padding.
- Each scene contains background grid/ghost label, midground mechanism, foreground register and conclusion bars.
- Diagrams use dedicated connector channels. Images receive a restrained 1.0→1.035 camera push.
- Corners stay technical and restrained: 6–7 px. Shadows are offset evidence layers, not soft floating cards.

## Motion

- Medium editorial energy: build–breathe–resolve.
- Primary transition: horizontal push, 0.42 s, `power3.inOut`.
- Chapter transition: visual blur/focus handoff, 0.42 s around a 0.52 s digital-silence audio gap.
- Every scene has staggered entrances with varied direction, duration and easing; no arbitrary decorative SFX.
- Audio boundaries use digital silence and 12 ms fades; do not synthesize room noise.

## Do not

- No neon-on-dark default, gradient text, identical dashboard-card grids or decorative connector lines.
- No text smaller than 17 px, no connector through labels, no subtitles over technical labels.
- No static product ranking without version/date, no claims unsupported by official evidence.
