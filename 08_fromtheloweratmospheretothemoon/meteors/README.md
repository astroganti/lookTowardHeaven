# Meteors — מטאורים

## ליל הפרסאידים / The Night of the Perseids

**Files:** `perseid-night.html` + `perseid-stars.js` (star data)

A continuous **staged presentation of a whole observing night** — the night of the
Perseid peak, **August 12→13, 2026**, looking northeast from a dark site in Israel.
A 5-second opening screen, a ~24-second general intro and then ten hours compressed
into ~75 seconds, built to be screen-recorded and narrated (oversized on-canvas
bilingual captions, on-canvas clock/date and chips, a ⛶ fullscreen button for a
clean capture, and a ⏺ button that records the film straight to a video file).

**The opening screen (t &lt; 5 s) — also the thumbnail.** A title card with the name
of the film, the subtitle and the date line set large in the middle of the frame,
over a sky of ~38 meteors radiating from a radiant near the top-right corner. The
streaks are on a permanent phase-spread loop, so the **very first frame** is already
full of meteors and nothing fades in — that frame is what Facebook/YouTube pick up
as the video thumbnail. The text fades out over the last 0.7 s and hands over to the
intro. Works in both the landscape stage and the 9:16 reel canvas (bigger type,
frame-diagonal-scaled streak lengths).

**The intro (3 stages, before the night):** ① *what to expect* — a dark sky raining
deterministic meteors ("dozens per hour, naked eye only"); ② *meteoroid vs. meteor* —
a grain falls from space (labelled מטאוריד), crosses the dashed "edge of the
atmosphere ~100 km" line and ignites into a labelled streak (מטאור!), twice; ③ *why
August 12* — a top-down orrery: Sun, Earth's orbit with a direction arrow, the
Swift–Tuttle dust stream as a curved particle band crossing the orbit at a gold
"August 12" marker; Earth rides the orbit into the stream and meteors flare on
contact. All intro animation is a pure function of t (scrub-safe); the ⏮/⏭ stage
buttons include the opening screen and the three intro stages. The night itself
opens on a transition card ("And now — the night itself, hour by hour").

**🎬 9:16 Reel mode** for external recording: a fixed **1080×1920** vertical
canvas (Facebook Reels / YouTube Shorts resolution and ratio) with a
portrait-specific sky window (azimuth 8°→68°, radiant and dawn glow stay in
frame), enlarged captions/chips kept inside the mobile safe zones (clear of the
top ~10% and bottom ~18% platform UI), and the progress bar hidden for a clean
capture. Floating play/restart/record/exit bar auto-dims; Esc exits.

**⏺ Recording to a file.** The ⏺ button runs the film from the start and records
the **active** canvas to a WebM file (VP9 when available, 12 Mbps) via
`canvas.captureStream(30)` + `MediaRecorder`; recording stops by itself at the end
of the night and the file downloads automatically
(`perseid-night-2026-08-12.webm`, or `…-9x16.webm` when Reel mode is on — press
🎬 9:16 **before** ⏺ for a true 1080×1920 vertical video). The progress bar is
hidden while recording. At ×1 speed the film is ~105 s; the browser freezes the
animation in a hidden tab, so leave the tab visible. Where `MediaRecorder` is
missing (older Safari) the button is disabled and the note points at Reel mode +
an external screen recorder.

**The story:** arrive in daylight and pick a spot → sunset, mats and warm clothes
come out (car headlights switch off) → **light rules: red flashlight only**
(20–30 min dark adaptation) → full darkness, the Milky Way appears, the radiant
still low in the NE → early-night **earthgrazers** (few but very long) → after
midnight the radiant climbs and rates soar → pre-dawn peak → first light in the
east.

**The sky is real:** stars (HYG v4.1, mag ≤ 4.3), constellation figures
(Perseus highlighted, Cassiopeia, Andromeda, Auriga, Taurus, Cepheus + Polaris),
the Milky Way band (true galactic-equator geometry), the Pleiades, Double
Cluster and M31, and the Perseid radiant — all computed from date + clock via
GMST/LST + alt-az. Verified: sunset 19:21 IDT, astronomical darkness ~21:00,
radiant 0°→57° through the night, dawn glow rising at azimuth ~64° (in frame).
Meteors radiate from the radiant with perspective lengths, occasional fireballs
with persistent trains, and a few sporadics; chips show radiant altitude,
estimated hourly rate (~ZHR·sin alt) and a night meteor counter.

