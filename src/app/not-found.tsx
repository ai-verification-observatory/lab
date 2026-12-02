import type { Metadata } from 'next';
import Link from 'next/link';
import Toolbar from '../components/Toolbar';
import Icon from '../components/Icon';

export const metadata: Metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <>
      <Toolbar title="Not found" />
      <div className="page">
        <div className="sheet empty-state nf">
          <Icon name="gap" size={48} />
          <h1>No page here</h1>
          <p>This address names no note in the snapshot. Note files are never renamed once merged, so the link may point to a note that does not exist yet.</p>
          <p>Press <kbd>⌘K</kbd> or <kbd>/</kbd> to find a note.</p>
          <Link href="/" className="btn primary">Back to the overview</Link>
        </div>
      </div>
    </>
  );
}
