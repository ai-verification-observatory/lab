import { Fragment } from 'react';
import type { Metadata } from 'next';
import Toolbar from '../../components/Toolbar';
import Icon from '../../components/Icon';
import { bench, short, blob, GH, mdInline } from '../../lib/kb';
import { value, range, reason, type Metric } from '../../lib/format';
import { cx } from '../../lib/cx';
import './benchmarks.css';

export const metadata: Metadata = {
  title: 'Benchmarks',
  description: 'Provable LLM inference measured on the same hardware, as the inference-proofs benchmark publishes it.',
};

type Row = (typeof bench.rungs)[number]['rows'][number];
type Card = (typeof bench.claim_cards)[keyof typeof bench.claim_cards];
const src = bench.source;
const at = (path: string) => blob(src.repo, src.commit, path);
const ctx = { repo: src.repo, commit: src.commit, path: 'README.md' };
const m = (row: Row, key: string) => (row.metrics as Record<string, Metric>)[key];

const MEASURES: [string, string][] = [
  ['session_gpu_seconds_per_reply', 'GPU time per reply, whole session'],
  ['session_generation_gpu_seconds_per_reply', 'of which generation'],
  ['session_commit_gpu_seconds_per_reply', 'of which commitment'],
  ['session_proving_gpu_seconds_per_reply', 'of which proving'],
  ['steady_gpu_seconds_per_reply', 'GPU time per reply, steady state'],
  ['proof_bytes_per_reply', 'Proof size per reply'],
  ['verify_seconds_per_reply', 'Verification time per reply'],
  ['session_usd_per_reply', 'Cost per reply, whole session'],
  ['multiple', 'Multiple of serving, steady state'],
];
const trialText = (t: { control: string; refused: number; trials: number; position: string | null }) =>
  `${t.control}${t.position ? ` (${t.position})` : ''}: refused ${t.refused} of ${t.trials}`;
const params = (n: number) => (n >= 1e9 ? `${Math.round(n / 1e9)}B` : `${Math.round(n / 1e6)}M`);

