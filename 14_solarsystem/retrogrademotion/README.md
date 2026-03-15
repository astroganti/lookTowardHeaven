# תנועה אחורית / Retrograde Motion

Interactive simulation explaining the retrograde motion of Mars.

## Files

| File | Description |
|------|-------------|
| `retrograde-motion.html` | **Bilingual** — Hebrew/English toggle, starts in Hebrew |
| `retrograde-motion-he.html` | Hebrew only |
| `retrograde-motion-en.html` | English only |

## What the simulation shows

Three synchronized panels:

1. **Heliocentric orbital view** (Copernicus) — top-down view of Earth and Mars orbiting the Sun, with a projection line showing the apparent direction of Mars
2. **Geocentric view** (Ptolemy) — Earth at center, Mars moving on a deferent + epicycle, producing visible loops
3. **Sky strip** — apparent path of Mars against background stars; blue = prograde, red = retrograde with glow; auto-zooms during retrograde

## Key features

- Auto-slows 5× during retrograde phases
- Dynamic zoom on sky strip centres the retrograde arc
- Each retrograde loop starts at a different height (synodic period ≠ Mars orbital period)
- Dark/light theme toggle
- Step forward / step back controls
- Bilingual file: live Hebrew ↔ English toggle, page direction (RTL/LTR) switches instantly

## Physics

- Earth: T = 1.00 yr, R = 1.00 AU
- Mars: T = 1.88 yr, R = 1.524 AU
- Synodic period: ~2.13 yr
