import type { Metadata } from 'next';
import Link from 'next/link';
import ClaimRow from '../../components/ClaimRow';
import { values, claimsIn, track, counts, meaning, claimLineOf } from '../../lib/kb';
import './claims.css';

export const metadata: Metadata = {
  title: 'Claims',
  description: 'Claims an agreement might ask to verify, with the research tracks that give evidence for each.',
};

export default function ClaimsPage() {
  return (
    <div className="wrap p-claims">
      <header className="page-head">
        <h1>Claims</h1>
        <p className="lead">What an agreement might ask a verifier to confirm. Each claim lists the tracks that give evidence for it. {counts.gaps} of {counts.claims} have no track: they are gaps, and they stay on the map.</p>
        <p className="pol"><b>Polarity:</b> {meaning('polarity').text}</p>
      </header>
      <div className="cats">
        {values('claims', 'category').map((cat) => (
          <section key={cat} className="cat" id={cat}>
            <h2>{cat} <span>{claimsIn(cat).length}</span></h2>
            <ul className="claim-list">
              {claimsIn(cat).map((c) => (
                <li key={c.slug}>
                  <ClaimRow c={claimLineOf(c)} />
                  <p className="meta">
                    <span>{c.polarity}</span>
                    {c.tracks.length
                      ? c.tracks.map(track).map((t) => <Link key={t.slug} className="chip" href={`/tracks/${t.slug}/`} data-area={t.area}><i className="dot" />{t.title}</Link>)
                      : <span className="gapnote">no track</span>}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
