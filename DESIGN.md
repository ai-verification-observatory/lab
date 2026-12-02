---
name: Lab
description: The research platform of the AI Verification Observatory, finished as a light desktop research dashboard in the manner of Apple's own apps.
colors:
  window: "#f5f5f7"
  sheet: "#ffffff"
  sheet-recessed: "#fafafc"
  fill: "rgba(118, 118, 128, 0.12)"
  fill-2: "rgba(118, 118, 128, 0.08)"
  fill-3: "rgba(118, 118, 128, 0.045)"
  material-bar: "rgba(245, 245, 247, 0.74)"
  material-sidebar: "rgba(236, 236, 240, 0.78)"
  material-sheet: "rgba(255, 255, 255, 0.8)"
  material-find: "rgba(250, 250, 252, 0.84)"
  label: "#1d1d1f"
  label-2: "#6e6e73"
  label-2-sidebar: "#5f5f64"
  label-3: "#86868b"
  separator: "rgba(0, 0, 0, 0.08)"
  separator-strong: "rgba(0, 0, 0, 0.14)"
  accent: "#0071e3"
  accent-hover: "#0077ed"
  link: "#0066cc"
  selection-wash: "rgba(0, 113, 227, 0.1)"
  text-selection: "#b3d7ff"
  held: "#1f7f38"
  broke: "#d70015"
  production-green: "#34c759"
  quantify: "#ff9500"
  quantify-ink: "#c93400"
  collect: "#34c759"
  collect-ink: "#1f7f38"
  analyse: "#5856d6"
  analyse-ink: "#3634a3"
  defend: "#ff3b30"
  defend-ink: "#d70015"
  protocols: "#af52de"
  protocols-ink: "#8944ab"
  strategy: "#30b0c7"
  strategy-ink: "#007a8a"
  methods: "#a2845e"
  methods-ink: "#7f6545"
typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.016em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.012em"
  lead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.014em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.008em"
    fontFeature: "tnum"
  prose:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "-0.011em"
  table:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.004em"
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
  mono:
    fontFamily: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"
    fontSize: "0.9em"
    letterSpacing: "0em"
rounded:
  square: "3px"
  chip: "6px"
  control: "8px"
  sheet: "12px"
  panel: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  row: "14px"
  inset: "20px"
  group: "36px"
  page-gutter: "clamp(1rem, 3.2vw, 2.5rem)"
  page-max: "76rem"
  sidebar: "15.5rem"
  toolbar: "3.25rem"
  inspector: "19.5rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.sheet}"
    typography: "{typography.table}"
    rounded: "7px"
    padding: "0 12px"
    height: "1.875rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.label}"
    typography: "{typography.table}"
    rounded: "7px"
    padding: "0 12px"
    height: "1.875rem"
  toolbar-button:
    backgroundColor: "transparent"
    textColor: "{colors.label-2}"
    rounded: "{rounded.control}"
    size: "2rem"
  toolbar-button-hover:
    backgroundColor: "{colors.fill-2}"
    textColor: "{colors.label}"
  search-field:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label-2}"
    rounded: "7px"
    padding: "0 8px"
    height: "1.875rem"
  search-input:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.label}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "2rem"
  sidebar-row:
    textColor: "{colors.label}"
    rounded: "{rounded.chip}"
    padding: "0 8px"
    height: "1.875rem"
  sidebar-row-hover:
    backgroundColor: "{colors.fill-2}"
  sidebar-row-current:
    backgroundColor: "rgba(0, 0, 0, 0.085)"
  sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.sheet}"
  chip:
    backgroundColor: "{colors.fill-2}"
    textColor: "{colors.label}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "3px 8px"
  track-chip-deployable:
    backgroundColor: "{colors.collect-ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  badge:
    backgroundColor: "{colors.fill-2}"
    textColor: "{colors.label}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  badge-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.label-2}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  badge-dashed:
    backgroundColor: "transparent"
    textColor: "{colors.label-2}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  gap-mark:
    backgroundColor: "transparent"
    textColor: "{colors.label-2}"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
  find-row-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.sheet}"
    rounded: "9px"
    padding: "7px 10px"
