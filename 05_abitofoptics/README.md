# Chapter 5: A Bit of Optics

Optical principles for understanding telescopes and atmospheric effects.

## Contents

- Light and refraction
- Lens systems
- Telescope optics
- Atmospheric refraction

## Simulations

### `sky-optics.html`
**אופטיקה של שמיים — five wave phenomena.** One card per phenomenon: reflection
(diffuse, off the Moon's rough surface), refraction (a star's apparent vs true
position through air layers), dispersion (prism → spectrum, with the rainbow droplet
as the atmospheric case), diffraction (animated plane waves through a slit becoming
circular ones) and interference (a live per-pixel two-source field). The first three
are static SVG, the last two are canvas animations; every diagram has a fullscreen
button, and a layout toggle switches between one and two columns.

Bilingual (Hebrew RTL primary / English), dark + light themes, adaptive HiDPI
canvases, mobile-verified at 390/360 px.

**Things that bite in this page's shape, fixed July 2026 — worth knowing before editing:**
- **Canvas labels are fixed-px but their positions scale with the canvas** (`×k`).
  On a phone a label keeps its full width while its anchor slides inward, so
  "גלים מישוריים (מקבילים)" lost its left 33 px off the canvas. All centred canvas
  labels go through `centreText()`, which clamps them inside the canvas.
- **SVG `text-anchor: start` anchors on the RIGHT under `dir="rtl"`**, so a label
  positioned in English jumps to the other side of its `x` in Hebrew. That hid the
  dispersion colour names under their own arrowheads and ran "(מיקום אמיתי)" through
  the ★ glyph. The `.d-tag` class (`direction: ltr; text-anchor: start`) pins those
  edge labels to the same side in both languages — bidi still lays the Hebrew run RTL.
- **Literal `stroke="white"` is invisible in light mode.** The dispersion panel's
  incoming beam — the one ray the section is about — vanished on the `#eef2f7`
  diagram background. It is now themed (`.d-beam` / `.d-beamC` / `.d-beamF`):
  silver-on-light, white-on-dark.
- **An 800-unit SVG in a 328 px phone renders 12-unit labels at ~5 px.** Below 680 px
  the diagrams keep a 560 px minimum and pan inside `.dw` (`overflow-x: auto`). This
  requires the grid tracks to be `minmax(0, 1fr)` — a bare `1fr` is sized by its
  widest item and would drag the whole document into horizontal overflow.

### `polarization.html`
Light polarization simulation.

### Things worth knowing before editing `polarization.html`

- **Demo 1 must not scale the transmitted wave by cos(θ).** The input is
  unpolarized, so half gets through at every filter angle — which is exactly
  what the caption says in both languages. The amplitude used to be
  `amp·|cos(angle)|`, so at 90° the wave flattened and the picture argued the
  opposite of the text. Only the oscillation *direction* follows the filter.
  (Malus's law, `cos²θ`, belongs to demo 2, where the input *is* polarized.)
- **Both hand-drawn scenes are sized from the canvas box**, not from the design
  box. At 390 px the wave canvas is 350×131 against an 800×280 design and the
  nav canvas 316×116 against 600×220; the fan of unpolarized waves used to be
  drawn above the top edge, the labels landed on the polarizer, and the sky-dome
  arrows sprawled outside the dome. The wave height is capped to the box, the
  dome's contents are measured off the dome radius, and the crystal captions are
  clamped inside the edges.
- **Light always travels left to right; only its oscillation turns** (December
  2026). `drawLight()` and `drawFilter()` use one slanted projection. Before, the
  whole wave was rotated in the picture plane, so at 90° the light left straight
  up. The slanted view makes one direction (about 107°) look flat, so the small
  head-on circles (`drawHeadOn()`) carry the true direction and size.
- **In the three-filter demo each stretch shows the light that has left the filter
  before it.** It used to be one filter ahead: the light turned before it reached
  the middle filter.
- The lines in the sky dome are drawn **across the direction to the hidden Sun**,
  not around the dome's centre.
- The dome is drawn as the **upper** half circle, so the polarization arrows are
  spread over 18°–158° only. The old −140°…140° spread put half of them below
  the dome's base line.

