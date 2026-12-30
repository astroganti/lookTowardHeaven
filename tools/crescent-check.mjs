#!/usr/bin/env node
/* Checks for 09_themoon/firstandlastvisibility/crescent-calc.js — Look Toward Heaven
   Usage:  node tools/crescent-check.mjs [--stats]
   Known answers: the Israeli New Moon Society's guides for 5775-5787 (Roy Hoffman, Jerusalem),
   the Rambam's worked example (Kiddush HaChodesh 17:13-22) and Intl's Hebrew calendar.
   Exits non-zero when any check fails. --stats also counts marginal months (slow). */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const C = createRequire(import.meta.url)(path.join(here, '../09_themoon/firstandlastvisibility/crescent-calc.js'));
const JER = { lat: 31.778, lon: 35.235 };

let bad = 0, n = 0;
const ok = (cond, msg) => { n++; if (!cond) { bad++; console.log('FAIL ' + msg); } };
const near = (a, b, tol, msg) => ok(Math.abs(a - b) <= tol, `${msg}: got ${(+a).toFixed(3)}, expected ${b} ±${tol}`);
const dm = s => { const [d, m] = s.split(':').map(Number); return d + m / 60; };

/* date · KR · OR · illumination topocentric · DALT · width″ · Ease (guide, page 9) */
const GUIDE = `
2026-09-12 8:34 19:07 2.64 7:18 50 0.3
2026-09-13 16:13 31:15 7.10 13:27 133 1.6
2026-10-12 11:15 23:23 3.95 9:13 73 0.7
2026-10-13 20:49 34:48 8.73 16:35 160 2.2
2026-11-10 6:59 15:01 1.55 5:32 28 -0.2
2026-11-11 18:31 26:06 5.13 14:06 93 1.5
2026-12-10 14:51 17:14 2.42 10:59 44 0.7
2026-12-11 28:53 28:02 6.69 21:30 121 2.6
2027-01-08 7:45 8:25 0.52 5:54 9 -0.4
2027-01-09 21:58 19:15 2.86 16:46 52 1.5
2027-02-07 12:21 10:54 0.72 9:56 13 0.2
2027-02-08 26:15 22:06 3.30 21:22 62 2.2
2027-03-09 17:18 14:51 1.49 14:22 29 1.0
2027-04-07 10:10 8:31 0.52 8:17 10 -0.1
2027-04-08 26:20 21:09 3.09 21:00 61 2.2
2027-05-07 21:36 16:24 1.79 16:11 37 1.3
2027-06-04 12:52 9:54 0.80 9:25 17 0.2 old
2027-06-05 15:49 12:17 1.08 11:24 23 0.5
2027-06-06 30:29 26:11 5.63 21:51 118 2.7
2027-07-04 8:36 8:17 0.47 6:23 10 -0.4
2027-07-05 20:25 22:26 3.84 15:11 80 1.5
2027-08-03 11:22 18:09 2.21 9:06 45 0.5
2027-08-04 20:06 32:05 7.13 16:00 145 2.0
2027-09-01 4:30 13:08 1.23 3:58 24 -0.4
2027-09-02 12:58 26:48 5.19 10:48 103 1.1
2027-10-01 8:12 20:32 3.12 6:55 61 0.3
2027-10-02 18:03 33:22 8.05 14:39 155 1.9`.trim().split('\n').map(l => l.split(' '));

const jdn = s => { const [y, m, d] = s.split('-').map(Number); return C.jdnFromCivil(y, m, d); };
const band = e => e < -0.7 ? 'none' : e < 0 ? 'optical' : e < 0.5 ? 'marginal' : e < 1 ? 'likely' : 'visible';

console.log('— guide 5787, Jerusalem —');
for (const [date, kr, or, ill, dalt, w, ease, old] of GUIDE) {
  const r = C.evaluate(jdn(date), JER, !!old), e = +ease;
  near(r.kr, dm(kr), 0.15, `${date} arc of vision (lag ÷ 4)`);
  near(r.or, dm(or), 0.05, `${date} first longitude`);
  near(r.illumTopo, +ill, 1.1, `${date} illumination %`);        // the guide's column runs up to 1 point off the real elongation; see ASTROPY
  near(r.dalt, dm(dalt), 0.2, `${date} altitude difference`);
  near(r.ease, e, e < 1.1 ? 0.1 : 0.2, `${date} Ease`);
  const mine = r.society, theirs = band(e);
  if (mine !== theirs) {
    const edge = [-0.7, 0, 0.5, 1].some(b => Math.abs(e - b) < 0.051);
    if (edge) console.log(`  edge: ${date} guide ${ease} (${theirs}), here ${r.ease.toFixed(2)} (${mine})`);
    ok(edge, `${date} band: guide ${theirs}, here ${mine}`);
  }
}

