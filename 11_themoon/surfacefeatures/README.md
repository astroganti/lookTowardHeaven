# Surface Features / תצורות פני השטח

## Tools

### `moon_features_game.html`
Interactive identification game for lunar surface features. Players select a game mode and difficulty level, then identify 10 random features shown on a zoomable moon map.

**Game Modes:**
- **Type the Name** — Type feature names with fuzzy spelling support (Soundex + edit distance tolerates typos)
- **Multiple Choice** — Select the correct answer from 4 options

**Difficulty Levels:**
- **Easy** — 25 major features (maria, iconic craters visible to naked eye)
- **Medium** — 70 features (easy + well-known amateur astronomy targets)
- **Hard** — All 130 features (complete catalog including obscure craters)

**Features:**
- Dual canvas view: zoomable main map + detail zoom panel (160×160px)
- Canvas controls: scroll wheel zoom, drag pan, +/− buttons, reset view
- Adjustable highlight circle size
- Name autocomplete with hints while typing
- Dark/light mode (uses both moon images automatically)
- Full bilingual interface (Hebrew/English toggle)
- Score tracking across difficulty levels
- Mobile-friendly responsive design

**Data source:** `moon_features.csv` (130 features with pixel coordinates, names, and difficulty classification from LRO imagery)

**Usage:** Open in browser: `moon_features_game.html`

---

### `crater_size.py`
Python script that calculates lunar crater dimensions using Pi-group scaling laws. Models the formation process by computing both transient and final crater diameters based on impactor size, velocity, impact angle, and material densities. Includes example calculation for Tycho crater formation.

**Usage:**
```bash
python crater_size.py
```

### `crater_size_sim.html`
Interactive lunar crater simulator with real-time visualization. Features:
- Canvas-based visualization of impact crater formation
- Adjustable parameters: impactor size, velocity, impact angle
- Live calculation and display of transient and final crater diameters
- Dark/light theme toggle
- Bilingual interface (English/Hebrew)
- Mobile-friendly responsive design
- Crosshair targeting and animated impact visualization

Open in browser: `crater_size_sim.html`

---

**GitHub:** https://github.com/gadieid/lookTowardHeaven
