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

## Things worth knowing before editing

- **Scan for series windows over a WIDER span than you draw.** `findWindows` once
  scanned only the displayed 2008–2048, so any series already running at the start
  was cut in half and the table under-reported it while the explainer beside it
  quoted the true figure — Antares 2.1 yr/~28 events in the table vs "5 years" in
  the prose. It now scans 1985–2065 (`SCAN0`/`SCAN1`) and reports the longest
  window; the chart and gantt clip their shading back to `YR0..YR1`.
- **Verified against published observation**: Antares 2023.6–2028.7 / 68 events,
  Aldebaran 2015.0–2018.6 then 2033.7–2037.2, Spica 2024.3–2025.9 / 21, Regulus
  2016.9–2018.3 and 2025.7–2027.1, Pleiades 2023.7–2029.6. The one-long-vs-two-short
  rule (`|β| < INC − REACH`) is correct for all five.
- **All three charts need `refitTall` on a phone.** At 2.4–3.1:1 they leave only
  107–139px of height at 360px: the gantt got a 9.8px row pitch under a 15px font
  (all six star names overprinting) and the chart's plot fell to 46px. Year ticks
  also need thinning to every 10 years once the plot narrows, and the gantt's name
  gutter needs 34% of the width, not 19% (names measure ~108px).
- **Signed degrees need LTR isolates.** Without them the RTL run pulls the minus to
  the right of its digits and "−4.6°" reads "4.6-". Use `degLTR` / `degInt`; the
  explainer prose already did this by hand with LRM.
- `colL` values are chart ink **and** the bold star names in the status box and
  table, so they have to clear 4.5:1 as text — which is why they are much darker
  than the dark-theme `col` values. The in-bar occultation count flips with the
  theme for the same reason.
