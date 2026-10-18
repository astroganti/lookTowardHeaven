# Chapter 12: Far Beyond the Sun / הרחק מעבר לשמש

Deep space observations beyond our solar system — the scale of interstellar
distances and how we measure them.

## Contents

- Stellar distances
- Star clusters
- Nebulae
- Galaxies

## Simulations

| File | Description |
|------|-------------|
| `beyond-the-sun.html` | **הרחק מעבר לשמש — מסע אל הכוכב הקרוב** / Far Beyond the Sun — a journey to the nearest star. Two modes: **(1) Light journey** — an animated beam of light leaving the Sun, with a clock showing real light-travel time (8 min to Earth, ~4 h to Neptune, ~23 h to Voyager 1, **4.24 years to Proxima Centauri**); a logarithmic track shows every milestone while a linear bar collapses the whole solar system to a dot at the far left. Drag the light dot to scrub. **(2) Scale model** — shrink the Sun to a chosen size (sand grain / marble / basketball / house) and every size and distance scales together (e.g. a 1 cm Sun ⇒ Earth ~1 m away, Proxima ~288 km away), with a size comparison, a log distance ruler, and a real-vs-model table. Analytic, bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **There is no parallax mode.** This README and the CLAUDE.md table used to
  describe a third tab that defines the parsec from Earth's annual baseline. It
  was planned but never built — the first commit's own message says "light
  journey + scale model" — and the leftover `m3*` strings were removed in the
  July 2026 audit. **The parsec is therefore not covered anywhere in ch12**; if
  that content is wanted it has to be written, not restored.
- **Both canvases are re-fitted taller below 620px** (`fitAll` → `refitTall`).
  Every position in `drawJourney`/`drawScale` is a fraction of the live
  `dataset.lw/lh`; nothing may be expressed in design pixels. Before the audit
  the fixed `barY=185` put the entire linear bar — the "solar system is one
  dot" punchline — outside a 353×109 phone canvas.
- `jGeom()` is shared by the drawing and the drag mapping. If you change the
  padding, change it there only, or scrubbing stops matching the axis.
- Milestone names are drawn by `pri` with a per-row collision test, so a narrow
  axis silently drops crowded inner-planet labels (the tick always stays). At
  1280px Hebrew drops "חמה" because "כדור הארץ" is wider than "Earth".
- Numbers verified against first principles: 499.005 light-seconds per AU
  (exact 499.0048), Proxima 268,553 AU = 4.2465 ly, 63,241 AU per ly, and the
  1 cm-Sun model's 288 km to Proxima (computed 288.7).
