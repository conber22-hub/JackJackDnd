import test from 'node:test';
import assert from 'node:assert/strict';
import { sigilSVG, sigilColour, SCHOOL_COL, TYPE_COL } from '../src/engine/spell-sigil.js';
import { SRD_SPELLS } from '../src/data/srd-spells.js';
import { lookUp } from '../src/game/library.js';

test('every SRD spell has a sigil, coloured by what it does or its school', () => {
  for (const s of SRD_SPELLS){ const g = sigilSVG({ n:s.n, s:s.school, ty:s.ty, l:s.l, k:s.k });
    assert.match(g, /^<svg class="sigil"/); assert.ok(!/NaN|undefined/.test(g), s.n); assert.ok(g.includes(sigilColour({ s:s.school, ty:s.ty, k:s.k })), s.n); }
  assert.equal(sigilColour({ s:'Evocation', ty:'cold' }), TYPE_COL.cold);
  assert.equal(sigilColour({ s:'Necromancy' }), SCHOOL_COL.necromancy);
  assert.equal(sigilColour({ k:'heal', s:'Abjuration' }), TYPE_COL.healing);
});
test('a point for each level, a dashed ring for a cantrip, and the same sigil on every screen', () => {
  const pts = l => (sigilSVG({ n:'x', s:'Evocation', l }).match(/r="3.5"/g) || []).length;
  assert.equal(pts(0), 0); assert.ok(sigilSVG({ n:'x', s:'Evocation', l:0 }).includes('stroke-dasharray'));
  for (let l = 1; l <= 9; l++) assert.equal(pts(l), l + 2);
  assert.equal(sigilSVG({ n:'Fireball', s:'Evocation', ty:'fire', l:3 }), sigilSVG({ n:'Fireball', s:'Evocation', ty:'fire', l:3 }));
  assert.notEqual(sigilSVG({ n:'Fireball', s:'Evocation', l:3 }), sigilSVG({ n:'Lightning Bolt', s:'Evocation', l:3 }));
});
test('Look it up carries a spell\'s sigil fields', () => {
  const hit = lookUp('fireball').find(x => x.kind === 'Spell' && x.n === 'Fireball');
  assert.equal(hit.spell.s, 'Evocation'); assert.equal(hit.spell.l, 3);
  assert.ok(lookUp('bag of holding').find(x => x.kind === 'Magic item').item);
});
