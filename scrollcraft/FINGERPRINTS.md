# Fingerprints

Every site you build with **scroll-craft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| sertifikasik3-landing | Chaptered editorial | Fixed folio in the margin, no bar; chapter label updates as sections pass | Title page with no media above the fold; stacked index card and CSS planes, cue `0 1 0 0` | 7 acts, 11.4vh desktop / 12.1vh phone: `flow > flow > flow > flow > pin > pan > flow`, zero scrub | Colophon plate on navy, CTA as running text inside the last flow act, no button island, no spotlight or magnet | Competency dossier: five fields verify one by one from `--sc-p`, amber `LENGKAP` stamp lands only after the fifth, published through `data-sc-verify-state` | Institutional blue paper and navy, photographic field images in columns | 4500 |

---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- `sertifikasik3-landing` claims chaptered editorial, a margin folio instead of a top bar, a no-media title page, the 7-act 11.4vh shape, and a colophon close. The dossier inspection and stamp is its signature move. A later build that reuses any three of those five shared columns must change its plan.

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scroll-craft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