console.log('— guides 5775–5786 —');
const worst = {};
for (const line of fs.readFileSync(path.join(here, 'crescent-guides.txt'), 'utf8').split('\n')) {
  if (!line || line[0] === '#') continue;
  const [y, date, kr, or, dalt, w, ease, old] = line.split(' '), e = +ease;
  const at = y === '5786' ? { lat: 31.80, lon: 27.08 } : JER;      // the 5786 table fits this point, not Jerusalem (its shared dates differ from 5785 and 5787)
  const r = C.evaluate(jdn(date), at, !!old), name = `${y} ${date}`;
  const season = y >= '5779' && y <= '5783';                       // these guides: set times up to 1.7 min off, by season
  near(r.kr, +kr, season ? 0.45 : 0.05, `${name} arc of vision`);
  near(r.or, +or, 0.03, `${name} first longitude`);
  near(r.dalt, +dalt, season ? 0.4 : 0.25, `${name} altitude difference`);
  if (y <= '5778') continue;                                      // older, larger Ease scale
  near(r.ease, e, Math.abs(e) <= 1 ? 0.12 : 0.2, `${name} Ease`);
  const q = worst[y] = worst[y] || { hard: 0, all: 0 }, err = Math.abs(r.ease - e);
  q.all = Math.max(q.all, err); if (Math.abs(e) <= 1) q.hard = Math.max(q.hard, err);
  if (r.society !== band(e)) {
    const edge = [-0.7, 0, 0.5, 1].some(b => Math.abs(e - b) < 0.051);
    if (edge) console.log(`  edge: ${name} guide ${ease} (${band(e)}), here ${r.ease.toFixed(2)} (${r.society})`);
    ok(edge, `${name} band: guide ${ease} ${band(e)}, here ${r.ease.toFixed(2)} ${r.society}`);
  }
}
for (const y in worst) console.log(`  ${y}: largest Ease error ${worst[y].all.toFixed(2)}, hard evenings ${worst[y].hard.toFixed(2)}`);

console.log('— illumination against astropy —');
for (const [date, geo, topo] of [['2026-10-12', 4.22, 4.11], ['2026-11-10', 1.85, 1.78], ['2026-12-11', 5.87, 5.64]]) {   // ASTROPY 6.1.7, at geometric sunset
  const r = C.evaluate(jdn(date), JER);
  near(r.illumGeo, geo, 0.02, `${date} geocentric illumination`); near(r.illumTopo, topo, 0.02, `${date} topocentric illumination`);
}

console.log('— clock times in the guide (Israel) —');
for (const [date, sunset] of [['2026-09-12', '18:49'], ['2026-10-12', '18:11'], ['2026-11-10', '16:43'], ['2026-12-10', '16:36'],
  ['2027-01-08', '16:52'], ['2027-02-07', '17:20'], ['2027-04-07', '19:02'], ['2027-06-05', '19:42'], ['2027-08-03', '19:34'], ['2027-10-01', '18:25']]) {
  const r = C.evaluate(jdn(date), JER), t = C.clock(r.sunJD, 'Asia/Jerusalem', JER.lon);
  near(t.h * 60 + t.min, dm(sunset) * 60, 2, `${date} sunset (minutes)`);
}

console.log('— Rambam, chapter 17 —');
{ // 17:13-14, 22: Sun 7°09′ Taurus, Moon 18°36′ Taurus, latitude 3°53′ south → arc 11°11′, "certainly seen"
  const r = C.rambam17(30 + 7 + 9 / 60, 30 + 18 + 36 / 60, -(3 + 53 / 60));
  near(r.or, 11.45, 0.001, 'example: first longitude');
  near(r.or2, 10.45, 0.001, 'example: second longitude');
  near(r.or3, 11 + 28 / 60, 0.02, 'example: third longitude');
  near(r.or4, 13 + 46 / 60, 0.02, 'example: fourth longitude');
  near(r.arc, 11 + 11 / 60, 0.02, 'example: arc of vision');
  ok(r.seen === true, 'example: certainly seen');
}
{ // limits: [first longitude, arc, Capricorn–Gemini half?, seen]
  const L = C.rambamLimits;
  for (const [or, arc, cap, seen] of [
    [9, 20, true, false], [9.01, 14.01, true, true], [15, 9, true, false], [15.01, 5, true, true],
    [10, 20, false, false], [24, 9, false, false], [24.01, 5, false, true], [20, 9, false, false], [20, 14.01, false, true],
    [13, 9.01, true, true], [12.99, 10, true, false], [12, 10.01, true, true], [11.99, 11, true, false],
    [11, 11.01, true, true], [10.99, 12, true, false], [10, 12.01, true, true], [9.99, 13, true, false],
    [9.01, 13.01, true, true], [9.01, 14, true, true], [13, 9 + 5 / 60, true, true]])   // last row: 18:4
    ok(L(or, arc, cap) === seen, `limits: first longitude ${or}, arc ${arc}, ${cap ? 'Capricorn–Gemini' : 'Cancer–Sagittarius'} → ${seen}`);
}
ok(C.evaluate(jdn('2026-11-10'), JER).short.seen === false && C.evaluate(jdn('2026-11-10'), JER).full.seen === true, '10 Nov 2026: short form no, chapter 17 yes');

