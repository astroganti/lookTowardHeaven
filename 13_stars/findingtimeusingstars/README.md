# Big Dipper Clock — Finding Time Using Stars / שעון העגלה הגדולה

An interactive simulation of the ancient technique of telling time by the
circumpolar constellations. The Big Dipper (part of Ursa Major) and Cassiopeia
rotate around Polaris (the North Star) once every 23 h 56 m — one sidereal day —
acting as a natural celestial clock.

**Single self-contained file:** everything (markup, styles, the 13-star catalog,
the astronomy maths, and all logic) lives in `bigdipperclock.html`. There are **no
external dependencies, no build step, and no server required** — just open
`bigdipperclock.html` in any modern browser (it works straight from `file://`).

Follows the project conventions: **bilingual (Hebrew default, RTL, with an
English toggle)**, **dark (screen) and light (print) themes**, HiDPI/adaptive
canvas, mobile/portrait responsive layout, and an attribution footer.

## Features

- **Accurate positions** — J2000 RA/Dec from the Hipparcos catalog, converted to
  horizontal (Alt/Az) coordinates for the observer's location and time.
- **Local Sidereal Time** readout (HH:MM:SS).
- **Constellations** — Big Dipper (7 stars) and Cassiopeia (5 stars) with
  connecting lines; Polaris marked at centre with a crosshair.
- **Pole-centred azimuthal projection** — north horizon at the bottom; "facing
  north" cardinal strip across the top.
- **Time animation** — Play/Pause, variable speed (720×–5760× = full-day
  rotation in 2 min / 1 min / 30 sec / 15 sec), ±30-minute step buttons, Reset.
- **Manual rotation** — drag the sky (mouse or touch) to spin the stars; the
  clock time updates to match.
- **Location** — GPS auto-detect, manual lat/lon entry, or the Tel Aviv default.
- **Display toggles** — show/hide each constellation; show/hide below-horizon
  stars (dimmed).

## Astronomy (computed in-page)

The coordinate maths is implemented directly in `bigdipperclock.html` (no external
library), in the same style as the repository's other sims:
- **GMST** from the Julian Date (standard polynomial) → **Local Sidereal Time**
  `LST = (GMST + lon/15) mod 24`.
- **Alt/Az** from hour angle `H = LST − RA`:
  `alt = asin(sinδ·sinφ + cosδ·cosφ·cosH)`,
  azimuth from the standard `acos` form (0° = N, increasing eastward).

(No refraction/precession — the differences are sub-arcminute and invisible at
this 100°-radius projection.)

### Quick checks
- **Polaris test** — Polaris altitude ≈ observer latitude (≈ 32° from Tel Aviv).
- **Sidereal-day test** — advance 23 h 56 m and the constellations return to the
  same positions.

## Star catalog (13 stars, J2000)

**Big Dipper (Ursa Major):** Dubhe (α, 1.79), Merak (β, 2.37), Phecda (γ, 2.44),
Megrez (δ, 3.31), Alioth (ε, 1.77), Mizar (ζ, 2.27), Alkaid (η, 1.86).
**Cassiopeia:** Schedar (α, 2.23), Caph (β, 2.27), Navi (γ, 2.47),
Ruchbah (δ, 2.68), Segin (ε, 3.38).
**Reference:** Polaris (α UMi, 1.98).

Hebrew constellation names follow `07_thecelestialsphere/constellations/constellations-heb.csv`:
Ursa Major = דובה גדולה, Cassiopeia = קאסיופיאה (the Big Dipper asterism itself,
not an IAU constellation, is labelled העגלה הגדולה).

## Educational context

For the book chapter **"Finding Time Using Stars"** — demonstrating Earth's
rotation relative to the fixed stars, equatorial vs. horizontal coordinates,
circumpolar motion, and pre-modern timekeeping.

## Credits & licence

Star data: Hipparcos catalog via the
[SIMBAD Astronomical Database](http://simbad.u-strasbg.fr/simbad/).
Part of **"Look Toward Heaven" / "הבט נא השמיימה"** by Gadi Eidelheit —
<https://github.com/astroganti/lookTowardHeaven>. Code under CC BY-NC 4.0.

## Things worth knowing before editing

- **Dim once, not twice.** `--star-below` is already the dimmed colour for
  below-horizon stars; `drawStar` also applied `globalAlpha 0.3` on top, and
  the composite measured 1.17:1 against the sky in both themes — so "הצג
  כוכבים מתחת לאופק" drew nothing visible and only the faint constellation
  lines showed. Alpha is 0.75 now; measured 4.9–5.3:1 dark, 3.4:1 light.
- **Round the horizon `y`.** The 2px line sat at a fractional y, so
  antialiasing split it across two rows and halved the ink — 1.12:1 in dark
  mode, for the one reference the whole "which stars are up" story rests on.
- **The straight horizon line is an approximation, and a fair one here.** In
  this pole-centred azimuthal projection the true horizon is not a straight
  line; the drawn line is its tangent at due north. Checked against every
  catalogue star: the worst case is Alkaid (the outermost, dec 49.31°), which
  crosses the drawn line at a true altitude of −1.89°. Adding a lower-declination
  star would widen that error.
- `T.he`/`T.en` once carried a **duplicate `lang:` key** (the BCP-47 code and
  the button caption), and the caption won, so the document reported
  `<html lang="🌐 English">`. The button caption is `langBtn`.
- The speed slider's label and ticks are **durations** ("time for a full day
  rotation"), so the readout shows a duration too — not the raw `ANIMATION_SPEEDS`
  multiplier it used to print as "2880x".
- Polaris is pinned to the exact canvas centre, i.e. it stands in for the
  celestial pole; the real star circles it by 0.74°.
