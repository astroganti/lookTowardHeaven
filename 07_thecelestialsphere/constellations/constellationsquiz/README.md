# Constellation Identification Quiz / חידון זיהוי קבוצות כוכבים

An interactive web-based quiz game to test and improve constellation identification skills. Identify star patterns and learn about constellations visible from different latitudes.

## Features

### Core Gameplay
- **Visual Identification** — Images of constellation star patterns
- **Multiple Choice** — 4 randomly selected options per question
- **Real-Time Feedback** — Immediate correctness indication with streaks
- **Score Tracking** — Overall score, progress counter, and win streak

### Bilingual Support
- **English & Hebrew** — Full bilingual interface
- **Proper Layout** — Automatic RTL/LTR adjustment based on language

### Dark & Light Modes
- **Screen Viewing** — Dark mode for comfortable screen reading
- **Print Friendly** — Light mode for printing

### Constellation Filtering
Choose which constellations to quiz on:
- **All** — All 88 IAU official constellations
- **Northern** — Constellations above the celestial equator
- **Southern** — Constellations below the celestial equator
  (a constellation with at least a fifth of its area on each side is in both groups)
- **Visible from Israel** — Constellations that rise well above the horizon from Israel (31.8°N)
- **Visible from Australia** — The same rule from 33°S

## How to Play

1. Select which constellation group to quiz on (top of page)
2. Click "Start Quiz" to begin
3. View the chart (the asked constellation is highlighted) and select the correct name from 4 options
4. Get instant feedback on your answer
5. Click "Next" to continue to the next constellation
6. View your final score and restart to play again

## Files

- **`index.html`** — Main quiz application (no dependencies)
- **`constellations.json`** — A copy of the constellation list built into `index.html` (the quiz reads its own inline copy; keep the two in sync)
- **`images/`**, **`images-dark/`** — 89 star charts (star-charter, Dominic Ford; Serpens has two)

## Data Structure (constellations.json)

Each constellation entry contains:
```json
{
  "name": "Orion",              // English name (matches image filename)
  "hebrew": "אוריון",            // Hebrew name
  "hemisphere": "equatorial",    // "northern", "southern", or "equatorial"
  "israel": true,                // Visible from Israel (31.8°N), see the rule below
  "australia": true              // Visible from Australia (33°S)
}
```

## Technical Details

### No External Dependencies
- Pure HTML5 + CSS3 + vanilla JavaScript
- No frameworks or libraries required
- Works offline once loaded

### Responsive Design
- Mobile-friendly layout
- Grid and flexbox for adaptive sizing
- Touch-friendly button sizes

### Typography Standards (per project guidelines)
- Base font size: 1.05rem
- Headings use `clamp()` for scaling
- Minimum text size: 0.88rem for captions

### Accessibility
- Semantic HTML structure
- ARIA-compatible language toggles
- High contrast in both light and dark modes

## Attribution

**Star Field Images:**
- Charts and figure lines: star-charter by Dominic Ford (https://github.com/dcf21/star-charter)
- Star Chart: https://github.com/dcf21/star-charter

**Constellation Data:**
- Hemisphere classifications: IAU official constellation positions
- Visibility (Israel, Australia): a constellation counts as visible when at least half of its area (IAU boundaries) culminates 10° or more above the horizon, from 31.8°N or 33°S. Computed in December 2026 with astropy's `get_constellation` on a 0.5° grid: 68 constellations from Israel, 83 from Australia

**Project:** Look Toward Heaven / הבט נא השמיימה
- Author: Gadi Eidelheit / גדי איידלהייט
- GitHub: https://github.com/astroganti/lookTowardHeaven
- License: CC BY-NC 4.0

## Future Enhancements

Possible additions:
- Difficulty levels (outline visible, stars only, etc.)
- Mythology information for each constellation
- Time-based challenges
- Leaderboard/score persistence
- Mobile app version

## Things worth knowing before editing

- **The deck holds 89 cards, not 88.** There are 88 IAU constellations, but
  Serpens is charted in its two separate halves — ראש הנחש (Caput) and
  זנב הנחש (Cauda) — and each has its own image, so the "all" filter counts 89.
  The chip and the note under the filters both say so; keep them in step with
  `constellationData`.
- **Hebrew names must match `../constellations-heb.csv`** — the project's single
  source of truth. Re-checked July 2026: 0 mismatches across all 89 entries.
- `dark-mode` is set on `<html>` in the markup. It used to be added only in the
  `DOMContentLoaded` handler, so the page flashed light on every load.
- **Arrows are direction-sensitive.** The Hebrew "next" button is `הבא ←`;
  `→ הבא` points against the direction the text runs.
- Two image sets, `images/` and `images-dark/`, one per theme, 89 files each;
  the theme toggle re-points the live `<img>` at the matching file.

