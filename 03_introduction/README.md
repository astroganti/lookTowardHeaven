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
- Speed presets: slow day (0.1 d/s), a Lagash year in ~30 s (16 d/s), a Lagash year per second (480 d/s)
- Navigate to previous/next 1-sun windows (rare moments when a single sun is in the sky — about half of them are Dovim)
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

The initial phases spread the four direction groups evenly at t = 0 (largest gap
100°), but the groups drift at different rates and the spread does not hold: by
t = 1000 days the largest gap is already 172°, and it reaches ~220°. Sampling
200,000 instants over 300 Lagash years gives:

| suns above the horizon | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| fraction of the time | 2.1% | 3.4% | 25.0% | 38.9% | 25.0% | 3.4% | 2.1% |

So orbital mechanics alone does **not** guarantee a sun in the sky — all six are
down about 2% of the time. The page covers those moments with the moon-eclipse
floor (it shows the highest below-horizon sun as eclipsed) to preserve the
story's premise. 1-sun windows are Dovim only about half the time: measured over
the same span, Dovim 51%, Onos 31%, the remaining four 18% between them.

## Reference Material

- **`Researching Nightfall's Six Suns.pdf`** — Analysis of orbital mechanics and ephemeris formulations for the Kalgash system, covering the Deshmukh/Murthy canonical parameters, N-body stability constraints, and Sean Raymond's engineered black-hole cohort models.
