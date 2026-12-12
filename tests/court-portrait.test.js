import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courtPortraitSVG, courtRecipe, courtBadgeSVG, courtFields, COURT_KINDS } from '../src/engine/court-portrait.js';
import { KINDS } from '../src/data/court.js';
import { newCourt } from '../src/engine/nemesis.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every kind of servant in the court has a face', () => {
  for (const k of Object.keys(KINDS)) assert.ok(COURT_KINDS.includes(k), k);
});
test('each servant paints a whole portrait, the same each time, with its rank on the frame', () => {
  for (const k of COURT_KINDS) for (const r of [1, 2, 3, 4]){
    const n = { k, r, n:'Vasili', e:'the Hound-Lord', s:'n1', sc:0, st:'' }, a = courtPortraitSVG(n, { w:200 });
    assert.match(a, /^<svg[\s\S]*<\/svg>$/); assert.equal(a, courtPortraitSVG(n, { w:200 })); assert.ok(!/NaN|undefined/.test(a));
    assert.match(a, /VASILI/);
    if (r < 4) assert.equal((a.match(/stroke="#c8a060" stroke-width="2"\/>/g) || []).length >= r, true);
    else assert.match(a, /stroke="#8a1020" stroke-width="7"/);
  }
});
test('a scar shows on the face; the returning are in mist; the fallen are struck through', () => {
  assert.equal(courtRecipe({ k:'spawn', sc:1 }).mark, 'scar');
  assert.equal(courtRecipe({ k:'spawn', sc:0 }).mark, 'none');
  assert.match(courtPortraitSVG({ k:'ghoul', r:1, st:'returning' }), /coming back/);
  assert.match(courtPortraitSVG({ k:'ghoul', r:1, st:'dead' }), /M60 80 L340 400/);
  assert.match(courtBadgeSVG({ k:'hag', r:2 }), /viewBox="90 92 220 220"/);
});
test('a real court: every member gets fields a card can carry and the Chronicle keeps', () => {
  let s = 1; const rng = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const c = newCourt(rng);
  assert.ok(c.members.length > 0);
  for (const m of c.members){
    const f = courtFields(m);
    assert.deepEqual(artFields({ nem:f }).nem, f);
    assert.match(courtPortraitSVG(f), new RegExp(m.name.toUpperCase()));
  }
  assert.deepEqual(artFields({ nem:{ k:'spawn', r:99, n:'x'.repeat(80), st:'boom' } }).nem, { k:'spawn', r:4, n:'', e:'', s:'', sc:0, st:'' });
});
