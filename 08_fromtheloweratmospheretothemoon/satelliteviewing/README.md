# צפייה בלוויינים / Satellite Viewing

Why are satellites visible only in the hours around twilight — and why does the
ISS famously "switch off" in mid-sky? One bilingual interactive page.

## Files

| File | Description |
|------|-------------|
| `satellite-viewing.html` | **צפייה בלוויינים — למה דווקא אחרי השקיעה** / Watching satellites — why right after sunset (see below) |
| `real-pass-simulator.html` | **מעבר אמיתי מעל תל אביב — הדמיה והקלטה** / A real pass over Tel Aviv — simulate & record (see below) |

## What the simulation shows

**① The twilight window.** Side view: Earth, sunlight from one side, the shadow
cylinder on the other, the ISS orbit ring (height to scale — so the point overhead goes dark at the true 20.3° depression — and labelled), and
the observer rotating into the night as the "minutes after sunset" slider advances.
The orbit arcs are coloured sunlit/in-shadow live, with a zenith line showing whether
the sky overhead is still lit. A verdict chip classifies the moment: sky too bright /
window open / a satellite will vanish mid-pass / whole orbit in shadow (computed from
the lit fraction of the real pass model below, not from the drawing).

**② A real pass — 26 July 2026 over Israel.** The centerpiece: an all-sky dome
(fisheye, N up, E left) replaying a real, excellent ISS pass taken from
**[Heavens-Above](https://www.heavens-above.com/)** (linked in the page and footer):
magnitude −3.7, rising 21:08 IDT at 10° NW, peaking 67° NE, and **vanishing into
Earth's shadow at 21:12 at 48° in the ESE** — still high in the sky. The pass is
reconstructed with a circular-orbit model (closest approach at az 45° / el 67°,
ground heading 133°, Earth-rotation-corrected rate) and a cylinder shadow test —
**validated against the site's numbers** (model start 10.5° @ az 320, culmination
67.0° @ az 45, shadow entry 48.1° @ az 104 = ESE, for the real Sun depression 17.4°
— all three anchors reproduced). Play/scrub the pass:
the dot brightens toward culmination, then pales, reddens and fades at the marked ✕
shadow-entry point; chips show clock (real IDT times), alt/az, magnitude and range.
The same "minutes after sunset" slider (synced with ①) moves the pass to another
hour of the evening: earlier — the whole track stays sunlit to the horizon; later —
the entry point slides toward the start; late enough — the track is a grey ghost and
nothing is seen. Sky brightness, twilight glow at the Sun's azimuth and star
visibility all follow the slider too.

**③ What is that up there?** Recognition cards, each animating its motion signature
on a sky strip: the ISS (bright, steady, fast), a **Starlink train** (chain of dots —
today's most-asked "what was that"), Tiangong, an ordinary dim polar satellite, an
**airplane** (blinking red/green + strobes, slower) and a **meteor** (a one-second
streak). The rule taught: a steady, non-blinking dot at constant speed = satellite.

**④ Higher = slower (and fainter).** Orbit-altitude slider (log, 300–36,000 km) with
presets ISS / Starlink / GPS / GEO. Readouts: orbital speed (vis-viva), period,
angular rate across the zenith sky (Earth-rotation-relative — 0.98°/s for the ISS,
exactly 0 for GEO) and horizon-to-horizon crossing time. The animated strip crosses
at true relative rates (×30); at GEO the satellite freezes while the stars drift —
the star-trail-photo punchline.

**Explainer:** when to look, using Heavens-Above for precise local predictions
(credited as the source of the pass data), why the disappearance is the most
beautiful moment (the station watches its second sunset of your evening), and
cross-links to meteors/terminology, noctilucent clouds and twilight (same
Earth-shadow geometry).

Standard conventions: Hebrew default / English toggle, dark + light themes, adaptive
`fitCanvasDPR` (taller re-fit for the two geometry canvases on narrow screens),
mobile-clean at 390 px and 360 px, attribution footer, works from `file://`.

## `real-pass-simulator.html` — pick a real pass, watch it, record it

A companion page with a completely different look: a **ground-view horizon panorama**
("stand outside and watch") instead of the fisheye dome.

- **Real pass catalog:** every visible pass of the **ISS** and of **Tiangong** over
  **Tel Aviv** (32.0853°N, 34.7818°E) for 19–28 July 2026 — 12 ISS + 8 Tiangong
  passes, all genuine predictions fetched from
  [Heavens-Above](https://www.heavens-above.com/) (credited in-page, in the pass
  table header and the footer). Clickable table: date, start time (Israel clock),
  magnitude, max altitude, track compass points, and whether the pass ends by
  **vanishing into Earth's shadow** or by setting at the horizon; the best pass of
  each station is highlighted.
- **Faithful reconstruction:** the two anchor points (start + highest) are converted
  to geocentric positions; two positions + Earth's centre define the orbit circle
  *exactly*, swept at constant rate — so the simulated track passes through the
  listed anchors at the listed times for every pass, including shadow-cut passes
  where Heavens-Above's "highest point" is really the shadow-entry point on the
  ascending arc. Verified in-page for all 20 passes: the third (end) anchor, which
  is not used in the fit, is reproduced to ≲0.1° — and the sky, twilight glow and
  star visibility are computed from the true Sun position for each pass's date and
  time.
- **Two views**, switchable at any time (both record):
  - **🌆 Horizon panorama** — the whole track at once: auto-fitted azimuth window
    (azimuth increases to the right, as in reality), Tel Aviv skyline silhouette,
    compass labels, the station as a glowing dot with a fading trail and a live
    magnitude/altitude tag, captions at the key moments ("entering Earth's
    shadow!").
  - **🔭 Follow view** — a camera that tracks the station like your head would:
    only part of the sky is visible (stereographic projection limited to a
    human-like ~50° cone), so the **horizon curves** — the dome feel survives —
    and shifts down as the station climbs, while the live tag adds the changing
    **range in km**. On a high pass the horizon leaves the frame entirely and a
    label takes over: "**the ISS/Tiangong is almost overhead — tip your head right
    back!**". The camera aims slightly below the station so the horizon stays in
    frame as long as physically sensible.
  - In both views a **large date + running clock (Israel time) is burned into the
    top of the canvas** at all times.
- **Recording:** ⏺ restarts the pass and records the canvas via
  `captureStream()` + `MediaRecorder` to a WebM file
  (`pass-ISS-2026-07-26.webm` etc.); recording auto-stops at the end of the pass and
  downloads. The date/time header is part of the canvas, so it is always in the
  video; the progress bar is hidden while recording. Speed ×1/×2/×5/×10 (×1 for a
  real-time recording).

## Data source

All pass data from [Heavens-Above](https://www.heavens-above.com/) (Chris Peat),
fetched 2026-07-19:

- `satellite-viewing.html`: the ISS pass of 2026-07-26 for 31.8°N 35.0°E —
  magnitude −3.7, start 21:07:56 IDT alt 10° az NW, max 67° NE, end 21:12:03 alt
  48° az ESE (shadow entry). Same row as in the `real-pass-simulator.html` table.
- `real-pass-simulator.html`: all visible ISS (12) and Tiangong (8) passes for Tel
  Aviv (32.0853°N 34.7818°E), 19–28 July 2026 — date, magnitude and the three
  time/alt/az anchors per pass.

Both pages reconstruct tracks from these anchor numbers with inline orbital models;
they do not embed any site content. Predictions naturally drift as orbits are
adjusted — for current forecasts, use the site.
