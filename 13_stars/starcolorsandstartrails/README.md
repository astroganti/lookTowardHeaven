# Star Colors and Star Trails / צבעי כוכבים ושבילי כוכבים

Interactive simulation covering stellar color, the Hertzsprung–Russell diagram, star trails, and main-sequence physics.

## File

**[star-colors-trails.html](star-colors-trails.html)** — open directly in any modern browser, no server needed.

## Panels

### Hertzsprung–Russell Diagram
- 30 real stars plotted by temperature vs. absolute magnitude
- Stars colored by spectral type (O=blue → M=red), sized by luminosity
- Main sequence band, giant and supergiant regions, white dwarf region labeled
- Click any star for name, spectral type, temperature, luminosity, and distance

### Star Trails
- Polar projection of the northern sky centered on Polaris
- 22 bright stars with arc trails colored by spectral type
- Adjustable exposure time (1–8 hours) and animation speed
- Hover a star to see its name and hour angle; animated with play/pause controls

### Main-Sequence Star Simulator
- Logarithmic mass slider: 0.08 – 60 M☉ (red dwarf to massive O star)
- Preset buttons: Proxima, 61 Cyg, Sun, Sirius, Rigel
- Animated star canvas with Sun as a size reference
- Live readout: temperature, luminosity, radius, lifetime, absolute magnitude
- Spectral badge updates color and designation (e.g. G2V) as mass changes
- Diamond marker moves on the H-R diagram tracking the star's position

## Features

- Bilingual Hebrew/English toggle
- Dark mode (default) and light mode
- Fully self-contained single HTML file (no dependencies)

## Technology

JavaScript ES6+, HTML5 Canvas — no framework or build step required.
