# Product

<!-- impeccable:product-schema 1 -->

Inferred from `README.md`, `AGENTS.md` and the maintainer's brief of 2026-12-02 ("build the clean and slick actual platform … strong identity and soul … index the data as static data for now"). The first design interview was skipped at the maintainer's instruction to proceed autonomously. An init interview on 2026-12-02 confirmed the primary reader and public access. Lines marked *(inferred)* are still unconfirmed.

## Platform

web

## Stack

Next.js (App Router), React, TypeScript, plain CSS with custom properties, system fonts. A Node script indexes the source repositories into one committed JSON snapshot that the app reads at build time; every view is prerendered from it. Chosen on 2026-12-02, replacing a first Astro build, when the maintainer asked for "an actual modern webapp stack … a dynamic ambitious lab platform". Vercel hosts it, chosen by the maintainer on 2026-12-02. The live data pipeline and backend are still deferred.

## Users

| Reader | Comes for | Leaves with |
|---|---|---|
| Researcher (cryptography, hardware, ML, policy) | a problem to work on | an open problem in their field, what is known, who to talk to |
| Funder | where money would move the field | gaps by claim, maturity by track, which work needs funding |
| Policymaker | what can be verified today | each claim with its evidence and what a dishonest party can still do |
| Team in the organisation | what the other teams found | findings on their track, negative ones included |
| Coding agent | context before a task | the same map, as structured data |

Primary reader for the first release, confirmed 2026-12-02: the researcher and the funder. They read at a desk, often arriving from a link to one track, problem or claim *(inferred)*.

## Product Purpose

The research platform of the AI Verification Observatory. It reads the organisation's repositories, chiefly the knowledge base, and renders them as one navigable map of claims, tracks, open problems, projects, findings and sources. Success: a reader finds where AI verification research stands on the claim or problem they care about, and what is still open, in under a minute, with every fact traceable to a file and commit.

## Positioning

The lab adds no facts. Every claim an agreement might ask to verify is shown with the research tracks that give evidence for it; claims with no track are shown as gaps. Every result carries its status and strength, retracted results stay visible, and each fact links to the file and commit the build read. The external AI Verification Tech Map catalogues mechanisms; the lab maps questions, open problems and the organisation's own results.

## Operating Context

- Data lives in Markdown with flat frontmatter in `ai-verification-observatory/knowledge-base`, validated by its `scripts/check.py`. Note types: claim, track, problem, finding, project, source.
- Benchmark results come from `inference-proofs` release indexes and claim cards.
- Red-team targets come from `redteam-pouw` `targets/*/README.md`.
- Other repositories (`redteam`, `autoresearch`, `poc-*`) are scaffolds; their README status is the only data they hold today.
- Fixes to data happen by pull request to the repository that holds it, never in the lab.

## Capabilities and Constraints

- Render, never author. No result, number, status or claim is written into the lab.
- Link every fact to its source file and the commit the build read.
- Show `status` and `strength` wherever a finding appears; never drop `retracted` findings.
- Parse the schema `check.py` defines; do not fork it.
- A note that does not parse, or a link to a missing note, breaks the build with the file named.
- Pages load without a spinner and work without JavaScript where they can; read well on a phone.
- Public: anyone can open the lab, no sign-in (confirmed 2026-12-02).
- The maintainer asked for "a dynamic ambitious lab platform". Which capabilities that means beyond the read-only map is not chosen; the candidates are live data, contributions from a page, accounts that follow notes, and agent access.
- Undecided: live data pipeline, contract with other repositories, domain, contribution flow, agent access format.

## Brand Commitments

- Name: "Lab", part of the AI Verification Observatory.
- Voice: plain, dense, active voice, short sentences. Numbers carry units and conditions.
- Precise language: never "secure", "proven" or "verified" without saying what and under which assumption.
- Licences: code Apache-2.0, text CC BY 4.0.
- Visual direction, set by the maintainer on 2026-12-02: the category standard for a research dashboard, finished to the level of Apple's own apps. "Apple-like glassmorphism, premium look and feel, subtle elegance." Rejected: a marketing-site feel, glass or blur that costs legibility, and AI-product clichés (dark neon, glows, gradient blobs).
- The mark: three filled squares and one dashed square, for maturity and the gap a claim leaves. The README badge colour `#0a3d62` is a shields.io default, not a brand commitment *(inferred)*.

## Evidence on Hand

- Knowledge base at commit `0e3910d`: 35 tracks, 87 problems (22 high priority), 23 claims (3 gaps), 4 projects, 34 sources, 0 findings.
- `inference-proofs` release v1.0 board at commit `dae2811`: level L1, three model rungs (Llama 4 Maverick, Llama 3.1 8B, GPT-2), its claim cards and the README's control table. v0.1 is archived and not shown.
- `redteam-pouw` at commit `0c25bbb`: 3 engagement targets, all `not started`. No attack results exist yet.
- No findings exist yet. The findings feed must show that absence honestly, not fill it.
- No testimonials, users, press or funding figures exist. Do not fabricate any.

## Product Principles

1. Gaps are content. A claim with no track and a track with no project are shown, not hidden.
2. Weight is always visible. Status and strength travel with every result.
3. Every fact links back to the file and commit it came from.
4. Negative results get the same space as positive ones.
5. Fast and plain. No spinner, no client fetch for build-time data.

## Accessibility & Inclusion

WCAG 2.2 AA *(inferred)*. Readable in a terminal-width window and on a phone (stated in the README principles).
