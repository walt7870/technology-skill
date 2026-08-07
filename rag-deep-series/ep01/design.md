# Evidence Trace Lab

## Mood

Editorial evidence desk meets observability trace viewer: calm, precise, tactile, and analytical. The viewer follows one identifiable question and one identifiable evidence fragment through the system.

## Palette

- Canvas: `#FFFCF2`
- Primary ink: `#252422`
- Secondary ink: `#403D39`
- Muted structure: `#CCC5B9`
- Active evidence: `#EB5E28`
- Accessible evidence text: `#C64F22`（仅用于小字号文字；边框、轨道和大字号证据仍使用 Active evidence）

除上述小字号无障碍色外，不增加其他十六进制颜色。该色由 Active evidence 加深，用于满足浅色画布上的 WCAG AA 对比度；透明度变体仍可使用。

## Typography

- Chinese narration labels and headings: `PingFang SC`, fallback `Microsoft YaHei`, sans-serif.
- Trace IDs, code, vectors and metadata: `SF Mono`, fallback `Menlo`, monospace.
- Headlines use 760–900 weight; body uses 350–450; code uses 500–650.
- Headline 64–104px; body 28–38px; labels 20–24px; captions 34–42px.

## Geometry

- Corners: 0–6px. Evidence chips may use 6px; primary panels stay square.
- Structural lines: 2–4px.
- No soft dashboard card grid. Use rails, document sheets, trace lanes and bounded evidence windows.

## Motion

- Primary motion: evidence moves along fixed rails; camera focus follows it.
- Entrances are confident and brief; holds are long enough to read.
- One shared ambient drift or paper-grain movement per scene.
- Primary transition: editorial push, 0.35s, `power2.inOut`.
- Accent transition at failure injection: shutter, 0.28s, `power3.inOut`.

## Avoid

- No permanent left navigation.
- No neon, purple-blue gradients, glass cards, dashboard UI, code rain or decorative particles.
- No future node highlights before its narration Cue.
- No duplicated chapter list or one large static diagram lasting through multiple unrelated assertions.
