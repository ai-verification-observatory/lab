import Link from 'next/link';
import MapTable from '../components/MapTable';
import { kb, values, tracksIn, claimsIn, claims, track, problems, byProblem, isOpen, counts, areaOf, meaning, cellOf, claimLineOf } from '../lib/kb';
import './map.css';

export default function MapPage() {
  const maturities = values('tracks', 'maturity');
  const high = problems.filter((p) => isOpen(p) && p.priority === 'high').sort(byProblem);
  const gaps = claims.filter((c) => c.tracks.length === 0);
  // Predicted blanks sit in the empty ground under the last pair of adjacent columns with room for them
  // (one cell row of slack for the head); with no such pair they form a shelf under the table.
  const heights = kb.areas.map((a) => tracksIn(a.id).length);
  const room = (i: number) => Math.max(heights[i], heights[i + 1]) + gaps.length + 1 <= Math.max(...heights);
  const slot = heights.slice(0, -1).map((_, i) => i).findLast(room) ?? -1;

  return (
    <div className="wrap p-map">
      <header className="map-head">
        <h1>Where AI verification research stands, and what is still open.</h1>
        <p className="map-sum">
          <span><b>{counts.tracks}</b> tracks in {counts.areas} areas</span>
          <span><b>{counts.open}</b> open problems, {counts.high} high priority</span>
          <span><b>{counts.claims}</b> claims, {counts.gaps ? <a href="#gaps">{counts.gaps} with no track</a> : 'every one with a track'}</span>
          <span><b>{counts.projects}</b> projects, {counts.orphanTracks} tracks with none</span>
          <span><b>{counts.findings}</b> findings</span>
        </p>
        <dl className="legend" data-area="methods" aria-label="How to read the table">
          <div><dt>Fill is maturity</dt><dd>{maturities.map((m) => <span key={m} className="lg" title={`${m}: ${meaning('maturity').values[m]}`}><i className={`sw m-${m}`} />{m}</span>)}</dd></div>
          <div><dt>In each cell</dt><dd><span className="lg"><b className="lg-n">5 <i /><i /></b>open problems, one square per high priority</span><span className="lg"><i className="lg-p">1</i>projects</span></dd></div>
          <div><dt>Gap</dt><dd><span className="lg"><i className="sw blank" />a claim no track covers</span></dd></div>
        </dl>
      </header>

      <MapTable
        areas={kb.areas.map((a) => ({ ...a, cells: tracksIn(a.id).map(cellOf) }))}
        gaps={gaps.map(({ slug, title }) => ({ slug, title }))}
        slot={slot}
        categories={values('claims', 'category').map((name) => ({ name, claims: claimsIn(name).map(claimLineOf) }))}
      />

      <section className="hp" aria-labelledby="hp-h">
        <h2 id="hp-h" className="sec">High-priority open problems <span className="n">{high.length}</span></h2>
        <table className="grid-table">
          <thead><tr><th>Problem</th><th>Track</th><th>Kind</th><th>Status</th></tr></thead>
          <tbody>
            {high.map((p) => {
              const t = track(p.track);
              return (
                <tr key={p.slug}>
                  <td><Link href={`/problems/${p.slug}/`}><b>{p.title}</b></Link><span className="q">{p.question}</span></td>
                  <td><Link className="chip" href={`/tracks/${t.slug}/`} data-area={t.area} title={areaOf(t.area).label}><i className="dot" />{t.title}</Link></td>
                  <td data-l="problem">{p.kind}</td>
                  <td>{p.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="more"><Link href="/problems/">All {counts.open} open problems, filterable by kind, priority and area</Link></p>
      </section>
    </div>
  );
}