console.log('— calendars —');
{
  /* The 14 legal year types (weekday of 1 Tishri, 0 = Monday, and length). ICU, hence Intl, makes six leap years between
     1582 and 3000 (5461, 5559, 5806 …) 385 days long from a Tuesday, which is not one of them — those years are left out. */
  const LEGAL = new Set(['0-353', '0-355', '1-354', '3-354', '3-355', '5-353', '5-355', '0-383', '0-385', '1-384', '3-383', '3-385', '5-383', '5-385']);
  let illegal = 0; for (let y = 2700; y < 6800; y++) { const a = C.hebNewYear(y); if (!LEGAL.has(a % 7 + '-' + (C.hebNewYear(y + 1) - a))) illegal++; }
  ok(illegal === 0, `${illegal} Hebrew years of an illegal type`);
  const f = new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
  const EN = ['Tishri', 'Heshvan', 'Kislev', 'Tevet', 'Shevat', 'Adar I', 'Adar', 'Nisan', 'Iyar', 'Sivan', 'Tamuz', 'Av', 'Elul'];
  const intl = j => Object.fromEntries(f.formatToParts(new Date((j - 2440588) * 864e5)).map(x => [x.type, x.value]));
  const icuWrong = y => +intl(C.hebNewYear(y)).day !== 1 || +intl(C.hebNewYear(y + 1)).day !== 1;
  let miss = 0, skipped = new Set();
  for (let j = 2299161; j < 2817000; j += 97) {           // 1582 … 3000
    const p = intl(j), h = C.hebrewFromJdn(j);
    if (C.jdnFromHebrew(h.y, h.m, h.d) !== j) miss++;
    if (icuWrong(h.y)) { skipped.add(h.y); continue; }
    if (+p.year !== h.y || +p.day !== h.d || EN[h.m - 1] !== p.month.replace('Adar II', 'Adar')) { if (!miss++) console.log('  first mismatch', j, p, h); }
  }
  ok(miss === 0, `Hebrew calendar vs Intl: ${miss} mismatches`);
  ok(skipped.size <= 12, `years skipped for the ICU error: ${[...skipped]}`);
  const he = s => C.hebrewText(jdn(s));
  ok(he('2026-09-12') === "א' בתשרי ה'תשפ\"ז", 'guide date 12.9.2026: ' + he('2026-09-12'));
  ok(he('2027-01-08') === "כ\"ט בטבת ה'תשפ\"ז", 'guide date 8.1.2027: ' + he('2027-01-08'));
  ok(he('2027-02-08') === "א' באדר א' ה'תשפ\"ז", 'guide date 8.2.2027: ' + he('2027-02-08'));
  ok(he('2027-04-07') === "כ\"ט באדר ב' ה'תשפ\"ז", 'guide date 7.4.2027: ' + he('2027-04-07'));
  for (const [y, m, d, j] of [[2000, 1, 1, 2451545], [1582, 10, 15, 2299161], [1582, 10, 4, 2299160], [-1000, 7, 12, 1356001], [-4712, 1, 1, 0]]) {
    ok(C.jdnFromCivil(y, m, d) === j, `JDN of ${y}-${m}-${d}`);
    const c = C.civilFromJdn(j); ok(c.y === y && c.m === m && c.d === d, `civil date of JDN ${j}`);
  }
}

