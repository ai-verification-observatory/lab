import type { Metadata } from 'next';
import Link from 'next/link';
import Lifecycle from '../../components/Lifecycle';
import { projects, repos, track, findingsOf, short, mdInline, type Repo } from '../../lib/kb';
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
    <div className="wrap p-projects">
      <header className="page-head">
        <h1>Projects</h1>
        <p className="lead">Repositories in the organisation that run an experiment, each under one track. Status comes from the project note in the knowledge base; the latest progress comes from the repository&apos;s own README, at the commit read.</p>
      </header>

      <table className="grid-table">
        <colgroup><col /><col className="c-track" /><col className="c-st" /><col className="c-since" /><col className="c-who" /><col className="c-n" /></colgroup>
        <thead><tr><th>Project, and the first lines of its README status</th><th>Track</th><th>Status</th><th>Since</th><th>Maintainers</th><th className="num">Findings</th></tr></thead>
        <tbody>
          {projects.map((p) => {
            const t = track(p.track);
            const r = repoOf(p.repo);
            const src = r && <a className="from ext" href={`${r.url}/blob/${r.commit}/README.md`}><span className="mono">{r.name}/README.md</span> at <span className="mono">{short(r.commit)}</span></a>;
            return (
              <tr key={p.slug}>
                <td>
                  <Link href={`/projects/${p.slug}/`}><b>{p.title}</b></Link>
                  {r?.status
                    ? <span className="q"><span dangerouslySetInnerHTML={{ __html: mdInline(r.status.split(/\n\s*\n/)[0], readme(r)) }} /> {src}</span>
                    : <span className="absent">No status section read from {src ?? <span className="mono">{p.repo}</span>}.</span>}
                </td>
                <td><Link className="chip" href={`/tracks/${t.slug}/`} data-area={t.area}><i className="dot" />{t.title}</Link></td>
                <td><Lifecycle value={p.status} /></td>
                <td className="d">{p.started}</td>
                <td>{p.maintainers.map((m) => <a key={m} href={`https://github.com/${m}`} className="mono who">{m}</a>)}</td>
                <td className="num" data-l="findings">{findingsOf(t.slug).filter((f) => f.project === p.slug).length}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {unlisted.length > 0 && (
        <section className="unlisted">
          <h2 className="sec">Repositories with no project note <span className="n">{unlisted.length}</span></h2>
          <p className="hint">Public repositories of the organisation that no note in the knowledge base&apos;s <code>projects/</code> describes. Their findings cannot appear on the map until one does.</p>
          <table className="grid-table">
            <colgroup><col className="c-repo" /><col /></colgroup>
            <thead><tr><th>Repository</th><th>What it asks, from its README</th></tr></thead>
            <tbody>
              {unlisted.map((r) => (
                <tr key={r.name}>
                  <td><a href={r.url} className="ext"><b>{r.title ?? r.name}</b></a><span className="q mono">{r.name} at {short(r.commit)}</span></td>
                  <td className="ask">{r.question ?? r.description ?? <span className="absent">No question or description stated.</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
