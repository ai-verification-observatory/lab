import Link from 'next/link';
import Icon from './Icon';
import type { Cell } from '../lib/kb';
import { cx } from '../lib/cx';

/** One track as a chip: hue by area, fill by maturity, its open problems after the name, a folder when a project runs on it. */
export default function TrackChip({ c }: { c: Cell }) {
  return (
    <Link href={`/tracks/${c.slug}/`} className={cx('tchip', `m-${c.maturity}`, c.status !== 'open' && 'paused')} data-area={c.area} data-track={c.slug} aria-label={c.label} title={c.question}>
      <span className="tchip-t">{c.title}</span>
      <span className={cx('n', c.open === 0 && 'zero')} aria-hidden="true">{c.open}</span>
      {c.projects > 0 && <Icon name="projects" size={13} className="tchip-p" />}
      {c.status !== 'open' && <span className="tchip-s">{c.status}</span>}
    </Link>
  );
}
