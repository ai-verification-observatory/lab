// One scale for priority everywhere: a square per level, filled from the left.
// `order` is the schema's priority list, highest first; the caller passes it so this renders in the browser too.
export default function Prio({ p, order }: { p: string; order: string[] }) {
  const filled = order.length - order.indexOf(p);
  return (
    <span className="prio" role="img" aria-label={`${p} priority`} title={`${p} priority`}>
      {order.map((_, i) => <i key={i} className={i < filled ? undefined : 'off'} />)}
    </span>
  );
}