console.log('— searches —');
{
  const iso = r => { const c = C.civilFromJdn(r.jdn); return [c.y, String(c.m).padStart(2, '0'), String(c.d).padStart(2, '0')].join('-'); };
  const f = (from, rule, last) => C.find(jdn(from), JER, rule, last);
  let r = f('2026-12-29', 'society', false);
  ok(iso(r.sure) === '2027-01-09' && !r.marginal && iso(r.optical) === '2027-01-08', 'from 29 Dec 2026: 9 Jan 2027, telescope on 8 Jan');
  r = f('2027-01-20', 'society', false);
  ok(iso(r.marginal) === '2027-02-07' && iso(r.sure) === '2027-02-08', 'February 2027: marginal on the 7th, seen on the 8th');
  r = f('2027-05-20', 'society', true);
  ok(iso(r.marginal) === '2027-06-04', 'last crescent 4 June 2027 is marginal');
  r = f('2027-01-09', 'society', false); ok(iso(r.sure) === '2027-01-09', 'the day itself counts');
  r = f('2027-01-10', 'society', false); ok(iso(r.sure) === '2027-02-08', 'the day after moves to the next month');
  for (const rule of ['society', 'full', 'short']) for (const y of [-1000, -300, 70, 1178, 1948, 2500, 2999]) {
    const a = C.find(C.jdnFromCivil(y, 6, 1), JER, rule, false);
    ok(a.sure && a.sure.jdn - a.conjJD > 0 && a.sure.jdn - a.conjJD < 5, `year ${y}, ${rule}: found within 5 days of conjunction`);
  }
  const north = C.evaluate(jdn('2027-06-05'), { lat: 69.6, lon: 18.9 });
  ok(north.none === 'nosun', 'Tromsø in June: the Sun does not set');
  /* far north and south: a moonset is a real one, or the Moon is up all night */
  let up = 0;
  for (const lat of [31.8, 60, 63, 64, 66, 68, -64]) for (let k = C.lunationAfter(jdn('2024-01-01')), e = k + 62; k < e; k++) for (const last of [false, true]) {
    const p = { lat, lon: 0 };
    for (const d of C.lunation(k, p, 'society', last).days) if (!d.none) {
      if (d.noSet) { up++; ok(Math.abs(lat) > 61, `lat ${lat}, ${iso(d)}: up all night only in the far north or south`); }
      else ok(Math.abs(C.sky(d.moonJD, p).altApp) < 1, `lat ${lat}, ${iso(d)}: the Moon is on the horizon at its set or rise`);
      ok(C.sky(d.best, p).sun.alt < 0, `lat ${lat}, ${iso(d)}: the best time is at night`);
    }
  }
  /* civil date west of the date line but on the far side's calendar */
  for (const [name, p] of [['Apia', { lat: -13.83, lon: -171.76, tz: 'Pacific/Apia' }], ['Kiritimati', { lat: 1.87, lon: -157.4, tz: 'Pacific/Kiritimati' }], ['Chatham', { lat: -43.95, lon: -176.56, tz: 'Pacific/Chatham' }],
    ['Honolulu', { lat: 21.3, lon: -157.86, tz: 'Pacific/Honolulu' }], ['Pago Pago', { lat: -14.28, lon: -170.7, tz: 'Pacific/Pago_Pago' }], ['Auckland', { lat: -36.85, lon: 174.76, tz: 'Pacific/Auckland' }], ['Suva', { lat: -18.14, lon: 178.44, tz: 'Pacific/Fiji' }], ['Honolulu, Israeli clock', { lat: 21.3, lon: -157.86, tz: 'Asia/Jerusalem' }]])
    for (let k = C.lunationAfter(jdn('2026-01-01')), e = k + 25; k < e; k++) for (const last of [false, true]) { const L = C.lunation(k, p, 'society', last);
      ok(L.sure, `${name}: a certain crescent in month ${k}`);
      if (L.sure && !name.includes('clock')) ok(C.clock(L.sure.sunJD, p.tz, p.lon).jdn === L.sure.jdn, `${name}, ${iso(L.sure)}: the date is the local one`); }
  ok(up > 20, 'nights with the Moon up all night are found');
}

if (process.argv.includes('--stats')) {
  const c = { society: 0, full: 0, short: 0 }; let months = 0;
  for (let k = C.lunationAfter(jdn('2020-01-01')); months < 371; k++, months++)
    for (const rule of Object.keys(c)) if (C.lunation(k, JER, rule, false).marginal) c[rule]++;
  console.log('— months with a marginal evening, 2020–2049 —', months, c);
}
console.log(bad ? `${bad} of ${n} checks failed` : `all ${n} checks passed`);
process.exit(bad ? 1 : 0);
