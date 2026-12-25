# פלניספרה / Planisphere

## `index.html`

**Not an interactive planisphere** — a curated list of the tools worth using
instead, each with a one-line description of what it is good for. Bilingual
(Hebrew RTL default / English) with the standard 🌐 and 🌙/☀️ toggles.

The entries, checked live in December 2026 (the last two are only here, not on the page):

| Link | Kind | Why it is here |
|------|------|----------------|
| [in-the-sky.org sky map](https://in-the-sky.org/skymap.php?latitude=32&longitude=35&tz=2) | interactive | real-time all-sky map, pre-set to 32°N / 35°E |
| [Stellarium Web](https://stellarium-web.org) | interactive | full planetarium in the browser |
| [Heavens-Above](https://www.heavens-above.com/) | interactive | satellite passes, showers, events — the source behind the ch08 pass pages |
| [Printable planisphere, 30°N](https://in-the-sky.org/planisphere/pdfs/planisphere_30N_en.pdf) | print | the closer match for central and southern Israel |
| [Printable planisphere, 35°N](https://in-the-sky.org/planisphere/pdfs/planisphere_35N_en.pdf) | print | the paper instrument itself, slightly closer for northern Israel |
| [Planisphere generator](https://github.com/dcf21/planisphere) | source | Dominic Ford's generator, for any latitude |
| [d3-celestial](https://github.com/ofrohn/d3-celestial) | data | star catalogues (BSD 3-Clause) |

### Things worth knowing before editing

- **The link table lives in the `T` object**, once per language, and is rendered
  into `#linksGrid` by `applyLang`. Adding a link means adding it to both.
- The `<title>` tag used to say "כדור כוכבים מעל ישראל" — a star globe — which
  is neither what the page is nor what its own `<h1>` says. Keep the tag, the
  `T.*.title` string and the heading in agreement; `applyLang` sets
  `document.title` from the same string.
- Light mode uses `--accent: #1a5fb4`. The dark-mode `#3498db` was 2.80:1 behind
  the link titles and gave a 3.15:1 badge, both under AA.
