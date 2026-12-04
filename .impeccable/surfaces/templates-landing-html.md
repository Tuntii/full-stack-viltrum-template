---
version: 1
slug: "templates-landing-html"
primary_target: "templates/landing.html"
related_targets: ["templates/login.html","templates/items.html","templates/users.html","templates/account.html","static/sheet.css","static/live.js","views.v"]
---

## Scope

v.rustapi.cloud as one site, four surfaces, one world (user, 2026-12-04: "site parça parça duruyor"):
- `/` landing (Persuade): Viltrum's datasheet first page; action = open the live dashboard (one-click demo
  sign-in), copy `v install Tuntii.Viltrum`, star the repo.
- `/login`, `/items`, `/users`, `/account` (Operate): the evaluation kit; restraint, scan speed.
- `/fast/` (Read, viltrum repo `benches/fast/page`): typical performance characteristics + revision history.
- `/blog/` (Read, viltrum-site repo): application notes.
`/stats/` stays out of scope.

Constraints: black and white only (user-pinned 2026-10-23, restated 2026-12-04); light only, no dark theme
(2026-12-04). One stylesheet, `/static/sheet.css`, served by the demo; /fast and the blog link it from the
same origin. Every byte from our own server: Archivo + Archivo Narrow self-hosted in `static/fonts/`.
Numbers only from live data (HttpArena boards with links and "Experimental" stated, results.json, the
process); no invented claims.

## Direction contract

THESIS: Viltrum documented as a part. The site is its datasheet set: first page, characteristics,
revision history, application notes, evaluation kit. Refuses the dark hero over feature cards and the
terminal costume.

OWN-WORLD: White sheet, black print. 1px black rules inside, 2px black frames on title blocks and tables,
square corners, no shadow, no hue; gray only for secondary text at AA. Archivo Narrow for the part number,
section heads and table heads; Archivo for prose; tabular figures; mono only in code listings. Datasheet
grammar: numbered sections a reader cites ("7.5 Electrical characteristics"), table and figure captions,
test conditions as footnotes, typ/max columns where a reading has a measured spread (the landing's live
readings are single values, so they show Value + Conditions), a page foot with the document and revision
(no page number: a web page has one page).
State change inverts black and white.

STORY: The visitor reads the part number and its one-line description, scans Features, sees the typical
application and the per-commit curve, runs the test and reads the measured value in the table, then opens
the evaluation kit or copies the install line.

FIRST VIEWPORT: Doc head across the page (logo + Viltrum, doc nav: Datasheet, Performance, Evaluation kit,
Docs, GitHub star; the current document inverted). Title block: "Viltrum" at display scale, "HTTP framework
for V / that owns the wire", the lede; at its right the framed "Evaluate it" box holding the actions (Open
the live dashboard, the install line with Copy, Star on GitHub). Below, four columns under one 2px rule:
1 Features, 2 Applications, 3 Description (with the Device information table), Figure 1 the typical
application (Client, Accept, Parse, Route, Handler, Write, Client) with "Run test". (Changed in build: the
actions moved from the Description column to the title block so they sit inside the first viewport on a
phone too. At ≤480px the doc nav drops Docs, which stays in the page foot, so no nav item is ever clipped.)

FORM: Component datasheet first page (TI / Analog Devices), position 1 on the ordered list.
seed:032bd82587525365

Signature interaction: "Run test" sends a real GET /api/v1/health; Figure 1's stages ink in order only as
the real response returns, and the measured round trip prints into the Electrical characteristics row
"Round trip, this visit". Reduced motion: the value prints, no inking.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
