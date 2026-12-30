/* ═══════════════════════════════════════════════════════════════════════════
   First and last crescent — the calculations (no page code, so Node can test it)
   https://github.com/astroganti/lookTowardHeaven · CC BY-NC 4.0
   Check with:  node tools/crescent-check.mjs

   Sources
     Moon      Meeus, Astronomical Algorithms (2nd ed.), ch. 47 (≈10″ in modern times, about 1′ at 1000 BCE)
     Sun       Meeus ch. 25 (≈0.01°) · nutation ch. 22 · sidereal time ch. 12
     ΔT        Espenak & Meeus polynomials (NASA) · its uncertainty: Huber
     Planets   Standish, JPL approximate elements, 3000 BC – AD 3000
     Society   Roy Hoffman's Ease score. The guide prints its values and bands but
               not a formula; EASE below is a fit to 146 rows of the 5782–5787 guides
               (root mean square error 0.05; at most 0.10 up to Ease 1.2, 0.18 above it).
     Rambam    Hilchot Kiddush HaChodesh ch. 17, starting from modern Sun and Moon
               positions; the short form is the one printed in the guide.

   Conventions: angles in degrees, east longitude positive, jd = UT Julian date,
   jdn = the integer Julian day number of a civil day (its local noon).
   ═══════════════════════════════════════════════════════════════════════════ */
