---
name: Viltrum datasheet set
description: v.rustapi.cloud documents Viltrum as a part, a component datasheet set in black print on white paper.
colors:
  ink: "#111111"
  ink-secondary: "#4a4a4a"
  paper: "#ffffff"
  shade: "#ececec"
  hairline: "#c4c4c4"
typography:
  display:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 7.2vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  description:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.3vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.15
  title:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  table:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  caption:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Archivo Narrow, Arial Narrow, Roboto Condensed, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
  footnote:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
  code:
    fontFamily: "ui-monospace, Cascadia Mono, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  page: "86rem"
  measure: "68ch"
  cell: "0.5rem 0.75rem"
  sm: "0.75rem"
  md: "1.5rem"
  lg: "2.5rem"
  section: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-quiet-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-small:
    padding: "0 0.75rem"
    height: "2.25rem"
  row-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.625rem"
    height: "2rem"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 0.75rem"
    height: "2.5rem"
  rail-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 0.75rem"
    height: "2.75rem"
  table-head:
    backgroundColor: "{colors.shade}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "{spacing.cell}"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.125rem 0.5rem"
  tag-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  flash:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0.625rem 0.875rem"
  evaluate-box:
    backgroundColor: "{colors.paper}"
    padding: "1.125rem"
---

# Design System: Viltrum datasheet set

## Overview

**Creative North Star: "The Component Datasheet"**

Viltrum is documented the way a chip vendor documents a part. Every page of v.rustapi.cloud is one document of a set: the Datasheet (`/`), Performance characteristics (`/fast/`), Application notes (`/blog/`) and the Evaluation kit (`/login`, `/items`, `/users`, `/account`). All of them link one stylesheet, `/static/sheet.css`, served by this binary, and every byte (fonts included) comes from the same origin. The sheet is white, the print is black, and the structure is carried by ruled lines, numbered sections and captioned tables, never by color, boxes with shadows, or decoration.

Density is a reference document's density: compact tables with tabular figures, short captions that a reader can cite ("Table 2", "Figure 1", "Section 9"), test conditions as superscript footnotes, and prose held to a 68ch measure. The pages are light only. State is shown by inverting black and white, and anything that moves snaps rather than fades.

Numbers on these pages are readings, not claims. A table shows a measured spread (typ/max) only where one exists; the landing's live readings are single values, so their tables are Value + Conditions. Raster figures (the link cards, the chart card) are drawn from code in the same black and white, with the same type.

