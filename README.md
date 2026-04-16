# Look Toward Heaven / הבט נא השמיימה

Interactive simulations and tools accompanying the Hebrew-language observational astronomy book by Gadi Eidelheit.

**GitHub:** [gadieid/lookTowardHeaven](https://github.com/gadieid/lookTowardHeaven)

---

## Simulations & Interactive Tools

### Ch 05 — A Bit of Optics
| File | Description |
|------|-------------|
| [sky-optics.html](05_abitofoptics/sky-optics.html) | Interactive optical principles — refraction, lenses, and the eye |
| [polarization.html](05_abitofoptics/polarization.html) | Visualizes light polarization and how polarizing filters work |

### Ch 06 — Atmosphere
| File | Description |
|------|-------------|
| [rainbow-geometry.html](06_atmosphere/rainbow/rainbow-geometry.html) | Ray-tracing simulation showing how rainbows form inside a raindrop |
| [reflection-vs-reflected.html](06_atmosphere/rainbow/reflection-vs-reflected.html) | Compares primary and secondary rainbow geometry |
| [create_cyanometer.html](06_atmosphere/thebluesky/create_cyanometer.html) | Digital cyanometer for estimating sky-blue intensity |

### Ch 07 — The Celestial Sphere
| File | Description |
|------|-------------|
| [night-vision.html](07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html) | Interactive dark-adaptation simulation showing how the eye adjusts to the dark |
| [greek_alphabet.html](07_thecelestialsphere/greek_alphabet.html) | Reference page for Greek letters used in star designations |
| [greek_letters_games.html](07_thecelestialsphere/greek_letters_games.html) | Quiz game for learning the Greek alphabet used in astronomy |

### Ch 09 — Constellations
| File | Description |
|------|-------------|
| [constellationsquiz/index.html](09_constellations/constellationsquiz/index.html) | Identify constellation shapes on a star map — three difficulty levels |
| [planisphere/index.html](09_constellations/planisphere/index.html) | Interactive planisphere showing the night sky for any date and latitude |

### Ch 10 — From the Lower Atmosphere to the Moon
| File | Description |
|------|-------------|
| [meteors/meteors.html](10_fromtheloweratmospheretothemoon/meteors/meteors.html) | Animated meteor shower simulation with adjustable radiant and rate |
| [meteors/sporadic.html](10_fromtheloweratmospheretothemoon/meteors/sporadic.html) | Sporadic meteor background rate visualizer |
| [meteors/scale.html](10_fromtheloweratmospheretothemoon/meteors/scale.html) | Scale comparison of meteor sizes and heights in the atmosphere |
| [meteors/terminology.html](10_fromtheloweratmospheretothemoon/meteors/terminology.html) | Illustrated glossary of meteor and meteorite terms |

### Ch 11 — The Moon
| File | Description |
|------|-------------|
| [moon-phases.html](11_themoon/changingappearance/moon-phases.html) | Draggable orbital diagram linked to a live Moon phase disc with terminator |
| [orange-moon.html](11_themoon/orangemoonandthemoonillusion/orange-moon.html) | Simulates the orange Moon near the horizon with atmospheric reddening |
| [moon_size_simulation.html](11_themoon/sizeofthemoon/moon_size_simulation.html) | Demonstrates the Moon-illusion: why the Moon looks larger near the horizon |
| [moon_features_game.html](11_themoon/surfacefeatures/moon_features_game.html) | Click-to-identify game for craters and maria using real LRO photography |
| [crater_size_sim.html](11_themoon/surfacefeatures/crater_size_sim.html) | Compares lunar crater sizes to familiar Earth landmarks |
| [librations.html](11_themoon/librations/librations.html) | Animates lunar libration using the real LRO photo shifting east–west and north–south, with geometry panels explaining each cause |
| [moon-monthly-motion.html](11_themoon/motionofthemoonduringthemonth/moon-monthly-motion.html) | Zodiac-wheel + side-view showing the Moon racing the full ecliptic in 27 days while the Sun takes a year — the same path, 13× faster |

### Ch 12 — The Sun
| File | Description |
|------|-------------|
| [seasons-simulation.html](12_thesun/seasons/seasons-simulation.html) | Dual-view (orbital + observer) simulation of how Earth's axial tilt drives the seasons |
| [fusion_and_structure.html](12_thesun/structureregionsandprocesses/fusion_and_structure.html) | Illustrated explainer of the Sun's internal structure, regions, and energy processes |

### Ch 14 — Solar System
| File | Description |
|------|-------------|
| [orbital-periods-distances.html](14_solarsystem/planets/orbital-periods-distances.html) | Two animated orreries with bilingual labels, synced time scale, and presentation mode |
| [retrograde-motion.html](14_solarsystem/retrogrademotion/retrograde-motion.html) | Shows why superior planets appear to reverse direction as Earth overtakes them |

### Ch 16 — Stars
| File | Description |
|------|-------------|
| [findingtimeusingstars/index.html](16_stars/findingtimeusingstars/index.html) | "Big Dipper Clock" — use circumpolar star positions to estimate the time of night |

---

## Repository Layout

One directory per chapter; each simulation lives in a named sub-directory alongside its `README.md`.

```
lookTowardHeaven/
├── 05_abitofoptics/
├── 06_atmosphere/
│   ├── rainbow/
│   └── thebluesky/
├── 07_thecelestialsphere/
├── 09_constellations/
│   ├── constellationsquiz/
│   └── planisphere/
├── 10_fromtheloweratmospheretothemoon/
│   └── meteors/
├── 11_themoon/
│   ├── changingappearance/
│   ├── librations/
│   ├── motionofthemoonduringthemonth/
│   ├── orangemoonandthemoonillusion/
│   ├── sizeofthemoon/
│   └── surfacefeatures/
├── 12_thesun/
│   ├── seasons/
│   └── structureregionsandprocesses/
├── 14_solarsystem/
│   ├── planets/
│   └── retrogrademotion/
└── 16_stars/
    └── findingtimeusingstars/
```

## Technology Stack

- **JavaScript ES6+ / HTML5 Canvas** — all interactive simulations, no framework dependencies
- **Astronomy Engine** (Don Cross / cosinekitty) — accurate astronomical calculations in JS
- **Python 3.10+** — data scripts, calculations, plots (NumPy, Matplotlib, Astropy)

## Licensing

- **Code & scripts:** CC BY-NC 4.0 — attribution required, non-commercial only
- **Author's photos:** All Rights Reserved
- **Third-party materials:** public domain or CC variants, noted per item

## Credits

**Author:** Gadi Eidelheit
**Astronomy Engine:** Don Cross (cosinekitty)
