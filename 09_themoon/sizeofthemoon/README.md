# Size of the Moon

An interactive bilingual simulation exploring the Moon's apparent size changes as it orbits Earth in an elliptical path.

## Files

- **`moon_size_simulation.html`** — Main interactive simulation (English/Hebrew bilingual)

## Features

### Two-Panel Visualization

**Left Panel: Moon's Elliptical Orbit**
- Displays the Moon's true elliptical orbit around Earth
- Shows key orbital points:
  - **Perigee** (green) — closest point (~356,500 km)
  - **Apogee** (red) — farthest point (~406,700 km)
  - **Average distance points** (orange) — semi-major axis positions
- Colored axes showing semi-major (red) and semi-minor (teal) axes
- For visibility, the elliptical shape is exaggerated; all calculations use real orbital parameters
- Earth positioned at the orbital focus (not center)

**Right Panel: Apparent Moon Size**
- Real lunar imagery scaled to show apparent size variation
- Angular size display in arcminutes (′)
- Size ratio relative to average appearance

### Interactive Controls

- **Play/Pause** — Animate the Moon through its orbit
- **Reset** — Return to starting position
- **Position Slider** — Manually set orbital position (0–360°)
- **2× Speed** — Double animation speed
- **Language Toggle** — Switch between English and Hebrew (עברית)
- **Dark Mode** — Toggle between light and dark themes

## Scientific Details

### Orbital Parameters

- **Eccentricity:** 0.0549
- **Semi-major axis:** 384,400 km
- **Semi-minor axis:** 383,800 km (99.85% of semi-major axis)
- **Perigee distance:** 356,500 km
- **Apogee distance:** 406,700 km
- **Distance variation:** ~50,200 km (14%)
- These are the extremes over the years; the animated Moon follows the mean ellipse, 363,296–405,504 km

### Apparent Size Range

- **At perigee:** ~33.5 arcminutes
- **At apogee:** ~29.4 arcminutes
- **Average:** ~31.1 arcminutes
- **Variation:** ~14% larger at perigee than apogee

### Important Note

While the Moon's apparent size varies by 14%, **these changes are extremely difficult to detect with the naked eye** due to:
- Subtle angular differences
- Atmospheric conditions masking visibility
- Psychological factors (moon illusion)
- The Moon's brightness variations
- Monthly phase changes

This simulation exaggerates the size differences for **educational purposes**. Careful measurements are needed to appreciate the full range of apparent diameter changes in reality.

## Visualization Notes

The left panel's ellipse is intentionally exaggerated (eccentricity ≈ 0.35) to make the orbital shape clearly visible for educational understanding. The real Moon orbit has much smaller eccentricity (0.0549), making it appear nearly circular to the eye. All distance calculations and displayed data use the actual orbital parameters.

## Moon Images

Uses high-resolution NASA lunar imagery from the Lunar Reconnaissance Orbiter:
- `Moon_nearside_LRO_dark.jpg` — Dark mode display
- `Moon_nearside_LRO_light.jpg` — Light mode display
- Located in `../surfacefeatures/` directory

## Attribution

- Moon imagery: NASA/GSFC/Arizona State University
- Project: [Look Toward Heaven — Observational Astronomy Guide](https://github.com/astroganti/lookTowardHeaven)
