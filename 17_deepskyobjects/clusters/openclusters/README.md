# Chapter 17: Deep Sky Objects — Open Clusters / צבירים פתוחים

Groups of stars born together from one cloud — all the same age and distance.
Because their massive blue stars burn out first, an open cluster's colour and
its main-sequence turnoff act as a clock for its age.

## Simulations

| File | Description |
|------|-------------|
| `open-cluster-age.html` | **צביר פתוח — הגיל לפי צבע הכוכבים** / Open Cluster — reading age from star colour. A single coeval star population (≈520 stars sampled from an IMF, fixed seed) shown two ways, driven by one **age slider** (3 Myr – 13 Gyr) with real-cluster presets (NGC 2362 · Pleiades · Praesepe · M67 · M13). **① The cluster as it appears** — each star is a glowing dot coloured by its temperature (blackbody RGB) and sized by luminosity; drag the age and the whole field visibly **reddens** as blue stars die and red giants light up. **② The Hertzsprung–Russell / colour–magnitude diagram** — temperature (hot & blue at left) vs absolute magnitude, with a faint left-blue→right-red colour wash, the theoretical isochrone, the sampled stars, the Sun for reference, and a marked **main-sequence turnoff** — the bluest surviving star, the cluster's age clock — that slides down-right as the cluster ages while evolved stars hook off to the **red-giant** branch. A readout reports age, turnoff mass/type/temperature, red-giant count, and the cluster's luminosity-weighted overall colour, with a status line (very young / normal / old / globular-old). The shared main-sequence physics (`massToProps`) keeps it consistent with the ch16 star-colours page. Bilingual (HE/RTL default, EN toggle), dark/light themes, HiDPI. |
