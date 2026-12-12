import test from 'node:test';
import assert from 'node:assert/strict';
import { objectActSVG, OBJECT_ACTS, MATS } from '../src/engine/object-art.js';
import { OBJECTS } from '../src/data/objects.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every act on a thing is painted, for every material, worked or not', () => {
  assert.deepEqual(OBJECT_ACTS, ['lid', 'pick', 'force', 'push', 'topple', 'smash', 'swing']);
  for (const a of OBJECT_ACTS) for (const m of Object.keys(MATS)) for (const ok of [true, false]){
    const s = objectActSVG({ a, m, ok });
    assert.match(s, /^<svg[^>]+viewBox="0 0 640 260"/, `${a} ${m} ${ok}`); assert.match(s, /<\/svg>$/);
  }
  assert.notEqual(objectActSVG({ a:'pick', ok:true }), objectActSVG({ a:'pick', ok:false }));
  assert.notEqual(objectActSVG({ a:'smash', ok:false, hit:true }), objectActSVG({ a:'smash', ok:false, hit:false }), 'cracked, or glancing off');
  assert.equal(objectActSVG({ a:'nope' }), '');
  assert.match(objectActSVG({ a:'lid', m:'marble' }), /<\/svg>$/, 'an unknown material is painted as wood');
});

test('every material the dungeon\'s things are made of has its colours', () => {
  for (const o of Object.values(OBJECTS)) if (o.m) assert.ok(MATS[o.m], o.m);
});

test('a card keeps the act as a few small fields', () => {
  assert.deepEqual(artFields({ obj:{ a:'smash', m:'stone', ok:false, h:1, x:9 } }), { obj:{ a:'smash', m:'stone', ok:false, h:true } });
  assert.equal(artFields({ obj:{ a:'<b>' } }), null);
});

test('the dungeon\'s doors, traps and falls use the paintings they already have', async () => {
  const fs = await import('node:fs');
  const actions = fs.readFileSync(new URL('../src/game/actions.js', import.meta.url), 'utf8'), combat = fs.readFileSync(new URL('../src/game/combat.js', import.meta.url), 'utf8');
  assert.match(actions, /obj:\{ a:act === 'pick' \? 'pick' : 'force', m:'wood', ok \}/, 'a door picked or forced');
  assert.match(actions, /trap:\{ k:'collapse', s:1/, 'a fall through the floor');
  assert.match(actions, /works at the/); assert.match(combat, /check:\{ id:'save:Con', ok:held \}/); assert.match(combat, /journey:'won'/);
});
