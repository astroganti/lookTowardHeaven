# צפייה בלוויינים / Satellite Viewing

Why are satellites visible only in the hours around twilight — and why does the
ISS famously "switch off" in mid-sky? One bilingual interactive page.

## Files

| File | Description |
|------|-------------|
| `satellite-viewing.html` | **צפייה בלוויינים — למה דווקא אחרי השקיעה** / Watching satellites — why right after sunset (see below) |

## What the simulation shows

**① The twilight window.** Side view: Earth, sunlight from one side, the shadow
cylinder on the other, the ISS orbit ring (height exaggerated ×1.5, labelled), and
the observer rotating into the night as the "minutes after sunset" slider advances.
The orbit arcs are coloured sunlit/in-shadow live, with a zenith line showing whether
the sky overhead is still lit. A verdict chip classifies the moment: sky too bright /
window open / a satellite will vanish mid-pass / whole orbit in shadow (computed from
the lit fraction of the real pass model below, not from the drawing).

**② A real pass — 26 July 2026 over Israel.** The centerpiece: an all-sky dome
(fisheye, N up, E left) replaying a real, excellent ISS pass taken from
**[Heavens-Above](https://www.heavens-above.com/)** (linked in the page and footer):
magnitude −3.7, rising 21:08 IDT at 10° NW, peaking 66° NE, and **vanishing into
Earth's shadow at 21:12 at 51° in the east** — still high in the sky. The pass is
reconstructed with a circular-orbit model (closest approach at az 45° / el 66°,
ground heading 133°, Earth-rotation-corrected rate) and a cylinder shadow test —
**validated in Python against the site's numbers** (model start 10.5° @ az 320,
shadow entry ~50° @ az ~100 for the real Sun depression 17.4°). Play/scrub the pass:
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

## Data source

ISS pass of 2026-07-26 for 31.8°N 35.0°E from
[Heavens-Above](https://www.heavens-above.com/) (Chris Peat): magnitude −3.7,
start 21:08:01 IDT alt 10° az NW, max alt 66° az NE, end 21:12:03 alt 51° az E
(shadow entry). The page reconstructs the track from these anchor numbers with an
inline circular-orbit + shadow-cylinder model; it does not embed any site content.
