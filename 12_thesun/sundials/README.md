# שעוני שמש / Sundials

## Files

| File | Description |
|------|-------------|
| `sundials.html` | **Bilingual** (Hebrew default). Interactive: four common sundial types driven by a live Sun (latitude / date / time), plus a famous-sundials gallery |

## `sundials.html`

Four dial types, each a separate view driven by the same Sun position
(altitude & azimuth from latitude φ, solar declination δ from the date, and hour
angle H from the solar time). The gnomon's shadow sweeps and lands on the hour lines.

- **Equatorial** — plate parallel to the celestial equator; hour lines **evenly spaced 15°/hr**. Shows which face is lit (summer upper / winter lower).
- **Horizontal** (garden dial, top-down) — hour-line angle `tanθ = sin φ · tan H`.
- **Vertical** (south-facing wall, front view) — `tanθ = cos φ · tan H`; goes into shade when the Sun is behind the wall.
- **Analemmatic** ("human sundial", top-down) — hour points on an **ellipse** (semi-minor = `a·sinφ`), a **vertical** gnomon that slides along a date scale (`y = a·cosφ·tanδ`); the shadow points from the date mark to the current hour.

The gnomon of the first three is **parallel to Earth's axis** (points at the celestial
pole, at altitude = latitude) — shown in a small side inset on each.

**Controls:** latitude, date (declination), and solar-time sliders; "Run the day"
animation; "Now"; live readouts (solar time, Sun alt/az, equation of time, shadow-live /
in-shade badge). A note explains that a sundial shows **apparent solar time** (± the
equation of time, longitude and DST).

**Famous-sundials gallery** (click to match its type + latitude): Samrat Yantra at
Jantar Mantar, Jaipur (equatorial, world's largest) · Tower of the Winds, Athens
(ancient vertical) · **Zoharei Chama synagogue, Jerusalem** (vertical wall dial) ·
Sundial Bridge, Redding CA (modern) · human/analemmatic sundials in parks.

Cross-links to `../sunriseandsunset/sunrise-sunset-eot.html` (equation of time & analemma).
Dark + light (print) themes, adaptive `fitCanvasDPR`, mobile-ready.

## Photo credits (`img/`)

Gallery photos downloaded from Wikimedia Commons — all **CC0 or public domain**
(credited in-card as good practice):

| File | Subject | Author | License | Source |
|------|---------|--------|---------|--------|
| `jaipur-samrat-yantra.jpg` | Vrihat Samrat Yantra, Jantar Mantar, Jaipur | Mustang Joe | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Vrihat_Samrat_Yantra,_Jantar_Mantar,_Jaipur_(54358376655).jpg) |
| `athens-tower-of-winds.jpg` | Tower of the Winds, Roman Agora, Athens | Jebulon | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Tower_of_the_Winds,_Roman_Agora,_Athens,_Greece.jpg) |
| `jerusalem-zoharei-chama.jpg` | Zoharei Chama sundial, Jaffa Rd, Jerusalem | Ely1 | Public domain (PD-self) | [Commons](https://commons.wikimedia.org/wiki/File:Sundial_in_jerusalem.jpg) |
| `redding-sundial-bridge.jpg` | Sundial Bridge, Turtle Bay, Redding CA | Carol M. Highsmith / Library of Congress | Public domain | [Commons](https://commons.wikimedia.org/wiki/File:The_Sundial_Bridge,_which_crosses_the_Sacramento_River_at_Turtle_Bay_in_the_heart_of_Redding,_California_LCCN2013630844.tif) |
| `analemmatic-bexhill.jpg` | Analemmatic "human" sundial, Bexhill-on-Sea | Poliphilo | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Bexhill_sundial,_June_2021.jpg) |

Images resized to 800 px width for the web.

## Things worth knowing before editing

- **The time slider is apparent SOLAR time, not clock time.** `setNow()` used to
  copy the browser clock straight into it, which skipped the very corrections the
  explainer tells the reader to apply — 66 minutes off on a UTC+3 daylight-saving
  zone. It now undoes DST and applies the equation of time. The remaining
  longitude-within-timezone term (up to ±30 min) is genuinely unrecoverable here:
  the page asks for latitude only.
- **The analemmatic construction is exact, and worth re-checking after any change.**
  Hour points at `(a·sinH, a·sinφ·cosH)` with the gnomon at `(0, a·cosφ·tanδ)` put
  the shadow exactly along the anti-solar azimuth: measured to **0.000000°** over
  163 samples (lat 26.9–60°, δ ±23.44°, H ±75°). Semi-minor axis = `a·sinφ`, date
  scale half-extent = `a·cosφ·tan(23.44°)`.
- **The vertical dial's shade test is right.** A south wall at latitude 32 is lit
  09:00–15:00 solar at the summer solstice, 06:15–17:45 at the equinox, 07:15–16:45
  at the winter solstice. If you touch `Math.abs(S.azS) < 90`, re-check those.
- The canvas is capped at its 760px design width inside a full-width `.cw` that
  carries the dial background, so it needs `margin-inline:auto` — without it an RTL
  block dumps all 360px of slack on one side as a bare cream slab.
- `T.playBtn` / `T.pauseBtn` are named for what they hold; they used to be `play`
  and `pause` holding each other's captions.