**Key Characteristics:**
- Two inks only: black print (#111111) on white paper (#ffffff); gray for secondary text and hairlines, never a hue.
- Archivo Narrow names things (part number, section heads, captions, table heads, nav, buttons); Archivo carries prose and cells; mono only in code.
- Ruled structure: 2px black rules open and frame, 1px black rules divide, light gray hairlines separate table rows.
- Square corners and no shadows, anywhere.
- Every page opens with the same title block (doc head) and closes with the same page foot naming the document and its revision.
- State change inverts black and white.

## Colors

A strict monochrome: ink and paper, with two grays that only ever play supporting roles.

### Primary
- **Ink** (#111111): All primary text, every rule and frame, filled buttons, the current item in the doc nav and the kit index, the Figure 1 stage being inked, the flash message, the selection highlight, the focus ring, form accent and caret. Near black rather than pure black, so large type sits softly on white.

### Neutral
- **Paper** (#ffffff): The page, quiet buttons, inputs, and the text on any inverted (ink) surface.
- **Secondary Ink** (#4a4a4a): Secondary text only: the lede, footnotes, table conditions columns, descriptions, notes under actions, the license line, locked kit pages, input placeholders. About 8.9:1 on Paper and 7.6:1 on Shade, so it stays AA at the smallest sizes used.
- **Shade** (#ececec): The background of table head rows and definition-list terms, inline `code`, and the scrollbar track. Never a panel or card background.
- **Hairline** (#c4c4c4): The 1px separator between table body rows, log rows and kit index links, and the chart grid. Never used for text.

### Named Rules
**The Two Inks Rule.** Nothing on the set has a hue: not links, not states, not charts, not the link cards. If a new element needs emphasis, it gets weight, size, a rule or an inversion.

**The Inversion Rule.** A state is shown by swapping ink and paper: the current document in the doc nav, the current kit page, button hover, the Figure 1 stage the request has reached, a freshly logged request, the live pulse square, a solid tag, the flash message.

## Typography

**Display Font:** Archivo Narrow (with Arial Narrow, Roboto Condensed, then Archivo)
**Body Font:** Archivo (with system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Label/Mono Font:** ui-monospace (Cascadia Mono, SF Mono, Menlo, Consolas), in code only

**Character:** A condensed grotesque for names and an even-width grotesque for reading, the pairing of a printed component datasheet. Both are variable woff2 (latin subset) self-hosted in `static/fonts/`, `font-display: swap`; the narrow face is preloaded on pages whose first view leads with it.

### Hierarchy
- **Display** (600, clamp(3.25rem, 7.2vw, 6rem), 0.88): The part number "Viltrum" in the landing's title block. Once per site.
- **Headline** (600, clamp(2.5rem, 5vw, 4rem), 0.95): The document title of `/fast/` and `/blog/`; an application note's title steps down to clamp(2.25rem, 4.6vw, 3.75rem). The kit's page title is a fixed 2rem.
- **Description** (500, clamp(1.375rem, 2.3vw, 2rem), 1.15): The part's one-line description under the part number.
- **Title** (600, 1.5rem, 1.1; 1.3125rem under 760px): Numbered section heads ("5 Electrical characteristics") and article h2.
- **Subtitle** (600, 1.1875rem): Numbered subsection heads ("6.2 ...") and the first page's column heads.
- **Body** (400, 1rem, 1.55): Prose, max 68ch. Articles read at 1.0625rem / 1.65.
- **Table** (400, 0.9375rem, 1.4, tabular figures): Table cells; numeric columns right-aligned and never wrapped.
- **Caption** (600, 0.9375rem, 1.3, Narrow): "Table 2. ...", "Figure 1. ...", "Example 3. ...", the "Evaluate it" box title, and button text at 1.0625rem.
- **Label** (600, 0.875rem, 1.25, Narrow): Table head cells, field labels, tags, row buttons, the page foot.
- **Footnote** (400, 0.8125rem, 1.45, Secondary Ink): Test conditions and sources, keyed by superscript (1), (2).
- **Code** (mono, 0.8125rem, 1.6): Listings in a 1px black frame; inline `code` at 0.875em on Shade.

### Named Rules
**The Narrow Names Rule.** Archivo Narrow names things (part number, document titles, section heads, captions, table heads, nav, buttons, tags, the page foot). Archivo is for sentences and cell values. Mono appears only where the text is code.

**The Citable Number Rule.** Section heads carry their number in a fixed-width slot (2.25rem, tabular), and every table, figure and listing carries a numbered caption in sentence case. Captions are never uppercase or tracked open.

## Layout

One sheet, `max-width: 86rem`, centered, with a fluid gutter of clamp(1rem, 3vw, 2.5rem). The doc head and page foot rules run edge to edge while their content aligns with the sheet's edge (`--edge`). Sections open with a 2px ink rule, 3.5rem above (2.75rem under 760px) and 1.25rem below.

- **Datasheet first page (`/`):** a title block (part number and description, the lede, and the framed "Evaluate it" box at the right holding the actions), then four columns under one 2px rule: 1 Features, 2 Applications, 3 Description with the Device information table, and Figure 1. Columns are divided by 1px ink rules. Further sections alternate prose and a listing or figure in a 0.9fr / 1.1fr pair.
- **Evaluation kit:** a 13.5rem index column (kit pages, live status, who is signed in, Sign out) with a 1px ink rule to its right, and the main column with a page bar (title, count, the matching API route) closed by a 2px rule.
- **Performance and Application notes:** an intro block, then numbered sections; charts in two columns.

**Breakpoints:** at 1100px the first page goes to two columns and pairs stack; at 760px everything is one column, the doc nav becomes a full-bleed horizontally scrolling strip, the kit index becomes a top band with the kit pages as equal tabs, and optional table columns (`.opt`) hide; at 480px the doc nav drops Docs (it stays in the page foot) so no nav item is ever clipped.

**Spacing rhythm:** table cells 0.5rem / 0.75rem; component gaps 0.75rem; block gaps 1.5rem; between pairs and major blocks 2.5rem; section top 3.5rem; page foot 4rem below content.

## Elevation & Depth

The set is flat. There are no shadows, no blur, no layered surfaces. Depth is replaced by line weight and inversion: a 2px ink rule says "a document, a section or a table starts here", a 1px ink rule divides inside it, a hairline separates rows, and an ink fill marks the current or active thing.

### Named Rules
**The Rule Weights Rule.** 2px ink: doc head bottom, page foot top, section heads, table top and bottom, the Evaluate box, the log, the empty state. 1px ink: column dividers, the kit index edge, controls, listings, figures, blockquotes, table head underline. 1px Hairline: between body rows only. No other weights.

**The No Shadow Rule.** No `box-shadow` or `filter: drop-shadow` on any surface, including the link cards.

## Shapes

Every corner is square (0px): buttons, inputs, tags, listings, tables, the Evaluate box, the chart frame. The only filled shapes are small squares: the 0.3125rem list bullet, the 0.5rem live pulse, and the drawn triangles in the revision table's delta marks. Dashed outlines mean "outside the system or not yet": the Client stages at both ends of Figure 1, and a disabled button while it runs.

## Components

### Buttons
Solid, square, typeset in the narrow face; they invert on hover.
- **Shape:** square corners (0px), 2px ink border.
- **Primary:** Ink fill, Paper text, 600 1.0625rem Archivo Narrow, min height 2.75rem, padding 0 1.125rem. In the Evaluate box it runs full width at 3.25rem with the arrow pushed to the right edge.
- **Hover / Focus:** hover swaps ink and paper (0.12s color transition); focus is a 3px ink outline offset 3px.
- **Quiet:** Paper fill, ink text, inverting to ink on hover. Used for Run test and Sign out.
- **Small:** 2.25rem tall, 1px border, 0.9375rem text.
- **Disabled (running):** dashed border, Paper fill, Secondary Ink text, progress cursor.
- **Row button:** 2rem tall, 1px border, label type; the per-row Delete in kit tables.
- **Icons:** inline SVG in `currentColor` only (the arrow, the GitHub star), 1 to 1.125rem.

### Tags
- **Style:** 1px ink border, label type at 0.8125rem, square. Solid variant inverts (superuser).
- Revision table badges and delta marks follow the same rule: solid ink for "up / release", outlined for "down".

### Tables
The core component of the set.
- 2px ink rules top and bottom; head row on Shade with a 1px ink underline, label type, bottom-aligned; body rows split by Hairline; no rule under the last row.
- Caption above, left aligned, caption type, numbered.
- Parameter column at 600; Conditions column in Secondary Ink; numeric columns right aligned, tabular, unwrapped.
- Empty rows say what to do next in Secondary Ink ("No items yet. Add one above, or POST ...").
- Wide tables scroll inside `.tbl-wrap`; on `/fast/` the first column sticks.

### Inputs / Fields
- **Style:** 1px ink border, Paper fill, square, 2.75rem tall, body type; label above in label type with a 0.375rem gap.
- **Focus:** the 3px ink outline, offset 0.
- **Placeholder:** Secondary Ink at full opacity.
- **Copy line:** a framed mono line (the install command) with a Copy button behind a 1px ink divider that inverts on hover.

### Navigation
- **Doc head:** logo mark (2rem) and "Viltrum" at 600 1.375rem Narrow on the left; the documents of the set on the right (Datasheet, Performance, Evaluation kit, Docs, GitHub with the star), 500 1rem Narrow, 2.5rem targets. The current document is inverted; hover thickens the underline to 2px. A 2px ink rule closes it. Generated by `doc_head()` in `views.v`; `/fast/` and `/blog/` carry a copy of the markup.
- **Kit index:** numbered rows (1 Items, 2 Users, 3 Account) between 2px rules, current row inverted, locked rows in Secondary Ink on the sign-in page. Below 760px they become equal tabs.
- **Page foot:** a 2px rule, then "Viltrum · <document> · Rev <version>" at 600, the link row (Docs, Source, HttpArena results, Submit document feedback), and the license line in Secondary Ink. No page number: a web page is one page. Generated by `doc_foot()`.
- **Links:** inherit ink, 1px underline at 0.2em offset, 2px on hover.

### Evaluate box (signature)
A 2px ink frame in the landing's title block holding the caption "Evaluate it", the primary action (Open the live dashboard, which signs in as the demo admin in one click), the install copy line, a note in Secondary Ink, and the Star link. It sits inside the first viewport on a phone.

### Figure 1, the typical application (signature)
A vertical path of stages (Client, Accept, Parse, Route, Handler, Write, Client): each a 1px-framed box in label type, joined by a 1px ink line, with its description in Secondary Ink. **Run test** sends a real `GET /api/v1/health`; only when the response returns do the stages ink in order (90ms apart, each inverting as the request reaches it and releasing as it moves on), and the last Client stays inked with the measured result. The round trip also prints into Table 2's "Round trip, this visit" row. With reduced motion the value prints and only the final stage inks.

### Live readings and the request log
Values marked `data-live` refresh from `/api/v1/stats` every 5s while the tab is visible, and the uptime clock ticks between polls. The live pulse is a 0.5rem ink square that inverts once (0.9s, stepped) on each fresh reading. The request log lists the last requests newest first in a four-column grid (Method, Route in mono, Status, Time); a new row lands inverted for 1.2s, stepped. All animation is disabled under `prefers-reduced-motion`.

### Figure cards (rasters)
The landing link card (`static/og.png`), the `/fast/chart.svg` chart card and the application notes' link cards are 1200x630 white cards with a 4px ink frame, a 3px rule under the "Viltrum" header line, a 2px rule over the foot line, ink and Secondary Ink text in Archivo Narrow, and a 4px ink line with an open end marker for data. They are drawn from code as SVG (`results.py chart_svg`, `viltrum-site/build.py og_svg`) and rasterized by ImageMagick on the build host with static Archivo and Archivo Narrow TTFs (400 to 700) cut from the same woff2 and installed in `/usr/local/share/fonts/archivo`.

### Part models (signature)
Two turning 3D models, asked for by the user on 2026-12-19: the package in the landing's title block (between the lede and the Evaluate box; after the Evaluate box on a phone) and Figure 3, the evaluation module, in Section 10. The meshes were generated with fal.ai (FLUX image, then TRELLIS mesh), slimmed by `scripts/slim_glb.py` (grayscale JPEG texture, 16-bit indices) into `static/models/*.glb`, and drawn by `static/part.js`, our own ~150-line WebGL2 viewer: flat shading from screen-space derivatives, the texture's lightness only, and an 8x8 Bayer threshold to ink (#111111) or paper. So the models obey the Two Inks Rule pixel by pixel. They sit in a 1px ink frame, turn slowly only while on screen (never under reduced motion), follow a drag, and load only near the viewport. Their captions say "illustration" and footnote (3) names how they were made; they are the only generated images on the set, and they never stand in for a reading.

## Do's and Don'ts

### Do:
- **Do** link `/static/sheet.css` from every page of the set and open it with the doc head and close it with the page foot.
- **Do** mark state by inverting ink and paper (#111111 / #ffffff).
- **Do** use 2px ink rules to open and frame, 1px ink rules to divide, Hairline (#c4c4c4) only between rows.
- **Do** number sections and caption every table, figure and listing ("Table 2. ..."), in sentence case.
- **Do** put test conditions in a Conditions column or a superscript footnote, and show typ/max only where a measured spread exists.
- **Do** keep numbers tabular and right aligned, and keep prose at 68ch or less.
- **Do** self-host every font and asset on the same origin.
- **Do** draw icons as inline SVG in `currentColor`, and raster cards from code in the same two inks and type.
- **Do** snap animated state changes (`steps(1, end)`) and turn all motion off under reduced motion. The part models' slow turn is the one continuous motion, and it stops off screen and under reduced motion.

### Don't:
- **Don't** introduce any hue, gradient or tinted surface, including in charts and link cards.
- **Don't** add a dark theme; the set is light only (`color-scheme: light`).
- **Don't** round a corner or cast a shadow.
- **Don't** set captions, labels or headings in uppercase or with open (positive) letter spacing; display type only tightens (-0.01em to -0.03em).
- **Don't** use Secondary Ink for primary text or for an interactive label, except a locked kit page.
- **Don't** use mono outside code, or Archivo Narrow for running prose.
- **Don't** add a page number to the page foot.
- **Don't** load fonts, scripts or images from a third-party host.
- **Don't** print a figure that is not read from live data or a linked source; the part models are the one exception, captioned as illustrations.
