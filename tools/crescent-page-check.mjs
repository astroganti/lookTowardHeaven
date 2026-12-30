#!/usr/bin/env node
/* Browser checks for the first/last crescent page: bad input, links, year table, far north, very short screens.
   Usage:  node tools/crescent-page-check.mjs [page.html]
   Needs playwright-core (set PW_CORE to its directory if it is not found) and /usr/bin/google-chrome. */
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), npx = path.join(os.homedir(), '.npm/_npx');
let chromium;
for (const c of [process.env.PW_CORE, 'playwright-core', ...(fs.existsSync(npx) ? fs.readdirSync(npx).map(d => path.join(npx, d, 'node_modules/playwright-core')) : [])].filter(Boolean)) { try { ({ chromium } = require(c)); break; } catch { /* next */ } }
if (!chromium) { console.error('playwright-core not found — set PW_CORE'); process.exit(2); }
const page0 = process.argv[2] ? path.resolve(process.argv[2]) : path.join(path.dirname(fileURLToPath(import.meta.url)), '../09_themoon/firstandlastvisibility/first-last-crescent.html');
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL ' + m); } };
async function open(q, size = [1100, 900]) {
  const p = await browser.newPage({ viewport: { width: size[0], height: size[1] } });
  p.on('pageerror', e => ok(false, `${q}: ${e.message}`));
  await p.goto(pathToFileURL(page0).href + q, { timeout: 10000 }); await p.waitForTimeout(150); return p;
}
const msg = p => p.textContent('#geoMsg'), kick = p => p.textContent('.a-kick');
const date = p => p.evaluate(() => ['dYear', 'dMonth', 'dDay'].map(i => document.getElementById(i).value).join('-'));
const jobs = [];
const job = f => jobs.push(f);

