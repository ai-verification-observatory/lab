'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { cx } from '../lib/cx';

export type TrackRow = {
  slug: string; title: string; question: string; area: string; areaLabel: string; maturity: string; status: string;
  open: number; high: number; claims: number; projects: { slug: string; title: string }[];
  /** Position in the knowledge base's own order: area, then maturity, then open problems. */
  order: number; mat: number;
};
type Key = 'order' | 'title' | 'mat' | 'open' | 'high' | 'claims' | 'projects';
type Area = { id: string; label: string; blurb: string };

const value = (r: TrackRow, k: Key) => (k === 'projects' ? r.projects.length : r[k]);

/** Every track in one table. Sorted by area it groups under area headings; any other sort is flat. */
export default function TrackTable({ rows, areas }: { rows: TrackRow[]; areas: Area[] }) {
  const [key, setKey] = useState<Key>('order');
  const [asc, setAsc] = useState(true);
  const sorted = [...rows].sort((a, b) => {
    const x = value(a, key), y = value(b, key);
    const d = typeof x === 'string' ? x.localeCompare(y as string) : (x as number) - (y as number);
    return (asc ? d : -d) || a.order - b.order;
  });
  const grouped = key === 'order';

  const head = (k: Key, label: string, num = false, cls?: string): ReactNode => (
    <th scope="col" className={cx(num && 'num', cls)} aria-sort={key === k ? (asc ? 'ascending' : 'descending') : undefined}>
      <button
        type="button"
        className="sort"
        onClick={() => { if (key === k) setAsc(!asc); else { setKey(k); setAsc(!num); } }}
      >
        {label}
        {key === k && <Icon name={asc ? 'chevron-up' : 'chevron-down'} size={12} />}
      </button>
    </th>
  );

  const row = (r: TrackRow) => (
    <tr key={r.slug} data-area={r.area}>
      <td>
        <Link href={`/tracks/${r.slug}/`} className="t">{r.title}</Link>
        {r.status !== 'open' && <> <span className="badge dashed">{r.status}</span></>}
        <span className="sub">{r.question}</span>
      </td>
      <td className="c-area" data-l="">{!grouped && <span className="area-l"><span className="dot" aria-hidden="true" />{r.areaLabel}</span>}</td>
      <td className="mat" data-l=""><i className={`sq m-${r.maturity}`} aria-hidden="true" />{r.maturity}</td>
      <td className="num" data-l="Open problems">{r.open}</td>
      <td className="num" data-l="High">{r.high || ''}</td>
      <td className="num" data-l="Claims">{r.claims}</td>
      <td className="projs">
        {r.projects.length
          ? r.projects.map((p) => <Link key={p.slug} href={`/projects/${p.slug}/`} className="chip"><Icon name="projects" size={13} />{p.title}</Link>)
          : <span className="nil hide-s">none</span>}
      </td>
    </tr>
  );

  return (
    <div className="sheet">
      <table className={cx('table stack tracks-t', grouped && 'grouped')}>
        <colgroup>
          <col />
          <col className="c-area" />
          <col className="c-mat" />
          <col className="c-n" />
          <col className="c-n" />
          <col className="c-n" />
          <col className="c-proj" />
        </colgroup>
        <thead>
          <tr>
            {head('title', 'Track')}
            {head('order', 'Area', false, 'c-area')}
            {head('mat', 'Maturity')}
            {head('open', 'Open problems', true)}
            {head('high', 'High', true)}
            {head('claims', 'Claims', true)}
            {head('projects', 'Projects')}
          </tr>
        </thead>
        {grouped
          ? (asc ? areas : [...areas].reverse()).map((a) => {
            const inArea = sorted.filter((r) => r.area === a.id);
            return (
              <tbody key={a.id}>
                <tr className="grp" id={a.id} data-area={a.id}>
                  <th scope="colgroup" colSpan={7}>
                    <span className="dot" aria-hidden="true" />
                    <span className="grp-l">{a.label}</span>
                    <span className="grp-b">{a.blurb}</span>
                    <span className="grp-n">{inArea.length}</span>
                  </th>
                </tr>
                {inArea.map(row)}
              </tbody>
            );
          })
          : <tbody>{sorted.map(row)}</tbody>}
      </table>
    </div>
  );
}
