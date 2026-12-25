# Double Stars / כוכבים כפולים

Interactive simulation for observing binary and multiple star systems through a virtual telescope eyepiece, with orbital mechanics for visual binaries.

## File

**[double-stars.html](double-stars.html)** — open directly in any modern browser, no server needed.

## Systems

### Mizar & Alcor
- Three-level multiple system in Ursa Major
- Naked-eye pair: Mizar + Alcor (708″ separation)
- Telescope pair: Mizar A + Mizar B (14.4″ separation); Alcor is drawn at its real position angle, 71°
- Different zoom levels reveal each pair

### Albireo (β Cygni)
- Showpiece color-contrast double at the foot of Cygnus
- Gold (K3 giant) + blue (B8 dwarf) pair, 34.4″ separation
- No orbital solution — chance alignment or very wide orbit

### Castor (α Geminorum)
- Visual binary with full orbital solution, period ≈ 445 years
- Kepler equation solver + Thiele-Innes sky-projection
- Year slider 1800–2200 with animation; orbit diagram with arcsec rings

### 61 Cygni
- First star with measured parallax (Bessel, 1838)
- Visual binary, period ≈ 678 years
- Year slider + animated orbit diagram

## Features

- Virtual telescope eyepiece with 1×/2×/4×/8× zoom
- Radial-gradient star glow colored by spectral type
- N/E orientation arrows; separation and position-angle readout
- Orbit diagram: full ellipse path, periastron marker, concentric arcsec rings
- Bilingual Hebrew/English toggle
- Dark mode (default) and light mode

## Technology

JavaScript ES6+, HTML5 Canvas — no framework or build step required.
