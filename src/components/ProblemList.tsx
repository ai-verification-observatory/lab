import Link from 'next/link';
import Prio from './Prio';
import { type Problem, track, values } from '../lib/kb';

export default function ProblemList({ list, showTrack = false }: { list: Problem[]; showTrack?: boolean }) {
  const order = values('problems', 'priority');
  return (
    <ul className="plist">
      {list.map((p) => {
        const t = track(p.track);
        return (
          <li key={p.slug} data-area={t.area}>
            <Prio p={p.priority} order={order} />
            <div>
              <Link href={`/problems/${p.slug}/`}><b>{p.title}</b></Link>
              <p>{p.question}</p>
            </div>
            <span className="plist-m">{showTrack && <><i className="dot" />{t.title} · </>}{p.kind}{p.status !== 'open' && <> · <b>{p.status}</b></>}</span>
          </li>
        );
      })}
    </ul>
  );
}
