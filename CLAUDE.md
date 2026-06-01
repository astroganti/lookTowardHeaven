# Project Context: Look Toward Heaven

## The Book
**Title:** Look Toward Heaven / הבט נא השמיימה
**Author:** Gadi Eidelheit / גדי איידלהייט
**Purpose:** A comprehensive Hebrew-language guide to observational astronomy combining scientific content with practical sky-watching guidance.
**GitHub:** https://github.com/gadieid/lookTowardHeaven

## Repository Role
Holds all code, scripts, interactive tools, and supporting materials that accompany the book — one directory per chapter. Not the manuscript itself.

## Technology Stack
- **Python 3.10+** — data scripts, calculations, plots (NumPy, Matplotlib, Astropy)
- **JavaScript (ES6+) / HTML5 Canvas** — interactive browser simulations, no framework dependencies
- **Astronomy Engine** (Don Cross / cosinekitty) — accurate astronomical calculations in JS

## Licensing (see LICENSE.md)
- **Code & scripts:** CC BY-NC 4.0 — attribution required, non-commercial only
- **Author's photos:** All Rights Reserved — personal viewing only, no modifications
- **Third-party materials:** public domain or CC variants, noted per item

## Conventions
- Each subchapter directory contains a `README.md` and its associated scripts/pages
- Python scripts named `create_<tool>.py`; standalone pages named `create_<tool>.html` or `index.html`
- Attribution in all output files must link to the GitHub repository above
- Bilingual content: **Hebrew primary, English secondary** (toggle button always present)

## Typography (HTML pages)
- Base body font size: **1.05–1.1rem** (≈ 12% larger than browser default 16px)
- Headings: use `clamp()` — h1 min `1.3rem`, h2 min `1.15rem`
- Table/data text: minimum **0.92rem**
- Labels, notes, captions: minimum **0.88rem**
- Canvas labels (drawn via JS): minimum **13px**, prefer **14px**
- Control buttons: minimum **15px**
- All new HTML pages must follow these sizes; existing pages should be updated when touched

## Constellation Hebrew Names
**IMPORTANT:** All Hebrew constellation names throughout the project **must use** `/09_constellations/constellations-heb.csv` as the authoritative source.

- **Location:** `09_constellations/constellations-heb.csv`
- **Format:** CSV with three columns: `שם בעברית, שם בלועזית, סימון לטיני` (Hebrew name, English name, Latin code)
- **Coverage:** 89 IAU official constellations (including Serpens listed 3 ways: generic + Caput + Cauda)
- **Updates:** Any new tools, pages, or visualizations referencing constellations must source Hebrew names from this file
- **Example:** Aquarius → "דלי" (not "דלי המים"), Lepus → "ארנבת" (not "ארנב")

**In code:**
- Python scripts: Load and parse the CSV, map English constellation names to Hebrew
- JavaScript/HTML: Pre-process CSV into data structures (as done in `09_constellations/constellationsquiz/`)
- Do NOT hardcode constellation names; maintain the CSV as single source of truth

---

## HTML Simulation Conventions
These apply to every new interactive page. Follow them without being asked.

### Default page structure
- Starts in **dark mode** (`<body class="dark">`)
- CSS custom properties for theming: `--bg`, `--text`, `--accent`, `--btn-bg`, `--btn-txt`, `--sec-bg`, `--sec-bdr`, `--note`, `--canv-bg`, `--glow`
- `.dark` class on `body` switches all vars; `toggleTheme()` toggles the class
- Canvas containers use `<div class="cw"><canvas ...></canvas></div>` — CSS makes canvas `width:100%; height:auto`

### Bilingual pattern
```javascript
const T = {
  he: { dir:'rtl', lang:'he', title:'...', /* all strings */ },
  en: { dir:'ltr', lang:'en', title:'...', /* all strings */ },
};
function applyLang(lang) {
  const t = T[lang];
  document.documentElement.lang = t.lang;
  document.documentElement.dir  = t.dir;
  // set all element textContent from t.*
}
```
- Language toggle button: `<button id="langBtn" onclick="toggleLang()">🌐 English</button>`
- Default language: `let currentLang = 'he'`

### Theme button text (standard across all sims — do not vary)
- Hebrew: `🌙 תצוגת מסך` (dark) / `☀️ תצוגת הדפסה` (light)
- English: `🌙 Dark mode` / `☀️ Light mode`

