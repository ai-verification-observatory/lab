// Typed access to the indexed snapshot, the relations between notes, and Markdown rendering.
// Everything here is derived from src/data; nothing is authored.
import { Marked, type Token } from 'marked';
import { emptyTables } from './format';
import kbData from '../data/kb.json';
import reposData from '../data/repos.json';
import benchData from '../data/benchmarks.json';
import redteamData from '../data/redteam.json';

export type Section = { heading: string | null; md: string };
type Base = { slug: string; path: string; updated: string; title: string; sections: Section[] };
export type Track = Base & { question: string; status: string; area: string; maturity: string; related?: string[]; tags?: string[] };
export type Problem = Base & { question: string; track: string; kind: string; status: string; priority: string; sources?: string[] };
export type Claim = Base & { category: string; polarity: string; tracks: string[] };
export type Project = Base & { track: string; repo: string; maintainers: string[]; status: string; started: string };
export type Finding = Base & {
  track: string; project: string; problems?: string[]; result: string; strength: string;
  status: string; evidence: string; date: string; authors: string[];
};
export type Source = Base & { url: string; kind: string; tracks: string[] };
export type Area = { id: string; label: string; blurb: string };
export type Repo = {
  name: string; url: string; description: string | null; commit: string; date: string;
  title: string | null; question: string | null; status: string | null;
};

type KB = {
  source: { repo: string; commit: string; date: string };
  schema: Record<string, Record<string, string[]>>;
  areas: Area[];
  meanings: Record<string, { text: string; values: Record<string, string> }>;
  notes: {
    tracks: Record<string, Track>; problems: Record<string, Problem>; claims: Record<string, Claim>;
    projects: Record<string, Project>; findings: Record<string, Finding>; sources: Record<string, Source>;
  };
};

export const kb = kbData as unknown as KB;
export const repos = (reposData as { repos: Repo[] }).repos;
export const bench = benchData;
export const redteam = redteamData;

export const GH = 'https://github.com';
export const ORG_URL = `${GH}/ai-verification-observatory`;
export const short = (sha: string) => sha.slice(0, 7);
export const blob = (repo: string, commit: string, path: string) => `${GH}/${repo}/blob/${commit}/${path}`;
export const kbFile = (path: string) => blob(kb.source.repo, kb.source.commit, path);

// ---------- ordering, from the knowledge base's own schema ----------

export const values = (folder: keyof KB['notes'], key: string): string[] => kb.schema[folder]?.[key] ?? [];
const rankOf = (folder: keyof KB['notes'], key: string) => {
  const list = values(folder, key);
  return (v: string) => list.indexOf(v);
};
const areaRank = (id: string) => kb.areas.findIndex((a) => a.id === id);
const maturityRank = rankOf('tracks', 'maturity');
const priorityRank = rankOf('problems', 'priority');
const statusRank = rankOf('problems', 'status');

export const areaOf = (id: string) => kb.areas.find((a) => a.id === id)!;
/** What a value means, in the knowledge base's own words (AGENTS.md). */
export const meaning = (key: string) => kb.meanings[key];

// ---------- notes ----------

const by = <T>(rec: Record<string, T>) => Object.values(rec);
export const tracks = by(kb.notes.tracks);
export const problems = by(kb.notes.problems);
export const claims = by(kb.notes.claims);
export const projects = by(kb.notes.projects);
export const findings = by(kb.notes.findings).sort((a, b) => b.date.localeCompare(a.date));
export const sources = by(kb.notes.sources).sort((a, b) => a.title.localeCompare(b.title));

export const track = (slug: string) => kb.notes.tracks[slug];

const group = <T>(list: T[], keys: (x: T) => string[]) => {
  const m = new Map<string, T[]>();
  for (const x of list) for (const k of keys(x)) m.set(k, [...(m.get(k) ?? []), x]);
  return (k: string) => m.get(k) ?? [];
};

