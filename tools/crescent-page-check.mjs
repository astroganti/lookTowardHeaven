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
  await p.close();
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
job(async () => {                                       // changing the place or the rule
  let p = await open('?compact=0&lang=en&d=2025-08-25&rule=full'); await p.selectOption('#rule', 'society'); ok((await p.textContent('.a-date')).includes('25 August 2025'), 'a new rule asks again from the chosen date');
  await p.click('#nextBtn'); const d = await p.textContent('.a-date'); await p.selectOption('#place', 'eilat'); ok((await p.textContent('.a-date')).slice(-14) === d.slice(-14), 'a month reached with the arrows is kept'); await p.close();
  for (const [id, z, want] of [['newyork', 'America/New York', /1[67]:\d\d/], ['sydney', 'Australia/Sydney', /(19|20):\d\d/], ['london', 'Europe/London', /(16|17):\d\d/]]) {
    p = await open('?compact=0&lang=en&d=2027-02-01'); await p.selectOption('#place', id); ok(want.test(await p.textContent('.a-times span')) && (await p.textContent('.notes')).includes(z) && !(await p.$('.a-clk')), `${id}: sunset by its own clock`); await p.close();
  }
  p = await open('?compact=0&lang=en'); ok(await p.evaluate(() => CITIES.every(c => { setCity(c[0]); return place.id === c[0] && !clockOff(2461443.5) && !clockOff(2461623.5); })) && await p.evaluate(() => new Set(CITIES.map(c => c[0])).size === CITIES.length), 'every city has a clock that fits its longitude'); await p.close();
  p = await open('?compact=0&lang=en&d=2027-02-01&lat=34.05&lon=-118.24&tz=Asia/Jerusalem'); ok(await p.$('.a-clk') && /\(8 Feb\)/.test(await p.textContent('.a-times')), 'a clock that does not fit is said, and times on another date carry it'); await p.close();
  p = await open('?compact=0&lang=en&d=2027-01-08&lat=-36.85&lon=174.76&tz=America/Los_Angeles'); ok((await p.textContent('.a-date')).includes('Saturday, 9 January'), 'a foreign clock does not move the date in Auckland'); await p.close();
  for (const z of ['Europe/Kyiv', 'Asia/Kolkata', 'Australia/Sydney']) { p = await open(`?compact=0&lang=en&lat=10&lon=30&tz=${z}`); ok(await p.inputValue('#pTz') === z && (await p.textContent('.notes')).includes(z), `${z}: the clock in the link is used and shown`); await p.close(); }
});
job(async () => {                                       // my location
  const c = await browser.newContext({ viewport: { width: 1100, height: 900 }, timezoneId: 'America/Los_Angeles' }), p = await c.newPage(); await p.clock.setFixedTime(new Date('2027-02-08T00:00:00Z'));
  await p.goto(pathToFileURL(page0).href + '?compact=0&lang=en'); await p.evaluate(() => { navigator.geolocation.getCurrentPosition = (f, e) => { window.__f = f; window.__e = e; }; });
  await p.selectOption('#place', 'here'); ok((await msg(p)).includes('Jerusalem'), 'while waiting: says whose results are shown');
  await p.evaluate(() => __f({ coords: { latitude: 34.05, longitude: -118.24 } })); ok(await date(p) === '2027-2-7' && (await p.textContent('.a-date')).includes('7 February'), 'today is the day of the new place');
  const said = new Set(); for (const code of [1, 2, 3]) { await p.selectOption('#place', 'eilat'); await p.selectOption('#place', 'here'); await p.evaluate(n => __e({ code: n }), code); said.add(await msg(p)); ok(await p.inputValue('#place') === 'eilat', `location error ${code}: back to Eilat`); } ok(said.size === 3, 'each failure says why');
  await p.selectOption('#place', 'here'); await p.selectOption('#place', 'haifa'); await p.evaluate(() => __f({ coords: { latitude: 1, longitude: 1 } })); ok((await kick(p)).includes('Haifa') && await p.inputValue('#place') === 'haifa', 'a late location is ignored'); await c.close();
});
job(async () => {                                       // on a phone the place is in sight and can be changed from there
  for (const lang of ['he', 'en']) for (const size of [[320, 568], [360, 640], [390, 844], [780, 360]]) {
    const p = await open(`?compact=1&lang=${lang}&d=2027-02-07`, size), at = `${lang} phone ${size}`; await p.click('.plc'); await p.waitForTimeout(80); ok(await p.isVisible('#place'), `${at}: the place button opens the list`);
    await p.selectOption('#place', 'eilat'); await p.waitForTimeout(80); ok(!(await p.isVisible('#place')) && (await p.textContent('.plc')).includes(lang === 'he' ? 'אילת' : 'Eilat'), `${at}: and closes with the new place`);
    ok(await p.evaluate(() => { const o = [...document.querySelectorAll('.lthc-dock button, .lthc-dock input, .lthc-dock span')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()); return o.every(r => r.left >= 0 && r.right <= innerWidth); }), `${at}: no control over the edge`); await p.close();
  }
});
job(async () => {                                       // phone: the coming Hebrew day and the notes are within reach
  for (const size of [[320, 568], [360, 640], [390, 844], [780, 360]]) {
    let p = await open('?compact=1&d=2027-02-07', size); ok(await p.isVisible('.cx') && (await p.textContent('.cx')).includes("אור לא' באדר"), `phone ${size}: says which day begins`); ok(!(await p.getByText('ⓘ').count()), `phone ${size}: no notes button without notes`); await p.close();
    for (const lang of ['he', 'en']) { p = await open(`?compact=1&lang=${lang}&d=1178-04-20&place=london&rule=full`, size); ok(!(await p.isVisible('#cNotes')), `${lang} phone ${size}: notes closed at first`);
      await p.getByText('ⓘ').first().click(); await p.waitForTimeout(80); ok(await p.isVisible('#cNotes') && await p.$$eval('#cNotes li', a => a.length) >= 3 && await p.evaluate(() => document.getElementById('cNotes').getBoundingClientRect().top < innerHeight - 60), `${lang} phone ${size}: the button opens the notes`); await p.close(); }
  }
  const p = await open('?compact=0&d=1178-04-20&rule=full'); ok(!(await p.isVisible('#cNotes')) && !(await p.isVisible('.cx')), 'full page: nothing said twice'); await p.close();
});
job(async () => {                                       // a page left open
  const at = async (from, to, q = '') => { const p = await browser.newPage(); await p.clock.setFixedTime(new Date(from)); await p.goto(pathToFileURL(page0).href + '?compact=0&lang=en' + q); await p.waitForTimeout(100);
    await p.clock.setFixedTime(new Date(to)); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); const r = [await date(p), await p.textContent('.a-date')]; await p.close(); return r; };
  let r = await at('2027-02-07T09:00:00Z', '2027-02-10T09:00:00Z'); ok(r[0] === '2027-2-10' && r[1].includes('9 March'), `three days later: ${r}`);
  r = await at('2027-02-07T09:00:00Z', '2027-02-07T18:00:00Z'); ok(r[1].includes('8 February'), `after moonset the same evening: ${r}`);
  r = await at('2027-02-07T09:00:00Z', '2027-02-10T09:00:00Z', '&d=2027-02-07'); ok(r[0] === '2027-2-7' && r[1].includes('7 February'), `a chosen date stays: ${r}`);
});
job(async () => {                                       // paper: one page for each evening, the same from the phone view, never blank
  const pages = async (p, format) => ((await p.pdf({ format, printBackground: false })).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  await Promise.all([['d=2027-02-07', 2], ['d=2027-01-09', 1], ['d=2027-02-07&place=newyork', 1], ['d=2027-02-07&last=1&place=sydney', 1], ['d=2027-02-07&rule=full', 2], ['d=1178-04-20&rule=full', null], ['d=2026-06-10&lat=64&lon=0&tz=UTC', null]].flatMap(([q, want]) => ['he', 'en'].map(async lang => {
    for (const compact of [0, 1]) {
      const p = await open(`?compact=${compact}&lang=${lang}&${q}`, compact ? [390, 844] : [1100, 900]), at = `${lang} ${q} compact=${compact}`; await p.evaluate(() => { window.print = () => {}; buildSheet(); });
      const n = await p.evaluate(() => document.querySelectorAll('.sh-day').length); if (want) ok(n === want, `${at}: ${want} evenings, got ${n}`);
      for (const f of ['A4', 'Letter']) { const g = await pages(p, f); ok(want ? g === n : g >= n && g <= n + 1, `${at} ${f}: ${g} pages for ${n} evenings`); }
      ok(await p.evaluate(() => [...document.querySelectorAll('#sheet canvas')].every(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let ink = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 90) ink++; return ink > 2000 && d[(10 * c.width + 10) * 4] > 200; })), `${at}: the picture is drawn, on white`);
      await p.emulateMedia({ media: 'print' }); ok(await p.isVisible('#sheet') && !(await p.$$eval('.wrap, .lthc-shell', a => a.some(x => x.getClientRects().length))), `${at}: only the sheet is printed`); await p.emulateMedia({ media: null });
      ok(!(await p.isVisible('#sheet')), `${at}: the sheet is not on the screen`);
      if (!compact) { await p.evaluate(() => printSheet('year')); const s = await p.textContent('#sheet'); ok(await pages(p, 'A4') === 1 && s.includes(await p.textContent('#yLbl')) && await p.$$eval('#sheet tbody tr', a => a.length) >= 12, `${at}: the year on one page, with its name`); }
      await p.close();
    }
  })));
});
await Promise.all(jobs.map(j => j().catch(e => ok(false, e.message.split('\n')[0]))));
await browser.close();
console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`);
process.exit(bad ? 1 : 0);
