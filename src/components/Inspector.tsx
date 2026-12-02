import type { ReactNode } from 'react';
import Icon, { type IconName } from './Icon';
import CopyCite from './CopyCite';
import { kb, blob, short } from '../lib/kb';

type Props = {
  type: string; icon: IconName; path: string; updated?: string;
  repo?: string; commit?: string; area?: string; children: ReactNode;
};

/** The inspector every note carries: its type, its fields, and the source file at the commit read. */
export default function Inspector({ type, icon, path, updated, repo = kb.source.repo, commit = kb.source.commit, area, children }: Props) {
  return (
    <aside className="inspector sheet" data-area={area} aria-label={`${type} details`}>
      <h2 className="insp-h">{area ? <span className="dot" aria-hidden="true" /> : <Icon name={icon} size={16} />}{type}</h2>
      <dl>{children}</dl>
      <div className="insp-src">
        <a href={blob(repo, commit, path)} className="file"><Icon name="file" size={14} /><span className="mono">{path}</span></a>
        <span>at <span className="mono">{short(commit)}</span>{updated && <>, changed {updated}</>}</span>
        <CopyCite url={blob(repo, commit, path)} />
      </div>
    </aside>
  );
}