export const byProblem = (a: Problem, b: Problem) =>
  priorityRank(a.priority) - priorityRank(b.priority) || statusRank(a.status) - statusRank(b.status) ||
  areaRank(track(a.track).area) - areaRank(track(b.track).area) || a.title.localeCompare(b.title);

export const problemsOf = group([...problems].sort(byProblem), (p) => [p.track]);
export const projectsOf = group(projects, (p) => [p.track]);
export const findingsOf = group(findings, (f) => [f.track]);
export const findingsFor = group(findings, (f) => f.problems ?? []);
export const claimsOf = group(claims, (c) => c.tracks);
export const sourcesOf = group(sources, (s) => s.tracks);
export const isOpen = (p: Problem) => p.status !== 'solved';

/** Tracks a track names in `related`, plus tracks that name it. */
export const relatedOf = (t: Track) => {
  const slugs = new Set([...(t.related ?? []), ...tracks.filter((o) => o.related?.includes(t.slug)).map((o) => o.slug)]);
  slugs.delete(t.slug);
  return [...slugs].map(track).sort(byTrack);
};

export const byTrack = (a: Track, b: Track) =>
  areaRank(a.area) - areaRank(b.area) || maturityRank(a.maturity) - maturityRank(b.maturity) ||
  problemsOf(b.slug).filter(isOpen).length - problemsOf(a.slug).filter(isOpen).length || a.title.localeCompare(b.title);

export const tracksIn = (area: string) => tracks.filter((t) => t.area === area).sort(byTrack);

export const claimsIn = (category: string) => claims.filter((c) => c.category === category)
  .sort((a, b) => a.tracks.length - b.tracks.length || a.title.localeCompare(b.title));

export const section = (note: Base, heading: string) => note.sections.find((s) => s.heading === heading);

// ---------- view data ----------
// Plain values for components that also render in the browser. Client components import only these
// types, never this module, so the snapshot stays on the server.

/** A track as the table draws it. */
export type Cell = Pick<Track, 'slug' | 'title' | 'question' | 'area' | 'maturity' | 'status'> & {
  open: number; high: number; projects: number; claims: string[]; label: string;
};
export function cellOf(t: Track): Cell {
  const open = problemsOf(t.slug).filter(isOpen);
  const high = open.filter((p) => p.priority === 'high').length;
  const projects = projectsOf(t.slug).length;
  const label = `${t.title}. ${areaOf(t.area).label}, ${t.maturity}. ${open.length} open problem${open.length === 1 ? '' : 's'}${high ? `, ${high} high priority` : ''}. ${projects ? `${projects} project${projects === 1 ? '' : 's'}` : 'No project'}.`;
  const { slug, title, question, area, maturity, status } = t;
  return { slug, title, question, area, maturity, status, open: open.length, high, projects, claims: claimsOf(t.slug).map((c) => c.slug), label };
}

/** A claim with its covering tracks, most mature first. */
export type ClaimLine = Pick<Claim, 'slug' | 'title' | 'category'> & { tracks: Pick<Track, 'slug' | 'title' | 'maturity' | 'area'>[] };
export function claimLineOf(c: Claim): ClaimLine {
  const ts = c.tracks.map(track).sort((a, b) => maturityRank(a.maturity) - maturityRank(b.maturity) || byTrack(a, b));
  return { slug: c.slug, title: c.title, category: c.category, tracks: ts.map(({ slug, title, maturity, area }) => ({ slug, title, maturity, area })) };
}

// ---------- counts for page copy ----------

export const counts = {
  tracks: tracks.length,
  areas: kb.areas.length,
  open: problems.filter(isOpen).length,
  high: problems.filter((p) => isOpen(p) && p.priority === 'high').length,
  claims: claims.length,
  gaps: claims.filter((c) => c.tracks.length === 0).length,
  projects: projects.length,
  findings: findings.length,
  sources: sources.length,
  orphanTracks: tracks.filter((t) => projectsOf(t.slug).length === 0).length,
};

// ---------- Markdown ----------

