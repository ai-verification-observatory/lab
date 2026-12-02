'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Prio from './Prio';

const KEYS = ['kind', 'priority', 'status', 'area'] as const;
type Key = (typeof KEYS)[number];
type Chosen = Record<Key, string[]>;
const NONE: Chosen = { kind: [], priority: [], status: [], area: [] };

export type BoardRow = Record<Key, string> & { slug: string; title: string; question: string; track: { slug: string; title: string } };
export type Facet = { key: Key; label: string; options: { v: string; label: string; count: number; title?: string; d?: string }[] };

/** The problems board: facets and a search on the left, the matching problems on the right. Filters live in the URL. */
export default function ProblemBoard({ rows, facets, order }: { rows: BoardRow[]; facets: Facet[]; order: string[] }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(true);
  const [chosen, setChosen] = useState<Chosen>(NONE);
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const shown = rows.filter((r) =>
    KEYS.every((k) => chosen[k].length === 0 || chosen[k].includes(r[k])) &&
    (!needle || `${r.title} ${r.question} ${r.track.title}`.toLowerCase().includes(needle)));

  // Read the filters from the URL once; on a phone the box starts closed unless the link carries filters.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setChosen(Object.fromEntries(facets.map((f) => [f.key, f.options.map((o) => o.v).filter((v) => params.getAll(f.key).includes(v))])) as Chosen);
    setQ(params.get('q') ?? '');
    if (matchMedia('(max-width: 60rem)').matches && !location.search) setOpen(false);
    setReady(true);
  }, []); // once: facets come from the server and never change

  // Write them back on every change, so a filtered board can be linked.
  useEffect(() => {
    if (!ready) return;
    const next = new URLSearchParams();
    for (const f of facets) for (const o of f.options) if (chosen[f.key].includes(o.v)) next.append(f.key, o.v);
    if (needle) next.set('q', needle);
    history.replaceState(null, '', next.size ? `?${next}` : location.pathname);
  }, [ready, chosen, needle, facets]);

  const toggle = (k: Key, v: string, on: boolean) => setChosen((c) => ({ ...c, [k]: on ? [...c[k], v] : c[k].filter((x) => x !== v) }));
  const clear = () => { setChosen(NONE); setQ(''); };

  return (
    <div className="board">
      <details className="filter-box" open={open} hidden={!ready} onToggle={(ev) => setOpen(ev.currentTarget.open)}>
        <summary>Filter problems</summary>
        <form className="filters" aria-label="Filter problems" onSubmit={(ev) => ev.preventDefault()}>
          <label className="search">
            <span className="sr">Search problems</span>
            <input type="search" name="q" placeholder="Search titles and questions" autoComplete="off" value={q} onChange={(ev) => setQ(ev.target.value)} />
          </label>
          {facets.map((f) => (
            <fieldset key={f.key}>
              <legend>{f.label}</legend>
              {f.options.map((o) => (
                <label key={o.v} className="opt" data-area={f.key === 'area' ? o.v : undefined} title={o.title}>
                  <input type="checkbox" name={f.key} value={o.v} checked={chosen[f.key].includes(o.v)} onChange={(ev) => toggle(f.key, o.v, ev.target.checked)} />
                  {f.key === 'area' && <i className="dot" />}
                  <span>{o.label}</span>
                  <span className="c">{o.count}</span>
                  {o.d && <span className="d">{o.d}</span>}
                </label>
              ))}
            </fieldset>
          ))}
          <button type="button" className="reset" onClick={clear}>Clear filters</button>
        </form>
      </details>

      <div className="results">
        <p className="status" aria-live="polite">{shown.length === rows.length ? `${rows.length} problems` : `${shown.length} of ${rows.length} problems`}</p>
        <table className="grid-table" hidden={shown.length === 0}>
          <thead><tr><th><span className="sr">Priority</span></th><th>Problem</th><th>Track</th><th>Kind</th><th>Status</th></tr></thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.slug} data-area={p.area}>
                <td><Prio p={p.priority} order={order} /></td>
                <td><Link href={`/problems/${p.slug}/`}><b>{p.title}</b></Link><span className="q">{p.question}</span></td>
                <td><Link className="chip" href={`/tracks/${p.track.slug}/`}><i className="dot" />{p.track.title}</Link></td>
                <td className="k">{p.kind}</td>
                <td className="k">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="empty" hidden={shown.length > 0}>
          <strong>No problem matches these filters.</strong>
          <span>Remove a filter, or <button type="button" className="linkish" onClick={clear}>clear them all</button>. A problem that is missing from the knowledge base starts as a pull request there.</span>
        </div>
      </div>
    </div>
  );
}
