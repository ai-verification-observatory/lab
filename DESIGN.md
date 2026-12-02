---
name: Lab
description: The research platform of the AI Verification Observatory, drawn as one periodic table of the field.
colors:
  ink: "oklch(0.205 0.03 264)"
  quantify-solid: "oklch(0.5 0.12 66)"
  collect-solid: "oklch(0.5 0.12 148)"
  analyse-solid: "oklch(0.5 0.14 252)"
  defend-solid: "oklch(0.5 0.16 28)"
  protocols-solid: "oklch(0.5 0.13 308)"
  strategy-solid: "oklch(0.5 0.1 196)"
  methods-solid: "oklch(0.5 0.035 262)"
  held: "oklch(0.5 0.12 155)"
  broke: "oklch(0.52 0.19 28)"
  ground: "oklch(0.984 0.004 255)"
  panel: "oklch(1 0 0)"
  wash: "oklch(0.962 0.006 258)"
  ink-2: "oklch(0.4 0.025 264)"
  ink-3: "oklch(0.5 0.02 264)"
  rule: "oklch(0.89 0.008 262)"
  rule-2: "oklch(0.79 0.012 262)"
  on-ink: "oklch(0.975 0.005 262)"
  on-ink-2: "oklch(0.8 0.02 262)"
typography:
  display:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 92"
  headline:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 92"
  title:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.15
    fontVariation: "'wdth' 92"
  heading:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.15
  lead:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
  body-dense:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.38
  cell-title:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 84"
  label:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: 1.15
  tag:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
  wordmark:
    fontFamily: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  mono:
    fontFamily: "'Chivo Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  none: "0px"
  mark: "1px"
  radius: "2px"
  disc: "50%"
spacing:
  hairline: "1px"
  tick: "2px"
  gutter: "clamp(1rem, 2.6vw, 2rem)"
  shell: "3.25rem"
  stack: "2.25rem"
  split: "2.5rem"
  region: "4rem"
components:
  shell:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    height: "{spacing.shell}"
  nav-link:
    textColor: "{colors.on-ink-2}"
    rounded: "{rounded.radius}"
    padding: "0.35rem 0.6rem"
  nav-link-current:
    backgroundColor: "{colors.on-ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "0.35rem 0.6rem"
  commit-stamp:
    textColor: "{colors.on-ink-2}"
    typography: "{typography.mono}"
  track-cell:
    typography: "{typography.cell-title}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.55rem 0.5rem"
    height: "4.6rem"
  track-cell-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.none}"
  gap-cell:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.55rem 0.5rem"
  gap-cell-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.none}"
  claim-row:
    typography: "{typography.body-dense}"
    padding: "0.5rem 0.4rem 0.5rem 0"
  claim-row-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  plate:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.none}"
    padding: "1rem 1.1rem 1.1rem"
    width: "19rem"
  chip:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.radius}"
    padding: "0.3rem 0.45rem"
  chip-hover:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.ink}"
  weight-strength:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
  weight-status-reproduced:
    backgroundColor: "{colors.held}"
    textColor: "{colors.on-ink}"
  weight-status-retracted:
    textColor: "{colors.broke}"
  lifecycle:
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "0.25rem 0.45rem"
  lifecycle-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.radius}"
    padding: "0.25rem 0.45rem"
  find-dialog:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    width: "40rem"
  priority-mark:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.mark}"
    size: "6px"
  find-option-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.radius}"
---

# Design System: Lab

## Overview

**Creative North Star: "The Periodic Table of the Field"**

Lab draws AI verification research the way Mendeleev drew chemistry. One table holds every research track, grouped into seven agenda families. A cell is solid where the field can deploy today and hollow where the work is speculative. Claims that no track covers sit inside the table as dashed blanks with a question mark, left in on purpose. The page reads as an instrument: cool white ground, blue-black ink, graphite hairlines that tile cells edge to edge.

