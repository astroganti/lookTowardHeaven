# Chapter 1: Behold the Heavens / הבט נא השמיימה

Opening chapter introducing the wonder and accessibility of observational astronomy.

## Contents

- Introduction to the night sky
- Why observe the heavens
- What you can see with the naked eye
- Historical perspectives

## Simulations

### `behold-the-heavens.html` — the journey outward

A single continuous journey that visualizes the whole idea of the book: we start
on the surface of the Earth, look up, and lift off — moving farther and farther
from home, layer by layer, in the same order as the book's chapters:

1. **On Earth** — a stargazer under the night sky (title)
2. **The atmosphere** — blue sky, clouds, a rainbow
3. **The edge of the air** — meteors, aurora, noctilucent clouds, Earth's limb
4. **The Moon**
5. **The Sun**
6. **The Solar System** — the planets orbiting
7. **The stars** — distant suns and constellations (our Sun becomes one dot)
8. **The deep universe** — a nebula, a star cluster, a spiral galaxy
9. **Closing** — a field of galaxies, title reprise

Each stop shows a large **caption** (Hebrew primary / English toggle) plus a running
**altitude chip** so the sense of "always moving farther out" is explicit. The captions
are intentionally oversized because they double as the on-screen text for a narrated video.

Controls: play/pause (also **Space**), restart (**R**), step between stops (⏮/⏭),
scrub the timeline, and a speed slider. Standard dark/light + bilingual toggles.
The canvas always stays "space-dark" (light/print mode only restyles the page chrome).

### 🎬 Reel mode — a special mode unique to this simulation

This is the one simulation in the repo built to be **recorded as a vertical mobile
video**. Clicking **«🎬 מצב סרטון (Reel)»** switches to a dedicated

- **1080 × 1920 canvas (9:16)** — exactly the resolution and aspect ratio of
  **Facebook Reels** and **YouTube Shorts**. The backing store is fixed at
  1080×1920 (it is *not* run through the adaptive `fitCanvasDPR`), so the recording
  is always full-resolution regardless of the on-screen display size.
- Captions and the altitude chip are drawn **inside the canvas** and kept in a
  **mobile "safe zone"** (clear of the top ~10% and bottom ~18% where the Reels/Shorts
  platform overlays its own UI), so nothing important gets covered.

**Recording without any screen-capture software:** the **«⏺ הקלט / Record»** button
uses `canvas.captureStream()` + `MediaRecorder` to record the canvas bitmap directly
and download a full-quality **WebM** (`look-toward-heaven-reel.webm`). Because it
captures the canvas pixels — not the page — the on-screen control bar is **never** in
the recording. Recording restarts the journey from the beginning and stops
automatically at the end. Add your narration afterward in any video editor.

A slim floating control bar (play/restart/record/exit) auto-dims after a couple of
seconds and reappears on mouse move/tap. **Esc** also exits Reel mode.

> Why this mode is special: every other simulation in the repo is a landscape,
> desktop-and-mobile-responsive page. This one additionally produces a portrait
> 9:16 video file, on purpose, for social-media promotion of the book.

### Imagery

The Earth, Moon, Sun, nebula, galaxy and star-cluster scenes use **real public-domain
photos** (NASA / NASA-ESA Hubble / STScI). Sources, credits and licenses are in
[`img/CREDITS.md`](img/CREDITS.md); the originals live in `img/*-src.jpg`. They are
embedded — resized and re-encoded — as **data URIs in `images.js`**, so the page stays
self-contained, works from `file://`, and (crucially) the Reel-mode canvas stays
*untainted* — a `file://` `<img>` would taint the canvas and break `MediaRecorder`, but
a same-origin data URI does not. Round bodies are circle-clipped and the deep-sky photos
are edge-vignetted to black and additively blended, so they glow seamlessly on the star
field. If `images.js` is ever missing, every scene falls back to its procedural drawing.

Technology: plain HTML5 Canvas + JS, no framework, works from `file://`.
Bilingual (`T_` object), dark/light page chrome, adaptive `fitCanvasDPR` for the
regular-mode canvas, pointer/touch + keyboard controls.
