# Compact (smartphone) mode

**Status: contract frozen after the pilot (2026-10-09); roll-out in batches of three.**
Progress is tracked in the untracked `_mobile_compact/PLAN.md`. Since 2026-10-11 compact is the
**default on phones** (viewport ≤ 720px) for every converted page; the full layout is offered as
"תצוגה מתקדמת / Advanced view" in the ⋯ sheet, and a 📱 "תצוגה פשוטה / Simple view" button leads back.

One screen, no scrolling: title bar · [section tabs] · stage · readout · dock.
Everything else on the page stays reachable behind **ℹ️** (the rest of the page, in a
full-screen sheet) and **⋯** (secondary controls, language, theme, back to full layout).

## Sideways (landscape) layout
A phone held sideways (`orientation: landscape` and height ≤ 500px) gets a second arrangement
from the same markup: the stage takes the start of the row at full height, and bar, tabs,
readout and dock stack in a ~300px column beside it. Several stage blocks sit side by side
instead of stacked. Nothing is needed per page for this to *work*; to make it *good*:

- **`<body … data-c-landscape>`** marks a page whose picture is wide, or that has two pictures
  which fit better side by side. It adds a ⛶ button to the title bar: fullscreen + orientation
  lock to landscape (the browser bars otherwise eat a third of a sideways screen). Where the
  browser refuses either (iPhone), turning the phone by hand still gives the layout.
- **Pages with a `refitTall` narrow-screen aspect** must apply it whenever compact is active, not
  only under 620px: `if (innerWidth < 620 || document.documentElement.classList.contains('compact'))`.
  A sideways phone is 780px wide but its stage is nearly square, so the wide design aspect leaves
  half the stage empty (beyond-the-sun went from 491×153 to 491×305).
- The side column is narrow: tune it in the page's `<style>` inside
  `@media (orientation:landscape) and (max-height:500px) { html.compact … }` — one-column control
  grids, tighter line-height, 40px preset buttons, `white-space:normal` on one-line readouts.
- `compact.css` is linked **after** the page `<style>`, so a page rule that overrides a shell rule of
  equal specificity loses — add `body` to the selector (`html.compact body .lthc-stage { … }`).
  moon-monthly-motion uses this to keep its square wheel and wide strip stacked when sideways.
- The harness checks 780×360 (fullscreen) strictly; at 780×300 (browser bars showing) the side
  column is allowed to scroll.

## Files
- `shared/compact.css` — every rule scoped under `html.compact` (only the 📱 entry button is not)
- `shared/compact.js` — activation, shell, tabs, sheets, stage sizing
- `tools/compact-check.mjs` — the check harness

## Turning it on
`?compact=1` / `?compact=0` in the URL (remembered in `localStorage['lth-compact']`), the
📱 button the full layout shows on a narrow viewport, or "full layout" in the ⋯ sheet.
`DEFAULT` at the top of `compact.js` is `'auto'` (compact whenever the viewport is ≤ 720px
wide; a stored choice wins); `'off'` would make it opt-in again.

## Converting a page
1. In `<head>`, after the page `<style>`: `<link rel="stylesheet" href="../../shared/compact.css?v=9">`
2. After all page markup and **immediately before the page's own `<script>`**:
   `<script src="../../shared/compact.js?v=10"></script>` (plain blocking script — the shell
   must exist before the page first measures its canvases). Paths are relative; adjust the
   `../` depth. Use the `?v=` the other pages use now (css 9, js 10 as of December 2026), and bump it on every page when a shared file changes.
3. Tag the markup:

