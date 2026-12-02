import type { Metadata } from 'next';
import Toolbar from '../../components/Toolbar';
import TrackTable, { type TrackRow } from '../../components/TrackTable';
import { kb, tracks, byTrack, problemsOf, projectsOf, claimsOf, isOpen, counts, areaOf, values } from '../../lib/kb';

export const metadata: Metadata = {
  title: 'Tracks',
  description: 'Every research track of the AI Verification Observatory, by area and maturity.',
};

export default function TracksPage() {
  const mat = values('tracks', 'maturity');
  const rows: TrackRow[] = [...tracks].sort(byTrack).map((t, i) => {
    const open = problemsOf(t.slug).filter(isOpen);
    return {
      slug: t.slug, title: t.title, question: t.question, area: t.area, areaLabel: areaOf(t.area).label,
      maturity: t.maturity, status: t.status, open: open.length, high: open.filter((p) => p.priority === 'high').length,
      claims: claimsOf(t.slug).length, projects: projectsOf(t.slug).map(({ slug, title }) => ({ slug, title })),
      order: i, mat: mat.indexOf(t.maturity),
    };
  });

  return (
    <>
      <Toolbar title="Tracks" />
      <div className="page">
        <header className="head">
          <h1>Tracks</h1>
          <p className="lead">{counts.tracks} research questions in {counts.areas} areas. Each gives evidence for claims an agreement might verify, and holds the open problems inside it. Sort by any column.</p>
        </header>
        <TrackTable rows={rows} areas={kb.areas} />
      </div>
    </>
  );
}
