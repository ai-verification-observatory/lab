#!/usr/bin/env node
// Index the Observatory's repositories into one static snapshot under src/data/.
// The knowledge base is read from a local clone and validated by its own scripts/check.py.
// Other repositories are read from GitHub at the commit each one's default branch points to.
// shortcut: snapshot is committed and refreshed by hand (`npm run index`); replace with the
// live pipeline once README question 2 is answered.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ORG = 'ai-verification-observatory';
const KB = resolve(process.env.KB_PATH ?? '../knowledge-base');
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data');
const BENCH_RELEASE = 'v1.0';
const REDTEAM_REPO = 'redteam-pouw';

const fail = (msg) => { console.error(`index: ${msg}`); process.exit(1); };
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 64 << 20 });

// ---------- knowledge base ----------

function checkKb() {
  try { run('python3', ['-B', 'scripts/check.py'], KB); }
  catch (e) { fail(`knowledge base check failed at ${KB}\n${e.stdout ?? ''}${e.stderr ?? ''}`); }
}

// Parse with check.py's own frontmatter() and SCHEMA, so the lab never forks the schema.
const EXPORT_PY = `
import sys, json
sys.path.insert(0, 'scripts')
import check
notes = {}
for folder in check.SCHEMA:
    for p in sorted((check.ROOT / folder).glob('*.md')):
        text = p.read_text()
        parts = text[4:].split('\\n---\\n', 1)
        notes.setdefault(folder, {})[p.stem] = {'fm': check.frontmatter(text), 'body': parts[1] if len(parts) == 2 else ''}
    notes.setdefault(folder, {})
print(json.dumps({
    'schema': {f: {k: (sorted(v) if v else None) for k, v in s.items()} for f, s in check.SCHEMA.items()},
    'listrefs': check.LISTREFS,
    'notes': notes,
}))
`;

// AGENTS.md lists allowed values in their meaningful order (deployable before speculative);
// check.py holds them as sets. Take the order from AGENTS.md and fail if the two disagree.
function orderedSchema(schema) {
  const agents = readFileSync(`${KB}/AGENTS.md`, 'utf8');
  const order = {};
  for (const row of agents.matchAll(/^\| `(\w+)` \|[^|]*\| (.+) \|$/gm)) {
    const folder = `${row[1]}s`;
    if (!schema[folder]) continue;
    order[folder] = {};
    for (const [, key, vals] of row[2].matchAll(/(\w+): ((?:`[^`]+`(?:, )?)+)/g)) {
      order[folder][key] = [...vals.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
    }
  }
  const out = {};
  for (const [folder, keys] of Object.entries(schema)) {
    out[folder] = {};
    for (const [key, allowed] of Object.entries(keys)) {
      if (!allowed) continue;
      const listed = order[folder]?.[key];
      if (!listed || listed.length !== allowed.length || !listed.every((v) => allowed.includes(v))) {
        fail(`AGENTS.md and scripts/check.py disagree on ${folder}.${key}: [${listed}] vs [${allowed}]`);
      }
      out[folder][key] = listed;
    }
  }
  return out;
}

// AGENTS.md says what each value means ("`deployable` within months"). Render those words, never paraphrase.
function meanings(schema) {
  const agents = readFileSync(`${KB}/AGENTS.md`, 'utf8');
  const block = agents.split('What the values mean:')[1]?.split('\n## ')[0];
  if (!block) fail('AGENTS.md: no "What the values mean:" list');
  const out = {};
  for (const [, key, rest] of block.matchAll(/^- \*\*(\w+)\*\*:? (.+)$/gm)) {
    const values = Object.fromEntries([...rest.matchAll(/`([a-z-]+)` ([^,`]+?)(?=, |\.$|$)/g)].map((m) => [m[1], m[2].replace(/^and /, '').trim()]));
    out[key] = { text: rest.trim(), values };
  }
  const status = /Treat a finding's `status` as its weight\. (.+)$/m.exec(agents)?.[1];
  if (!status) fail("AGENTS.md: no line saying what a finding's status means");
  out.status = { text: status, values: Object.fromEntries([...status.matchAll(/`([a-z-]+)` means ([^.]+)\./g)].map((m) => [m[1], m[2]])) };
  for (const [key, folder] of [['maturity', 'tracks'], ['kind', 'problems'], ['status', 'findings']]) {
    const missing = schema[folder][key].filter((v) => !out[key]?.values[v]);
    if (missing.length) fail(`AGENTS.md: no meaning for ${folder}.${key} value(s) ${missing}`);
  }
  return out;
}

