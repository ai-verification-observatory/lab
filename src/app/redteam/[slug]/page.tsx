import type { Metadata } from 'next';
import Toolbar from '../../../components/Toolbar';
import Inspector from '../../../components/Inspector';
import Md from '../../../components/Md';
import Lifecycle from '../../../components/Lifecycle';
import { redteam, mdInline } from '../../../lib/kb';

type Params = { params: Promise<{ slug: string }> };
const target = (slug: string) => redteam.targets.find((t) => t.slug === slug)!;
export const dynamicParams = false;
export const generateStaticParams = () => redteam.targets.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = target((await params).slug);
  return { title: t.title, description: `Red-team target: ${t.title}` };
}

export default async function TargetPage({ params }: Params) {
  const t = target((await params).slug);
  const ctx = { repo: redteam.source.repo, commit: redteam.source.commit, path: t.path };
  return (
    <>
      <Toolbar title={t.title} crumbs={[{ href: '/redteam/', label: 'Red team' }]} />
      <div className="page">
        <div className="detail">
          <article className="article">
            <header className="head"><h1>{t.title}</h1></header>
            {t.sections.map((s, i) => <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={ctx} /></section>)}
          </article>
          <Inspector type="Target" icon="redteam" path={t.path} repo={redteam.source.repo} commit={redteam.source.commit}>
            <dt>Status</dt><dd><Lifecycle value={t.status} /></dd>
            {t.owner && <><dt>Owner</dt><dd className="prose-inline" dangerouslySetInnerHTML={{ __html: mdInline(t.owner, ctx) }} /></>}
            {t.source && <><dt>Source</dt><dd className="prose-inline" dangerouslySetInnerHTML={{ __html: mdInline(t.source, ctx) }} /></>}
          </Inspector>
        </div>
      </div>
    </>
  );
}
