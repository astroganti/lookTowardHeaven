# תנועה אחורית / Retrograde Motion

Interactive simulations explaining retrograde motion — one for an **outer** planet
(Mars) and one for an **inner** planet (Mercury / Venus).

## Files

| File | Description |
|------|-------------|
| `retrograde-motion.html` | **Outer planet (Mars).** Bilingual, starts in Hebrew |
| `retrograde-inner-planet.html` | **Inner planet (Mercury / Venus).** Bilingual, starts in Hebrew; planet toggle |

---

## `retrograde-motion.html` — outer planet (Mars)

Three synchronized panels:

1. **Heliocentric orbital view** (Copernicus) — top-down view of Earth and Mars orbiting the Sun, with a projection line showing the apparent direction of Mars
2. **Geocentric view** (Ptolemy) — Earth at center, Mars moving on a deferent + epicycle, producing visible loops
3. **Sky strip** — apparent path of Mars against background stars; blue = prograde, red = retrograde with glow; auto-zooms during retrograde

Key features: auto-slows 5× during retrograde; dynamic zoom centres the retrograde arc;
each loop starts at a different height (synodic ≠ orbital period); dark/light theme;
step forward/back; live Hebrew ↔ English toggle.

Physics: Earth T = 1.00 yr, R = 1.00 AU · Mars T = 1.88 yr, R = 1.524 AU · synodic ~2.13 yr.

### Things worth knowing before editing

- **Never name the panels by side.** The explainer used to say "heliocentric
  (left) / geocentric (right)", which is true only in English — RTL puts the
  heliocentric panel on the right, and below 660 px the two stack. Both bullets
  name the model instead.
- **The clock is elapsed-time based, in chunks.** `DT_BASE` was tuned per 60 fps
  frame; the loop converts real elapsed time into frame-equivalents and feeds
  `step()` at most 1.5 of them at a time. `step()` appends one trail point per
  call and the sky strip drops segments longer than 0.25 rad, so a single large
  catch-up step (returning from a background tab) would tear the trail.
- **The sky strip's design width is 1100, not 640.** `fitCanvasDPR` never scales
  a canvas past its design width, so at 640 the strip was capped mid-column and
  sat flush against the start edge with ~460 px of empty page beside it. `k` in
  `drawSky` is `W / 1100` to match.
- On-canvas strip labels: east/west bottom corners, ecliptic on the right end of
  the centre line, legend top-left and hidden below 520 px, retrograde caption
  clamped so it cannot hang off an end. The on-canvas title was removed — it
  repeated the section heading directly above the canvas and collided with the
  caption.
- Light mode uses `--accent: #1a5fb4`; the dark-mode `#3498db` was 2.99:1 on the
  card fill.

---

## `retrograde-inner-planet.html` — inner planet (Mercury / Venus)

Why an inner planet goes retrograde is subtler than the Mars "overtaking" picture, and
easy to confuse: retrograde is motion **against the fixed stars**, not relative to the
Sun. As the planet moves from greatest **eastern** elongation (evening star) → inferior
conjunction → greatest **western** elongation (morning star) it heads toward the Sun the
whole time — yet it is still **prograde** at first, turning **retrograde** only near
inferior conjunction, because:

> **motion against the stars = the Sun's steady eastward drift (~+1°/day) + the planet's motion relative to the Sun.**

So the two **stationary points** (direction reversals) sit *between* greatest elongation
and inferior conjunction — the retrograde arc wraps inferior conjunction, when the planet
is closest to the Sun in the sky. (Contrast Mars, whose retrograde is at opposition.)

Panels & readouts:

1. **Status banner** — two *independent* facts: relative to the Sun (evening/morning star, elongation, approaching/receding) and relative to the stars (prograde/retrograde).
2. **Heliocentric orrery** — Sun-centred top view; Earth→planet line of sight extended to the star ring; elongation arc; markers for greatest E/W elongation and inferior conjunction.
3. **Sky strip** — apparent path against the stars showing **both** the steadily-drifting Sun and the planet (blue = prograde, red = retrograde, glowing); auto-zooms during retrograde.
4. **Rate breakdown** — live decomposition `Sun (+0.99°/day) + planet-vs-Sun = planet-vs-stars`, coloured by the sign of the total.
5. **Cycle timeline** — one synodic cycle with the red retrograde band between the two (gold) stationary points, bracketing inferior conjunction; live "you are here" marker.

Planet toggle (Mercury default / Venus), speed slider (auto-slows near retrograde),
step forward/back, "jump to next retrograde", reset, dark/light theme, live he ↔ en.

Physics (circular, coplanar model — exact for the elongation/rate story):

- Mercury: a = 0.387 AU, T = 87.97 d → max elongation ≈ 22.8°, synodic ≈ 116 d, retrograde arc ≈ 23 d, stationary at elongation ≈ ±18°
- Venus:   a = 0.723 AU, T = 224.70 d → max elongation ≈ 46.3°, synodic ≈ 584 d, retrograde arc ≈ 42 d, stationary at elongation ≈ ±29°
- A small ecliptic-latitude term (from each planet's real inclination) is added **only** to open the sky-strip loop for legibility; real Mercury eccentricity varies max elongation from ~18° to ~28°.

- The canvases are capped at their design width and so need `margin-inline:auto`
  — an RTL block otherwise leaves all the slack on one side (280px beside the
  synodic timeline at desktop width).
- `--sun-c` and `--pro-c` are readout text **and** canvas ink, so they have to
  clear 4.5:1 against the light card background, not just read well on the
  canvas. They measured 2.7:1 and 3.31:1 before the July 2026 audit.
- The 900×210 timeline looks like it should need `refitTall` on a phone. It
  doesn't — checked at 360px (334×78) it stays legible, because it is a single
  row of bar plus labels rather than a stacked chart.
