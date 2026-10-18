# Chapter 12: The Sun — Twilight / דמדומים

Why twilight lasts minutes near the equator but hours toward the poles — and why,
past a critical latitude, the Sun stops setting (or rising) altogether.

## Simulations

| File | Description |
|------|-------------|
| `twilight.html` | **דמדומים — אורך, עונה וקו רוחב** / Twilight — length, season and latitude — shows how the duration of twilight (civil from sunset to −6°, nautical −6…−12°, astronomical −12…−18°) changes with **season** and especially **latitude**. Two linked views: (1) a full-year band chart for the chosen latitude (x = months, y = local solar time, midnight top/bottom & noon centre) painting daylight / the three twilight bands / full night — as latitude rises the night shrinks and vanishes in summer, the daylight band swelling to fill the column (the **midnight Sun**) while winter sinks into the **polar night**; (2) a single-day Sun-altitude curve with the 0/−6/−12/−18° threshold bands, so the shallow-vs-steep horizon crossing explains *why* twilight is long or short, and a curve that never crosses 0° shows the Sun never setting; and (3) a focused panel on the **sunset → end of civil twilight** window: a zoomed evening descent curve plus a year-long graph of that duration at the chosen latitude, marking white-nights / midnight-Sun / polar-night zones where it has no finite value. A status line and readout report sunrise/sunset, day length, the three twilight durations, and the special condition (midnight Sun / polar night / white nights / no astronomical night). Latitude (−90…90°) and date sliders with presets (Israel, Equator, London, St-Petersburg, Tromsø, Arctic; equinoxes & solstices). All analytic (declination → solar-altitude geometry), no external library. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **Sunset is −0.833°, not 0°** (`SUNSET_ALT`) — the upper limb plus mean refraction,
  the same convention published tables use. Taking it at the geometric 0° made civil
  twilight at the equator come out 24 min while the page's own text said "~20"; the
  real figure is 20.7. The −6/−12/−18° twilight boundaries are unaffected.
- **Day numbers are 1-based day-of-year** (Jan 1 = 1) and `D_VE = 80.876` is the day
  of zero *mean* longitude. The true λ is +1.87° on day 79, so the obvious-looking
  `D_VE = 79` puts the model's own equinox on Mar 18 and its solstice on Jun 18 —
  two days off the preset that claims to select it.
- The two wide charts **re-fit much taller below 560px**. At the design aspect a
  360px phone gives an 84px plot for 24 hours, which squeezes the three twilight
  bands — the whole subject of the page — into ~2px each.

Code CC BY-NC 4.0 — see [LICENSE.md](../../LICENSE.md).
