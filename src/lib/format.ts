// Numbers carry units. Three significant figures, thousands separated.
export type Metric = { value: number | null; unit: string; scope?: string | null; null_reason?: string | null; note?: string | null; n?: number | null; min?: number | null; max?: number | null };

const sig = (v: number) => {
  const a = Math.abs(v);
  if (a >= 1000) return Math.round(v).toLocaleString('en-GB');
  return Number(v.toPrecision(3)).toLocaleString('en-GB', { maximumSignificantDigits: 3 });
};
const bytes = (v: number) => {
  const units = ['B', 'kB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (Math.abs(v) >= 1000 && i < units.length - 1) { v /= 1000; i++; }
  return `${sig(v)} ${units[i]}`;
};

const UNITS: Record<string, (v: number) => string> = {
  ratio: (v) => `${sig(v)}×`,
  'gpu_s/request': (v) => `${sig(v)} GPU-s`,
  'gpu_s/token': (v) => `${sig(v)} GPU-s per token`,
  's/request': (v) => `${sig(v)} s`,
  'B/request': bytes,
  'USD/request': (v) => `USD ${sig(v)}`,
  'token/gpu_s': (v) => `${sig(v)} tokens per GPU-s`,
  'USD/gpu_hour': (v) => `USD ${sig(v)} per GPU-hour`,
};

export function value(m: Metric | undefined): string {
  if (!m || m.value === null) return '';
  const f = UNITS[m.unit];
  if (!f) throw new Error(`format: no rule for unit ${m.unit}`);
  return f(m.value);
}

export function range(m: Metric | undefined): string {
  if (!m || m.value === null || m.min == null || m.max == null || m.n == null) return '';
  const f = UNITS[m.unit]!;
  return `n = ${m.n}, ${f(m.min)} to ${f(m.max)}`;
}

export const reason = (m: Metric | undefined) => (m ? (m.note ?? m.null_reason?.replaceAll('_', ' ') ?? 'not stated') : 'not reported');

/** A Markdown table whose body is missing or holds only empty cells gets one dashed "none yet" row, not blank rules. */
export const emptyTables = (html: string) => html.replace(/<table>([\s\S]*?)<\/table>/g, (t, inner: string) => {
  const head = /<thead>[\s\S]*?<\/thead>/.exec(inner)?.[0];
  const body = /<tbody>([\s\S]*?)<\/tbody>/.exec(inner)?.[1] ?? '';
  if (!head || body.replace(/<[^>]+>/g, '').trim()) return t;
  return `<table>${head}<tbody><tr><td class="none-yet" colspan="${(head.match(/<th[\s>]/g) ?? []).length}">none yet</td></tr></tbody></table>`;
});
