# Product

<!-- impeccable:product-schema 1 -->

Inferred from `README.md`, `AGENTS.md` and the maintainer's brief of 2026-12-02 ("build the clean and slick actual platform … strong identity and soul … index the data as static data for now"). The design interview was skipped at the maintainer's instruction to proceed autonomously. Lines marked *(inferred)* were not confirmed in an interview.

## Platform

web

## Stack

Next.js (App Router), React, TypeScript, plain CSS with custom properties, self-hosted fonts. A Node script indexes the source repositories into one committed JSON snapshot that the app reads at build time; every view is prerendered from it. Chosen on 2026-12-02, replacing a first Astro build, when the maintainer asked for "an actual modern webapp stack … a dynamic ambitious lab platform". Vercel hosts it, chosen by the maintainer on 2026-12-02. The live data pipeline and backend are still deferred.

## Users

| Reader | Comes for | Leaves with |
|---|---|---|
| Researcher (cryptography, hardware, ML, policy) | a problem to work on | an open problem in their field, what is known, who to talk to |
| Funder | where money would move the field | gaps by claim, maturity by track, which work needs funding |
| Policymaker | what can be verified today | each claim with its evidence and what a dishonest party can still do |
| Team in the organisation | what the other teams found | findings on their track, negative ones included |
| Coding agent | context before a task | the same map, as structured data |

Primary reader for the first release *(inferred)*: the researcher and the funder, reading at a desk, often arriving from a link to one track, problem or claim.

## Product Purpose

The research platform of the AI Verification Observatory. It reads the organisation's repositories, chiefly the knowledge base, and renders them as one navigable map of claims, tracks, open problems, projects, findings and sources. Success: a reader finds where AI verification research stands on the claim or problem they care about, and what is still open, in under a minute, with every fact traceable to a file and commit.

## Positioning

The lab adds no facts. Every claim an agreement might ask to verify is shown with the research tracks that give evidence for it; claims with no track are shown as gaps. Every result carries its status and strength, retracted results stay visible, and each fact links to the file and commit the build read. The external AI Verification Tech Map catalogues mechanisms; the lab maps questions, open problems and the organisation's own results.

## Operating Context

- Data lives in Markdown with flat frontmatter in `ai-verification-observatory/knowledge-base`, validated by its `scripts/check.py`. Note types: claim, track, problem, finding, project, source.
- Benchmark results come from `inference-proofs` release indexes and claim cards.
- Other repositories (`redteam`, `redteam-pouw`, `autoresearch`, `poc-*`) are scaffolds; their README status is the only data they hold today.
- Fixes to data happen by pull request to the repository that holds it, never in the lab.

## Capabilities and Constraints

- Render, never author. No result, number, status or claim is written into the lab.
- Link every fact to its source file and the commit the build read.
- Show `status` and `strength` wherever a finding appears; never drop `retracted` findings.
- Parse the schema `check.py` defines; do not fork it.
- A note that does not parse, or a link to a missing note, breaks the build with the file named.
- Pages load without a spinner and work without JavaScript where they can; read well on a phone.
- Undecided: live data pipeline, contract with other repositories, domain, contribution flow, agent access format.

## Brand Commitments

- Name: "Lab", part of the AI Verification Observatory.
- Voice: plain, dense, active voice, short sentences. Numbers carry units and conditions.
- Precise language: never "secure", "proven" or "verified" without saying what and under which assumption.
- Licences: code Apache-2.0, text CC BY 4.0.
- No logo or visual identity exists yet. The README badge colour `#0a3d62` is a shields.io default, not a brand commitment *(inferred)*.

## Evidence on Hand

- Knowledge base at commit `0e3910d`: 35 tracks, 87 problems (22 high priority), 23 claims (3 gaps), 4 projects, 33 sources, 0 findings.
- `inference-proofs` release v0.1: 6 configurations (FlashProve, SASH, reference serving), control outcomes, 2 draft claim cards, every number at tier `reported`.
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
