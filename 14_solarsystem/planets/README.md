# Chapter 14 — Planets / כוכבי לכת

## Simulations

### Orbital Periods & Distances (`orbital-periods-distances.html`)

Interactive dual-orrery showing the solar system's inner and outer planets.

**Features:**
- **Inner orrery** (Mercury–Mars): linear scale, real relative orbital speeds
- **Outer orrery** (Jupiter–Neptune): logarithmic radial scale so all planets are visible
- Kepler data table with orbital period and semi-major axis for each planet
- **Presentation mode** — both orreries side by side with data below each
- **Sync time scale** — run both at the same dt/frame to illustrate how much slower the outer planets move
- Per-orrery pause/play
- Bilingual Hebrew/English toggle, dark/light theme

**Orbital data source:** IAU / NASA planetary fact sheets (Kepler-consistent circular orbits)

**Things worth knowing before editing:**
- **AU labels sit at 12 o'clock on their own orbit**, not on a shared centre-line.
  On the centre-line they were separated only by the gaps between orbit radii
  (20–30 px at 390 px against a ~55 px label) and ran together into one
  unreadable string, with the outermost clipped by the canvas edge. A label is
  suppressed while its own planet passes under it.
- **The speed note follows the time mode.** Each panel has its own dt
  (0.18 yr/s inner, 2.4 yr/s outer); *סולם זמן אחיד* runs both at 0.6 yr/s, so a
  fixed "1 second ≈ 66 days / 2.4 years" line is wrong exactly half the time.
  `refreshNotes()` rebuilds it, and is called from both `applyLang` and
  `toggleSync`.
- Light mode uses `--accent: #1a5fb4`, not the dark-mode `#3498db` — the latter
  gave 2.66:1 on the table-header fill, well under AA.

---

### Earth–Mars Distance (`mars-earth-distance.html`)

Interactive simulation showing how and why the distance between Earth and Mars varies enormously — from ~55 million km at closest approach to ~400 million km when Mars is on the far side of the Sun.

**Features:**
- Animated orrery using real Keplerian orbital elements (Earth e=0.0167, Mars e=0.0934)
- Large live distance display with color-coded bar (green → red: 55–400 Mkm)
- **Light travel time** readout (3–22 min) — makes the scale tangible
- Opposition / conjunction status badge
- Earth–Sun and Mars–Sun distances in AU and Mkm
- Next opposition and closest opposition (1950–2070) info rows
- **Opposition timeline** — all 59 real Mars oppositions 1950–2070, color-coded and height-scaled by distance; click any dot to jump to that date
- Speed slider (logarithmic, 0.1–1000 days/sec), pause, and "jump to today" button
- Two explanatory text panels:
  - *מדוע המרחק כל כך משתנה?* — elliptical orbits, conjunction vs. opposition geometry
  - *מדוע מרחק הניגוד משתנה כל כך?* — perihelic vs. aphelic oppositions, synodic period, Mars eccentricity
- Bilingual Hebrew/English toggle, dark/light theme

**Orbital data source:** Meeus *Astronomical Algorithms* Table 31.a (J2000.0 elements); opposition dates from published astronomical tables / NASA.