### HiDPI canvas — always required
```javascript
function fitCanvasDPR(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const lW  = parseInt(canvas.getAttribute('width'),  10);
  const lH  = parseInt(canvas.getAttribute('height'), 10);
  canvas.dataset.lw = lW; canvas.dataset.lh = lH;
  canvas.width  = lW * dpr; canvas.height = lH * dpr;
  canvas.style.width = lW + 'px'; canvas.style.height = lH + 'px';
  canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
}
// Call at init for every canvas, then read logical dims via +canvas.dataset.lw
```
**Critical:** `putImageData()` bypasses the canvas transform and works in device pixels. When using it, create the ImageData at `r * dpr` size and place it at `cx * dpr - devR`.

### Animation loop pattern
```javascript
let paused = false, lastTS = null, speedFactor = 10;
function loop(ts) {
  if (lastTS !== null && !paused) simTime += (ts - lastTS) / 1000 * speedFactor;
  lastTS = ts;
  draw();
  requestAnimationFrame(loop);
}
```

### Speed slider
- Logarithmic: `speedFactor = Math.pow(10, sliderValue / 25 - 1)` → range 0.1–1000 units/sec at slider 0–100
- Inverse: `sliderValue = Math.round((Math.log10(speedFactor) + 1) * 25)`

### Canvas coordinate system (2D orreries)
- y-axis is **inverted** (canvas y-down): `toX(au) = cx + au*s`, `toY(au) = cy - au*s`
- Direction toward Sun from body at `(px, py)`: `Math.atan2(py, -px)` — **not** `Math.atan2(-py, -px)`
- Signed elongation (east/west): cross product `sx*py - sy*px`; positive cross = **east** (evening star)

### Attribution footer (every page)
```html
<footer>
  <span id="attrText"></span> &nbsp;·&nbsp;
  <a id="footLink" href="https://github.com/gadieid/lookTowardHeaven" target="_blank"></a>
  &nbsp;·&nbsp; CC BY-NC 4.0
</footer>
```

### Hebrew UI terminology (standardised)
| Concept | Hebrew term |
|---------|-------------|
| Phases (of illumination) | מופעי (not שלבי) |
| Elongation / angular distance from Sun | מרחק זוויתי |
| Maximum elongation | מרחק זוויתי מרבי |
| Dark mode | תצוגת מסך |
| Light/print mode | תצוגת הדפסה |
| Evening star | כוכב ערב |
| Morning star | כוכב בוקר |
| Horizon | אופק |
| Zenith | זנית |

---

