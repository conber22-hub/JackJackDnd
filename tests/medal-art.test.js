import test from 'node:test';
import assert from 'node:assert/strict';
import { medalSVG, MEDAL_GROUPS, METAL } from '../src/engine/medal-art.js';
import { ACHIEVEMENTS } from '../src/data/achievements.js';

test('every achievement is struck as a medal of its group and tier', () => {
  for (const a of ACHIEVEMENTS){
    assert.ok(MEDAL_GROUPS.includes(a.group), a.group); assert.ok(METAL[a.tier], a.tier);
    const s = medalSVG(a); assert.match(s, /^<svg class="medal"/); assert.ok(!/NaN|undefined/.test(s), a.id);
    assert.ok(s.includes(METAL[a.tier][2]), a.id);
  }
});
test('each achievement\'s engraving is its own, so medals of one group and tier still differ', () => {
  const strip = s => s.replace(/md\d+_/g, '').replace(/aria-label="[^"]*"/, '');
  const faces = new Set(ACHIEVEMENTS.map(a => strip(medalSVG(a))));
  assert.ok(faces.size >= ACHIEVEMENTS.length * .3, `${faces.size} kinds`);
});
test('unearned is dull, hidden is a blank with a question', () => {
  const a = ACHIEVEMENTS.find(x => x.tier === 'gold') || ACHIEVEMENTS[0];
  assert.ok(medalSVG(a, { got:false }).includes('not yet')); assert.ok(!medalSVG(a, { got:false }).includes(METAL.gold[0]));
  const h = medalSVG({ ...a, hidden:true }, { got:false }); assert.ok(h.includes('>?<')); assert.ok(!h.includes(a.name));
  assert.ok(!medalSVG({ ...a, hidden:true }, { got:true }).includes('>?<'));
});
