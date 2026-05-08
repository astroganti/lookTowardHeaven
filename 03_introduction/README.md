# Chapter 3: Introduction — מבוא

Introduction to practical observational astronomy and getting started.

## Contents

- Equipment basics
- Observing conditions
- Record keeping
- Safety guidelines

## Interactive Simulations

### Nightfall — שקיעה (`nightfall.html`)

Interactive simulation of the six-sun Kalgash system from Isaac Asimov's story "Nightfall" (Hebrew: "שקיעה").

Two views side by side:
- **Orbital orrery** — top-down view of all six suns and Lagash orbiting their common center
- **Sky view from Lagash** — horizon chart showing which suns are above the horizon at the current moment in time, updated in real time

**Features:**
- Simulation starts at the real-world current date/time
- Speed presets: real-time, 1 day/sec, 1 Lagash year/sec, fast
- Navigate to previous/next 1-sun windows (rare moments when only the red dwarf Dovim is in the sky)
- Jump to the next nightfall eclipse event (moon eclipsing the last visible sun)
- Moon eclipse indicator (🌑) when the eclipse floor activates
- Bilingual Hebrew/English toggle
- Dark/light theme

**Orbital parameters** based on Deshmukh & Murthy (2014), *"Nightfall: Can Kalgash Exist?"* (arXiv:1407.4895):

| Body | Distance from Onos | Orbital period |
|------|--------------------|----------------|
| Lagash (planet) | 1.20 AU | 480 days |
| Dovim (red dwarf) | 5.28 AU | 4,431 days |
| Trey-Patru binary center | 13.4 AU | 17,916 days |
| Tano-Sitha binary center | 13.2 AU | 17,517 days |

Initial phases are chosen so that the four coverage groups are spread across the sky (max angular gap 100°), guaranteeing at least one sun is always above the horizon through orbital mechanics alone. 1-sun windows occur ~3% of the time and are always Dovim.

## Reference Material

- **`Researching Nightfall's Six Suns.pdf`** — Analysis of orbital mechanics and ephemeris formulations for the Kalgash system, covering the Deshmukh/Murthy canonical parameters, N-body stability constraints, and Sean Raymond's engineered black-hole cohort models.
