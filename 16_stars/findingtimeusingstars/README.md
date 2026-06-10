# Big Dipper Clock - Finding Time Using Stars

An interactive astronomical simulation that demonstrates the ancient technique of using circumpolar constellations to tell time. The Big Dipper and Cassiopeia rotate around Polaris (the North Star) once every 23 hours 56 minutes (one sidereal day), functioning as a natural celestial clock.

## Features

### Accurate Astronomical Calculations
- **Precise star positions** - Uses J2000 epoch coordinates from the Hipparcos catalog
- **Coordinate transformations** - Converts equatorial (RA/Dec) to horizontal (Alt/Az) coordinates
- **Sidereal time calculation** - Displays Local Sidereal Time for any location
- **Observer-specific views** - Adjusts for latitude and longitude

### Interactive Visualization
- **Real-time sky simulation** - Shows accurate star positions for any date, time, and location
- **Constellation patterns** - Displays Big Dipper (7 stars) and Cassiopeia (5 stars) with connecting lines
- **Polaris reference** - Clearly marked North Star with special indicator
- **Azimuthal projection** - Sky dome mapped to 2D canvas (North at top)

### Time Animation
- **Play/Pause controls** - Animate the passage of time
- **Variable speed** - 720x–5760x real time (full day rotation in 2 min / 1 min / 30 sec / 15 sec)
- **Step controls** - Jump forward/backward by 30-minute increments
- **Manual rotation** - Drag the sky (mouse or touch) to rotate the stars; the clock updates to match
- **Reset function** - Return to current real time

### Location Options
- **GPS auto-detection** - Use your current location (requires HTTPS and permission)
- **Manual entry** - Enter any latitude/longitude coordinates
- **Default location** - Tel Aviv, Israel (32.0853°N, 34.7818°E)

### Display Toggles
- **Show/hide constellations** - Toggle Big Dipper and Cassiopeia independently
- **Below horizon option** - Show or hide stars that have set (dimmed when visible)
- **Visual clarity** - Color-coded constellations for easy identification

## How to Use

### Running locally
The app uses ES6 modules and `fetch`, so it must be served over HTTP —
opening `index.html` directly via `file://` will not work:

```bash
cd 16_stars/findingtimeusingstars
./start_server.sh        # or: python3 -m http.server 8000
# then open http://localhost:8000
```

### Basic Operation
1. **Open** the page in a modern web browser (served over HTTP, see above)
2. **Set location** - Use GPS button or manually enter coordinates
3. **Set date/time** - Choose any date and time to simulate
4. **Click Play** - Watch the constellations rotate around Polaris
5. **Adjust speed** - Use slider to control animation speed

### Understanding the Display
- **Yellow lines** - Big Dipper constellation
- **Cyan lines** - Cassiopeia constellation
- **Red crosshair** - Polaris (North Star)
- **Circle** - Horizon (cardinal directions marked: N, E, S, W)
- **Center** - Zenith (directly overhead)

### Telling Time with the Stars
The Big Dipper and Cassiopeia rotate counterclockwise around Polaris:
1. Memorize the constellation positions at a specific time (e.g., midnight)
2. Estimate elapsed time based on their rotation (360° in ~24 hours = 15°/hour)
3. Use both constellations for cross-verification

**Key insight**: From mid-northern latitudes (30-50°N), both constellations are always visible (circumpolar), making them reliable timekeepers throughout the year.

## Technical Details