**2026 hook (in captions + explainer):** the peak falls exactly on new moon — a
perfect, moonless Perseid year (the same day as the Iceland/Spain total solar
eclipse). Explainer sections cover the packing list, light rules
(→ `night-vision.html`), the radiant and why after midnight (→ `meteors.html`,
`sporadic.html`), Swift–Tuttle and the 59 km/s speed (→ `shower-speeds.html`),
and an honest time-compression note.

---

## מטאורי קרינה / Meteor Radiant

**File:** `meteors.html`

Interactive visualization teaching the concept of a **radiant point** in meteor showers. The Geminids example shows how meteors appearing across the sky all originate from a single point.

**Features:**
- Eastern sky view with Gemini constellation at ~30° elevation
- Animated meteors radiating from the Geminids radiant near Castor: short, slow-looking streaks near it, longer and faster ones farther out
- Manual and automatic meteor spawning
- Speed control, dark/light theme, bilingual (he/en)

---

## מהירות מטרי מטאורים / Meteor Shower Speeds

**File:** `shower-speeds.html`

Explains why some meteor showers are fast and others slow, by visualizing the **angle at which Earth's orbit meets the debris stream**.

**Features:**
- Animated orrery: Earth's circular orbit + the debris-stream ellipse, crossing at one point
- Velocity arrows at the crossing — Earth (blue), stream (shower color) and the resulting relative velocity (white) — with the crossing-angle arc and degree label
- 5 real presets: Leonids (71 km/s, head-on/retrograde) → Draconids (20 km/s, prograde)
- Relative speed from the law of cosines; impact speed adds Earth's escape velocity

**Where the numbers come from, and what the drawing can and cannot show.** The
observable is the impact speed (71 / 59 / 35 / 28 / 20 km/s); `vRel` follows from
it by removing Earth's escape velocity in quadrature, `vStream` is vis-viva at
1 AU for the parent body's semi-major axis, and **`theta` is then derived from
those three by the law of cosines** — it is *not* the parent's orbital
inclination. (Swift–Tuttle's inclination is 113.4°, but the angle between the
velocity vectors at the crossing is 107°; the two were confused here until the
July 2026 audit, when the drawn arc read 169° against a labelled 113°.)

Most of the crossing angle comes from the stream's tilt out of the ecliptic,
which a top-down drawing cannot represent. So the stream arrow is swung to the
tabulated `theta` — the ellipse only shows *where the debris comes from*, while
the arrows and the angle between them carry the real physics, and the drawn
relative-velocity vector comes out at the tabulated `vRel` by construction. The
page says this in its third explanation card.

The Draconids are a special case: 21P/Giacobini–Zinner's perihelion is 1.035 AU,
so its ellipse never reaches Earth's orbit in this flat model (the real stream
meets Earth because the node happens to sit at 1 AU). The crossing marker is
pinned onto Earth's orbit rather than drawn where the ellipse comes closest.
- Meteor particles streak along the true relative-velocity direction, with speed scaled to the impact speed (slow showers animate slower)
- Speed gauge (20–72 km/s), stream speed (vis-viva), crossing angle, direction, peak month
- Three explanation cards (retrograde head-on, prograde catch-up, orbit speed), dark/light, bilingual

---

## מה קובע את בהירות המטאור? / What Makes a Meteor Bright?

**File:** `meteor-brightness.html`

Interactive tool to explore the factors that set a meteor's brightness and color. The user plays with the values and watches the rendered meteor change.

