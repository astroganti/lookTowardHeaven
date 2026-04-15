# ירח כתום ואשליית הירח הגדול / Orange Moon & the Moon Illusion

## Overview

This subchapter explains two related phenomena:

1. **The Orange/Red Moon** — why the Moon appears red or orange when it rises near the horizon, becoming progressively whiter as it climbs higher in the sky.
2. **The Moon Illusion** — why the Moon *seems* larger near the horizon than when it is high overhead, even though its actual angular size is unchanged (or very slightly smaller due to greater distance).

---

## Interactive Tools

### 🌕 Orange Moon Simulation (`orange-moon.html`)

A bilingual, animated simulation showing the Moon rising over 60 simulated minutes and the corresponding atmospheric path length.

#### Panel 1 — Moon Rising (Sky View)

- A realistic night-sky scene: gradient dark background, twinkling star field, warm atmospheric glow near the horizon when the Moon is low
- The **Moon disc** changes colour continuously as it rises — from deep red at the horizon to yellow-white at altitude
- Colour is computed using a **Rayleigh scattering model**: blue and green wavelengths are extinguished faster than red as airmass increases
- The current **altitude** is shown as a label next to the Moon, with a dashed vertical reference line to the horizon

#### Panel 2 — Atmospheric Path Length

- Cross-section diagram showing **space** (top), **atmosphere** (~100 km, blue gradient), and **Earth's surface** (bottom)
- The observer is marked at the surface centre
- A **white dashed vertical line** shows the short zenith path (airmass = 1×)
- A **coloured diagonal ray** shows the current moon ray through the atmosphere — longer at low angles, shorter at high angles
- The ray is clipped at the canvas edge for very low angles (with a → arrow indicator)
- An **altitude angle arc** shows the Moon's current elevation above the horizontal
- **Airmass number** displayed prominently (e.g. 38× near the horizon, ~1.4× at 45°)
- **Path length comparison bars** at the bottom: short white bar (zenith 1×) vs. long coloured bar (current path), to scale up to 40×

#### Controls & Features

| Feature | Description |
|---------|------------|
| **Time slider** | Drag to any moment in the 60-minute rise |
| **Animation** | Play / Pause / Reset with adjustable speed (0.5× – 6×) |
| **Info panel** | Live readout of time, altitude, airmass, and colour name |
| **Dark/Light mode** | Screen-friendly dark mode and print-friendly light mode |
| **Bilingual** | Full English and Hebrew interface |
| **Mobile-friendly** | Responsive two-column layout, stacks on narrow screens |

#### Physics Model

- **Altitude**: rises linearly from 0° (horizon) to 25° over 60 minutes (~25°/hour, typical for mid-latitudes)
- **Airmass**: Kasten–Young (1989) formula — accurate from zenith down to the horizon:
  `AM = 1 / [sin(h) + 0.50572 × (h + 6.07995)^{−1.6364}]`
- **Moon colour**: differential Rayleigh extinction relative to red (700 nm):
  `G = exp(−0.042 × (AM−1))` and `B = exp(−0.112 × (AM−1))`
  — at the zenith (AM=1), the Moon is white; at the horizon (AM≈38), the Moon appears deep red

#### Colour Progression

| Altitude | Airmass | Colour |
|----------|---------|--------|
| 0–3° | >20 | Deep Red / אדום עמוק |
| 3–7° | 8–20 | Red-Orange / אדום-כתום |
| 7–13° | 4–8 | Orange / כתום |
| 13–21° | 2.7–4 | Yellow-Orange / כתום-צהוב |
| 21–35° | 1.7–2.7 | Yellow-White / צהוב-לבן |
| >35° | <1.7 | White / לבן |

---

## Key Concepts

### Rayleigh Scattering

When light travels through the atmosphere, molecules scatter shorter wavelengths much more efficiently than longer ones (scattering ∝ λ⁻⁴). This means:
- **Blue** light (~450 nm) is scattered ~6× more than red light (~700 nm)
- **Green** light (~550 nm) is scattered ~3× more than red

When the Moon is near the horizon, its light travels through 30–40× more atmosphere than when it is overhead. By the time it reaches our eyes, most of the blue and green has been scattered away — leaving only the red and orange.

### The Moon Illusion

The Moon illusion is a **perceptual effect**, not a physical one. The Moon's actual angular diameter (~0.5°) is the same at the horizon as at the zenith (actually very slightly *smaller* at the horizon, as the observer is fractionally farther from the Moon due to Earth's radius). Despite this, the Moon appears dramatically larger near the horizon.

Proposed explanations include:
- **Ponzo illusion**: the horizon provides depth cues (converging lines, distant objects) that make the brain interpret the Moon as being far away and therefore large
- **Apparent distance theory**: the brain expects the sky to be a flattened dome, not a hemisphere, so a "distant" horizon Moon is rescaled upward
- The effect disappears if you view the Moon through a cardboard tube or look at it upside-down between your legs

---

## Attribution

- **Simulation Design & Code:** Interactive tool for *Look Toward Heaven* companion
- **Airmass Formula:** Kasten, F. & Young, A. T. (1989). *Applied Optics* 28(22), 4735–4738
- **Bilingual Support:** Hebrew translations tailored to astronomical terminology

## License

Code and content: **CC BY-NC 4.0** — Attribution required, non-commercial use only

**Repository:** https://github.com/gadieid/lookTowardHeaven
