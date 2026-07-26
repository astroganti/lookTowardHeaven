# The Blue Sky / השמיים הכחולים

## `create_cyanometer.html`

**ציאנומטר — a printable ring of blue shades.** Build a cyanometer, save it as an A4
PNG at 300 DPI, print it, hold it up against the zenith and read off the number that
matches. After the instrument Horace-Bénédict de Saussure built in 1789 and used to
measure the blue of the sky above Mont Blanc.

Controls: outer radius, inner radius, and the number of shades (16–64). The centre of
the ring carries the author's name, the book title, and a QR code to the repository.

Bilingual (Hebrew RTL default / English) with a 🌐 toggle, and a 🌙/☀️ theme toggle
(dark default). **The preview card stays white in both themes on purpose** — it is a
proof of the print, and a cyanometer is a colour-matching tool, so a tinted surround
would shift how every band reads.

### Things worth knowing before editing

- **The segment colour is `i/(numSeg-1)`, not `i/numSeg`.** With the latter the ramp
  tops out at `(n-1)/n` and the palette's darkest blue `rgb(8,48,107)` is never drawn
  at all — a cyanometer missing its dark end mis-scores exactly the deep zenith blues
  it exists to measure. (Fixed July 2026.)
- **Segment numerals pick black or white by measured contrast**, not by a fixed
  threshold. The black/white crossover on this palette sits at t ≈ 0.72, where the
  better of the two still reaches 4.68:1; the old `t > 0.5` rule put white on mid-blue
  at 2.89:1. Worst case now 4.60:1 across 16–64 segments — all above WCAG AA.
- **The QR code comes from a CDN** (`qrcode` on jsdelivr) — this and
  `06_atmosphere/rainbow/rainbow-geometry.html` (Google Fonts) are the repo's external
  dependencies besides ch12 follow-the-sun's Leaflet. Offline the library never
  arrives; the space it would have filled now carries the repo URL as text, rather
  than exporting a finished-looking A4 with a blank hole in it.
- **Canvas text inherits the document's direction.** On the RTL page `"github.com/"`
  rendered as `"/github.com"` — the trailing slash is bidi-neutral and jumps to the
  front. That Latin run sets `ctx.direction = 'ltr'` explicitly. The same applies to
  DOM strings: the Hebrew save-button label keeps the `A4 · 300 DPI · PNG` spec on its
  own LRM-fenced line instead of inline, where the parentheses reordered.

Mobile-verified at 390/360 px in both languages.

## `create_cyanometer.py`

Python generator for the same artwork, for batch/offline production.
