import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../components/Toolbar';
import Md from '../../components/Md';
import { sources, values, track, kbCtx, kbFile } from '../../lib/kb';
import './sources.css';

export const metadata: Metadata = {
  title: 'Sources',
  description: "Papers, posts and code the Observatory's research tracks rely on.",
};

// Group headings: the schema's kind, in the plural a reader expects.
const plural = (k: string) => (k === 'code' ? 'Code' : `${k[0].toUpperCase()}${k.slice(1)}s`);

export default function SourcesPage() {
  const kinds = values('sources', 'kind').filter((k) => sources.some((s) => s.kind === k));
  return (
    <>
      <Toolbar title="Sources" />
      <div className="page p-sources">
        <header className="head">
          <h1>Sources</h1>
          <p className="lead">{sources.length} papers, posts and code bases the tracks rely on, with why each matters here.</p>
        </header>
        {kinds.map((k) => {
          const list = sources.filter((s) => s.kind === k);
          return (
            <section key={k} className="group" aria-labelledby={`k-${k}`}>
              <div className="group-h"><h2 id={`k-${k}`}>{plural(k)} <span className="n">{list.length}</span></h2></div>
              <ul className="rows sheet">
                {list.map((s) => {
                  const why = s.sections.find((x) => x.heading === 'Why it matters here');
                  return (
                    <li key={s.slug} id={s.slug} className="src">
                      <div className="src-h">
                        {s.url === 'unpublished' ? <span className="t">{s.title}</span> : <a href={s.url} className="t ext">{s.title}</a>}
                        {s.url === 'unpublished' && <span className="badge dashed">unpublished</span>}
                      </div>
                      {why && <Md text={why.md} ctx={kbCtx(s.path)} className="why" />}
                      <div className="src-m">
                        {s.tracks.map(track).map((t) => <Link key={t.slug} className="chip" href={`/tracks/${t.slug}/`} data-area={t.area}><span className="dot" aria-hidden="true" />{t.title}</Link>)}
                        <a href={kbFile(s.path)} className="note mono">{s.path}</a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
