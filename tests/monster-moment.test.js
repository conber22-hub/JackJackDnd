import test from 'node:test';
import assert from 'node:assert/strict';
import { creatureMomentSVG, MONSTER_MOMENTS, plateFor } from '../src/engine/monster-moment.js';
import { creatureSVG } from '../src/engine/creature-art.js';
import { BEST } from '../src/data/bestiary.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('a creature\'s great moments are laid over its plate', () => {
  assert.deepEqual(MONSTER_MOMENTS, ['legend', 'resist', 'lair', 'bloodied', 'special']);
  const b = plateFor(BEST[Object.keys(BEST)[0]]), plain = creatureSVG(b);
  for (const k of MONSTER_MOMENTS){
    const s = creatureMomentSVG(b, k);
    assert.ok(s.startsWith(plain.slice(0, plain.lastIndexOf('</svg>'))), `${k}: over the plate`);
    assert.match(s, /<g class="moment">[\s\S]+<\/g><\/svg>$/);
    assert.equal(s, creatureMomentSVG(b, k), 'the same each time');
  }
  assert.equal(creatureMomentSVG(b, 'nope'), plain);
});

test('a plate carries no numbers, and a token with no bestiary entry still gets one', () => {
  const b = BEST[Object.keys(BEST)[0]], p = plateFor(b);
  assert.deepEqual(Object.keys(p).sort(), ['color', 'eye', 'fam', 'id', 'name', 'shape', 'size']);
  assert.deepEqual(plateFor(null, { bid:'x', name:'Odd thing', color:'#123456' }), { id:'x', name:'Odd thing', color:'#123456' });
  assert.equal(plateFor(null, null), null);
});

test('a card keeps which moment it was', () => {
  assert.deepEqual(artFields({ creature:{ id:'a', name:'A' }, cm:'legend' }), { creature:{ id:'a', name:'A' }, cm:'legend' });
});
