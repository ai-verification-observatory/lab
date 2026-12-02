import Link from 'next/link';
import type { Cell } from '../lib/kb';
import { cx } from '../lib/cx';

/** One track: open problems top left with a square per high priority, projects top right, fill by maturity. */
export default function TrackCell({ c, size = 'table', lit, self }: { c: Cell; size?: 'table' | 'mini'; lit?: boolean; self?: boolean }) {
  return (
    <Link
      href={`/tracks/${c.slug}/`}
      className={cx('cell', `cell-${size}`, `m-${c.maturity}`, c.status !== 'open' && `s-${c.status}`, lit && 'lit', self && 'self')}
      data-area={c.area}
      data-track={c.slug}
      aria-label={c.label}
      title={size === 'mini' ? undefined : c.question}
    >
      <span className="cell-top" aria-hidden="true">
        <span className="cell-n">
          {c.open}
          {c.high > 0 && <span className="cell-hi">{Array.from({ length: c.high }, (_, i) => <i key={i} />)}</span>}
        </span>
        {c.projects > 0 ? <span className="cell-p" title={`${c.projects} project`}>{c.projects}</span> : <span className="cell-p none" />}
      </span>
      <span className="cell-t" aria-hidden="true">{c.title}</span>
    </Link>
  );
}