---

# Design System: Lab

## Overview

**Creative North Star: "The Research Workspace, Finished Like a First-Party App"**

Lab is a research dashboard drawn the way the category ships it, at the finish of Apple's own apps. A frosted sidebar lists the views and the seven agenda areas. A toolbar sits over scrolling content. Tables and lists live on white sheets laid on window grey. Every note page carries an inspector with its source file at the commit read. A Spotlight-style panel finds any note from ⌘K or /. The page is dense, quiet and light. Colour is reserved for meaning: area hue, maturity fill, interaction blue, held green and broken red.

Glass is a material, not a decoration. It appears only where content scrolls beneath a surface: the sidebar, the toolbar, the find panel, sticky table heads and the phone sidebar popover. Everything else is opaque. Nothing animates on load. Interaction moves are short (120 to 200ms for hovers and toggles) and all motion stops under reduced motion.

The system rejects the marketing hero, rows of big-number tiles, and glass used for show or at the cost of legibility. Dark appearance is not designed yet: the use scene (a desk in daylight, a shared screen) set light first. Do not invent dark tokens; design dark as its own pass.

**Key Characteristics:**
- Window grey under white sheets, separated by hairlines and a whisper of shadow.
- Frosted material only where content passes beneath it.
- System font stack (San Francisco on Apple devices), tabular figures everywhere, system monospace for commits, paths and hashes.
- One interaction blue; links a step darker.
- Seven area hues from Apple's system palette, each paired with an ink that holds 4.5:1 on white.
- Maturity drawn as fill; gaps drawn dashed and neutral.
- An authored icon set on a 20-unit grid with a 1.5 stroke.

## Colors

A neutral Apple window palette with one blue for interaction and a fixed set of seven semantic area hues.

### Primary
- **Apple Blue** (accent): selection, focus rings, primary buttons, the selected row in find, checked filter boxes, sidebar and inspector header icons, the active sort arrow, the filter count pill. Its hover is a step lighter (accent-hover). The focus ring is the same blue at 50% alpha, 3px wide, 1px offset.
- **Link Blue** (link): every text link, in prose, leads, group asides, inspector source paths and `.linkish` text buttons. Hover underlines at 1px with a 0.18em offset. Titles of rows turn link blue on hover rather than underlining.
- **Selection Wash** (selection-wash): the targeted source row on the Sources view. A 5% accent mix also tints the lit rows of the coverage matrix.
- **Text Selection** (text-selection): the `::selection` background.

### Secondary: the seven areas
Each agenda area has a hue (`--area`) for dots, tints and washes, and an ink (`--area-ink`) for solid fills, outlines and coloured text. The ink holds 4.5:1 on white; the bright hue never carries text.
- **Quantify compute**: orange (quantify) with burnt orange ink (quantify-ink).
- **Collect evidence**: green (collect) with forest ink (collect-ink).
- **Analyse evidence**: indigo (analyse) with deep indigo ink (analyse-ink).
- **Defend against physical circumvention**: red (defend) with crimson ink (defend-ink).
- **Protocols**: purple (protocols) with plum ink (protocols-ink).
- **Strategy**: teal (strategy) with deep teal ink (strategy-ink).
- **Methods**: brown (methods) with umber ink (methods-ink).

An element with `data-area` and no known area falls back to label-3 hue and label-2 ink.

### Tertiary: outcome colours
- **Held Green** (held): reproduced findings, passed gates, the "ok" verdict. As a fill it is mixed 10% into white.
- **Broke Red** (broke): retracted findings (struck through), failed gates, the "bad" verdict, the strike line on broken items. As a fill it is mixed 8% into white.
- **Production Green** (production-green): the production-serving rule at 1× on the benchmark chart and its key. It is Apple's system green, hard-coded in the benchmarks stylesheet.

