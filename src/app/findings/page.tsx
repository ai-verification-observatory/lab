import type { Metadata } from 'next';
import Link from 'next/link';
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
    <div className="wrap p-findings">
      <header className="page-head">
        <h1>Findings</h1>
        <p className="lead">Results, positive and negative, one per note. Each carries its strength and its status wherever it appears. A retracted finding stays here, marked.</p>
      </header>

      {findings.length === 0 ? (
        <div className="none">
          <div className="empty">
            <strong>No findings yet.</strong>
            <span>The knowledge base at <a href={`https://github.com/${kb.source.repo}/tree/${kb.source.commit}/findings`} className="mono">{short(kb.source.commit)}</a> holds no result. The first one appears here, in this form, the day a project reports it. <a href={kbFile('workflows/report-a-finding.md')} className="ext">How to report a finding</a></span>
          </div>
          <section className="scale" aria-labelledby="scale-h">
            <h2 id="scale-h" className="sec">How a finding is weighed</h2>
            <div className="scales">
              <div>
                <h3>Strength, in the order the schema lists it</h3>
                <ol>{values('findings', 'strength').map((s) => <li key={s}><span className="mark">{s}</span></li>)}</ol>
              </div>
              <div>
                <h3>Status</h3>
                <ul className="st">
                  {values('findings', 'status').map((s) => <li key={s}><Weight status={s} /><span>{meaning('status').values[s]}</span></li>)}
                </ul>
                <p className="src">In the knowledge base&apos;s own words, from <a href={kbFile('AGENTS.md')} className="ext">AGENTS.md</a>.</p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <ul className="feed">
          {findings.map((f) => {
            const t = track(f.track);
            return (
              <li key={f.slug} className={cx(f.status === 'retracted' && 'retracted')} data-area={t.area}>
                <time dateTime={f.date}>{f.date}</time>
                <div>
                  <Link href={`/findings/${f.slug}/`}><b>{f.title}</b></Link>
                  <p><i className="dot" /> {t.title} · {f.project}</p>
                </div>
                <Weight status={f.status} strength={f.strength} result={f.result} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
