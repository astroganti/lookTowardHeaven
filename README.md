# Look Toward Heaven

Interactive simulations and code examples for the book "Look Toward Heaven" - A comprehensive guide to observational astronomy.

## Book Structure

This repository contains all interactive demonstrations, simulations, and code examples organized by chapter:

- **01_beholdtheheavens** - Opening chapter
- **02_fromthesources** - Historical sources and references
- **03_introduction** - Introduction to observational astronomy
- **04_abitofgeometry** - Geometric fundamentals
- **05_abitofoptics** - Optical principles
- **06_atmosphere** - Atmospheric effects on observation
- **07_thecelestialsphere** - Understanding the celestial sphere
- **08_motionofthecelestialsphere** - Celestial mechanics
- **09_constellations** - Constellation identification and lore
- **10_fromtheloweratmospheretothemoon** - Near-Earth observations
- **11_themoon** - Lunar observations and phenomena
- **12_thesun** - Solar observations (safe methods)
- **13_eclipses** - Eclipse predictions and observations
- **14_solarsystem** - Planetary observations
- **15_farbeyondthesun** - Deep space observations
- **16_stars** - Stellar observations and phenomena
- **17_deepskyobjects** - Nebulae, galaxies, and clusters
- **18_closingwords** - Conclusion

## Featured Simulations

### Chapter 16: Stars

#### Finding Time Using Stars
Interactive simulation demonstrating the "Big Dipper Clock" method - using circumpolar constellations to estimate time.

**Features:**
- Accurate star positions from Hipparcos catalog
- Real-time celestial rotation (30 seconds per day)
- GPS location support
- Interactive time controls
- Educational visualization

**Try it:** [16_stars/findingtimeusingstars/](16_stars/findingtimeusingstars/)

## Technology Stack

### Web-Based Simulations
- **JavaScript (ES6+)** - Interactive visualizations
- **HTML5 Canvas** - 2D/3D rendering
- **Astronomy Engine** - Accurate astronomical calculations
- **Vanilla JS** - No framework dependencies for fast loading

### Python Scripts
- **Python 3.10+** - Data processing and calculations
- **NumPy** - Numerical computations
- **Matplotlib** - Plotting and visualization
- **Astropy** - Astronomical calculations (when needed)

## Installation

### For Web Simulations

Simply open the `index.html` file in any modern browser. For local development:

```bash
cd <simulation-directory>
python3 -m http.server 8000
# Open http://localhost:8000
```

### For Python Scripts

Install dependencies:

```bash
pip install -r requirements.txt
```

## Repository Structure

Each chapter directory contains:
- **README.md** - Chapter overview and section descriptions
- **Subdirectories** - Individual topics with simulations/code
- **index.html** - Web-based demonstrations (where applicable)
- **scripts/** - Python scripts for calculations
- **data/** - Data files and catalogs

## Development

### Adding New Simulations

1. Create directory under appropriate chapter
2. Add README.md with description
3. Include working code with documentation
4. Test across browsers (for web apps)
5. Update chapter README

### Code Standards

- **JavaScript:** ES6+ modules, clear comments
- **Python:** PEP 8 style, type hints where helpful
- **HTML/CSS:** Semantic markup, responsive design
- **Documentation:** Clear README in each directory

## License

Educational use. Star data from public catalogs (Hipparcos, Yale Bright Star, etc.).

## Credits

**Author:** Gadi Eidelheit
**Astronomy Engine:** Don Cross (cosinekitty)
**Interactive Development:** Claude Sonnet 4.5

## Contributing

This is an educational repository for a book. Corrections and improvements welcome via issues or pull requests.

## Support

For questions about the simulations or code, please open an issue in this repository.

---

**Version:** 1.0.0
**Last Updated:** March 2026
**Book:** Look Toward Heaven - A Guide to Observational Astronomy
