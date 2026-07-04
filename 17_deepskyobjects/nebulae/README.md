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
