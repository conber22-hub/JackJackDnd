import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { alarmSVG } from '../src/engine/alarm-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('the raised garrison is painted for any count, and clamps the silly ones', () => {
  for (const g of [0, 1, 2, 4, 9]) for (const w of [0, 2]) for (const r of [0, 1, 3]){
    const s = alarmSVG({ g, w, r, c:['#112233', 'bad'] }); assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s));
  }
  assert.equal((alarmSVG({ g:9 }).match(/#ffb040/g) || []).length, 4);   // (four doors, four torches at most)
});
test('the alarm card, the trouble card and the Chorus card carry their pictures', () => {
  assert.deepEqual(artFields({ alarm:{ g:2, w:-1, r:'x', c:['#000000', 'red'] } }).alarm, { g:2, w:0, r:0, c:['#000000', ''] });
  const src = p => readFileSync(new URL(`../src/game/${p}`, import.meta.url), 'utf8');
  assert.match(src('garrison.js'), /alarm:\{ g:coming\.length/);
  assert.match(src('trade.js'), /folk:\{ r:asker\.role/);
  assert.match(src('rot.js'), /seep:\{ k:'seeded', s:seepSeed\(t\.id\) \}/);
});