// index.md names each area ("### Quantify compute") with a one-line description.
function areas(notes) {
  const index = readFileSync(`${KB}/index.md`, 'utf8');
  const tracksPart = index.split(/^## /m).find((s) => s.startsWith('Tracks'));
  if (!tracksPart) fail('index.md: no "## Tracks" section');
  const out = [];
  for (const block of tracksPart.split(/^### /m).slice(1)) {
    const [label, ...rest] = block.split('\n');
    const blurb = rest.join('\n').trim().split('\n\n')[0].trim();
    const slugs = [...block.matchAll(/\(tracks\/([a-z0-9-]+)\.md\)/g)].map((m) => m[1]);
    const ids = new Set(slugs.map((s) => notes.tracks[s]?.area));
    if (ids.size !== 1 || ids.has(undefined)) fail(`index.md: "### ${label}" lists tracks from areas [${[...ids]}]`);
    out.push({ id: [...ids][0], label: label.trim(), blurb });
  }
  return out;
}

const LIST = /^\[(.*)\]$/;
const toValue = (v) => {
  const m = LIST.exec(v);
  return m ? m[1].split(',').map((s) => s.trim()).filter(Boolean) : v;
};

// Split a note body on "## " headings. Text before the first heading is an untitled intro.
function sections(body) {
  const [intro, ...rest] = `\n${body}`.split(/\n## /);
  const out = intro.trim() ? [{ heading: null, md: intro.trim() }] : [];
  for (const chunk of rest) {
    const nl = chunk.indexOf('\n');
    out.push(nl < 0 ? { heading: chunk.trim(), md: '' } : { heading: chunk.slice(0, nl).trim(), md: chunk.slice(nl + 1).trim() });
  }
  return out;
}

// Last commit that touched each file, from one git log pass.
function fileDates() {
  const log = run('git', ['log', '--format=%x00%H %cs', '--name-only'], KB);
  const dates = {};
  for (const entry of log.split('\0').slice(1)) {
    const [head, ...files] = entry.trim().split('\n');
    const [commit, date] = head.split(' ');
    for (const f of files) if (f && !dates[f]) dates[f] = { commit, date };
  }
  return dates;
}

function indexKb() {
  checkKb();
  const raw = JSON.parse(run('python3', ['-B', '-c', EXPORT_PY], KB));
  const commit = run('git', ['rev-parse', 'HEAD'], KB).trim();
  const date = run('git', ['log', '-1', '--format=%cs'], KB).trim();
  const dirty = run('git', ['status', '--porcelain'], KB).trim();
  if (dirty) fail(`knowledge base at ${KB} has uncommitted changes; the snapshot must name a commit\n${dirty}`);
  const dates = fileDates();

  const notes = {};
  for (const [folder, files] of Object.entries(raw.notes)) {
    notes[folder] = {};
    for (const [slug, { fm, body }] of Object.entries(files)) {
      const path = `${folder}/${slug}.md`;
      const note = { slug, path, updated: dates[path]?.date ?? date };
      for (const [k, v] of Object.entries(fm)) note[k] = toValue(v);
      note.sections = sections(body);
      notes[folder][slug] = note;
    }
  }

  const schema = orderedSchema(raw.schema);
  return {
    source: { repo: `${ORG}/knowledge-base`, commit, date },
    schema,
    meanings: meanings(schema),
    areas: areas(notes),
    notes,
  };
}

// ---------- GitHub ----------

const headers = { 'User-Agent': 'observatory-lab-indexer', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function api(path) {
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok) fail(`GitHub API ${path}: ${r.status} ${await r.text()}`);
  return r.json();
}
async function raw(repo, sha, path) {
  const r = await fetch(`https://raw.githubusercontent.com/${ORG}/${repo}/${sha}/${path}`, { headers: { 'User-Agent': headers['User-Agent'] } });
  if (!r.ok) fail(`${repo}@${sha.slice(0, 7)}/${path}: ${r.status}`);
  return r.text();
}

// README pieces every repository in the organisation shares: title, the bold question, ## Status.
function readmeFacts(md) {
  const title = (/^# (.+)$/m.exec(md) ?? /<h1>(.+?)<\/h1>/.exec(md))?.[1]?.trim() ?? null;
  const question = (/^\*\*(.+)\*\*$/m.exec(md) ?? /<p><strong>(.+?)<\/strong>/.exec(md))?.[1]?.trim() ?? null;
  const status = sections(md).find((x) => x.heading === 'Status')?.md ?? null;
  return { title, question, status };
}

async function indexRepos() {
  const list = (await api(`/orgs/${ORG}/repos?per_page=100&type=public`)).filter((r) => !r.name.startsWith('.'));
  const repos = [];
  for (const r of list.sort((a, b) => a.name.localeCompare(b.name))) {
    const head = await api(`/repos/${ORG}/${r.name}/commits/${r.default_branch}`);
    const readme = await raw(r.name, head.sha, 'README.md');
    repos.push({
      name: r.name,
      url: r.html_url,
      description: r.description || null,
      commit: head.sha,
      date: head.commit.committer.date.slice(0, 10),
      ...readmeFacts(readme),
    });
  }
  return repos;
}

// ---------- inference-proofs benchmark ----------

// The release inference-proofs' README presents as current. v0.1 is archived there and not shown.
const metric = (m) => ({
  value: m.value, unit: m.unit, tier: m.tier, scope: m.scope ?? null, null_reason: m.null_reason ?? null,
  note: m.note ?? null, n: m.stats?.n ?? null, min: m.stats?.min ?? null, max: m.stats?.max ?? null,
});
const metrics = (o) => Object.fromEntries(
  Object.entries(o).filter(([, v]) => v && typeof v === 'object' && 'unit' in v).map(([k, v]) => [k, metric(v)]),
);

async function indexBenchmarks(repo) {
  const sha = repo.commit;
  const path = `releases/${BENCH_RELEASE}/board.json`;
  const board = JSON.parse(await raw(repo.name, sha, path));
  if (board.schema !== 'board/1') fail(`${path}: schema ${board.schema}; the lab reads board/1`);
  const readme = await raw(repo.name, sha, 'README.md');
  const controls = [...readme.matchAll(/^\| ([CP]\d) \| (.+?) \| (.+?) \|$/gm)].map(([, id, action, expected]) => ({ id, action, expected }));
  if (controls.length === 0) fail(`inference-proofs README@${sha.slice(0, 7)}: no negative-control table`);

  const cards = {};
  const rungs = [];
  for (const r of board.rungs) {
    const rows = [];
    for (const row of r.rows) {
      const cardPath = row.security?.source?.split('#')[0];
      if (cardPath && !cards[cardPath]) {
        const y = parseYaml(await raw(repo.name, sha, cardPath));
        if (y.configuration !== row.configuration) fail(`${cardPath}: configuration ${y.configuration}, board row says ${row.configuration}`);
        cards[cardPath] = {
          path: cardPath, upstream: y.upstream, claim_class: y.claim_class, relation: y.relation,
          relation_formal: y.relation_formal, security_notion: y.security?.notion?.kind ?? null,
          zero_knowledge: y.zero_knowledge?.status ?? null, assumptions: y.assumptions ?? [],
          coverage: y.coverage?.tokens_covered ?? null, policy: y.coverage?.policy?.kind ?? null,
        };
      }
      rows.push({
        system: row.system, configuration: row.configuration, commit: row.commit, workload: row.workload,
        passed: row.passed, ranked: row.ranked, unranked_reason: row.unranked_reason,
        security: row.security?.words ?? null, card: cardPath ?? null, sessions: row.sessions.length,
        checks: Object.fromEntries(Object.entries(row.checks).map(([k, c]) => [k, { state: c.state, cause: c.cause, note: c.note, trials: c.trials ?? [] }])),
        metrics: metrics(row),
      });
    }
    rungs.push({
      id: r.id, model: r.model, publisher: r.publisher, parameters_active: r.parameters_active,
      parameters_total: r.parameters_total, requests_per_session: r.requests_per_session, systems_run: r.systems_run,
      baseline: { serving: r.baseline.serving, gpus: r.baseline.gpus, gpu_model: r.baseline.gpu_model, cause: r.baseline.cause, run_id: r.baseline.run_id, metrics: metrics(r.baseline) },
      rows,
    });
  }

  return {
    source: { repo: `${ORG}/${repo.name}`, commit: sha, date: repo.date, path },
    release: board.release, level: board.level, date: board.date, request: board.request,
    price: { basis: board.price.basis, date: board.price.date, ...metric(board.price.usd_per_gpu_hour) },
    controls, rungs, claim_cards: cards,
  };
}

// ---------- red team targets ----------

async function indexRedteam(repo) {
  const tree = await api(`/repos/${ORG}/${repo.name}/git/trees/${repo.commit}?recursive=1`);
  const paths = tree.tree.map((t) => t.path).filter((p) => /^targets\/[^/]+\/README\.md$/.test(p)).sort();
  const targets = [];
  for (const path of paths) {
    const md = await raw(repo.name, repo.commit, path);
    const field = (k) => new RegExp(`^- ${k}: (.+)$`, 'm').exec(md)?.[1]?.trim() ?? null;
    targets.push({
      slug: path.split('/')[1],
      path,
      title: /^# (.+)$/m.exec(md)?.[1]?.trim() ?? path,
      status: field('Status'),
      owner: field('Owner'),
      source: field('Source'),
      sections: sections(md.replace(/^# .+\n/m, '').replace(/^(- \w+: .+\n)+/m, '')),
    });
  }
  return { source: { repo: `${ORG}/${repo.name}`, commit: repo.commit, date: repo.date }, targets };
}

// ---------- write ----------

const kb = indexKb();
const repos = await indexRepos();
const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
if (!byName['inference-proofs']) fail('inference-proofs is not a public repository of the organisation');
const benchmarks = await indexBenchmarks(byName['inference-proofs']);
const redteam = byName[REDTEAM_REPO] ? await indexRedteam(byName[REDTEAM_REPO]) : fail(`${REDTEAM_REPO} not found`);

mkdirSync(OUT, { recursive: true });
const write = (name, data) => writeFileSync(`${OUT}/${name}`, `${JSON.stringify(data, null, 1)}\n`);
write('kb.json', kb);
write('repos.json', { indexed: new Date().toISOString().slice(0, 10), repos });
write('benchmarks.json', benchmarks);
write('redteam.json', redteam);

const count = (f) => Object.keys(kb.notes[f]).length;
console.log(`knowledge-base@${kb.source.commit.slice(0, 7)}: ${count('tracks')} tracks, ${count('problems')} problems, ${count('claims')} claims, ${count('findings')} findings, ${count('projects')} projects, ${count('sources')} sources`);
console.log(`${repos.length} repositories; inference-proofs@${benchmarks.source.commit.slice(0, 7)} release ${benchmarks.release}: ${benchmarks.rungs.length} rungs, ${Object.keys(benchmarks.claim_cards).length} claim cards; ${redteam.targets.length} red-team targets`);
