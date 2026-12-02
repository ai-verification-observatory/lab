// node --test src/lib/format.test.mjs (run through the TypeScript-stripping loader in Node 24)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { value, range, reason, emptyTables } from './format.ts';

test('formats board units with three significant figures', () => {
  assert.equal(value({ value: 1316.98, unit: 'ratio' }), '1,317×');
  assert.equal(value({ value: 18775626.7, unit: 'B/request' }), '18.8 MB');
  assert.equal(value({ value: 3908618263.5, unit: 'B/request' }), '3.91 GB');
  assert.equal(value({ value: 0.000284824, unit: 'USD/request' }), 'USD 0.000285');
  assert.equal(value({ value: 17.8263, unit: 's/request' }), '17.8 s');
  assert.equal(value({ value: null, unit: 'ratio' }), '');
});
test('ranges carry n and both ends', () => {
  assert.equal(range({ value: 17.8, unit: 's/request', n: 3, min: 17.66, max: 18.07 }), 'n = 3, 17.7 s to 18.1 s');
});
test('null values explain themselves', () => {
  assert.equal(reason({ value: null, unit: 'ratio', null_reason: 'not_applicable' }), 'not applicable');
  assert.equal(reason({ value: null, unit: 'ratio', null_reason: 'not_applicable', note: 'no steady state' }), 'no steady state');
});
test('unknown units fail loudly', () => {
  assert.throws(() => value({ value: 1, unit: 'furlongs' }), /no rule for unit furlongs/);
});
test('tables with no filled row say so', () => {
  const head = '<thead>\n<tr>\n<th>Attack</th>\n<th align="left">Cost</th>\n</tr>\n</thead>';
  const none = `<table>${head}<tbody><tr><td class="none-yet" colspan="2">none yet</td></tr></tbody></table>`;
  assert.equal(emptyTables(`<table>\n${head}\n</table>`), none);
  assert.equal(emptyTables(`<table>\n${head}\n<tbody><tr>\n<td></td>\n<td></td>\n</tr>\n</tbody></table>`), none);
  const full = `<table>${head}<tbody><tr><td>replay</td><td>low</td></tr></tbody></table>`;
  assert.equal(emptyTables(full), full);
});
