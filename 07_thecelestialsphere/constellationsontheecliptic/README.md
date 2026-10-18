# קבוצות הכוכבים על המלקה / Constellations on the Ecliptic

## ecliptic-constellations.html
סימולציה אינטראקטיבית: השמש נעה במשך השנה דרך **13 קבוצות כוכבים** (בגבולות ה־IAU) — לא דרך 12 "מזלות" שווים.

An interactive simulation: through the year the Sun travels through **13 constellations** (by the official IAU boundaries) — not through 12 equal astrological "signs".

**מה רואים / What it shows:**
- **גלגל המלקה** — טבעת חיצונית: 13 הקבוצות האמיתיות (רוחבים שונים!); טבעת פנימית: 12 המזלות בני 30° שווים. גררו את השמש.
- **רצועת השנה** — הקבוצה בפועל מול ה"מזל" לפי התאריך, יום־יום.
- **נושא הנחש (Ophiuchus)** — השמש שוהה בו כ־19 ימים (30.11–18.12), יותר מפי 2.5 מאשר בעקרב (7 ימים בלבד) — ובכל זאת אין לו "מזל".
- **מחוון נקיפה (פרצסיה)** — גררו את שנת הצפייה אל ~130 לפנה"ס וראו את המזלות והקבוצות מתיישרים; היום הפער כ־30° — מזל שלם.
- טבלת אמת מלאה: תאריכי כניסת השמש לכל קבוצה ומספר הימים, מול תאריכי המזלות.

**Model:** Sun position from the standard low-precision solar formula (~0.01°); IAU boundary crossings of the ecliptic (J2000), shifted at the precession rate (50.29″/yr) for other epochs; boundary-crossing dates found by bisection. Hebrew constellation names from `../constellations/constellations-heb.csv`.

Bilingual (Hebrew/English), dark/light themes, mobile-friendly, works from `file://`.

## Things worth knowing before editing

- The canvases are capped at their design width, so they need `margin-inline:auto`:
  an RTL block otherwise puts the whole surplus on one side.
- The year strip uses the **CSS-pinned-height** variant of `fitCanvasDPR` (its CSS
  fixes `height:250px`, so the logical height is re-derived from `clientHeight`
  rather than the design aspect). A sweep that compares the border-box ratio to the
  backing-store ratio will flag it as an "aspect mismatch" — that is the 1px border
  on each side, not distortion.
- The active preset button needs `--btn-on-txt`: `--btn-txt` on `--accent` measures
  2.21:1 in **dark** mode.
