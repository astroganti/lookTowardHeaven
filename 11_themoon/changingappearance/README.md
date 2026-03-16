# מופע משתנה / Changing Appearance

Interactive simulation explaining Moon phases.

## Files

| File | Description |
|------|-------------|
| `moon-phases.html` | Bilingual Hebrew/English simulation |

## What the simulation shows

Two synchronized panels:

1. **Orbital view** (top-down) — Moon orbiting Earth with Sun glow from the right; phase angle arc at Earth; Moon dot shows current phase
2. **Moon face** — Large disc with correct terminator rendering, limb darkening, and mare patches as seen from Earth

**Features:**
- Animated Moon orbit with play/pause and speed slider
- Drag the Moon on the orbital canvas to any position — face updates instantly
- 8 named phases detected and displayed (Hebrew & English)
- Phase banner: phase name + day in synodic cycle + illumination %
- Dark/light theme toggle
- Hebrew ↔ English language toggle (RTL/LTR)
- Mobile-friendly with touch drag support

## Physics

- Synodic month: 29.53 days
- Phase angle θ: 0 = New Moon, π = Full Moon
- Lit fraction = (1 − cos θ) / 2
- Terminator rendered as a semi-ellipse with x semi-axis = |cos θ| · R
