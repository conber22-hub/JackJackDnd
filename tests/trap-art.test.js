import test from 'node:test';
import assert from 'node:assert/strict';
import { trapSVG, TRAP_ART } from '../src/engine/trap-art.js';
import { TRAP_KINDS } from '../src/data/rooms.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('trap art: every trap has its tell and its springing, and a secret door its seam', () => {
  for (const k of Object.keys(TRAP_KINDS)) assert.ok(TRAP_ART.includes(k), `${k} is painted`);
  assert.ok(TRAP_ART.includes('secret'));
  for (const k of TRAP_ART){
    const found = trapSVG(k, { seed:2 }), sprung = trapSVG(k, { sprung:true, seed:2 });
    for (const s of [found, sprung]){ assert.match(s, /^<svg [^>]*viewBox="0 0 640 300"/); assert.ok(!/NaN|undefined/.test(s), k); }
    assert.notEqual(found, sprung, `${k} changes when it goes off`);
  }
  assert.match(trapSVG('nonsense'), /A trap, found/);
});

test('trap art: the card keeps its trap for the Chronicle', () => {
  assert.deepEqual(artFields({ title:'Bone Grinder!', trap:{ k:'grinder', s:1, seed:4 } }), { trap:{ k:'grinder', s:1, seed:4 } });
});
