'use client';
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { FindEntry } from '../lib/kb';

/** Up to 12 entries: title prefix, then a word start, then anywhere in the title, then the question. Empty lists tracks. */
function rank(index: FindEntry[], query: string) {
  const q = query.trim().toLowerCase();
  return index
    .map((e) => {
      if (!q) return { e, s: e.k === 'Track' ? 1 : 0 };
      const t = e.t.toLowerCase();
      return { e, s: t.startsWith(q) ? 4 : t.includes(` ${q}`) ? 3 : t.includes(q) ? 2 : e.q?.toLowerCase().includes(q) ? 1 : -1 };
    })
    .filter((x) => x.s >= 1)
    .sort((a, b) => b.s - a.s)
    .slice(0, 12)
    .map((x) => x.e);
}

const Lens = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** Quick find: `/` or Cmd-K opens it from anywhere. Without JavaScript the button stays hidden and the views remain. */
export default function Find({ index }: { index: FindEntry[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const hits = rank(index, query);
  const at = Math.min(active, Math.max(hits.length - 1, 0));

  const open = () => {
    setQuery('');
    setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    setReady(true);
    const onKey = (ev: KeyboardEvent) => {
      const typing = (ev.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]');
      if ((ev.key === '/' && !typing) || (ev.key?.toLowerCase() === 'k' && (ev.metaKey || ev.ctrlKey))) {
        ev.preventDefault();
        if (!dialog.current?.open) open();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Braces matter: scrollIntoView may return a promise, and an effect may only return a cleanup function.
  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: 'nearest' }); }, [at]);

  const onKeyDown = (ev: ReactKeyboardEvent) => {
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      ev.preventDefault();
      const n = Math.max(hits.length, 1);
      setActive((at + (ev.key === 'ArrowDown' ? 1 : n - 1)) % n);
    } else if (ev.key === 'Enter') {
      ev.preventDefault();
      if (hits[at]) {
        close();
        router.push(hits[at].u);
      }
    }
  };

  return (
    <>
      <button className="find-open" type="button" hidden={!ready} aria-haspopup="dialog" onClick={open}>
        <Lens size={14} />
        Find <kbd>/</kbd>
      </button>
      {ready && createPortal(
        <dialog ref={dialog} className="find" aria-label="Find a note" onClick={(ev) => ev.target === ev.currentTarget && close()}>
          <form method="dialog" className="find-box">
            <Lens size={16} />
            <input
              ref={input}
              type="search"
              placeholder="Find a track, problem, claim, project or source"
              aria-label="Search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(ev) => { setQuery(ev.target.value); setActive(0); }}
              onKeyDown={onKeyDown}
              aria-activedescendant={hits.length ? `find-${at}` : ''}
            />
            <kbd>esc</kbd>
          </form>
          <ul className="find-list" role="listbox" ref={list}>
            {hits.map((e, i) => (
              <li key={e.u} role="option" aria-selected={i === at} id={`find-${i}`}>
                <Link href={e.u} data-area={e.a} onClick={close}>
                  <span className="find-k">{e.a && <i className="dot" />}{e.k}</span>
                  <span className="find-t">{e.t}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="find-none" hidden={hits.length > 0}>Nothing in the knowledge base matches. Try a shorter word.</p>
        </dialog>,
        document.body,
      )}
    </>
  );
}