### Technology Stack
- **JavaScript ES6+** - Modern client-side code
- **Astronomy Engine** - Precise astronomical calculations ([cosinekitty/astronomy](https://github.com/cosinekitty/astronomy))
- **HTML5 Canvas** - 2D rendering
- **Geolocation API** - GPS positioning

### Star Catalog
Contains 13 stars with precise J2000 coordinates:

**Big Dipper (Ursa Major)**:
1. Dubhe (α UMa) - Magnitude 1.79
2. Merak (β UMa) - Magnitude 2.37
3. Phecda (γ UMa) - Magnitude 2.44
4. Megrez (δ UMa) - Magnitude 3.31
5. Alioth (ε UMa) - Magnitude 1.77
6. Mizar (ζ UMa) - Magnitude 2.27
7. Alkaid (η UMa) - Magnitude 1.86

**Cassiopeia**:
1. Schedar (α Cas) - Magnitude 2.23
2. Caph (β Cas) - Magnitude 2.27
3. Navi (γ Cas) - Magnitude 2.47
4. Ruchbah (δ Cas) - Magnitude 2.68
5. Segin (ε Cas) - Magnitude 3.38

**Reference**:
1. Polaris (α UMi) - Magnitude 1.98

### File Structure
```
findingtimeusingstars/
├── index.html              # Main HTML interface
├── css/
│   └── styles.css         # Dark theme styling
├── js/
│   ├── main.js            # Application controller
│   ├── astronomy.js       # Coordinate calculations
│   ├── visualization.js   # Canvas rendering
│   ├── animation.js       # Time-lapse system
│   ├── location.js        # GPS and location handling
│   └── config.js          # Configuration constants
├── data/
│   ├── stars.json         # Star catalog (RA/Dec)
│   └── constellations.json # Constellation line patterns
├── lib/
│   └── astronomy.browser.js # Astronomy Engine library
└── README.md              # This file
```

## Browser Compatibility

**Tested and working:**
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

**Requirements:**
- ES6 module support
- HTML5 Canvas
- Fetch API
- Geolocation API (for GPS feature, optional)

**Note**: GPS requires HTTPS in production environments. Works on `localhost` for development.

## Deployment

### GitHub Pages (Recommended)
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and root directory
4. Access at `https://username.github.io/repository-name/`

### Local Testing
Serve over HTTP (see "Running locally" above). No build step required.

### Other Hosts
Deploy to any static hosting service (Netlify, Vercel, etc.). All files are static.

## Validation and Testing

### Accuracy Verification
Compare with Stellarium planetarium software:
- Date: 2026-03-21 00:00 local time
- Location: Tel Aviv (32.0853°N, 34.7818°E)
- Star positions should match within 1-2 degrees

### Polaris Test
Polaris altitude should approximately equal observer latitude:
- From Tel Aviv (32°N), Polaris appears at ~32° altitude
- This confirms coordinate transformation accuracy

### Sidereal Day Test
Advance time by 23h 56m (one sidereal day):
- Constellations should return to same positions (within 1°)
- Confirms proper handling of Earth's rotation

## Educational Context

This simulation is designed for the book chapter **"Finding Time Using Stars"** and demonstrates:
1. **Celestial mechanics** - Earth's rotation relative to fixed stars
2. **Coordinate systems** - Equatorial vs. horizontal coordinates
3. **Circumpolar motion** - Stars that never set at high latitudes
4. **Historical navigation** - Pre-modern timekeeping techniques
5. **Observational astronomy** - Practical star identification

## License

Star data from [SIMBAD Astronomical Database](http://simbad.u-strasbg.fr/simbad/).

Astronomy Engine by Don Cross: [GitHub Repository](https://github.com/cosinekitty/astronomy)

## Support and Issues

For questions about the astronomical calculations or implementation details, consult:
- Astronomy Engine documentation: https://github.com/cosinekitty/astronomy
- Meeus, Jean. *Astronomical Algorithms*. Willmann-Bell, 1998.

## Future Enhancements

Potential additions:
- Hebrew interface + language toggle (project standard — currently English only)
- Additional constellations (Ursa Minor, Draco)
- Star magnitude labels
- Time estimation quiz/game
- Export sky snapshots
- HiDPI (retina) canvas rendering
- Dark mode toggle (currently always dark)

## Credits

**Star Catalog**: Hipparcos catalog via SIMBAD
**Astronomy Engine**: Don Cross (cosinekitty)
**Developed for**: Book chapter on stellar timekeeping methods
