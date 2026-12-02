---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/layout.tsx","src/components/Coverage.tsx"]
---

# Lab: Overview (home) and the app shell

Scope: the whole Lab web app. Primary surface is the Overview at `/`; every other view (claims, tracks, problems, findings, projects, benchmarks, red team, sources) inherits its shell and world. Visitor mode: Operate on the Overview and index views, Read on detail pages.

Audience and job: a researcher or funder finds where AI verification research stands on one claim or problem and what is open, then leaves with a file and commit to cite. Read at a desk first, also on a shared screen and on phones.

Constraints: render, never author; every fact links to file and commit; status and strength wherever a finding appears; gaps shown; no client fetch; pages read without JavaScript; phone-readable. The maintainer pinned "Apple-like glassmorphism, premium, subtle elegance" and rejected marketing-site feel, glass that costs legibility, and AI-product clichés (2026-12-02). Craft bar: Apple's own apps.

## Direction contract

THESIS: A research dashboard as the category ships it, at the finish of Apple's own apps: a glass sidebar of views, a translucent toolbar over scrolling content, sheets of tables, an inspector on every note, Spotlight-style search. It refuses the marketing hero, the big-number tile row, and glass used as decoration.

OWN-WORLD: Light. Window grey #f5f5f7 under white sheets with hairline separators; frosted material only on the sidebar, toolbar, find panel and sticky headers. System type (San Francisco on Apple devices), tabular figures. Apple blue #0071e3 for selection, focus and links. Seven area hues from Apple's system palette in accessible inks; maturity is chip fill: solid, tint, wash, outline. Gaps are dashed. Corners 12px on sheets, 8px on controls; soft offset shadows only on floating surfaces.

STORY: The reader sees the field in one sentence and every track by area and maturity, reads which claims have evidence and which are gaps, opens a note, and cites the file at commit from its inspector.

FIRST VIEWPORT: 248px glass sidebar: app icon and name, search field (⌘K), views with icons and counts, the seven areas with colour dots, the commit read. Main: sticky toolbar; large title "Overview" with a one-line summary carrying the counts inline; the Areas sheet, seven rows of track chips filled by maturity; the Coverage sheet starts below. Signature interaction: in the Coverage matrix (claims by category against the seven areas), pointing at a track lights every claim it gives evidence for and a readout states the relation; ⌘K opens a Spotlight panel. Motion grammar: 160ms hover, 200ms panel open with slight scale, toolbar material driven by scroll; nothing animates on load.

FORM: the category standard (canon), chosen by the maintainer over the rolled direction (Spatial Glass); seed:7386c164e9e7d348

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Dark appearance: the use scene (desk in daylight, shared screens) sets light; dark is not built.
- Agent access format (README question 7) and contribution flow (question 5).
