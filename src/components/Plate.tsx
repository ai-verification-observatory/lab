import type { ReactNode } from 'react';
import { kb, blob, short } from '../lib/kb';

type Props = { type: string; path: string; updated?: string; repo?: string; commit?: string; area?: string; children: ReactNode };

/** The fixed plate every entity carries: its type, its fields, and the source file at the commit read. */
export default function Plate({ type, path, updated, repo = kb.source.repo, commit = kb.source.commit, area, children }: Props) {
  return (
    <aside className="plate" data-area={area}>
      <p className="type-tag">{area && <i className="dot" />}{type}</p>
      <dl>{children}</dl>
      <div className="plate-src">
        <a href={blob(repo, commit, path)} className="ext"><span className="mono">{path}</span></a>
        <span>at <span className="mono">{short(commit)}</span>{updated && <> · changed {updated}</>}</span>
      </div>
    </aside>
  );
}
