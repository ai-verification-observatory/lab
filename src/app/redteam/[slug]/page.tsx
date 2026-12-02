import type { Metadata } from 'next';
import Link from 'next/link';
import Plate from '../../../components/Plate';
import Md from '../../../components/Md';
import Lifecycle from '../../../components/Lifecycle';
import { redteam, mdInline } from '../../../lib/kb';
import './target.css';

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
    <div className="wrap p-target">
      <div className="detail">
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/redteam/">Red team</Link></nav>
          <h1>{t.title}</h1>
        </header>
        <div className="detail-main">
          {t.sections.map((s, i) => <section key={i}>{s.heading && <h2>{s.heading}</h2>}<Md text={s.md} ctx={ctx} /></section>)}
        </div>
        <Plate type="Target" path={t.path} repo={redteam.source.repo} commit={redteam.source.commit}>
          <dt>Status</dt><dd><Lifecycle value={t.status} /></dd>
          {t.owner && <><dt>Owner</dt><dd dangerouslySetInnerHTML={{ __html: mdInline(t.owner, ctx) }} /></>}
          {t.source && <><dt>Source</dt><dd className="src" dangerouslySetInnerHTML={{ __html: mdInline(t.source, ctx) }} /></>}
        </Plate>
      </div>
    </div>
  );
}
