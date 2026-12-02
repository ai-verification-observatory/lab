import Link from 'next/link';
import Icon from './Icon';
import type { ClaimLine } from '../lib/kb';

// One claim with its coverage: a square per track that gives evidence, fill by maturity, hue by area.
// A claim no track covers says so: the gap is part of the record.
export default function ClaimRow({ c }: { c: ClaimLine }) {
  const n = c.tracks.length;
  return (
    <Link href={`/claims/${c.slug}/`} className="claim-row">
      <span className="claim-t">{c.title}</span>
      <span className="claim-cov">
        {n === 0
          ? <span className="gap">No track yet</span>
          : <span className="sqs" aria-hidden="true">{c.tracks.map((t) => <i key={t.slug} className={`sq m-${t.maturity}`} data-area={t.area} title={`${t.title}, ${t.maturity}`} />)}</span>}
        <span className="sr">{n === 0 ? 'Gap: no track gives evidence.' : `${n} ${n === 1 ? 'track gives' : 'tracks give'} evidence.`}</span>
        <Icon name="chevron-right" size={14} className="chev" />
      </span>
    </Link>
  );
}
