import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import Weight from '../../../components/Weight';
import TrackCell from '../../../components/TrackCell';
import { findings, track, kb, kbCtx, cellOf } from '../../../lib/kb';
import { cx } from '../../../lib/cx';
import './finding.css';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => findings.map((f) => ({ slug: f.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const f = kb.notes.findings[(await params).slug];
  return { title: f.title, description: f.title };
}

export default async function FindingPage({ params }: Params) {
  const f = kb.notes.findings[(await params).slug];
  const t = track(f.track);
  const project = kb.notes.projects[f.project];
  const answers = (f.problems ?? []).map((s) => kb.notes.problems[s]);

  return (
    <div className="wrap p-finding" data-area={t.area}>
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/findings/">Findings</Link><span>/</span><Link href={`/tracks/${t.slug}/`}>{t.title}</Link></nav>
          <h1 className={cx(f.status === 'retracted' && 'struck')}>{f.title}</h1>
          <p><Weight status={f.status} strength={f.strength} result={f.result} /></p>
        </header>
        <div className="detail-main">
          {f.sections.map((s, i) => <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={kbCtx(f.path)} /></section>)}
        </div>
        <Plate type="Finding" path={f.path} updated={f.updated} area={t.area}>
          <dt>Date</dt><dd>{f.date}</dd>
          <dt>Result</dt><dd>{f.result}</dd>
          <dt>Strength</dt><dd>{f.strength}</dd>
          <dt>Status</dt><dd>{f.status}</dd>
          <dt>Evidence</dt><dd><a href={f.evidence} className="ext mono">{f.evidence.replace(/^https:\/\/github\.com\//, '')}</a></dd>
          <dt>Track</dt><dd style={{ display: 'block' }}><TrackCell c={cellOf(t)} size="mini" /></dd>
          <dt>Project</dt><dd>{project ? <Link href={`/projects/${project.slug}/`}>{project.title}</Link> : f.project}</dd>
          {answers.length > 0 && <><dt>Answers</dt><dd>{answers.map((p) => <Link key={p.slug} className="chip" href={`/problems/${p.slug}/`}>{p.title}</Link>)}</dd></>}
          <dt>Authors</dt><dd>{f.authors.map((a) => <a key={a} className="chip mono" href={`https://github.com/${a}`}>{a}</a>)}</dd>
        </Plate>
      </div>
    </div>
  );
}