| Attribute | Where it goes |
|---|---|
| `data-c="stage"` | the main view. Several stage blocks stack and share the height |
| `data-c="readout"` | live values, directly under the stage |
| `data-c="dock"` | primary controls, always visible (aim for ≤ 3 rows) |
| `data-c="more"` | secondary controls → ⋯ sheet |
| `data-c="sys"` | joins language / theme at the bottom of the ⋯ sheet |
| `data-c="keep"` | a top-level overlay (e.g. a 9:16 reel stage) that must stay a child of `<body>` instead of going into the ℹ️ sheet; hide the shell while it is up (`html.compact body.reel .lthc-shell, … .lthc-sheet { display:none }`) |
| *(untagged)* | stays in the page → ℹ️ sheet |
| `data-c-tab="id" data-label-he="…" data-label-en="…"` | a section that becomes a tab; tagged blocks inside it show only while that tab is active, untagged content shows in ℹ️ for that tab only |

   `h1` moves to the title bar; `#langBtn` and `#themeBtn` (or `#modeBtn`) move to the ⋯ sheet.
   A `<canvas>` may be tagged `stage` directly — compact.js wraps it in a `.lthc-cw` holder
   (the page's own `.cw canvas` rule no longer reaches it; the shell gives it `width:100%`).
   A short explanation that fits may be tagged `readout` so the screen is not half empty
   (sporadic); if the harness then reports a squeezed stage, leave it for the ℹ️ sheet.
4. Page-specific polish goes in the page's own `<style>` under `html.compact …`
   (tagged blocks are **moved** into `.lthc-stage / .lthc-readout / .lthc-dock / .lthc-more`,
   so ancestor-based selectors stop matching them — class and id selectors keep working).
5. `node tools/compact-check.mjs --shots <dir>` — runs every tagged page at 360×640,
   360×780, 390×750: no scrolling, nothing outside the viewport, no clipped rows, every
   stage canvas visible and undistorted, touch targets ≥ 40px, sheets open, language and
   theme switch, no console errors, and the **full layout geometry identical to `main`**.
   The full-layout baseline is `main`; `BASE_REF=<commit>` compares with another commit instead
   (e.g. the one before the current batch, once `main` lags behind deliberate page changes).

## Requirements on the page
- A `resize` listener that re-fits every canvas with the adaptive `fitCanvasDPR` and redraws
  (compact.js sizes the stage by capping the width of each canvas's **parent** and
  dispatching `resize`).
- Draw and hit-test code parametric on `dataset.lw/lh`.
- Theme variables switched by a class on `<body>` (`--bg`, `--text`, `--accent`, and either
  `--sec-bg/--sec-bdr` or `--card-bg/--card-bdr`).

## Gotchas hit in the pilot
- Shell colour variables must be declared on `body`, not `html` — pages set their dark
  palette with `body.dark`, so at `html` level the light values win (white dock in dark mode).
- A block with a row-direction `flex: 1 1 210px` dropped into the ⋯ sheet (a column flexbox)
  turns that basis into a 210px **height**; the sheet forces `flex: 0 0 auto` on its children.
- Tagged blocks outside every tab are shown on all tabs — librations keeps the Moon, the meters and
  the dock global and makes only the two geometry diagrams tabs. A page with its own mode switch
  listens for the `lthc:tab` event (beyond-the-sun).
- English labels are longer: a button row that fits in Hebrew overflows in English — let it wrap.
- A page with hardcoded colours (double-stars) must define the shell's variables itself:
  `html.compact body { --bg; --text; --accent; --btn-txt; --sec-bg; --sec-bdr }` plus the other theme.
- Visibility the page toggles on a wrapper (`#orbitWrap.style.display`) no longer reaches blocks
  that were moved out of it: mirror it as a class on `<body>`, hide with `html.compact body.x …`,
  and call `LTHCompact.fit()` afterwards.
- A long row of choice chips: one line with `overflow-x:auto` (the harness skips scrollers)
  costs 44px; wrapping it costs two or three rows of stage.
- A page whose language/theme buttons have other ids (crater_size_sim: `#btnLang`, `#btnTheme`) tags
  them `data-c="sys"`. A page with no `h1` gets a compact-only one: `<h1 class="c-title">` with
  `.c-title{display:none} html.compact .c-title{display:block}`.
- A page with its own theme-variable names (`--bg-color`, `--border-color`…) maps them onto the
  shell's on `html.compact body` (crater_size_sim).
- A range input is inline-block: in a dock row it adds a line-box gap under itself — `display:block`.
- A row of small gauges that only make sense side by side (saros's three cycle dials) marks each
  canvas `data-c-small`: the harness then accepts 90px instead of 150px.
- A strip chart whose CSS pins its height (`height:90px`, width fluid) is marked `data-c-strip`: the
  stage fit leaves it at full width and scales only the other canvases (narrowing a fixed-height
  strip gains no height; saros_solar's map shrank to 91px wide chasing it).
- Custom-styled sliders (`-webkit-appearance:none` with a thin track) need the shell's
  `min-height` reset or they render as a thick slab.
- A two-column control row (`#controls`) with a header button tagged `dock` next to it: the header
  button lands outside the row and can never share a line with it — `#controls{display:contents}`
  in compact flattens both into the dock (retrograde-inner-planet's planet switch + "next retrograde").
- Back · play · forward that live in different blocks (bigdipperclock): make the step group
  `display:contents` and set `order` per direction (`html[dir=rtl].compact …` reverses back/forward).
- A readout line whose text length changes (dates, phase names, distances crossing 100) must not
  wrap into a second line on some values only — the height change jolts the stage. Give each item
  its own line, `nowrap`, or a fixed `height` in `em` (mars-earth-distance, the retrograde pages).
- The active tab is painted `--accent` with `--btn-txt` text. Pages whose dark `--btn-txt` is light
  and whose accent is a light blue (the ch14/extra-material family: `#eaf2ff` on `#54a8ff`, ~2:1) need
  `html.compact body.dark .lthc-tab.lthc-on{ color:#0b1220 }` (or the page's `--btn-on-txt`).
- A row of choice cards built by script (gallery, presets, routes): one scrolling line, names only,
  and `scrollIntoView({block:'nearest', inline:'nearest'})` on the active one when it changes.
- A play button that drives one slider (seasonal-asterisms: "play the year" → date, "play the night" →
  time) can sit at the end of that slider's row as a bare ▶/⏸: the page script moves it there once
  at init when compact (`slider.after(btn)`), which saves the separate button row.
- A flex row whose items have scrolling children (a preset strip inside a `.lat-bar`) still reports the
  children's full min-content width: give the row `min-width:0` or it pushes past the dock (sky-rotation).
- Long readout lines are measured sideways too — the side column is ~290px, narrower than a portrait
  phone; short compact strings (`xxxS`) have to fit there, not only at 360px.
- A page with two language buttons (`.lang-btn` EN / עברית) tags their wrapper `data-c="sys"` and hides
  the active one in compact, so the ⋯ sheet shows a single toggle (rainbow-geometry).
- Pages whose strings are "עברית | English" pairs (fusion_and_structure) strip them to one language in
  compact inside the page's `getText` — tabs, title bar and readout have no room for both.
- A page whose scenes are drawn parametrically (behold-the-heavens: the reel renders them at 9:16) can give its
  stage canvas the stage's own height on an upright phone instead of the wide design strip: after `fitCanvasDPR`,
  set `lh = clamp(stage height, lw, 1.78·lw)` when `html.compact` and `innerHeight > innerWidth`. Layouts that
  place things by fractions of the height (a default hand position) should anchor to the centre in design
  proportions so the extra height only adds sky (hand-measure).
- `data-c-tab` can sit on a tagged stage block itself (nightfall's two `.cw`), which keeps the readout and the
  ⋯ controls global instead of splitting them per tab.
- A transient status message (`showStatus` for 5 s) inside the dock changes the dock's height: move it into the
  readout in compact and swap it for a line of fixed height (`:has(#searchStatus[style*=inline])`).
- A back · play · forward trio that only fits upright can still break sideways (≈290px column): let its two
  side labels wrap inside their buttons there (`max-width` + `white-space:normal`) rather than lose the order.
- A stage block that is not a canvas — a Leaflet map (follow-the-sun) or a scrolling table (real-pass-simulator's
  pass list, marked `data-c-panel`) — needs `flex:1 1 auto; min-height:0; max-height:100%; align-self:stretch`
  (sideways the stage is a row with `align-items:center`, which collapses a `height:auto` map to 2px). The
  harness accepts `.leaflet-container` and `[data-c-panel]` in place of a canvas and ignores Leaflet's own
  clipped tiles. A Leaflet page calls `map.invalidateSize()` in its resize listener.
- A picker tab (a list of passes) can hand over to the view tab with `LTHCompact.showTab(id)` when an item is
  chosen, and the page can open on the view tab the same way at init.
- A readout table that is too tall for the phone (twilight, sunrise-sunset-eot) gets a compact-only twin —
  `<div class="c-read" data-c="readout">` hidden in the full layout and filled in the same function that fills
  the table — with the two or three values that matter, in fixed-height lines.
- Wide charts that get a tab of their own can take more of the stage's height on an upright phone
  (`fillStage(id, maxAspect)` after `refitTall`) when their drawing is parametric on `lh`.
- Full-screen overlays a page shows before play (mode / difficulty / game-over screens, moon_features_game)
  are tagged `keep`; they cover the shell while up.
- The harness turns CSS animations off before comparing the full layout with the baseline (entrance
  animations made the comparison depend on timing). A page that shuffles its content on load
  (greek_letters_games' answer cards) can still differ between two loads of the same file.
- The harness's theme check watches the class of both `<body>` and `<html>` (constellationsquiz themes `<html>`).
- A game whose start screen covers everything declares the clicks that start a game on `<body>`:
  `data-c-start="#modeMultipleOption, #difficultyEasyOption"`; the harness runs them before checking.
