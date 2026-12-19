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

<!-- impeccable:design-map -->
Name: Viltrum Live Timing
Colors: primary: electric-blue #1f3fff; secondary: sky #47c6ff; neutral: ground #08090c; primary: electric-blue-hi #3553ff; primary: electric-blue-disabled #18288f; secondary: live-wash #13263c (+11 more in the sidecar)
Fonts: Archivo Narrow (display, lap-unit, headline, headline-page, title, label, label-page); Archivo (body, body-article); ui-monospace (mono)
Spacing: cpx-22 calc(22 * 100vw / 2752), cpx-28 calc(28 * 100vw / 2752), cpx-66 calc(66 * 100vw / 2752), cpx-80 calc(80 * 100vw / 2752), cpx-110 calc(110 * 100vw / 2752) (+6 more in the frontmatter)
Radius: square 0px, badge 2px, control 3px, panel-page 4px, control-overview calc(4 * 100vw / 2752), panel calc(6 * 100vw / 2752), round 50%
North Star: "The Timing Tower"
Rules:
- The Two Blues Rule. Electric blue means fastest or press here; sky means live or linked.
- The Night Halftone Rule. No colour outside this family: no green, red, amber or magenta, not even for sectors, deltas or status.
- The Broadcast Caps Rule. Labels, heads, buttons and table heads are Archivo Narrow uppercase; prose, table cells with sentences, and code are not.
- The Micro Rule. Units keep their case.
- The Lit Not Lifted Rule. Glow is for things that are switched on (segments, the marker).
Elevation:
- Segment glow: filter: drop-shadow(0 0 calc(12 * var(--px)) rgba(31,63,255,1)) drop-shadow(0 0 calc(44 * var(--px)) rgba(31,63,255,.75))
- Unit glow: text-shadow: 0 0 calc(10 * var(--px)) rgba(31,63,255,.9), 0 0 calc(34 * var(--px)) rgba(31,63,255,.55)
- Marker halo: 0 0 0 calc(7 * var(--px)) #47c6ff, 0 0 calc(30 * var(--px)) #47c6ff
- Quiet outline: inset 0 0 0 1px #1f2e40
Don't:
- Don't use a colour outside the Night Halftone family, including status greens and reds.
- Don't add 3D models or WebGL scenes; the halftone plate behind the clock is the only material.
- Don't invent metrics, placeholder numbers, customer logos or adoption counts.
- Don't uppercase "µs".
- Don't set digits on the clock with a font; extend the segment shapes.
- Don't give panels or buttons a drop shadow; glow belongs to lit things.
- Don't load anything from another origin (no font CDN, no analytics, no third-party script).
Map: static/sheet.css
Map: static/
Map: static/fonts/
Map: static/halftone.png
Full: .impeccable/design-full.md (read a section when you need its detail)
