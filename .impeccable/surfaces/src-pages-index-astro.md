---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/app/page.tsx"
related_targets: ["src/components/MapTable.tsx", "src/app/layout.tsx"]
---

# Lab: Map (home) and the platform shell

Scope: the whole Lab web app. Primary surface is the Map at `/`; every other view (claims, tracks, problems, findings, projects, benchmarks, sources) inherits its shell and world. Visitor mode: Operate on the Map and index views, Read on detail pages.

Audience and job: a researcher or funder at a desk finds where AI verification research stands on one claim or problem and what is open, then leaves with a file and commit to cite. Policymakers read claims and coverage. Agents read the same data.

Constraints: render, never author; every fact links to file and commit; status and strength wherever a finding appears; gaps shown; no client fetch; works without JavaScript except the hover linking and filters; phone-readable. Decided unattended at the maintainer's instruction; no decision page was served.

## Direction contract

THESIS: The field drawn the way Mendeleev drew chemistry: one table of every research track, grouped by family, solid where the field is ready and hollow where it is not, with the blanks left in on purpose. It refuses the glowing node-link knowledge graph and the card-grid dashboard.

OWN-WORLD: Cool white ground, blue-black ink, 1px graphite hairlines that tile cells edge to edge. Seven family hues, one per agenda area, each at four fill densities: maturity is fill, solid for deployable, tint for engineering, pale for research, outline only for speculative. A gap is a dashed blank with a question mark. Selection is ink inversion and nothing else uses it. One grotesk family across widths for cells, labels and prose; tabular figures; mono only for commits, hashes and measured values.

STORY: In one look the reader sees which areas are ready, which are open, and which claims no research covers. Hovering a claim lights the tracks that give evidence for it. They open a track or problem and leave with a file and commit to cite.

FIRST VIEWPORT: 52px top bar: wordmark left, nine views, quick find, commit stamp right. Title row: one H1 sentence, inline counts, fill legend. Left about 62%: the track table, seven family columns, cells about 124 by 76 stacked solid to hollow, open-problem count top left, project marker top right. The gap claims sit in the table as dashed blank cells under a No track yet head. Right: claims by category, each with family-coloured coverage squares. Hover or focus links claims and tracks; the rest dims.

FORM: candidate 3 of 7, Mendeleev's periodic table with predicted gaps. seed:e920baed32885e99
- Raise from split-flap concourse: rows restyle, never leave the grid. Retracted findings and closed tracks change style in place.
- Raise from midnight transit diagram (competitive): focus the chosen corridor and keep the network as context; phones get family sections, never a shrunken table.
- Raise from character goods catalog: fixed furniture. Every entity carries the same plate (type, status, source file at commit) in the same position.
- Raise from orienteering map: one reserved selection treatment rides above the family colours and never encodes data.
- Raise from botanical folio: one scale. Counts and measures on a page compare on a shared scale.
- Raise from Japanese high-density web: hairline density. Modules tile edge to edge on 1px rules, no whitespace inflation.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Agent access format (README question 7) and contribution flow (question 5).
