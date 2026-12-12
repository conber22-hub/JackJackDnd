import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEmblemSVG, EMBLEM_KEYS } from '../src/engine/check-emblem.js';
import { CHECKS } from '../src/engine/checks.js';
import { ABILITIES, SKILLS } from '../src/data/srd.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every ability and skill has its own picture', () => {
  for (const a of ABILITIES) assert.ok(EMBLEM_KEYS.includes(a), a);
  for (const s of Object.keys(SKILLS)) assert.ok(EMBLEM_KEYS.includes(s), s);
});
test('every check the DM can ask for paints an emblem: a seal for a save, a crest for a check', () => {
  for (const c of CHECKS){
    const a = checkEmblemSVG(c.id, { w:80 });
    assert.match(a, /^<svg[\s\S]*<\/svg>$/); assert.ok(!/NaN|undefined/.test(a), c.id);
    assert.match(a, c.kind === 'save' ? /<circle r="96"/ : /<path d="M0 -100 L84 -76/);
    assert.match(a, new RegExp(`>${c.ab.toUpperCase()}<`));
  }
});
test('success wears laurels, failure a crack; unknown ids still draw', () => {
  assert.match(checkEmblemSVG('save:Dex', { ok:true }), /#e0b840/);
  assert.match(checkEmblemSVG('save:Dex', { ok:false }), /M-30 -96 L-8 -40/);
  assert.ok(!/#e0b840|M-30 -96/.test(checkEmblemSVG('save:Dex')));
  assert.match(checkEmblemSVG('nonsense'), /<svg/);
});
test('the Chronicle keeps the roll asked for', () => {
  assert.deepEqual(artFields({ check:{ id:'skill:Stealth', ok:false } }), { check:{ id:'skill:Stealth', ok:false } });
  assert.deepEqual(artFields({ check:{ id:'save:Wis', ok:'x' } }), { check:{ id:'save:Wis', ok:null } });
});