export default function BenchmarksPage() {
  const compared = bench.rungs.some((r) => r.rows.length > 1);
  // One log scale for every rung: production serving sits at 1x.
  const multiples = bench.rungs.flatMap((r) => r.rows.map((row) => m(row, 'session_multiple')?.value ?? 0));
  const decades = Math.max(1, Math.ceil(Math.log10(Math.max(...multiples, 10))));
  const pos = (v: number) => `${(Math.log10(Math.max(v, 1)) / decades) * 100}%`;
  const ticks = Array.from({ length: decades + 1 }, (_, i) => i);

  return (
    <>
      <Toolbar title="Benchmarks" />
      <div className="page p-bench">
        <header className="head">
          <h1>Benchmarks</h1>
          <p className="lead">Provable inference measured against production serving on the same hardware, as <a href={`${GH}/${src.repo}`}>inference-proofs</a> publishes it. Release {bench.release}, level {bench.level}, board dated {bench.date}. Every figure below is at tier <b>reported</b>.</p>
        </header>

        <dl className="terms sheet">
          <div><dt>Request</dt><dd>{bench.request.prompt_tokens} prompt tokens, {bench.request.output_tokens} output tokens, {bench.request.decoding} decoding</dd></div>
          <div><dt>Price basis</dt><dd>{value(bench.price as Metric)}, {bench.price.basis.toUpperCase()}, read {bench.price.date}</dd></div>
          <div><dt>Read from</dt><dd><a href={at(src.path)} className="link ext mono">{src.path}</a> at <span className="mono">{short(src.commit)}</span></dd></div>
        </dl>
        {!compared && <p className="callout"><Icon name="info" size={16} />No two systems share a model rung, so none is ranked against another. Each system is set only against production serving of its own model.</p>}

        <section className="group" aria-labelledby="scale-h">
          <div className="group-h">
            <h2 id="scale-h">GPU time per reply, as a multiple of production serving</h2>
          </div>
          <div className="sheet chart">
            <div className="axis" aria-hidden="true">
              {ticks.map((i) => <span key={i} style={{ left: `${(i / decades) * 100}%` }}>{(10 ** i).toLocaleString('en-GB')}×</span>)}
            </div>
            {bench.rungs.map((r) => (
              <div key={r.id} className="strip">
                <p className="strip-l"><a href={`#${r.id}`}>{r.model}</a>{r.rows.map((row) => <span key={row.configuration}>{row.system}</span>)}</p>
                <div className="track-line">
                  {ticks.map((i) => <i key={i} className="tick" style={{ left: `${(i / decades) * 100}%` }} />)}
                  {r.rows.length === 0 ? <span className="strip-none">No system ran on this rung{r.baseline.cause && `; ${r.baseline.cause}`}</span>
                    : r.rows.map((row) => {
                      const mult = m(row, 'session_multiple');
                      return mult?.value ? (
                        <Fragment key={row.configuration}>
                          <span className="bar" style={{ width: pos(mult.value) }} />
                          <span className={cx('pin', Math.log10(mult.value) / decades > 0.85 && 'in')} style={{ left: pos(mult.value) }}>{value(mult)}</span>
                        </Fragment>
                      ) : <span key={row.configuration} className="strip-none">{reason(mult)}</span>;
                    })}
                  {r.rows.length > 0 && <span className="base" title="Production serving, 1×" />}
                </div>
              </div>
            ))}
            <p className="caption"><i className="base-key" aria-hidden="true" /> Whole-session GPU-seconds per reply divided by production serving&apos;s GPU-seconds per reply, both on {bench.price.basis.toUpperCase()}. Log scale; production serving is 1×, the green rule.</p>
          </div>
        </section>

        {bench.rungs.map((r) => (
          <section key={r.id} className="group rung" id={r.id} aria-labelledby={`${r.id}-h`}>
            <div className="group-h">
              <h2 id={`${r.id}-h`}>{r.model}</h2>
              <p>{r.publisher} · {params(r.parameters_active)} active of {params(r.parameters_total)} parameters · {r.requests_per_session} requests per session</p>
            </div>

            <div className="sheet baseline">
              <span className="lbl"><i className="base-key" aria-hidden="true" />Production serving</span>
              {r.baseline.cause ? <span className="badge dashed">{r.baseline.cause}</span> : (
                <span>
                  <span className="mono">{r.baseline.serving}</span> on {r.baseline.gpus} × {r.baseline.gpu_model}:
                  {' '}{value(r.baseline.metrics.gpu_seconds_per_reply as Metric)} per reply,
                  {' '}{value(r.baseline.metrics.reply_tokens_per_gpu_second as Metric)},
                  {' '}{value(r.baseline.metrics.usd_per_reply as Metric)} per reply
                </span>
              )}
            </div>

            {r.rows.length === 0 && (
              <div className="sheet empty-state">
                <Icon name="gap" size={36} />
                <h3>No system ran on this rung</h3>
                <p>The benchmark lists the reason with each system in its <a href={at('README.md')} className="link ext">README</a>.</p>
              </div>
            )}

            {r.rows.map((row) => {
              const card = row.card ? (bench.claim_cards as Record<string, Card>)[row.card] : null;
              return (
                <article key={row.configuration} className="sheet sys">
                  <header className="sys-h">
                    <h3>{row.system}</h3>
                    <span className="mono cfg">{row.configuration}</span>
                    <span className={cx('verdict', row.passed ? 'ok' : 'bad')}><Icon name={row.passed ? 'held' : 'broke'} size={15} />{row.passed ? 'Passed every gate' : 'Failed a gate'}</span>
                  </header>

                  <div className="sys-grid">
                    <div>
                      <h4>Gates</h4>
                      <ul className="gates">
                        {Object.entries(row.checks).map(([k, c]) => (
                          <li key={k} className={c.state === 'held' ? 'held' : 'broke'}>
                            <Icon name={c.state === 'held' ? 'held' : 'broke'} size={16} />
                            <span className="g-name">{k.replaceAll('_', ' ')}</span>
                            <span className="g-state">{c.state}</span>
                            {(c.trials.length > 0 || c.cause || c.note) && <span className="g-detail">{[...c.trials.map(trialText), c.cause, c.note].filter(Boolean).join(' · ')}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>Measures <span className="n">{row.sessions} sessions</span></h4>
                      <table className="measures">
                        <tbody>
                          {MEASURES.map(([key, label]) => {
                            const x = m(row, key);
                            return (
                              <tr key={key} className={cx(label.startsWith('of which') && 'sub')}>
                                <th scope="row">{label}</th>
                                {x?.value != null
                                  ? <><td className="v">{value(x)}</td><td className="r">{range(x)}</td></>
                                  : <td className="na" colSpan={2}>{reason(x)}</td>}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {row.security && (
                    <div className="sec-words">
                      <h4>Security level, as stated</h4>
                      <blockquote>{row.security}</blockquote>
                    </div>
                  )}

                  {card && (
                    <details className="card">
                      <summary><Icon name="chevron-right" size={14} />What one proof establishes <span className="mono">{card.claim_class}</span></summary>
                      <dl>
                        <dt>Relation</dt><dd>{card.relation}</dd>
                        <dt>Zero knowledge</dt><dd>{card.zero_knowledge}</dd>
                        <dt>Assumptions</dt><dd><ul>{card.assumptions.map((a: string) => <li key={a}>{a}</li>)}</ul></dd>
                        <dt>Upstream</dt><dd><a href={`${GH}/${card.upstream.repo}/tree/${card.upstream.commit}`} className="link ext mono">{card.upstream.repo}@{short(card.upstream.commit)}</a></dd>
                        <dt>Card</dt><dd><a href={at(card.path)} className="link ext mono">{card.path}</a></dd>
                      </dl>
                    </details>
                  )}
                </article>
              );
            })}
          </section>
        ))}

        <section className="group" aria-labelledby="controls-h">
          <div className="group-h">
            <h2 id="controls-h">Negative controls applied to every verifier</h2>
            <p>A gate holds when the verifier refuses every tampered input. From the benchmark&apos;s <a href={at('README.md')} className="link ext">README</a>.</p>
          </div>
          <div className="sheet">
            <table className="table stack">
              <colgroup><col className="c-id" /><col /><col /></colgroup>
              <thead><tr><th>Id</th><th>Modification</th><th>Expected outcome</th></tr></thead>
              <tbody>
                {bench.controls.map((c) => (
                  <tr key={c.id}>
                    <td className="mono">{c.id}</td>
                    <td className="prose-inline" dangerouslySetInnerHTML={{ __html: mdInline(c.action, ctx) }} />
                    <td className="prose-inline" dangerouslySetInnerHTML={{ __html: mdInline(c.expected, ctx) }} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
