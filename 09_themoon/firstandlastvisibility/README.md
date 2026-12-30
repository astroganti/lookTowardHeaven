# First and last visibility — ראייה ראשונה ואחרונה

- `first-last-crescent.html` — when the new crescent is first seen, and when the old Moon is last seen, for any date (1000 BCE–3000 CE) and place. Three rules: the Israeli New Moon Society's ease-of-visibility score, the Rambam's chapter 17, and the short form printed in the society's guide.
- `crescent-calc.js` — all the calculations (Sun, Moon, planets, both calendars, the rules). Sources are listed at the top of the file.

Check the calculations from the repo root with `node tools/crescent-check.mjs` (`--stats` also counts marginal months).
Check the page itself (bad input, links, places and clocks, my location, printing, year table, far north, very short screens) with `node tools/crescent-page-check.mjs`.

Options in the address: `?lang=en`, `theme=light`, `d=2027-02-07`, `last=1`, `rule=society|full|short`, `place=eilat` or `lat=…&lon=…&tz=…`.

Printing (the "Page to print" button or Ctrl+P) prints only `#sheet`, built by `buildSheet()`: the answer, the picture, the Moon's place at round times and the numbers, one page for each evening. The full page and the phone view print the same.

Credits: Dr. Roy Hoffman (visibility score, annual guides, observing advice); Gadi Eidelheit (simulation); the observers of the Israeli New Moon Society, https://moonsocil.blogspot.com/ (sightings and reports).
