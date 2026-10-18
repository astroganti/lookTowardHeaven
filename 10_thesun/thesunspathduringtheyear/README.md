# מסלול השמש במהלך השנה / The Sun's Path During the Year

Two simulations of the Sun's yearly journey, from two very different viewpoints.

## `analemma.html` — אנלמה: השמש באותה שעה, כל השנה

Photograph the Sun from the same spot at exactly the same (mean-solar) hour all
year — the dots trace a giant **figure 8**: the analemma.

- **"Camera" sky view** (stereographic projection toward the Sun): the full
  365-dot analemma with monthly markers, solstice/equinox diamonds, horizon,
  ground and compass; segments below the horizon are dimmed. Drag the Sun along
  the curve or play the year.
- **Location presets** (Jerusalem, Quito/equator, London, Sydney, Reykjavík,
  Longyearbyen) + free latitude slider, and an **hour-of-day slider**: morning
  analemma leans east, noon stands upright, afternoon leans west; near the
  equator it climbs through the zenith; in the southern hemisphere it flips
  upside down (wide lobe on top, Sun in the northern sky).
- **"Skeleton" inset**: declination vs equation of time — the two cycles that
  build the 8; unequal lobes from the perihelion timing. Cross-links the
  equation-of-time page (`../sunriseandsunset/sunrise-sunset-eot.html`).
- Solar position from the standard low-precision formula (declination + EoT,
  ~0.1 min accuracy); alt/az per latitude and mean-solar hour.

## `sun-in-constellations.html` — השמש בין הכוכבים

The Sun drifts ~1°/day eastward through the **13 ecliptic constellations** —
but nature never lets us watch: the constellation hosting the Sun is up in
daytime. The **"reveal the stars" slider** dims the daylight over the real star
field around the Sun — exactly what a total solar eclipse shows (Eddington 1919
is told in the explainer).

- **Sky map around the Sun** (observer facing south, east on the left): real
  stars (HYG catalogue, ecliptic coords J2000), Stellarium-style constellation
  stick figures, famous star names (Aldebaran, Antares, Regulus…), IAU boundary
  lines with entry dates, the Sun at its **true angular size** (½°) with a
  ~1°/day motion arrow. Drag the map to travel in time.
- **Year strip**: the 13 unequal bands (Virgo ~45 days, Scorpius ~a week,
  Ophiuchus 19 days — highlighted, "no sign!") with entry dates; drag to scrub.
- Facts card: current constellation + dates + duration, "cannot be seen this
  month", and the **midnight constellation** exactly opposite the Sun.
- Entry dates verified against published tables (Aries Apr 19, Scorpius Nov 23,
  Ophiuchus Nov 30, Sagittarius Dec 18…). Boundary longitudes shared with
  `07_thecelestialsphere/constellationsontheecliptic/` (cross-linked); Hebrew names
  from `07_thecelestialsphere/constellations/constellations-heb.csv`.

**Data:** `zodiac-data.js` — generated from the
[HYG database v4.1](https://astronexus.com/hyg) (CC BY-SA 4.0) and the
Stellarium western sky-culture constellation lines (GPL); 148 figure stars +
365 background stars (mag ≤ 4.6, |β| ≤ 30°) in J2000 ecliptic coordinates.

---
Technology: plain HTML5 Canvas + JS, no framework, works from `file://`.
Bilingual (Hebrew primary / English toggle), dark + light themes, adaptive
HiDPI canvas, pointer + touch, mobile-clean at 390/360 px.
