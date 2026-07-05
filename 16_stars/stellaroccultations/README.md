# התכסויות כוכבים / Stellar Occultations

## Files

| File | Description |
|------|-------------|
| `stellar-occultation-series.html` | **Bilingual** (Hebrew default). Why bright-star occultations come in multi-year series — the 18.61-yr regression of the lunar nodes |

## `stellar-occultation-series.html`

Answers: **why did the Moon occult Antares every month from 2023 to 2028 — and then
not at all until 2042?**

Only four 1st-magnitude stars lie within the Moon's reach of the ecliptic
(±5.145° inclination + ±1.22° parallax-and-radius reach ≈ ±6.4°):
**Aldebaran** (β −5.5°), **Antares** (−4.6°), **Spica** (−2.1°), **Regulus** (+0.5°) —
plus the **Pleiades (M45)** cluster (+4.1°). Pollux (+6.7°) misses by 0.3° and is
never occulted; Sirius, Betelgeuse, Vega, Arcturus are tens of degrees away.

Three synchronized views (drag the charts to scrub time; play runs the node
regression live):

1. **Occultation-zone band** — the Moon's inclined path (β = 5.145°·sin(λ−Ω)) with its
   ±1.22° reach band sweeping across the star field as the nodes (☊ ☋) regress
   westward, one lap per 18.61 yr. Stars in an active series get a ring + a live
   "n / total" event counter; each monthly conjunction within reach flashes.
2. **Per-star 18.6-yr chart** — the Moon's latitude each time it passes the selected
   star's longitude (a slow sine wave) vs the star's ±1.22° band. Band-edge stars
   (Aldebaran, Antares, M45) are reached only near the wave's flat crest → **one long
   series** (3.5–6 yr) per cycle; near-ecliptic stars (Regulus, Spica) are crossed on
   the steep part → **two short series** (~1.5 yr) per cycle.
3. **All-star Gantt 2008–2048** — every series as a bar (with event count), Pollux as
   an empty "never" row, live time cursor.

Physics: mean lunar orbit — Ω(d) = 125.045° − 0.0529538°·d (period 18.61 yr),
L(d) = 218.316° + 13.176395°·d (sidereal month 27.3217 d), fixed inclination 5.145°,
reach ±1.22° (mean parallax 0.95° + semidiameter 0.26°). Computed windows verified
against published series: Antares Aug 2023–Aug 2028 (68 events, next 2042);
Aldebaran Jan 2015–Sep 2018, next 2033–37; Spica Jun 2024–Nov 2025 (20 events);
Regulus 2016–18 & 2025–27; Pleiades Sep 2023–Jul 2029, next 2042.

Notes covered in the page: instant dark-limb disappearance (stars are point
sources — historic proof of tiny angular diameters), Antares B emerging seconds
before Antares A, grazes at series edges, parallax limiting each event to part of
Earth, and the same 18.61-yr cycle driving major lunar standstills.

Dark + light (print) themes, adaptive `fitCanvasDPR`, mobile-ready, touch scrubbing.
