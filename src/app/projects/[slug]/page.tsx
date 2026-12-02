import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import TrackCell from '../../../components/TrackCell';
import Lifecycle from '../../../components/Lifecycle';
import { kb, projects, repos, track, kbCtx, short, cellOf } from '../../../lib/kb';
import './project.css';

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
    <div className="wrap p-project" data-area={t.area}>
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/projects/">Projects</Link><span>/</span><Link href={`/tracks/${t.slug}/`}>{t.title}</Link></nav>
          <h1>{p.title}</h1>
          {r?.question && <p className="lead">{r.question}</p>}
        </header>
        <div className="detail-main">
          {p.sections.map((s, i) => <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={kbCtx(p.path)} /></section>)}
          {r && (
            <section className="readme">
              <h2>Latest from the repository</h2>
              <p className="from"><a href={`${r.url}/blob/${r.commit}/README.md`} className="ext mono">{r.name}/README.md</a> at <span className="mono">{short(r.commit)}</span>, {r.date}</p>
              {r.status ? <Md text={r.status} ctx={{ repo: `ai-verification-observatory/${r.name}`, commit: r.commit, path: 'README.md' }} />
                : <p className="empty">The README at this commit has no Status section.</p>}
            </section>
          )}
        </div>
        <Plate type="Project" path={p.path} updated={p.updated} area={t.area}>
          <dt>Status</dt><dd><Lifecycle value={p.status} /></dd>
          <dt>Track</dt><dd style={{ display: 'block' }}><TrackCell c={cellOf(t)} size="mini" /></dd>
          <dt>Repository</dt><dd><a href={p.repo} className="ext mono">{p.repo.replace('https://github.com/', '')}</a></dd>
          <dt>Started</dt><dd>{p.started}</dd>
          <dt>Maintainers</dt><dd>{p.maintainers.map((m) => <a key={m} className="chip mono" href={`https://github.com/${m}`}>{m}</a>)}</dd>
        </Plate>
      </div>
    </div>
  );
}
