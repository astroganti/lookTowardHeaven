# Chapter & Subchapter Structure

Directory map of the book. One directory per **book chapter** (15, numbered in the book's
order), one sub-directory per **book subchapter**. Referenced from `CLAUDE.md`; for what has
actually been built see [SIMULATIONS.md](SIMULATIONS.md).

**Source of truth: the book's table of contents** (Word export, 2026-10-18). The Hebrew names
below are copied from it exactly — the book website's readers' area shows them as-is, so keep
them identical to the book (spelling, dashes, the Latin tails). The table of contents has two
levels; subchapters are listed in the book's order. Folders that are *not* book subchapters are
marked *(not in the book)* — they hold extra pages or shared data.

The repo was re-laid-out to this structure on 2026-10-18 (branch `book-structure`); before that
it had 18 chapter folders (08 Motion, 09 Constellations and 13 Eclipses were chapters of their own).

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
| `qualityindicesforskyviewing` | מדדי איכות לצפייה בשמיים |
| `thebluesky` | השמיים הכחולים |
| `clouds` | עננים |
| `rainbow` | קשת גשם |
| `halosandotherarcs` | הילות ושאר קשתות |
| `halos` | הילות - Halo |
| `noctilucentclouds` | עננים זוהרים |
| `venusbelt` | חגורת ונוס – Venus belt |

### 07 — כיפת השמיים / The Celestial Sphere
| Directory | Hebrew |
|-----------|--------|
| `lightpollutionandskydarknessestimates` | זיהום אור והערכות כהות השמיים |
| `guidelinesandtipsforskyviewing` | הנחיות וטיפים לצפייה בשמיים |
| `conceptsandterms` | מושגים ומונחים |
| `motionofthecelestialsphere` | תנועת כיפת השמיים |
| `constellations` | קבוצות כוכבים |
| `constellationsontheecliptic` | קבוצות הכוכבים על המלקה |
| `summertriangle` | משולש הקיץ |
| `winterhexagon` | משושה החורף |
| `additionalconstellationsvisiblefromisrael` | קבוצות נוספות הנראות היטב מישראל |
| `celestialmaps` | מפות כיפת השמיים |
| `planisphere` | פלניספרה |
| `starsrisingtogether` | כוכבים זורחים יחד |

Not in the book: `constellations/constellationsquiz/` and `constellations/seasonal-asterisms/`
(the summer-triangle + winter-hexagon sim). `constellations/constellations-heb.csv` is the
single source of truth for Hebrew constellation names. The Greek-alphabet pages sit in the
chapter folder itself.

### 08 — מהאטמוספרה הנמוכה לירח / From the Lower Atmosphere to the Moon
| Directory | Hebrew |
|-----------|--------|
| `meteors` | מטאורים |
| `phenomenavisiblefromairplanes` | תופעות הנראות ממטוסים |
| `satelliteviewing` | צפייה בלוויינים |

### 09 — הירח / The Moon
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

### 10 — השמש / The Sun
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
| `eclipses` | ליקויים |
| `lunareclipse` | ליקוי ירח |
| `solareclipse` | ליקוי חמה |
| `sunspots` | כתמי שמש |

Not in the book: `followthesun/` (the follow-the-sun riddle) and `eclipses/saros/` (the Saros pages).

### 11 — מערכת השמש / Solar System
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

### 12 — הרחק מעבר לשמש / Far Beyond the Sun
*(no subchapters)*

### 13 — כוכבים / Stars
| Directory | Hebrew |
|-----------|--------|
| `twinklingofstars` | נצנוץ כוכבים |
| `starcolorsandstartrails` | צבעי כוכבים ושבילי כוכבים |
| `doublestars` | כוכבים כפולים |
| `variablestars` | כוכבים משתנים |
| `novae` | נובות |
| `supernovae` | סופרנובות |
| `findingtimeusingstars` | מציאת הזמן באמצעות הכוכבים |
| `stellaroccultations` | התכסויות כוכבים |
| `seeingstarsduringtheday` | לראות כוכבים ביום |

### 14 — גרמי שמיים עמוקים / Deep Sky Objects
| Directory | Hebrew |
|-----------|--------|
| `clusters` | צבירים |
| `openclusters` | צבירים פתוחים |
| `globularclusters` | צבירים כדוריים |
| `nebulae` | ערפיליות |
| `milkyway` | שביל החלב |
| `galaxies` | גלקסיות |
| `zodiacallight` | אור הזודיאק |

### 15 — מילות סיום / Closing Words
*(no subchapters)*

## `99_extramaterial/` — חומר נוסף / Extra Material (NOT part of the book)
Holding area for simulations on subjects outside the book's chapters. No fixed
subchapters yet — sims live flat in `99_extramaterial/` until they're arranged.
Numbered 99 so it stays last whatever the book's chapter count.
