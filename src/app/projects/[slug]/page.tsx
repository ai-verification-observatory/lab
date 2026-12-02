import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../../components/Toolbar';
import Inspector from '../../../components/Inspector';
import Md from '../../../components/Md';
import TrackChip from '../../../components/TrackChip';
import Lifecycle from '../../../components/Lifecycle';
import { kb, projects, repos, track, kbCtx, short, cellOf } from '../../../lib/kb';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = kb.notes.projects[(await params).slug];
  return { title: p.title, description: `${p.title}: ${track(p.track).question}` };
}

export default async function ProjectPage({ params }: Params) {
  const p = kb.notes.projects[(await params).slug];
  const t = track(p.track);
  const r = repos.find((x) => x.url === p.repo.replace(/\/$/, ''));

  return (
    <>
      <Toolbar title={p.title} crumbs={[{ href: '/projects/', label: 'Projects' }]} />
      <div className="page">
        <div className="detail">
          <article className="article">
            <header className="head">
              <h1>{p.title}</h1>
              {r?.question && <p className="lead">{r.question}</p>}
            </header>
            {p.sections.map((s, i) => <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={kbCtx(p.path)} /></section>)}
            {r && (
              <section>
                <h2>Latest from the repository</h2>
                <p className="note-line"><a href={`${r.url}/blob/${r.commit}/README.md`} className="link ext"><span className="mono">{r.name}/README.md</span></a> at <span className="mono">{short(r.commit)}</span>, {r.date}</p>
                {r.status ? <Md text={r.status} ctx={{ repo: `ai-verification-observatory/${r.name}`, commit: r.commit, path: 'README.md' }} />
                  : <p className="note-line">The README at this commit has no Status section.</p>}
              </section>
            )}
          </article>
          <Inspector type="Project" icon="projects" path={p.path} updated={p.updated}>
            <dt>Status</dt><dd><Lifecycle value={p.status} /></dd>
            <dt>Track</dt><dd><TrackChip c={cellOf(t)} /></dd>
            <dt>Repository</dt><dd><a href={p.repo} className="link ext mono">{p.repo.replace('https://github.com/', '')}</a></dd>
            <dt>Started</dt><dd>{p.started}</dd>
            <dt>Maintainers</dt><dd>{p.maintainers.map((m) => <a key={m} className="chip mono" href={`https://github.com/${m}`}>{m}</a>)}</dd>
          </Inspector>
        </div>
      </div>
    </>
  );
}
