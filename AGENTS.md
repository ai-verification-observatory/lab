# AGENTS.md

Instructions for coding agents and humans working in this repository. `CLAUDE.md` imports this file, so every agent reads the same rules.

## Project

The research platform of the AI Verification Observatory. It reads the organisation's repositories, mainly the [knowledge base](https://github.com/ai-verification-observatory/knowledge-base), and renders them as one navigable map of claims, tracks, open problems, projects and findings. `README.md` holds the readers, the views, the data sources, the open questions and the decisions. Where an open question is still blank, ask a maintainer before building on an assumption.

## Stack

Astro (static output), TypeScript, plain CSS. Data comes from a committed snapshot in `src/data/`, written by `scripts/index.mjs`; see `README.md` § Data pipeline, interim. The live pipeline, hosting and the contract with other repositories are not chosen. Do not pick them yourself. Record every decision and its reason in `README.md` § Decisions.

Visual decisions live in `DESIGN.md` and product context in `PRODUCT.md`. Read both before changing a page.

## Rules

1. **Render, never author.** Facts come from the source repositories. Do not write a result, number, status or claim into this repository. If the data is wrong or missing, open a pull request to the repository that holds it.
2. **Link every fact to its source**: the file, and the commit the build read.
3. **Show weight.** Wherever a finding appears, show its `status` and `strength`. Never drop `retracted` findings; mark them.
4. **Read the schema, do not fork it.** The knowledge base's `AGENTS.md` and `scripts/check.py` define note types and allowed values. Parse what they define. If the lab needs a new key, propose it there first.
5. **Fail loudly on bad data.** A note that does not parse, or a link to a missing note, breaks the build with the file named. Never skip it silently.
6. **Keep it fast and plain.** No dependency for what a few lines do. No client-side fetch for data that can be read at build time.
7. **No secrets, hosts or personal data** in code, content or commit messages. Personal data stops at GitHub handles.
8. **Precise language** in page copy. No "secure", "proven" or "verified" without saying what and under which assumption.
9. **Humans merge.** Agents open pull requests.

## Knowledge base

Shared findings live in https://github.com/ai-verification-observatory/knowledge-base.

- Before changing how a note type is shown, read the knowledge base's `AGENTS.md`, `templates/` and `scripts/check.py`.
- A view that needs data the knowledge base does not hold starts as a pull request there, not as content here.

## Commands

```bash
npm install
npm run index    # refresh src/data/ from ../knowledge-base (KB_PATH overrides) and GitHub; GITHUB_TOKEN lifts rate limits
npm run dev      # local server at http://localhost:4321
npm run build    # static site in dist/; fails on a link to a missing note
npm run check    # astro check (types) and node tests
```

Never edit `src/data/` by hand: rerun the indexer and commit its output.

## Layout

| Path | What |
|---|---|
| `README.md` | readers, views, data sources, open questions, principles, decisions |
| `AGENTS.md` | this file |
| `CLAUDE.md` | imports this file |
| `LICENSE`, `LICENSES/` | Apache-2.0 for code, CC BY 4.0 for text |
| `PRODUCT.md`, `DESIGN.md` | product context and the visual system |
| `scripts/` | `index.mjs`, the indexer that writes `src/data/` |
| `src/data/` | the committed snapshot every page is built from |
| `src/lib/` | typed access to the snapshot, relations, Markdown rendering, number formatting |
| `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/` | the views, shared components, the shell and the design tokens |
| `public/` | files served as they are (the icon) |
| `.impeccable/` | design-tool records: the Map's direction contract |

Add a row for each top-level folder you create.

## Writing style

Plain, dense, active voice, short sentences. Numbers carry units and conditions.
