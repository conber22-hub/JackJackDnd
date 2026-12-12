import { test } from 'node:test';
import assert from 'node:assert/strict';
import { folkRecipe, folkFaceSVG, folkBadgeSVG, FOLK_FACE_ROLES } from '../src/engine/folk-face.js';
import { FOLK_ROLES } from '../src/data/folk.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every role the valley uses has a face', () => {
  const roles = new Set(Object.values(FOLK_ROLES).flat());
  for (const r of roles) assert.ok(FOLK_FACE_ROLES.includes(r), r);
});
test('each of the folk paints a whole portrait, the same one every time', () => {
  for (const r of FOLK_FACE_ROLES){
    const f = { r, n:'Orvella Ashvarek', s:'p7' }, a = folkFaceSVG(f, { w:200 });
    assert.match(a, /^<svg[\s\S]*<\/svg>$/); assert.equal(a, folkFaceSVG(f, { w:200 }));
    assert.ok(!/NaN|undefined/.test(a), r);
    assert.match(a, r === 'dog' ? /ORVELLA ASHVAREK/ : /ORVELLA ASHVAREK/);
  }
});
test('different folk of one role look different; children are young; the watch is armed', () => {
  const looks = new Set(['a', 'b', 'c', 'd', 'e', 'f'].map(s => JSON.stringify(folkRecipe({ role:'farmer', id:s, name:s }))));
  assert.ok(looks.size >= 5);
  for (const s of 'abcdefgh'){ const c = folkRecipe({ role:'child', id:s }); assert.ok(!c.beard); assert.ok(c.head[1] < 62); }
  assert.equal(folkRecipe({ role:'watch', id:'x' }).prop, 'sword');
  assert.equal(folkRecipe({ role:'priest', id:'x' }).prop, 'symbol');
});
test('a badge is the face alone, cropped round', () => {
  const b = folkBadgeSVG({ r:'smith', n:'Tavrek', s:'q' });
  assert.match(b, /viewBox="90 92 220 220"/); assert.ok(!/TAVREK/.test(b));
  assert.match(folkBadgeSVG({ r:'dog', n:'Soot' }), /viewBox="80 100 240 240"/);
});
test('the Chronicle keeps who it was, and nothing else of them', () => {
  assert.deepEqual(artFields({ folk:{ r:'elder', n:'Velda', s:'f3', secret:'x' } }), { folk:{ r:'elder', n:'Velda', s:'f3' } });
  assert.equal(artFields({ folk:{ r:'<script>' } }), null);
});
