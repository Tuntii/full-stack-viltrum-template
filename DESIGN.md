---
name: Viltrum demo and full-stack template
description: A request's trip through Viltrum, signed like a transit line, in the logo's graphite and white on a soft field.
colors:
  signage-black: "#141518"
  field-white: "#ffffff"
  platform-gray: "#555555"
  night-gray: "#a3a3a3"
  hairline: "#d6d6d6"
  wash: "#f2f2f2"
  soft-field: "#f2f3f5"
  card-line: "#dfe1e5"
  control-line: "#b9bcc2"
  graphite-line: "#2a2c31"
typography:
  display:
    fontFamily: "Segoe UI Variable Display, SF Pro Display, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, min(6vw, 9.5vh), 7.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  station:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  column-head:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
  mono:
    fontFamily: "ui-monospace, SF Mono, Cascadia Mono, Menlo, Consolas, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  none: "0"
  sm: "8px"
  md: "12px"
  pill: "999px"
  disc: "50%"
spacing:
  xxs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.75rem"
  xxl: "2rem"
  gutter: "clamp(1rem, 4vw, 4rem)"
  rail: "15rem"
components:
  plate:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  plate-hover:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
  plate-quiet:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  plate-quiet-hover:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.field-white}"
  plate-on-black:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  plate-disabled:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.platform-gray}"
  row-button:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
    rounded: "{rounded.none}"
    padding: "0 0.875rem"
    height: "2.25rem"
  row-button-hover:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.field-white}"
  input:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
    rounded: "{rounded.none}"
    padding: "0 0.75rem"
    height: "3rem"
  field-label:
    typography: "{typography.label}"
  tag:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.signage-black}"
    rounded: "{rounded.none}"
    padding: "0 0.5rem"
  tag-solid:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.none}"
    padding: "0 0.5rem"
  rail-link:
    textColor: "{colors.night-gray}"
    padding: "0 0.5rem"
    height: "2.75rem"
  rail-link-current:
    textColor: "{colors.field-white}"
  flash:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.field-white}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  departure-strip:
    backgroundColor: "{colors.signage-black}"
    textColor: "{colors.night-gray}"
    padding: "1rem clamp(1rem, 4vw, 4rem)"
  stop:
    backgroundColor: "{colors.field-white}"
    rounded: "{rounded.disc}"
    size: "2.25rem"
---

# Design System: Viltrum demo and full-stack template

## Overview

**Creative North Star: "The Transit Line"**

Every surface is signage for a request's trip through Viltrum. Graphite bands and a graphite rail carry the identity the way a station sign does; a soft gray field holds white cards where the reading and the work happen. The logo's disc-and-V is the system's bullet: a filled white disc means "here", an outlined disc means "elsewhere", a barred disc means "closed". A single 6px black rule is the line itself; it runs across the landing's first viewport, then turns and runs down the left edge past every section, which are its stops.

The palette is the logo's, nothing more: a soft graphite black, white, a soft gray field, and grays that only rule lines and step text down. Type is the platform's own UI face (Segoe UI, SF), semibold and tight for headings, with monospace reserved for code and measured values. Every number on the page is a live reading from the process serving it, and the landing's hero is never empty: beside the headline, a graphite panel lists the requests this server just answered and the microseconds each took inside it. There are no shadows, gradients, hosted fonts, images other than the logo, or color of any kind. The pages are live, not printed: a train runs the line on a timetable with real requests, and the readings refresh while you watch. The black and white palette, the system font stack, and the zero hosted-asset rule are user-pinned decisions, not defaults.

**Key Characteristics:**
- Monochrome: graphite black #141518 and white #fff, grays for rules and secondary text only. Pure #000 read as a void on screen; the graphite keeps the logo's weight without it.
- Rounded where hands touch: 8px on plates, inputs, the clone box, row buttons and the flash; 12px on cards, panels and code blocks; tags are pills. The discs stay the logo's.
- 1px hairlines for structure, rows and control edges; 2px on plates and the clone box; 6px graphite for the line, which is the one heavy stroke on the page.
- Interaction is inversion: graphite becomes white and white becomes graphite.
- The platform UI face at 600 with gentle negative tracking for headings, 500 for labels and controls; hierarchy comes from size, not weight. Mono for code and live values.
- Softened on the user's word (2026-10-23): the first version's pure white field, 2px rules everywhere, square corners and 800 headings read as harsh and empty.
- Polished on the user's word (2026-10-31): headings to 600 and labels to 500, sentence-case table heads, no trailing periods on headings, every space on a 4px grid, one easing curve.

## Colors

Two signage values and a short gray ladder; color is never used.

