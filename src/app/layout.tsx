import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/chivo-mono/400.css';
import '@fontsource/chivo-mono/500.css';
import '../styles/global.css';
import '../styles/components.css';
import Nav from '../components/Nav';
import Find from '../components/Find';
import { kb, bench, redteam, short, ORG_URL, findIndex } from '../lib/kb';

export const metadata: Metadata = {
  title: { default: 'Lab · AI Verification Observatory', template: '%s · Lab' },
  description: 'Where AI verification research stands, and what is still open. Claims, tracks, open problems, projects and findings from the AI Verification Observatory.',
  icons: { icon: { url: '/mark.svg', type: 'image/svg+xml' } },
};
export const viewport: Viewport = { themeColor: '#14171f' };

export default function RootLayout({ children }: { children: ReactNode }) {
  const kbTree = `${ORG_URL}/knowledge-base/tree/${kb.source.commit}`;
  return (
    <html lang="en-GB">
      <body>
        <a className="sr skip" href="#main">Skip to content</a>
        <header className="shell">
          <div className="wrap">
            <Link className="brand" href="/" aria-label="Lab, AI Verification Observatory, home">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <rect x="1" y="1" width="9" height="9" fill="currentColor" />
                <rect x="12" y="1" width="9" height="9" fill="currentColor" opacity="0.55" />
                <rect x="1" y="12" width="9" height="9" fill="currentColor" opacity="0.22" />
                <rect x="12.75" y="12.75" width="7.5" height="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.2 1.6" />
              </svg>
              <b>Lab</b>
              <span>AI Verification Observatory</span>
            </Link>
            <Nav />
            <Find index={findIndex()} />
            <a className="stamp" href={kbTree} title="The knowledge-base commit this build read">
              knowledge-base<br />{short(kb.source.commit)} · {kb.source.date}
            </a>
          </div>
        </header>

        <main id="main">{children}</main>

        <footer className="foot">
          <div className="wrap">
            <div className="src">
              <span>Rendered from</span>
              <a href={kbTree}>knowledge-base <span className="mono">{short(kb.source.commit)}</span></a>
              <a href={`${ORG_URL}/inference-proofs/tree/${bench.source.commit}`}>inference-proofs <span className="mono">{short(bench.source.commit)}</span></a>
              <a href={`${ORG_URL}/redteam-pouw/tree/${redteam.source.commit}`}>redteam-pouw <span className="mono">{short(redteam.source.commit)}</span></a>
            </div>
            <div>The lab adds no facts. Wrong data is fixed by a pull request to the repository that holds it. Code Apache-2.0, text CC BY 4.0.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
