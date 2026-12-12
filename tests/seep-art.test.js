import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seepSVG, SEEP_KINDS, seepSeed } from '../src/engine/seep-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every moment of the Seep paints a whole scene, the same for the same body', () => {
  for (const k of SEEP_KINDS) for (const seed of [1, 77, seepSeed('tok-12')]){
    const a = seepSVG(k, { seed, w:320 });
    assert.match(a, /^<svg[\s\S]*<\/svg>$/); assert.ok(!/NaN|undefined/.test(a), `${k} ${seed}`);
    assert.equal(a, seepSVG(k, { seed, w:320 }));
  }
  assert.notEqual(seepSVG('burst', { seed:1 }), seepSVG('burst', { seed:2 }));
  assert.match(seepSVG('nope'), /The Seep: seeded/);
});
test('a clip path holds only shapes (a group in one is ignored by browsers)', () => {
  const clip = seepSVG('seeded').match(/<clipPath[^>]*>([\s\S]*?)<\/clipPath>/)[1];
  assert.ok(!/<g[\s>]/.test(clip));
});
test('his dead have red eyes; the mimic has a friend\'s face and a green-eyed one', () => {
  assert.match(seepSVG('his'), /#ff4040/);
  assert.match(seepSVG('mimic'), /#c89a7a/);
});
test('the Chronicle keeps the moment', () => {
  assert.deepEqual(artFields({ seep:{ k:'rise', s:5 } }), { seep:{ k:'rise', s:5 } });
});
