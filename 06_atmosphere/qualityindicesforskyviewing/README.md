# מדדי איכות לצפייה בשמים / Quality Indices for Sky Viewing

Why can a superb planetary night be terrible for galaxies — and vice versa? Two
separate, independent ratings of the *air* decide what the night is good for:
**seeing** (מדד הראייה — how steady the air is) and **transparency** (מדד השקיפות —
how clear it is).

## Files

| File | Description |
|------|-------------|
| `seeing-transparency.html` | **ראייה ושקיפות — שני מדדים לאיכות השמיים** / Seeing & Transparency — interactive simulation (see below) |

## What the simulation shows

**Page layout.** One canonical, **sticky** control bar (both sliders + the
"what kind of night is this" verdict chip) rides at the top of the page, so it is
reachable from the eyepieces and from the air scenes alike, and the four scenario cards
sit directly above the eyepieces they drive. The page **opens on the cold-front night**
(clean air, turbulent) rather than on a perfect one — the thesis is that the two ratings
oppose each other, so landing on the rare night where they agree showed nothing.

**① Three eyepieces, two sliders.** One canvas with three live, animated eyepiece
views — a close double star (2.5″ apart in a 10″ field), Jupiter (44″ in an 80″ field,
procedural belts + Great Red Spot), and a faint galaxy over a fixed star field in a 15′
field — all driven by two sliders:

- **Seeing** (0.5″–8″, log scale; readout shows arcseconds + the Antoniadi grade I–V).
  Blurs each star into a Gaussian of the seeing FWHM, jitters and "boils" the image
  (jitter speed and a ghost-image both grow with the seeing), so the double star melts
  from two clean points into one shimmering blob and Jupiter's belts wash out.
- **Transparency** (extinction 0.12–1.2 mag/airmass; readout shows the naked-eye
  limiting magnitude 6.6→3.6 and the % of light arriving at the zenith). Sinks the
  galaxy's halo and then its core, and merely dims + milk-veils the bright targets.
  Field stars fade with the extinction against a separate **telescopic** limit (7.6→6.0)
  — the eyepiece reaches far deeper than the naked eye, and using the naked-eye limit for
  them emptied the galaxy view to a blank black circle. The milky veil is now the *same*
  for all three views (the same air veils the same sky); Jupiter's field used to take
  3.8× the galaxy's, which read as a grey card behind the planet.

The point of the layout: moving one slider visibly wrecks *some* eyepieces and leaves
the others almost untouched. Per-eyepiece verdict lines (colour-coded) plus a combined
"what kind of night is this" chip (planetary night / deep-sky night / rare perfect
night / poor night). Eyepiece interiors stay black in both themes — that's the night
view.

**② What actually happens in the air.** Two animated side-by-side scenes, each with a
matching readout bar so they read as one comparison ("star smeared to N″" / "light
arriving N%"). Both scenes are scaled so they actually move with their slider — a full
sweep used to repaint 1% and 3% of these panels respectively, so the section that
explains *why* sat nearly still while the eyepieces above transformed. *Seeing* — warm/cold air cells drift across three
layers and kink the star's rays on the way down to the telescope, with a "star image"
inset showing the dancing point (trail of recent positions); *transparency* — drifting
aerosol particles scatter some of the rays away before they reach the telescope, with
an "arriving light" percentage bar (10^(−0.4·k)). Explainer paragraphs: bad seeing is
not dirty air, bad transparency is not distortion; near the horizon both degrade
together (airmass).

**Scenario cards (in §①).** Clickable, keyboard-reachable preset cards that jump the sliders:
after a cold front (washed-clean air, terrible seeing → galaxy night) · stable
haze/inversion, e.g. שרב (milky but wonderfully calm → Moon/planets/doubles night) ·
heavy dust (only the Moon) · a perfect mountain night (both → everything). The cards
make the key lesson explicit: **the two ratings usually oppose each other.** Plus a
separate what-to-observe-when section (Moon/planets → seeing; galaxies/nebulae →
transparency; clusters forgiving). On phones the cards compact to a 2×2 grid, showing
prose only for the scenario currently loaded.

**④ The scales.** The Antoniadi I–V table; seeing in arcseconds (0.5–1″ excellent
site, 1.5–3″ typical, 5″ stormy); transparency via the naked-eye limiting magnitude
and atmospheric extinction (הכחדה אטמוספרית) in mag/airmass. Extras: the naked-eye
**twinkling test** (strong twinkle = bad seeing; planets don't twinkle — tiny disc
averages the flicker), and the **third, separate index — sky darkness** (light
pollution / Bortle), cross-linked to the ch14 Milky Way and surface-brightness
simulations.

**Numbers verified:** extinction k=0.12 → 90% of light at zenith / 80% at airmass 2;
k=1.2 → 33% / 11%. Dawes limit 10 cm ≈ 1.16″ (so the 2.5″ pair is optics-resolvable —
only the air decides).

## Hebrew terminology

מדד ראייה (Seeing) and מדד שקיפות (Transparency) — terms supplied by Gadi in the
request. Also used: בהירות גבולית (limiting magnitude), הכחדה אטמוספרית (extinction),
סולם אנטוניאדי (Antoniadi scale) — standard renderings, pending review.

Standard conventions: Hebrew default / English toggle, dark + light themes, adaptive
`fitCanvasDPR` (taller re-fit stacks the eyepieces / the two air scenes on narrow
screens), mobile-clean at 390 px and 360 px, attribution footer, works from `file://`
(no external assets; canvas-filter blur with a downscale fallback where unsupported).
