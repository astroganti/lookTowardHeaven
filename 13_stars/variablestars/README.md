# Variable Stars / כוכבים משתנים

Three variable stars, each varying for a different reason, with its light curve
running beside a picture of what is physically happening.

## File

**[variable-stars.html](variable-stars.html)** — open directly in any modern
browser, no server needed.

## The three stars

| Star | Type | Period | Range | Why it varies |
|------|------|--------|-------|---------------|
| **Algol** (β Persei) | Eclipsing binary | 2.867 d | 2.12 – 3.40 | The cooler K2IV companion passes in front of the hot B8V primary |
| **δ Cephei** | Cepheid | 5.366 d | 3.48 – 4.37 | The star itself pulsates; brightest shortly after minimum radius, when it is hottest and expanding |
| **Mira** (ο Ceti) | Long-period variable | 332 d | 2.0 – 10.1 | A dying red giant pulsating through ~8 magnitudes — a factor of 1500 in light |

Algol's orbit is drawn nearly edge-on with the two orbital radii in roughly their
real 4:1 ratio, so the deep primary minimum happens exactly when the orange star
crosses in front. Mira's panel reports whether it is currently naked-eye,
binocular or camera-only.

## Panels

- **Star system** — the animated cause: two stars orbiting, or one star swelling
  and cooling
- **Light curve** — the full cycle, with the current position and a fading trail
  of where the animation has been
- **Info card** — type, period, range, constellation, and what the star is

Play/pause, four speeds, reset, and a live phase and day (or year, for Mira)
readout.

## Notes on the models

The light curves are analytic fits, not observations: sampled at 20,000 points
they reach 2.120–3.400, 3.481–4.372 and 2.001–10.100 against the declared ranges
above. δ Cephei's radius has its own curve: smallest at phase 0.9, just before
maximum light, and largest at phase 0.4, while it is already fading. Mira's drawn
radius simply follows its magnitude. Both size changes are exaggerated so that they
can be seen (δ Cephei's is really about 10%).

Bilingual (Hebrew default), dark and light themes.

Code CC BY-NC 4.0 — see [LICENSE.md](../../LICENSE.md).
