// Priority as Reminders marks it: one ! per level, highest first.
// `order` is the schema's priority list, highest first; the caller passes it so this renders in the browser too.
export default function Prio({ p, order }: { p: string; order: string[] }) {
  const marks = order.length - order.indexOf(p);
  return <span className={`prio p-${p}`} role="img" aria-label={`${p} priority`} title={`${p} priority`}>{'!'.repeat(marks)}</span>;
}
