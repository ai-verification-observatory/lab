'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import TrackCell from './TrackCell';
import ClaimRow from './ClaimRow';
import type { Cell, ClaimLine } from '../lib/kb';
import { cx } from '../lib/cx';

type Props = {
  areas: { id: string; label: string; blurb: string; cells: Cell[] }[];
  gaps: { slug: string; title: string }[];
  /** Column the gap cells sit under, or -1 for a shelf below the table. */
  slot: number;
  categories: { name: string; claims: ClaimLine[] }[];
};
/** What the reader points at: a track cell, a claim row, or a gap cell in the table. */
type On = { kind: 'track' | 'claim'; slug: string; gap: boolean } | null;

const n = (k: number, one: string, many = `${one}s`) => `${k} ${k === 1 ? one : many}`;
const pick = (target: EventTarget | null): On => {
  const el = (target as HTMLElement | null)?.closest<HTMLElement>('[data-track], [data-claim]');
  if (!el) return null;
  return el.dataset.track !== undefined
    ? { kind: 'track', slug: el.dataset.track, gap: false }
    : { kind: 'claim', slug: el.dataset.claim!, gap: el.classList.contains('gapcell') };
};

/** The track table and the claims beside it. Pointing at either lights what connects them and dims the rest. */
export default function MapTable({ areas, gaps, slot, categories }: Props) {
  const [on, setOn] = useState<On>(null);
  const [hover, setHover] = useState(false);
  useEffect(() => { setHover(matchMedia('(hover: hover)').matches); }, []);

  const cell = on?.kind === 'track' ? areas.flatMap((a) => a.cells).find((c) => c.slug === on.slug) : undefined;
  const claim = on?.kind === 'claim' ? categories.flatMap((c) => c.claims).find((c) => c.slug === on.slug) : undefined;
  const litClaims = new Set(cell ? cell.claims : claim ? [claim.slug] : []);
  const litTracks = new Set(cell ? [cell.slug] : claim ? claim.tracks.map((t) => t.slug) : []);
  const total = categories.reduce((k, c) => k + c.claims.length, 0);

  let readout = hover ? 'Point at a claim or a track to see what connects them.' : 'Open a track or a claim to see what connects them.';
  if (cell) {
    const where = categories.map((c) => [c.name, c.claims.filter((x) => litClaims.has(x.slug)).length] as const).filter(([, k]) => k > 0);
    readout = litClaims.size
      ? `${cell.title} gives evidence for ${n(litClaims.size, 'claim')}: ${where.map(([c, k]) => `${k} in ${c}`).join(', ')}.`
      : `${cell.title} gives evidence for none of the ${total} claims.`;
  } else if (claim) {
    readout = litTracks.size
      ? `${n(litTracks.size, 'track gives', 'tracks give')} evidence for this claim.`
      : 'No track gives evidence for this claim. It is a gap.';
  }

  const light = (next: On) => setOn((prev) => (prev && next && prev.kind === next.kind && prev.slug === next.slug && prev.gap === next.gap ? prev : next));
  const isSelf = (kind: 'track' | 'claim', slug: string, gap = false) => on?.kind === kind && on.slug === slug && on.gap === gap;

  return (
    <div
      className={cx('map', on && 'linking')}
      onPointerOver={(ev) => {
        const next = pick(ev.target);
        if (next) light(next);
        else if (!(ev.target as HTMLElement).closest('.fam-cells, .claim-list')) setOn(null);
      }}
      onPointerLeave={() => setOn(null)}
      onFocus={(ev) => { const next = pick(ev.target); if (next) light(next); }}
      onBlur={(ev) => { if (!ev.currentTarget.contains(ev.relatedTarget as Node | null)) setOn(null); }}
    >
      <section className="ptable" aria-label="Research tracks by area">
        <p className="readout" aria-live="polite">{readout}</p>
        <div className="fams">
          {areas.map((a, i) => (
            <div key={a.id} className="fam" data-area={a.id} style={{ '--col': i + 1 } as CSSProperties}>
              <h2 className="fam-h"><Link href={`/tracks/#${a.id}`} title={a.blurb}>{a.label}</Link><span>{a.cells.length}</span></h2>
              <div className="fam-cells">
                {a.cells.map((c) => <TrackCell key={c.slug} c={c} lit={litTracks.has(c.slug)} self={isSelf('track', c.slug)} />)}
              </div>
            </div>
          ))}
          {gaps.length > 0 && (
            <div className={cx('gaps', slot < 0 && 'shelf')} id="gaps" style={slot < 0 ? undefined : ({ '--col': slot + 1 } as CSSProperties)}>
              <h2 className="fam-h gaps-h">No track yet<span>{gaps.length}</span></h2>
              <div className="gap-cells">
                {gaps.map((c) => (
                  <Link
                    key={c.slug}
                    className={cx('cell gapcell', litClaims.has(c.slug) && 'lit', isSelf('claim', c.slug, true) && 'self')}
                    href={`/claims/${c.slug}/`}
                    data-claim={c.slug}
                    aria-label={`Gap: ${c.title} No track gives evidence for this claim.`}
                  >
                    <span className="cell-top" aria-hidden="true"><span className="cell-n">?</span></span>
                    <span className="cell-t" aria-hidden="true">{c.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="claims" aria-labelledby="claims-h">
        <h2 id="claims-h" className="sec">Claims an agreement might ask to verify <span className="n">{total}</span></h2>
        {categories.map((cat) => (
          <div key={cat.name} className="cat">
            <h3>{cat.name}</h3>
            <ul className="claim-list">
              {cat.claims.map((c) => <li key={c.slug}><ClaimRow c={c} link lit={litClaims.has(c.slug)} self={isSelf('claim', c.slug)} /></li>)}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
