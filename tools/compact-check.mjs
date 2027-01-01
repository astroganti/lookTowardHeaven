#!/usr/bin/env node
/* Compact-mode check harness — Look Toward Heaven
   Usage:  node tools/compact-check.mjs [--shots <dir>] [page.html ...]
   With no pages given, checks every tracked page that carries data-c="stage".
   Needs playwright-core (set PW_CORE to its directory if it is not found) and
   /usr/bin/google-chrome. Exits non-zero when any check fails. */
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const require = createRequire(import.meta.url);
const cands = [process.env.PW_CORE, 'playwright-core',
  ...fs.existsSync(path.join(os.homedir(), '.npm/_npx'))
    ? fs.readdirSync(path.join(os.homedir(), '.npm/_npx')).map(d => path.join(os.homedir(), '.npm/_npx', d, 'node_modules/playwright-core')) : []
].filter(Boolean);
let chromium;
for (const c of cands) { try { ({ chromium } = require(c)); break; } catch { /* next */ } }
if (!chromium) { console.error('playwright-core not found — set PW_CORE'); process.exit(2); }

const ROOT = execSync('git rev-parse --show-toplevel').toString().trim();
const args = process.argv.slice(2);
let shots = null;
const si = args.indexOf('--shots');
if (si >= 0) { shots = path.resolve(args[si + 1]); args.splice(si, 2); fs.mkdirSync(shots, { recursive: true }); }
const pages = args.length ? args.map(a => path.relative(ROOT, path.resolve(a)))
  : execSync('git grep -l \'data-c="stage"\' -- "*.html"', { cwd: ROOT }).toString().trim().split('\n').filter(Boolean);

const VIEWPORTS = [[360, 640], [360, 780], [390, 750], [780, 360], [780, 300]];   // last two: phone sideways, fullscreen / with browser bars
const MIN_CANVAS = 150;      // px — a stage canvas smaller than this is not usable
const MIN_TOUCH = 40;        // px — dock control height

/* runs in the page: state of the compact screen as currently shown */
function probe([minCanvas, minTouch]) {
  const out = [], W = innerWidth, H = innerHeight, de = document.documentElement;
  const vis = e => e.offsetParent !== null;
  if (!de.classList.contains('compact')) return ['compact mode did not activate'];
  if (de.scrollHeight > H + 1 || document.body.scrollHeight > H + 1) out.push(`document scrolls (${de.scrollHeight} > ${H})`);
  if (de.scrollWidth > W + 1) out.push(`horizontal overflow (${de.scrollWidth} > ${W})`);
  const shell = document.querySelector('.lthc-shell');
  const inView = (r) => r.left >= -1 && r.top >= -1 && r.right <= W + 1 && r.bottom <= H + 1;
  // a deliberately scrollable strip (overflow-x:auto) may hold items that are off-screen
  // (a Leaflet map clips its own tile and overlay panes the same way)
  const inScroller = e => { for (let p = e.parentElement; p && p !== shell; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || p.classList.contains('leaflet-container')) return true; } return false; };
  for (const e of shell.querySelectorAll('*')) {
    if (!vis(e) || inScroller(e)) continue;
    const r = e.getBoundingClientRect();
    if (r.width && r.height && !inView(r))
      out.push(`outside viewport: <${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''}> ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  for (const box of shell.querySelectorAll('.lthc-stage, .lthc-dock, .lthc-readout, .lthc-bar, .lthc-tabs')) {
    if (vis(box) && getComputedStyle(box).overflowX !== 'auto' && (box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1))
      out.push(`clipped content in .${box.className.split(' ')[0]} (${box.scrollWidth}x${box.scrollHeight} in ${box.clientWidth}x${box.clientHeight})`);
  }
  const sideCol = shell.querySelector('.lthc-side');
  // sideways the side column may scroll a little when the browser bars are showing (short
  // viewport); in fullscreen (the ⛶ button, ≥ 340px tall) everything has to fit
  if (getComputedStyle(sideCol).display !== 'contents' && H >= 340 && sideCol.scrollHeight > sideCol.clientHeight + 1)
    out.push(`side column scrolls (${sideCol.scrollHeight} in ${sideCol.clientHeight})`);
  const cvs = [...shell.querySelectorAll('.lthc-stage canvas')].filter(vis);
  // a stage may instead show a map (Leaflet) or a block marked data-c-panel (a scrolling table)
  const panels = [...shell.querySelectorAll('.lthc-stage .leaflet-container, .lthc-stage [data-c-panel]')].filter(vis);
  for (const pn of panels) { const r = pn.getBoundingClientRect(); if (r.width < minCanvas || r.height < minCanvas * 0.6) out.push(`stage panel too small: ${Math.round(r.width)}x${Math.round(r.height)}`); }
  if (!cvs.length && !panels.length) out.push('no visible canvas on the stage');
  for (const c of cvs) {
    const r = c.getBoundingClientRect();
    // a canvas marked data-c-small is one of a row of small gauges (saros dials): 90px is enough
    const min = c.hasAttribute('data-c-small') ? 90 : minCanvas;
    if (r.width < min || r.height < min * 0.6) out.push(`canvas #${c.id} too small: ${Math.round(r.width)}x${Math.round(r.height)}`);
    // content box (no border): a 1px border skews a 3:1 strip's outer aspect by ~1.5%
    const shown = c.clientWidth / c.clientHeight, bmp = c.width / c.height;
    if (Math.abs(bmp / shown - 1) > 0.025) out.push(`canvas #${c.id} distorted (bitmap ${c.width}x${c.height}, shown ${Math.round(r.width)}x${Math.round(r.height)})`);
  }
  for (const b of shell.querySelectorAll('.lthc-dock button, .lthc-dock select, .lthc-tabs button, .lthc-bar button')) {
    if (!vis(b)) continue;
    const r = b.getBoundingClientRect();
    if (r.height < minTouch) out.push(`touch target too short: ${b.id || b.textContent.trim().slice(0, 12)} ${Math.round(r.height)}px`);
  }
  const stage = shell.querySelector('.lthc-stage').getBoundingClientRect();
  out.info = `stage ${Math.round(stage.height)}px (${Math.round(100 * stage.height / H)}%), canvases ${cvs.map(c => { const r = c.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }).join(' ')}`;
  return { problems: out, info: out.info };
}

