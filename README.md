<div align="center">

# Lab

**Where does AI verification research stand, and what is still open?**

[![Status: first build](https://img.shields.io/badge/status-first%20build-lightgrey)](#status)
[![Stack: Next.js](https://img.shields.io/badge/stack-Next.js-lightgrey)](#stack)
[![Licence: Apache-2.0 + CC BY 4.0](https://img.shields.io/badge/licence-Apache--2.0%20%2B%20CC%20BY%204.0-D22128)](#repository)
[![AI Verification Observatory](https://img.shields.io/badge/org-AI%20Verification%20Observatory-0a3d62)](https://github.com/ai-verification-observatory)

</div>

The research platform of the AI Verification Observatory. It reads the organisation's repositories and turns them into one map you can navigate: which claims an agreement might ask to verify, which research tracks give evidence for them, which problems are still open, who works on what, and what each experiment found.

The lab adds no facts of its own. Every page renders what a repository already records, links to the file and commit it came from, and shows each result's status and strength. If a number is wrong, the fix is a pull request to the repository that holds it, and the lab picks it up.

## Status

First build. A Next.js app renders every view from a snapshot of the source repositories committed in `src/data/`, prerendered at build time. The snapshot is refreshed by hand with `npm run index`; the live data pipeline ([question 2](#open-questions)) is still open. Run it with `npm install && npm run dev`. CI runs `npm run check` and `npm run build` on every pull request and on `main`; Vercel deploys `main` and builds a preview of each pull request.

## Contents

- [Who it is for](#who-it-is-for)
- [Views](#views)
- [Data sources](#data-sources)
- [Open questions](#open-questions)
- [Stack](#stack)
- [Data pipeline, interim](#data-pipeline-interim)
- [Principles](#principles)
- [Where this fits](#where-this-fits)
- [Decisions](#decisions)
- [Repository](#repository)

## Who it is for

| Reader | Comes for | Leaves with |
|---|---|---|
| **Researcher** | a problem to work on | an open problem in their field (cryptography, hardware, ML, policy), what is known, and who to talk to |
| **Funder** | where money would move the field | gaps by claim, maturity by track, and which work needs contracts, grants or prizes |
| **Policymaker** | what can be verified today | each claim with the evidence that exists for it and what a dishonest party can still do |
| **Team in the organisation** | what the other teams found | findings on their track, including negative ones |
| **Coding agent** | context before a task | the same map, as structured data |

## Views

| View | Shows | Built from |
|---|---|---|
| **Map** | claims, tracks, problems and projects as one graph, filterable by area and maturity | knowledge-base frontmatter |
| **Claims** | every claim with its covering tracks; claims with none are marked as gaps | `claims/` |
| **Track** | the question, approaches, findings, open problems, sources and related tracks | `tracks/`, `problems/`, `findings/`, `sources/`, `projects/` |
| **Problems** | a board of open problems, filterable by kind (math, hardware, empirical, policy), priority and status | `problems/` |
| **Findings** | a feed of results, positive and negative, each with its strength, status and evidence commit | `findings/` |
| **Projects** | each repository with its status, latest progress update and findings | `projects/` and the repositories themselves |
| **Benchmarks** | results with their claim cards and correctness gates, as the benchmark publishes them | [inference-proofs](https://github.com/ai-verification-observatory/inference-proofs) |
| **Red team** | engagements, attacks that broke a target and attacks it held against | [redteam](https://github.com/ai-verification-observatory/redteam) |
| **Sources** | papers, posts and code the tracks rely on | `sources/` |

## Data sources

| Repository | What the lab reads | Contract |
|---|---|---|
| [knowledge-base](https://github.com/ai-verification-observatory/knowledge-base) | claims, tracks, problems, findings, projects, sources | Markdown with flat frontmatter, validated by its `scripts/check.py` |
| [inference-proofs](https://github.com/ai-verification-observatory/inference-proofs) | benchmark results and claim cards | to be agreed, see question 3 |
| [redteam](https://github.com/ai-verification-observatory/redteam) and [redteam-pouw](https://github.com/ai-verification-observatory/redteam-pouw) | engagement scopes and attack logs, once public | to be agreed |
| [autoresearch](https://github.com/ai-verification-observatory/autoresearch) | loop runs and the findings they drafted | to be agreed |
| `poc-*` repositories | README status and decisions | knowledge-base project notes point to them |
| [AI Verification Tech Map](https://trustbutveri.fyi/) | external catalogue of mechanisms and implementations | linked, not copied |

The knowledge base is the spine. Other repositories feed it findings, and the lab links each finding back to the repository and commit that produced it.

## Open questions

Each answer becomes its own section of this README.

| # | Question | What the answer must say | Answer |
|---|---|---|---|
| 1 | Stack | Framework, language and styling. A static site built from the repositories is the default to beat: no server, no database, every page reproducible from a commit. | [answered](#stack) |
| 2 | Data pipeline | Build-time read of pinned commits, or runtime reads from the GitHub API. How fast an update in a repository shows up, and how a build pins what it read. | [interim answer](#data-pipeline-interim); the live pipeline is open |
| 3 | Contract with other repositories | What each repository exposes for the lab (a results file, a frontmatter folder, a release asset), and who keeps it stable. | open |
| 4 | First release | Which views ship first, for which reader. The map, claims and problems from the knowledge base need nothing else. | open |
| 5 | Contributions | Whether readers can suggest an edit from a page, and how that becomes a pull request to the right repository. | open |
| 6 | Hosting and domain | Where it runs, under which domain, and who holds access. | Vercel ([decision](#decisions)); domain and access open |
| 7 | Agent access | Whether the lab also publishes the map as structured data (for example JSON or an MCP server) for coding agents. | open |

## Stack

[Next.js](https://nextjs.org) (App Router) with React, TypeScript and plain CSS. Every view is prerendered at build time from the committed snapshot, so each page is still reproducible from a commit and loads as HTML; navigation between views then happens in the browser without a full reload. Five components run in the browser: the Overview's coverage linking, the sortable tracks table, the problem filters, quick find (`/` or Cmd-K) and the sidebar. They receive plain props from the server; the snapshot itself never ships to the browser. Each page reads without JavaScript; on a phone the sidebar opens as a native popover, also without JavaScript. Type is the reader's system font (San Francisco on Apple devices, Segoe UI on Windows), with its monospace for commits, paths and hashes, so no font is downloaded. Dependencies: `next`, `react`, `react-dom`, `marked` for note bodies; `yaml`, TypeScript and type packages for development.

The visual system is in `DESIGN.md`. The table on the map borrows Mendeleev's: one column per agenda area, fill density for maturity (solid for deployable, outline for speculative), and a dashed blank for a claim no track covers.

## Data pipeline, interim

`scripts/index.mjs` writes one snapshot to `src/data/`, which is committed:

| File | Read from | How |
|---|---|---|
| `kb.json` | a local clone of knowledge-base (`KB_PATH`, default `../knowledge-base`) | runs its `scripts/check.py` first and stops on any error; parses notes with check.py's own `frontmatter()` and `SCHEMA`; takes value order and meanings from its `AGENTS.md` and stops if they disagree with check.py; refuses a clone with uncommitted changes |
| `repos.json` | the organisation's public repositories on GitHub | title, question and `## Status` section of each README, at the commit its default branch pointed to |
| `benchmarks.json` | inference-proofs `releases/v1.0/board.json`, its claim cards and its README's control table | at the same commit |
| `redteam.json` | redteam-pouw `targets/*/README.md` | at the same commit |

Every page links each fact to its file at the commit the snapshot read. Set `GITHUB_TOKEN` to lift the GitHub API rate limit. Refresh with `npm run index`, review the diff in `src/data/`, and commit it.

## Principles

1. **Repositories are the source of truth.** The lab stores nothing a repository does not. No hand-edited content in this repository beyond page copy.
2. **Every fact links back** to the file and commit it came from.
3. **Weight is always visible.** A finding shows its status (`reported`, `reproduced`, `retracted`) and strength (`cryptographic`, `sampled`, `timed`, `argued`...) wherever it appears. A retracted finding stays visible, marked.
4. **Gaps are content.** A claim with no track and a track with no project are shown, not hidden.
5. **Negative results get the same space** as positive ones.
6. **Precise language.** The lab never says a mechanism is "secure" or that something is "proven" unless the source says what and under which assumption.
7. **Fast and plain.** Pages load without a spinner, work without JavaScript where they can, and read well on a phone and in a terminal.

## Where this fits

| Repository | Role |
|---|---|
| [knowledge-base](https://github.com/ai-verification-observatory/knowledge-base) | The data: claims, tracks, problems, findings, projects, sources |
| [inference-proofs](https://github.com/ai-verification-observatory/inference-proofs), [redteam](https://github.com/ai-verification-observatory/redteam), [autoresearch](https://github.com/ai-verification-observatory/autoresearch), `poc-*` | Experiments whose results the lab shows |
| This repository | The platform that renders all of it |

## Decisions

Every choice of stack, pipeline, contract and hosting lands here, with its reason.

| Date | Decision | Why |
|---|---|---|
| 2026-12-02 | The knowledge base is the lab's primary data source | It already holds typed, validated frontmatter for claims, tracks, problems, findings, projects and sources |
| 2026-12-02 | Stack: Astro, static output, TypeScript, plain CSS, self-hosted fonts | Every page is reproducible from a commit with no server; zero JavaScript by default, small scripts only where interaction earns it |
| 2026-12-02 | Interim pipeline: a committed snapshot in `src/data/`, written by `scripts/index.mjs` | Lets the views be built and reviewed before the live pipeline is chosen; each fact still carries its file and commit |
| 2026-12-02 | Parse the knowledge base with its own `check.py`; take value order and meanings from its `AGENTS.md` | Rule 4: read the schema, do not fork it |
| 2026-12-02 | Benchmarks read inference-proofs release v1.0 | Its README presents v1.0 as the current board; v0.1 is archived there and shown nowhere |
| 2026-12-02 | Stack: Next.js (App Router), React, TypeScript, plain CSS. Replaces Astro | The maintainer asked for a dynamic web app, not a static site. Every view is still prerendered from the committed snapshot, and the URLs, design and behaviour are unchanged. The same code can later add request-time data, route handlers and shared client state once the pipeline, contribution and agent-access questions are answered. Hosting stays open: `next build` runs on any Node host |
| 2026-12-02 | CI: a GitHub Actions workflow runs `npm run check` and `npm run build` on every pull request and push to `main`, on the Node version pinned in `package.json` | The build is what enforces rule 5, so it must pass before a human merges. Vercel reads the same `engines.node`, so CI and the deployment build on one Node version |
| 2026-12-02 | Hosting: Vercel, through its GitHub integration. Production deploys from `main`; each pull request gets a preview deployment | The maintainer chose it. It builds Next.js with no configuration file, shows reviewers each pull request running before merge, and keeps no deploy token in this repository. The domain and who holds access stay open (question 6) |
| 2026-12-02 | The lab is public: anyone can open it, with no sign-in | The maintainer chose it. The readers in § Who it is for include funders and policymakers outside the organisation |
| 2026-12-02 | Visual design: a research dashboard in the manner of Apple's own apps. A frosted sidebar and toolbar, white sheets on window grey, system type, an inspector on every note. Replaces the periodic-table design | The maintainer asked for a full redesign with an Apple-like glass look and chose the category standard over a more expressive direction. Glass is used only where content scrolls beneath it, so it never costs legibility. `DESIGN.md` holds the system |

## Repository

Part of the [AI Verification Observatory](https://github.com/ai-verification-observatory). Code is licensed under [Apache-2.0](LICENSE); text under [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Coding agents read [AGENTS.md](AGENTS.md) first.

Missing a view, or found a page that misstates a result? [Open an issue](https://github.com/ai-verification-observatory/lab/issues). If the error is in the data, fix it in the repository that holds it.
