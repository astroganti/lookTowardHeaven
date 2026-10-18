# Chapter 17: Deep Sky Objects — The Milky Way / שביל החלב

Our own galaxy seen from the inside: why it appears as a band, where its bright
centre is, and how light pollution erases it.

## Simulations

| File | Description |
|------|-------------|
| `milky-way.html` | **שביל החלב — למה פס, ומתי רואים אותו** / The Milky Way — why a band, and when to see it. An all-sky fisheye (zenith centre, horizon rim) renders the Milky Way as a glowing arc, computed from real galactic→equatorial→horizontal geometry, brightest toward the galactic centre in Sagittarius (marked) and brightening again at Cygnus and Carina. Three controls: **latitude** (the galactic centre culminates ~29° from Israel but never rises from far-northern sites), **sky rotation** (sidereal time, with a play button to sweep the band across the sky and presets for galactic-centre / anticentre high), and **light pollution (Bortle 1–9)** — the headline control: the sky glow brightens, naked-eye stars vanish below the limiting magnitude, and the faint band fades away leaving only the galactic core, then nothing. A side inset shows *why* a band forms (edge-on disk with the Sun inside: looking along the plane crosses countless stars → bright band; perpendicular → dark), and a readout gives the Bortle description, limiting magnitude, galactic-centre altitude, and Milky-Way visibility. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **The sky disc is dark in both themes**, because it depicts a night sky. That
  means text drawn *inside* it cannot use `--note` / `--accent`: in light mode
  those become dark ink and the labels measured 2.79:1 (star names) and 3.28:1
  (constellations) at the zenith, 1.78:1 and 2.09:1 near the horizon. Use the
  fixed `SKY_LABEL` / `SKY_MARK` values. The cardinal letters sit *outside* the
  disc and correctly keep the theme colours.
- Hebrew arrows are `←`. The "many stars → bright band" strings used `→`, which
  U+2192 does not bidi-mirror, so they pointed against the reading direction.
- Signed and unit-bearing readouts need LTR isolates: "(גובה -46°)" rendered
  "(46°-)" and "24° S" rendered "S24°" before the July 2026 audit.
- Verified: the galactic centre resolves to RA 266.40°, Dec −28.94° (17ʰ45.7ᵐ),
  so it culminates at 29.1° from latitude 32 — the "peak ~29°" the explainer
  quotes — and never rises from latitude 68.
