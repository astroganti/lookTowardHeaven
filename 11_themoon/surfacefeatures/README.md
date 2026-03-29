# Surface Features / תצורות פני השטח

## Tools

### `moon_features_game.html`
Interactive identification game for lunar surface features. Players are shown a location on the moon with a highlighted circle and must identify the crater or mare by name.

**Features:**
- 10 random features per game round
- Canvas with zoom (scroll wheel or buttons) and pan (drag) controls
- Adjustable highlight circle size
- Name autocomplete with hints as you type
- Dark/light mode (uses both moon images automatically)
- Bilingual interface (Hebrew/English)
- Score tracking and game-over screen
- Mobile-friendly responsive design

**Data source:** `moon_features.csv` (pixel coordinates and names from LRO imagery)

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