for (const lang of ['he', 'en']) {
  job(async () => {                                     // dates in the link
    const p0 = await open(`?compact=0&lang=${lang}`), today = await date(p0); ok(await msg(p0) === '', `${lang}: no message on a plain visit`); await p0.close();
    for (const d of ['1582-10-10', '2026-02-31', '2026-02-0', '3000-12-99', '3001-01-01', '2026-13-01', 'soon']) {
      const p = await open(`?compact=0&lang=${lang}&d=${d}`); ok(await msg(p) && await date(p) === today, `${lang} d=${d}: message and today, got ${await date(p)}`); await p.close();
    }
    for (const [d, want] of [['2028-02-29', '2028-2-29'], ['1582-10-04', '1582-10-4'], ['3000-12-31', '3000-12-31'], ['-0999-01-01', '1000-1-1']]) {
      const p = await open(`?compact=0&lang=${lang}&d=${d}`); ok(!await msg(p) && await date(p) === want, `${lang} d=${d}: accepted`); await p.close();
    }
  });
  job(async () => {                                     // places in the link
    for (const q of ['lat=95&lon=0', 'lat=10&lon=200', 'lat=40', 'lon=0', 'lat=x&lon=y', 'place=atlantis']) { const p = await open(`?compact=0&lang=${lang}&${q}`); ok(await msg(p), `${lang} ${q}: message`); await p.close(); }
    for (const [q, want] of [['lat=90&lon=0', '89.90'], ['lat=-90&lon=0', '-89.90'], ['lat=51.5&lon=0', '51.50']]) { const p = await open(`?compact=0&lang=${lang}&${q}`); ok(!await msg(p) && (await kick(p)).includes(want), `${lang} ${q}: accepted`); await p.close(); }
    const p = await open(`?compact=0&lang=${lang}&place=haifa`); ok(!await msg(p), `${lang}: a known place gives no message`); await p.close();
  });
  job(async () => {                                     // typed coordinates
    const p = await open(`?compact=0&lang=${lang}`), type = async (id, v) => { await p.fill(id, v); await p.locator(id).blur(); await p.waitForTimeout(60); };
    await p.selectOption('#place', 'manual'); await type('#pLat', '40'); ok(!await msg(p), `${lang}: latitude 40 accepted`);
    for (const [id, v, good] of [['#pLat', '95', '40'], ['#pLat', '', '40'], ['#pLon', '200', '35'], ['#pLon', '', '35']]) {
      await type(id, v); const m = await msg(p); ok(m.includes('40.00'), `${lang} ${id}="${v}": message naming the place shown`); ok(await p.getAttribute(id, 'aria-invalid') === 'true', `${lang} ${id}="${v}": field marked`);
      await p.click('#todayBtn'); ok(await msg(p), `${lang} ${id}="${v}": message stays while the field is wrong`);
      await type(id, good); ok(!await msg(p), `${lang} ${id}: message goes when corrected`);
    }
    await type('#pLat', '95'); await p.selectOption('#place', 'jerusalem'); ok(!await msg(p), `${lang}: choosing a city clears the message`); await p.close();
  });
}
job(async () => {                                       // year table
  const p = await open('?compact=0&lang=en&d=2999-06-01'); await p.click('#yNext'); ok(await p.innerText('#yLbl') === '3000', 'year table reaches 3000');
  await p.click('#yNext'); ok(await p.innerText('#yLbl') === '3000', 'and stops there'); await p.close();
  for (const [y, q] of [[1957, 'lat=40.7&lon=-74&tz=America/New_York'], [1956, 'lat=40.7&lon=-74&tz=America/New_York'], [1910, 'lat=-33.9&lon=151.2&tz=Australia/Sydney'], [1911, 'lat=-33.9&lon=151.2&tz=Australia/Sydney'], [2026, 'place=jerusalem']]) {
    const p = await open(`?compact=0&lang=en&d=${y}-06-01&${q}`), rows = await p.$$eval('#yearTbl tbody th', a => a.map(x => x.textContent));
    // the first row belongs to January and the last to December, and no month name runs backwards
    const m = rows.map(r => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].findIndex(x => r.includes(x)));
    ok(rows.length >= 12 && rows.length <= 13 && m[0] === 0 && m.at(-1) === 11 && m.every((x, i) => !i || x >= m[i - 1]), `year ${y}, ${q}: only that year's months (${rows[0]} … ${rows.at(-1)})`); await p.close();
  }
});
job(async () => {                                       // far north: the Moon that does not set
  for (const [lang, w] of [['he', 'כל הלילה'], ['en', 'up all night']]) { const p = await open(`?compact=0&lang=${lang}&lat=64&lon=0&tz=UTC&d=2026-05-17`); ok((await p.textContent('.a-times')).includes(w) || (await p.textContent('#numbers')).includes(w), `${lang}: 64° N in May 2026 says the Moon is up all night`); await p.close(); }
});
job(async () => {                                       // a fault in the link is visible on a phone, where the settings are hidden
  for (const lang of ['he', 'en']) for (const size of [[360, 640], [390, 750], [780, 360]]) {
    const p = await open(`?compact=1&lang=${lang}&lat=95&lon=0&d=2026-02-31`, size), at = `${lang} phone ${size}`;
    ok(await p.isVisible('.a-link'), `${at}: bad link message visible`);
    ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth + 1 && document.getElementById('skyCanvas').clientHeight > 90), `${at}: everything still fits`);
    await p.evaluate(() => goToday()); ok(!await p.$('.a-link'), `${at}: message goes after a new choice`); await p.close();
  }
  const p = await open('?compact=0&lang=en&lat=64&lon=0&tz=UTC'); ok(await p.inputValue('#pTz') === 'UTC' || (await p.textContent('.notes')).includes('UTC'), 'UTC clock from the link'); await p.close();
});
job(async () => {                                       // the headline never answers with an evening that has passed
  for (const lang of ['he', 'en']) {
    let p = await open(`?compact=0&lang=${lang}&d=2027-02-08`); ok(/8\.2\.2027|8 February 2027/.test(await p.textContent('.a-date')), `${lang}: from 8 Feb 2027 the answer is the 8th`); await p.close();
    p = await open(`?compact=0&lang=${lang}&d=2027-02-07`); ok(/ 7\.2\.2027|7\.2\.2027|7 February 2027/.test(await p.textContent('.a-date')), `${lang}: from 7 Feb the marginal 7th leads`); await p.close();
  }
  for (const [iso, want] of [['2027-02-07T09:00:00Z', '7 February'], ['2027-02-07T18:00:00Z', '8 February'], ['2027-02-08T10:00:00Z', '8 February'], ['2027-02-08T20:00:00Z', '9 March']]) {
    const p = await browser.newPage({ viewport: { width: 1100, height: 900 } }); await p.clock.setFixedTime(new Date(iso));
    await p.goto(pathToFileURL(page0).href + '?compact=0&lang=en', { timeout: 10000 }); await p.waitForTimeout(150); const t = await p.textContent('.a-date'); ok(t.includes(want), `today at ${iso}: ${want}, got ${t}`); await p.close();
  }
  const p = await open('?compact=0&lang=en&rule=toString'); ok((await kick(p)).includes('New Moon Society') && !(await p.$('.v-none.answer')), 'an unknown rule falls back to the default');
  await p.emulateMedia({ media: 'print' }); ok(await p.isVisible('.yp') && /\d{4}/.test(await p.innerText('.yp')), 'the printed table says which year'); await p.close();
});
job(async () => {                                       // phones: a picture big enough to use
  for (const lang of ['he', 'en']) for (const d of ['2027-01-01', '2027-02-07']) for (const [w, h, mw, mh] of [[320, 568, 230, 95], [360, 640, 300, 200], [375, 667, 300, 220], [390, 844, 340, 300], [780, 360, 300, 280]]) {
    const p = await open(`?compact=1&lang=${lang}&d=${d}`, [w, h]); const [a, b] = await p.evaluate(() => { const c = document.getElementById('skyCanvas'); return [c.clientWidth, c.clientHeight]; });
    ok(a >= mw && b >= mh, `${lang} ${d} phone ${w}x${h}: picture ${a}x${b}`);
    ok(await p.evaluate(() => { const r = document.getElementById('buyBtn').getBoundingClientRect(); return r.bottom <= innerHeight; }), `${lang} ${d} phone ${w}x${h}: buy button on the screen`); await p.close();
  }
});
job(async () => {                                       // very short screens: every label inside the picture, none on top of another
  for (const lang of ['he', 'en']) for (const last of [0, 1]) for (const size of [[360, 500], [360, 480], [320, 480], [480, 240], [780, 240], [360, 640], [390, 844]]) for (const d of ['2026-12-29', '2027-02-07']) {
    const p = await browser.newPage({ viewport: { width: size[0], height: size[1] } });
    await p.addInitScript(() => { window.__t = []; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (s, x, y) { const w = this.measureText(s).width; window.__t.push([s, x - w / 2, x + w / 2, y]); return f.apply(this, arguments); }; });
    await p.goto(pathToFileURL(page0).href + `?compact=1&lang=${lang}&last=${last}&d=${d}`, { timeout: 10000 }); await p.waitForTimeout(150);
    const r = await p.evaluate(() => { const c = document.getElementById('skyCanvas'); window.__t = []; draw(); const W = +c.dataset.lw, H = +c.dataset.lh, t = window.__t, out = [];
      t.forEach((a, i) => { if (a[1] < 0 || a[2] > W || a[3] < 8 || a[3] > H - 8) out.push('outside: ' + a[0]); for (const b of t.slice(i + 1)) if (Math.abs(a[3] - b[3]) < 14 && a[1] < b[2] && b[1] < a[2]) out.push(`overlap: ${a[0]} / ${b[0]}`); });
      return [`${W}x${H}`, out]; });
    ok(!r[1].length, `${lang} ${d} last=${last} screen ${size} picture ${r[0]}: ${r[1].join('; ')}`); await p.close();
  }
});
await Promise.all(jobs.map(j => j().catch(e => ok(false, e.message.split('\n')[0]))));
await browser.close();
console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`);
process.exit(bad ? 1 : 0);
