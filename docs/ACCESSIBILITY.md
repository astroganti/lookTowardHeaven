# Accessibility rules

Every page must work for someone who hears it (screen reader) and for someone who uses only a keyboard.
`shared/a11y.js` does what all pages have in common. A page has to supply the words.

## While you develop: do it with the page, not after it
In December 2026 the whole site was repaired at once: 156 pictures had no name, 97 sliders had no label, and 28 pages moved
with no thought for people who get dizzy. Doing each item when the control is written takes a minute; finding it later took days.

**When you plan the page**
- Say in one sentence what the picture shows and what changes in it. That sentence is the description (step 2 below).
- Two things that differ by colour: choose a second difference now (shape, dashes, a letter, ✓ / ✗).
- Anything the mouse drags: decide which slider or arrow key does the same.

**Each time you add something**

| You add | Add with it |
|---|---|
| a picture | a name and a description, in both languages |
| a slider, list or date | a `<label for>`; check that the value is said in words |
| a button with only a symbol | a name in both languages |
| something clickable | make it a `<button>` |
| movement | a pause button, and `data-a-still` on it |
| a result (right / wrong, a reading) | text as well as colour, and `role="status"` |
| a game about recognising a picture | one line for screen readers, with a link to a page that works for them |

**Before you call it finished** (five minutes)
1. Put the mouse away. Tab through the page: is everything reachable, is the frame visible, do the pictures answer the arrows?
2. Turn on "reduce motion" in the phone or computer settings and reload: does anything still move?
3. Look at a grey screenshot: can you still tell everything apart?
4. Listen once with a real screen reader (TalkBack on Android, VoiceOver on iPhone): the picture, one slider, one chosen button.
   No tool finds a description that is wrong, or a slider that says the wrong words.
5. Run the checks at the end of this file. They fail on a missing name, so a new page cannot quietly break the rule.

**Needs Gadi:** the wording of every description, since it states astronomy. Draft it, and ask him to approve.

## Every page
1. Load it before the page's own script, right after `compact.js` where there is one:
   `<script src="../../shared/a11y.js?v=2"></script>` (bump `?v=` on all pages when the file changes).
2. **Every canvas has a name** in both languages, saying what the picture is:
   `<canvas id="sky" data-a-he="השמיים סביב השמש" data-a-en="The sky around the Sun" aria-describedby="skyCap">`.
   `aria-describedby` points to the visible caption, when there is one. A decorative canvas gets `aria-hidden="true"`.
   With no caption that explains it, add a **description** of one or two sentences, heard only by screen readers:
   `data-a-desc-he="…" data-a-desc-en="…"`.
3. **Every slider, list and date field has a label**: `<label for="id">`, or `aria-labelledby="spanId"`, or `data-a-he`/`data-a-en`.
4. **Buttons that show only a symbol** (⏮ ↻ ⛶) get `data-a-he`/`data-a-en`.
5. **Clickable things are `<button>`s.** If that is impossible: `role="button" tabindex="0"` (Enter and Space are added);
   for a table row `tabindex="0" data-a-key`.
6. **A result shown by a colour or a small text** (right / wrong) also has `role="status"`, or calls `LTHSay('…')`.
7. **A picture that the mouse can drag** has a slider beside it, or `LTHKeys(canvas, (dx, dy, key) => {…}, {he:'…', en:'…'})`.

8. **Movement can be stopped.** A page with a play button marks it `data-a-still`: the script presses it once for people who asked
   their device for less motion, so the button must be a pause button when the page opens. Movement with no play button (waves,
   twinkling) asks `LTHStopped()` before it moves the time on, or draws from `LTHClock()` instead of the time of day, and
   `LTHPause('canvasId')` puts a small pause button on the picture (`LTHPause('id', true)`: in the bottom corner).
   The still picture must show something: start in mid-movement, not on an empty sky.
9. **Nothing is told by colour alone.** See `SHAPE` in `saros_solar.html` and `DASH` in `sky-rotation.html`.

## Live descriptions
Five main pages (Moon phases, seasons, Venus and Mercury phases, retrograde motion, sky rotation) also say what the picture shows
now: `LTHLive('canvasId', lang => 'Now: First Quarter, 50% lit')`. The text is refreshed twice a second and read aloud only after
the person changed something, never while the page plays by itself. Write it from the page's own numbers, and check several states
(both hemispheres, the poles, day 0) in both languages.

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
language), something only a mouse can press, not exactly one main area, or movement that goes on for people who asked for less.
It takes about a minute; `--part=1/3`, `--part=2/3` and `--part=3/3` can run side by side.
