# Chapter 12: The Sun — Sunrise and Sunset / זריחה ושקיעה

When and where the Sun rises and sets through the year, and why those extremes
do not line up with the solstices.

## Simulations

| File | Description |
|------|-------------|
| `sunrise-sunset-eot.html` | **משוואת הזמן ומיקום הפריהליון** / The Equation of Time & Where Perihelion Falls — an interactive demonstration that the **longest and shortest days stay at the solstices** (they depend only on solar declination; the solstice dates themselves move 1–3 days with perihelion at the real eccentricity, up to ~12 at 0.1), while the **earliest/latest sunrise and sunset dates** are governed by the equation of time, whose eccentricity component is phased to the date of perihelion. Drag the perihelion date (today ≈ Jan 4) anywhere in the year, exaggerate the orbital eccentricity, and change latitude, then watch four linked views update: the equation-of-time curve (total + obliquity and eccentricity components, with today's case ghosted), the sunrise/sunset clock-time chart with the moving extreme markers against fixed solstice lines, a figure-8 analemma that distorts as perihelion moves, and a little orbit diagram showing where perihelion sits relative to the seasons. A side-by-side readout compares the selected configuration with today's real sky. All computation is analytic (mean anomaly → equation of center → true longitude → declination & right ascension → equation of time → sunrise/sunset), no external library. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **Day numbers are 1-based day-of-year** (Jan 1 = 1), which is what every constant
  in the file already was; `dayToDate()` used to add another 1 on top, so every date
  the page printed was a day late — perihelion day 4 rendered "5 ינו" underneath its
  own preset button reading "~4 בינו׳".
- `D_VE = 80.876` is the day of zero **mean** longitude, solved so that the true λ is
  0 on day 79 (Mar 20). With the obvious `D_VE = 79` the model's own equinox falls on
  Mar 18 and its longest day 2.2 days before the drawn solstice line.
- **The solstice/equinox lines are read off the model**, not hardcoded, so they stay
  on the extremes for any perihelion date or eccentricity the sliders can produce —
  which is the entire point of the page.
- Sunrise/sunset are **geometric** (Sun's centre at altitude 0, no refraction), so the
  clock times run ~4 min from published tables and equinox day length is 12.06 h. The
  extreme *dates* — what the page is about — are unaffected: earliest sunset Dec 3,
  latest sunrise Jan 8 at latitude 32°.
- Canvas contexts inherit `dir=rtl`; `drawEoT` handles it with `c.direction='ltr'`,
  the others use physical `'left'`/`'right'` alignment. Never `'start'`/`'end'`.

Code CC BY-NC 4.0 — see [LICENSE.md](../../LICENSE.md).