Density is the default. Modules share 1px rules with no whitespace between them, type stays small and tabular, and the first viewport carries the whole table, the counts and the legend. Colour carries two facts only: hue names the family, fill density names the maturity. Ink is reserved for the shell, for small marks and for the inversion that means selected. Width, not a second typeface, carries the type hierarchy.

The system rejects two pictures of a knowledge base: the glowing node-link graph and the card-grid dashboard. Relations show by linking in place. Point at or focus a claim and the tracks that give evidence for it stay lit while everything else drops back. Every surface that shows a fact names the file and commit it came from, because the lab renders and never authors.

**Key Characteristics:**
- Seven family hues, one per agenda area, each with five derived fills.
- Maturity is fill density: solid, tint, pale, outline.
- A gap is a dashed blank with "?", drawn where the missing item would sit.
- Selection is ink inversion. Nothing else inverts.
- Hairline tiling and flat surfaces. One shadow in the system, on the quick-find dialog.
- One grotesk, Archivo, from 84% to 112% width, with tabular figures throughout.
- An ink shell with a commit stamp, and the same Plate on every detail page.
- State changes only, in 180ms. No entrance motion.

## Colors

A cool neutral ground under one blue-black ink, with seven categorical family hues that never mean anything but their agenda area.

### Primary
- **Blue-Black Ink** (oklch(0.205 0.03 264)): the shell band, body text, priority squares, the project disc, the 1px border of the Weight and the Lifecycle, and the inversion fill for the selected or current item. Translucent ink, such as the dialog shadow, is mixed from the token with `color-mix`. The quick-find backdrop is the one place ink is written out by hand (at 35% alpha), because `::backdrop` cannot read root custom properties in browsers before 2024; a code comment says so.

### Secondary
The seven families. Each area sets a hue and a chroma on `[data-area]`; every fill derives from those two numbers. The swatches above are each family's solid.

- **Ochre** (oklch(0.5 0.12 66)): Quantify compute.
- **Field Green** (oklch(0.5 0.12 148)): Collect evidence.
- **Signal Blue** (oklch(0.5 0.14 252)): Analyse evidence.
- **Vermilion** (oklch(0.5 0.16 28)): Defend against physical circumvention.
- **Violet** (oklch(0.5 0.13 308)): Protocols.
- **Teal** (oklch(0.5 0.1 196)): Strategy.
- **Slate** (oklch(0.5 0.035 262)): Methods. Near neutral; the Map legend borrows it to show the fill ladder without implying a family.

Five fills per family, written once in the stylesheet as custom properties:

- **Solid** (`--solid`, oklch(0.5 c h)): deployable cell fill, the 3px rule above each family column and area heading, the left rule on a project.
- **Key** (`--key`, oklch(0.56 c h)): family dots on chips and the Plate, and the speculative outline.
- **Deep** (`--deep`, oklch(0.38 0.8c h)): family head text, area heading text, and the numeral on a project disc inside a deployable cell.
- **Tint** (`--tint`, oklch(0.82 0.62c h)): engineering cell fill.
- **Pale** (`--pale`, oklch(0.935 0.3c h)): research cell fill.

### Tertiary
- **Held Green** (oklch(0.5 0.12 155)): a reproduced finding's status, a benchmark gate that held, a passing verdict, and the 3px rule that marks production serving (1×) on the benchmark chart, repeated as its key beside each rung's "Production serving" line.
- **Broke Red** (oklch(0.52 0.19 28)): a retracted finding's border and status, a gate that broke, a failing verdict.

