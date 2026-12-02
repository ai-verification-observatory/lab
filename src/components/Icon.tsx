import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

// One drawn icon set, on a 20-unit grid with a 1.5 stroke, round caps and joins.
const PATHS = {
  overview: <><rect x="3" y="3" width="6" height="6" rx="1.6" /><rect x="11" y="3" width="6" height="6" rx="1.6" /><rect x="3" y="11" width="6" height="6" rx="1.6" /><rect x="11" y="11" width="6" height="6" rx="1.6" /></>,
  claims: <><path d="M6 2.75h5.25L15 6.5v9.25a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5V4.25A1.5 1.5 0 0 1 6 2.75Z" /><path d="M11 2.75V6.5h4" /><path d="m7.4 11.6 1.75 1.75 3.45-3.6" /></>,
  tracks: <><path d="M8 5.25h8.25M8 10h8.25M8 14.75h8.25" /><rect x="3.25" y="4" width="2.5" height="2.5" rx=".75" /><rect x="3.25" y="8.75" width="2.5" height="2.5" rx=".75" /><rect x="3.25" y="13.5" width="2.5" height="2.5" rx=".75" /></>,
  problems: <><circle cx="10" cy="10" r="7.25" /><path d="M7.85 7.9a2.2 2.2 0 0 1 4.3.55c0 1.5-2.15 1.85-2.15 3.2" /><path d="M10 14.35v.05" strokeWidth="2" /></>,
  findings: <><path d="M7.5 14.5h5M8 17h4" /><path d="M10 2.75a5 5 0 0 0-2.9 9.08c.58.42.9.95.9 1.67h4c0-.72.32-1.25.9-1.67A5 5 0 0 0 10 2.75Z" /></>,
  projects: <path d="M2.75 6a1.5 1.5 0 0 1 1.5-1.5h3.3a1 1 0 0 1 .74.33l1.21 1.42h6.25a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5Z" />,
  benchmarks: <><rect x="3" y="10.5" width="3" height="6" rx="1" /><rect x="8.5" y="6.5" width="3" height="10" rx="1" /><rect x="14" y="3" width="3" height="13.5" rx="1" /></>,
  redteam: <><path d="M10 2.75 4.25 5v4.6c0 3.5 2.45 6.25 5.75 7.65 3.3-1.4 5.75-4.15 5.75-7.65V5Z" /><path d="M10 6.5v4.25M10 13.4v.05" /></>,
  sources: <><path d="M3 4.9c2.3-.8 4.75-.5 7 1 2.25-1.5 4.7-1.8 7-1v10.6c-2.3-.8-4.75-.5-7 1-2.25-1.5-4.7-1.8-7-1Z" /><path d="M10 5.9v10.6" /></>,
  search: <><circle cx="8.75" cy="8.75" r="5.25" /><path d="m12.6 12.6 4.15 4.15" /></>,
  sidebar: <><rect x="2.75" y="3.75" width="14.5" height="12.5" rx="2.5" /><path d="M7.75 3.75v12.5" /></>,
  'chevron-right': <path d="m8 4.75 5.25 5.25L8 15.25" />,
  'chevron-left': <path d="M12 4.75 6.75 10 12 15.25" />,
  'chevron-down': <path d="M4.75 7.75 10 13l5.25-5.25" />,
  'chevron-up': <path d="M4.75 12.25 10 7l5.25 5.25" />,
  'up-down': <path d="m6.75 7.5 3.25-3.25 3.25 3.25M6.75 12.5 10 15.75l3.25-3.25" />,
  file: <><path d="M6 2.75h5.25L15 6.5v9.25a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5V4.25A1.5 1.5 0 0 1 6 2.75Z" /><path d="M11 2.75V6.5h4" /></>,
  commit: <><circle cx="10" cy="10" r="3" /><path d="M2.75 10H7m6 0h4.25" /></>,
  held: <><circle cx="10" cy="10" r="7.25" /><path d="m6.9 10.2 2.2 2.2 4.1-4.4" /></>,
  broke: <><circle cx="10" cy="10" r="7.25" /><path d="m7.6 7.6 4.8 4.8m0-4.8-4.8 4.8" /></>,
  copy: <><rect x="7.25" y="7.25" width="9.5" height="9.5" rx="2" /><path d="M12.75 7.25v-2a2 2 0 0 0-2-2h-5.5a2 2 0 0 0-2 2v5.5a2 2 0 0 0 2 2h2" /></>,
  close: <path d="m5.5 5.5 9 9m0-9-9 9" />,
  info: <><circle cx="10" cy="10" r="7.25" /><path d="M10 9.25v4.5M10 6.5v.05" /></>,
  gap: <><rect x="3.25" y="3.25" width="13.5" height="13.5" rx="3" strokeDasharray="2.6 2.2" /><path d="M8.6 8.4a1.5 1.5 0 0 1 2.9.4c0 1-1.5 1.25-1.5 2.15M10 13.2v.05" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={cx('icon', className)}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
