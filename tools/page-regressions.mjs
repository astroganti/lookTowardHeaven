#!/usr/bin/env node
/* Faults found in the outside review of December 2026, kept from coming back.
   Usage:  node tools/page-regressions.mjs [root folder] [--part=1/3]     (parts can run side by side)
   Needs playwright-core (set PW_CORE to its directory if it is not found) and /usr/bin/google-chrome. */
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), npx = path.join(os.homedir(), '.npm/_npx');
let chromium;
for (const c of [process.env.PW_CORE, 'playwright-core', ...(fs.existsSync(npx) ? fs.readdirSync(npx).map(d => path.join(npx, d, 'node_modules/playwright-core')) : [])].filter(Boolean)) { try { ({ chromium } = require(c)); break; } catch { /* next */ } }
if (!chromium) { console.error('playwright-core not found — set PW_CORE'); process.exit(2); }
const part = (process.argv.find(a => a.startsWith('--part=')) || '--part=1/1').slice(7).split('/').map(Number), args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const root = path.resolve(args[0] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL ' + m); } };
const within = (p, ms) => Promise.race([p.then(() => true, () => false), new Promise(r => setTimeout(() => r(false), ms))]);
async function open(u, w = 1100, h = 900) {
  const c = await browser.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  const [file, q] = u.split('?');
  p.alive = await within(p.goto(pathToFileURL(path.join(root, file)).href + (q ? '?' + q : ''), { waitUntil: 'domcontentloaded' }).then(() => p.waitForTimeout(500)).then(() => p.evaluate(() => 1)), 9000);
  return p;
}
const jobs = [
  async () => { for (const [w, h] of [[320, 240], [320, 300]]) { const p = await open('10_thesun/sunriseandsunset/sunrise-sunset-eot.html?compact=1', w, h); ok(p.alive, `sunrise page ${w}x${h}: does not freeze`); } },
  async () => {                                         // 32° N, 2026: earliest sunset 16:55, latest 19:10, sunrise 7:01 and 4:53 (upper limb, refraction)
    const p = await open('10_thesun/sunriseandsunset/sunrise-sunset-eot.html?compact=0'), t = await p.innerText('table');
    for (const x of ['16:55', '19:10', '7:01', '4:53']) ok(t.includes(x), `sunrise page: ${x} in the table`);
    ok(/21 יוני/.test(t) && /21 דצמ/.test(t), 'sunrise page: longest and shortest day on the 21st');
  },
  async () => { for (const [w, h] of [[320, 240], [360, 400]]) {
    const p = await open('09_themoon/changingappearance/moon-phases.html', w, h); await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(300);
    const a = await p.innerText('body'); await p.waitForTimeout(2500); ok(a !== await p.innerText('body') && !p.errs.length, `moon phases opened at ${w}x${h}: keeps moving`); } },
  async () => {
    const p = await open('10_thesun/seasons/seasons-simulation.html');
    for (const [d, day] of [['2028-02-29', 60], ['2028-03-20', 80], ['2028-12-31', 366], ['2027-12-31', 365]]) {
      await p.fill('#dateInput', d); await p.dispatchEvent('#dateInput', 'change'); await p.waitForTimeout(80);
      ok(await p.inputValue('#dateInput') === d && +(await p.textContent('#dayOfYear')) === day, `seasons ${d}: stays, day ${day}`);
    }
  },
  async () => { for (const u of ['13_stars/findingtimeusingstars/bigdipperclock.html', '10_thesun/seasons/seasons-simulation.html']) {
    const p = await open(u); await p.focus('#dateInput'); await p.keyboard.type('10102031', { delay: 60 }); await p.waitForTimeout(150); ok(await p.inputValue('#dateInput') === '2031-10-10', `${u}: a year can be typed`); } },
  async () => {                                         // left-over Hebrew after switching to English
    for (const [u, ids] of [['10_thesun/structureregionsandprocesses/fusion_and_structure.html', ['#photonInfo']], ['10_thesun/eclipses/saros/saros.html', ['#nav-solar', '#nav-lunar']]]) {
      const p = await open(u); await p.click('button:has-text("English")'); await p.waitForTimeout(200);
      for (const id of ids) ok(!/[א-ת]/.test(await p.textContent(id)), `${u} ${id}: English after the switch`);
    }
  },
  async () => {
    const p = await open('09_themoon/surfacefeatures/crater_size_sim.html', 1280, 900); await p.click('#btnTheme'); await p.waitForTimeout(500);
    const box = await p.locator('.sidebar').boundingBox(), png = await p.screenshot();   // the painted colour, not the computed one
    const lum = await p.evaluate(async ([b, x, y]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const c = k.getContext('2d'); c.drawImage(i, 0, 0); return c.getImageData(x, y, 1, 1).data[0]; }, [png.toString('base64'), Math.round(box.x + 8), Math.round(box.y + 8)]);
    ok(lum > 200, `crater page, light mode: the panel is light (${lum})`);
  },
  async () => { for (const lang of ['he', 'en']) for (const w of [770, 800, 860]) {
    const p = await open('11_solarsystem/planets/mars-earth-distance.html', w, 1000); if (lang === 'en') await p.locator('button', { hasText: 'English' }).first().click(); await p.waitForTimeout(200);
    const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(o <= 0, `Mars distance ${lang} ${w}px: no sideways scrolling (${o})`); } },
  async () => {
    const p = await open('10_thesun/followthesun/follow-the-sun.html'); await p.fill('#dateIn', ''); await p.dispatchEvent('#dateIn', 'change'); await p.waitForTimeout(400);
    ok(!p.errs.length, `Follow the Sun, date cleared: no error (${p.errs[0]})`); await p.focus('#dateIn'); await p.locator('#dateIn').blur(); ok(await p.inputValue('#dateIn') === '2026-06-21', 'Follow the Sun: the last date comes back');
  },
  async () => { for (const u of ['interplanetary-transfer', 'moon-trajectories']) for (const [w, h] of [[320, 240], [240, 200]]) {
    const p = await open(`99_extramaterial/${u}.html`, w, h); await p.waitForTimeout(500); ok(p.alive && !p.errs.length, `${u} ${w}x${h}: no error (${p.errs[0]})`); } },
  async () => {                                         // the marked figure lies on lines drawn in the chart, for every constellation
    const p = await open('07_thecelestialsphere/constellations/constellationsquiz/index.html'); await p.click('#startBtn'); await p.waitForTimeout(300);
    ok(await p.locator('#figureMark polyline').count() > 0, 'constellation quiz: the asked figure is marked');
    const r = await p.evaluate(() => { const i = document.querySelector('#constellationImage').getBoundingClientRect(), m = document.querySelector('#figureMark')?.getBoundingClientRect(); return m ? Math.abs(i.width - m.width) + Math.abs(i.top - m.top) + Math.abs(i.height - m.height) : 99; });
    ok(r < 1, `constellation quiz: the mark covers the chart exactly (${r})`);
  },
  async () => {                                         // the rainbow at a low Sun: colours go blue first, the bow rises past a semicircle, then into shadow
    const p = await open('06_atmosphere/rainbow/rainbow-geometry.html'); ok(await p.getAttribute('#alt-slider', 'min') === '-5', 'rainbow: the Sun can go below the horizon');
    const at = async v => { await p.evaluate(v => { const s = document.getElementById('alt-slider'); s.value = v; s.dispatchEvent(new Event('input')); }, v); return (await p.innerText('#info-strip')).replace(/[\u2066\u2069]/g, ''); };
    // colour at the top of the bow and lowest painted point of it, read from the picture
    const px = () => p.evaluate(() => { const c = document.getElementById('scene'), k = c.width / +c.dataset.lw, g = c.getContext('2d'), W = +c.dataset.lw, H = +c.dataset.lh, D = Math.min(H * .6 / 90, W * .005), R = Math.min(D * 180 / Math.PI, W * .36), a = +document.getElementById('alt-slider').value, X = W * .42 + R, Y = H * .64 + a * D;
      const m = [0, 0, 0]; for (let d = -2.4; d <= 1.4; d += .1) { const q = g.getImageData(Math.round((X - 12) * k), Math.round((Y - (42.1 + d) * D) * k), 1, 1).data; for (let i = 0; i < 3; i++) m[i] = Math.max(m[i], q[i]); } return m; });
    await at(20); const day = await px(); await at(0); const set = await px(); const t3 = await at(-3), low = await px(); const t5 = await at(-5);
    ok(day[2] > 150 && set[2] < 90 && set[0] > 100 && set[0] > 1.5 * set[1], `rainbow: blue by day, red at sunset (${day} / ${set})`);
    ok(low[0] > low[1] + 15 && low[0] < set[0], `rainbow: fainter and red 3° below (${low})`);
    ok(/45\.1°/.test(t3) && /3\.4/.test(t3), 'rainbow, Sun at −3°: top at 45.1°, drops lit above 3.4 km'); ok(/בצל/.test(t5), 'rainbow, Sun at −5°: the rain is in shadow'); ok(!p.errs.length, 'rainbow: no error ' + p.errs[0]);
  },
  async () => {                                         // the phase text must agree with the sensitivity shown beside it (about 3,700x at 20 min, 7,600x at 30)
    const p = await open('07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html');
    for (const l of ['he', 'en']) { const t = await p.evaluate(l => translations[l].phase3, l); ok(!/10,000/.test(t) && /אלפים|several thousand/.test(t), `night vision ${l}: thousands, not 10,000`); }
  },
  async () => {                                         // the card, the caption and the view agree on days 1, 15, 16 and 28
    const p = await open('09_themoon/motionofthemoonduringthemonth/moon-month-horizon.html?compact=0');
    const r = await p.evaluate(() => { const f = (d, l) => { lang = l; tSec = td(d); const out = [], g = document.createElement('canvas').getContext('2d'), o = g.fillText.bind(g); g.canvas.width = 1000; g.canvas.height = 560; g.fillText = (s, ...a) => { out.push(s); o(s, ...a); }; render(g, 1000, 560, tSec); return out.join(' | '); }; return { d1: f(1.0001, 'he'), d15: f(15.05, 'he'), d14: f(14.3, 'he'), d16: f(16.4, 'he'), d28: f(28, 'he'), e15: f(15.05, 'en') }; });
    ok(/סהר מתמלא/.test(r.d1) && !/ירח חדש/.test(r.d1), 'Moon month, day 1: a crescent'); ok(/יום 15 · ט״ו/.test(r.d15) && /ירח מלא — ט״ו/.test(r.d15) && /אחרי השקיעה/.test(r.d15), 'Moon month, day 15: full moon at sunset, card and caption');
    ok(!/ט״ו/.test(r.d14), 'Moon month, day 14: no caption of the 15th'); ok(/תצפית בוקר/.test(r.d16) && /לפנות בוקר/.test(r.d16), 'Moon month, day 16: morning watch'); ok(/סהר מתרוקן/.test(r.d28), 'Moon month, day 28: a crescent'); ok(/Day 15/.test(r.e15) && /rising in the east/.test(r.e15), 'Moon month, English day 15'); ok(!p.errs.length, 'Moon month: no error ' + p.errs[0]);
  },
  async () => {                                         // typing game: real misspellings pass, nonsense with the right first letters does not
    const p = await open('09_themoon/surfacefeatures/moon_features_game.html'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { if (!features.length) return null; const t = (u, c) => isAnswerCorrect(u, c); return { yes: [['Tyco', 'Tycho'], ['Teofilos', 'Theophilus'], ['Ptolemy', 'Ptolemaeus'], ['Autolikos', 'Autolycus'], ['Aristarkos', 'Aristarchus'], ['Kopernicus', 'Copernicus'], ['Mare Trankvilitatis', 'Mare Tranquillitatis']].filter(a => !t(...a)), no: [['Atlzzzzzz', 'Atlas'], ['Eudzzzzzz', 'Eudoxus'], ['Borgqqq', 'Burg'], ['Gemzzzzzz', 'Geminus'], ['Aotolycosqqq', 'Autolycus'], ['Vega', 'Vieta']].filter(a => t(...a)), self: features.filter(f => !t(f.name, f.name)).length }; });
    ok(r && !r.yes.length && !r.no.length && !r.self, 'features game, typed names: ' + JSON.stringify(r));
  },
  async () => {                                         // the planets index and the Mars page give the same number of oppositions
    const p = await open('11_solarsystem/planets/index.html'), t = await p.content(); ok(/57 ניגודים/.test(t) && /57 real oppositions/.test(t), 'planets index: 57 oppositions');
  },
  async () => {                                         // where the Sun crosses into each constellation (IAU borders, J2000), the same on both pages
    const want = { Ari: 28.69, Tau: 53.42, Gem: 90.14, Cnc: 117.99, Leo: 138.04, Vir: 173.85, Lib: 217.81, Sco: 241.04, Oph: 247.64, Sgr: 266.24, Cap: 299.66, Aqr: 327.49, Psc: 351.65 };
    for (const u of ['07_thecelestialsphere/constellationsontheecliptic/ecliptic-constellations.html', '10_thesun/thesunspathduringtheyear/sun-in-constellations.html']) {
      const p = await open(u), r = await p.evaluate(() => CONSTS.map(c => [c.abbr, c.lon])); ok(r.length === 13 && r.every(([a, l]) => Math.abs(want[a] - l) < .02), `${u}: constellation borders`); }
  },
  async () => {                                         // the discs touch exactly at the first and last contact, in every transit
    const p = await open('11_solarsystem/venusandmercury/planet-transits.html');
    const r = await p.evaluate(() => Math.max(...[...TRV, ...TRM].flatMap(r => [Math.hypot(r[8], r[9]), Math.hypot(r[12], r[13])].map(d => Math.abs(d - r[14] - r[15])))));
    ok(r < .3, `planet transits: contacts on the limb (off by ${r.toFixed(1)}″)`);
  },
  async () => {
    const p = await open('10_thesun/seasons/seasons-simulation.html'); await p.evaluate(() => { currentLatitude = 0; updateInfoPanels(); });
    ok(/46\.88/.test(await p.textContent('#tiltEffect')), 'seasons at the Equator: the noon Sun moves 46.88° in a year');
  },
  async () => {                                         // canvases further down the page follow the theme and the size without scrolling to them
    const p = await open('05_abitofoptics/polarization.html?compact=0'), lum = () => p.evaluate(() => ['malusCanvas', 'graphCanvas', 'thirdCanvas'].map(i => { const c = document.getElementById(i), q = c.getContext('2d').getImageData(3, 3, 1, 1).data; return q[3] ? q[0] + q[1] + q[2] : -1; }));
    await p.waitForTimeout(300); await p.evaluate(() => toggleTheme()); await p.waitForTimeout(200); const a = await lum(); ok(a.every(v => v > 600), `polarization, light mode: all pictures light (${a})`);
    await p.setViewportSize({ width: 800, height: 900 }); await p.waitForTimeout(300); const b = await lum(); ok(b.every(v => v > 600), `polarization, resized: no empty picture (${b})`);
  },
  async () => { for (const u of ['11_solarsystem/venusandmercury/planet-transits.html', '12_farbeyondthesun/beyond-the-sun.html']) {   // the chosen tab can be read
    const p = await open(u + '?compact=1', 390, 844), r = await p.evaluate(() => { const e = document.querySelector('.lthc-tab.lthc-on'); if (!e) return 0; const s = getComputedStyle(e), L = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, a = L(s.color), b = L(s.backgroundColor); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); });
    ok(r >= 4.5, `${u}: chosen tab contrast ${r.toFixed(2)}`); } },
  async () => {
    const p = await open('07_thecelestialsphere/greek_letters_games.html'); await p.evaluate(() => { showTabSafe: { const b = [...document.querySelectorAll('button')].find(b => /initQuiz|quiz/i.test(b.getAttribute('onclick') || '')); if (b) b.click(); } });
    ok(await p.textContent('#q-progress') === '1/10', 'Greek letters quiz: the first question is 1/10');
  },
  async () => {                                         // coordinates and units are in reading order in Hebrew
    const p = await open('13_stars/findingtimeusingstars/bigdipperclock.html'); ok(await p.evaluate(() => getComputedStyle(document.getElementById('locationInput')).direction) === 'ltr', 'Big Dipper clock: coordinates, latitude first');
    const q = await open('09_themoon/surfacefeatures/crater_size_sim.html'); ok(await q.evaluate(() => ['valDiameter', 'resFinal'].every(i => getComputedStyle(document.getElementById(i)).direction === document.documentElement.dir || document.documentElement.dir !== 'rtl')), 'crater page: Hebrew unit after its number');
  },
  async () => {                                         // English mode: no Hebrew in the browser tab
    const M = '08_fromtheloweratmospheretothemoon/', P = ['03_introduction/nightfall', '05_abitofoptics/polarization', '07_thecelestialsphere/constellationsontheecliptic/ecliptic-constellations', M + 'meteors/meteors', M + 'meteors/scale', M + 'meteors/sporadic', M + 'meteors/terminology', M + 'meteors/index', '06_atmosphere/halosandotherarcs/halos-and-arcs', '07_thecelestialsphere/constellations/constellationsquiz/index', '07_thecelestialsphere/greek_alphabet', '07_thecelestialsphere/greek_letters_games', M + 'satelliteviewing/real-pass-simulator', M + 'satelliteviewing/satellite-viewing', '09_themoon/changingappearance/daily-phase-change', '13_stars/doublestars/double-stars', '13_stars/starcolorsandstartrails/star-colors-trails', '13_stars/variablestars/variable-stars'];
    for (const u of P) { const p = await open(u + '.html'), he = await p.title(); await p.locator('button', { hasText: /English|^\s*EN\s*$/ }).first().click({ timeout: 4000 }); await p.waitForTimeout(100); const en = await p.title();
      ok(/[א-ת]/.test(he) && en && !/[א-ת]/.test(en), `${u}: tab title in English (${en})`); await p.context().close(); }
  },
  async () => {
    const p = await open('07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html'), t = () => p.textContent('#startButton'), a = await t(); await p.click('#startButton'); await p.waitForTimeout(300); const b = await t(), run = await p.evaluate(() => state.autoPlay);
    await p.click('#startButton'); await p.waitForTimeout(200); ok(/הפעל/.test(a) && /השהה/.test(b) && run && /הפעל/.test(await t()) && !await p.evaluate(() => state.autoPlay), `night vision: the button plays and pauses (${a} / ${b})`);
  },
  async () => {
    const p = await open('08_fromtheloweratmospheretothemoon/satelliteviewing/satellite-viewing.html'), h = await p.evaluate(() => { setH(+byId('hR').max); return hSat; }); ok(h === 35786, `satellites: the slider ends at the geostationary height (${h})`);
    const q = await open('11_solarsystem/venusandmercury/planet-transits.html'), x = await q.evaluate(() => { const w = document.createTreeWalker(byId('pairCard'), 4); let t; while (t = w.nextNode()) { const i = t.data.indexOf('½'); if (i > 0) { const at = j => { const r = document.createRange(); r.setStart(t, j); r.setEnd(t, j + 1); return r.getBoundingClientRect().left; }; return at(i) - at(i - 1); } } }); ok(x > 0, 'planet transits: the ½ stands to the right of 121');
  },
  async () => {                                         // both constellation pages give the same Israel dates, this year and in leap years; the text agrees with the counter
    const all = [];
    for (const y of [2026, 2027, 2028, 2031]) { const o = [];
      for (const u of ['07_thecelestialsphere/constellationsontheecliptic/ecliptic-constellations.html', '10_thesun/thesunspathduringtheyear/sun-in-constellations.html']) {
        const c = await browser.newContext({ viewport: { width: 1000, height: 800 } }), q = await c.newPage(); await q.addInitScript(y => { const D = Date, t = D.UTC(y, 5, 1, 9); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(t); } static now() { return t; } }; }, y);
        await q.goto(pathToFileURL(path.join(root, u)).href); await q.waitForTimeout(400);
        o.push(await q.evaluate(() => typeof ENTRY !== 'undefined' ? CONSTS.map((c, i) => { const e = doyToDM(ENTRY[i]); return c.abbr + (e.m + 1) + '-' + e.d + ':' + stayDays(i); }).join() : CONSTS.map(c => { const s = iauSegs.filter(s => CONSTS[s.i] === c && s.t0 >= 0 && s.t0 < yearDays)[0], e = dayToDate(s.t0); return c.abbr + (e.m + 1) + '-' + e.d + ':' + Math.round(s.t1 - s.t0); }).join()));
        await c.close(); }
      all.push([y, ...o]); }
    ok(all.every(r => r[1] === r[2]), 'constellation dates, same on both pages: ' + JSON.stringify(all.filter(r => r[1] !== r[2]))); ok(/Gem6-22/.test(all[0][2]), 'Sun enters Gemini on 22 June 2026 (Israel)');
    const p = await open('10_thesun/thesunspathduringtheyear/sun-in-constellations.html'), t = await p.evaluate(() => [stayDays(5), stayDays(8), FACTS.he.Vir, FACTS.en.Oph]); ok(t[2].includes(`${t[0]} יום`) && t[3].includes(`~${t[1]} days`), 'Virgo and Ophiuchus: the text and the counter agree');
  },
  ...['09_themoon/surfacefeatures/crater_size_sim', '10_thesun/followthesun/follow-the-sun', '11_solarsystem/planetarymotion/kepler-laws', '14_deepskyobjects/milkyway/milky-way', '08_fromtheloweratmospheretothemoon/satelliteviewing/real-pass-simulator', '08_fromtheloweratmospheretothemoon/satelliteviewing/satellite-viewing', '06_atmosphere/qualityindicesforskyviewing/seeing-transparency', '13_stars/starcolorsandstartrails/star-colors-trails', '13_stars/stellaroccultations/stellar-occultation-series', '10_thesun/sunriseandsunset/sunrise-sunset-eot', '10_thesun/tides/tides', '10_thesun/twilight/twilight'].map(u => async () => {   // chosen tabs and buttons can be read, in both themes
    const bad = []; for (const [w, q] of [[360, '?compact=1'], [1280, '?compact=0']]) { const p = await open(u + '.html' + q, w, 800);
      for (let i = 0; i < 2; i++) { bad.push(...await p.evaluate(() => { const L = c => { const v = c.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, P = s => s.match(/[\d.]+/g).map(Number);
          return [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /(^| )(on|active|lthc-on)( |$)/.test(e.className)).map(e => { const s = getComputedStyle(e), b = P(s.backgroundColor); if (b.length > 3 && b[3] < .95 || s.backgroundImage !== 'none') return [9, '']; const x = L(P(s.color).slice(0, 3)), y = L(b), r = (Math.max(x, y) + .05) / (Math.min(x, y) + .05); return [r.toFixed(2), e.textContent.trim()]; }).filter(r => r[0] < 4.5); }));
        await p.evaluate(() => document.body.classList.toggle('dark')); await p.waitForTimeout(400); }
      await p.context().close(); }
    ok(!bad.length, `${u}: chosen buttons are readable ${JSON.stringify(bad.slice(0, 3))}`); }),
  async () => {
    const p = await open('10_thesun/twilight/twilight.html'), r = await p.evaluate(() => [fmtDur(119.8), fmtDur(719.7), fmtDur(59.7), fmtDur(75)]); ok(r[0].startsWith('2:00') && r[1].startsWith('12:00') && r[2].startsWith('1:00') && r[3].startsWith('1:15'), 'twilight lengths never show :60 ' + r);
    const o = await open('09_themoon/orangemoonandthemoonillusion/orange-moon.html'), a = await o.textContent('#iAirmass'); ok(/^3[78]\.\d×$/.test(a), `orange Moon on the horizon: air mass ${a}`);
    const k = await open('14_deepskyobjects/openclusters/open-cluster-age.html'); ok(await k.evaluate(() => /115/.test(document.getElementById('ageVal').textContent) && !!document.querySelector('.on,.active,.sel')), 'open clusters start on the Pleiades');
    const m = await open('14_deepskyobjects/milkyway/milky-way.html'); ok(await m.evaluate(() => /^הרבה כוכבים ← /.test(T_.he.whyMany) && /^מעט כוכבים ← /.test(T_.he.whyFew)), 'Milky Way: cause before result');
    const v = await open('09_themoon/motionofthemoonduringthemonth/moon-path-around-sun.html'); ok(await v.evaluate(() => ['vVe', 'vVm', 'vFwd', 'verdict'].every(i => getComputedStyle(document.getElementById(i)).direction === 'rtl') && getComputedStyle(document.getElementById('vRatio')).direction === 'ltr'), 'Moon path: units after the numbers in Hebrew');
    const i = await open('99_extramaterial/interplanetary-transfer.html?compact=1', 360, 640); ok(await i.evaluate(() => { const e = document.getElementById('statusLine'); return e.scrollWidth <= e.clientWidth; }), 'transfer orbits, phone: the whole status line shows');
  },
  async () => { for (const u of ['02_fromthesources/from-the-sources', '06_atmosphere/clouds/clouds', '06_atmosphere/qualityindicesforskyviewing/seeing-transparency', '06_atmosphere/rainbow/rainbow-geometry', '06_atmosphere/thebluesky/create_cyanometer']) {   // English mode: no Hebrew in the browser tab
    const p = await open(u + '.html'), he = await p.title(); await p.locator('button', { hasText: /English|^\s*EN\s*$/ }).first().click({ timeout: 4000 }); await p.waitForTimeout(200); const en = await p.title(); ok(/[א-ת]/.test(he) && en && !/[א-ת]/.test(en), `${u}: tab title in English (${en})`); await p.context().close(); } },
  /* ── accessibility (docs/ACCESSIBILITY.md) ── */
  async () => {                                         // every page: pictures, sliders, lists and icon buttons have names in both languages; one main area
    const all = execSync('git ls-files "*.html"', { cwd: path.join(path.dirname(fileURLToPath(import.meta.url)), '..') }).toString().trim().split('\n').filter(f => !/pages_index|image_point_recorder/.test(f) && fs.existsSync(path.join(root, f)));
    let i = 0; await Promise.all([1, 2, 3, 4].map(async () => { while (i < all.length) { const f = all[i++], p = await open(f + '?compact=0');
      const look = () => p.evaluate(() => { const H = /[\u05d0-\u05ea]/, en = document.documentElement.lang === 'en', r = [], T = i => (document.getElementById(i) || {}).textContent || '';
        const nm = e => (e.getAttribute('aria-labelledby') ? T(e.getAttribute('aria-labelledby')) : '') || e.getAttribute('aria-label') || [...(e.labels || [])].map(l => l.textContent).join(' ') || (e.tagName === 'BUTTON' ? e.textContent : '') || e.title || '';
        for (const e of document.querySelectorAll('canvas:not([aria-hidden]),input:not([type=hidden]),select,iframe,button')) { const n = nm(e).trim(); if (!/[\p{L}\d]/u.test(n) && !e.matches('.lthc-shell *') && e.offsetWidth) r.push((e.id || e.outerHTML.slice(0, 50)) + ' no name'); else if (e.tagName === 'CANVAS' && H.test(n) === en) r.push(e.id + ' name in the wrong language: ' + n); }
        for (const e of document.querySelectorAll('[onclick]:not(button,a,input,select,label,summary)')) if (e.tabIndex < 0) r.push('mouse only: ' + e.outerHTML.slice(0, 60));
        const m = [...document.querySelectorAll('main,[role=main]')].filter(e => e.offsetWidth).length; if (m !== 1) r.push(m + ' main areas'); return r; });
      const a = await look(), L = p.locator('button:visible', { hasText: /English|^\s*EN\s*$/ }).first(); let c = []; if (await L.count()) { await L.click({ timeout: 4000 }).catch(() => c.push('no language button')); await p.waitForTimeout(250); c.push(...await look()); }
      ok(!a.length && !c.length && !p.errs.length, `${f}: names ${JSON.stringify([a.slice(0, 3), c.slice(0, 3), p.errs.slice(0, 2)])}`); await p.context().close(); } })); },
  async () => {                                         // pictures that follow the mouse also follow the arrow keys
    const K = async (u, id, key, f, m) => { const p = await open(u + '?compact=0'); const a = await p.evaluate(f); await p.focus('#' + id); await p.keyboard.press(key); await p.waitForTimeout(120); const b = await p.evaluate(f); ok(a !== b && !p.errs.length, `${m}: ${a} → ${b} ${p.errs}`); await p.context().close(); };
    await Promise.all([K('04_abitofgeometry/hand-measure.html', 'sky', 'ArrowRight', 'hand.x', 'hand moves'), K('09_themoon/changingappearance/moon-phases.html', 'orbCanvas', 'ArrowUp', 'playing', 'Moon taken over by the keyboard'),
      K('09_themoon/changingappearance/daily-phase-change.html', 'cvTrio', '2', 'trioPick', 'half-Moon question'), K('09_themoon/changingappearance/daily-phase-change.html', 'cvFull', '1', 'fullPick', 'full-Moon question'),
      K('11_solarsystem/planetarymotion/kepler-laws.html', 'firstCanvas', 'ArrowRight', 'E1', 'planet moves'), K('13_stars/starcolorsandstartrails/star-colors-trails.html', 'hrC', 'ArrowRight', 'hr.selected&&hr.selected.x', 'star chosen')]);
    await Promise.all([K('11_solarsystem/planets/mars-earth-distance.html', 'timelineCanvas', 'ArrowRight', 'OPPOSITIONS.findIndex(o=>o.minJD>simJD+1)', 'next opposition'), K('12_farbeyondthesun/beyond-the-sun.html', 'journeyCanvas', 'ArrowRight', 's1', 'light moves'), K('11_solarsystem/venusandmercury/planet-transits.html', 'cvMiss', 'ArrowRight', 'Math.round(dJ2000/300)', 'next conjunction')]); },
  async () => {                                         // sliders say words, buttons say whether they are on, the keyboard keeps its place
    const p = await open('10_thesun/thesunspathduringtheyear/sun-in-constellations.html'); await p.focus('#dateSlider'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(60); const v = await p.getAttribute('#dateSlider', 'aria-valuetext'); ok(/\d+ ב/.test(v), `date slider says a date: ${v}`);
    const q = await open('10_thesun/twilight/twilight.html'), B = q.locator('button[aria-pressed]'); const n = await q.locator('[aria-pressed=true]').count(); await q.locator('button', { hasText: 'לונדון' }).first().focus(); await q.keyboard.press('Enter'); await q.waitForTimeout(150);
    ok(await B.count() > 5 && n === 2 && await q.locator('button', { hasText: 'לונדון' }).first().getAttribute('aria-pressed') === 'true' && await q.evaluate(() => /לונדון/.test(document.activeElement.textContent)), 'twilight: chosen place is announced and keeps the focus');
    const c = await open('06_atmosphere/clouds/clouds.html?compact=0'); await c.locator('#chipRow [role=button]').nth(2).focus(); await c.keyboard.press('Enter'); await c.waitForTimeout(150);
    ok(await c.evaluate(() => { const a = document.activeElement; return a.matches('#chipRow [role=button][aria-pressed=true]') && [...a.parentNode.querySelectorAll('[role=button]')].indexOf(a) === 2; }), 'clouds: a cloud chosen by keyboard, focus stays');
    const f = await open('09_themoon/firstandlastvisibility/first-last-crescent.html'); ok(await f.getAttribute('#mFirst', 'aria-pressed') === 'true', 'crescent: its own button state is left alone');
    const s = await open('10_thesun/tides/tides.html?compact=1', 390, 780); await s.locator('.lthc-shell [aria-expanded]').first().click(); await s.waitForTimeout(150); const o = await s.evaluate(() => !!document.activeElement.closest('[role=dialog]')); await s.keyboard.press('Escape'); await s.waitForTimeout(100);
    ok(o && await s.evaluate(() => !document.querySelector('.lthc-open') && document.activeElement.hasAttribute('aria-expanded')), 'phone sheet: focus goes in, Escape closes it and gives the focus back'); },
  async () => {                                         // every picture with a description says it in the page's language, and starts still for people who asked for less motion
    const all = execSync('git ls-files "*.html"', { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(f => /data-a-desc-he|data-a-still|LTHPause\(/.test(fs.readFileSync(path.join(root, f), 'utf8')));
    ok(all.reduce((s, f) => s + (fs.readFileSync(path.join(root, f), 'utf8').match(/data-a-desc-he="[^"]+" data-a-desc-en="[^"]+"/g) || []).length, 0) >= 100, 'at least 100 pictures have a description in both languages');
    let i = 0; await Promise.all([1, 2, 3].map(async () => { while (i < all.length) { const f = all[i++], c = await browser.newContext({ viewport: { width: 1100, height: 2600 }, reducedMotion: 'reduce' }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(pathToFileURL(path.join(root, f)).href + '?compact=0', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2200);
      const shot = () => p.evaluate(() => [...document.querySelectorAll('canvas')].map(c => { if (!c.offsetWidth || !c.width) return 0; let d; try { d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; } catch { return 0; } const o = []; for (let i = 0; i < d.length; i += 4) o.push(d[i] + d[i + 1] + d[i + 2]); return o; }).map((a, k) => { const was = (window._s || [])[k]; (window._n = window._n || [])[k] = a; return was && a && was.length === a.length ? a.reduce((n, v, j) => n + (Math.abs(v - was[j]) > 60), 0) : 0; }));
      await shot(); await p.evaluate(() => { window._s = window._n; window._n = []; }); await p.waitForTimeout(500); const moved = Math.max(0, ...await shot());
      const d = await p.evaluate(() => [...document.querySelectorAll('canvas[data-a-desc-he]')].filter(c => { const t = (document.getElementById((c.getAttribute('aria-describedby') || '').split(' ')[0]) || {}).textContent || ''; return !t.startsWith(c.getAttribute('data-a-desc-' + document.documentElement.lang)); }).map(c => c.id));
      ok(moved < 12 && !d.length && !errs.length, `${f}: still with less motion (${moved} pixels changed), descriptions ${d} ${errs.slice(0, 2)}`); await c.close(); } })); },
  async () => {                                         // movement with no play button: the small button stops it and starts it again
    const P = [['05_abitofoptics/polarization.html', 'waveCanvas'], ['05_abitofoptics/sky-optics.html', 'diffrCanvas'], ['06_atmosphere/clouds/clouds.html', 'jetCv'], ['06_atmosphere/qualityindicesforskyviewing/seeing-transparency.html', 'cvWhy'], ['07_thecelestialsphere/guidelinesandtipsforskyviewing/night-vision.html', 'curveCanvas'],
      ['08_fromtheloweratmospheretothemoon/meteors/meteor-brightness.html', 'sky'], ['08_fromtheloweratmospheretothemoon/meteors/sporadic.html', 'sporadicCanvas'], ['08_fromtheloweratmospheretothemoon/satelliteviewing/satellite-viewing.html', 'cvTypes'], ['13_stars/starcolorsandstartrails/star-colors-trails.html', 'msC']];
    let i = 0; await Promise.all([1, 2, 3].map(async () => { while (i < P.length) { const [u, id] = P[i++], p = await open(u + '?compact=0', 1100, 900), b = p.locator(`#${id} + .a-pause`); await b.scrollIntoViewIfNeeded();
      const px = () => p.evaluate(id => document.getElementById(id).toDataURL(), id), moves = async () => { const a = await px(); for (let k = 0; k < 8; k++) { await p.waitForTimeout(200); if (await px() !== a) return true; } return false; };
      const on = await moves(), n1 = await b.getAttribute('aria-label'); await b.click(); await p.waitForTimeout(200); const off = !await moves(), n2 = await b.getAttribute('aria-label'); await b.click(); const again = await moves();
      ok(on && off && again && /עצירת/.test(n1) && /הפעלת/.test(n2) && !p.errs.length, `${u} ${id}: pause button ${[on, off, again, n1, n2, p.errs]}`); await p.context().close(); } })); },
  async () => {                                         // live descriptions follow the picture, in both languages
    const L = async (u, set, id, he, en) => { const p = await open(u + '?compact=0'); await p.evaluate(set); await p.waitForTimeout(700); const a = await p.textContent('#a-d-' + id); await p.evaluate(() => document.querySelector('#langBtn,.en-btn').click()); await p.waitForTimeout(700); const b = await p.textContent('#a-d-' + id);
      ok(he.test(a) && en.test(b) && !/[א-ת]/.test(b) && !p.errs.length, `${u}: live text "${a.slice(-120)}" / "${b.slice(-120)}" ${p.errs}`); await p.context().close(); };
    await Promise.all([L('09_themoon/changingappearance/moon-phases.html', 'playing=false;theta=Math.PI/2', 'orbCanvas', /רבע ראשון.*50% מואר.*בערב/, /First Quarter.*50% lit.*evening/),
      L('10_thesun/seasons/seasons-simulation.html', 'currentDayOfYear=355;currentLatitude=-33;updateSimulation()', 'observerCanvas', /33° דרום.*מדרום למזרח.*80°/, /33° south.*south of east.*80°/),
      L('11_solarsystem/retrogrademotion/retrograde-motion.html', 'playing=false;rebuildTo(1.07)', 'skyCanvas', /תנועה אחורית.*מערבה.*0\.5 יחידות/, /retrograde.*west.*0\.5 astronomical/),
      L('11_solarsystem/venusandmercury/venus-mercury-phases.html', 'paused=true;simTime=9860', 'phaseCanvas', /נוגה: .*47% מואר, 46°.*נראית לפנות בוקר/, /Venus: .*47% lit, 46°.*before sunrise/),
      L('07_thecelestialsphere/motionofthecelestialsphere/sky-rotation.html', 'paused=true;setLat(-32);simHours=12', 'skyCanvas', /32° דרום.*הצלב הדרומי/, /32° south.*Crux/)]); },
  async () => {                                         // two observers on sliders; types of eclipse and answers not marked by colour alone; the picture games say so
    const p = await open('11_solarsystem/venusandmercury/planet-transits.html?compact=0'); await p.focus('#latBSl'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(80); const a = await p.evaluate(() => [latB, byId('latBVal').textContent, byId('latBSl').getAttribute('aria-valuetext')]); await p.click('#poleBtn'); const b = await p.evaluate(() => [byId('latASl').value, byId('latBSl').value].join());
    ok(Math.abs(a[0]) <= 18 && a[0] !== -17.5 && /דרום/.test(a[1]) && a[1] === a[2] && b === '65,0', `transits: observer sliders ${JSON.stringify([a, b])}`);
    for (const [u, n] of [['saros_solar', 4], ['saros_lunar', 3]]) { const q = await open(`10_thesun/eclipses/saros/${u}.html`); const s = await q.evaluate(() => [...document.querySelectorAll('#legend svg')].map(x => x.innerHTML)); ok(new Set(s).size === n && await q.evaluate(() => new Set(Object.values(SHAPE)).size) === n, `${u}: a shape for each type`); }
    const r = await open('07_thecelestialsphere/motionofthecelestialsphere/sky-rotation.html'); ok(await r.evaluate(() => new Set([...document.querySelectorAll('#skyLegend line')].map(x => x.getAttribute('stroke-dasharray'))).size) === 3, 'sky rotation: three line styles');
    const g = await open('07_thecelestialsphere/greek_letters_games.html'); const m = await g.evaluate(async () => { switchGame('quiz'); const B = [...document.querySelectorAll('#q-options .option-btn')]; B[0].click(); const t = e => getComputedStyle(e, '::after').content; return B.map(t).filter(x => /[✓✗]/.test(x)).join(); }); ok(/✓/.test(m), `Greek quiz: marks ${m}`);
    for (const u of ['07_thecelestialsphere/constellations/constellationsquiz/index.html', '09_themoon/surfacefeatures/moon_features_game.html']) { const q = await open(u); const t = await q.evaluate(() => { const e = document.querySelector('.a-note'); return [e.textContent, e.offsetWidth, new URL(e.querySelector('a').href).pathname]; }); ok(/קורא מסך/.test(t[0]) && t[1] <= 1 && fs.existsSync(decodeURIComponent(t[2])), `${u}: note for screen readers ${t}`); } },
];
jobs.splice(0, jobs.length, ...jobs.filter((_, k) => k % part[1] === part[0] - 1));
let at = 0;                                              // ten at a time: all at once starves the slower pages
await Promise.all(Array.from({ length: 10 }, async () => { while (at < jobs.length) await jobs[at++]().catch(e => ok(false, e.message.split('\n')[0])); }));
console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`);
await within(browser.close(), 1500); process.exit(bad ? 1 : 0);
