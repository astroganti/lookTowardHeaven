# Chapter 17: Deep Sky Objects — Globular Clusters / צבירים כדוריים

Dense spherical balls of hundreds of thousands of old stars in the galactic
halo — and how their distribution revealed the centre of the Milky Way.

## Simulations

| File | Description |
|------|-------------|
| `shapley-globulars.html` | **צבירים כדוריים — איפה מרכז הגלקסיה?** / Globular Clusters — where is the galactic centre? A recreation of Harlow Shapley's 1918 reasoning, in three linked views over a catalogue of ~89 real globular clusters (Harris catalogue: galactic l, b, heliocentric distance), including the many inner-bulge clusters so the system concentrates realistically toward the galactic centre. **① The clue** — an all-sky galactic-coordinate map shows the clusters crowding into one hemisphere, toward Sagittarius (~96% with \|l\|<90°), while the anticentre is nearly empty. **② The reveal** — a bird's-eye view (centred on the galactic centre, with a density glow) plots their 3-D positions looking down on the galactic plane; the cluster ball concentrates at the centre while the Sun sits off to the side, and a "Find the centre" button marks the centroid ~6.8 kpc away toward Sagittarius with the offset and halo drawn — the Sun is far out, not at the centre (a Copernican demotion). **③ Side view** — an edge-on view of the Galaxy: the thin disk and arms with a thick central bulge (the Milky Way's bright core), the Sun embedded in the disk plane off-centre, and the globular clusters scattered well above and below the disk, forming the spherical halo that surrounds the whole Galaxy. Clusters are colour-coded by distance; a toggle adds the distant outer-halo wanderers (NGC 2419, Pal 3/4). A readout and explanation cover the method (RR Lyrae distances), the modern R₀≈8 kpc, and why dust made Shapley overestimate. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |

## Things worth knowing before editing

- **All three canvases draw dots first and labels afterwards, through a shared
  collision-aware placer** (`labelPlacer`), most important label first. Drawing
  a name inline with its dot is what produced the pile-ups the July 2026 audit
  found: at 390px the all-sky map is 0.86 px per degree of galactic longitude,
  and M5, M13 and ω Cen all landed on the "galactic centre · Sagittarius"
  header. The reveal labels take a backing plate to read over the cluster cloud.
- The catalogue re-derives independently: 88 clusters + 3 outer-halo wanderers,
  no duplicates, centroid **6.75 kpc toward l = 1.6°, b = −1.1°** (the readout
  rounds to ~6.8) and **97%** within |l| < 90°. The sample undershoots the
  modern R₀ ≈ 8 kpc, which `exP3` says out loud — don't "fix" it by nudging the
  data.
- "~6.8 kpc" and "(|l|<90°)" both need LTR isolates; without them they rendered
  "kpc6.8~" and ")l|<90°|(".
