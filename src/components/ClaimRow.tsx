import Link from 'next/link';
import type { ClaimLine } from '../lib/kb';
import { cx } from '../lib/cx';

// One claim with its coverage strip: a square per covering track, fill by maturity, hue by area.
// A claim no track covers shows a dashed blank: the gap is part of the map.
export default function ClaimRow({ c, link, lit, self }: { c: ClaimLine; link?: boolean; lit?: boolean; self?: boolean }) {
  const n = c.tracks.length;
  return (
    <Link href={`/claims/${c.slug}/`} className={cx('claim', n === 0 && 'gap', lit && 'lit', self && 'self')} data-claim={link ? c.slug : undefined}>
      <span className={cx('cov', n > 0 && 'tiles')} aria-hidden="true">
        {n === 0 ? <i className="blank-q">?</i> : c.tracks.map((t) => <i key={t.slug} className={`sq m-${t.maturity}`} data-area={t.area} title={`${t.title}, ${t.maturity}`} />)}
      </span>
      <span className="claim-t">{c.title}</span>
      <span className="sr">{n === 0 ? 'Gap: no track gives evidence.' : `${n} ${n === 1 ? 'track gives' : 'tracks give'} evidence.`}</span>
    </Link>
  );
}