## Completed Simulations & Tools
| Ch | File | Description |
|----|------|-------------|
| 02 | `02_fromthesources/from-the-sources.html` | Static page — Jewish sources on astronomy, 3-way language selector |
| 03 | `03_introduction/nightfall.html` | Lagash 6-sun system (Nightfall / Asimov) — orrery + sky chart, moon eclipse, bilingual |
| 05 | `05_abitofoptics/sky-optics.html` | Optical phenomena — reflection, refraction, dispersion, diffraction, interference |
| 05 | `05_abitofoptics/polarization.html` | Light polarization simulation |
| 06 | `06_atmosphere/rainbow/rainbow-geometry.html` | Rainbow geometry — ray tracing through raindrop |
| 06 | `06_atmosphere/rainbow/reflection-vs-reflected.html` | Reflected vs reflected (anti-solar) rainbow |
| 06 | `06_atmosphere/thebluesky/create_cyanometer.html` | Cyanometer — sky blueness scale tool |
| 07 | `07_thecelestialsphere/greek_alphabet.html` | Greek alphabet reference page |
| 07 | `07_thecelestialsphere/greek_letters_games.html` | Greek letters learning game suite |
| 07 | `07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html` | Night vision / dark adaptation simulation |
| 09 | `09_constellations/constellationsquiz/index.html` | Constellation identification quiz |
| 09 | `09_constellations/planisphere/index.html` | Interactive planisphere for Israel |
| 10 | `10_.../meteors/meteors.html` | Meteor shower simulation |
| 10 | `10_.../meteors/scale.html` | Meteor size & brightness scale |
| 10 | `10_.../meteors/sporadic.html` | Sporadic vs shower meteors |
| 10 | `10_.../meteors/terminology.html` | Meteoroid → Meteor → Meteorite terminology |
| 10 | `10_.../meteors/shower-speeds.html` | Why showers are fast/slow — Earth-orbit vs debris-stream crossing angle, velocity arrows, 5 real presets |
| 10 | `10_.../meteors/meteor-brightness.html` | What makes a meteor bright — speed & size sliders, material→color, live magnitude, animated sky |
| 11 | `11_themoon/changingappearance/moon-phases.html` | Moon phases — מופעי הירח |
| 11 | `11_themoon/librations/librations.html` | Moon librations animation |
| 11 | `11_themoon/motionofthemoonduringthemonth/moon-monthly-motion.html` | Monthly motion of the Moon |
| 11 | `11_themoon/orangemoonandthemoonillusion/orange-moon.html` | Orange moon & atmospheric refraction illusion |
| 11 | `11_themoon/sizeofthemoon/moon_size_simulation.html` | Moon size orbital simulation |
| 11 | `11_themoon/surfacefeatures/crater_size_sim.html` | Lunar & Earth crater size simulator |
| 11 | `11_themoon/surfacefeatures/moon_features_game.html` | Moon surface features identification game |
| 12 | `12_thesun/seasons/seasons-simulation.html` | Seasons simulation |
| 12 | `12_thesun/structureregionsandprocesses/fusion_and_structure.html` | Sun fusion and internal structure |
| 13 | `13_eclipses/saros/saros.html` | Saros cycle — eclipse prediction |
| 13 | `13_eclipses/saros/saros_lunar.html` | Saros 122 — lunar eclipse series journey |
| 13 | `13_eclipses/saros/saros_solar.html` | Saros 145 — solar eclipse series journey |
| 14 | `14_solarsystem/planets/orbital-periods-distances.html` | Dual animated orrery (inner+outer), Kepler data table, presentation mode |
| 14 | `14_solarsystem/planets/mars-earth-distance.html` | Earth–Mars distance simulation — Keplerian orbits, 59 real oppositions 1950–2070, light travel time, explanatory text |
| 14 | `14_solarsystem/retrogrademotion/retrograde-motion.html` | Retrograde motion animation |
| 14 | `14_solarsystem/venusandmercury/venus-mercury-phases.html` | Inferior planet phases, max angular distance, elongation bar |
| 16 | `16_stars/doublestars/double-stars.html` | Double stars simulation |
| 16 | `16_stars/findingtimeusingstars/index.html` | Big Dipper clock — finding time using stars |
| 16 | `16_stars/starcolorsandstartrails/star-colors-trails.html` | Star colors and trails |
| 16 | `16_stars/variablestars/variable-stars.html` | Variable stars light curves |

---

## Full Chapter & Subchapter Structure

### 01 — הבט נא השמיימה / Behold the Heavens
*(no subchapters)*

### 02 — מהמקורות / From the Sources
*(no subchapters)*

### 03 — מבוא / Introduction
*(no subchapters)*

### 04 — מעט גאומטריה / A Bit of Geometry
*(no subchapters)*

### 05 — מעט אופטיקה / A Bit of Optics
*(no subchapters)*

### 06 — אטמוספרה / Atmosphere
| Directory | Hebrew |
|-----------|--------|
| `thebluesky` | השמיים הכחולים |
| `clouds` | עננים |
| `rainbow` | קשת גשם |
| `halosandotherarcs` | הילות ושאר קשתות |
| `halosandotherarcs/halos` | הילות – Halo |
| `noctilucentclouds` | עננים זוהרים |
| `venusbelt` | חגורת ונוס |
| `qualityindicesforskyviewing` | מדדי איכות לצפייה בשמים |

### 07 — כיפת השמיים / The Celestial Sphere
| Directory | Hebrew |
|-----------|--------|
| `conceptsandterms` | מושגים ומונחים |
| `guidelinesandtipsforskyviewing` | הנחיות וטיפים לצפייה בשמיים |
| `lightpollutionandskydarknessestimates` | זיהום אור והערכות כהות השמיים |

### 08 — תנועת כיפת השמיים / Motion of the Celestial Sphere
*(no subchapters)*

