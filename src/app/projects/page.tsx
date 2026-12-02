import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../../components/Toolbar';
import TrackChip from '../../components/TrackChip';
import Lifecycle from '../../components/Lifecycle';
import { projects, repos, track, findingsOf, short, mdInline, cellOf, type Repo } from '../../lib/kb';
import './projects.css';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Repositories and experiments of the AI Verification Observatory, with their status.',
};

const repoOf = (url: string) => repos.find((r) => r.url === url.replace(/\/$/, ''));
const readme = (r: Repo) => ({ repo: `ai-verification-observatory/${r.name}`, commit: r.commit, path: 'README.md' });

export default function ProjectsPage() {
  const covered = new Set(projects.map((p) => repoOf(p.repo)?.name).filter(Boolean));
  const unlisted = repos.filter((r) => !covered.has(r.name));

  return (
    <>
      <Toolbar title="Projects" />
      <div className="page p-projects">
        <header className="head">
          <h1>Projects</h1>
          <p className="lead">Repositories in the organisation that run an experiment, each under one track. Status comes from the project note in the knowledge base; the latest progress comes from the repository&apos;s own README, at the commit read.</p>
        </header>

        <section className="group" aria-label="Projects">
          <div className="sheet">
            <table className="table stack">
              <colgroup><col /><col className="c-track" /><col className="c-st" /><col className="c-since" /><col className="c-who" /><col className="c-n" /></colgroup>
              <thead><tr><th>Project</th><th>Track</th><th>Status</th><th>Since</th><th>Maintainers</th><th className="num">Findings</th></tr></thead>
              <tbody>
                {projects.map((p) => {
                  const t = track(p.track);
                  const r = repoOf(p.repo);
                  const from = r && <a className="from link ext" href={`${r.url}/blob/${r.commit}/README.md`}><span className="mono">{r.name}/README.md</span> at <span className="mono">{short(r.commit)}</span></a>;
                  return (
                    <tr key={p.slug}>
                      <td>
                        <Link href={`/projects/${p.slug}/`} className="t">{p.title}</Link>
                        {r?.status
                          ? <span className="sub prose-inline"><span dangerouslySetInnerHTML={{ __html: mdInline(r.status.split(/\n\s*\n/)[0], readme(r)) }} /> {from}</span>
                          : <span className="sub">No Status section read from {from ?? <span className="mono">{p.repo}</span>}.</span>}
                      </td>
                      <td><TrackChip c={cellOf(t)} /></td>
                      <td><Lifecycle value={p.status} /></td>
                      <td className="meta" data-l="since ">{p.started}</td>
                      <td>{p.maintainers.map((m) => <a key={m} href={`https://github.com/${m}`} className="chip mono">{m}</a>)}</td>
                      <td className="num" data-l="findings ">{findingsOf(t.slug).filter((f) => f.project === p.slug).length}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {unlisted.length > 0 && (
          <section className="group" aria-labelledby="unlisted-h">
            <div className="group-h">
              <h2 id="unlisted-h">Repositories with no project note <span className="n">{unlisted.length}</span></h2>
              <p>Public repositories of the organisation that no note in the knowledge base&apos;s <code>projects/</code> describes. Their findings cannot appear on the map until one does.</p>
            </div>
            <div className="sheet">
              <table className="table stack">
                <colgroup><col className="c-repo" /><col /></colgroup>
                <thead><tr><th>Repository</th><th>What it asks, from its README</th></tr></thead>
                <tbody>
                  {unlisted.map((r) => (
                    <tr key={r.name}>
                      <td><a href={r.url} className="t ext">{r.title ?? r.name}</a><span className="sub mono">{r.name} at {short(r.commit)}</span></td>
                      <td className="ask">{r.question ?? r.description ?? <span className="nil">No question or description stated.</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
