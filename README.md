# Look Toward Heaven / הבט נא השמיימה

Interactive simulations and tools accompanying the Hebrew-language observational astronomy book by Gadi Eidelheit.

**GitHub:** [astroganti/lookTowardHeaven](https://github.com/astroganti/lookTowardHeaven)

All simulations are bilingual (Hebrew primary, English toggle), framework-free HTML5 Canvas, with dark (screen) and light (print) themes.

---

## Simulations & Interactive Tools

The book website (shamayma.co.il) builds its list of chapters and simulations from [`site/book.json`](site/book.json); `python3 site/check_book.py` checks it against the book.

### Ch 01 — Behold the Heavens
| File | Description |
|------|-------------|
| [behold-the-heavens.html](01_beholdtheheavens/behold-the-heavens.html) | The book's opening journey — one continuous zoom outward from a stargazer on Earth through the atmosphere, Moon, Sun, solar system, stars and deep sky, in chapter order; built to be played, recorded (9:16 reel mode, WebM) and narrated |

### Ch 02 — From the Sources
| File | Description |
|------|-------------|
| [from-the-sources.html](02_fromthesources/from-the-sources.html) | Curated Jewish textual sources on astronomy, with a three-way language selector |

### Ch 03 — Introduction
| File | Description |
|------|-------------|
| [nightfall.html](03_introduction/nightfall.html) | Asimov's "Nightfall" six-sun Lagash system — orrery + sky chart with a rare eclipse |

### Ch 04 — A Bit of Geometry
| File | Description |
|------|-------------|
| [hand-measure.html](04_abitofgeometry/hand-measure.html) | Your hand as a protractor — draggable gestures (1°–20°) over accurate sky scenes, with a similar-triangles geometry panel |

### Ch 05 — A Bit of Optics
| File | Description |
|------|-------------|
| [sky-optics.html](05_abitofoptics/sky-optics.html) | Optical phenomena — reflection, refraction, dispersion, diffraction, interference |
| [polarization.html](05_abitofoptics/polarization.html) | Visualizes light polarization and how polarizing filters work |

### Ch 06 — Atmosphere
| File | Description |
|------|-------------|
| [rainbow-geometry.html](06_atmosphere/rainbow/rainbow-geometry.html) | Ray-tracing simulation showing how rainbows form inside a raindrop |
| [reflection-vs-reflected.html](06_atmosphere/rainbow/reflection-vs-reflected.html) | Compares primary and secondary (anti-solar) rainbow geometry |
| [create_cyanometer.html](06_atmosphere/thebluesky/create_cyanometer.html) | Digital cyanometer for estimating sky-blue intensity |
| [clouds.html](06_atmosphere/clouds/clouds.html) | Cloud atlas by altitude (sea level to 90 km) with real photos, why noctilucent clouds glow, and a Schmidt–Appleman contrail predictor |
| [halos-and-arcs.html](06_atmosphere/halosandotherarcs/halos-and-arcs.html) | Ice-crystal halo display — an all-sky dome built by Monte-Carlo ray tracing through hexagonal crystals (22°/46° halos, sun dogs, tangent arcs, circumzenithal & circumhorizontal arcs, parhelic circle, sun pillar) plus a prism panel showing why the light piles up at 22° |
| [seeing-transparency.html](06_atmosphere/qualityindicesforskyviewing/seeing-transparency.html) | Seeing vs transparency — two independent ratings of the air, shown as three live eyepieces (double star, Jupiter, faint galaxy) wrecked in different ways by two sliders, with four real-night presets and the Antoniadi/extinction scales |

### Ch 07 — The Celestial Sphere
| File | Description |
|------|-------------|
| [night-vision.html](07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html) | Interactive dark-adaptation simulation showing how the eye adjusts to the dark |
| [greek_alphabet.html](07_thecelestialsphere/greek_alphabet.html) | Reference page for Greek letters used in star designations |
| [greek_letters_games.html](07_thecelestialsphere/greek_letters_games.html) | Quiz game for learning the Greek alphabet used in astronomy |
| [sky-rotation.html](07_thecelestialsphere/motionofthecelestialsphere/sky-rotation.html) | Diurnal motion — all-sky fisheye + flat-horizon panorama, latitude slider, circumpolar trails, side-view celestial sphere |
| [constellationsquiz/index.html](07_thecelestialsphere/constellations/constellationsquiz/index.html) | Identify constellation shapes on a star map — multiple difficulty levels |
| [planisphere/index.html](07_thecelestialsphere/planisphere/index.html) | Curated links page of planisphere resources |
| [seasonal-asterisms.html](07_thecelestialsphere/constellations/seasonal-asterisms/seasonal-asterisms.html) | The Summer Triangle and the Winter Hexagon — one all-sky locator from Israel with a season toggle (serves both subchapters) |
| [ecliptic-constellations.html](07_thecelestialsphere/constellationsontheecliptic/ecliptic-constellations.html) | Constellations on the ecliptic — the Sun through the 13 real IAU constellations vs the 12 equal 30° signs |

### Ch 08 — From the Lower Atmosphere to the Moon
| File | Description |
|------|-------------|
| [meteors/meteors.html](08_fromtheloweratmospheretothemoon/meteors/meteors.html) | Animated meteor shower simulation with adjustable radiant and rate |
| [meteors/sporadic.html](08_fromtheloweratmospheretothemoon/meteors/sporadic.html) | Sporadic vs shower meteors visualizer |
| [meteors/scale.html](08_fromtheloweratmospheretothemoon/meteors/scale.html) | Scale comparison of meteor sizes and brightness |
| [meteors/terminology.html](08_fromtheloweratmospheretothemoon/meteors/terminology.html) | Meteoroid → meteor → meteorite terminology illustrated |
| [meteors/shower-speeds.html](08_fromtheloweratmospheretothemoon/meteors/shower-speeds.html) | Why showers are fast or slow — Earth-orbit vs debris-stream crossing angle, with five real-shower presets |
| [meteors/meteor-brightness.html](08_fromtheloweratmospheretothemoon/meteors/meteor-brightness.html) | What makes a meteor bright — speed & size sliders, material→colour, live magnitude over an animated sky |
| [satelliteviewing/satellite-viewing.html](08_fromtheloweratmospheretothemoon/satelliteviewing/satellite-viewing.html) | Why satellites are visible only around twilight — Earth's shadow cylinder vs the orbit, a real ISS pass that switches off in mid-sky, motion signatures for telling ISS/Starlink/planes/meteors apart, and how orbital altitude sets the speed across the sky |
| [satelliteviewing/real-pass-simulator.html](08_fromtheloweratmospheretothemoon/satelliteviewing/real-pass-simulator.html) | Twenty real ISS and Tiangong passes over Tel Aviv from Heavens-Above — pick a row, watch it replayed over a horizon panorama or a head-tracking follow view, and record it to WebM with the date and clock burned in |
| [meteors/index.html](08_fromtheloweratmospheretothemoon/meteors/index.html) | Meteors — the subchapter's landing page, linking its simulations |
| [meteors/perseid-night.html](08_fromtheloweratmospheretothemoon/meteors/perseid-night.html) | The Night of the Perseids — a whole observing night (12→13 Aug 2026) as a staged, recordable presentation over the real sky |

### Ch 09 — The Moon
| File | Description |
|------|-------------|
| [moon-phases.html](09_themoon/changingappearance/moon-phases.html) | Draggable orbital diagram linked to a live Moon-phase disc with terminator |
| [daily-phase-change.html](09_themoon/changingappearance/daily-phase-change.html) | The Moon night to night — why the phase changes ~1% a day near new/full but 10.6% at the quarters, with a change-band overlay, a projected-terminator explainer, and two quizzes on spotting the exact half and the exact full moon |
| [orange-moon.html](09_themoon/orangemoonandthemoonillusion/orange-moon.html) | The orange Moon near the horizon — atmospheric reddening and the Moon illusion |
| [moon_size_simulation.html](09_themoon/sizeofthemoon/moon_size_simulation.html) | Orbital simulation of the Moon's changing apparent size |
| [sihara.html](09_themoon/sihara.html) | Sihara, a 3D Moon simulator by Netanel Hershkovitz, shown from [sihara.co.il](https://sihara.co.il/) with his permission |
| [moon_features_game.html](09_themoon/surfacefeatures/moon_features_game.html) | Click-to-identify game for craters and maria using real LRO photography |
| [crater_size_sim.html](09_themoon/surfacefeatures/crater_size_sim.html) | Compares lunar and Earth crater sizes |
| [librations.html](09_themoon/librations/librations.html) | Animates lunar libration on a real LRO photo, with geometry panels explaining each cause |
| [moon-monthly-motion.html](09_themoon/motionofthemoonduringthemonth/moon-monthly-motion.html) | Zodiac wheel + side view of the Moon racing the full ecliptic in 27 days |
| [moon-path-around-sun.html](09_themoon/motionofthemoonduringthemonth/moon-path-around-sun.html) | The Moon's true year-long path around the Sun — a gentle 13-scallop wave (always concave to the Sun), never loops; exaggeration slider shows loops only appear if the Moon were ~29× faster; toggle Earth's own smooth orbit to compare wave vs circle |
| [first-last-crescent.html](09_themoon/firstandlastvisibility/first-last-crescent.html) | First and last crescent — when the new Moon is first seen and the old Moon last seen, by the New Moon Society's score or the Rambam's rules |
| [moon-month-horizon.html](09_themoon/motionofthemoonduringthemonth/moon-month-horizon.html) | The Moon from night to night — a full lunar month on the observer's horizon, one snapshot a day |

### Ch 10 — The Sun
| File | Description |
|------|-------------|
| [seasons-simulation.html](10_thesun/seasons/seasons-simulation.html) | Dual-view (orbital + observer) simulation of how axial tilt drives the seasons |
| [fusion_and_structure.html](10_thesun/structureregionsandprocesses/fusion_and_structure.html) | Illustrated explainer of the Sun's internal structure, regions, and energy processes |
| [sunrise-sunset-eot.html](10_thesun/sunriseandsunset/sunrise-sunset-eot.html) | Equation of time & perihelion — why earliest/latest sunrise & sunset shift away from the solstices; EoT curve and analemma |
| [twilight.html](10_thesun/twilight/twilight.html) | Twilight length vs season & latitude — annual twilight-band chart + single-day Sun-altitude curve; midnight sun, polar night, white nights |
| [analemma.html](10_thesun/thesunspathduringtheyear/analemma.html) | The Sun photographed at a fixed hour all year — the figure-8 analemma, with the declination × equation-of-time skeleton beside it |
| [sun-in-constellations.html](10_thesun/thesunspathduringtheyear/sun-in-constellations.html) | The Sun's yearly march through the 13 ecliptic constellations — a "reveal the stars" slider dims the daylight; real IAU entry dates |
| [follow-the-sun.html](10_thesun/followthesun/follow-the-sun.html) | The classic riddle — walk from sunrise to sunset always facing the Sun, on a real map; the east–west drift always cancels, so you land due south (or north) of where you started |
| [saros.html](10_thesun/eclipses/saros/saros.html) | The Saros cycle and how it predicts eclipses |
| [saros_lunar.html](10_thesun/eclipses/saros/saros_lunar.html) | Journey through Saros 122 — a lunar-eclipse series |
| [saros_solar.html](10_thesun/eclipses/saros/saros_solar.html) | Journey through Saros 145 — a solar-eclipse series |
| [sundials.html](10_thesun/sundials/sundials.html) | Sundials — four common types driven by one live Sun, the gnomon's shadow sweeping across the hour lines |
| [tides.html](10_thesun/tides/tides.html) | Tides — the Moon, the Sun and real rivers (the Thames): two bulges, spring and neap tides |

### Ch 11 — Solar System
| File | Description |
|------|-------------|
| [orbital-periods-distances.html](11_solarsystem/planets/orbital-periods-distances.html) | Two animated orreries with synced time scale, Kepler data table, and presentation mode |
| [mars-earth-distance.html](11_solarsystem/planets/mars-earth-distance.html) | Earth–Mars distance over time — Keplerian orbits, real oppositions 1950–2070, light-travel time |
| [kepler-laws.html](11_solarsystem/planetarymotion/kepler-laws.html) | Kepler's three laws as interactive panels — ellipse focus, equal areas, and the T²=a³ graph |
| [retrograde-motion.html](11_solarsystem/retrogrademotion/retrograde-motion.html) | Why superior planets appear to reverse direction as Earth overtakes them |
| [venus-mercury-phases.html](11_solarsystem/venusandmercury/venus-mercury-phases.html) | Phases and maximum elongation of the inferior planets, with an elongation bar |
| [planet-transits.html](11_solarsystem/venusandmercury/planet-transits.html) | Mercury & Venus transits — real NASA contact times, why they are rare, a 660-year timeline, and how Halley's method measured the AU |
| [retrograde-inner-planet.html](11_solarsystem/retrogrademotion/retrograde-inner-planet.html) | Retrograde motion of an inner planet (Mercury / Venus) — backward against the stars, not against the Sun |

### Ch 12 — Far Beyond the Sun
| File | Description |
|------|-------------|
| [beyond-the-sun.html](12_farbeyondthesun/beyond-the-sun.html) | Two modes — an animated light-travel journey Sun→Proxima, and a scale model turning a chosen Sun size into every distance and size |

### Ch 13 — Stars
| File | Description |
|------|-------------|
| [findingtimeusingstars/bigdipperclock.html](13_stars/findingtimeusingstars/bigdipperclock.html) | "Big Dipper Clock" — use circumpolar star positions (Big Dipper + Cassiopeia rotating around Polaris) to estimate the time of night; date/time/GPS, drag-to-rotate, time-lapse, real sidereal-time readout. Bilingual, dark/light, single self-contained file |
| [double-stars.html](13_stars/doublestars/double-stars.html) | Double-star systems and how they orbit |
| [star-colors-trails.html](13_stars/starcolorsandstartrails/star-colors-trails.html) | Star colours (blackbody temperature) and star trails |
| [variable-stars.html](13_stars/variablestars/variable-stars.html) | Variable-star light curves |
| [stellar-occultation-series.html](13_stars/stellaroccultations/stellar-occultation-series.html) | Bright-star occultations by the Moon come in multi-year series — the regression of the lunar nodes sweeps the Moon's path across the few bright stars in reach |

### Ch 14 — Deep Sky Objects
| File | Description |
|------|-------------|
| [open-cluster-age.html](14_deepskyobjects/openclusters/open-cluster-age.html) | Reading an open cluster's age from star colour — appearance reddens with age beside an H-R diagram with a sliding main-sequence turnoff |
| [shapley-globulars.html](14_deepskyobjects/globularclusters/shapley-globulars.html) | Shapley's globular clusters — sky map, bird's-eye reveal, and edge-on view showing the Sun is off-centre in the Galaxy |
| [milky-way.html](14_deepskyobjects/milkyway/milky-way.html) | The Milky Way as an all-sky band, with latitude, sky-rotation, and Bortle light-pollution controls |
| [zodiacal-light.html](14_deepskyobjects/zodiacallight/zodiacal-light.html) | The zodiacal-light cone along the ecliptic vs the brighter Milky Way band — season, time, and Bortle controls |
| [star-formation-nebula-to-cluster.html](14_deepskyobjects/nebulae/star-formation-nebula-to-cluster.html) | From nebula to star cluster — a time-lapse of a molecular cloud collapsing into an open cluster |
| [surface-brightness.html](14_deepskyobjects/galaxies/surface-brightness.html) | Surface brightness — why Andromeda (magnitude 3.4) is hard to see: its light is spread over six full Moons |

### Extra Material (not a book chapter)
*Not part of the book — simulations on subjects outside the book's chapters.*

| File | Description |
|------|-------------|
| [moon-trajectories.html](99_extramaterial/moon-trajectories.html) | Five ways to fly from Earth to the Moon — direct (Luna 2), Apollo free-return, phasing loops (Beresheet / Chandrayaan-3), low-energy ballistic transfer (Hiten / GRAIL / CAPSTONE), and ion spiral (SMART-1) — animated, with a transit-time-vs-propellant trade chart and per-mission data |
| [interplanetary-transfer.html](99_extramaterial/interplanetary-transfer.html) | The Hohmann transfer & launch windows for Mars and Jupiter — a heliocentric orrery showing the phase angle, the once-per-synodic-period launch window (Mars ~26 mo, Jupiter ~13 mo), and several spacecraft in flight at once for Jupiter |

---

## Repository Layout

One directory per book chapter (15, in the book's order), one sub-directory per book subchapter; each simulation lives in a named sub-directory alongside its `README.md`.
Only sub-directories that contain a simulation are listed below — see `docs/STRUCTURE.md` for the
complete sub-chapter map, including the ones still empty.

```
lookTowardHeaven/
├── 01_beholdtheheavens/
├── 02_fromthesources/
├── 03_introduction/
├── 04_abitofgeometry/
├── 05_abitofoptics/
├── 06_atmosphere/
│   ├── clouds/
│   ├── halosandotherarcs/
│   ├── qualityindicesforskyviewing/
│   ├── rainbow/
│   └── thebluesky/
├── 07_thecelestialsphere/
│   ├── constellations/            # קבוצות כוכבים (+ quiz, seasonal-asterisms)
│   ├── constellationsontheecliptic/
│   ├── guidelinesandtipsforskyviewing/
│   ├── motionofthecelestialsphere/
│   └── planisphere/
├── 08_fromtheloweratmospheretothemoon/
│   ├── meteors/
│   └── satelliteviewing/
├── 09_themoon/
│   ├── changingappearance/
│   ├── librations/
│   ├── motionofthemoonduringthemonth/
│   ├── orangemoonandthemoonillusion/
│   ├── sizeofthemoon/
│   └── surfacefeatures/
├── 10_thesun/
│   ├── eclipses/                  # ליקויים (saros/)
│   ├── followthesun/
│   ├── seasons/
│   ├── structureregionsandprocesses/
│   ├── sundials/
│   ├── sunriseandsunset/
│   ├── thesunspathduringtheyear/
│   ├── tides/
│   └── twilight/
├── 11_solarsystem/
│   ├── planetarymotion/
│   ├── planets/
│   ├── retrogrademotion/
│   └── venusandmercury/
├── 12_farbeyondthesun/
├── 13_stars/
│   ├── doublestars/
│   ├── findingtimeusingstars/
│   ├── starcolorsandstartrails/
│   ├── stellaroccultations/
│   └── variablestars/
├── 14_deepskyobjects/
│   ├── galaxies/
│   ├── globularclusters/
│   ├── milkyway/
│   ├── nebulae/
│   ├── openclusters/
│   └── zodiacallight/
└── 99_extramaterial/        # not part of the book
```

## Technology Stack

- **JavaScript ES6+ / HTML5 Canvas** — all interactive simulations, no framework dependencies
- **Astronomical calculations** — implemented inline per page (sidereal time, equatorial→horizontal coordinates, Kepler's equation); no external astronomy library
- **Python 3.10+** — data scripts, calculations, plots (NumPy, Matplotlib, Astropy)

## Licensing

- **Code & scripts:** CC BY-NC 4.0 — attribution required, non-commercial only
- **Author's photos:** All Rights Reserved
- **Third-party materials:** public domain or CC variants, noted per item

## Credits

**Author:** Gadi Eidelheit
**Star data:** Hipparcos catalog via the SIMBAD Astronomical Database
