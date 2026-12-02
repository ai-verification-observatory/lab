<div align="center">

# Lab

**Where does AI verification research stand, and what is still open?**

[![Status: scaffold](https://img.shields.io/badge/status-scaffold-lightgrey)](#status)
[![Stack: undecided](https://img.shields.io/badge/stack-undecided-lightgrey)](#decisions)
[![Licence: Apache-2.0 + CC BY 4.0](https://img.shields.io/badge/licence-Apache--2.0%20%2B%20CC%20BY%204.0-D22128)](#repository)
[![AI Verification Observatory](https://img.shields.io/badge/org-AI%20Verification%20Observatory-0a3d62)](https://github.com/ai-verification-observatory)

</div>

The research platform of the AI Verification Observatory. It reads the organisation's repositories and turns them into one map you can navigate: which claims an agreement might ask to verify, which research tracks give evidence for them, which problems are still open, who works on what, and what each experiment found.

The lab adds no facts of its own. Every page renders what a repository already records, links to the file and commit it came from, and shows each result's status and strength. If a number is wrong, the fix is a pull request to the repository that holds it, and the lab picks it up.

## Status

Scaffold. No code and no chosen stack. The [open questions](#open-questions) are answered before any code is written.

## Contents

- [Who it is for](#who-it-is-for)
- [Views](#views)
- [Data sources](#data-sources)
- [Open questions](#open-questions)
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
| 1 | Stack | Framework, language and styling. A static site built from the repositories is the default to beat: no server, no database, every page reproducible from a commit. | open |
| 2 | Data pipeline | Build-time read of pinned commits, or runtime reads from the GitHub API. How fast an update in a repository shows up, and how a build pins what it read. | open |
| 3 | Contract with other repositories | What each repository exposes for the lab (a results file, a frontmatter folder, a release asset), and who keeps it stable. | open |
| 4 | First release | Which views ship first, for which reader. The map, claims and problems from the knowledge base need nothing else. | open |
| 5 | Contributions | Whether readers can suggest an edit from a page, and how that becomes a pull request to the right repository. | open |
| 6 | Hosting and domain | Where it runs, under which domain, and who holds access. | open |
| 7 | Agent access | Whether the lab also publishes the map as structured data (for example JSON or an MCP server) for coding agents. | open |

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

## Repository

Part of the [AI Verification Observatory](https://github.com/ai-verification-observatory). Code is licensed under [Apache-2.0](LICENSE); text under [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Coding agents read [AGENTS.md](AGENTS.md) first.

Missing a view, or found a page that misstates a result? [Open an issue](https://github.com/ai-verification-observatory/lab/issues). If the error is in the data, fix it in the repository that holds it.
