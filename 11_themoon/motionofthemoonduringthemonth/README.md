# תנועת הירח במהלך החודש / Motion of the Moon During the Month

Three complementary simulations of the Moon's monthly motion.

## `moon-month-horizon.html` — הירח מליל לליל (the observer's view)

A whole synodic month (29.53 days) as one person on Earth actually sees it —
one "snapshot" per day, no intraday motion:

- **First half (waxing), fixed moment = just after sunset:** day 1 opens with a
  very thin crescent low in the west (ראש חודש in the Hebrew version); each day
  the Moon appears ~12° farther **east** and fuller, until the full moon rises in
  the east exactly at sunset (ט״ו).
- **Second half (waning), fixed moment = before sunrise (~06:00):** the Moon —
  now watched in the morning sky — keeps marching east and thins out, until the
  last old crescent rises just ahead of the Sun, and then vanishes (המולד).

South-facing panorama (east on the left, west on the right), ghost trail of the
previous days — **each ghost is the Moon itself in that day's phase**, faded with
age, with its day number (toggleable) — big always-on phase card (photo + computed
terminator, day number, phase name, % lit, observation time), milestone captions
sized for video narration, compass + below-horizon Sun markers.

**Hebrew-calendar framing appears only in the Hebrew version** (א׳…כ״ט dates,
ראש חודש / ט״ו / מולד); the English version is astronomy-only ("Day N of 29.5").

**Deliberate simplifications** (stated on the page): the Moon is drawn on a low
arc near the horizon all month so everything fits one panorama — in reality it
crosses the sky much higher mid-way through each half. And the crescent's
orientation (the tilt of the terminator) really varies a great deal with the
seasons, the hour and the observer's location on Earth — **no attempt was made
to rotate the Moon** in this simulation; the shadow line is always vertical.

### 🎬 Video recording — both modes
Like the chapter-01 intro sim, this page is built to be recorded and narrated:

- **Regular (landscape) mode** has its own ⏺ Record button — records the
  landscape canvas directly via `captureStream()` + `MediaRecorder` and downloads
  `moon-month-landscape.webm`.
- **Reel mode** opens a dedicated **1080×1920 (9:16)** canvas (Facebook Reels /
  YouTube Shorts resolution), captions and the phase card kept inside the mobile
  safe zone; ⏺ Record downloads `moon-month-reel.webm` at full resolution.
- Recording restarts the month and stops automatically at its end; the control
  bars are never part of the recording.

**Imagery:** the Moon disc is the public-domain **NASA LRO nearside mosaic**
(embedded as a data URI in `moon-img.js` so the canvas stays untainted for
MediaRecorder and the page works from `file://`). Source and license:
[`01_beholdtheheavens/img/CREDITS.md`](../../01_beholdtheheavens/img/CREDITS.md).
The phase shadow (terminator) is computed and drawn over the photo; if
`moon-img.js` is missing the page falls back to a procedural drawing.

## `moon-monthly-motion.html`
The Moon's journey through the zodiac: wheel view (Earth at the centre, Moon and
Sun moving through the constellations) + side view of the ecliptic — sidereal
vs synodic month.

## `moon-path-around-sun.html`
The Moon's true path around the **Sun** over a year — a gentle wave that is
always concave toward the Sun (with the famous enlargement slider showing why
it never loops at true scale).

---
Technology: plain HTML5 Canvas + JS, no framework, works from `file://`.
Bilingual (Hebrew primary / English toggle), dark + light themes, adaptive
HiDPI canvas, mobile-clean at 390/360 px.

## Things worth knowing before editing (moon-path-around-sun)

- **The close-up inset cannot be square.** One scallop is a fixed 27.3 days
  whatever the enlargement, while its amplitude scales with it, so a single
  scallop is intrinsically ~4.6:1 wide and shallow. The old inset also scaled
  by a magic `+0.416 AU` term (22 days of Earth travel) that swamped the
  Moon-orbit radius (0.051 AU even at ×20), giving a 1.8px wave at ×1. It now
  sizes the day window from the enlargement and fits the path's bounding box,
  in a 360×250 frame — 5.2% / 15.9% / 25.8% of canvas height at ×1 / ×20 / ×45.
  Do not "restore" a square inset; the dead lower third was that mismatch.
- **Do not clip the inset window to `[0, T_YEAR]`.** `moonPos`/`earthPos` are
  continuous in `d`; clipping left the Moon path ending mid-frame against a
  full-length Earth arc whenever the sim ran near the year wrap.
- **`applyLang` must not mutate the shared `T` object.** It used to end with
  `L.fwd='קדימה'`, which overwrote the row *label* `fwd` — so "מהירות הירח
  במסגרת השמש" read "קדימה" from the very first paint. The direction words live
  in `fwdW`/`backW`; keep them separate.
- `T.he`/`T.en` once carried a **duplicate `lang:` key** (the BCP-47 code and
  the button caption), and the caption won, so the document reported
  `<html lang="English">`. The button caption is `langBtn`.
- Neither canvas has a pointer handler, so they must not set `touch-action:
  none` — that only made ~660px of the phone page unscrollable.
