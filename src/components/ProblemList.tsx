import Link from 'next/link';
import Prio from './Prio';
import { type Problem, track, values } from '../lib/kb';

/** Problems as rows in a sheet: priority, title and question, then where they sit. */
export default function ProblemList({ list, showTrack = false }: { list: Problem[]; showTrack?: boolean }) {
  const order = values('problems', 'priority');
  return (
    <ul className="rows plist sheet">
      {list.map((p) => {
        const t = track(p.track);
        return (
          <li key={p.slug} data-area={t.area}>
            <Prio p={p.priority} order={order} />
            <div className="plist-b">
              <Link href={`/problems/${p.slug}/`} className="t">{p.title}</Link>
              <p className="sub">{p.question}</p>
              <p className="plist-m">
                {showTrack && <Link href={`/tracks/${t.slug}/`} className="chip"><span className="dot" aria-hidden="true" />{t.title}</Link>}
                <span className="badge quiet">{p.kind}</span>
                {p.status !== 'open' && <span className="badge">{p.status}</span>}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
