import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../../components/Toolbar';
import Inspector from '../../../components/Inspector';
import Md from '../../../components/Md';
import Prio from '../../../components/Prio';
import TrackChip from '../../../components/TrackChip';
import Weight from '../../../components/Weight';
import ProblemList from '../../../components/ProblemList';
import { problems, track, areaOf, kb, findingsFor, problemsOf, kbCtx, values, cellOf } from '../../../lib/kb';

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
    <>
      <Toolbar title={p.title} crumbs={[{ href: '/problems/', label: 'Problems' }]} />
      <div className="page">
        <div className="detail">
          <article className="article">
            <header className="head">
              <h1>{p.title}</h1>
              <p className="lead">{p.question}</p>
            </header>
            {p.sections.map((s, i) => (
              <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={ctx} /></section>
            ))}
            <section>
              <h2>Findings that answer it</h2>
              {answers.length
                ? <ul className="rows sheet">{answers.map((f) => <li key={f.slug} className="src-row"><Link href={`/findings/${f.slug}/`} className="t">{f.title}</Link><Weight status={f.status} strength={f.strength} result={f.result} /></li>)}</ul>
                : <p className="note-line">No finding names this problem yet. A result that answers part of it is reported as a finding in the knowledge base, which also moves this problem to partial or solved.</p>}
            </section>
            {siblings.length > 0 && (
              <section>
                <h2>Other problems on {t.title}</h2>
                <ProblemList list={siblings} />
              </section>
            )}
          </article>

          <Inspector type="Problem" icon="problems" path={p.path} updated={p.updated}>
            <dt>Track</dt><dd><TrackChip c={cellOf(t)} /></dd>
            <dt>Area</dt><dd data-area={t.area}><span className="dot" aria-hidden="true" />{area.label}</dd>
            <dt>Kind</dt><dd>{p.kind}</dd>
            <dt>Priority</dt><dd><Prio p={p.priority} order={values('problems', 'priority')} />{p.priority}</dd>
            <dt>Status</dt><dd>{p.status}</dd>
            {srcs.length > 0 && <><dt>Sources</dt><dd className="stack-dd">{srcs.map((s) => <Link key={s.slug} href={`/sources/#${s.slug}`} className="link">{s.title}</Link>)}</dd></>}
          </Inspector>
        </div>
      </div>
    </>
  );
}
