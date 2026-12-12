import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { estateSceneSVG, ESTATE_AFTER } from '../src/engine/estate-art.js';
import { artFields, ART_KEYS } from '../src/engine/card-art-fields.js';

const base = { kind:'homestead', built:['palisade', 'cottage', 'well'], building:['stable'], crew:3, wagons:1, seed:42 };

test('a card keeps the holding as small, safe fields', () => {
  assert.ok(ART_KEYS.includes('estate'));
  const e = artFields({ estate:{ ...base, built:['cottage', '<script>'], after:'burned', crew:99 } }).estate;
  assert.deepEqual(e.built, ['cottage']); assert.equal(e.after, ''); assert.equal(e.crew, 9); assert.equal(e.raid, false);
  assert.equal(artFields({ estate:{ kind:'<b>' } }), null);
});

test('after the raid: held shows the banner raised, fell shows smoke and fire', () => {
  assert.deepEqual(ESTATE_AFTER, ['', 'held', 'fell']);
  const plain = estateSceneSVG(base), held = estateSceneSVG({ ...base, after:'held' }), fell = estateSceneSVG({ ...base, after:'fell' });
  assert.ok(!/They held it|had their way/.test(plain));
  assert.match(held, /They held it/); assert.match(held, /#c8a040/);
  assert.match(fell, /The raiders had their way/); assert.match(fell, /#5a5054/);
  assert.match(estateSceneSVG({ ...base, raid:true }), /#6a0a0a/);
});

test('the holding cards carry the picture: the day, the week, growing, the raid coming, the raid', () => {
  const src = readFileSync(new URL('../src/game/holdings.js', import.meta.url), 'utf8');
  assert.equal((src.match(/estate:estatePic\(h/g) || []).length, 5);
  assert.match(src, /estate:estatePic\(h, \{ raid:true \}\)/);
  assert.match(src, /estate:estatePic\(h, \{ after:r\.fate === 'fled' \? 'held' : 'fell' \}\)/);
  const hud = readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');
  assert.match(hud, /c\.estate && typeof c\.estate === 'object'[^\n]*estateSceneSVG\(c\.estate/);
});
