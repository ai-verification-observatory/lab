import Link from 'next/link';
import Toolbar from '../components/Toolbar';
import TrackChip from '../components/TrackChip';
import Coverage from '../components/Coverage';
import Prio from '../components/Prio';
import { kb, values, tracksIn, claimsIn, track, problems, problemsOf, byProblem, isOpen, counts, areaOf, meaning, cellOf, claimLineOf } from '../lib/kb';
import './overview.css';

export default function OverviewPage() {
  const high = problems.filter((p) => isOpen(p) && p.priority === 'high').sort(byProblem);
  const order = values('problems', 'priority');
  const maturities = values('tracks', 'maturity').map((id) => ({ id, meaning: meaning('maturity').values[id] }));

  return (
    <>
      <Toolbar title="Overview" />
      <div className="page p-overview">
        <header className="head">
          <h1>Overview</h1>
          <p className="lead">
            <b>{counts.tracks} tracks</b> in {counts.areas} areas · <b>{counts.open} open problems</b>, {counts.high} high priority ·{' '}
            <b>{counts.claims} claims</b>, {counts.gaps ? <a href="#coverage">{counts.gaps} with no track</a> : 'each with a track'} ·{' '}
            {counts.projects} projects · {counts.findings === 0 ? 'no findings yet' : `${counts.findings} findings`}
          </p>
        </header>

        <section className="group" aria-labelledby="areas-h">
          <header className="group-h">
            <h2 id="areas-h">Areas</h2>
            <p className="legend" aria-label="How to read the chips">
              {maturities.map((m) => <span key={m.id} title={m.meaning}><i className={`sq m-${m.id}`} data-area="neutral" />{m.id}</span>)}
              <span><i>n</i> open problems</span>
            </p>
          </header>
          <div className="sheet areas">
            {kb.areas.map((a) => {
              const ts = tracksIn(a.id);
              const open = ts.reduce((k, t) => k + problemsOf(t.slug).filter(isOpen).length, 0);
              return (
                <div key={a.id} className="area-row" data-area={a.id}>
                  <div>
                    <Link href={`/tracks/#${a.id}`} className="area-name"><span className="dot" aria-hidden="true" />{a.label}</Link>
                    <p className="area-blurb">{a.blurb}</p>
                    <p className="area-meta">{ts.length} tracks · {open} open problems</p>
                  </div>
                  <div className="chips">{ts.map((t) => <TrackChip key={t.slug} c={cellOf(t)} />)}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="group" id="coverage" aria-labelledby="coverage-h">
          <header className="group-h">
            <h2 id="coverage-h">Coverage <span className="n">{counts.claims} claims</span></h2>
            <p>Which tracks give evidence for each claim an agreement might ask to verify, by area.</p>
          </header>
          <Coverage
            areas={kb.areas.map(({ id, label }) => ({ id, label }))}
            groups={values('claims', 'category').map((name) => ({ name, rows: claimsIn(name).map(claimLineOf) }))}
            maturities={maturities}
          />
        </section>

        <section className="group" aria-labelledby="hp-h">
          <header className="group-h">
            <h2 id="hp-h">High-priority problems <span className="n">{high.length}</span></h2>
            <p className="aside"><Link href="/problems/?priority=high">Filter all {counts.open} problems</Link></p>
          </header>
          <div className="sheet">
            <table className="table stack">
              <colgroup><col className="c-prio" /><col /><col className="c-track" /><col className="c-kind" /></colgroup>
              <thead><tr><th scope="col"><span className="sr">Priority</span></th><th scope="col">Problem</th><th scope="col">Track</th><th scope="col">Kind</th></tr></thead>
              <tbody>
                {high.map((p) => {
                  const t = track(p.track);
                  return (
                    <tr key={p.slug}>
                      <td className="c-prio"><Prio p={p.priority} order={order} /></td>
                      <td><Link href={`/problems/${p.slug}/`} className="t">{p.title}</Link><span className="sub">{p.question}</span></td>
                      <td><Link className="chip" href={`/tracks/${t.slug}/`} data-area={t.area} title={areaOf(t.area).label}><span className="dot" aria-hidden="true" />{t.title}</Link></td>
                      <td className="meta">{p.kind}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