/* geometry signature of the FULL layout — must be identical to main */
function signature() {
  const rows = [document.documentElement.scrollHeight];
  for (const e of document.querySelectorAll('canvas, button:not(.lthc-fab, .a-pause), input, select, h1, h2, table, details')) {
    if (!e.getClientRects().length) continue;   // not rendered (display:none) — e.g. a compact-only title
    const r = e.getBoundingClientRect();
    rows.push([e.tagName, e.id, Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height)].join(':'));
  }
  return rows.join('|');
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let failed = 0;
const BASE_REF = process.env.BASE_REF || 'main';   // e.g. BASE_REF=HEAD: compare with the last commit instead
const mainDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lth-main-'));
let haveMain = true;
try { execSync(`git archive ${BASE_REF} | tar -x -C "${mainDir}"`, { cwd: ROOT, stdio: 'pipe' }); } catch { haveMain = false; }

for (const pg of pages) {
  const problems = [], infos = [];
  const url = 'file://' + path.join(ROOT, pg);
  for (const [w, h] of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(url + '?compact=1', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    // a game page whose start screen covers everything names the clicks that start a game
    // (<body data-c-start="#modeA, #levelB">); the checks then run on the game screen
    const start = await page.evaluate(() => document.body.getAttribute('data-c-start'));
    if (start) { for (const sel of start.split(',')) { await page.click(sel.trim()); await page.waitForTimeout(300); } await page.waitForTimeout(1200); }
    const tag = `${w}x${h}`;
    const note = (where, r) => { if (Array.isArray(r)) r = { problems: r, info: '' }; r.problems.forEach(p => problems.push(`[${tag}${where}] ${p}`)); infos.push(`[${tag}${where}] ${r.info}`); };
    const shot = async (name) => { if (shots) await page.screenshot({ path: path.join(shots, `${path.basename(pg, '.html')}-${tag}${name}.png`) }); };
    if (!await page.$('html.compact')) { problems.push(`[${w}x${h}] compact mode did not activate (page not tagged?)`); await ctx.close(); continue; }
    const tabs = await page.$$('.lthc-tabs:not([hidden]) .lthc-tab');
    const eachState = async (suffix) => {
      if (!tabs.length) { note(suffix, await page.evaluate(probe, [MIN_CANVAS, MIN_TOUCH])); await shot(suffix); return; }
      for (let i = 0; i < tabs.length; i++) {
        await tabs[i].click(); await page.waitForTimeout(350);
        note(`${suffix} tab${i + 1}`, await page.evaluate(probe, [MIN_CANVAS, MIN_TOUCH])); await shot(`${suffix}-tab${i + 1}`);
      }
      await tabs[0].click(); await page.waitForTimeout(200);
    };
    await eachState('');
    // sheets
    const [infoBtn, moreBtn] = await page.$$('.lthc-bar .lthc-ib:not(.lthc-wide)');
    await infoBtn.click(); await page.waitForTimeout(250);
    if (!await page.$('.lthc-info.lthc-open')) problems.push(`[${tag}] ℹ️ sheet did not open`);
    const zero = await page.evaluate(() => [...document.querySelectorAll('.lthc-info canvas')].filter(c => c.offsetParent !== null && c.getBoundingClientRect().width < 2).map(c => c.id));
    if (zero.length) problems.push(`[${tag}] zero-width canvas in ℹ️ sheet: ${zero}`);
    const ovf = await page.evaluate(() => { const s = document.querySelector('.lthc-info'); return s.scrollWidth > s.clientWidth + 1 ? `${s.scrollWidth} > ${s.clientWidth}` : ''; });
    if (ovf) problems.push(`[${tag}] ℹ️ sheet overflows horizontally (${ovf})`);
    await shot('-info');
    await page.click('.lthc-info .lthc-sheet-head .lthc-ib'); await page.waitForTimeout(150);
    await moreBtn.click(); await page.waitForTimeout(250);
    if (!await page.$('.lthc-more.lthc-open')) problems.push(`[${tag}] ⋯ sheet did not open`);
    await shot('-more');
    // language + theme from inside the ⋯ sheet
    const before = await page.evaluate(() => [document.documentElement.lang, document.body.className + '|' + document.documentElement.className.replace(/\bcompact\b/, '')]);   // theme class on <body> or <html>
    // every page button in the ⋯ footer (ids vary: langBtn/themeBtn/modeBtn/darkBtn, or class-only)
    for (const b of await page.$$('.lthc-sys > :not(.lthc-full)')) { await b.click(); await page.waitForTimeout(250); }
    const after = await page.evaluate(() => [document.documentElement.lang, document.body.className + '|' + document.documentElement.className.replace(/\bcompact\b/, '')]);   // theme class on <body> or <html>
    if (before[0] === after[0]) problems.push(`[${tag}] language did not switch`);
    if (before[1] === after[1]) problems.push(`[${tag}] theme did not switch`);
    await page.click('.lthc-more .lthc-sheet-head .lthc-ib'); await page.waitForTimeout(350);
    await eachState('-en-light');
    errs.forEach(e => problems.push(`[${tag}] console: ${e}`));
    await ctx.close();
  }
  // default (no ?compact, nothing stored): compact on a phone, full layout on a desktop
  for (const [w, want] of [[360, true], [1280, false]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 780 } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    if (!!(await page.$('html.compact')) !== want) problems.push(`[default ${w}px] compact is ${want ? 'off' : 'on'}, expected ${want ? 'on' : 'off'}`);
    await ctx.close();
  }
  // full layout must match main
  if (haveMain && fs.existsSync(path.join(mainDir, pg))) {
    for (const w of [360, 1280]) {
      const sig = [];
      for (const base of [ROOT, mainDir]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: w < 500 ? 3 : 1, isMobile: w < 500 });
        const page = await ctx.newPage();
        await page.goto('file://' + path.join(base, pg) + '?compact=0', { waitUntil: 'load' });
        // entrance animations (translate/scale) would make the comparison depend on timing
        await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
        await page.waitForTimeout(400);
        sig.push(await page.evaluate(signature));
        await ctx.close();
      }
      if (sig[0] !== sig[1]) problems.push(`[full ${w}px] layout differs from main`);
    }
  }
  console.log(`${problems.length ? '✗' : '✓'} ${pg}`);
  infos.forEach(i => console.log('    ' + i));
  problems.forEach(p => console.log('  ✗ ' + p));
  if (problems.length) failed++;
}
await browser.close();
fs.rmSync(mainDir, { recursive: true, force: true });
console.log(`\n${pages.length - failed}/${pages.length} pages pass`);
process.exit(failed ? 1 : 0);
