import type { Metadata } from 'next';
import Toolbar from '../../../components/Toolbar';
import Inspector from '../../../components/Inspector';
import Md from '../../../components/Md';
import Icon from '../../../components/Icon';
import TrackChip from '../../../components/TrackChip';
import ProblemList from '../../../components/ProblemList';
import { kb, claims, track, byTrack, problemsOf, byProblem, isOpen, kbCtx, sameLinks, cellOf } from '../../../lib/kb';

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
    <>
      <Toolbar title={c.title} crumbs={[{ href: '/claims/', label: 'Claims' }]} />
      <div className="page">
        <div className="detail">
          <article className="article">
            <header className="head"><h1>{c.title}</h1></header>
            {c.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.heading === 'Tracks' && ts.length === 0 ? (
                  <div className="gapbox">
                    <Icon name="gap" size={28} />
                    <p><strong>Gap.</strong> No research track gives evidence for this claim. A track that would cover it starts as a pull request to the knowledge base.</p>
                  </div>
                ) : s.heading === 'Tracks' && tracksStructured ? (
                  <div className="chips">{ts.map((t) => <TrackChip key={t.slug} c={cellOf(t)} />)}</div>
                ) : <Md text={s.md} ctx={ctx} />}
              </section>
            ))}
            {blocking.length > 0 && (
              <section>
                <h2>High-priority problems on these tracks</h2>
                <ProblemList list={blocking} showTrack />
              </section>
            )}
          </article>
          <Inspector type="Claim" icon="claims" path={c.path} updated={c.updated}>
            <dt>Category</dt><dd className="cap">{c.category}</dd>
            <dt>Polarity</dt><dd>{c.polarity}</dd>
            <dt>Tracks</dt><dd>{ts.length || <span className="gap">none: a gap</span>}</dd>
          </Inspector>
        </div>
      </div>
    </>
  );
}
