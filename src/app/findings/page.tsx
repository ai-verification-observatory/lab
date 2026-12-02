import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../components/Toolbar';
import Icon from '../../components/Icon';
import Weight from '../../components/Weight';
import { findings, values, track, kbFile, kb, short, meaning } from '../../lib/kb';
import { cx } from '../../lib/cx';
import './findings.css';

export const metadata: Metadata = {
  title: 'Findings',
  description: 'Results from Observatory projects, positive and negative, each with its strength and status.',
};

export default function FindingsPage() {
  return (
    <>
      <Toolbar title="Findings" />
      <div className="page p-findings">
        <header className="head">
          <h1>Findings</h1>
          <p className="lead">Results, positive and negative, one per note. Each carries its strength and its status wherever it appears. A retracted finding stays here, marked.</p>
        </header>

        {findings.length === 0 ? (
          <>
            <div className="sheet empty-state">
              <Icon name="findings" size={44} />
              <h2>No findings yet</h2>
              <p>The knowledge base at <a href={`https://github.com/${kb.source.repo}/tree/${kb.source.commit}/findings`} className="link mono">{short(kb.source.commit)}</a> holds no result. The first one appears here the day a project reports it.</p>
              <a href={kbFile('workflows/report-a-finding.md')} className="btn ext">How to report a finding</a>
            </div>

            <section className="group weigh" aria-labelledby="weigh-h">
              <div className="group-h">
                <h2 id="weigh-h">How a finding is weighed</h2>
                <p>In the knowledge base&apos;s own words, from <a href={kbFile('AGENTS.md')} className="link ext">AGENTS.md</a>.</p>
              </div>
              <div className="weigh-grid">
                <div className="sheet">
                  <h3 className="weigh-h">Strength, in the order the schema lists it</h3>
                  <ol className="rows strength">{values('findings', 'strength').map((s) => <li key={s}><span className="badge quiet">{s}</span></li>)}</ol>
                </div>
                <div className="sheet">
                  <h3 className="weigh-h">Status</h3>
                  <ul className="rows">
                    {values('findings', 'status').map((s) => <li key={s} className="status-row"><Weight status={s} /><span>{meaning('status').values[s]}</span></li>)}
                  </ul>
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="sheet">
            <table className="table stack">
              <colgroup><col className="c-date" /><col /><col className="c-weight" /></colgroup>
              <thead><tr><th>Date</th><th>Finding</th><th>Weight</th></tr></thead>
              <tbody>
                {findings.map((f) => {
                  const t = track(f.track);
                  return (
                    <tr key={f.slug}>
                      <td className="meta"><time dateTime={f.date}>{f.date}</time></td>
                      <td>
                        <Link href={`/findings/${f.slug}/`} className={cx('t', f.status === 'retracted' && 'struck')}>{f.title}</Link>
                        <span className="sub" data-area={t.area}><span className="dot" aria-hidden="true" /> {t.title} · {f.project}</span>
                      </td>
                      <td><Weight status={f.status} strength={f.strength} result={f.result} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