### 09 — קבוצות כוכבים / Constellations
| Directory | Hebrew |
|-----------|--------|
| `constellationsontheecliptic` | קבוצות הכוכבים על המלקה |
| `summertriangle` | משולש הקיץ |
| `winterhexagon` | משושה החורף |
| `additionalconstellationsvisiblefromisrael` | קבוצות נוספות הנראות היטב מישראל |
| `celestialmaps` | מפות כיפת השמיים |
| `planisphere` | פלניספרה |
| `starsrisingtogether` | כוכבים זורחים יחד |

### 10 — מהאטמוספרה הנמוכה לירח / From the Lower Atmosphere to the Moon
| Directory | Hebrew |
|-----------|--------|
| `meteors` | מטאורים |
| `phenomenavisiblefromairplanes` | תופעות הנראות ממטוסים |
| `satelliteviewing` | צפייה בלוויינים |

### 11 — הירח / The Moon
| Directory | Hebrew |
|-----------|--------|
| `changingappearance` | מופע משתנה |
| `moonriseandmoonset` | זריחה ושקיעת הירח |
| `orangemoonandthemoonillusion` | ירח כתום ואשליית הירח הגדול |
| `sizeofthemoon` | גודל הירח |
| `hourlymotionofthemoon` | תנועת הירח השעתית |
| `motionofthemoonduringthemonth` | תנועת הירח במהלך החודש |
| `lengthoflunarmonth` | אורך חודש ירחי |
| `extremepointsinthemoonsapparentpath` | נקודות קיצון במסלול הנראה לצופה של הירח |
| `brightnessofthemoon` | בהירות הירח |
| `earthshine` | אור ארץ |
| `surfacefeatures` | תצורות פני השטח |
| `firstandlastvisibility` | ראייה ראשונה ואחרונה |
| `moonphenomenavisiblefromaroundtheworld` | תופעות ירח שאפשר לראות מהעולם הגדול |
| `librations` | ליברציות |

### 12 — השמש / The Sun
| Directory | Hebrew |
|-----------|--------|
| `structureregionsandprocesses` | מבנה, אזורים ותהליכים |
| `sunriseandsunset` | זריחה ושקיעה |
| `twilight` | דמדומים |
| `thesunspathduringtheyear` | מסלול השמש במהלך השנה |
| `seasons` | עונות השנה |
| `equinox` | יום השוויון |
| `sundials` | שעוני שמש |
| `determiningnorthusingthesun` | קביעת הצפון באמצעות השמש |
| `auroraborealis` | הזוהר הצפוני |
| `tides` | גאות ושפל |

### 13 — ליקויים / Eclipses
| Directory | Hebrew |
|-----------|--------|
| `lunareclipse` | ליקוי ירח |
| `solareclipse` | ליקוי חמה |
| `sunspots` | כתמי שמש |

### 14 — מערכת השמש / Solar System
| Directory | Hebrew |
|-----------|--------|
| `planets` | כוכבי לכת |
| `planetarymotion` | תנועת כוכבי הלכת |
| `retrogrademotion` | תנועה אחורית |
| `conjunctionsgeneral` | התקבצויות – כללי |
| `occultations` | התכסויות |
| `venusandmercury` | נוגה וכוכב חמה |
| `comets` | שביטים |
| `asteroids` | אסטרואידים |

### 15 — הרחק מעבר לשמש / Far Beyond the Sun
*(no subchapters)*

### 16 — כוכבים / Stars
| Directory | Hebrew |
|-----------|--------|
| `starcolorsandstartrails` | צבעי כוכבים ושבילי כוכבים |
| `doublestars` | כוכבים כפולים |
| `variablestars` | כוכבים משתנים |
| `novae` | נובות |
| `supernovae` | סופרנובות |
| `findingtimeusingstars` | מציאת הזמן באמצעות הכוכבים |
| `stellaroccultations` | התכסויות כוכבים |
| `seeingstarsduringtheday` | לראות כוכבים ביום |

### 17 — גרמי שמיים עמוקים / Deep Sky Objects
| Directory | Hebrew |
|-----------|--------|
| `clusters/openclusters` | צבירים פתוחים |
| `clusters/globularclusters` | צבירים כדוריים |
| `nebulae` | ערפיליות |
| `milkyway` | שביל החלב |
| `galaxies` | גלקסיות |
| `zodiacallight` | אור הזודיאק |

### 18 — מילות סיום / Closing Words
*(no subchapters)*
