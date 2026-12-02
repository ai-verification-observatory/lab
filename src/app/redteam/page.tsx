import type { Metadata } from 'next';
import Link from 'next/link';
import Lifecycle from '../../components/Lifecycle';
import { redteam, repos, short, mdInline } from '../../lib/kb';
import './redteam.css';

export const metadata: Metadata = {
  title: 'Red team',
  description: "Targets the Observatory's red teams analyse: the claim, the mechanism and what is known to break or hold.",
};

const ctx = (path: string) => ({ repo: redteam.source.repo, commit: redteam.source.commit, path });

export default function RedTeamPage() {
  const scaffolds = repos.filter((r) => r.name.startsWith('redteam'));
  return (
    <div className="wrap p-redteam">
      <header className="page-head">
        <h1>Red team</h1>
        <p className="lead">Designs, experiments and prototypes chosen as red-team targets. Each states a claim and an adversary. Attacks that break a target and attacks it holds against both become findings.</p>
      </header>

      <section>
        <h2 className="sec">Targets in <a href={`https://github.com/${redteam.source.repo}/tree/${redteam.source.commit}/targets`}>redteam-pouw</a> at <span className="mono">{short(redteam.source.commit)}</span> <span className="n">{redteam.targets.length}</span></h2>
        <table className="grid-table">
          <colgroup><col /><col className="c-own" /><col className="c-st" /></colgroup>
          <thead><tr><th>Target, and the claim it makes</th><th>Owner</th><th>Status</th></tr></thead>
          <tbody>
            {redteam.targets.map((t) => {
              const claim = t.sections.find((s) => s.heading === 'Claim');
              return (
                <tr key={t.slug}>
                  <td>
                    <Link href={`/redteam/${t.slug}/`}><b>{t.title}</b></Link>
                    {claim && <span className="q" dangerouslySetInnerHTML={{ __html: mdInline(claim.md.split(/\n\s*\n/)[0], ctx(t.path)) }} />}
                  </td>
                  <td className="own">{t.owner ? <span dangerouslySetInnerHTML={{ __html: mdInline(t.owner, ctx(t.path)) }} /> : <span className="absent">not stated</span>}</td>
                  <td><Lifecycle value={t.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="engagements">
        <h2 className="sec">Engagements</h2>
        <div className="empty">
          <strong>No engagement has run yet.</strong>
          <span>Engagement scopes and attack logs appear here once the red-team repositories publish them.</span>
          <ul>
            {scaffolds.map((r) => (
              <li key={r.name}>
                <a href={r.url} className="ext mono">{r.name}</a> at <span className="mono">{short(r.commit)}</span>:{' '}
                <span dangerouslySetInnerHTML={{ __html: mdInline((r.status ?? 'No status section.').split('\n')[0], { repo: `ai-verification-observatory/${r.name}`, commit: r.commit, path: 'README.md' }) }} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