### Neutral
- **Cool White Ground** (oklch(0.984 0.004 255)): the page, sticky table heads, gap cells, and the empty slots of a tile row.
- **Paper White** (oklch(1 0 0)): raised flat surfaces: the Plate, tiled list items, speculative cells, the dialog.
- **Blue-Grey Wash** (oklch(0.962 0.006 258)): row hover, chips, inline code, notices, the strength segment of the Weight.
- **Second Ink** (oklch(0.4 0.025 264)): secondary text, table heads, leads, and the text inside dashed absence marks.
- **Third Ink** (oklch(0.5 0.02 264)): tertiary text, counts, square list markers, and the dashed stroke of gap blanks, the "?" blank, quiet Lifecycle labels, "none yet" rows and missing-status lines.
- **Graphite Hairline** (oklch(0.89 0.008 262)): the 1px rules that cells tile on, row dividers, the outline of each tile in a tile row.
- **Strong Hairline** (oklch(0.79 0.012 262)): table head underlines, category rules, the ground under coverage squares, empty-state dashes, no-data strips on the benchmark chart.
- **Reversed White** (oklch(0.975 0.005 262)): text on ink, the current nav item. Mixed into transparent at 7% to 35% for the shell's translucent fills and borders.
- **Reversed Grey** (oklch(0.8 0.02 262)): secondary text on ink: nav links, the descriptor, the commit stamp.

### Named Rules
**The Family Rule.** Hue names the agenda area and nothing else. Set the family with `data-area` and take every fill from the five derived properties; never write a family colour by hand.

**The Fill Is Maturity Rule.** Deployable is solid with reversed text, engineering is tint, research is pale, speculative is paper white with a 1.5px inset outline in the family key. Four densities, no fifth.

**The One Inversion Rule.** An ink ground with reversed text means selected or current: the hovered, focused or chosen track cell, gap cell, claim row, filter option or quick-find result, and the current nav item. No data state borrows it: the Weight's strength segment and the Lifecycle label are outlined in ink, never filled with it.

## Typography

**Display Font:** Archivo Variable (with ui-sans-serif, system-ui)
**Body Font:** Archivo Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** Chivo Mono (with ui-monospace, SF Mono, Menlo), weights 400 and 500

**Character:** One grotesk stretched and compressed across its width axis (62% to 125% loaded, 84% to 112% used) does the work of a type family: wide and heavy for the wordmark, condensed for cell titles so long track names fit a 124px cell. Chivo Mono appears only where the text is a machine identifier.

The scale is fixed at a ratio of about 1.2: 0.6875, 0.75, 0.8125, 0.9375, 1.125, 1.375, 1.75 and 2.25rem. Below 48rem the two largest steps drop to 1.5rem and 1.75rem. Weights in use are 400, 450, 500, 600, 650, 700 and 800. Every size in the build is a scale step, except inline mono.

### Hierarchy
- **Display** (700, 2.25rem, 1.15, 92% width, -0.02em): page titles on index and detail pages, 30ch maximum.
- **Headline** (700, 1.75rem, 1.15, 92% width, -0.02em): the Map's one-sentence title, 26ch maximum, kept small so the table owns the first viewport. Claim titles on claim pages use the same size and width, 36ch maximum.
- **Title** (650, 1.375rem, 1.15, 92% width): benchmark rungs and systems.
- **Heading** (650, 1.125rem, 1.15): section heads, each followed by its count in Third Ink at 0.8125rem and weight 450.
- **Lead** (400, 1.125rem, 1.45): the question under a page title, in Second Ink, 62ch maximum.
- **Body** (400, 0.9375rem, 1.5): base text. Prose rendered from Markdown runs at line height 1.6 and 70ch maximum; its lists take square markers in Third Ink.
- **Body dense** (400, 0.8125rem, 1.38): claim rows, tables, the Plate, problem lists.
- **Cell title** (650, 0.8125rem, 1.12, 84% width, -0.005em): the track name at the foot of a cell. On wide screens it breaks only at hyphens already in the name; at 56rem and below it hyphenates automatically.
- **Label** (650, 0.75rem, 1.15): family heads, category heads, legend terms. Table heads, chips, the Weight and the Lifecycle use this size at weight 600.
- **Tag** (600, 0.6875rem, 1, 0.06em, uppercase): the note type at the top of the Plate. It is the only uppercase text in the system.
- **Wordmark** (800, 1.125rem, 112% width, -0.01em): "Lab" in the shell.
- **Mono** (400, 0.75rem, 1.2): the commit stamp. Inline, mono runs at the larger of 0.75rem and 0.86em with proportional figures.

