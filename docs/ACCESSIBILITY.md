# Accessibility rules

Every page must work for someone who hears it (screen reader) and for someone who uses only a keyboard.
`shared/a11y.js` does what all pages have in common. A page has to supply the words.

## Every page
1. Load it before the page's own script, right after `compact.js` where there is one:
   `<script src="../../shared/a11y.js?v=1"></script>` (bump `?v=` on all pages when the file changes).
2. **Every canvas has a name** in both languages, saying what the picture is:
   `<canvas id="sky" data-a-he="השמיים סביב השמש" data-a-en="The sky around the Sun" aria-describedby="skyCap">`.
   `aria-describedby` points to the visible caption, when there is one. A decorative canvas gets `aria-hidden="true"`.
3. **Every slider, list and date field has a label**: `<label for="id">`, or `aria-labelledby="spanId"`, or `data-a-he`/`data-a-en`.
4. **Buttons that show only a symbol** (⏮ ↻ ⛶) get `data-a-he`/`data-a-en`.
5. **Clickable things are `<button>`s.** If that is impossible: `role="button" tabindex="0"` (Enter and Space are added);
   for a table row `tabindex="0" data-a-key`.
6. **A result shown by a colour or a small text** (right / wrong) also has `role="status"`, or calls `LTHSay('…')`.
7. **A picture that the mouse can drag** has a slider beside it, or `LTHKeys(canvas, (dx, dy, key) => {…}, {he:'…', en:'…'})`.

## What the shared script does by itself
- Names follow the language button.
- Sliders say their value in words (`15 ביולי`, not `195`), taken from the text beside them. If that text is not found, use
  `data-a-val="elementId"` or `LTHValue('sliderId', () => '21:35')`. **Listen to the result or read `aria-valuetext`** — no tool
  notices a slider that says the wrong words.
- `aria-pressed` on rows of buttons marked by the classes `on` / `active` / `sel` / `selected`, or by `off` (`data-a-off` for a
  single switch that is on unless it has `off`; `data-a-plain` for an ordinary button standing in such a row). A page that sets
  `aria-pressed` itself is left alone.
- Keyboard focus stays in its place when a row of buttons is rebuilt; a clear focus frame; underlined links in text; no CSS
  transitions for people who asked for less motion; one main area; headings without skipped levels.

## Checks
`node tools/page-regressions.mjs` fails when a page has a picture, slider, list or button with no name (or a name in the wrong
language), something only a mouse can press, or not exactly one main area.
