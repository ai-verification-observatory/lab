import { cx } from '../lib/cx';

// A project's or red-team target's status, in the words its source uses.
// Not yet running, or not stated, is drawn dashed: the absence is part of the record.
export default function Lifecycle({ value }: { value?: string | null }) {
  const quiet = !value || /^(scaffold|not started)$/i.test(value);
  return <span className={cx('badge', quiet && 'dashed')}>{value ?? 'not stated'}</span>;
}
