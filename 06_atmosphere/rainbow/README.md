# Rainbow / קשת גשם

Interactive simulations exploring the physics and geometry of rainbows.

## Files

### `reflection-vs-reflected.html`
An interactive visualization of two distinct rainbow phenomena that occur at calm water bodies (lakes, rivers):

**Two Optical Phenomena:**
1. **Reflected Rainbow** — The primary rainbow's light reflects off the calm water surface, creating a mirror image below the horizon
2. **Reflection Rainbow** — Sunlight reflects off the water *before* hitting raindrops, creating a separate, higher rainbow arc above the primary

**Key Visual Elements:**
- Observer standing on a shore with adjustable sun altitude
- Primary rainbow at 42° from antisolar point
- Reflected rainbow (mirror image in water) — visible when water is calm
- Reflection rainbow (requires very calm water, rare in nature)
- Optional side view (same checkbox place as the old "light rays") that draws the three optical paths at their real angles: sun→drop→eye, sun→drop→water→eye, sun→water→drop→eye
- Water ripple effect to show how choppiness destroys the reflection rainbow

**The geometry — do not touch this without re-deriving it.** Every bow is a
circle of the same 42° radius; only the centre moves.

| bow | centre | drawn part |
|-----|--------|------------|
| primary | antisolar point, altitude **−h** | above the horizon |
| reflection bow (sun → water → drops) | anti-point of the mirrored Sun, altitude **+h** | above the horizon |
| reflected bow (the primary mirrored in the water) | the **same** +h point | below the horizon |

So the reflection bow and the reflected bow are the two halves of one circle,
and both circles meet the horizon at the same azimuths, ±√(42²−h²) — all three
bows spring from the same two points on the water line. Above h = 42° the
primary is entirely below the horizon (no bow at all) while the reflection bow
floats clear of it, lowest point h − 42; the page draws it as a full circle and
says so.

The arc endpoints come from **asin(h/42)**, not acos — a point at canvas angle t
sits at altitude `centre − 42·sin t`, so altitude 0 gives `sin t = h/42`. The
altitude window is sized from the geometry (h + 42 above, 42 − h below) so the
reflection bow cannot run off the top when the Sun climbs.

Before July 2026 none of this was true: the arcs were swept the long way round
(276° — near-complete circles), the primary's centre was pinned 150 px below the
horizon whatever the Sun did, both water bows shared a centre *and* sat above
the horizon, and the radius shrank as the Sun rose. The colour key is HTML below
the canvas, not drawn on it — three lines of it covered a third of a 308 px sky.

**Interactive Controls:**
- **Sun Altitude Slider** — 5° to 65° to explore how the rainbows change position
- **Water Choppiness Slider** — 0–100% to show how waves destroy the reflected/reflection rainbows
- **Toggle Reflected Rainbow** — Enable/disable to see its impact
- **Show the light paths (side view)** — Replace the front view by a side view of the three optical paths
- **Language Toggle** — English and Hebrew (עברית)

**Physics Explained:**
- The **primary rainbow** appears at 42° from the antisolar point (standard rainbow)
- The **reflected rainbow** is simply a mirror image of the primary reflecting off smooth water
- The **reflection rainbow** requires sunlight to first bounce off the water, then hit raindrops — much rarer and requires very special conditions (calm water, rain close to observer)

### `rainbow-geometry.html`
A comprehensive bilingual (English / Hebrew) interactive simulation demonstrating:

**Two parallel visualizations:**
1. **Scene View (Left Panel)** — Shows the observer on the ground, the sun at adjustable altitude, and the rainbow arc in the sky
   - Horizon line clearly marks ground level
   - Rainbow arc appears at 42° from the anti-solar point (the direction opposite the sun)
   - When sun altitude > 42°, the rainbow sinks below the horizon and becomes invisible
   - The Sun can go down to 5° below the horizon: the bow turns red, fades, rises slightly past a semicircle, and loses its feet to the Earth's shadow; almost nothing is left below about 4.7°
   - "Tiny drops" shows the white fogbow of mist, which a low Sun reddens too
   - Educational note about deep pits: if your local horizon is higher (e.g., at the rim of a deep pit), you could see the rainbow even when the sun is high

2. **Water Droplet (Right Panel)** — Shows how light interacts with a single spherical water droplet
   - Seven parallel sunrays at different heights (impact parameters) enter the droplet
   - Only ONE ray (the Descartes ray, highlighted) exits at the angle that returns light to the observer
   - Other rays exit at different angles, serving other observers at different positions
   - Shows Snell's law refraction at entry and exit
   - Shows internal reflection inside the droplet
   - Observer direction changes dynamically as sun altitude changes, showing the geometry of why different rays reach different observers

