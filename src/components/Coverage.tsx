'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { ClaimLine } from '../lib/kb';
import { cx } from '../lib/cx';

type Props = {
  areas: { id: string; label: string }[];
  groups: { name: string; rows: ClaimLine[] }[];
  maturities: { id: string; meaning: string }[];
};

const n = (k: number, one: string, many = `${one}s`) => `${k} ${k === 1 ? one : many}`;
const trackOf = (el: EventTarget | null) => (el as HTMLElement | null)?.closest<HTMLElement>('[data-track]')?.dataset.track ?? null;

/** Claims against areas. Each square is a track that gives evidence for the claim; pointing at one lights every claim that track covers. */
export default function Coverage({ areas, groups, maturities }: Props) {
  const [on, setOn] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  useEffect(() => { setHover(matchMedia('(hover: hover)').matches); }, []);

  const rows = groups.flatMap((g) => g.rows.map((r) => ({ ...r, cat: g.name })));
  const lit = new Set(on ? rows.filter((r) => r.tracks.some((t) => t.slug === on)).map((r) => r.slug) : []);
  const name = on ? rows.flatMap((r) => r.tracks).find((t) => t.slug === on)?.title : undefined;

  let readout = hover ? 'Point at a square to see every claim its track gives evidence for.' : 'Each square is a track; open one to read it.';
  if (name) {
    const where = groups.map((g) => [g.name, g.rows.filter((r) => lit.has(r.slug)).length] as const).filter(([, k]) => k > 0);
    readout = `${name} gives evidence for ${n(lit.size, 'claim')}: ${where.map(([c, k]) => `${k} in ${c}`).join(', ')}.`;
  }

  return (
    <div
      className={cx('cov-wrap sheet', on && 'linking')}
      onPointerOver={(ev) => {
        const slug = trackOf(ev.target);
        if (slug) setOn(slug);
        else if ((ev.target as HTMLElement).closest('tbody')) setOn(null);
      }}
      onPointerLeave={() => setOn(null)}
      onFocus={(ev) => setOn(trackOf(ev.target))}
      onBlur={(ev) => { if (!trackOf(ev.relatedTarget)) setOn(null); }}
    >
      <div className="cov-bar">
        <p className="legend" aria-label="How to read the squares">
          {maturities.map((m) => <span key={m.id} title={m.meaning}><i className={`sq m-${m.id}`} data-area="neutral" />{m.id}</span>)}
          <span><span className="gap">gap</span>no track yet</span>
        </p>
        <p className="readout" aria-live="polite">{readout}</p>
      </div>
      <table className="cov">
        <colgroup><col className="cov-c-claim" />{areas.map((a) => <col key={a.id} />)}</colgroup>
        <thead>
          <tr>
            <th scope="col" className="cov-claim">Claim</th>
            {areas.map((a) => <th key={a.id} scope="col" data-area={a.id}><span className="dot" aria-hidden="true" /><span>{a.label}</span></th>)}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.name}>
            <tr className="cov-cat"><th scope="colgroup" colSpan={areas.length + 1}>{g.name} <span>{g.rows.length}</span></th></tr>
            {g.rows.map((r) => (
              <tr key={r.slug} className={cx(lit.has(r.slug) && 'lit', r.tracks.length === 0 && 'is-gap')}>
                <th scope="row"><Link href={`/claims/${r.slug}/`} className="cov-t">{r.title}</Link></th>
                {r.tracks.length === 0 ? (
                  <td colSpan={areas.length}><span className="gap">No track gives evidence for this claim</span></td>
                ) : areas.map((a) => (
                  <td key={a.id} data-area={a.id}>
                    {r.tracks.filter((t) => t.area === a.id).map((t) => (
                      <Link
                        key={t.slug}
                        href={`/tracks/${t.slug}/`}
                        className={cx('cov-sq', on === t.slug && 'on')}
                        data-track={t.slug}
                        aria-label={`${t.title}, ${a.label}, ${t.maturity}`}
                        title={`${t.title} · ${t.maturity}`}
                      >
                        <i className={`sq m-${t.maturity}`} aria-hidden="true" />
                        <span className="nm" aria-hidden="true">{t.title}</span>
                      </Link>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
