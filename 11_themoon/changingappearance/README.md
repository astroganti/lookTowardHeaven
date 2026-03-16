# מופע משתנה / Changing Appearance

Interactive simulation explaining Moon phases.

## Files

| File | Description |
|------|-------------|
| `moon-phases.html` | Bilingual Hebrew/English simulation |

## What the simulation shows

Two synchronized panels:

1. **Orbital view** (right panel, top-down) — Moon orbiting Earth; Sun shown as a red circle at the middle-right edge with red rays spanning the full panel height; Moon dot is always left-half black / right-half white (Sun-facing side always lit); draggable Moon position
2. **Moon face** (left panel) — Large disc with correct terminator: right half lit when waxing, left half lit when waning; pure black/white rendering; phase name and illumination % below the disc

**Features:**
- Animated Moon orbit with play/pause and speed slider (×1–×10, default ×1)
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
