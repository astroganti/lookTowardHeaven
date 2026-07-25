# Halos and Other Arcs / הילות ושאר קשתות

## Simulation

### Ice-Crystal Halo Display (`halos-and-arcs.html`)

**הילות ושאר קשתות — כיפת השמיים בהדמיית גבישי קרח.** One interactive page covering the
whole subchapter (including the `halos/` sub-subchapter): the 22° and 46° halos, sun dogs
(parhelia — כלבי שמש), the parhelic circle, upper/lower tangent arcs → circumscribed halo, the
circumzenithal arc, the circumhorizontal arc, lateral arcs and sun pillars.

**Section ① — the full sky.** An all-sky fisheye dome rendered by a real **Monte-Carlo
ray tracer**: every dot of light is one sun ray refracted/reflected through a randomly
oriented hexagonal ice crystal (two-refraction prism model, per-ray wavelength sampling
with the real refractive indices of ice — so the red inner edges and the pure colours of
the circumzenithal arc emerge from the physics, not from painted curves). Rays are
weighted by **projected face area × Fresnel transmittance at both surfaces**; without
the Fresnel factor every ray counted the same however obliquely it struck the crystal
and the sun dogs grew tails almost as bright as their heads. Controls:

- **Sun altitude slider (0–70°)** — sundogs slide outward and vanish above ~61°, the
  circumzenithal arc dies at 32° (total internal reflection), the tangent arc folds from
  a V into a circumscribed halo, and above 58° the circumhorizontal arc appears.
- **Three crystal populations** (toggle cards): horizontally floating **plates** (sun
  dogs, parhelic circle, circumzenithal + circumhorizontal arcs, pillars), horizontal
  **columns** (tangent + lateral arcs), and **random tumbling crystals** (the circular
  22° and 46° halos).
- **Flutter/wobble slider** — tilt σ of the oriented crystals: small σ = sharp phenomena,
  large σ = smeared (and sun pillars grow at low sun).
- Click any phenomenon (on-sky label or chip) to **highlight** it and read its story:
  crystal path, where and when to look, rarity. On-sky names are placed *beside* what
  they name and tied to it with a leader line and a dot — a label plate is ~6° tall and
  20–47° wide on this dome, so a plate drawn on the phenomenon hides it.
- A chip is dashed and muted whenever the current sun altitude or wobble cannot produce
  that phenomenon (sun dogs above 61°, the circumzenithal arc above 32°, the
  circumhorizontal arc below 58°, pillars without a low sun *and* a big σ) — but it is
  never a dead end: clicking it sets the sun / wobble / crystals up so the phenomenon
  appears, then selects it.
- **Sky colour is tuned so "red inside, blue outside" is legible.** The halo light at the
  22° ring's inner edge really is orange, but it is *added* on top of the sky: against
  the original deep navy (R−B ≈ −72) the sum still read bluish-white. With a dimmer,
  less blue-dominant slate sky and the sun's glare aureole pulled back inside the ring,
  the measured R−B now runs +13 at the inner edge → −7 just outside → −37 far out, i.e.
  the ordering the text claims. The sun dog's own colours follow the same progression
  (−2 on the sunward edge, −39 down the tail).
- **Sun pillars get their own ray budget.** A level plate reflects the sun to the
  *sub-sun*, below the horizon; a ray only climbs into the sky when the plate is tilted
  by more than half the sun's altitude, so even at the pillar's own preset (sun 5°, σ 8°)
  only 1.3% of samples survive — sharing the plate loop's branch yielded ~4 rays a frame
  and no pillar. The surviving rays are 93% within ±4° of the sun's azimuth and spread
  over tens of degrees of altitude, i.e. a genuine column.

**Section ② — why exactly 22°?** A hexagonal-prism ray-trace panel: incidence-angle
slider (draggable on the graph too), 60° ↔ 90° prism toggle, red/blue dispersion rays,
the deviation-vs-incidence curve with its flat minimum (21.84° / 45.73°), a "spray rays"
Monte-Carlo histogram showing the light piling up at minimum deviation, and the total
internal reflection regime. Explains the sharp inner edge, the darkness inside the ring,
and why red is inside (opposite of a rainbow — cross-linked to the rainbow-geometry sim).

**Section ③ — understand & observe:** why crystals are hexagonal, lunar halos and
diamond dust, observing tips (halo frequency, blocking the sun), and a halo-vs-rainbow
comparison table.

Physics validated in Python (NumPy prototype) before porting to JS: minimum deviations
21.84°/45.73°, sundog azimuths vs altitude, the CZA's 32.2° TIR cutoff, tangent-arc
tangency. Bilingual (Hebrew RTL primary / English), dark + light themes, adaptive HiDPI
canvases, pointer/touch, mobile-verified at 390/360 px (portrait re-layout of the prism
panel; on-sky labels reduce to the selected phenomenon on narrow screens).