(function (root) {
'use strict';
const RAD = Math.PI / 180, sin = x => Math.sin(x * RAD), cos = x => Math.cos(x * RAD);
const mod = (x, m) => ((x % m) + m) % m, wrap = x => mod(x + 180, 360) - 180;
const atan2 = (y, x) => Math.atan2(y, x) / RAD, asin = x => Math.asin(Math.max(-1, Math.min(1, x))) / RAD;
const poly = (x, ...c) => c.reduceRight((s, k) => s * x + k, 0);
const AU = 149597870.7, MOON_R = 1737.4, SYN = 29.530588861;

/* ── calendars ─────────────────────────────────────────────────────────────── */
const GREG = 2299161;                                   // 15 Oct 1582; Julian calendar before it
function jdnFromCivil(y, m, d) {                        // astronomical years: 0 = 1 BCE
  const f = greg => {
    const a = Math.floor((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3;
    const j = d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4);
    return greg ? j - Math.floor(Y / 100) + Math.floor(Y / 400) - 32045 : j - 32083;
  };
  const g = f(true);
  return g >= GREG ? g : f(false);
}
function civilFromJdn(j) {
  let b = 0, c = j + 32082;
  if (j >= GREG) { const a = j + 32044; b = Math.floor((4 * a + 3) / 146097); c = a - Math.floor(146097 * b / 4); }
  const d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
  return { y: 100 * b + d - 4800 + Math.floor(m / 10), m: m + 3 - 12 * Math.floor(m / 10),
           d: e - Math.floor((153 * m + 2) / 5) + 1, julian: j < GREG };
}
/* Hebrew months are numbered from Tishri: 1 Tishri … 5 Shevat, 6 Adar I (leap years only), 7 Adar / Adar II, 8 Nisan … 13 Elul */
const hebLeap = y => mod(7 * y + 1, 19) < 7;
function hebElapsed(y) {
  const months = Math.floor((235 * y - 234) / 19), parts = 12084 + 13753 * months;
  const day = 29 * months + Math.floor(parts / 25920);
  return mod(3 * (day + 1), 7) < 3 ? day + 1 : day;
}
function hebNewYear(y) {
  const a = hebElapsed(y - 1), b = hebElapsed(y), c = hebElapsed(y + 1);
  return 347998 + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0);
}
function hebMonthLen(y, m) {
  const len = hebNewYear(y + 1) - hebNewYear(y);
  if (m === 2) return len % 10 === 5 ? 30 : 29;         // 355, 385
  if (m === 3) return len % 10 === 3 ? 29 : 30;         // 353, 383
  if (m === 6) return hebLeap(y) ? 30 : 0;
  return [30, 0, 0, 29, 30, 0, 29, 30, 29, 30, 29, 30, 29][m - 1];
}
function jdnFromHebrew(y, m, d) {
  let j = hebNewYear(y) + d - 1;
  for (let i = 1; i < m; i++) j += hebMonthLen(y, i);
  return j;
}
function hebrewFromJdn(j) {
  let y = Math.floor((j - 347998) / 365.2468) + 2;
  while (hebNewYear(y) > j) y--;
  let m = 1, d = j - hebNewYear(y) + 1;
  while (d > hebMonthLen(y, m)) { d -= hebMonthLen(y, m); m++; }
  return { y, m, d, leap: hebLeap(y) };
}
const HMON = ['תשרי', 'חשוון', 'כסלו', 'טבת', 'שבט', "אדר א'", 'אדר', 'ניסן', 'אייר', 'סיוון', 'תמוז', 'אב', 'אלול'];
const hebMonthName = (y, m) => m === 7 && hebLeap(y) ? "אדר ב'" : HMON[m - 1];
function gematria(n) {
  let s = '';
  for (const [v, l] of [[400, 'ת'], [300, 'ש'], [200, 'ר'], [100, 'ק']]) while (n >= v) { s += l; n -= v; }
  if (n === 15 || n === 16) s += n === 15 ? 'טו' : 'טז';
  else s += ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'][Math.floor(n / 10)] + ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'][n % 10];
  return s.length > 1 ? s.slice(0, -1) + '"' + s.slice(-1) : s + "'";
}
const hebYearText = y => gematria(Math.floor(y / 1000)) + (y % 1000 ? gematria(y % 1000) : ' אלפים');
function hebrewText(j, noYear) {
  const h = hebrewFromJdn(j);
  return gematria(h.d) + ' ב' + hebMonthName(h.y, h.m) + (noYear ? '' : ' ' + hebYearText(h.y));
}

/* ── time ──────────────────────────────────────────────────────────────────── */
const yearOf = jd => 2000 + (jd - 2451544.5) / 365.2425;
function deltaT(y) {                                    // seconds, TT − UT
  const u = (y - 1820) / 100, para = -20 + 32 * u * u;
  if (y < -500) return para;
  if (y < 500) return poly(y / 100, 10583.6, -1014.41, 33.78311, -5.952053, -0.1798452, 0.022174192, 0.0090316521);
  if (y < 1600) return poly((y - 1000) / 100, 1574.2, -556.01, 71.23472, 0.319781, -0.8503463, -0.005050998, 0.0083572073);
  if (y < 1700) return poly(y - 1600, 120, -0.9808, -0.01532, 1 / 7129);
  if (y < 1800) return poly(y - 1700, 8.83, 0.1603, -0.0059285, 0.00013336, -1 / 1174000);
  if (y < 1860) return poly(y - 1800, 13.72, -0.332447, 0.0068612, 0.0041116, -0.00037436, 0.0000121272, -0.0000001699, 0.000000000875);
  if (y < 1900) return poly(y - 1860, 7.62, 0.5737, -0.251754, 0.01680668, -0.0004473624, 1 / 233174);
  if (y < 1920) return poly(y - 1900, -2.79, 1.494119, -0.0598939, 0.0061966, -0.000197);
  if (y < 1941) return poly(y - 1920, 21.20, 0.84493, -0.076100, 0.0020936);
  if (y < 1961) return poly(y - 1950, 29.07, 0.407, -1 / 233, 1 / 2547);
  if (y < 1986) return poly(y - 1975, 45.45, 1.067, -1 / 260, -1 / 718);
  if (y < 2005) return poly(y - 2000, 63.86, 0.3345, -0.060374, 0.0017275, 0.000651814, 0.00002373599);
  if (y < 2050) return poly(y - 2000, 62.92, 0.32217, 0.005589);
  if (y < 2150) return para - 0.5628 * (2150 - y);
  return para;
}
/* standard error of ΔT, seconds (Huber's drift formula outside the observed range, 0.8 t² inside it) */
function deltaTSigma(y) {
  const huber = N => 365.25 * N * Math.sqrt(N * 0.058 / 3 * (1 + N / 2500)) / 1000;
  if (y > 2005) return huber(y - 2005);
  if (y > 1700) return 1;
  return 0.8 * Math.pow((y - 1820) / 100, 2);
}
const ttOf = jd => jd + deltaT(yearOf(jd)) / 86400, utOf = jde => jde - deltaT(yearOf(jde)) / 86400;
const fmts = {};
function clock(jd, tz, lon) {                           // wall clock, rounded to the minute
  const lmt = !tz || yearOf(jd) < 1900;                 // before standard time: local mean time
  let off = lon / 360;
  if (!lmt) {
    const f = fmts[tz] || (fmts[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    const ms = Math.round((jd - 2440587.5) * 86400) * 1000;
    const p = {}; f.formatToParts(new Date(ms)).forEach(x => { p[x.type] = +x.value; });
    off = (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms) / 864e5;
  }
  const mins = Math.round((jd + off + 0.5) * 1440), jdn = Math.floor(mins / 1440), t = mod(mins, 1440);
  return { jdn, h: Math.floor(t / 60), min: t % 60, lmt };
}

/* ── Sun and Moon ──────────────────────────────────────────────────────────── */
/* Meeus table 47.A: D, M, M′, F, longitude (1e-6°), distance (1e-3 km) */
const LR = [
  [0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],
  [0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],
  [0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],
  [4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],
  [1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],
  [2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],
  [2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],
  [0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],
  [1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],
  [0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]];
/* Meeus table 47.B: D, M, M′, F, latitude (1e-6°) */
const LB = [
  [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],
  [2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],
  [2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],
  [0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],
  [2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],
  [2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],
  [2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]];

function nutation(T) {
  const O = 125.04452 - 1934.136261 * T, L = 280.4665 + 36000.7698 * T, l = 218.3165 + 481267.8813 * T;
  return { psi: (-17.20 * sin(O) - 1.32 * sin(2 * L) - 0.23 * sin(2 * l) + 0.21 * sin(2 * O)) / 3600,
    eps: 23.43929111 - 0.0130041667 * T - 1.64e-7 * T * T + 5.04e-7 * T * T * T
       + (9.20 * cos(O) + 0.57 * cos(2 * L) + 0.10 * cos(2 * l) - 0.09 * cos(2 * O)) / 3600 };
}
function sunPos(T, nut) {                               // apparent geocentric, of date
  const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T, M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const e = 0.016708634 - 0.000042037 * T - 0.0000001267 * T * T;
  const c = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  const R = 1.000001018 * (1 - e * e) / (1 + e * cos(M + c));
  return { lon: mod(L + c - 0.00569 + nut.psi, 360), lat: 0, dist: R * AU };
}
function moonPos(T, nut) {
  const T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  const F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  const E = 1 - 0.002516 * T - 0.0000074 * T2, Ep = [1, E, E * E];
  const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.290 * T, A3 = 313.45 + 481266.484 * T;
  let l = 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2), r = 0;
  let b = -2235 * sin(Lp) + 382 * sin(A3) + 175 * sin(A1 - F) + 175 * sin(A1 + F) + 127 * sin(Lp - Mp) - 115 * sin(Lp + Mp);
  for (const [d, m, p, f, cl, cr] of LR) { const a = d * D + m * M + p * Mp + f * F, k = Ep[Math.abs(m)]; l += cl * k * sin(a); r += cr * k * cos(a); }
  for (const [d, m, p, f, cb] of LB) b += cb * Ep[Math.abs(m)] * sin(d * D + m * M + p * Mp + f * F);
  return { lon: mod(Lp + l / 1e6 + nut.psi, 360), lat: b / 1e6, dist: 385000.56 + r / 1000 };
}
function geo(jd) {                                      // everything that does not depend on the place
  const T = (ttOf(jd) - 2451545) / 36525, nut = nutation(T), t = (jd - 2451545) / 36525;
  const gst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * t * t - t * t * t / 38710000 + nut.psi * cos(nut.eps);
  return { T, nut, gst, sun: sunPos(T, nut), moon: moonPos(T, nut) };
}
/* altitude and azimuth (from north through east) as the observer sees them, before refraction */
function topo(p, g, place) {
  const e = g.nut.eps, x0 = p.dist * cos(p.lat) * cos(p.lon), y0 = p.dist * cos(p.lat) * sin(p.lon), z0 = p.dist * sin(p.lat);
  const th = g.gst + place.lon, u = Math.atan(0.99664719 * Math.tan(place.lat * RAD)) / RAD;
  const rc = 6378.137 * cos(u), rs = 6378.137 * 0.99664719 * sin(u);
  const x = x0 - rc * cos(th), y = y0 * cos(e) - z0 * sin(e) - rc * sin(th), z = y0 * sin(e) + z0 * cos(e) - rs;
  const mer = x * cos(th) + y * sin(th), east = -x * sin(th) + y * cos(th);   // meridian and east components
  const up = mer * cos(place.lat) + z * sin(place.lat), north = -mer * sin(place.lat) + z * cos(place.lat);
  const dist = Math.hypot(x, y, z);
  return { alt: asin(up / dist), az: mod(atan2(east, north), 360), dist, v: [east / dist, north / dist, up / dist] };
}
const refraction = h => h < -2 ? 0 : 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * RAD) / 60;   // degrees, from true altitude
function sep(a, b) { return asin(Math.hypot(a.v[0] - b.v[0], a.v[1] - b.v[1], a.v[2] - b.v[2]) / 2) * 2; }

/* where everything stands in the sky at one moment */
function sky(jd, place) {
  const g = geo(jd), s = topo(g.sun, g, place), m = topo(g.moon, g, place), el = sep(s, m);
  const sd = asin(MOON_R / m.dist) * 60, w = sd * (1 - cos(el));               // arcminutes
  /* direction of the bright limb, clockwise from "up", with azimuth growing to the right */
  const dA = wrap(s.az - m.az), px = cos(s.alt) * sin(dA), py = sin(s.alt) * cos(m.alt) - cos(s.alt) * sin(m.alt) * cos(dA);
  return { jd, g, sun: s, moon: m, elong: el, sd, width: w, limb: atan2(px, py),
    altApp: m.alt + refraction(m.alt), illum: 50 * (1 - cos(el)), elongGeo: atan2(Math.sqrt(1 - Math.pow(cos(g.moon.lat) * cos(g.moon.lon - g.sun.lon), 2)), cos(g.moon.lat) * cos(g.moon.lon - g.sun.lon)) };
}

/* ── planets (guides for finding the Moon; good to a few arcminutes today) ─── */
const EL = {   // a, e, I, L, ϖ, Ω and their change per century, J2000 ecliptic; b c s f for the outer planets
  earth:   [1.00000018, 0.01673163, -0.00054346, 100.46691572, 102.93005885, -5.11260389, -0.00000003, -0.00003661, -0.01337178, 35999.37306329, 0.31795260, -0.24123856],
  mercury: [0.38709843, 0.20563661, 7.00559432, 252.25166724, 77.45771895, 48.33961819, 0, 0.00002123, -0.00590158, 149472.67486623, 0.15940013, -0.12214182],
  venus:   [0.72332102, 0.00676399, 3.39777545, 181.97970850, 131.76755713, 76.67261496, -0.00000026, -0.00005107, 0.00043494, 58517.81560260, 0.05679648, -0.27274174],
  jupiter: [5.20248019, 0.04853590, 1.29861416, 34.33479152, 14.27495244, 100.29282654, -0.00002864, 0.00018026, -0.00322699, 3034.90371757, 0.18199196, 0.13024619, -0.00012452, 0.06064060, -0.35635438, 38.35125000]
};
function helio(name, T) {
  const E = EL[name], q = i => E[i] + E[i + 6] * T, a = q(0), e = q(1), I = q(2), w = q(4), O = q(5);
  let M = q(3) - w;
  if (E.length > 12) M += E[12] * T * T + E[13] * cos(E[15] * T) + E[14] * sin(E[15] * T);
  M = wrap(M); let u = M + e / RAD * sin(M);
  for (let i = 0; i < 8; i++) u -= (u - e / RAD * sin(u) - M) / (1 - e * cos(u));
  const x = a * (cos(u) - e), y = a * Math.sqrt(1 - e * e) * sin(u), p = w - O;
  const X = cos(p) * x - sin(p) * y, Y = sin(p) * x + cos(p) * y;
  return [cos(O) * X - sin(O) * cos(I) * Y, sin(O) * X + cos(O) * cos(I) * Y, sin(I) * Y];
}
function planets(jd, place) {
  const g = geo(jd), T = g.T, e = helio('earth', T), out = {};
  for (const n of ['venus', 'mercury', 'jupiter']) {
    let p = helio(n, T), d = Math.hypot(p[0] - e[0], p[1] - e[1], p[2] - e[2]);
    p = helio(n, T - d * 0.0057755183 / 36525);                                 // light time
    const x = p[0] - e[0], y = p[1] - e[1], z = p[2] - e[2]; d = Math.hypot(x, y, z);
    const lon = atan2(y, x) + (5029.0966 * T + 1.11113 * T * T) / 3600 + g.nut.psi;   // precession to the date
    out[n] = topo({ lon, lat: asin(z / d), dist: d * AU }, g, place);
    out[n].altApp = out[n].alt + refraction(out[n].alt); out[n].lon = mod(lon, 360); out[n].lat = asin(z / d);
  }
  return out;
}

/* ── rules ─────────────────────────────────────────────────────────────────── */
const EASE = [0.1436, 0.9612, -1.6815];                 // altitude difference (°), √width (′), constant
const ease = (dalt, width) => EASE[0] * dalt + EASE[1] * Math.sqrt(Math.max(0, width)) + EASE[2];
const societyBand = e => e < -0.7 ? 'none' : e < 0 ? 'optical' : e < 0.5 ? 'marginal' : e < 1 ? 'likely' : 'visible';

/* Rambam, Kiddush HaChodesh 17. Tables run Aries … Pisces, minutes of arc (17:5, 17:8) and fractions (17:12) */
const R_LON = [59, 60, 58, 52, 43, 37, 34, 34, 36, 44, 53, 58], R_LAT = [9, 10, 16, 27, 38, 44, 46, 45, 44, 36, 27, 12];
const R_SET = [1 / 6, 1 / 5, 1 / 6, 0, -1 / 5, -1 / 3, -1 / 3, -1 / 5, 0, 1 / 6, 1 / 5, 1 / 6];
const R_CIRC = [[20, 2 / 5], [40, 1 / 3], [50, 1 / 4], [60, 1 / 5], [70, 1 / 6], [80, 1 / 12], [85, 1 / 24], [95, 0],   // 17:10
  [100, 1 / 24], [110, 1 / 12], [120, 1 / 6], [130, 1 / 5], [140, 1 / 4], [160, 1 / 3], [181, 2 / 5]];
/* 17:3-4 and 17:15-21. cap: the Moon is in the half from Capricorn to the end of Gemini */
function rambamLimits(or, arc, cap) {
  if (or <= (cap ? 9 : 10)) return false;
  if (or > (cap ? 15 : 24)) return true;
  if (arc <= 9) return false;
  if (arc > 14) return true;
  return or >= 23 - Math.ceil(arc);                     // arc 9–10 → 13, 10–11 → 12 … 13–14 → 9
}
function rambam17(sunLon, moonLon, lat) {               // lat: north positive
  const ml = mod(moonLon, 360), z = Math.floor(ml / 30), cap = ml >= 270 || ml < 90;
  const or = wrap(moonLon - sunLon), or2 = or - R_LON[z] / 60, lat2 = lat - R_LAT[z] / 60;
  const circ = Math.abs(lat2) * R_CIRC.find(c => ml % 180 < c[0])[1];
  const or3 = or2 + ((lat2 > 0) === cap ? -circ : circ), or4 = or3 * (1 + R_SET[z]), arc = or4 + lat * 2 / 3;
  const seen = rambamLimits(or, arc, cap);
  return { or, or2, or3, or4, lat, lat2, arc, cap, seen, cls: shaky((a, b) => rambamLimits(a, b, cap), or, arc) };
}
const shortForm = (or, kr) => or > 9 && or + kr > 22;
/* marginal: the verdict changes when one of the two deciding values moves by 1° */
function shaky(f, a, b) {
  const v = f(a, b);
  return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([p, q]) => f(a + p, b + q) !== v) ? 'marginal' : v ? 'visible' : 'none';
}

