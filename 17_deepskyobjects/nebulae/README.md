# ערפיליות / Nebulae

## Files

| File | Description |
|------|-------------|
| `star-formation-nebula-to-cluster.html` | **Bilingual** (Hebrew default). Time-lapse: giant molecular cloud → star cluster → stellar winds clear the gas → exposed open cluster |

## `star-formation-nebula-to-cluster.html`

Answers the question **"why do so many nebulae have a (open) star cluster inside them?"**
— because the nebula and the cluster are two stages of the *same* event.

A deterministic time-lapse (0 → 8 Myr; every state is a pure function of `t`, so scrubbing
and gallery-jumps are exact):

1. A giant molecular cloud (gas particles) collapses and fragments into a whole **cluster** of stars at once.
2. The most massive (O/B) stars ignite and drive expanding **wind/radiation fronts**; the gas they reach glows as an **emission nebula** (H II region).
3. Swept gas detaches and coasts outward — carving a **cavity** and a bright **shell**, leaving pillars — and gas that drifts far enough is **dispersed**.
4. Within a few Myr the gas is gone and a bare **open cluster** remains.

**Controls & readouts:** play / scrub time; sliders for *number of massive stars*
(more → clears faster), *cloud mass*, and *star-formation efficiency*; live gas-remaining
bar; stage label + EMBEDDED / EMERGING / EXPOSED badge.

**Real-object gallery** (click to jump to that stage): Orion Nebula / Trapezium
(embedded) → Eagle Nebula / Pillars (eroding) → Rosette / NGC 2244 (central cavity blown
clear) → Pleiades (gas gone, exposed cluster).

Model notes: schematic; the front expands as `R = A·(t−T_ign)^0.7` and swept gas coasts a
fixed distance before dispersing (gives a gradual, realistic cavity-and-shell rather than
an all-at-once cliff). Emphasises that these are always young **open** clusters — never
gas-free globulars. Cross-links to `../clusters/openclusters/open-cluster-age.html`.
Dark + light (print) themes, adaptive `fitCanvasDPR`, mobile-ready.

## Things worth knowing before editing

- **Only redraw while the model moves.** The rAF loop used to call `frame()`
  unconditionally, so a paused page repainted 60×/s — each frame ~230 gas blobs
  (1–2 radial gradients apiece) plus the stars, with nothing changing. Every other
  entry point (`onTime` / `onParam` / `jumpToStage` / `resetTime` / `applyLang`)
  already calls `frame()`, so the loop only needs to while `playing`.
- **The gas bar's fill is pinned with a PHYSICAL `right:0`, so its marker must be
  physical too.** It was `border-inline-start`, which in RTL put the accent line on
  the bar's outer edge instead of on the fill boundary — correct in English, wrong
  in Hebrew.
- `draw()` scales the whole scene with `ctx.scale(sx,sy)`, so there is no
  design-pixel hazard here — geometry can stay in the 760×520 design frame.
- **The gallery→stage mapping is exact and worth preserving**: the four cards land
  at 100% / 62.2% / 30.4% / 0% gas remaining, i.e. stages 0/1/2/3, and the stage
  sequence over 0–8 Myr is monotonic. `jumpToStage` resets the three parameter
  sliders first so the preset times land where they should.
- The readout reports ~58 stars while the prose says "hundreds at once" — the
  population is deliberately thinned for legibility, not a bug.