### Neutral
- **Window Grey** (window): the page and `html` background, and the browser theme colour.
- **Sheet White** (sheet): every sheet, the secondary button, the search input.
- **Recessed Sheet** (sheet-recessed): the inspector's source footer and table group rows.
- **Fills** (fill, fill-2, fill-3): grey at 12%, 8% and 4.5% alpha. fill is the sidebar search field; fill-2 is chips, badges, hovered controls and the callout; fill-3 is hovered table rows and blockquotes.
- **Materials** (material-bar, material-sidebar, material-sheet, material-find): translucent fills used only with the frosted backdrop filter.
- **Label** (label): primary text. **Secondary Label** (label-2): meta, counts, leads, captions. In the sidebar, secondary label darkens to label-2-sidebar to hold 4.5:1 on the darker material. **Tertiary Label** (label-3): icons, list markers, chevrons and dashed outlines only. It measures 3.6:1 and never carries text.
- **Separators** (separator, separator-strong): 1px hairlines between rows and sections; the stronger one rings quiet badges and keycaps.

### Named Rules
**The Ink Carries Text Rule.** An area's bright hue fills dots, tints and washes. Text, outlines and solid fills use the area ink.

**The One Blue Rule.** Blue means "you can act here or you have acted". It never names an area or a state of the data.

**The Tertiary Is Not Text Rule.** label-3 is for icons and decoration. Any text in grey uses label-2.

## Typography

**Display Font:** none. Large titles use the system stack at weight 700.
**Body Font:** the system stack: -apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI Variable Text, Segoe UI, system-ui, Roboto, Helvetica Neue, Arial, sans-serif.
**Label/Mono Font:** ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace.

**Character:** the platform's own voice. Tight negative tracking on titles, tabular figures on every number, and monospace only where the text is a machine identifier.

### Hierarchy
- **Large Title** (700, 2.125rem, 1.08, -0.022em): one per page, in the page head, up to 32ch. 1.75rem under 40rem.
- **Headline** (650, 1.25rem, -0.016em): group headings above sheets and section headings in articles. A count follows in 0.9375rem at 450, secondary label.
- **Lead** (400, 1.0625rem, 1.45): the line under the large title, in secondary label with bold counts in label, up to 66ch. On note pages it rises to 1.1875rem.
- **Title** (600, 0.875rem, -0.012em): row titles in tables and lists. Area names use 0.9375rem at 600; system names in benchmarks use 1.0625rem at 650.
- **Body** (400, 0.875rem, 1.45): the base size of the app.
- **Table** (400, 0.8125rem): table cells, sidebar rows, toolbar crumbs, buttons, the inspector.
- **Prose** (400, 1rem, 1.62, -0.011em): Markdown rendered from notes, up to 68ch.
- **Label** (500, 0.75rem): chips, badges, legends, table heads (at 600 in secondary label), captions.
- **Caption** (600, 0.6875rem): sidebar group headings, filter legends, find section heads, coverage column heads, keycaps.
- **Mono** (0.9em, no tracking, proportional figures off): commit hashes, file paths, config strings.

The find field sets its query at 1.375rem, -0.022em, as Spotlight does; 1.0625rem on a phone.

### Named Rules
**The Tabular Figures Rule.** `font-variant-numeric: tabular-nums` sits on `body`. Every count, date and measure lines up in a column without extra work.

**The Machine Text Rule.** Monospace marks text a machine wrote: commits, paths, hashes, configs. Never use it for emphasis or labels.

**The Sentence Case Rule.** Headings, group labels and buttons are sentence case. Case transforms only tidy words that come lowercase from the data: coverage category names and the first letter of a gate name. No uppercase labels.

## Layout

A two-column app shell: a 15.5rem (248px) sidebar and a main column. The main column holds a sticky 3.25rem toolbar, the page, and a footer. Pages centre at 76rem plus the gutter, with a fluid gutter of clamp(1rem, 3.2vw, 2.5rem) and 4rem of bottom padding.