/* ── one evening (or, for the old Moon, one morning) ───────────────────────── */
function crossing(f, a, b) {                            // f changes sign between a and b
  const s = f(a) > 0;
  for (let i = 0; i < 26; i++) { const c = (a + b) / 2; if ((f(c) > 0) === s) a = c; else b = c; }
  return (a + b) / 2;
}
/* Samoa, Tonga, the Line Islands: west of 180° but on the date of the far side, so the
   civil date there runs a day ahead of the one the longitude gives */
function dayShift(jd, place) {
  if (Math.abs(place.lon) < 140 || !place.tz) return 0;
  const c = clock(jd, place.tz, place.lon), ahead = (c.jdn - 0.5 + (c.h + c.min / 60) / 24 - jd) * 24 - place.lon / 15;
  return ahead > 22.5 ? 1 : ahead < -20 ? -1 : 0;           // narrow limits, so that a clock of another country does not count as a date line
}
function evaluate(jdn, place, morning) {
  const noon = jdn - place.lon / 360 - dayShift(jdn, place), dir = morning ? -1 : 1, out = { jdn, morning: !!morning, place, none: null, society: 'none', full: { cls: 'none' }, short: { cls: 'none' } };
  const sunAlt = t => { const g = geo(t); return topo(g.sun, g, place).alt; };
  const moonAt = t => { const g = geo(t); return topo(g.moon, g, place); };
  if (sunAlt(noon) < 0 || sunAlt(noon + dir * 0.5) > -0.9) { out.none = 'nosun'; return out; }
  const s0 = crossing(sunAlt, noon, noon + dir * 0.5);                          // centre on the geometric horizon
  out.sunGeo = s0;
  out.sunJD = crossing(t => sunAlt(t) + 0.8333, noon, noon + dir * 0.5);        // as seen: upper limb, refraction
  const at = sky(s0, place);
  out.sunAz = topo(geo(out.sunJD).sun, geo(out.sunJD), place).az;
  Object.assign(out, { illumTopo: at.illum, illumGeo: 50 * (1 - cos(at.elongGeo)), dist: at.moon.dist, elongSunset: at.elong });
  const q = geo(s0 + dir * 20 / 1440);
  out.or = dir * wrap(q.moon.lon - q.sun.lon); out.lat = q.moon.lat; out.moonLon = q.moon.lon; out.sunLon = q.sun.lon;
  if (at.moon.alt <= 0) { out.none = 'early'; return out; }                     // the Moon is down before the Sun
  const mid = noon + dir * 0.5;                                                  // the middle of the night, when the Sun is lowest
  const end = crossing(t => sunAlt(t) + 0.8333, mid, noon + dir);               // the other end of the night
  let a = s0, b = s0;
  const f = t => moonAt(t).alt;
  while (f(b) > 0 && dir * (end - b) > 0) { a = b; b += dir * 0.02; }
  const m0 = f(b) > 0 ? end : crossing(f, a, b);
  out.lag = Math.abs(m0 - s0) * 1440; out.kr = out.lag / 4;
  const limb = t => { const m = moonAt(t); return m.alt + 0.5667 + asin(MOON_R / m.dist); };
  let c = m0; while (limb(c) > 0 && dir * (end - c) > 0) c += dir * 0.005;
  out.noSet = limb(c) > 0;                                                      // far north or south: up all night, so moonJD is the end of the night
  out.moonJD = out.noSet ? end : crossing(limb, m0, c); out.moonSetAz = moonAt(out.moonJD).az;
  out.best = s0 + dir * 0.6 * out.lag / 1440;                                   // the society's reference moment, from geometric sunset
  if (dir * (out.best - mid) > 0) out.best = mid;                               // but never after the darkest moment of the night
  const k = sky(out.best, place), d0 = k.altApp - k.sun.alt;
  out.sky = k;
  out.dalt = d0 - (k.sd - k.width / 2) / 60 * Math.min(1, d0 / k.elong);        // to the middle of the lit crescent
  out.width = k.width * 60; out.ease = ease(out.dalt, k.width); out.society = societyBand(out.ease);
  if (!morning) {
    out.full = rambam17(out.sunLon, out.moonLon, out.lat);
    out.short = { or: out.or, kr: out.kr, sum: out.or + out.kr, seen: shortForm(out.or, out.kr), cls: shaky(shortForm, out.or, out.kr) };
  }
  return out;
}
const verdict = (r, rule) => rule === 'society' || r.morning ? r.society : r[rule].cls;

