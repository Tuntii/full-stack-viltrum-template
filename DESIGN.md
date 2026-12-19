---
name: Viltrum Live Timing
description: v.rustapi.cloud as a motorsport timing screen in Night Halftone; the visitor's own request is the lap.
colors:
  ground: "#08090c"
  row: "#0f1218"
  row-raised: "#151a23"
  panel: "#10141c"
  ice: "#d9fbff"
  ice-dim: "#9ab8c4"
  sky: "#47c6ff"
  electric-blue: "#1f3fff"
  electric-blue-hi: "#3553ff"
  electric-blue-disabled: "#18288f"
  rule: "#1f2e40"
  divider: "#1a212d"
  bar-rule: "#23354c"
  rail: "#1a2431"
  live-wash: "#13263c"
  muted: "#5d7480"
  unlit: "rgba(217, 251, 255, 0.022)"
typography:
  display:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "calc(109 * 100vw / 2752)"
    fontWeight: 500
    lineHeight: 0.78
    letterSpacing: "0.005em"
  lap-unit:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "calc(150 * 100vw / 2752)"
    fontWeight: 700
    lineHeight: 0.74
  headline:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "calc(58 * 100vw / 2752)"
    fontWeight: 500
    lineHeight: 1
  headline-page:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
  title:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "calc(44 * 100vw / 2752)"
    fontWeight: 500
    lineHeight: 1.1
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "calc(32 * 100vw / 2752)"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  body-article:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "calc(28 * 100vw / 2752)"
    fontWeight: 500
    lineHeight: 1
  label-page:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.25
  mono:
    fontFamily: "ui-monospace, Cascadia Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.92em"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  square: "0px"
  badge: "2px"
  control: "3px"
  panel-page: "4px"
  control-overview: "calc(4 * 100vw / 2752)"
  panel: "calc(6 * 100vw / 2752)"
  round: "50%"
spacing:
  cpx-22: "calc(22 * 100vw / 2752)"
  cpx-28: "calc(28 * 100vw / 2752)"
  cpx-66: "calc(66 * 100vw / 2752)"
  cpx-80: "calc(80 * 100vw / 2752)"
  cpx-110: "calc(110 * 100vw / 2752)"
  cpx-140: "calc(140 * 100vw / 2752)"
  rem-075: "0.75rem"
  rem-1: "1rem"
  rem-150: "1.5rem"
  rem-2: "2rem"
  rem-3: "3rem"
components:
  button-run:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control-overview}"
    width: "calc(630 * 100vw / 2752)"
    height: "calc(100 * 100vw / 2752)"
  button-run-hover:
    backgroundColor: "{colors.electric-blue-hi}"
  button-run-busy:
    backgroundColor: "{colors.electric-blue-disabled}"
  button:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-hover:
    backgroundColor: "{colors.electric-blue-hi}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.sky}"
    rounded: "{rounded.control}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-quiet-hover:
    backgroundColor: "{colors.live-wash}"
    textColor: "{colors.ice}"
  input:
    backgroundColor: "{colors.row}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  timing-row-p1:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.ice}"
    rounded: "{rounded.square}"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
  live-pill:
    backgroundColor: "{colors.live-wash}"
    textColor: "{colors.sky}"
    padding: "calc(10 * 100vw / 2752) calc(20 * 100vw / 2752)"
  rail-link-current:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    height: "2.75rem"
  tag-solid:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
---

# Design System: Viltrum Live Timing

## Overview

**Creative North Star: "The Timing Tower"**

