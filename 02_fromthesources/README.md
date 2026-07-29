# Chapter 2 — מהמקורות / From the Sources

Jewish sources on the heavens and the stars: verses from the Bible and passages
from the Talmud, each with its Hebrew text and an English translation.

## File

**[from-the-sources.html](from-the-sources.html)** — a static page; open it
directly in any browser, no server needed.

## What is on the page

| Section | Passages |
|---------|----------|
| **תנ״ך / Bible** | Genesis 1:1, 1:16, 15:5, 37:9 · Exodus 12:2 · Joel 3:4 · Isaiah 40:26 · Job 9:9 · Daniel 12:3 |
| **תלמוד / Talmud** | Mishnah Yoma 3:2 · Horayot 10a |

Genesis 15:5 — *הַבֶּט נָא הַשָּׁמַיְמָה* — is the verse the book is named after.
Job 9:9 names three of the asterisms the book returns to later (עָשׁ, כְּסִיל,
כִּימָה — the Bear, Orion and the Pleiades). Chapter references follow the Hebrew
versification (Joel 3:4 is Joel 2:31 in the Christian numbering).

## The three English translations

A selector switches all Bible passages between three renderings at once, and the
page names the source of whichever one is showing:

| Button | Source | Status |
|--------|--------|--------|
| **JPS 1917** | Jewish Publication Society, *The Holy Scriptures*, 1917 | Public domain |
| **NJPS 1985** | *Tanakh: The Holy Scriptures*, © Jewish Publication Society | Copyrighted — quoted for study |
| **מודרני / Modern** | a contemporary rendering, no identified published edition | see below |

The third column was originally labelled **"Koren"**, but the text matches no
Koren edition: the Koren Jerusalem Bible uses archaic pronouns ("thou", "thy")
throughout and none of these passages do, and Genesis 15:5 is near-verbatim NIV.
It was relabelled rather than credited to a publisher it does not come from. If
genuine Koren text is wanted here, replace the `.en-verse.modern` lines and
restore the label — the provenance strings live in `XLAT_NOTES`.

The Talmud passages carry a single English rendering, always shown.

## Notes

- Hebrew primary, English secondary, with a language toggle; the Hebrew text of
  every passage stays visible in both modes.
- Divine names are written in the substituted forms customary in Hebrew print
  (אֱלֹקִים, ה׳).
- Dark ("תצוגת מסך") and light ("תצוגת הדפסה") themes.

Code CC BY-NC 4.0 — see [LICENSE.md](../LICENSE.md). Translation rights as noted
in the table above.