A page opens with a head: large title and lead, 1.5rem above and 1.75rem below. Content then comes in titled groups, as Settings sets them: the heading sits outside the sheet, 0.625rem above it, and groups stand 2.25rem apart. Inside a sheet, rows inset 1.25rem from the sheet edge and separate with 1px hairlines. Row padding is 0.75rem in tables and 0.875rem in lists.

Note pages use a detail grid: the article at minmax(0, 1fr) and a 19.5rem inspector, 2.75rem apart. The inspector sticks 1rem below the toolbar and scrolls on its own. The problems board uses a 15.5rem filter column, sticky the same way, beside the results.

Responsive behaviour, by breakpoint:
- **62rem**: the detail grid collapses to one column; the inspector moves above the article body, under the head.
- **60rem**: the filter column folds into a disclosure with a count pill.
- **56rem**: the sidebar leaves the grid and becomes a native popover floating 0.5rem from the edges, up to 18.5rem wide. The toolbar gains sidebar and search buttons, and the breadcrumb collapses to a single blue back link.
- **52rem**: the coverage matrix becomes a list; each covered area shows as a small labelled chip.
- **44rem**: tables marked `stack` become lists. The first cell leads, the rest wrap beneath as labelled facts, and a priority mark hangs in the left margin as in Reminders.
- **40rem**: the large title drops to 1.75rem and the lead to 1rem; the find panel docks 0.75rem from the top and drops its keycaps.

### Named Rules
**The Settings Group Rule.** A heading sits outside its sheet, never inside it as a banner.

**The Page Scrolls Rule.** Every view prerenders and reads without JavaScript. Sticky heads and the sticky inspector keep context; nothing hijacks scroll.

## Elevation & Depth

Depth comes from layering, not from shadow. Window grey is the floor, sheets sit on it with a hairline ring and a 1px shadow, and frosted materials float above scrolling content. Real offset shadows belong to surfaces that float free of the page: the find panel, the phone sidebar and the skip link.

