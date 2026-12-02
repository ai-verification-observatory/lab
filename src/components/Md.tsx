import { md, type MdContext } from '../lib/kb';
import { cx } from '../lib/cx';

export default function Md({ text, ctx, className }: { text: string; ctx: MdContext; className?: string }) {
  return <div className={cx('prose', className)} dangerouslySetInnerHTML={{ __html: md(text, ctx) }} />;
}
