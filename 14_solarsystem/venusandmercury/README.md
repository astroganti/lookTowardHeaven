# Chapter 14 — Venus & Mercury / נוגה וכוכב חמה

## Simulations

### Venus & Mercury Phases (`venus-mercury-phases.html`)

Interactive simulation showing why Mercury and Venus — the two inferior planets — can never appear far from the Sun in the sky, and how their illuminated phase changes as they orbit.

**Two panels:**
- **Top-down orrery** — Sun at center, Earth, Mercury (blue), and Venus (orange) orbiting. Shows the Earth–Sun reference line and dashed tangent lines to each orbit, marking the maximum angular distance each planet can reach.
- **Phase panel** — pixel-accurate phase discs scaled to current angular size, plus a horizontal elongation bar showing both planets' positions relative to the Sun with their maximum-distance limits marked.

**Key concepts demonstrated:**
- Maximum angular distance from the Sun: Mercury ≈ 23°, Venus ≈ 46° (geometry of tangent lines to inner orbits)
- Phase cycle: full disc near superior conjunction (far, behind Sun), thin crescent near inferior conjunction (close, our side)
- Angular size inversely proportional to distance — largest when crescent, smallest when full
- Evening star (east of Sun) vs morning star (west of Sun)

**Features:**
- Pixel-accurate phase disc rendering (correct crescent orientation based on orbital geometry)
- HiDPI/Retina canvas support
- Elongation bar with maximum-distance boundary markers
- Real-time angular size display in arcseconds
- Speed presets, bilingual Hebrew/English toggle, dark/light theme

**Orbital parameters:** anchored to J2000.0 mean longitudes, Kepler-consistent circular orbits.  
**Source:** Deshmukh & Murthy style simplified ephemeris; physical diameters from NASA planetary fact sheets.
