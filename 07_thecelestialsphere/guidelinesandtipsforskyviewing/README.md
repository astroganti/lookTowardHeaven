# Guidelines and Tips for Sky Viewing
## הנחיות וטיפים לצפייה בשמיים

### night-vision.html
An interactive, bilingual (Hebrew/English) exploration of how human vision adapts to darkness and why red light is critical for preserving night vision during astronomy observations.

**Key Topics:**
- Dark adaptation: the two-phase process (cone phase 0–5 min, rod phase 5–30 min)
- Rhodopsin regeneration: slow to rebuild (~30 minutes), fast to destroy (seconds)
- The biology of color vision: L/M/S cone types and their wavelength sensitivities
- Red light advantage: why red flashlights preserve night vision
- Interactive simulations showing real-time effects of light exposure

#### Features

**Panel 1: Night Sky**
- Animated star field showing visible stars based on current adaptation level
- At 0% adaptation (~10-20 brightest stars) → 100% adaptation (~200+ faint stars)
- Real-time updates with slider, Start button, and Flash buttons
- Twinkle effect for added realism

**Panel 2: Your Retina**
- Cross-section view of photoreceptor cells: 3 rods + 3 colored cones
- Rods: display rhodopsin fill level (purple gradient)
- Cones: three types (L-red, M-green, S-blue) showing color sensitivity
- Rhodopsin percentage display at bottom

**Panel 3: Dark Adaptation Curve**
- Logarithmic graph of sensitivity (1× to 10,000×) vs time (0–30 minutes)
- Two-phase curve: cone phase (amber) and rod phase (purple)
- Grid lines and axis labels for readability
- Interactive "you are here" pulsing dot tracking current state
- Updates live with all controls

**Panel 4: Red vs White Light**
- Side-by-side star field comparison
- **Left (Red Light):** Shows stars at current adaptation level (preserved)
- **Right (White Light):** Shows stars at 0% adaptation (destroyed instantly)
- Demonstrates why red light is crucial for astronomers

#### Controls

**Time Slider (0–30 minutes)**
- Manually adjust time spent in darkness
- Instantly updates all 4 panels

**Start Button**
- Begins 60× speed simulation reaching full adaptation in 30 seconds

**Light Exposure Buttons**
- 20%, 40%, 60%, 80%, 100%: lose that percentage of current adaptation
- Simulates brief light exposure (flashlight, camera flash, etc.)

#### Translations & Styling

- **Bilingual toggle:** EN / עברית
- **Dark/Light mode toggle:** 🌙 / ☀️
- **Typography:** Responsive sizing (body ~17px, headings with clamp(), canvas labels 13–14px)
- **Color scheme:** Light mode (high contrast), Dark mode (OLED-friendly)
- **Responsive grid:** Auto-reflows 4 panels (2×2 on desktop, 1 column on mobile)

#### Biology Section

Detailed explanation of:
- Two vision systems (cones for day/color, rods for night/monochrome)
- Three cone types and their wavelength sensitivities (L ~560nm, M ~530nm, S ~420nm)
- Rhodopsin molecule: shape-change triggers nerve signal, regenerates slowly but breaks instantly
- Why red light (620+ nm) can't break rhodopsin: insufficient photon energy

#### Technical Notes

- **Single HTML file** with inline CSS and JavaScript (no build/framework dependencies)
- **Deterministic star generation:** Seeded random ensures same 300 stars appear each reset
- **CSS custom properties:** Theme colors managed via `:root` and `body.dark`
- **Canvas rendering:** All visuals drawn via 2D canvas API with live animation loop
- **Astronomy calculations:**
  - Dark adaptation curve: exponential rhodopsin regeneration
  - Sensitivity formula: 10^(rhodopsinLevel × 4)
  - Star limiting magnitude: 0.8 + (sensitivity − 1) / 9999 × 5.7
  - Smooth fade-in for stars near limiting magnitude (±1.5 magnitudes)

---

**Attribution:**
Part of *Look Toward Heaven / הבט נא השמיימה* — a comprehensive Hebrew-language guide to observational astronomy.
GitHub: https://github.com/astroganti/lookTowardHeaven
License: CC BY-NC 4.0
