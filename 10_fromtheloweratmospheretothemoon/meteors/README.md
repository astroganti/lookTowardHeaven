# Meteors — מטאורים

## מטאורי קרינה / Meteor Radiant

**File:** `meteors.html`

Interactive visualization teaching the concept of a **radiant point** in meteor showers. The Geminids example shows how meteors appearing across the sky all originate from a single point.

**Features:**
- Eastern sky view with Gemini constellation at ~30° elevation
- Animated meteors radiating from the Geminids radiant near Castor
- Manual and automatic meteor spawning
- Speed control, dark/light theme, bilingual (he/en)

---

## מהירות מטרי מטאורים / Meteor Shower Speeds

**File:** `shower-speeds.html`

Explains why some meteor showers are fast and others slow, by visualizing the **angle at which Earth's orbit meets the debris stream**.

**Features:**
- Animated orrery: Earth's circular orbit + the debris-stream ellipse, crossing at one point
- Velocity arrows at the crossing — Earth (blue), stream (shower color) and the resulting relative velocity (white) — with the crossing-angle arc and degree label
- 5 real presets: Leonids (71 km/s, head-on/retrograde) → Draconids (20 km/s, prograde)
- Relative speed from the law of cosines; impact speed adds Earth's escape velocity
- Meteor particles streak along the true relative-velocity direction, with speed scaled to the impact speed (slow showers animate slower)
- Speed gauge (20–72 km/s), stream speed (vis-viva), crossing angle, direction, peak month
- Three explanation cards (retrograde head-on, prograde catch-up, orbit speed), dark/light, bilingual

---

## מה קובע את בהירות המטאור? / What Makes a Meteor Bright?

**File:** `meteor-brightness.html`

Interactive tool to explore the factors that set a meteor's brightness and color. The user plays with the values and watches the rendered meteor change.

**Features:**
- Sliders for the two dominant factors — **entry speed** (11–72 km/s) and **mass/size** (0.001–1000 g, log scale) — plus a **material** selector that sets the color
- Live apparent-magnitude readout: `M = 13.3 − 2.5·log₁₀(m_g · v³)`, calibrated so 1 g @ 59 km/s ≈ mag 0, 1 kg @ 72 km/s ≈ −8 (bolide)
- Magnitude bar, brightness class (telescopic → bolide), comparison anchor (faint star → full Moon), and estimated diameter
- Material→color from ablation emission lines: sodium (orange), iron (gold), magnesium (blue-green), calcium (violet), stony (warm white)
- Animated sky: meteors rendered with trail length, head glow and color scaled to the computed brightness; travel speed scaled to entry speed
- Secondary factors (entry angle, ablation altitude, fragmentation, body density) listed but **not** given controls, since their effect on peak brightness is minor
- Dark/light theme, bilingual (he/en)
