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
- Bilingual content: English primary, Hebrew secondary where relevant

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
