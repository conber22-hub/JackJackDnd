import test from 'node:test';
import assert from 'node:assert/strict';
import { journeySVG, JOURNEY_KINDS } from '../src/engine/journey-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('the turns of the Wanderer\'s road are painted', () => {
  assert.deepEqual(JOURNEY_KINDS, ['wake', 'lost', 'won', 'level']);
  for (const k of JOURNEY_KINDS){
    const s = journeySVG(k, { seed:4 });
    assert.match(s, /^<svg[^>]+viewBox="0 0 640 320"/); assert.match(s, /<\/svg>$/);
    assert.equal(s, journeySVG(k, { seed:4 }), 'the same picture every time');
  }
  assert.equal(journeySVG('nope'), '');
  assert.match(journeySVG('won'), /#1a1010/, 'a window in the castle gone dark');
});

test('a card keeps which turn of the road it was', () => {
  assert.deepEqual(artFields({ title:'x', journey:'wake' }), { journey:'wake' });
  assert.deepEqual(artFields({ journey:'level', seed:3 }), { journey:'level', seed:3 });
});
