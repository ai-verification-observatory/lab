import type { Metadata } from 'next';
import Link from 'next/link';
import Md from '../../components/Md';
import { sources, values, track, kbCtx, kbFile } from '../../lib/kb';
import './sources.css';

export const metadata: Metadata = {
  title: 'Sources',
  description: "Papers, posts and code the Observatory's research tracks rely on.",
};

export default function SourcesPage() {
  const kinds = values('sources', 'kind').filter((k) => sources.some((s) => s.kind === k));
  return (
    <div className="wrap p-sources">
      <header className="page-head">
        <h1>Sources</h1>
        <p className="lead">{sources.length} papers, posts and code bases the tracks rely on, with why each matters here.</p>
      </header>
      {kinds.map((k) => (
        <section key={k} className="kind">
          <h2 className="sec">{k}s <span className="n">{sources.filter((s) => s.kind === k).length}</span></h2>
          <ul>
            {sources.filter((s) => s.kind === k).map((s) => {
              const why = s.sections.find((x) => x.heading === 'Why it matters here');
              return (
                <li key={s.slug} id={s.slug}>
                  <div className="s-head">
                    {s.url === 'unpublished' ? <b>{s.title}</b> : <a href={s.url} className="ext"><b>{s.title}</b></a>}
                    {s.url === 'unpublished' && <span className="chip">unpublished</span>}
                  </div>
                  {why && <Md text={why.md} ctx={kbCtx(s.path)} className="why" />}
                  <p className="s-meta">
                    {s.tracks.map(track).map((t) => <Link key={t.slug} className="chip" href={`/tracks/${t.slug}/`} data-area={t.area}><i className="dot" />{t.title}</Link>)}
                    <a href={kbFile(s.path)} className="note mono">{s.path}</a>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
