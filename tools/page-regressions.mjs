#!/usr/bin/env node
/* Faults found in the outside review of December 2026, kept from coming back.
   Usage:  node tools/page-regressions.mjs [root folder]
   Needs playwright-core (set PW_CORE to its directory if it is not found) and /usr/bin/google-chrome. */
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), npx = path.join(os.homedir(), '.npm/_npx');
let chromium;
for (const c of [process.env.PW_CORE, 'playwright-core', ...(fs.existsSync(npx) ? fs.readdirSync(npx).map(d => path.join(npx, d, 'node_modules/playwright-core')) : [])].filter(Boolean)) { try { ({ chromium } = require(c)); break; } catch { /* next */ } }
if (!chromium) { console.error('playwright-core not found — set PW_CORE'); process.exit(2); }
const root = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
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
];
await Promise.all(jobs.map(j => j().catch(e => ok(false, e.message.split('\n')[0]))));
console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`);
await within(browser.close(), 1500); process.exit(bad ? 1 : 0);
