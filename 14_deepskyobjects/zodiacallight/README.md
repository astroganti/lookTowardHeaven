# Chapter 17: Deep Sky Objects — Zodiacal Light / אור הזודיאק

Sunlight scattered by interplanetary dust lying in the plane of the solar
system — a faint cone of light along the ecliptic, easily confused with the
(much brighter) Milky Way, which follows a different great circle.

## Simulations

| File | Description |
|------|-------------|
| `zodiacal-light.html` | **אור הזודיאק — קונוס לאורך המלקה** / Zodiacal Light — a cone along the ecliptic. An all-sky fisheye (zenith centre, horizon rim) renders, from real ecliptic→equatorial→horizontal geometry, the faint **zodiacal-light cone** hugging the **ecliptic** (dashed line) and rising from the Sun's point below the horizon — shown alongside the far **brighter Milky Way band** (galactic plane) so the reader sees the two follow *different* great circles and cross at an angle. Controls: **latitude**, **date** (drives the Sun's ecliptic longitude; season presets), **time of viewing** (evening after dusk / morning before dawn — sets the Sun 18° below the W or E horizon), and **light pollution (Bortle 1–9)** — the zodiacal light, being a low-surface-brightness glow, fades out by ~Bortle 5 while the Milky Way core lingers, driving home which is brighter. A side **"when is it visible"** inset is a true local horizon projection (looking toward the Sun): it shows the ecliptic-to-horizon angle — steep (spring evening / autumn morning) → tall visible cone; flat → lost — **and overlays the Milky Way band wherever it is actually up in that part of the sky**, with a "Milky Way crosses here" warning, so the reader sees when the (brighter) Milky Way overlaps and can be confused with the zodiacal cone. A readout gives the angle and azimuth, a visibility verdict, the date/Sun longitude, and the per-Bortle status. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **Both canvases stay dark in light mode**, because both depict a night sky.
  Anything drawn on them must use the pinned `SKY_LABEL` / `SKY_MARK` /
  `SKY_WARM` / `SKY_LINE` / `SKY_ALERT` constants, never `--note` / `--text` /
  `--accent`: in print mode those become dark ink and the Milky-Way label
  measured 1.25:1 and "☉ שמש" 1.13:1 against the rendered sky before the July
  2026 audit. The cardinal letters sit *outside* the disc and correctly keep
  the theme colours.
- **Set `ctx.direction` explicitly in every draw function.** `drawWhy` used to
  force `'ltr'` while `drawSky` silently inherited `'rtl'`, so one page ordered
  Hebrew two ways — and under `ltr` the leading ☉ / ⚠ of a Hebrew label lands
  on the left, i.e. last in reading order. Neither canvas uses `textAlign:
  'start'/'end'`, so the physical `left`/`right`/`center` values are safe.
- **Sky labels need clamping, not just a position.** `אור הזודיאק` was centred
  on the first cone point above 6°, which at 360px is rim-adjacent: it landed
  on the ☉ marker and the "מע" cardinal and spilled outside the disc. `skyLabel()`
  picks the highest visible point and pulls the whole text box inside the rim.
- Verified: the ecliptic-to-horizon angle reads 81° at latitude 32, and the
  theoretical maximum is `90 − lat + obliquity = 81.4°`.
