# Chapter 14 — Venus & Mercury / נוגה וכוכב חמה

## Simulations

### Transits Across the Sun (`planet-transits.html`)

**מעברים על פני השמש — כוכב חמה ונוגה.** Interactive four-part page about planetary
transits — with an emphasis on **why Venus transits are so rare** and on **how past
transits measured the Solar System**. Every date is real.

**Data (all verified against Fred Espenak's NASA/GSFC transit catalogs):**
- All **12 Venus transits 1631–2255** (1631 · 1639 Horrocks · 1761 · 1769 Cook ·
  1874 · 1882 · 2004 · 2012 · 2117 · 2125 · 2247 · 2255) with catalog contact times
  (I, II, greatest, III, IV — geocentric UT) and least separations.
- All **14 Mercury transits of the 21st century** (2003 → 2098), same detail;
  plus all 89 Mercury transit dates 1600–2260 for the timeline.
- Real track geometry: planet position relative to the Sun (ecliptic frame) at the
  contacts, computed with astropy/ERFA and cross-checked to ~1″ against the catalog.

**The four sections:**
1. **The transit itself** — telescope view of the Sun (ecliptic north up, east left):
   the selected transit animated along its true chord, contacts I–IV marked, UT clock,
   drag-to-scrub, ×4/×9 magnifier (black-drop effect, Lomonosov's aureole, and the
   "invisible before contact I" lesson), sunspot + Earth for scale. Per-transit story
   notes (Horrocks, Cook, 2012 = last of our lifetime, 2019 nearly central…).
2. **Why so rare** — tilted orrery with the planet's inclined orbit, the fixed line of
   nodes, and the two Earth-crossing dates (≈Jun 7/Dec 8 for Venus, ≈May 9/Nov 11 for
   Mercury — exactly the months of every real transit); a live Kepler model (JPL mean
   elements) animates to each inferior conjunction and declares hit/miss. A "gallery of
   misses" chart plots every inferior conjunction's pass height (Venus up to ±8.8° = 33
   Sun radii!) with the rare in-band hits in gold — the model reproduces exactly the 12
   real Venus transits (1600–2260) and 14 Mercury ones (21st c.). The 8-year-pair inset
   shows the real 2004 (south) / 2012 (north) chords and the 0.5° miss of June 2020,
   explaining the 8 / 121½ / 8 / 105½-year rhythm.
3. **Timeline 1600–2260** — Venus's 12 diamonds with pair brackets vs Mercury's dense
   tick forest (May/November color-coded), a "we are here" marker; click any marker to
   load that transit in section 1.
4. **Measuring the Solar System** — an interactive Halley-method demo on the real 1769
   geometry: drag two observers on the Earth, watch their sight lines through Venus
   project two shifted chords on the Sun (Δ up to ~45″, minutes of duration difference
   → solar parallax 8.79″ → the AU), with a Tahiti↔Lapland preset; six history cards
   (Horrocks, Halley 1716, 1761 + Lomonosov, Cook + Le Gentil, 1874/1882 photography,
   the black drop).

Bilingual (Hebrew RTL primary / English), dark + light themes, adaptive HiDPI canvases,
pointer/touch interaction, mobile-verified at 390/360 px. Solar-safety warning up top.

---

### Venus & Mercury Phases (`venus-mercury-phases.html`)

Interactive simulation showing why Mercury and Venus — the two inferior planets — can never appear far from the Sun in the sky, and how their illuminated phase changes as they orbit.

**Two panels:**
- **Top-down orrery** — Sun at center, Earth, Mercury (blue), and Venus (orange) orbiting. Shows the Earth–Sun reference line and dashed tangent lines to each orbit, marking the maximum angular distance each planet can reach.
- **Phase panel** — pixel-accurate phase discs, plus a horizontal elongation bar showing both planets' positions relative to the Sun with their maximum-distance limits marked. **Each disc is scaled to its own maximum apparent size** (11″ for Mercury, 60.2″ for Venus in this model), so a disc shows that planet's own distance change; the two are deliberately *not* on a common scale — Venus's disc would otherwise be six times Mercury's and Mercury's phase unreadable. The dashed reference circles are labelled with those maxima.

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

**Orbital parameters:** circular coplanar orbits anchored to the J2000.0 mean
longitudes (Mercury 252.25°, Venus 181.98°, Earth 100.46°); physical diameters
from the NASA planetary fact sheets.

**What the circular model costs.** Maximum elongation comes out as a constant —
arcsin(a) = 22.8° for Mercury, 46.3° for Venus. The real orbits are ellipses and
the maximum varies from one apparition to the next: **17.8°–27.8°** for Mercury
and 45.4°–47.2° for Venus (measured against a JPL ephemeris over 2020–2030).
Venus tracks the real elongation to about a degree; Mercury, with e = 0.21, can
be off by 4–5°. The page says so in its explanation text.
