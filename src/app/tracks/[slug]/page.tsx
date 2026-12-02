import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../../components/Toolbar';
import Inspector from '../../../components/Inspector';
import Md from '../../../components/Md';
import Icon from '../../../components/Icon';
import TrackChip from '../../../components/TrackChip';
import ClaimRow from '../../../components/ClaimRow';
import ProblemList from '../../../components/ProblemList';
import Weight from '../../../components/Weight';
import {
  tracks, track, areaOf, problemsOf, projectsOf, findingsOf, claimsOf, sourcesOf, relatedOf,
  kbCtx, sameLinks, isOpen, meaning, cellOf, claimLineOf,
} from '../../../lib/kb';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tracks.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = track((await params).slug);
  return { title: t.title, description: t.question };
}

export default async function TrackPage({ params }: Params) {
  const t = track((await params).slug);
  const area = areaOf(t.area);
  const ctx = kbCtx(t.path);
  const problems = problemsOf(t.slug);
  const open = problems.filter(isOpen);
  const high = open.filter((p) => p.priority === 'high').length;
  const projects = projectsOf(t.slug);
  const findings = findingsOf(t.slug);
  const claims = claimsOf(t.slug);
  const sources = sourcesOf(t.slug);
  const related = relatedOf(t);
  const structured: Record<string, boolean> = {
    'Open questions': problems.length > 0 && sameLinks(t.sections.find((s) => s.heading === 'Open questions'), 'problems', problems.map((p) => p.slug)),
    Sources: sources.length > 0 && sameLinks(t.sections.find((s) => s.heading === 'Sources'), 'sources', sources.map((s) => s.slug)),
  };

  return (
    <>
      <Toolbar title={t.title} crumbs={[{ href: '/tracks/', label: 'Tracks' }, { href: `/tracks/#${t.area}`, label: area.label }]} />
      <div className="page">
        <div className="detail">
          <article className="article">
            <header className="head">
              <h1>{t.title}</h1>
              <p className="lead">{t.question}</p>
            </header>
            {t.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.heading === 'Open questions' && structured[s.heading] ? <ProblemList list={problems} />
                  : s.heading === 'Sources' && structured[s.heading] ? (
                    <ul className="rows sheet">
                      {sources.map((x) => (
                        <li key={x.slug} className="src-row">
                          <Link href={`/sources/#${x.slug}`} className="t">{x.title}</Link>
                          <span className="badge quiet">{x.kind}</span>
                        </li>
                      ))}
                    </ul>
                  )
                  : <Md text={s.md} ctx={ctx} />}
                {s.heading === 'What we know' && findings.length > 0 && (
                  <ul className="rows sheet">
                    {findings.map((f) => <li key={f.slug} className="src-row"><Link href={`/findings/${f.slug}/`} className="t">{f.title}</Link><Weight status={f.status} strength={f.strength} result={f.result} /></li>)}
                  </ul>
                )}
              </section>
            ))}

            <section>
              <h2>Claims it gives evidence for</h2>
              {claims.length
                ? <ul className="rows sheet">{claims.map((c) => <li key={c.slug}><ClaimRow c={claimLineOf(c)} /></li>)}</ul>
                : <p className="note-line">No claim in the knowledge base names this track yet.</p>}
            </section>

            {related.length > 0 && (
              <section>
                <h2>Related tracks</h2>
                <div className="chips">{related.map((r) => <TrackChip key={r.slug} c={cellOf(r)} />)}</div>
              </section>
            )}
          </article>

          <Inspector type="Track" icon="tracks" path={t.path} updated={t.updated} area={t.area}>
            <dt>Area</dt><dd><Link className="chip" href={`/tracks/#${t.area}`}><span className="dot" aria-hidden="true" />{area.label}</Link></dd>
            <dt>Maturity</dt>
            <dd className="stack-dd">
              <span className="mat"><i className={`sq m-${t.maturity}`} aria-hidden="true" />{t.maturity}</span>
              <span className="muted">{meaning('maturity').values[t.maturity]}</span>
            </dd>
            <dt>Status</dt><dd>{t.status}</dd>
            <dt>Open problems</dt><dd><span>{open.length}{high > 0 && <span className="muted">, {high} high priority</span>}</span></dd>
            <dt>Projects</dt>
            <dd>{projects.length ? projects.map((p) => <Link key={p.slug} className="chip" href={`/projects/${p.slug}/`}><Icon name="projects" size={13} />{p.title}</Link>) : <span className="muted">none yet</span>}</dd>
            <dt>Findings</dt><dd>{findings.length || <span className="muted">none yet</span>}</dd>
            {t.tags && t.tags.length > 0 && <><dt>Tags</dt><dd>{t.tags.map((g) => <span key={g} className="chip mono">{g}</span>)}</dd></>}
          </Inspector>
        </div>
      </div>
    </>
  );
}
