import type { Metadata } from 'next';
import Link from 'next/link';
import { kb, tracksIn, problemsOf, projectsOf, claimsOf, isOpen, counts } from '../../lib/kb';
import './tracks.css';

export const metadata: Metadata = {
  title: 'Tracks',
  description: 'Every research track of the AI Verification Observatory, by area and maturity.',
};

export default function TracksPage() {
  return (
    <div className="wrap p-tracks">
      <header className="page-head">
        <h1>Tracks</h1>
        <p className="lead">{counts.tracks} research questions in {counts.areas} areas. Each gives evidence for claims an agreement might verify, and holds the open problems inside it.</p>
      </header>
      {kb.areas.map((a) => (
        <section key={a.id} className="area" id={a.id} data-area={a.id}>
          <h2><span className="dot" />{a.label}<span className="blurb">{a.blurb}</span></h2>
          <table className="grid-table">
            <colgroup><col /><col className="c-mat" /><col className="c-open" /><col className="c-high" /><col className="c-claims" /><col className="c-proj" /></colgroup>
            <thead><tr><th>Track</th><th>Maturity</th><th className="num">Open problems</th><th className="num">High</th><th className="num">Claims</th><th>Projects</th></tr></thead>
            <tbody>
              {tracksIn(a.id).map((t) => {
                const open = problemsOf(t.slug).filter(isOpen);
                const ps = projectsOf(t.slug);
                return (
                  <tr key={t.slug}>
                    <td><Link href={`/tracks/${t.slug}/`}><b>{t.title}</b></Link>{t.status !== 'open' && <span className="chip">{t.status}</span>}<span className="q">{t.question}</span></td>
                    <td className="mat"><span className={`sw m-${t.maturity}`} />{t.maturity}</td>
                    <td className="num" data-l="open">{open.length}</td>
                    <td className="num" data-l="high">{open.filter((p) => p.priority === 'high').length || ''}</td>
                    <td className="num" data-l="claims">{claimsOf(t.slug).length}</td>
                    <td>{ps.length ? ps.map((p) => <Link key={p.slug} className="chip" href={`/projects/${p.slug}/`}>{p.title}</Link>) : <span className="none">no project</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
