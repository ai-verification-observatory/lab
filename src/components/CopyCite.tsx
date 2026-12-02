'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

/** Copies the permalink of a note's source file at the commit read, so a reader can cite exactly what the page shows. Hidden without JavaScript. */
export default function CopyCite({ url }: { url: string }) {
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button type="button" className="linkish copy" hidden={!ready} onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {})}>
      <Icon name={copied ? 'held' : 'copy'} size={14} />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy permalink'}</span>
    </button>
  );
}