### Named Rules
**The One Family Rule.** Archivo sets everything a reader reads. Hierarchy comes from width (set with `font-stretch`) and weight, never from a second display face.

**The Tabular Rule.** Every figure is tabular. The body sets `tnum`, so counts in cells, tables and the summary line align in columns.

**The Machine Text Rule.** Chivo Mono marks machine identifiers only: commit hashes, file paths, repository names, configuration and control identifiers, keyboard keys, and measured values in benchmark tables. Prose, labels and headings never use it.

## Layout

Content sits in one wrap, 92rem maximum, with a fluid gutter (clamp(1rem, 2.6vw, 2rem)). The ink shell is sticky at 3.25rem (52px); table heads stick directly under it.

**The Map.** A two-column grid: the track table (minmax(0, 1fr)) and the claims column (minmax(20rem, 27rem)), 2.5rem apart. The table is seven equal family columns. Each column is a family head (3.3rem tall, a 3px family rule on top) over a stack of cells ordered by maturity, solid at the top and hollow at the foot, then by open-problem count. Cells tile on 1px gaps over the hairline colour, and neighbouring columns overlap by 1px so every edge is one rule. The gap claims sit in the empty ground under the last pair of adjacent columns with room for them, under a "No track yet" head; when no pair has room they form a shelf under the table. The table stays sticky beside the claims column while the viewport is wider than 80rem and taller than 50rem.

**Detail pages.** A reading column beside the 19rem Plate, 3rem apart. The Plate sticks 1.5rem below the shell. Section blocks stack 2.25rem apart.

**Index views.** Indexes are ruled tables, never card grids. Projects, red team and the repositories with no project note fix their column widths with a colgroup. The tracks index gives every area's table the same colgroup, so the columns line up down the page.

**Density.** Claim rows pad 0.5rem vertically, table cells 0.55rem. Coverage squares and priority squares sit 1px to 2px apart. Regions separate by 4rem. No whitespace inflation: modules touch on hairlines, sections separate by space.

**Responsive.**
- 80rem and below: the claims column moves under the table, and the table stops sticking.
- 64rem and below: the legend moves under the title. The nav scrolls sideways and fades at the right edge, and at the left edge too once scrolled. On load it scrolls so the current view sits in the centre.
- 60rem and below: the Plate moves above the reading column and stops sticking. The problem filters fold into a "Filter problems" disclosure above the list, closed on load unless the URL carries a filter.
- 56rem and below: cell titles hyphenate automatically; benchmark strips and system panels stack to one column.
- 48rem and below: the table becomes one section per family, each a two-column grid of cells, with a lone last cell spanning both columns. Index tables become wrapped rows. The shell drops the descriptor, the commit stamp and the key hint.
- 40rem and below: the problems table and the benchmark measure rows stack.

### Named Rules
**The Hairline Tiling Rule.** Modules tile on 1px rules: a 1px gap over a hairline-coloured ground. Cells tile on Graphite Hairline; coverage squares tile on Strong Hairline so pale research squares keep an edge. Where a row of tiles can end short, each tile draws its own 1px outline over no background, so empty slots show ground, never a grey slab.

**The No Shrunken Table Rule.** A phone gets one section per family, never the seven-column table scaled down.

## Elevation & Depth

