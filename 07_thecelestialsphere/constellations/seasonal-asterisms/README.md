# משולש הקיץ ומשושה החורף / Summer Triangle & Winter Hexagon

Covers **two** book subchapters in one simulation: `summertriangle` (משולש הקיץ) and `winterhexagon` (משושה החורף) — the same locator engine, a season toggle swaps the asterism.

## seasonal-asterisms.html
סימולציה אינטראקטיבית: שתי תבניות הכוכבים (אסטריזמים) העונתיות הגדולות של שמי ישראל — **משולש הקיץ** (וגה–דנב–אלטאיר) ו**משושה החורף** (קאפלה, אלדברן, ריגל, סיריוס, פרוקיון, פולוקס — ובטלגייז במרכז). גררו תאריך ושעה, או הריצו את הלילה / את השנה, וראו איך כל תבנית זורחת, מגיעה לשיא ושוקעת — ולמה היא שייכת לעונה שלה.

An interactive locator for the two great seasonal asterisms of Israel's sky — the **Summer Triangle** (Vega–Deneb–Altair) and the **Winter Hexagon** (Capella, Aldebaran, Rigel, Sirius, Procyon, Pollux — with Betelgeuse near the centre). Drag the date and time, or play the night / the year, and watch each pattern rise, culminate and set — and see why it belongs to its season.

**מה רואים / What it shows:**
- **מבט אל כל השמיים מישראל** (זניט במרכז, אופק בשפה) — התבנית הפעילה מודגשת בקווים על רקע שביל החלב וכוכבי הקשר; התבנית השנייה מסומנת בקווים דקים כשהיא מעל האופק. לחיצה על כוכב בוחרת אותו.
- **עקומות גובה במהלך הלילה** — מצהריים עד צהריים למחרת, עקומה בצבע כל כוכב, רקע לילה/דמדומים מחושב מגובה השמש; גרירת הקו האנכי משנה את השעה. כך רואים בדיוק זריחה–שיא–שקיעה של כל כוכב.
- **כרטיס פרטים לכל כוכב** — קבוצה (שמות עבריים מ־`../constellations-heb.csv`), בהירות, מרחק, סוג ספקטרלי, טמפרטורה, הארה, רדיוס, זמני זריחה/שיא/שקיעה הלילה, ועובדה מעניינת.
- **הרצת השנה בשעה קבועה** — ממחישה שכל כוכב זורח כ־4 דקות מוקדם יותר מדי לילה, ולכן התבניות מתחלפות עם העונות.
- שיעורי לוואי: מרחקים (אלטאיר 17 שנות אור מול דנב ~2,600) וצבעי כוכבים (ריגל הכחול מול בטלגייז האדום).

**Model:** star positions (J2000) → alt/az via local sidereal time for Israel (32°N, 35°E, incl. approximate DST); Sun from the standard low-precision solar formula (computed sunset/sunrise match published Israel times to ±3 min); asterism lines drawn as great circles. Verified: Vega culminates at 83°, Sirius at 41°.

Bilingual (Hebrew/English), dark/light themes, mobile-friendly, works from `file://`.
