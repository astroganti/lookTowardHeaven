# עונות השנה / Seasons

## Overview

This chapter explores why Earth experiences seasons and how the tilt of Earth's axis creates the annual cycle of temperature and daylight variations.

## Interactive Tools

### 🌍 Seasons Simulation (`seasons-simulation.html`)

A bilingual, interactive visualization demonstrating the physical causes of seasons from two perspectives shown in two separate panels.

---

### Panel 1 — Orbital View (top, full width)

A 2D diagram showing Earth's orbit around the Sun, with three key positions marked:

- **Sun at centre** — fixed, with glow and rays
- **Three Earth positions** — Winter Solstice (left), Spring Equinox (top), Summer Solstice (right)
- **Earth's axis** — always pointing the same direction in space (toward Polaris), tilted at 23.44°, shown as a dashed line with an N label at the north pole
- **Equator** — straight chord through Earth's centre, perpendicular to the axis
- **Latitude line** — straight chord parallel to the equator, at the observer's chosen latitude
- **Observer** — a stick figure standing on the latitude line at the point facing the Sun:
  - **Summer**: observer at the lower end of the latitude chord (Sun angle is highest)
  - **Winter**: observer at the upper end of the latitude chord (Sun angle is lowest)
  - **Equinox**: observer at the endpoint most facing the Sun
- **Sun ray** — golden dashed line from observer to the Sun
- **Noon altitude label** — shows the Sun's angle above the horizon at solar noon for each season

---

### Panel 2 — Observer's Sun Path (bottom left)

A 2D elevation chart showing the Sun's daily arc across the sky as seen from the observer's position on Earth's surface:

- **Horizontal axis** — azimuth: East → South (center) → West for Northern Hemisphere; West → North (center) → East for Southern Hemisphere
- **Vertical axis** — altitude: 0° at the horizon (bottom) up to 90° at the zenith (top)
- **Three arcs** — Spring (green), Summer (yellow), Winter (blue), drawn for the observer's latitude
- **Sky gradient background** — pale blue sky above the horizon, dark green ground strip below
- **Labels at arc peaks** — season name at the noon (highest) point of each arc
- **Current date sun marker** — golden dot at the noon altitude for the selected date
- **Polar Night** (high latitudes): the winter arc is drawn as a dashed line *below* the horizon, labelled "Polar Night" — the Sun never rises on those days
- **Midnight Sun** (high latitudes in summer): detected automatically; the summer arc is labelled ☀ Midnight Sun when the Sun stays above the horizon all 24 hours

---

### Features

| Feature | Description |
|---------|------------|
| **Date Control** | Select any date to update the current noon altitude marker |
| **Animation** | Play a year-long animation with adjustable speed |
| **Latitude Slider** | Drag to any latitude (−90° to +90°) |
| **Preset Locations** | Tel Aviv (32°N, default), New York (40°N), London (51°N), Longyearbyen/Svalbard (78°N), Equator (0°), Sydney (33°S) |
| **Polar Effects** | At Longyearbyen (78°N): winter polar night arc shown below horizon; summer midnight sun arc labelled |
| **Dark/Light Modes** | Screen-friendly dark mode and print-friendly light mode |
| **Bilingual** | English and Hebrew (עברית) with full interface localization |
| **Mobile Support** | Responsive layout; orbital view full width, observer view + controls side by side below |

---

### Layout

```
┌─────────────────────────────────────────────┐
│  Orbital View (full width)                   │
│  Sun at centre · 3 Earth positions · axis    │
│  equator · latitude chord · stick figure     │
└─────────────────────────────────────────────┘
┌──────────────────────────┐  ┌──────────────┐
│  Observer's Sun Path      │  │  Controls    │
│  2D elevation/azimuth     │  │  Info panel  │
│  chart · 3 season arcs   │  │              │
└──────────────────────────┘  └──────────────┘
```

---

## Key Concepts

### The 23.44° Tilt

Earth's rotational axis is tilted 23.44° relative to its orbital plane. This constant tilt is the fundamental cause of all seasonal variations:

- **Summer:** The hemisphere tilts **toward** the Sun → longer days, higher noon altitude, stronger heating
- **Winter:** The hemisphere tilts **away** from the Sun → shorter days, lower noon altitude, weaker heating
- **Equinoxes:** The tilt is **perpendicular** to the Sun's rays → equal day/night everywhere

### Four Critical Dates

| Date | English | Hebrew | Northern Hemisphere |
|------|---------|--------|---------------------|
| Mar 20 | Spring Equinox | שוויון האביב | Equal day & night; Sun directly above equator |
| Jun 20–21 | Summer Solstice | תקופת הקיץ | Longest day; Sun highest in sky; strongest heating |
| Sep 22–23 | Autumn Equinox | שוויון הסתיו | Equal day & night again; starting to cool |
| Dec 21–22 | Winter Solstice | תקופת החורף | Shortest day; Sun lowest in sky; weakest heating |

### Polar Effects at High Latitudes

At Longyearbyen, Svalbard (78°N):

| Season | Noon Altitude | Phenomenon |
|--------|--------------|------------|
| Summer solstice | ~35° | Midnight Sun — Sun above horizon all 24 hours |
| Spring equinox | ~12° | Sun barely clears the horizon |
| Winter solstice | ~−11° | Polar Night — Sun stays below horizon all day |

### Sun's Altitude and Heating

The intensity of sunlight depends on the **angle** the Sun's rays make with the ground:

- **High sun** (summer): Rays hit at steep angle → more energy per unit area → strong heating
- **Low sun** (winter): Rays hit at shallow angle → less energy per unit area → weak heating
- **Difference at latitude 32°N (Israel):** Summer noon altitude ≈ 81°, winter noon altitude ≈ 35°

## Calculations Used

1. **Solar Declination:** `δ = 23.44° × sin((dayOfYear − 80.86°) × 360/365 × π/180)`
2. **Hour Angle:** 15° per hour from solar noon
3. **Altitude:** `sin(alt) = sin(lat)·sin(δ) + cos(lat)·cos(δ)·cos(H)`
4. **Azimuth:** Standard spherical trigonometry (0° = North, 90° = East, 180° = South)

## Attribution

- **Simulation Design & Code:** Interactive tool for *Look Toward Heaven* companion
- **Astronomical Algorithms:** Standard solar position calculations based on published ephemeris models
- **Bilingual Support:** Hebrew translations tailored to astronomical terminology

## Further Reading

- Chapter 7, תנועת כיפת השמיים: *Motion of the Celestial Sphere* — Daily motion of the sky
- Chapter 10, מסלול השמש במהלך השנה: *The Sun's Path During the Year* — Solar motion on the ecliptic
- Chapter 10, יום השוויון: *Equinoxes and Solstices* — Detailed explanation of key dates

## License

Code and content: **CC BY-NC 4.0** — Attribution required, non-commercial use only

**Repository:** https://github.com/astroganti/lookTowardHeaven