The system is flat. Surfaces sit on the ground with tonal layering only: Paper White (the Plate, tiled list items, the dialog) one step above Cool White Ground, with Blue-Grey Wash for hover and quiet fills. Depth for meaning comes from three devices that are not shadows: hairlines, ink inversion for selection, and dimming. While linking, every unlinked cell and claim drops to opacity 0.2. Inset rings drawn with box-shadow (the speculative outline, the linked ring, a held gate) are strokes, not elevation.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 24px 60px -20px color-mix(in oklch, var(--ink) 35%, transparent), 0 2px 6px color-mix(in oklch, var(--ink) 8%, transparent)`): the quick-find dialog only, over a backdrop of ink at 35%.

### Named Rules
**The Flat Ground Rule.** Nothing that rests on the page casts a shadow. The quick-find dialog, which floats above the page, is the one raised surface.

## Shapes

Square-cornered and ruled. Cells, the Plate, tiled lists and panels have no radius. Controls take 2px corners: nav items, chips, key hints, the find button, the dialog, inputs, the Weight, the Lifecycle and inline code. Marks take 1px: family dots (0.6rem), swatches (0.75rem), coverage squares (0.75rem), priority squares (6px) and high-priority ticks (5px). The one circle is the project disc (1.05rem).

Lines carry meaning by weight and dash. Hairlines are 1px. Dashed blanks and the speculative outline are 1.5px. Family heads carry a 3px solid rule; the "No track yet" head carries a 3px dashed rule. The disclosure chevron is two 1.5px strokes, rotated.

The mark is the system in miniature: a 2×2 grid of 9px squares at 22px, one solid, one at 55% fill, one at 22% fill, and one dashed outline (1.5px stroke, dash 2.2 1.6). It is the fill ladder and the gap in one glyph.

### Named Rules
**The Dashed Blank Rule.** A dashed line means absent, not yet, or withdrawn: gap cells, the "?" blank, empty states, a Lifecycle that reads scaffold, not started or not stated, a Markdown table with no filled row, a missing README status, strips and baselines with no data, a retracted finding's border. A solid line never means absence.

## Components

### Shell
Ink band, sticky, quiet.
- **Structure:** mark and wordmark, then the descriptor "AI Verification Observatory" in Reversed Grey at 0.75rem, nine view links, the quick-find button, and the commit stamp at the right.
- **Nav links:** 0.8125rem at weight 500, Reversed Grey. Hover lifts to Reversed White over Reversed White mixed at 8%. The current view inverts to a Reversed White chip with ink text.
- **Quick-find button:** Reversed White at 7% fill with a 14% border and 2px corners, "Find" and a "/" key hint; the border brightens to 35% on hover. "/" or Cmd/Ctrl+K opens it.
- **Commit stamp:** two mono lines, "knowledge-base" over the short hash and date, linked to the tree at that commit.
- **Focus:** a 2px Reversed White outline on ink.
- **Below 64rem:** the nav scrolls sideways, centred on the current view at load. It fades at the right edge, and at the left edge too once scrolled.

### Track Cell (signature)
One research track, about 124 by 76px on the desktop Map.
- **Shape:** no radius, 4.6rem minimum height, padding 0.45rem 0.55rem 0.5rem.
- **Fill:** the maturity fill of its family (Fill Is Maturity Rule).
- **Top row:** the open-problem count (700, 0.8125rem, 100% width) followed by one 5px square per high-priority problem. At the right, the project disc: an ink circle with a reversed numeral (600, 0.6875rem), flipped to a Reversed White disc with a Deep numeral inside a deployable cell.
- **Foot:** the track name in the cell title style.
- **Paused or closed tracks:** greyscale in place. They keep their position.
- **Hover, focus, selected:** ink inversion; the disc flips to Reversed White with an ink numeral.
- **Linked:** a 2px inset ink ring.
- **Mini size:** 3.6rem minimum height, padding 0.4rem 0.5rem, the same 0.8125rem title. Used in tile rows and on the Plate.

### Gap Cell
A claim no track covers, drawn as a cell the table has not filled.
- **Style:** 1.5px dashed Third Ink border on Cool White Ground, "?" in the count slot, the claim title up to three lines at 0.8125rem, 90% width and weight 500. Gap cells stack 4px apart under the "No track yet" head.
- **Hover, focus, selected:** ink inversion, like every selected item: an ink ground, reversed text, and the border turns solid ink.
- **Linked:** the same 2px inset ink ring as a track cell.

### Claim Row and Coverage Strip
- **Structure:** a 5.25rem coverage column beside the claim text, body dense, a hairline below.
- **Coverage strip:** one 0.75rem square per covering track, in that track's family and maturity, sorted solid first, tiled 1px apart on Strong Hairline. A claim with no track shows the "?" blank: a 2rem by 1rem dashed box, its "?" at 0.6875rem and weight 700.
- **Hover:** the claim text underlines.
- **Selected:** ink inversion; the "?" blank's dash turns Reversed Grey.

### Linking and Motion
- **Linking:** hovering or focusing a track or claim inverts it. Linked cells take the inset ink ring; linked claim rows stay at full opacity. Every other cell and claim drops to opacity 0.2. A readout line above the table states the link in words.
- **Motion:** cells and claim rows transition opacity, background and colour over 180ms on the ease (cubic-bezier(0.16, 1, 0.3, 1)). The disclosure chevron turns on the same 180ms. Nothing enters, scrolls or animates on load. Reduced motion sets every transition to 0ms.

### Plate
Fixed furniture on every detail page: the same plate, in the same place.
- **Style:** Paper White, 1px Graphite Hairline border, no radius, no shadow, padding 1rem 1.1rem 1.1rem, 19rem wide.
- **Order:** the note type as a tag with its family dot; the key facts as a two-column list (terms in Third Ink at 0.75rem, values at 0.8125rem); then, under a hairline, the source file path in mono with an external-link arrow and "at" the short commit, with the date it last changed.
- **Status:** a project's or red-team target's Plate shows its status as a Lifecycle label.

### Weight
A finding's weight: status and strength, always together.
- **Style:** one strip with a 1px ink border and 2px corners, 0.75rem at weight 600, each segment padded 0.3rem 0.45rem: result (when present), strength, status.
- **Strength:** Blue-Grey Wash with ink text. A 1px ink rule divides it from the status; the result segment carries the same divider.
- **Reproduced:** the status segment fills Held Green with reversed text.
- **Retracted:** the border turns dashed Broke Red and the divider Broke Red, the strength strikes through in Third Ink, the status turns Broke Red. The finding stays in every list, its title struck through.
- **Negative result:** italic, in the same space as a positive one.

### Lifecycle
A project's or red-team target's status, in the words its source uses.
- **Style:** 0.75rem at weight 600, line height 1, padding 0.25rem 0.45rem, 1px ink border, 2px corners, ink text. The value is shown as written, with no case change.
- **Quiet:** "scaffold", "not started" or a missing value (shown as "not stated") takes a 1.5px dashed Third Ink border and Second Ink text. It reads as not running yet, or not stated.
- **Where:** the status column on the projects and red-team indexes, and the Status row on project and target Plates.

### Chips
- **Style:** Blue-Grey Wash, Second Ink text, 0.75rem at weight 600, padding 0.3rem 0.45rem, 2px corners. A family chip leads with its key-colour dot.
- **Hover (linked chips):** Graphite Hairline ground, ink text.
- **Wrapping:** inside a dense table a chip may wrap to a second line. On the projects index at 48rem and below, chips stay whole and the row wraps instead. Below 24rem any chip may wrap.

### Tile Row
A row of mini track cells: the tracks on a claim page and the related tracks on a track page.
- **Grid:** auto-fill columns of at least 9.5rem, 1px apart, inside 1px of padding.
- **Edges:** each tile draws its own 1px Graphite Hairline outline and the row has no background, so a short last row leaves ground, not a grey slab (Hairline Tiling Rule).

### Priority Mark
Three 6px squares, 2px apart, filled ink from the left; unfilled squares take Strong Hairline. One scale for priority everywhere.

### Inputs and Filters
- **Search input:** 1px Strong Hairline border, 2px corners, Paper White. Focus: a 2px ink outline and an ink border.
- **Filter options:** 2px corners, Blue-Grey Wash on hover; a checked option inverts to ink.
- **Below 60rem:** the filters fold into a "Filter problems" disclosure with a hairline below, closed on load unless the URL carries a filter.

### Disclosures
- **Marker:** a drawn chevron, not the browser marker: a 0.4rem box with 1.5px right and bottom strokes in the current colour, rotated -45° closed and 45° open.

### Quick Find
- **Dialog:** 40rem maximum, 12vh from the top, Paper White, 1px Strong Hairline border, 2px corners, the one shadow.
- **Field:** borderless at 1.125rem with a mono "esc" key hint.
- **Results:** a 6.5rem type column (with family dot) beside the title; the active result inverts to ink.

### Dense Tables
- **Heads:** 0.75rem at weight 600 in Second Ink, sticky under the shell on Cool White Ground, Strong Hairline below.
- **Rows:** body dense, a Graphite Hairline below each, Blue-Grey Wash on hover, numbers right-aligned.
- **Columns:** index tables fix their widths with a colgroup (see Layout).
- **Phones:** heads and colgroups hide and each row wraps: the title takes the full width and the other cells follow it, with counts carrying their label in Third Ink.

### Benchmark Chart
- **Scale:** one log scale for every rung. An ink bar runs from the left edge to the system's multiple of production serving, labelled at its end.
- **Key:** a 3px Held Green rule at the left edge marks 1×, production serving. The same 3px green mark sits beside each rung's "Production serving" line, and the caption names it as the key.
- **No data:** a dashed Strong Hairline note on the strip.
- **Below 40rem:** measure rows stack, each label above its value and range.

### Empty States
- **Box:** a 1.5px dashed Strong Hairline box, padding 1.25rem 1.5rem, 70ch maximum, the lead sentence in ink at weight 650. An absence is stated, not filled.
- **Empty table:** a Markdown table with no filled row renders one "none yet" row: a single cell across every column, 1.5px dashed Third Ink, Second Ink text.
- **Missing status:** a project whose README has no status section shows a dashed Third Ink line at 0.75rem naming the README file and the commit read.

## Do's and Don'ts

### Do:
- **Do** set a family with `data-area` and take every fill from `--solid`, `--tint`, `--pale`, `--key` and `--deep`.
- **Do** map maturity to fill exactly: deployable solid with reversed text, engineering tint, research pale, speculative paper white with a 1.5px inset outline in the family key.
- **Do** draw every gap as a dashed blank (1.5px dashed Third Ink) with "?", where the missing item would sit.
- **Do** tile modules on 1px hairlines: a 1px gap over a hairline-coloured ground, cells sharing edges.
- **Do** show a finding's status and strength together, every time, with the Weight.
- **Do** show a project's or target's status with the Lifecycle, dashed when it reads scaffold, not started or not stated.
- **Do** keep retracted findings in place, marked: dashed Broke Red border, strength struck through.
- **Do** give every detail page the Plate in the same position, ending with the source file at the commit the build read.
- **Do** carry type hierarchy with Archivo's width and weight, and keep figures tabular.
- **Do** turn the table into one section per family at 48rem and below, cells two to a row.
- **Do** keep page copy precise: no "secure", "proven" or "verified" without saying what and under which assumption.

### Don't:
- **Don't** use ink inversion for anything but the selected or current item.
- **Don't** add a hue that does not name a family. Held Green and Broke Red are the only state colours.
- **Don't** add a fifth fill density, or tint a gap to make the table look complete.
- **Don't** hide a retracted finding, a paused track or an uncovered claim. Restyle it in place.
- **Don't** shadow a surface that rests on the page. The quick-find dialog is the one raised surface.
- **Don't** round a corner past 2px. The project disc is the one circle.
- **Don't** set prose, labels or headings in Chivo Mono.
- **Don't** set text in uppercase outside the Plate tag.
- **Don't** shrink the table to fit a phone.
- **Don't** add entrance motion, scroll effects or decorative transitions. State changes take 180ms on opacity, background and colour.
- **Don't** draw relations as a node-link graph or lay entities out as a card grid.
