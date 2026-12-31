# Surface Features / תצורות פני השטח

## Tools

### `moon_features_game.html`
Interactive identification game for lunar surface features. Players select a game mode and difficulty level, then identify 10 random features shown on a zoomable moon map.

**Game Modes:**
- **Type the Name** — Type feature names with fuzzy spelling support (Soundex + edit distance tolerates typos, up to 4 letters in 10; a name closer to another feature is wrong)
- **Multiple Choice** — Select the correct answer from 4 options

**Difficulty Levels:**
- **Easy** — 25 major features (maria, iconic craters visible to naked eye)
- **Medium** — 75 features (easy + well-known amateur astronomy targets)
- **Hard** — All 128 features (complete catalog including obscure craters)

**Features:**
- Dual canvas view: zoomable main map + detail zoom panel (160×160px)
- Canvas controls: scroll wheel zoom, drag pan, +/− buttons, reset view
- Adjustable highlight circle size
- Name autocomplete with hints while typing
- Dark/light mode (uses both moon images automatically)
- Full bilingual interface (Hebrew/English toggle)
- Score tracking across difficulty levels
- Mobile-friendly responsive design

**Data source:** `moon_features.csv` (128 features with pixel coordinates, names, and difficulty classification from LRO imagery)

**Usage:** Open in browser: `moon_features_game.html`

---

### `crater_size.py`
Python script that calculates lunar crater dimensions using Pi-group scaling laws. Models the formation process by computing both transient and final crater diameters based on impactor size, velocity, impact angle, and material densities. Includes example calculation for Tycho crater formation.

**Usage:**
```bash
python crater_size.py
```

### `crater_size_sim.html`
Interactive lunar crater simulator with real-time visualization. Features:
- Canvas-based visualization of impact crater formation
- Adjustable parameters: impactor size, velocity, impact angle
- Live calculation and display of transient and final crater diameters
- Dark/light theme toggle
- Bilingual interface (English/Hebrew)
- Mobile-friendly responsive design
- Crosshair targeting and animated impact visualization

Open in browser: `crater_size_sim.html`

---

**GitHub:** https://github.com/astroganti/lookTowardHeaven

### Things worth knowing before editing `crater_size_sim.html`

- **The canvas needs `width: 100%` in CSS.** `fitCanvasDPR` writes `c.width`
  from `clientWidth`; with no CSS width that write shrinks the element, which
  shrinks `clientWidth` on the next re-fit — a ratchet that parked the canvas at
  a fixed 306×306 at every viewport size, desktop included. `aspect-ratio: 1/1`
  keeps it square and `max-width: min(100%, 72vh)` caps it; capping the *height*
  instead leaves the element non-square over a square backing store and squashes
  the drawing.
- **Transient → final is a two-branch law** (Collins, Melosh & Marcus 2005):
  `1.25·D_tc` while the crater is simple, `1.17·D_tc^1.13 / Dc^0.13` once it is
  complex, with the simple-to-complex transition `Dc` = 3.2 km on Earth and
  ~18.7 km on the Moon. The old flat `1.20 ×` was the simple rule applied to
  everything and made Chicxulub 89.6 km against a real ~180 km. `finalDiameter()`
  takes the larger of the two branches: the published pair is discontinuous at
  the switch (the complex branch lands ~1.7 km *below* the simple one at the
  Moon's transition) and a readout that jumps downwards as the impactor grows
  reads as a bug. All four presets sit far from that band.
- **Final depth** comes from measured craters: Moon (Pike 1977)
  `min(0.196·D^1.01, 1.044·D^0.301)`, Earth `min(0.2·D, 0.4·D^0.3)`, D in km. The old
  rule made large craters about twice too deep.
- The central-peak test in the cross-section view uses the same `Dc`, so the
  drawing and the arithmetic cannot disagree about what "complex" means.
- **Presets carry the measured crater diameter** (`real`), shown as its own row.
  A scaling law is worth a few tens of percent and the impactor size is itself
  inferred from the crater — the point is the agreement, not the digits.
- Theming is `body.dark` with `:root` holding the light values, like the rest of
  the repo; it used to be a `data-theme` attribute with the dark values in
  `:root`.

### Things worth knowing before editing `moon_features_game.html`

- **The feature list is embedded as well as fetched.** Over http the CSV
  (`moon_features.csv`) is the live source; from `file://` the fetch is
  CORS-blocked and the browser logs a red console error *before* any catch can
  run, so the page checks `location.protocol` and goes straight to the embedded
  copy. Keep the two in sync when the CSV changes.
- The zoom inset already relocates to the corner diagonally opposite the target,
  so it never covers the feature being asked about; its size is capped at a third
  of the shorter canvas side, because a fixed 160px was half the width of a
  322px phone canvas.

## `image_point_recorder_v3.html` — authoring tool, not a reader page

Load an image, click points on it, and export `id,x,y,value` as CSV — the exact
schema of `moon_features.csv`, which is how that file was made. Scroll to zoom,
drag to pan, click to record; the table on the right is editable and the CSV can
be re-imported to continue a session.

**Deliberately English-only, with no theme or language toggle.** It is not a
reader-facing page and should not be swept into the bilingual/dark-mode
conventions.

It used to be a bare fragment — no doctype, no `<html>`, no `<title>` — whose CSS
referenced sixteen custom properties (`--color-background-primary`,
`--font-sans`, `--border-radius-md` …) that it never defined, inherited from a
host design system. Opened on its own it ran in quirks mode and rendered
unstyled. It now carries its own document skeleton and a local palette defining
exactly those names; keep the two in step if the markup gains new variables.