The frosted material is `saturate(180%) blur(20px)` on the sidebar, toolbar and sticky table heads; `blur(30px)` on the phone sidebar; `blur(40px)` on the find panel. The toolbar starts transparent with no border at scroll 0. A CSS scroll-driven animation brings in its material and bottom hairline over the first 1.5rem of scroll, and fades the page title into the toolbar between 2.5rem and 4.5rem. Without scroll-timeline support, or under reduced motion, the toolbar is frosted from the start.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.05)`): every sheet. A ring and a contact shadow, barely there.
- **Control** (`box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.14), 0 1px 1.5px rgba(0, 0, 0, 0.08)`): secondary buttons and the problems search input.
- **Float** (`box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 18px 40px -12px rgba(0, 0, 0, 0.28), 0 4px 10px -4px rgba(0, 0, 0, 0.1)`): the find panel, the phone sidebar, the focused skip link.
- **Chip lift** (`box-shadow: 0 3px 8px -3px rgba(0, 0, 0, 0.25)` with a 1px rise): a linked track chip on hover.

### Named Rules
**The Glass Over Motion Rule.** Use the frosted material only where content passes beneath the surface. A static card is opaque white.

**The Float Shadow Rule.** The float shadow is for surfaces above the page: panels, popovers, menus. Never put it on a sheet.

## Shapes

Continuous, modest curves in three steps: 12px on sheets, 8px on controls, 6px on chips. Floating panels (find, phone sidebar) round to 16px. Buttons and the sidebar search field use 7px, sidebar rows and breadcrumbs 6px, find result rows 9px. Status badges are full pills. Maturity squares are 0.75rem with a 3px radius; area dots are 0.625rem circles.

Borders are 1px hairlines, never heavier, with one deliberate exception: the dashed outline. A dashed 1px label-3 border marks every gap and every absence: a gap chip, a gap box in prose, a not-started badge, an empty table cell marker and the "no measurement" note on the benchmark chart. The app icon's fourth square is dashed for the same reason.

Icons come from one authored set on a 20-unit grid: 1.5 stroke, round caps and joins, no fill, drawn at 18px by default and 13 to 16px inline. They inherit `currentColor`.

### Named Rules
**The Dashed Means Absent Rule.** A dashed outline says "nothing here yet". Do not use dashes for decoration or emphasis.

## Components

### Buttons
Restrained, like a macOS push button.
- **Shape:** gently rounded (7px), 1.875rem tall, 0.75rem side padding, 0.8125rem at 500.
- **Primary:** Apple blue with white text and a slight shadow; hover lightens to accent-hover.
- **Secondary:** white with the control shadow; hover #fbfbfd, active #f0f0f2.
- **Toolbar button:** a 2rem transparent square with an icon in secondary label; hover fills fill-2 and darkens to label over 160ms.
- **Text button (linkish):** unstyled link-blue text with an underline on hover; used for Copy permalink and Reset.

### Chips
- **Plain chip:** fill-2 background, label text, 0.75rem at 500, 6px radius. Linked chips darken to fill on hover. Project chips carry a blue folder icon.
- **Track chip:** the signature chip. Hue comes from the area, fill from maturity. The open-problem count follows the name in a lighter tone; a folder icon follows when a project runs on the track. Linked track chips rise 1px with the chip-lift shadow on hover.

### Badges
Status words in the words the source uses, as small pills: fill-2 background, 0.75rem at 500.
- **Quiet:** no fill, ringed with separator-strong, secondary label. Used for strength.
- **Dashed:** no fill, dashed label-3 border, secondary label. Used when a status is not started or not stated.
- **Weight:** a finding's strength and status always appear together. Reproduced status turns held green on a 10% held wash; retracted status turns broke red on an 8% wash and is struck through. Retracted findings stay visible.

### Priority marks
Priority uses Reminders' marks: `!!!` for high, `!!` for medium, `!` for low, counted from the schema's priority list. Weight 750, tracking -0.06em, in a 1.5em column. High is label; medium is secondary label; low is secondary label at 600.

### Cards / Containers (sheets)
- **Corner Style:** 12px.
- **Background:** white on window grey.
- **Shadow Strategy:** the sheet shadow (see Elevation & Depth).
- **Border:** none; rows inside separate with 1px hairlines.
- **Internal Padding:** 1.25rem side inset; rows at 0.75rem to 0.875rem vertical.
- **Callout:** a fill-2 block with an info icon, 8px radius, for a fact the reader needs before the numbers.
- **Gap box:** a dashed 12px box in prose naming what is missing and what would fill it.
- **Empty state:** centred icon in label-3, a 1.0625rem title, a short explanation, and an optional button.

### Inputs / Fields
- **Sidebar search field:** a fill-tinted 7px field, 1.875rem tall, with a search icon, "Search" and a ⌘K keycap. It opens find.
- **Problems search input:** a white 8px field with the control shadow. Focus replaces the shadow with a 0.5px blue ring and a 3.5px blue halo at 35%.
- **Checkboxes:** 0.875rem, 4px radius, hairline inset ring; checked fills Apple blue with a white tick drawn in CSS.

### Navigation
- **Sidebar:** brand (32px app icon, "Lab" at 0.9375rem 600, organisation name in caption), the search field, three view groups (unlabelled, Work, Library) and the Areas group, then the commit read at the foot. Rows are 1.875rem, 6px radius, 0.8125rem at 450, with a blue icon or an area dot, the label and a right-aligned count. Hover fills fill-2; the current page fills black at 8.5% and sets weight 550.
- **Toolbar:** breadcrumbs in secondary label with small chevrons, then the page title at 600 once the large title has scrolled away. On a phone the crumbs become a single blue back link.
- **Footer:** caption-size secondary text naming each source repository at its short commit, and the line that the lab adds no facts.

### Quick find
A Spotlight-style dialog opened from the sidebar field, the toolbar search button, ⌘K or /. It floats 13vh from the top, up to 40rem wide and 34rem tall, on the find material at 16px radius with the float shadow. It opens over 220ms with a 0.375rem drop and 98.5% scale. The query sits in a 3.75rem box at 1.375rem. Results group under caption heads; each row has a 1.75rem icon tile (tinted with its area at 16% when it has one), title, a one-line excerpt and a kind label. The selected row fills Apple blue with white text, as Spotlight does.

### Inspector
Every note page carries an inspector sheet: a header with the note type and its area dot or icon, a two-column definition list (6.75rem terms) separated by hairlines, and a recessed footer with the source file path in link blue and monospace, "at" the short commit, the date it changed, and a Copy permalink text button. Copy permalink appears only with JavaScript and confirms with "Copied" and a check for 1.8s.

### Coverage matrix
Claims by category against the seven areas, in a fixed-layout table with sticky frosted heads. Each cell holds a maturity square for every track that gives evidence. Pointing at a track scales its square 1.3× with a blue ring, dims unrelated claim rows to 32%, washes lit rows with 5% blue, and a readout above the table states the relation in words. Transitions run 140 to 180ms.

### Maturity squares and fills
Maturity is fill, applied through four classes that set background, text, outline and secondary text:
- **Deployable:** solid area ink, white text, no outline.
- **Engineering:** the area hue mixed 30% into white, label text, a 22% ink outline.
- **Research:** the area hue mixed 10% into white, label text, a 24% ink outline.
- **Speculative:** white, label text, a full ink outline (1.5px on chips).
- **Gap:** no fill, a dashed label-3 border, secondary label text.

Squares always keep a 1.25px ink outline, except deployable, so each reads on white.

### Benchmark chart
A log-scale strip chart. Each system is a row with a 15rem label column and a track of hairline ticks. Measured bars are neutral (label-2) with a 4px end radius; the value pins outside the bar, or inside in white when the bar is long. Production serving at 1× is a 3px production-green rule at the origin. A row with no measurement shows a dashed note instead of a bar. Gate lists use held and broke icons; the verdict is a held or broke pill.

### Motion
One easing, `cubic-bezier(0.2, 0.8, 0.2, 1)`. Row hovers 120ms; control hovers and chip lifts 160ms; coverage dimming 140 to 180ms; disclosure chevrons 200ms; find opening 220ms; the phone sidebar slides in from 1.5rem over 280ms. Nothing animates on load. Under `prefers-reduced-motion: reduce`, every transition and animation drops to 0ms and the toolbar's scroll animations are removed.

## Do's and Don'ts

### Do:
- **Do** put content on white sheets (12px, sheet shadow) over window grey, with the heading outside the sheet.
- **Do** use the frosted material only on surfaces content scrolls beneath: sidebar, toolbar, find, sticky table heads, phone sidebar.
- **Do** draw maturity as fill (solid ink, 30% tint, 10% wash, outline) and every gap or absence as a dashed neutral outline.
- **Do** set text in an area's ink, never its bright hue, and keep each ink at 4.5:1 or better on white.
- **Do** show a finding's strength and status together, and keep retracted findings visible, struck in broke red.
- **Do** mark commits, paths and hashes in the system monospace, and link every source path to its file at the commit read.
- **Do** keep transitions between 120 and 200ms on the shared easing, animate nothing on load, and honour reduced motion.
- **Do** draw new icons on the 20-unit grid with a 1.5 stroke, round caps and joins, no fill.

### Don't:
- **Don't** build a marketing hero or a row of big-number tiles; counts belong inline in the lead.
- **Don't** use glass as decoration or on any surface that does not have content passing beneath it.
- **Don't** use blue for anything but interaction: not for an area, a status or a maturity.
- **Don't** set text in label-3 (#86868b, 3.6:1); it is for icons and outlines only.
- **Don't** put the float shadow on a sheet or a card that sits in the page.
- **Don't** use dashed lines for anything but a gap or an absence.
- **Don't** add a web font; the system stack is the type system.
- **Don't** add dark-appearance tokens by inversion. Dark is not designed yet and needs its own pass.
