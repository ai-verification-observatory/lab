'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cx } from '../lib/cx';

const VIEWS = [
  ['/', 'Map'], ['/claims/', 'Claims'], ['/tracks/', 'Tracks'], ['/problems/', 'Problems'],
  ['/findings/', 'Findings'], ['/projects/', 'Projects'], ['/benchmarks/', 'Benchmarks'],
  ['/redteam/', 'Red team'], ['/sources/', 'Sources'],
];

/** The nine views. The layout persists across navigation, so the current view is read here, in the browser. */
export default function Nav() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const current = (href: string) => (href === '/' ? path === '/' : `${path}/`.startsWith(href));

  // On a phone the row scrolls: centre the current view, again whenever the row changes width
  // (the Find button appears after hydration, and phones rotate).
  useEffect(() => {
    const el = nav.current!;
    const centre = () => {
      const here = el.querySelector<HTMLElement>('[aria-current]');
      if (here) el.scrollLeft = here.offsetLeft - el.offsetLeft - (el.clientWidth - here.offsetWidth) / 2;
    };
    const watch = new ResizeObserver(centre);
    watch.observe(el);
    return () => watch.disconnect();
  }, [path]);

  return (
    <nav ref={nav} className={cx('nav', scrolled && 'scrolled')} aria-label="Views" onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)}>
      {VIEWS.map(([href, label]) => <Link key={href} href={href} aria-current={current(href) ? 'page' : undefined}>{label}</Link>)}
    </nav>
  );
}
