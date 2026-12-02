import Link from 'next/link';
import Icon from './Icon';
import { FindButton } from './Find';

type Crumb = { href: string; label: string };

/** The page's toolbar: the path to this page, its title once the large title has scrolled away, and on a phone the sidebar and search buttons. */
export default function Toolbar({ title, crumbs = [] }: { title: string; crumbs?: Crumb[] }) {
  return (
    <header className="toolbar">
      <div className="tb-inner">
        {/* A native popover toggle: the sidebar opens over the page on a phone, with or without JavaScript. */}
        <button className="tb-btn tb-menu" type="button" popoverTarget="sidebar" aria-label="Show views">
          <Icon name="sidebar" />
        </button>
        <nav className="tb-crumbs" aria-label="Breadcrumb">
          {crumbs.map((c) => (
            <Link key={c.href} href={c.href} className="tb-crumb">
              <Icon name="chevron-left" size={16} className="back" />
              {c.label}
              <Icon name="chevron-right" size={14} className="fwd" />
            </Link>
          ))}
          <span className="tb-title" aria-current="page">{title}</span>
        </nav>
        <span className="tb-space" />
        <FindButton />
      </div>
    </header>
  );
}
