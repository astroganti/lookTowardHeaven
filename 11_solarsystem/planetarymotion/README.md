# Chapter 14: Solar System — Planetary Motion / תנועת כוכבי הלכת

How the planets move around the Sun, and the laws that govern them.

## Simulations

| File | Description |
|------|-------------|
| `kepler-laws.html` | **חוקי קפלר — שלושת החוקים** / Kepler's Laws — all three, as collapsible panels (with a jump-nav to go straight to any law). **First law:** elliptical orbit with the Sun at a focus — drag the planet and the two focal distances r₁, r₂ change while their sum stays exactly 2a; an eccentricity slider morphs circle→ellipse and separates the foci. **Second law:** equal areas in equal times on one eccentric orbit — drag the planet (or press play) and a matching wedge appears half an orbit away; both wedges, swept in the same time Δt, are very different in shape (fat & short near perihelion, thin & long near aphelion) yet exactly equal in area. **Third law:** an interactive T² = a³ graph — drag a planet's orbital radius **a** (or use a slider / planet-snap buttons) and watch the period **T** respond, with a live T² = a³ check (e.g. a = 4 AU ⇒ T = 8 yr); all **eight real planets** plotted on the curve, with a log ⇄ linear axes toggle. Analytic (Kepler's equation), bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- The file is named `kepler-laws.html` but began life as `kepler-third-law.html`.
  Its `<title>` still said "חוק קפלר השלישי" until the July 2026 audit — if you
  add a law, check the title and `T_[lang].title` together.
- **The equal-areas claim is exact, and worth re-checking after any geometry
  change.** Both wedges are swept over the same span of *mean* anomaly, and the
  ellipse is an affine scaling of the real orbit, which preserves area ratios.
  Measured by shoelace at e = 0.10/0.30/0.60/0.78 and three starting anomalies
  each: ratio 1.0000, and each wedge is exactly 8.33% of the ellipse — matching
  the 1/12 the readout claims.
- **Eccentricity 0 is reachable and the caption invites it.** There the Sun, the
  empty focus and the centre coincide, so `drawFirst` suppresses the centre and
  empty-focus labels once they can no longer clear the Sun's. Do not re-add
  unconditional labels there.
- `ellipseGeom` returns `S`, a scale for the fixed-pixel decorations (Sun disc,
  planet dot). Without it the r=11 Sun is larger than the whole ellipse on a
  phone. All three canvases are re-fitted taller below 620px.
- The T²=a³ "check" is a tautology by construction (T is computed as a^1.5); it
  is the eight real planets sitting on the same line that carries the evidence.
  Their tabulated a and T agree with a^1.5 to within 0.07%.
