import type { Metadata } from 'next';
import Link from 'next/link';
import './not-found.css';

export const metadata: Metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <div className="wrap nf">
      <div className="blank-cell" aria-hidden="true">?</div>
      <div>
        <h1>No page here.</h1>
        <p>This address names no note in the snapshot. Note files are never renamed once merged, so the link may point to a note that does not exist yet. <Link href="/">Back to the map</Link>, or press <kbd>/</kbd> to find a note.</p>
      </div>
    </div>
  );
}
