import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import TrackCell from '../../../components/TrackCell';
import ClaimRow from '../../../components/ClaimRow';
import ProblemList from '../../../components/ProblemList';
import Weight from '../../../components/Weight';
import {
  tracks, track, areaOf, problemsOf, projectsOf, findingsOf, claimsOf, sourcesOf, relatedOf,
  kbCtx, sameLinks, isOpen, meaning, cellOf, claimLineOf,
} from '../../../lib/kb';
import './track.css';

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
    <div className="wrap p-track" data-area={t.area}>
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Map</Link><span>/</span><Link href={`/tracks/#${t.area}`}>{area.label}</Link></nav>
          <h1>{t.title}</h1>
          <p className="lead">{t.question}</p>
        </header>
        <div className="detail-main">
          {t.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.heading === 'Open questions' && structured[s.heading] ? <ProblemList list={problems} />
                : s.heading === 'Sources' && structured[s.heading] ? (
                  <ul className="srcs">{sources.map((x) => <li key={x.slug}><Link href={`/sources/#${x.slug}`}>{x.title}</Link> <span className="chip">{x.kind}</span></li>)}</ul>
                )
                : <Md text={s.md} ctx={ctx} />}
              {s.heading === 'What we know' && findings.length > 0 && (
                <ul className="fl">{findings.map((f) => <li key={f.slug}><Weight status={f.status} strength={f.strength} result={f.result} /> <Link href={`/findings/${f.slug}/`}>{f.title}</Link></li>)}</ul>
              )}
            </section>
          ))}

          <section>
            <h2>Claims it gives evidence for</h2>
            {claims.length ? <ul className="claim-list">{claims.map((c) => <li key={c.slug}><ClaimRow c={claimLineOf(c)} /></li>)}</ul>
              : <p className="empty">No claim on the menu names this track yet.</p>}
          </section>

          {related.length > 0 && (
            <section>
              <h2>Related tracks</h2>
              <div className="tilerow">{related.map((r) => <TrackCell key={r.slug} c={cellOf(r)} size="mini" />)}</div>
            </section>
          )}
        </div>

        <Plate type="Track" path={t.path} updated={t.updated} area={t.area}>
          <dt>Area</dt><dd><Link className="chip" href={`/tracks/#${t.area}`}><i className="dot" />{area.label}</Link></dd>
          <dt>Maturity</dt><dd><span><span className={`sw m-${t.maturity}`} style={{ marginRight: '0.35rem', verticalAlign: '-0.1rem' }} />{t.maturity}<span className="muted">, {meaning('maturity').values[t.maturity]}</span></span></dd>
          <dt>Status</dt><dd>{t.status}</dd>
          <dt>Open problems</dt><dd><span>{open.length}{high > 0 && <span className="muted">, {high} high priority</span>}</span></dd>
          <dt>Projects</dt><dd>{projects.length ? projects.map((p) => <Link key={p.slug} className="chip" href={`/projects/${p.slug}/`}>{p.title}</Link>) : <span className="muted">none yet</span>}</dd>
          <dt>Findings</dt><dd>{findings.length || <span className="muted">none yet</span>}</dd>
          {t.tags && t.tags.length > 0 && <><dt>Tags</dt><dd>{t.tags.map((g) => <span key={g} className="chip mono">{g}</span>)}</dd></>}
        </Plate>
      </div>
    </div>
  );
}
