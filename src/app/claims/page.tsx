import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../components/Toolbar';
import { values, claimsIn, track, counts, meaning } from '../../lib/kb';
import './claims.css';

export const metadata: Metadata = {
  title: 'Claims',
  description: 'Claims an agreement might ask to verify, with the research tracks that give evidence for each.',
};

export default function ClaimsPage() {
  return (
    <>
      <Toolbar title="Claims" />
      <div className="page p-claims">
        <header className="head">
          <h1>Claims</h1>
          <p className="lead">What an agreement might ask a verifier to confirm, with the tracks that give evidence for each. {counts.gaps} of {counts.claims} have no track: they are gaps, and they stay listed.</p>
          <p className="pol">Polarity: {meaning('polarity').text}</p>
        </header>
        {values('claims', 'category').map((cat) => (
          <section key={cat} className="group" id={cat} aria-labelledby={`cat-${cat}`}>
            <header className="group-h"><h2 id={`cat-${cat}`}><span className="cap">{cat}</span> <span className="n">{claimsIn(cat).length}</span></h2></header>
            <ul className="rows sheet">
              {claimsIn(cat).map((c) => (
                <li key={c.slug} className="claim">
                  <Link href={`/claims/${c.slug}/`} className="t">{c.title}</Link>
                  <div className="claim-m">
                    <span className="badge quiet">{c.polarity}</span>
                    {c.tracks.length
                      ? c.tracks.map(track).map((t) => (
                        <Link key={t.slug} className="chip" href={`/tracks/${t.slug}/`} data-area={t.area}>
                          <i className={`sq m-${t.maturity}`} aria-hidden="true" />{t.title}
                        </Link>
                      ))
                      : <span className="gap">No track gives evidence yet</span>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
