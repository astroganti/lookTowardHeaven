# Extra Material / חומר נוסף (not a book chapter)

**Not part of the book.** This chapter is a home for interactive simulations on
subjects that fall outside the book's chapters — topics worth exploring that
didn't fit the manuscript, experiments, and standalone demos.

Simulations here follow the same conventions as the rest of the repository:
bilingual (Hebrew primary, English toggle), framework-free HTML5 Canvas, dark
(screen) and light (print) themes, HiDPI canvases, and an attribution footer.

## Simulations

| File | Description |
|------|-------------|
| `moon-trajectories.html` | **מסלולים אל הירח** / Trajectories to the Moon. An animated top-down view of the Earth–Moon system that flies five real classes of transfer, ordered from fast-and-expensive to slow-and-economical, with the spacecraft’s heading & speed arrow, range rings, and an auto-adapting scale: **(1) direct** (Luna 2, 1959; the rejected Apollo "Direct Ascent / Nova" concept) — ~38 hours, highest energy; **(2) Apollo free-return** (Apollo 11, 1969) — ~3 days, with the dashed free-return abort path that saved Apollo 13; **(3) phasing / apogee-raising loops** (Beresheet, Israel 2019 · Chandrayaan-3, 2023) — ~6 weeks, small cheap launcher; **(4) low-energy ballistic / weak-stability-boundary transfer** (Hiten 1991 · GRAIL 2011 · CAPSTONE 2022) — ~3–4.5 months, out to the ~1.5M-km Sun-Earth L1 region for a near-free ballistic capture; **(5) low-thrust ion spiral** (SMART-1, 2003–04) — ~13.5 months, least propellant. A transit-time-vs-propellant trade chart plots all five (the core lesson: the longer you allow, the less fuel you need), and a data panel gives the example mission, duration, fuel/energy, and pros/cons. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI, play/speed controls. |
| `interplanetary-transfer.html` | **מסלולי מעבר וחלונות שיגור** / Transfer Orbits & Launch Windows. The "standard" interplanetary route — a single-burn **Hohmann transfer**: an ellipse around the Sun whose perihelion sits on Earth's orbit and whose **aphelion just reaches the target planet's orbit**, timed so the planet is waiting there. A top-down heliocentric orrery (auto-scaling) for **Mars and Jupiter** shows Sun-to-Earth & Sun-to-planet lines and the **phase-angle wedge** between them; a spacecraft launches every time that angle returns to the required value (Mars 44°, Jupiter 97° — the wedge flashes green), climbs the ellipse (solid = flown, dashed = remaining), and meets the planet at the far point. Demonstrates the **launch window** recurring once per **synodic period** — Mars every ~780 d (26 mo ≈ "once in 2 years"), Jupiter every ~399 d (13 mo) — and that, because the trip to Jupiter (2.7 yr) outlasts its window, **several craft are in flight at once**. Data panel: target distance, transfer time (259 d / 2.7 yr), phase angle, launch-window spacing, injection Δv (+2.9 / +8.8 km/s). Exact Keplerian rendezvous. Bilingual, dark/light, mobile-friendly (adaptive canvas + portrait reflow). |

## Things worth knowing before editing

### moon-trajectories.html

- **The drawn paths are schematic; the quoted durations are the real missions'.**
  Integrating the actual drawn geometry gives very different times:

  | | drawn geometry | `META.days` (what the clock counts) |
  |---|---|---|
  | direct | 2.56 d | 1.6 d (= 38 h; Luna 2 left at 06:39:42 UT on 12 Sep 1959 and hit at 21:02 on the 13th) |
  | apollo | 4.98 d | 3.17 d (= 76 h, Apollo 11) |
  | phasing | 17.2 d | 45 d |
  | wsb | 90.3 d | 130 d |
  | ion | 107 d | 410 d |

  The clock is `prog × META.days`, and `prog` is normalised to the *integrated*
  time along the path, so the shape of the time evolution stays physical — it is
  only rescaled. Don't "fix" the geometry to match the durations, and don't
  match `META` to the geometry: the numbers in the panel are the real missions'.
  Keep `META.direct.days` consistent with the panel text — 1.5 made the clock
  read "36 שעות" beside a panel then saying "כ-34 שעות".
- **Range-ring labels need a diagonal and a collision test.** Pinned at `cx+4`
  they formed a vertical column just right of Earth that ran across the
  trajectory and into the Moon label on a phone. Below 430px the ring set itself
  is thinned so every ring drawn also gets a label.

### interplanetary-transfer.html

- **Never pass a raw accumulated angle to `c.arc`'s anticlockwise flag.**
  `eAng`/`pAng` grow without bound; `eAng>pAng` latched true once Earth overtook
  the planet at t≈0.26 yr, and the phase wedge — the page's whole teaching
  device — then drew `360−lead` forever after (315.7° instead of 44.3° at every
  Mars window but the first). Derive the lead modulo 2π and sweep that.
  For the same reason the label bisector must be `eAng + lead/2`, not
  `(eAng+pAng)/2`, which jumps 180° with the winding parity.
- **This canvas is a diagram, not a sky**, so it follows the theme and every ink
  needs a light-mode partner (`PAL`, `PLANETS[*].colL`). Before the July 2026
  audit the white print canvas showed orbit circles at 1.36:1 and the Sun at
  1.44:1 — the page was effectively dark-mode-only.
- Verified against an independent calculation: Mars 258.9 d / 44.3° / 779.8 d /
  +2.95 km/s, Jupiter 997.8 d / 97.1° / 398.9 d / +8.79 km/s — matching the
  44° / 26 mo / +2.9 and 97° / 13 mo / +8.8 the page quotes. The rendezvous is
  exact by construction: at `τ=Tt` the craft's angle and the planet's agree for
  any launch at `k·S`.
