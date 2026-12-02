import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import Prio from '../../../components/Prio';
import TrackCell from '../../../components/TrackCell';
import Weight from '../../../components/Weight';
import ProblemList from '../../../components/ProblemList';
import { problems, track, areaOf, kb, findingsFor, problemsOf, kbCtx, values, cellOf } from '../../../lib/kb';
import './problem.css';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => problems.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = kb.notes.problems[(await params).slug];
  return { title: p.title, description: p.question };
}

export default async function ProblemPage({ params }: Params) {
  const p = kb.notes.problems[(await params).slug];
  const t = track(p.track);
  const area = areaOf(t.area);
  const ctx = kbCtx(p.path);
  const srcs = (p.sources ?? []).map((s) => kb.notes.sources[s]);
  const answers = findingsFor(p.slug);
  const siblings = problemsOf(t.slug).filter((x) => x.slug !== p.slug);

  return (
    <div className="wrap p-problem" data-area={t.area}>
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/problems/">Problems</Link><span>/</span><Link href={`/tracks/${t.slug}/`}>{t.title}</Link></nav>
          <h1>{p.title}</h1>
          <p className="lead">{p.question}</p>
        </header>
        <div className="detail-main">
          {p.sections.map((s, i) => (
            <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={ctx} /></section>
          ))}
          <section>
            <h2>Findings that answer it</h2>
            {answers.length
              ? <ul className="fl">{answers.map((f) => <li key={f.slug}><Weight status={f.status} strength={f.strength} result={f.result} /> <Link href={`/findings/${f.slug}/`}>{f.title}</Link></li>)}</ul>
              : <p className="empty">No finding names this problem yet. A result that answers part of it is reported as a finding in the knowledge base, which also moves this problem to partial or solved.</p>}
          </section>
          {siblings.length > 0 && (
            <section>
              <h2>Other problems on {t.title}</h2>
              <ProblemList list={siblings} />
            </section>
          )}
        </div>

        <Plate type="Problem" path={p.path} updated={p.updated} area={t.area}>
          <dt>Track</dt><dd className="cellslot"><TrackCell c={cellOf(t)} size="mini" /></dd>
          <dt>Area</dt><dd>{area.label}</dd>
          <dt>Kind</dt><dd>{p.kind}</dd>
          <dt>Priority</dt><dd><Prio p={p.priority} order={values('problems', 'priority')} /> {p.priority}</dd>
          <dt>Status</dt><dd>{p.status}</dd>
          {srcs.length > 0 && <><dt>Sources</dt><dd className="srclist">{srcs.map((s) => <Link key={s.slug} href={`/sources/#${s.slug}`}>{s.title}</Link>)}</dd></>}
        </Plate>
      </div>
    </div>
  );
}
