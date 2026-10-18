# מחזור הסארוס / The Saros Cycle

Three pages: the cycle itself, and one complete series of each kind followed
from its first eclipse to its last.

## Files

| File | What it is |
|------|------------|
| **[saros.html](saros.html)** | The saros cycle explained — why eclipses repeat every 6,585⅓ days, and what the extra third of a day does to the next one |
| **[saros_lunar.html](saros_lunar.html)** | **Saros 122** — all 74 lunar eclipses, 1022–2338 |
| **[saros_solar.html](saros_solar.html)** | **Saros 145** — all 77 solar eclipses, 1639–3009 (the series that produced the 1999 European and 2017 "Great American" eclipses) |

All three open directly in a browser; no server needed.

## Saros 122 — the lunar series

The Moon's track creeps through Earth's shadow across the centuries: 22
penumbral eclipses (1022–1401), 8 partial (1419–1545), 28 total (1563–2050),
then the same in reverse — partial to 2176, penumbral to 2338. Peak umbral
magnitude is 1.84 in 1707, where the page opens. The 2014-04-15 total is a
member of this series.

Shows the NASA map for the selected eclipse, a clickable strip of all 74, and an
umbral-magnitude chart across the whole series.

## Saros 145 — the solar series

The path of totality migrates from the Arctic (1639) across the equator and down
to Antarctica (3009), while the duration of totality grows to 7m 12s in 2522.

**The thing to watch is the longitude.** One saros is 6,585⅓ days — the extra
third of a day lets Earth turn a further ~120°, so the next eclipse in the series
lands about 120° west. Only after **three** saroses (the **exeligmos**, ~54 years)
does the shadow come back to roughly the same longitude. The map draws that
relation directly: the chains and the gold highlight rings join each eclipse to
the ones ±3 places away in the series, not to its immediate neighbours.

## Eclipse maps

`download_saros_maps.py` fetches NASA's map for every eclipse in a series:

```
python3 download_saros_maps.py --type lunar --saros 122
python3 download_saros_maps.py --type solar --saros 145
python3 download_saros_maps.py --type solar --saros 145 --movie --format mp4 --fps 5
```

Output lands in `saros_{type}_{number}/`, resumable (existing files are skipped).
Both series are already downloaded and committed, and **the pages load those
local copies first**, so they work with no network; the NASA URL stays as a
fallback. The one exception is the 3009 solar eclipse, which has no published map
anywhere and shows "no map available".

## Data & credits

- Eclipse elements, dates and maps: **NASA Eclipse Web Site**, Fred Espenak (NASA
  GSFC) — <https://eclipse.gsfc.nasa.gov/>
- World map: **NASA Blue Marble**, public domain (`world_blue_marble.jpg`)

Code CC BY-NC 4.0 — see [LICENSE.md](../../../LICENSE.md).
