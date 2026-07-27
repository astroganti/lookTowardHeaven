# מופע משתנה / Changing Appearance

Interactive simulations explaining Moon phases and their daily rate of change.

## Files

| File | Description |
|------|-------------|
| `moon-phases.html` | Bilingual Hebrew/English simulation — the phase cycle (orbital view + moon face) |
| `daily-phase-change.html` | The Moon night to night — why the daily change is ~1% near new/full but ~11% near the quarters, and why the exact half and exact full moons are so hard to judge by eye |
| `moon-img.js` | Real Moon photo (LRO nearside mosaic, 500×500, NASA/GSFC/ASU — public domain) as a data URI; local copy of the asset in `../motionofthemoonduringthemonth/`, credit details in `01_beholdtheheavens/img/CREDITS.md` |

## What the simulation shows

Two synchronized panels:

1. **Orbital view** (right panel, top-down) — Moon orbiting Earth; Sun shown as a red circle at the middle-right edge with red rays spanning the full panel height; Moon dot is always left-half black / right-half white (Sun-facing side always lit); draggable Moon position
2. **Moon face** (left panel) — Large disc with correct terminator: right half lit when waxing, left half lit when waning; pure black/white rendering; phase name and illumination % below the disc

**Features:**
- Animated Moon orbit with play/pause and speed slider (×1–×10, default ×1)
- Drag the Moon on the orbital canvas to any position — face updates instantly
- 8 named phases detected and displayed (Hebrew & English)
- Phase banner: phase name + day in synodic cycle + illumination %
- Dark/light theme toggle
- Hebrew ↔ English language toggle (RTL/LTR)
- Mobile-friendly with touch drag support

## Physics

- Synodic month: 29.53 days
- Phase angle θ: 0 = New Moon, π = Full Moon
- Lit fraction = (1 − cos θ) / 2
- Terminator rendered as a semi-ellipse with x semi-axis = |cos θ| · R

## Things worth knowing before editing

- **The page opens dark**, like every other simulation in the repo. It was the
  one exception until July 2026 (no `dark` class on `<body>`, and the theme
  button's hardcoded label said so too).
- **A press only grabs the Moon on the Moon or on its orbit ring** — anywhere
  else is ignored. Before that, a tap meant to look at the diagram teleported
  the Moon to that angle. `grabsMoon()` mirrors `drawOrbital()`'s geometry
  (orbit 0.37W, Moon max(9, 0.044W)); keep the two in step.
- **The two caption lines are pinned to the canvas bottom**, and the disc radius
  is `min(0.40W, H/2 − 50)` so it cannot grow into them. Tied to the disc radius
  instead, the "%" line sat 4 px from the edge at 350 px and was clipped.
- The Moon's own label flips to the near side when the Moon is in the right-hand
  60% of the orbital panel — radially outward puts it straight onto the sunlight
  arrows.
- Light mode uses `--accent: #1a5fb4`; the dark-mode `#3498db` was 2.99:1 on the
  card fill.

---

## `daily-phase-change.html` — הירח מיום ליום / The Moon night to night

One bilingual page, four sections:

**① How much did the Moon change since yesterday?** A realistically-rendered Moon — the
**real LRO nearside photo** (`moon-img.js`) used as the albedo map (normalised by the
75th-percentile disc luminance, sampled slightly inward so the photo's dark edge never rings
the limb), with **Lommel–Seeliger** phase shading on top, so the full disc is flat-bright and
the terminator zone fades gradually; a procedural-maria fallback kicks in if the photo is
unavailable. Day slider (0–29.53), play, ±1-day steps, and a
"yesterday's terminator" ghost: the dashed line is last night's terminator and the tinted band
(blue = gained, orange = lost) is exactly the area that changed in one day — a hair near
new/full, a fat band near the quarters. Side readout: day, phase name, illuminated %, change
since yesterday (in %, e.g. "+8.7%"), and a 0–10.6%/day rate gauge with a verdict line. Below, a
month strip-chart: the cosine illumination curve with today/yesterday markers and the
yesterday→today slope segment, plus 29 daily-change bars (tiny at the ends, ~10.6 at the
quarters); drag to scrub. Both the strip and the main moon are scrubbable.

**② Why is the rate uneven?** The terminator marches across the Moon at a constant
~12.2°/day — but we see a sphere projected into a disc. Left: view over the pole — uniform
day-dots around the circle, the terminator-endpoint projected down onto an edge-on "disc" bar
where the same ticks crowd at the ends and spread in the middle. Right: the Earth-view disc
with the day-by-day terminator curves (bunched at the limbs), current-day strip highlighted,
with the +1.1% / +10.6% strip labels. Follows the main day slider (waxing/waning half shown).

**③ Finding the exact half.** First quarter = exactly 50% and a perfectly straight terminator.
A big draggable moon (30–70%) with realistic ↔ geometric view toggle and a "straightness
ruler" guide; verdict explains convex/concave. Guess-game: three moons at 52.5 / 50 / 47.5% —
the same ±2.5% difference as the full-moon quiz — **shuffled on every page load**; tap the
exact half. Explainers: the terminator zone is dim (grazing light, long shadows) so the
eye shifts the boundary inward — ~55–60% "feels" half, while a concave terminator reads as a
crescent instantly; and the Moon is within ±1% of 50% for only ~4.5 hours per cycle.

**④ Finding the exact full.** Three moons — waxing 97.5%, full 100%, waning 97.5%, shuffled
each load — tap the true full. Explainers: at 97% the missing strip hugs the limb, foreshortened
to ~6% of the radius ≈ under one arcminute on the real Moon (about the eye's resolution limit);
near full the daily rate is only ~1%; the Moon "looks full" for about two days, while the true
instant (opposition, ניגוד) is a computed calendar moment.

UI terminology: daily change is written as plain percent ("+8.7%", "10.6% ביממה") — not
"percentage points" — per Gadi's preference (2026-07-16).

**Verified numerically:** Δk day 0→1 = +1.13%; max rate π/29.53 = 10.64%/day at the
quarters; within 1% of full for ±0.94 day; within ±1% of half for ±2.26 h; dark sliver at
97.5% has max width 0.05 R ≈ 0.9′ on the sky. Standard conventions: Hebrew default / English
toggle, dark + light themes, adaptive `fitCanvasDPR` (taller re-fit for the strip / why-panel /
full-trio on narrow screens), pointer + touch, mobile-clean at 390 px and 360 px, attribution
footer, works from `file://`.
