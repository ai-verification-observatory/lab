import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import '../styles/global.css';
import '../styles/components.css';
import Nav from '../components/Nav';
import Find from '../components/Find';
import Icon from '../components/Icon';
import { kb, bench, redteam, short, ORG_URL, findIndex, counts, problems, tracksIn } from '../lib/kb';

export const metadata: Metadata = {
  title: { default: 'Lab · AI Verification Observatory', template: '%s · Lab' },
  description: 'Where AI verification research stands, and what is still open. Claims, tracks, open problems, projects and findings from the AI Verification Observatory.',
  icons: { icon: { url: '/mark.svg', type: 'image/svg+xml' } },
};
export const viewport: Viewport = { themeColor: '#f5f5f7' };

const groups = [
  {
    views: [
      { href: '/', label: 'Overview', icon: 'overview' as const },
      { href: '/claims/', label: 'Claims', icon: 'claims' as const, count: counts.claims },
      { href: '/tracks/', label: 'Tracks', icon: 'tracks' as const, count: counts.tracks },
      { href: '/problems/', label: 'Problems', icon: 'problems' as const, count: problems.length },
      { href: '/findings/', label: 'Findings', icon: 'findings' as const, count: counts.findings },
    ],
  },
  {
    label: 'Work',
    views: [
      { href: '/projects/', label: 'Projects', icon: 'projects' as const, count: counts.projects },
      { href: '/benchmarks/', label: 'Benchmarks', icon: 'benchmarks' as const },
      { href: '/redteam/', label: 'Red team', icon: 'redteam' as const, count: redteam.targets.length },
    ],
  },
  { label: 'Library', views: [{ href: '/sources/', label: 'Sources', icon: 'sources' as const, count: counts.sources }] },
];

function AppIcon() {
  return (
    <svg className="app-icon" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="app-icon-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a3e" /><stop offset="1" stopColor="#1d1d1f" /></linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="7.5" fill="url(#app-icon-g)" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="none" stroke="#fff" strokeOpacity=".1" />
      <rect x="6.25" y="6.25" width="8.5" height="8.5" rx="2" fill="#fff" />
      <rect x="17.25" y="6.25" width="8.5" height="8.5" rx="2" fill="#fff" fillOpacity=".6" />
      <rect x="6.25" y="17.25" width="8.5" height="8.5" rx="2" fill="#fff" fillOpacity=".28" />
      <rect x="17.9" y="17.9" width="7.2" height="7.2" rx="1.5" fill="none" stroke="#fff" strokeWidth="1.3" strokeDasharray="2.2 1.6" />
    </svg>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const kbTree = `${ORG_URL}/knowledge-base/tree/${kb.source.commit}`;
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="app">
          <aside id="sidebar" className="sidebar" popover="auto" aria-label="Lab">
            <Link className="side-brand" href="/" aria-label="Lab, AI Verification Observatory, overview">
              <AppIcon />
              <span><b>Lab</b><span>AI Verification Observatory</span></span>
            </Link>
            <Find index={findIndex()} />
            <Nav groups={groups} areas={kb.areas.map((a) => ({ id: a.id, label: a.label, count: tracksIn(a.id).length }))} />
            <div className="side-foot">
              <a href={kbTree} title="The knowledge-base commit this build read">
                <Icon name="commit" size={14} />
                <span>knowledge-base <span className="mono">{short(kb.source.commit)}</span></span>
              </a>
              <span>Committed {kb.source.date}</span>
            </div>
          </aside>

          <div className="main-col">
            <main id="main">{children}</main>
            <footer className="foot">
              <p className="src">
                <span>Rendered from</span>
                <a href={kbTree}>knowledge-base <span className="mono">{short(kb.source.commit)}</span></a>
                <a href={`${ORG_URL}/inference-proofs/tree/${bench.source.commit}`}>inference-proofs <span className="mono">{short(bench.source.commit)}</span></a>
                <a href={`${ORG_URL}/redteam-pouw/tree/${redteam.source.commit}`}>redteam-pouw <span className="mono">{short(redteam.source.commit)}</span></a>
              </p>
              <p>The lab adds no facts. Wrong data is fixed by a pull request to the repository that holds it. Code Apache-2.0, text CC BY 4.0.</p>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
