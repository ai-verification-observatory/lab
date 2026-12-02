import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../components/Toolbar';
import Icon from '../../components/Icon';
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
    <>
      <Toolbar title="Red team" />
      <div className="page p-redteam">
        <header className="head">
          <h1>Red team</h1>
          <p className="lead">Designs, experiments and prototypes chosen as red-team targets. Each states a claim and an adversary. Attacks that break a target and attacks it holds against both become findings.</p>
        </header>

        <section className="group" aria-labelledby="targets-h">
          <div className="group-h">
            <h2 id="targets-h">Targets <span className="n">{redteam.targets.length}</span></h2>
            <p>From <a href={`https://github.com/${redteam.source.repo}/tree/${redteam.source.commit}/targets`} className="link ext mono">{redteam.source.repo.split('/')[1]}/targets</a> at <span className="mono">{short(redteam.source.commit)}</span></p>
          </div>
          <div className="sheet">
            <table className="table stack">
              <colgroup><col /><col className="c-own" /><col className="c-st" /></colgroup>
              <thead><tr><th>Target, and the claim it makes</th><th>Owner</th><th>Status</th></tr></thead>
              <tbody>
                {redteam.targets.map((t) => {
                  const claim = t.sections.find((s) => s.heading === 'Claim');
                  return (
                    <tr key={t.slug}>
                      <td>
                        <Link href={`/redteam/${t.slug}/`} className="t">{t.title}</Link>
                        {claim && <span className="sub prose-inline" dangerouslySetInnerHTML={{ __html: mdInline(claim.md.split(/\n\s*\n/)[0], ctx(t.path)) }} />}
                      </td>
                      <td className="meta prose-inline" data-l="owner ">{t.owner ? <span dangerouslySetInnerHTML={{ __html: mdInline(t.owner, ctx(t.path)) }} /> : <span className="badge dashed">not stated</span>}</td>
                      <td><Lifecycle value={t.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="group" aria-labelledby="eng-h">
          <div className="group-h"><h2 id="eng-h">Engagements</h2></div>
          <div className="sheet">
            <div className="empty-state">
              <Icon name="redteam" size={40} />
              <h3>No engagement has run yet</h3>
              <p>Engagement scopes and attack logs appear here once the red-team repositories publish them.</p>
            </div>
            {scaffolds.length > 0 && (
              <ul className="rows scaffolds">
                {scaffolds.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} className="t ext mono">{r.name}</a>
                    <span className="meta"> at <span className="mono">{short(r.commit)}</span></span>
                    <span className="sub prose-inline" dangerouslySetInnerHTML={{ __html: mdInline((r.status ?? 'No Status section.').split('\n')[0], { repo: `ai-verification-observatory/${r.name}`, commit: r.commit, path: 'README.md' }) }} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