v.rustapi.cloud is a live timing screen for a race where the visitor drives the lap. The first viewport is a seven-segment lap clock that times a real `GET /api/v1/health` from the browser, a track map that splits the round trip into two sectors (Wire, and Inside Viltrum from the server's own logged handler time), and a compact tower of HttpArena places. Everything below is the classification and the pit wall: square timing rows, broadcast caps, numbers that are either measured on this server right now or linked to the board that published them.

The world is Night Halftone: a near-black ground, slightly lifted rows, ice-white type and numerals, sky blue for anything live, and an electric-blue fill reserved for what is fastest or what the visitor should press. The only texture is a halftone dot plate glowing behind the clock, masked to an ellipse. Depth comes from tonal rows and a blue glow on lit segments, never from cast shadows. One stylesheet (`static/sheet.css`) dresses the overview, the demo pages (login, items, users, account) and the /fast/ and /blog/ pages built in other repos.

Product truths that constrain the visuals: zero third-party dependencies (fonts, plate, logo and script are served by the binary from `static/`), same-origin assets only, live readings come from the running server through `/api/v1/stats`, and no number on the page is invented. Without JS every page is complete; JS only makes it live.

**Key Characteristics:**
- Seven-segment digits drawn in CSS, lit ice with a blue glow, unlit segments a ghost of ice.
- Archivo Narrow uppercase broadcast caps for every label, heading and table head.
- Electric-blue square cells mark P1 and the one primary action; sky marks live data.
- Overview sized in comp pixels (`--px`, 1/2752 of the viewport) so the first viewport holds the approved proportions; working pages size in rem.
- Halftone plate behind the clock as the single material; no imagery, no 3D.

## Colors

Five pinned colours and the tones derived from them: a cold night ground with ice type and two blues that each mean one thing.

### Primary
- **Electric Blue** (`electric-blue`): what is fastest and what to press. Fills P1 rows on the tower and the position cell of P1 rows on the Classification, the Run a lap button, primary buttons, the current demo rail link, solid tags, the spec-list square bullets, the fresh-row flash, text selection, and the glow around lit segments. Hover lifts to **Electric Blue Hi** (`electric-blue-hi`); a busy Run button sinks to **Electric Blue Disabled** (`electric-blue-disabled`).

### Secondary
- **Sky** (`sky`): live data and links. The pulse dot, the LIVE pill text, the rail fill and the marker's ring, the Wire sector bracket, lit track stages, reading values, request times in the feed, links, inline code, chart lines, focus outlines, current nav underline.

### Neutral
- **Ground** (`ground`): page background, theme colour, the knock-out behind sector labels.
- **Row** (`row`) and **Row Raised** (`row-raised`): input fields, rail links and their hover, blockquotes.
- **Panel** (`panel`): every framed surface: tower, boards, feed, listings, tables, charts, meta lists.
- **Ice** (`ice`): all primary type, lit segments, the marker dot, the Inside Viltrum bracket.
- **Ice Dim** (`ice-dim`): table heads, captions, conditions, footnotes, the licence line.
- **Rule** (`rule`): panel borders and section rules. **Divider** (`divider`): hairlines between rows inside a panel. **Bar Rule** (`bar-rule`): the thick line under the top bar and over the foot. **Rail** (`rail`): the unfilled track line.
- **Live Wash** (`live-wash`): the LIVE pill and quiet-button hover.
- **Muted** (`muted`): placeholders and locked rail links only.
- **Unlit** (`unlit`): off segments and the off decimal point; just visible enough to show the digit's frame.

### Named Rules
**The Two Blues Rule.** Electric blue means fastest or press here; sky means live or linked. A blue that means neither does not belong on the page.

**The Night Halftone Rule.** No colour outside this family: no green, red, amber or magenta, not even for sectors, deltas or status. The comp's green and magenta sectors became sky and ice at build.

## Typography

**Display Font:** Archivo Narrow (with Arial Narrow, Roboto Condensed)
**Body Font:** Archivo (with system-ui)
**Label/Mono Font:** Archivo Narrow for labels; the system monospace stack for code and the request feed

**Character:** Condensed broadcast caps over a plain grotesque; the narrow face carries the timing-screen voice, the body face stays out of its way. Both are served from `static/fonts/` as variable woff2. Body sets `tabular-nums` so every column of numbers lines up.

### Hierarchy
- **Display** (500, 109 comp px, 0.78): the LAST LAP label beside the clock. The unit beside the digits is heavier (700, 150 comp px) with a blue text glow.
- **Headline** (500, 58 comp px, 1, uppercase): section heads (Classification, Live timing, Under the hood). The overview's VILTRUM title is 76 comp px. Working pages use 600, clamp(2rem, 4vw, 3.25rem).
- **Title** (500, 44 comp px, 1.1, uppercase): sub-heads beside code listings.
- **Body** (400, 32 comp px, 1.55): overview prose, capped at 62ch. The pitch line uses the narrow face at 34 comp px, 1.3. Articles on /blog/ use 1.0625rem, 1.7, max 68ch.
- **Label** (500, 26–32 comp px, uppercase): nav, tower, boards, track ends and stages, captions. Working pages use 0.8125rem.
- **Digits**: not a font. Each digit is seven CSS segments (see Components).

### Named Rules
**The Broadcast Caps Rule.** Labels, heads, buttons and table heads are Archivo Narrow uppercase; prose, table cells with sentences, and code are not.

**The Micro Rule.** Units keep their case. Any element that holds a duration sets `text-transform: none` (the sector values, board cells with code), because "µs" uppercased reads as "MS".

## Layout

The overview is one centred column, 69.1vw wide (`--col-w`), and every overview measure is written in comp pixels: `--px` is `100vw / 2752`, the width of the approved comp, so the first viewport keeps its measured proportions at any desktop width. Rhythm in comp px: 22–28 inside a block, 62–80 between blocks, 110 before a section head, 140 before the foot.

The first viewport stacks: top bar (140), lap clock with halftone behind it, Run a lap, the track map, then a two-column intro (pitch and install line, and the 496-wide tower). Classification starts at the fold. Below, sections alternate full-width boards with `pair` rows (prose 0.85fr, code listing 1.15fr) and a two-column live grid (readings, request feed).

Working pages (demo, /fast/, /blog/) use the same column and ground at reading sizes in rem: the demo is a 14rem index rail plus main area; /fast/ a two-column chart grid; /blog/ a 68ch article.

**Responsive.** Under 1100px `--px` is fixed at 0.5px, the column becomes `100vw - 48px` and the tower column 300px. Under 760px the column is `100vw - 32px`, body is 16px, the clock scales on its own `--px` of 0.4px with the label stacked above the digits, the track uses 0.5px with sector names set over their values, the tower hides (the full Classification follows), every grid goes to one column, the demo rail turns into a row of tabs, and optional table columns drop.

## Elevation & Depth

Flat tonal layering. Ground, then panel and row tones a step lighter, separated by rule-coloured borders; nothing casts a shadow. The one luminous effect is light, not elevation: lit segments, the lit decimal point and the lap unit glow electric blue, and the rail marker carries a sky ring and halo.

### Shadow Vocabulary
- **Segment glow** (`filter: drop-shadow(0 0 calc(12 * var(--px)) rgba(31,63,255,1)) drop-shadow(0 0 calc(44 * var(--px)) rgba(31,63,255,.75))`): lit segments and the lit decimal point only. The shape is clipped on `::before` so the filter on the segment itself is not clipped away.
- **Unit glow** (`text-shadow: 0 0 calc(10 * var(--px)) rgba(31,63,255,.9), 0 0 calc(34 * var(--px)) rgba(31,63,255,.55)`): the ms / s unit.
- **Marker halo** (`box-shadow: 0 0 0 calc(7 * var(--px)) #47c6ff, 0 0 calc(30 * var(--px)) #47c6ff`): the car on the rail.
- **Quiet outline** (`box-shadow: inset 0 0 0 1px #1f2e40`): quiet buttons, row buttons, outlined tags.

### Named Rules
**The Lit Not Lifted Rule.** Glow is for things that are switched on (segments, the marker). Panels and buttons never get a shadow.

## Shapes

Square timing geometry. P1 cells, rows and the spec-list bullets are hard squares; panels round only slightly (6 comp px on the overview, 4px on working pages), controls 3px (4 comp px on the overview), badges 2px. Round shapes are reserved for live things: the pulse dot and the marker. Segments are hexagonal bars cut with `clip-path` (horizontal bars pointed at both ends, vertical bars pointed top and bottom). Track sectors are open brackets: three-sided outlines with the label knocked out of the top edge on the ground colour. Track stages are the inverse: open at the top, closed below.

The halftone plate (`static/halftone.png`, a 240x150 patch of the approved comp mirror-tiled to 480x300, 48 colours, provenance in its tEXt chunk) tiles at 480 comp px behind the clock, masked by a radial ellipse (66% by 78% at 50% 46%, solid to 42%).

## Components

### Lap Clock (signature)
The hero. LAST LAP in display caps, then three seven-segment digits with a decimal point, then the unit.
- **Digit anatomy:** `.seg-d` is 146x240 comp px holding seven `<i>` segments `a`–`g` (28 comp px thick); `data-v` on the digit selects which segments light (`0`–`9`, and `-` for the middle bar only). Off segments show `unlit`, lit ones `ice` with the segment glow; colour changes over 0.14s ease-out.
- **Decimal point:** `.seg-dp`, 32 comp px square; `.on` lights it.
- **Hooks:** `#seg` holds the digits and carries the accessible label ("Last lap 2.41 milliseconds"); `#seg-unit` is the unit. JS rebuilds `#seg` on every lap. Values under 10 ms print two decimals, under 100 one, under 1000 none; at a second or more the unit becomes `s`. Before the first lap the clock shows three dashes.

### Run a Lap Button
- **Shape:** 630x100 comp px, 4 comp px corners, centred under the clock.
- **Color:** electric blue fill, ice caps at 70 comp px; hover electric blue hi over 0.18s; while timing it reads "Timing", is disabled, and sinks to electric blue disabled with a progress cursor.
- **Hook:** `#send`, rendered `hidden` and revealed by JS. One lap runs automatically 900ms after load.

### Track Map
Client, rail, Client. The rail (`#rail`) carries a dark line, a sky fill and the ice marker, all positioned by one custom property `--at` (0% to 100%).
- **Sectors:** two brackets above the rail: Wire (sky, 13.3% to 57.9%) with value `#s-wire`, Inside Viltrum (ice, 57.9% to 90.3%) with value `#s-in`. Values print as "-.-- ms" until measured. Inside Viltrum is the handler time the server logged for this exact request (newest `/api/v1/health` row in `/api/v1/stats` past the last seen sequence); Wire is the round trip minus that. If the server time is missing or larger than the round trip, both stay dashed.
- **Stages:** `#path` lists Accept, Parse, Route, Handler, Write under the rail; `li.on` lights a stage sky as the marker passes it.
- **Motion:** the marker runs only after the response is back, over 720ms with an ease-out cubic (`1 - (1 - k)^3`) on requestAnimationFrame; the clock and sectors print when it arrives. Under reduced motion `--at` jumps to 100% and values print at once.

### Timing Tower and Classification Board
- **Tower:** a panel of six rows (position, test, field size); 41 comp px rows on divider hairlines. P1 rows fill electric blue edge to edge, square.
- **Board:** the full Classification in a panel; uppercase narrow cells, ice-dim heads over a 3 comp px rule; only the position cell of a P1 row fills electric blue. Every row links its HttpArena board. The same board style carries the Spec sheet and Get it tables with sentence-case Archivo cells.

### Live Readings and Request Feed
- **Readings:** a ruled table: uppercase label, sky value (38 comp px), ice-dim condition. Values bound to the server carry `data-live` (`requests`, `uptime` with `data-s` seed seconds, `rss`, `store`); JS polls `/api/v1/stats` (every 3s with the feed present, else 5s, paused while hidden) and ticks uptime every second.
- **Feed:** a panel headed by the pulse; `#wire-rows` lists method, route, status, time in mono, newest first, each with `data-seq`. Rows the page has not shown yet flash electric blue fading to transparent over 1.6s (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Pulse:** a 14 comp px sky dot (7px on working pages). Each fresh reading restarts its beat: from ice at 1.7x scale back to sky over 0.9s on the same curve.

### Buttons (working pages)
- **Shape:** 3px corners, 2.75rem minimum height (2.25rem small, 2rem row buttons).
- **Primary:** electric blue, ice uppercase narrow 1.0625rem; hover electric blue hi over 0.15s; disabled at 60% opacity.
- **Quiet / Row:** transparent with a 1px inset rule outline, sky text; hover live wash with ice text.
- **Overview small (Copy):** electric blue, 30 comp px caps. Text links styled as buttons (Open the live dashboard) are sky, underlined, uppercase.

### Inputs / Fields
- **Style:** row fill, 1px rule border, 3px corners, 2.75rem tall; the label above in ice-dim uppercase narrow.
- **Focus:** 2px sky outline, border turns sky.

### Navigation
- **Top bar:** 140 comp px, bar-rule line below. Logo and VILTRUM in 64 comp px caps, then the LIVE pill (pulse, "LIVE · Revision x.y.z" on live wash), then nav right-aligned: Overview, Performance, Demo, Notes, GitHub in 32 comp px caps. Hover sky; current page sky with a 3 comp px sky underline. Under 760px the bar wraps and the nav scrolls sideways at 14px.
- **Demo rail:** numbered rail links on row fill, current one electric blue; locked links in muted on the sign-in page.
- **Foot:** bar-rule line above; "Viltrum · page · Revision" in caps, outside links, licence right in ice-dim.

## Do's and Don'ts

### Do:
- **Do** size anything in the overview's first viewport in comp pixels (`calc(N * var(--px))`) and anything on a working page in rem.
- **Do** keep electric blue for P1 cells, the primary action and the current location, filled edge to edge with square corners.
- **Do** show only numbers measured on this server (the lap, the sectors, `data-live` readings) or published elsewhere with a link, a method and a date.
- **Do** set `text-transform: none` on any element that prints µs.
- **Do** render the page complete without JS: dashes in the clock and sectors, server-rendered readings and feed; JS reveals Run a lap and Copy.
- **Do** let reduced motion skip the marker run and print values directly; the global rule cuts every animation and transition to 0.01ms.
- **Do** serve every asset from the binary (`/static/`): fonts, plate, logo, script.

### Don't:
- **Don't** use a colour outside the Night Halftone family, including status greens and reds.
- **Don't** add 3D models or WebGL scenes; the halftone plate behind the clock is the only material.
- **Don't** invent metrics, placeholder numbers, customer logos or adoption counts.
- **Don't** uppercase "µs".
- **Don't** set digits on the clock with a font; extend the segment shapes.
- **Don't** give panels or buttons a drop shadow; glow belongs to lit things.
- **Don't** load anything from another origin (no font CDN, no analytics, no third-party script).
