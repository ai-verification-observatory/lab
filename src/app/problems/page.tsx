import type { Metadata } from 'next';
import Toolbar from '../../components/Toolbar';
import ProblemBoard, { type BoardRow, type Facet } from '../../components/ProblemBoard';
import { kb, problems, byProblem, track, values, areaOf, meaning } from '../../lib/kb';

export const metadata: Metadata = {
  title: 'Problems',
  description: 'Open problems in AI verification research, by kind, priority, status and area.',
};

export default function ProblemsPage() {
  const rows: BoardRow[] = [...problems].sort(byProblem).map((p) => {
    const t = track(p.track);
    return { slug: p.slug, title: p.title, question: p.question, kind: p.kind, priority: p.priority, status: p.status, area: t.area, track: { slug: t.slug, title: t.title } };
  });
  const facet = (key: Facet['key'], label: string, options: string[]): Facet => ({
    key,
    label,
    options: options.map((v) => ({
      v,
      label: key === 'area' ? areaOf(v).label : v,
      count: rows.filter((r) => r[key] === v).length,
      title: meaning(key)?.values[v],
      d: key === 'kind' ? meaning('kind').values[v] : undefined,
    })),
  });

  return (
    <>
      <Toolbar title="Problems" />
      <div className="page p-problems">
        <header className="head">
          <h1>Problems</h1>
          <p className="lead">{problems.length} open questions, each under one track. Filter by what would solve one, how directly it blocks a protocol, and where it sits on the map.</p>
        </header>
        <ProblemBoard
          rows={rows}
          order={values('problems', 'priority')}
          facets={[
            facet('kind', 'Kind', values('problems', 'kind')),
            facet('priority', 'Priority', values('problems', 'priority')),
            facet('status', 'Status', values('problems', 'status')),
            facet('area', 'Area', kb.areas.map((a) => a.id)),
          ]}
        />
      </div>
    </>
  );
}
