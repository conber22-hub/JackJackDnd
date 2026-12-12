import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shiftSVG, SHIFT_ART } from '../src/engine/shift-art.js';
import { artFields } from '../src/engine/card-art-fields.js';
import { THEMES } from '../src/data/themes.js';

test('every kind of shift is painted, in any floor\'s colours', () => {
  for (const k of SHIFT_ART) for (const t of Object.values(THEMES).slice(0, 4)){
    const s = shiftSVG({ k, c:[t.floor, t.wall, t.trim, t.mist] });
    assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s), k);
  }
  assert.match(shiftSVG({ k:'odd', c:['red'] }), /^<svg/);   // (an unknown row falls back to the halls rewiring, and bad colours to stone)
});
test('the shift card carries its kind and the floor\'s colours across the table', () => {
  assert.deepEqual(artFields({ shift:{ k:'swap', c:['#112233', 'x', '#445566'] } }).shift, { k:'swap', c:['#112233', '', '#445566'] });
  const src = readFileSync(new URL('../src/game/shift.js', import.meta.url), 'utf8');
  assert.match(src, /shift:\{ k:k0, c:\[th\.floor, th\.wall, th\.trim, th\.mist\] \}/);
  for (const k of ['rewire', 'swap', 'forget', 'scatter', 'stairs', 'nest', 'trap', 'doors']) assert.ok(SHIFT_ART.includes(k));
});