### Primary
- **Signage Black** (`signage-black`): bands, the dashboard rail, plates, the departure strip, code blocks, the line, plate edges, body text, and the focus outline on white.

### Neutral
- **Soft Field** (`soft-field`): the page background on every screen; cards and panels sit on it.
- **Card Line** (`card-line`): hairlines between sections, under the dashboard bar, under table heads.
- **Control Line** (`control-line`): the 1px edge of inputs and row buttons at rest; focus darkens it to graphite.
- **Graphite Line** (`graphite-line`): hairlines on graphite (request log rows, the top of the phone's bottom bar).
- **Field White** (`field-white`): cards (tables, composer, spec list, account details), inputs, inverted plates on black, text on black, the focus outline on black, the filled "you are here" disc.
- **Platform Gray** (`platform-gray`): secondary text on white (notes, section prose, descriptions, counts, placeholders, empty states). 7.4:1 on white.
- **Night Gray** (`night-gray`): secondary text on black (inactive rail links, strip labels, footer text). 8.6:1 on black.
- **Hairline** (`hairline`): 1px row dividers in tables and definition lists; the border of a disabled plate. Never text.
- **Wash** (`wash`): the fill of a disabled (in-progress) plate. Nothing else.

### Named Rules
**The Logo Palette Rule.** Black and white are the identity; grays only rule lines or step text down. No hue, no gradient, no tint enters the system.

**The Inversion Rule.** A state change swaps black and white (hover, current, selected, solid tag). There is no third "accent" state color.

## Typography

**Display Font:** Segoe UI Variable Display or SF Pro Display where present, else the platform UI face (system-ui)
**Body Font:** system-ui (Segoe UI on Windows, SF on Apple, Roboto or the desktop face on Linux), then Helvetica Neue and Arial
**Label/Mono Font:** ui-monospace (with SF Mono, Cascadia Mono, Menlo, Consolas, monospace)

**Character:** The platform's own UI face carries everything: semibold and tight at headline size, plain at reading size. It replaced a Helvetica-first stack that fell back to Arial on Windows and read as cheap. Mono marks what the machine says: code, commands, ids, and measured values, always with tabular figures.

### Hierarchy
- **Display** (600, clamp 2.25rem to 6rem by the smaller of 4.6vw and 8vh, line-height 1, -0.035em, max 13em): the landing headline only; one per page. Sizing by height too keeps the first viewport whole on short laptops and lets it grow on tall screens.
- **Headline** (600, clamp 1.875rem to 3rem, 1.1, -0.035em): landing section titles, one shouting phrase per section.
- **Title** (600, 2.25rem, 1.1, -0.03em): the dashboard page title in the top bar.
- **Station** (600, 1.5rem, 1.1, -0.02em): station names on the line.
- **Brand** (600, 1.375rem; 2rem in the landing band; -0.02em): the wordmark beside the logo.
- **Lede** (400, clamp 1.125rem to 1.375rem, 1.45): one sentence under the display line, max 44rem.
- **Body** (400, 1rem, 1.5): prose, max about 34rem to 40rem per column.
- **Label** (500, 0.875rem): field labels above inputs, rail links, row buttons, tags, spec terms.
- **Column head** (500, 0.875rem, sentence case, platform gray): table header cells only.
- **Mono** (400, 0.9em inline, 0.9375rem in blocks, 1.6 in code blocks, tabular figures): code, commands, ids, live readings (500 in the strip and the round-trip result). Durations read in µs under a millisecond and in ms with one decimal above it, on the server and in live.js alike.

### Named Rules
**The Machine Voice Rule.** Mono appears only where the text is code or a measured value. Prose, labels, and headings are always the grotesk.

**The Bundled Type Rule.** Fonts come from the operating system. The binary serves no font files and the page loads none from anywhere else; the stack names each platform's best UI face instead.

## Layout

The landing's first viewport is a fixed sequence filling `100svh` below the band: the hero (from 1100px two columns, 1.15fr and 0.85fr: headline, lede, the action pair and a note beside the live request log; under 1100px the log follows the copy), the route (title row with the "Send a request" plate, then the line of five stations in a five-column grid), and the departure strip pinned to the bottom edge. Below the fold the line becomes a 6px left border, inset by the gutter; each section sits on it with a stop disc on the rule, a two-column grid (text up to 22rem, then code or a spec list), and a hairline between sections. The stop disc belongs to the section's heading, level with its first line. Seven stops, in order: a server in one file, routes and middleware, what the core does, WebSocket, tests without a socket, deploy, and this demo; every code sample on them compiles against the Viltrum version the demo serves. On screens at least 901px wide and 760px tall each stop fills the screen (`min-height: 100svh`, content centered, text up to 28rem) and the page snaps from stop to stop (`scroll-snap-type: y mandatory`, the band and each section snap to their start, the footer to its end); smaller screens scroll freely, since a stop may not fit.

The dashboard is a two-column grid: a 15rem sticky black rail and the work column (top bar with a hairline bottom rule, then the pane). Content in the pane stacks with a 1.75rem gap.

Horizontal padding is always the gutter: `clamp(1rem, 4vw, 4rem)` on small screens, widening to center a 96rem column on wide ones (`calc((100% - 96rem) / 2)`, measured against each element's own container, so the dashboard's work area centers inside itself), and never less than the notch's safe-area inset. Black bands and strips still run edge to edge; only their content is held to the column. Every space sits on a 4px grid; the rhythm steps through 0.25, 0.5, 0.75, 1, 1.25, 1.75, and 2rem; section padding scales with viewport height (`clamp(3rem, 8vh, 5.5rem)` top). From 1800px the root size steps to 18px and from 2400px to 20px, so the sign grows with the room.

Responsive (content-driven):
- **1100px:** the rail narrows to 12rem.
- **900px:** two-column sections and the sign-in collapse to one column; the locked table preview is hidden.
- **760px (phone):** the band shrinks to 4.5rem and drops its nav (Docs stays in the footer); the line turns vertical (rule on the left, stops in a 2.25rem column, no rider). The dashboard rail splits: brand and sign-out stay on top, and the page stops move to a fixed black bar along the bottom edge (disc over label, 4rem tall, above the home indicator).
- **480px:** plates take the full width and the band plate shortens to "Dashboard"; the spec list reads term over description.
- **Short screens (under 560px tall, wider than 760px):** the band compacts to 4.5rem and the rail scrolls with the page.
- **By container, not viewport:** the item composer keeps one row while the pane is at least 44rem; under 34rem each table row becomes a stacked entry (id beside the title, details under it labeled from `data-label`, the row action on the right). Every column stays.
- **Touch (`pointer: coarse`):** every control reaches 44px; a press inverts a plate the way hover does for a mouse. Hover styles apply only under `hover: hover`, so a tapped plate never stays inverted.
- **Print:** no black fields. Bands, the rail, the strip and code blocks print as ink rules on paper, and the logo inverts. Plates, forms, the rail nav and row actions are dropped. Links print their URLs, and table rows never split across pages.

## Elevation & Depth

Flat. There are no drop shadows and no tonal layering; depth is figure and ground, black on white or white on black. The only `box-shadow` in the system is a structural signage stripe, not elevation: bands and the rail carry a 6px black top border with a 2px white inset line under it, the double rule of a station sign.

### Named Rules
**The Flat Sign Rule.** Nothing lifts, glows, or casts. Hierarchy comes from inversion, weight, the white card on the soft field, and hairlines.

## Shapes

Rectangles are rounded by role: 8px (`radius-sm`) on what a hand touches (plates, inputs, the clone box, row buttons, the flash), 12px (`radius`) on what holds content (cards, the request log, code blocks), full pills on tags. Discs are the logo's: stop discs on the line and section rules (2.25rem with a 6px black border), rail bullets (1rem with a 3px border), and the rider (a black disc with a white core). A disc with a diagonal 3px bar through it means a closed or locked destination.

Borders come in three weights: 1px for rows, inputs and row buttons (control line at rest, graphite on focus); 2px graphite on plates and the clone box; 6px graphite for the line.

### Named Rules
**The Two Radii Rule.** 8px for controls, 12px for containers, pills for tags, discs for the logo's vocabulary. No other corner.

## Components

### Buttons (plates)
A plate is a sign: solid, one action.
- **Shape:** 8px corners, 2px graphite border, minimum height 3rem, padding 0 1.25rem, weight 500 at 1.0625rem.
- **Primary:** black plate with white text. A trailing inline SVG arrow (20px viewBox, 2.5 stroke) marks plates that go somewhere.
- **Hover / Focus:** inverts to white with black text over 120ms on the system's one curve, cubic-bezier(0.16, 1, 0.3, 1); the arrow slides 3px right. Focus is a 3px solid outline, offset 2px, black on white and white on black.
- **Quiet:** white plate with black border for a secondary action on white ("Send a request"); inverts to black on hover.
- **On black:** inside a band or the rail, the plate is white and inverts to black on hover.
- **Disabled:** wash fill, platform-gray text, hairline border, progress cursor; used while a request is in flight.
- **Row button:** the compact plate for table rows (2.25rem tall, 0.875rem text, white with black border, inverts on hover).

### Chips (tags)
- **Style:** inline pill, 1px graphite border, 0.8125rem weight 500, padding 0.125rem 0.5rem.
- **State:** outlined for the ordinary value ("user"), solid black with white text for the elevated one ("superuser").

### Inputs / Fields
- **Style:** white field, 1px control-line border, 8px corners, minimum height 3rem, padding 0 0.75rem, inherited type; placeholder in platform gray. A field is a label (0.875rem, 500) stacked 0.5rem above its input.
- **Focus:** the global 3px black outline with zero offset, so it thickens the border.

### Navigation
- **Band (landing):** a 6.5rem black band with the signage stripe, brand at 2rem with a 3.5rem logo, text links in weight 500 underlined only on hover, and a white plate at the end.
- **Rail (dashboard):** a sticky 15rem black column. Each link is a 2.25rem row (2.75rem on touch) with a 1rem outlined disc and a 1rem label at 500 in night gray; the current page has a filled white disc and white text; a locked page shows a barred disc and a not-allowed cursor. The foot sits under a 1px graphite-line rule and holds the live status, the signed-in email and a full-width white plate. Under 760px the links become a fixed bottom bar of three stops (see Layout).

### The Line (signature)
Five stations on a 6px black rule, each an outlined stop disc, a station name, and a one-line platform-gray description. "Send a request" fetches the health endpoint; a black rider disc with a white core travels the rule in 900ms linear while each stop fills black as the rider reaches it, then the measured round trip prints in mono at the terminus. The train also runs by itself: about a second after load, then every 7s while the tab is visible, each run a real request. It waits at the terminus for about 3s, then departs (fades 1.5rem past Write) while the stops it lit fade back to outline. Only a press shows the plate as busy and announces the result; the timetable runs quietly. With reduced motion there is no ride: the stops fill at once and stay.

### Live readings
The departure strip opens with a **Live** mark: a 0.625rem white disc at 55% that beats (scales from 1.9 and flashes to full) each time a fresh reading lands. The pages poll `GET /api/v1/stats` every 5s while visible. The uptime reads as a departure clock (H:MM:SS) and ticks every second between polls, and "requests served" counts every request since start, across all workers. The dashboard rail carries the same pulse and readings in a 0.8125rem status line above the signed-in email; it is hidden on phones. Values are server-rendered first, so the pages are complete without JavaScript.

### Request log
The hero's second column: a graphite card (12px radius) titled "Requests on this server" with the live pulse, noting that times are measured inside the server. Rows are mono with tabular figures: method (500), route, status, and the time inside the server, newest on top, nine at most (five on phones, where the status column drops). New rows slide in over 420ms. Routes are public, so ids become `:id`, unmatched paths read "(no route)", and the pages' own `/api/v1/stats` polling is left out; the train's health requests are in it, so each run of the line appears as a row.

### Departure Strip
A black band across the bottom of the first viewport: night-gray labels with white mono values (a two-column board on phones), all read from the running process. Values are live or absent, never sample data.

### Tables and spec lists
Header row in column-head type over a hairline; body rows divided by 1px hairlines and centered on one line; ids in mono; titles at 500; descriptions in platform gray. Definition lists (the landing spec, account details) sit on a white card: hairline rows, 0.75rem row padding, terms at 500.

### Code blocks and the clone box
Code blocks are black panels with white mono at 0.9375rem, padding 1.5rem, and inverted selection. The clone box is a 2px black outline holding the command in mono and a joined "Copy" button separated by a 2px black rule; the button inverts on hover.

### Flash
A black bar of white text at 500, 8px corners, minimum height 2.75rem, shown only when there is a message.

## Do's and Don'ts

### Do:
- **Do** invert black and white for every state change; hover, current, and selected share one move.
- **Do** use 2px graphite borders for plates, 1px for rows, inputs and row buttons, and 6px only for the line.
- **Do** round by role (8px controls, 12px containers, pills for tags); use the disc only for stops, bullets, and the logo.
- **Do** set mono only for code, commands, ids, and measured values, with tabular figures.
- **Do** show the 3px focus outline in the opposite color of its ground.
- **Do** mark destinations with the logo's disc grammar: filled is here, outlined is elsewhere, barred is closed.
- **Do** show only live readings from the process in strips and counters.

### Don't:
- **Don't** introduce any hue, tint, or gradient; the palette is the logo's black and white.
- **Don't** add drop shadows or lifted surfaces; the only box-shadow is the band's inset signage stripe.
- **Don't** load fonts, images, icon sets, or scripts from anywhere but the binary; type comes from the system stack and icons are inline SVG.
- **Don't** add a third radius or round everything into pills.
- **Don't** use 700 or heavier, uppercase tracked labels, or trailing periods on headings.
- **Don't** use hairline gray for text, or platform gray on black (use night gray there).