/* ── months ────────────────────────────────────────────────────────────────── */
const conjCache = new Map();
function conjunction(k) {                               // UT of new moon number k (0 = 6 Jan 2000)
  if (conjCache.has(k)) return conjCache.get(k);
  const T0 = k / 1236.85;
  let t = 2451550.09766 + SYN * k + 0.00015437 * T0 * T0;
  for (let i = 0; i < 6; i++) { const T = (t - 2451545) / 36525, n = nutation(T); t -= wrap(moonPos(T, n).lon - sunPos(T, n).lon) / 12.19; }
  const u = utOf(t); conjCache.set(k, u); return u;
}
function lunationAfter(jdn) {                           // first conjunction at or after this day begins
  let k = Math.round((jdn - 2451550.1) / SYN) - 2;
  while (conjunction(k) < jdn - 0.5) k++;
  return k;
}
/* the evenings after (or mornings before) one conjunction, until the crescent is no longer in doubt */
function lunation(k, place, rule, last) {
  const conjJD = conjunction(k), dir = last ? -1 : 1, n0 = Math.round(conjJD + place.lon / 360 + dayShift(conjJD, place));
  const res = { k, conjJD, last: !!last, sure: null, marginal: null, optical: null, days: [] };
  for (let i = -1; i < 9; i++) {                          // later than this the Moon is past half: no longer a crescent
    const r = evaluate(n0 + dir * i, place, last);
    if (!r.none && dir * (r.sunGeo - conjJD) < 0) continue;                     // still on the other side of conjunction
    if (r.none === 'nosun' && i < 0) continue;
    res.days.push(r);
    const v = verdict(r, rule);
    if (v === 'marginal' && !res.marginal) res.marginal = r;
    if (v === 'optical' && !res.marginal) res.optical = r;
    if (v === 'likely' || v === 'visible') { res.sure = r; break; }
  }
  return res;
}
/* the next month whose crescent has not passed yet on the given day */
function find(jdn, place, rule, last) {
  let k = lunationAfter(jdn) - 2;
  for (let i = 0; i < 16; i++, k++) {
    const L = lunation(k, place, rule, last), key = last ? (L.marginal || L.sure) : (L.sure || L.marginal);
    if (key && key.jdn >= jdn) return L;
  }
  return { k: lunationAfter(jdn), conjJD: conjunction(lunationAfter(jdn)), last: !!last, sure: null, marginal: null, optical: null, days: [], nothing: true };
}

const API = { jdnFromCivil, civilFromJdn, jdnFromHebrew, hebrewFromJdn, hebNewYear, hebMonthName, hebYearText, hebrewText, hebLeap, gematria,
  deltaT, deltaTSigma, yearOf, ttOf, clock, geo, sky, planets, refraction, ease, societyBand, rambamLimits, rambam17, shortForm,
  evaluate, verdict, conjunction, lunationAfter, lunation, find };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.CrescentCalc = API;
})(typeof window !== 'undefined' ? window : globalThis);