3. **Explanation Panel (Below)** — Five sections (the fifth: a low Sun, around sunrise and sunset):
   - How the scene geometry works
   - How the single-droplet physics works and why the Descartes ray is special
   - Why millions of water droplets are needed for a bright, visible rainbow
   - Key physics concepts (Snell's Law, refractive index, minimum deviation, caustic)

**Interactive Controls:**
- **Sun Altitude Slider** — Adjust from 0° to 90° to see how rainbow position changes
- **Zoom Buttons** — Scale all graphics and text (1×, 1.5×, 2×)
- **Advanced Mode** — Toggle to see the secondary rainbow (fainter outer arc with reversed colors)
- **Language Toggle** — Switch between English and Hebrew (עברית)

## Physics Explained

### The Rainbow Angle
The primary rainbow always appears at **42° from the anti-solar point** (the direction opposite the sun). This angle is determined by:
- Water's refractive index: n ≈ 1.333
- One internal reflection inside the droplet
- The "Descartes ray" — the specific incidence angle (~59.4°) where light deviates by minimum amount (~137.5°), creating a caustic (concentration of light)

### Why No Rainbow Above 42° Sun Altitude?
- The anti-solar point is the direction opposite the sun
- When the sun is at altitude α, the anti-solar point is at altitude −α (below the horizon)
- The rainbow extends 42° from the anti-solar point
- When the sun exceeds 42°, the rainbow's highest point falls below the horizon, making it invisible to an observer on flat ground

### The Deep Pit Scenario
A rainbow CAN be seen when the sun is high if the observer is in a sufficiently deep pit:
- The rainbow angle (42°) is fixed by physics — it never changes
- What changes is your **local horizon**
- On flat ground, your horizon is at your eye level (~1.7m)
- In a deep pit, your horizon is at the rim level, much higher
- This higher horizon makes the 42° rainbow arc visible even at high sun altitudes

### Advanced Mode: Secondary Rainbow

When "Advanced Mode" is enabled, the simulation shows **two different rays** at different heights on the droplet:

1. **Primary Descartes Ray** (b/R = sin i ≈ 0.861)
   - 1 internal reflection
   - Incidence angle i ≈ 59.41°  —  cos i = √((n²−1)/3)
   - Deviation D ≈ 137.92°  —  D = 2i − 4r + π
   - Rainbow angle: 42.08° from anti-solar point (180 − D)

2. **Secondary Descartes Ray** (b/R = sin i ≈ 0.950)
   - 2 internal reflections
   - Incidence angle i ≈ 71.84°  —  cos i = √((n²−1)/8)
   - Deviation D ≈ 230.89°  —  D = 2i − 6r + 2π
   - Rainbow angle: 50.89° from anti-solar point (D − 180)

Both Descartes rays are *exactly* two of the seven impact parameters the droplet panel
traces, so the highlighted ray is genuinely the one the physics selects. (Until July 2026
the secondary constants used two wrong formulas and printed 40.7° — a value below the
primary's 42°, which is geometrically impossible for the outer arc.)

**Key insight:** The secondary rainbow is created by a **different ray** at a different impact parameter on the same droplet. For the same observer:
- One ray from height 1 creates the primary rainbow
- A different ray from height 2 creates the secondary rainbow

**Why the secondary is fainter:**
- Each internal reflection loses light (Fresnel reflection)
- 2 reflections = more light loss than 1 reflection
- Secondary is **10-100× fainter** than primary
- Secondary colors are **reversed** (red on inside instead of outside)

This is why secondary rainbows are rarely seen in nature and require a very bright primary rainbow to be visible.

### Themes, language and mobile (July 2026)

The page had **no theme system at all** — a hardcoded night palette in both the CSS and
the canvas drawing code, so it could not be printed, which is what light mode is for
here. It now carries the standard `:root` / `body.dark` variables plus a `cpal()`
canvas palette that supplies both looks. The rainbow band hues are identical in the two
themes (they are the subject); only their alpha lifts on the pale sky so they still read.

Other things fixed in the same pass, worth knowing before editing:

- **The canvas code was not parametric.** `R = 100` for the droplet, `SUN_R = 150`,
  `arcR = 64`, `IN_LEN = 160` and dozens of other offsets were fixed pixels while the
  canvas shrank to ~55% on a phone, and the fonts were fixed 9–13 px. The result was an
  illegible pile-up. Every constant now scales by `sc = W / DESIGN_*_W`, fonts go
  through `fontPx()` with a floor, and text blocks are stacked **upward from the bottom
  edge** (`B(n)`) and word-wrapped by `wrapLines()` instead of sitting at fixed
  `H - 60` / `H - 48` offsets. Narrow screens also get a taller canvas via `refitTall`.
- **The language toggle was `position: absolute; top/right: 20px`** and landed directly
  on top of the `<h1>` on a phone. It sits in a normal-flow `.topbar` now, next to the
  theme button.
- **The CSS zoom buttons are hidden below 720 px** — the transform has no scroll
  container, so ×2 on a phone just pushed the panels off-screen.
- **The observer's "altitude" readout was always `0.0°`.** It computed
  `atan2(-dy, dx)` on canvas coordinates where `dy` is positive (the droplet is drawn
  above the eye), so the value was always negative and `Math.max(0, …)` pinned it at
  zero. Measuring the drawn angle instead would give a constant 46.9°, because the
  droplet's position on that canvas is a fixed fraction of the frame — it describes the
  diagram, not the sky. It now reports the rainbow's own altitude
  (`RAINBOW_DEG − sunAlt`), which tracks the slider and agrees with the info pill, and
  the wedge spans that angle; the dashed line to the droplet stays a schematic connector.
- **The droplet caption moved to the top-left corner.** At low sun the exit ray leaves
  the droplet downward, and the "light exits toward the observer" label landed on
  exactly the spot under the droplet where the caption used to sit.
- Typography raised to the repo floors throughout (pills, panel titles and footer were
  0.71–0.79 rem).

Verified: no document overflow at 1280 / 390 / 360 px across both languages and both
themes, and no console errors.

### Advanced Mode: display accuracy

Both bows are drawn at their true angles (primary 42.08°, secondary 50.89°), and the same
angles decide whether each one is above the horizon. The secondary's rays enter the lower
half of the droplet: after two reflections only those leave downward, toward the observer.

**All physics explanations remain accurate:**
- The info panel and the on-canvas labels are generated from the computed constants, so
  they always show the true angles (42° / 51°) and are translated with the page
- The droplet panel shows correct ray tracing physics
- The explanations use correct angles and physics constants

Use Advanced Mode to understand the **concept** of secondary rainbows (different ray, different impact parameter, reversed colors). For exact mathematical visualization, refer to academic rainbow diagrams.

### Why One Drop Isn't Enough
A single water droplet produces imperceptible light at the rainbow angle. A visible rainbow requires:
- **Millions or billions** of droplets, all at approximately the correct altitude and angle
- A rain shower typically provides this density
- Each droplet contributes a tiny amount of light
- Together, they create the bright, colored arc we see
- The denser the rain, the brighter and more vivid the rainbow

## Technical Details

### Snell's Law (חוק סנל)
Controls refraction at the air-water interface:
- Entry: i ≈ 59.4°, r ≈ 40.2° (where i = incidence angle, r = refraction angle)
- Exit: same angles, applied in reverse

### Impact Parameter (נקודת החדירה של האור לטיפה)
The perpendicular distance from the droplet's center to the incoming ray. Different impact parameters cause rays to exit at different angles.

### Minimum Deviation (זווית הסטייה המינימלית)
The Descartes ray undergoes minimum total deviation (~137.5°). This creates a caustic — a bunching or concentration of light rays — which is why the rainbow glows brightest at exactly 42° from the anti-solar point.

### Internal Reflection (השתקפות בתוך הטיפה)
Light bounces off the back surface of the droplet. Primary rainbows involve one internal reflection; secondary rainbows (fainter, wider arc) involve two.

## Bilingual Support

All text, labels, and explanations are available in:
- **English** — Click "EN" button
- **Hebrew** — Click "עברית" button

The interface automatically adjusts text direction (RTL for Hebrew, LTR for English).

## References

- **Refractive index of water**: n ≈ 1.3330 (for yellow/average light)
- **Primary rainbow angle**: 42° ± 1° (red to violet)
- **Descartes ray incidence**: i ≈ 59.4°
- **Descartes ray refraction**: r ≈ 40.2°

## Attribution

Part of [Look Toward Heaven / הבט נא השמיימה](https://github.com/astroganti/lookTowardHeaven) — A comprehensive Hebrew-language guide to observational astronomy.

**License**: CC BY-NC 4.0 — Attribution required, non-commercial use only.

**Author**: Gadi Eidelheit / גדי איידלהייט

## Usage

1. Open `rainbow-geometry.html` in a modern web browser
2. Use the sun altitude slider to explore how the rainbow changes
3. Zoom in/out as needed for better viewing
4. Toggle between English and Hebrew to read the explanations in your preferred language
5. Read the explanation panel to understand the physics behind what you're seeing