const ROUTES: Record<string, (slug: string) => string> = {
  tracks: (s) => `/tracks/${s}/`,
  problems: (s) => `/problems/${s}/`,
  claims: (s) => `/claims/${s}/`,
  projects: (s) => `/projects/${s}/`,
  findings: (s) => `/findings/${s}/`,
  sources: (s) => `/sources/#${s}`,
};

/** Where a Markdown file lives, so its relative links resolve: the knowledge base, or another repository. */
export type MdContext = { repo: string; commit: string; path: string; kb?: boolean };

const resolvePath = (from: string, rel: string) => {
  const parts = from.split('/').slice(0, -1);
  for (const seg of rel.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg !== '.' && seg !== '') parts.push(seg);
  }
  return parts.join('/');
};

export function linkTarget(href: string, ctx: MdContext): string {
  if (/^[a-z]+:/i.test(href)) return href;
  const [rel, hash] = href.split('#');
  if (!rel) return `${GH}/${ctx.repo}/blob/${ctx.commit}/${ctx.path}#${hash}`;
  const path = resolvePath(ctx.path, rel);
  const note = /^(tracks|problems|claims|projects|findings|sources)\/([a-z0-9-]+)\.md$/.exec(path);
  if (ctx.kb && note) {
    const [, folder, slug] = note;
    if (!(kb.notes as Record<string, Record<string, unknown>>)[folder][slug]) {
      throw new Error(`${ctx.path}: link to missing note ${path}`);
    }
    return ROUTES[folder](slug);
  }
  return `${GH}/${ctx.repo}/blob/${ctx.commit}/${path}${hash ? `#${hash}` : ''}`;
}

let current: MdContext;
const marked = new Marked({
  gfm: true,
  walkTokens(token: Token) {
    if (token.type === 'link') token.href = linkTarget(token.href, current);
  },
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:/.test(href);
      const t = title ? ` title="${title}"` : '';
      return ext ? `<a href="${href}"${t} rel="noopener" class="ext">${text}</a>` : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

export function md(text: string, ctx: MdContext): string {
  current = ctx;
  return emptyTables(marked.parse(text, { async: false }) as string);
}
export function mdInline(text: string, ctx: MdContext): string {
  current = ctx;
  return marked.parseInline(text, { async: false }) as string;
}
export const kbCtx = (path: string): MdContext => ({ repo: kb.source.repo, commit: kb.source.commit, path, kb: true });

/** Slugs of notes in `folder` that a Markdown section links to. */
export const linkedSlugs = (text: string, folder: string) =>
  new Set([...text.matchAll(new RegExp(`\\.\\./${folder}/([a-z0-9-]+)\\.md`, 'g'))].map((m) => m[1]));

/** True when a section is nothing but links to exactly this set of notes, so a structured list can replace it. */
export function sameLinks(sec: Section | undefined, folder: string, slugs: string[]) {
  if (!sec) return slugs.length === 0;
  const linked = linkedSlugs(sec.md, folder);
  return linked.size === slugs.length && slugs.every((s) => linked.has(s));
}

// ---------- quick find ----------

export type FindEntry = { t: string; k: string; u: string; a?: string; q?: string };
export const findIndex = (): FindEntry[] => [
  ...[...tracks].sort(byTrack).map((t) => ({ t: t.title, k: 'Track', u: `/tracks/${t.slug}/`, a: t.area, q: t.question })),
  ...claims.map((c) => ({ t: c.title, k: 'Claim', u: `/claims/${c.slug}/` })),
  ...[...problems].sort(byProblem).map((p) => ({ t: p.title, k: 'Problem', u: `/problems/${p.slug}/`, a: track(p.track).area, q: p.question })),
  ...projects.map((p) => ({ t: p.title, k: 'Project', u: `/projects/${p.slug}/` })),
  ...findings.map((f) => ({ t: f.title, k: 'Finding', u: `/findings/${f.slug}/` })),
  ...sources.map((s) => ({ t: s.title, k: 'Source', u: `/sources/#${s.slug}` })),
];
