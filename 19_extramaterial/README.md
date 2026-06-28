# Chapter 19: Extra Material / חומר נוסף

**Not part of the book.** This chapter is a home for interactive simulations on
subjects that fall outside the book's chapters — topics worth exploring that
didn't fit the manuscript, experiments, and standalone demos.

Simulations here follow the same conventions as the rest of the repository:
bilingual (Hebrew primary, English toggle), framework-free HTML5 Canvas, dark
(screen) and light (print) themes, HiDPI canvases, and an attribution footer.

## Simulations

| File | Description |
|------|-------------|
| `moon-trajectories.html` | **מסלולים אל הירח** / Trajectories to the Moon. An animated top-down view of the Earth–Moon system that flies five real classes of transfer, ordered from fast-and-expensive to slow-and-economical, with the spacecraft’s heading & speed arrow, range rings, and an auto-adapting scale: **(1) direct** (Luna 2, 1959; the rejected Apollo "Direct Ascent / Nova" concept) — ~1.5 days, highest energy; **(2) Apollo free-return** (Apollo 11, 1969) — ~3 days, with the dashed free-return abort path that saved Apollo 13; **(3) phasing / apogee-raising loops** (Beresheet, Israel 2019 · Chandrayaan-3, 2023) — ~6 weeks, small cheap launcher; **(4) low-energy ballistic / weak-stability-boundary transfer** (Hiten 1991 · GRAIL 2011 · CAPSTONE 2022) — ~3–4.5 months, out to the ~1.5M-km Sun-Earth L1 region for a near-free ballistic capture; **(5) low-thrust ion spiral** (SMART-1, 2003–04) — ~13.5 months, least propellant. A transit-time-vs-propellant trade chart plots all five (the core lesson: the longer you allow, the less fuel you need), and a data panel gives the example mission, duration, fuel/energy, and pros/cons. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI, play/speed controls. |
| `interplanetary-transfer.html` | **מסלולי מעבר וחלונות שיגור** / Transfer Orbits & Launch Windows. The "standard" interplanetary route — a single-burn **Hohmann transfer**: an ellipse around the Sun whose perihelion sits on Earth's orbit and whose **aphelion just reaches the target planet's orbit**, timed so the planet is waiting there. A top-down heliocentric orrery (auto-scaling) for **Mars and Jupiter** shows Sun-to-Earth & Sun-to-planet lines and the **phase-angle wedge** between them; a spacecraft launches every time that angle returns to the required value (Mars 44°, Jupiter 97° — the wedge flashes green), climbs the ellipse (solid = flown, dashed = remaining), and meets the planet at the far point. Demonstrates the **launch window** recurring once per **synodic period** — Mars every ~780 d (26 mo ≈ "once in 2 years"), Jupiter every ~399 d (13 mo) — and that, because the trip to Jupiter (2.7 yr) outlasts its window, **several craft are in flight at once**. Data panel: target distance, transfer time (259 d / 2.7 yr), phase angle, launch-window spacing, injection Δv (+2.9 / +8.8 km/s). Exact Keplerian rendezvous. Bilingual, dark/light, mobile-friendly (adaptive canvas + portrait reflow). |
