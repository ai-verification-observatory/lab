'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon, { type IconName } from './Icon';

type View = { href: string; label: string; icon: IconName; count?: number };
type Props = {
  groups: { label?: string; views: View[] }[];
  areas: { id: string; label: string; count: number }[];
};

/** The sidebar's source list. The layout persists across navigation, so the current view is read here, in the browser. */
export default function Nav({ groups, areas }: Props) {
  const path = usePathname();
  const current = (href: string) => (href === '/' ? path === '/' : `${path}/`.startsWith(href));

  // On a phone the sidebar is a popover over the page: close it once the reader has gone somewhere.
  useEffect(() => {
    const side = document.getElementById('sidebar');
    if (side?.matches(':popover-open')) side.hidePopover();
  }, [path]);

  return (
    <>
      {groups.map((g, i) => (
        <nav key={i} className="side-group" aria-label={g.label ?? 'Views'}>
          {g.label && <h2>{g.label}</h2>}
          {g.views.map((v) => (
            <Link key={v.href} href={v.href} className="side-link" aria-current={current(v.href) ? 'page' : undefined}>
              <Icon name={v.icon} />
              <span>{v.label}</span>
              {v.count !== undefined && <span className="count">{v.count}</span>}
            </Link>
          ))}
        </nav>
      ))}
      <nav className="side-group" aria-label="Areas">
        <h2>Areas</h2>
        {areas.map((a) => (
          <Link key={a.id} href={`/tracks/#${a.id}`} className="side-link" data-area={a.id}>
            <span className="dot" aria-hidden="true" />
            <span>{a.label}</span>
            <span className="count">{a.count}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