**Features:**
- Sliders for the two dominant factors — **entry speed** (11–72 km/s) and **mass/size** (0.001–1000 g, log scale) — plus a **material** selector that sets the color
- Live apparent-magnitude readout: `M = 13.3 − 2.5·log₁₀(m_g · v³)`, calibrated so 1 g @ 59 km/s ≈ mag 0, 1 kg @ 72 km/s ≈ −8 (bolide)
- Magnitude bar, brightness class (telescopic → bolide), comparison anchor (faint star → half Moon — the full-Moon anchor was dropped because the sliders bottom out at −8.1), and estimated diameter
- Material→color from ablation emission lines: sodium (orange), iron (gold), magnesium (blue-green), calcium (violet), stony (warm white)
- Animated sky: meteors rendered with trail length, head glow and color scaled to the computed brightness; travel speed scaled to entry speed
- Secondary factors (entry angle, ablation altitude, fragmentation, body density) listed but **not** given controls, since their effect on peak brightness is minor
- Dark/light theme, bilingual (he/en) — but the **sky canvas stays night-dark in
  both themes**: on a pale "print" background the white-hot meteor measured 1.4:1
  against it and the trail 1.06:1, i.e. the subject of the page was invisible

**Model provenance.** The `m · v³` luminosity law with the 13.3 zero point is not a
fitted curve — it follows from the standard assumption that luminous efficiency rises
linearly with speed (I ∝ τ·v²·dm/dt, τ ∝ v). It was checked against Verniani's (1973)
photographic mass–magnitude relation and agrees within 0.6 mag across the entire
slider range: 1 g at 59 km/s gives +0.02 here vs −0.54 there; 1 mg at 20 km/s gives
+11.04 vs +11.19. The gauge endpoints (+13 … −9) contain the achievable range
(+12.99 … −8.13) exactly.

---

## ספורדיים מול מטר / Sporadics vs. Shower

**File:** `sporadic.html`

Side-by-side animation contrasting **sporadic** meteors (random directions, left) with a **shower** radiating from a single point (right, marked radiant). Dark/light theme, bilingual (he/en).

---

## מטאוריד → מטאור → מטאוריט / Terminology

**File:** `terminology.html`

Three-card explainer of the journey **meteoroid → meteor → meteorite** (space body → atmospheric streak → surviving fragment on the ground). Dark/light theme, bilingual (he/en).

**Arrows are direction-sensitive.** Hebrew reads right-to-left, so its arrows are
`←` (title and cards alike — the title used to use `→` and pointed against both
the reading order and the cards below it). When the cards stack on a phone the
arrows are rotated to point *down*: `+90deg` for the LTR `→`, `-90deg` for the
RTL `←`, or Hebrew ends up with arrows pointing back up the column.

---

## קנה מידה — גודל וזוהר / Size & Brightness Scale

**File:** `scale.html`

Reference table mapping meteoroid size to brightness (magnitude) and frequency, from meteoric dust through faint/typical meteors to fireballs and bolides. Dark/light theme, bilingual (he/en).

**Signed magnitudes need `<span dir="ltr">`.** Bare in an RTL cell, `−4 עד −8`
renders as `8– עד 4–`: each sign lands on the far side of its digits and the two
ends of the range swap places. Each signed value sits in its own LTR isolate.
(The `<` and `>` in the size column are fine as they are — those *are* mirrored
by the bidi algorithm, which preserves their meaning in RTL.)

At 360 px the English table is ~24 px wider than the screen and scrolls inside
`.table-wrapper` (`overflow-x: auto`); the alternative was dropping below the
repo's 1.08rem floor for table text.

---

## מטאורים / Section index

**File:** `index.html`

Wrapper page that embeds `meteors.html`, `sporadic.html`, `terminology.html`,
`scale.html`, `shower-speeds.html` and `meteor-brightness.html` as auto-sized
iframes, with a single theme/language control that broadcasts to all panels via
`postMessage`.

Two things to know: the auto-sizing reads `contentWindow.document`, which only
works when the pages are **served** — from `file://` Chrome treats each iframe as
an opaque origin and every panel falls back to a flat 800 px (the `postMessage`
theme/language broadcast still works). And sizing is re-run on `window.resize`,
not just in the five-second retry burst after load: measured 60 ms after a
1280→390 resize, three panels were 155–338 px short of their content.

---

> **Style note:** all pages in this folder follow the project's standard simulation look — dark-by-default, orange/cyan palette with glow, centered header with theme + language pills, `.explain-card` blocks, HiDPI canvases and the standard attribution footer.
