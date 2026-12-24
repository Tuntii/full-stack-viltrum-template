---
version: 1
slug: "templates-landing-html"
primary_target: "templates/landing.html"
related_targets: ["templates/login.html","templates/items.html","templates/users.html","templates/account.html","static/sheet.css","static/live.js","views.v"]
---

## Scope

v.rustapi.cloud as one site, four surfaces, one world (user, 2026-12-04: "site parça parça duruyor";
2026-12-19: full redesign of the whole set, "tam anlamıyla tasarım olarak da değiştirelim"):
- `/` landing (Persuade): action = run a real lap against this server, then open the live dashboard
  (one-click demo sign-in), copy `v install Tuntii.Viltrum`, star the repo.
- `/login`, `/items`, `/users`, `/account` (Operate): the pit wall; restraint, scan speed.
- `/fast/` (Read, viltrum repo `benches/fast/page`): lap history per commit.
- `/blog/` (Read, viltrum-site repo): engineering notes.
`/stats/` stays out of scope.

Constraints (2026-12-19): colour and dark ground now allowed (user lifted black-and-white and light-only);
palette pinned by the user: Night Halftone #08090C #0F1218 #D9FBFF #47C6FF #1F3FFF, nothing else.
Keep: the live Run test (real GET /api/v1/health), the HttpArena table, the code examples. The 3D part
models are not required. One stylesheet served by the demo, linked by /fast and the blog. Every byte from
our own server; zero dependencies. Numbers only from live data or linked sources.

Approved comp: `.impeccable/mocks/timing-3.png` (comp round 2026-12-19, option 3 "Lap clock leads"),
recoloured to the pinned palette at build: the comp's green and magenta sectors become sky and electric blue.

## Direction contract

THESIS: Viltrum on a live timing screen: the visitor's own request is the lap, the HttpArena boards are
the classification. Refuses the framework landing template (dark hero, code window, feature cards).

OWN-WORLD: Night Halftone: deep black #08090C ground, #0F1218 rows, ice #D9FBFF type and numerals,
electric blue #1F3FFF fills what is fastest (P1 rows, the lap, primary buttons), sky #47C6FF marks live
data. A halftone dot screen glows behind the lap clock. Seven-segment digits drawn as flat segments;
Archivo Narrow uppercase for broadcast labels, Archivo for prose, mono only in code. Square timing rows.

STORY: The visitor reads LAST LAP, presses Run a lap, watches the marker run the request path and the two
sectors (Wire, Inside Viltrum) fill with measured values, reads the classification, then copies the
install line or opens the live dashboard.

FIRST VIEWPORT: Broadcast top bar (logo, VILTRUM, LIVE · Revision pill, nav). Giant seven-segment lap clock
over the halftone, LAST LAP to its left, RUN A LAP under it. The track map (Client → Accept → Parse →
Route → Handler → Write → Client) with sector brackets. Below: VILTRUM, pitch, install line + Copy, Open
the live dashboard; compact tower at right. CLASSIFICATION starts at the fold.

FORM: Motorsport live timing in the user's Night Halftone palette, my top-ranked grounded candidate
(IMPECCABLE’S PICK, position 1 on the ordered list), chosen by the user over the roll; seed:53e24f5144d740ea

Signature interaction: Run a lap times a real GET /api/v1/health; the segments light, the marker runs
the track, Wire = round trip minus the server's own time, Inside Viltrum = the server's time for that
request from the request log. Reduced motion: values print, no run.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
