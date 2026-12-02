'use client';
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon, { type IconName } from './Icon';
import type { FindEntry } from '../lib/kb';

const KIND_ICON: Record<string, IconName> = {
  Track: 'tracks', Claim: 'claims', Problem: 'problems', Project: 'projects', Finding: 'findings', Source: 'sources',
};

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

/** Open quick find from anywhere else on the page, such as the toolbar's search button on a phone. */
export const FIND_EVENT = 'lab:find';

/** Quick find, Spotlight-style: `/` or Cmd-K opens it from anywhere. Without JavaScript the field stays hidden and the views remain. */
export default function Find({ index }: { index: FindEntry[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [ready, setReady] = useState(false);
  const [mac, setMac] = useState(true);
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
    setMac(/Mac|iPhone|iPad/.test(navigator.userAgent));
    const onKey = (ev: KeyboardEvent) => {
      const typing = (ev.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]');
      if ((ev.key === '/' && !typing) || (ev.key?.toLowerCase() === 'k' && (ev.metaKey || ev.ctrlKey))) {
        ev.preventDefault();
        if (!dialog.current?.open) open();
      }
    };
    const onAsk = () => { if (!dialog.current?.open) open(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener(FIND_EVENT, onAsk);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener(FIND_EVENT, onAsk); };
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
      <button className="search-field" type="button" hidden={!ready} aria-haspopup="dialog" onClick={open}>
        <Icon name="search" size={15} />
        <span>Search</span>
        <kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
      {ready && createPortal(
        <dialog ref={dialog} className="find" aria-label="Find a note" onClick={(ev) => ev.target === ev.currentTarget && close()}>
          <form method="dialog" className="find-box">
            <Icon name="search" size={22} />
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
          <p className="find-head" hidden={hits.length === 0}>{query.trim() ? 'Top hits' : 'Tracks'}</p>
          <ul className="find-list" role="listbox" ref={list} aria-label="Results">
            {hits.map((e, i) => (
              <li key={e.u} role="option" aria-selected={i === at} id={`find-${i}`} onPointerMove={() => i !== at && setActive(i)}>
                <Link href={e.u} data-area={e.a} onClick={close}>
                  <span className="find-i"><Icon name={KIND_ICON[e.k] ?? 'file'} size={16} /></span>
                  <span className="find-t">{e.t}{e.q && <span className="find-q">{e.q}</span>}</span>
                  <span className="find-k">{e.k}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="find-none" hidden={hits.length > 0}>
            <p>Nothing in the knowledge base matches. Try a shorter word.</p>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}

/** The toolbar's search button, for screens where the sidebar's field is tucked away. */
export function FindButton() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <button className="tb-btn tb-find" type="button" hidden={!ready} aria-label="Find a note" onClick={() => document.dispatchEvent(new Event(FIND_EVENT))}>
      <Icon name="search" />
    </button>
  );
}
