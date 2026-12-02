import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import TrackCell from '../../../components/TrackCell';
import ProblemList from '../../../components/ProblemList';
import { kb, claims, track, byTrack, problemsOf, byProblem, isOpen, kbCtx, sameLinks, cellOf } from '../../../lib/kb';
import './claim.css';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => claims.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = kb.notes.claims[(await params).slug];
  return { title: c.title, description: `Claim: ${c.title}` };
}

export default async function ClaimPage({ params }: Params) {
  const c = kb.notes.claims[(await params).slug];
  const ctx = kbCtx(c.path);
  const ts = c.tracks.map(track).sort(byTrack);
  const blocking = ts.flatMap((t) => problemsOf(t.slug)).filter((p) => isOpen(p) && p.priority === 'high').sort(byProblem);
  const tracksStructured = sameLinks(c.sections.find((s) => s.heading === 'Tracks'), 'tracks', c.tracks);

  return (
    <div className="wrap p-claim">
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/claims/">Claims</Link><span>/</span><Link href={`/claims/#${c.category}`}>{c.category}</Link></nav>
          <h1 className="claim-h">{c.title}</h1>
        </header>
        <div className="detail-main">
          {c.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.heading === 'Tracks' && ts.length === 0 ? (
                <div className="gapbox"><i className="blank-q">?</i><p><strong>Gap.</strong> No research track gives evidence for this claim. A track that would cover it starts as a pull request to the knowledge base.</p></div>
              ) : s.heading === 'Tracks' && tracksStructured ? (
                <div className="tilerow">{ts.map((t) => <TrackCell key={t.slug} c={cellOf(t)} size="mini" />)}</div>
              ) : <Md text={s.md} ctx={ctx} />}
            </section>
          ))}
          {blocking.length > 0 && (
            <section>
              <h2>High-priority problems on these tracks</h2>
              <ProblemList list={blocking} showTrack />
            </section>
          )}
        </div>
        <Plate type="Claim" path={c.path} updated={c.updated}>
          <dt>Category</dt><dd>{c.category}</dd>
          <dt>Polarity</dt><dd>{c.polarity}</dd>
          <dt>Tracks</dt><dd>{ts.length || <span className="gapnote">none: gap</span>}</dd>
        </Plate>
      </div>
    </div>
  );
}
