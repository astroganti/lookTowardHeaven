# Clouds / עננים

## Simulation

### Clouds — from the troposphere to the edge of space (`clouds.html`)

**עננים — מהטרופוספרה ועד קצה החלל.** One interactive, bilingual page that places every kind of
cloud at its true **altitude**, from sea-level fog to ice clouds almost at the edge of space, and
explains two things that puzzle observers: why *noctilucent* clouds glow after dark, and why some
aircraft leave a lasting trail while others leave none. This single page also covers the
`noctilucentclouds` subchapter (its README points here).

**Section ① — Cloud atlas by altitude.** A vertical cross-section of the atmosphere from 0 to ~90 km
on a **broken vertical scale** (the troposphere is spread out; the stratosphere and mesosphere above
are compressed, with zig-zag "scale-break" marks). Layer boundaries (tropopause / stratopause /
mesopause) are drawn, with a schematic **temperature-vs-altitude curve** in the left gutter (the cold
mesopause, ≈ −90 °C, is *why* noctilucent ice can form). All ten WMO genera are drawn at their real
heights as **soft volumetric glyphs** (blur-edged lobe unions with a light→shadow gradient plus a
seeded cauliflower texture clipped inside the silhouette) — high (cirrus, cirrocumulus, cirrostratus),
mid (altocumulus, altostratus, nimbostratus), low (stratus, stratocumulus, cumulus), the cumulonimbus
storm tower with a sheared anvil, plus **contrails** (~11 km), **nacreous / polar-stratospheric**
clouds (~22 km) and **noctilucent** clouds (~83 km). Click any cloud (or a chip, grouped by étage) →
a facts card with a **real photograph** of that cloud type (see credits below), the Latin genus name,
Hebrew descriptor, altitude band, composition (water / ice / supercooled), weather meaning and a fun
fact. A note explains the Latin naming system (cirro-/alto-/strato-/cumulo-/nimbo-).

**Section ② — Why do noctilucent clouds glow at night?** A side-on twilight scene. A **sun-depression
slider** (0°–18°) raises **Earth's shadow** through the atmosphere (shadow-top height h = R·(sec d − 1)).
Low clouds sink into shadow and go dark first; the noctilucent clouds at 83 km stay sunlit — glowing
electric-blue against a dark sky — until the shadow finally reaches them. The readout reports the
shadow height, which layers are still lit, and the status (sky too bright / **visible window** / gone).
The overhead shadow reaches 83 km at ≈ 9.2° depression; the observed window is the Sun 6°–16° below
the horizon (the clouds toward the twilight arch stay lit past the overhead angle). A note panel adds
that noctilucent clouds need the cold **summer** polar mesopause (latitudes ~50°–70°, rare from Israel),
and contrasts them with nacreous clouds — lower, in the **winter** polar stratosphere, lit in daylight
and iridescent by diffraction.

**Section ③ — Contrails: will the plane leave a trail?** Temperature and humidity sliders drive a
verdict — **no contrail / short-lived / persistent / spreads into cirrus** — via the **Schmidt–Appleman**
mixing-line construction, drawn on a **log vapour-pressure vs temperature** graph (log axis so the tiny
cruise-altitude pressures are legible): the outside-air dot, the water- and ice-saturation curves, and
the hot-exhaust mixing line that either crosses the water curve (trail forms) or stays below it (none).
Persistence follows ice-supersaturation of the ambient air (RH over ice). A small sky strip animates a
jet whose trail length/spread matches the verdict. The tie-back: a persistent contrail *is* human-made
cirrus.

**Physics validated before build:** the limb-shadow depression angles (§②, `acos(R/(R+h))` — NLC at
9.2° overhead, nacreous much lower) and the Schmidt–Appleman mixing-line verdicts (§③, Magnus formulae
for e_sat over water/ice, slope G ≈ 1.7 Pa/K — cold+humid → persistent, warm/dry → none) were checked
numerically. Standard conventions: bilingual (Hebrew default / English toggle), dark (screen) + light
(print) themes with canvas reading CSS vars, adaptive `fitCanvasDPR`, pointer + touch, mobile-clean at
390 px and 360 px, attribution footer. Works from `file://` (no server, no external assets).

## Hebrew terminology — coined, **pending Gadi review**
There is no authoritative CSV for cloud names (the constellations-heb.csv rule does not apply). The
international Latin genus names are shown as-is (transliterated); the Hebrew descriptors used alongside
are provisional and should be reviewed:

| Cloud | Hebrew used |
|-------|-------------|
| Cirrus / Cirrocumulus / Cirrostratus | צירוס / צירוקומולוס / צירוסטרטוס (ענני נוצה) |
| Altocumulus / Altostratus / Nimbostratus | אלטוקומולוס / אלטוסטרטוס / נימבוסטרטוס |
| Cumulus / Stratocumulus / Stratus | קומולוס / סטרטוקומולוס / סטרטוס |
| Cumulonimbus | קומולונימבוס (ענן סער) |
| Contrail | שובל עיבוי / שובל מטוס |
| Nacreous / polar-stratospheric (PSC) | **ענני אם הפנינה** (Gadi-supplied 2026-07-14; there is no established Hebrew name — the page also carries the "PSC" term) |
| Noctilucent | **ענני זוהר לילי** (Gadi-supplied 2026-07-14) |

## Photo credits (`img/`)
Real photographs of each cloud type, shown in the facts card. All from **Wikimedia Commons**,
resized for the web; the in-card credit links to the source file page. Free licenses as follows:

| File | Source (Commons) | Author | License |
|------|------------------|--------|---------|
| `cirrus.jpg` | CirrusField-color.jpg | PiccoloNamek | CC BY-SA 3.0 |
| `cirrocumulus.jpg` | Cirrocumulus 20040830.jpg | (not stated on Commons) | CC BY-SA 3.0 |
| `cirrostratus.jpg` | 22°-Halo in Cirrostratus fibratus.jpg | GerritR | CC BY-SA 4.0 |
| `contrail.jpg` | Contrail.fourengined.arp.jpg | Adrian Pingstone | Public domain |
| `altocumulus.jpg` | Altocumulus.jpg | Bidgee | CC BY-SA 3.0 |
| `altostratus.jpg` | 2020-12-31… Altostratus … Sterling, Virginia.jpg | Famartin | CC BY-SA 4.0 |
| `nimbostratus.jpg` | Ns1.jpg | (not stated on Commons) | CC BY-SA 3.0 |
| `cumulus.jpg` | GoldenMedows.jpg | PiccoloNamek | CC BY-SA 3.0 |
| `stratocumulus.jpg` | Stratocumulus in the morning.jpg | History person 2 | CC BY-SA 4.0 |
| `stratus.jpg` | Stratus clouds Vodno 4.jpg | kallerna | CC BY-SA 4.0 |
| `cumulonimbus.jpg` | Fly00890 - Flickr - NOAA Photo Library.jpg | NOAA/AOML | Public domain |
| `nacreous.jpg` | Nacreous clouds Antarctica.jpg | Alan R Light | CC BY 2.0 |
| `noctilucent.jpg` | Noctilucent-clouds-msu-6817.jpg | Matthias Süßen | CC BY-SA 4.0 |
