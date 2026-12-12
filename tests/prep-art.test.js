import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { prepSVG } from '../src/engine/prep-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('the table being set is painted for one to six heroes', () => {
  for (const heroes of [0, 1, 4, 6, 12]){ const s = prepSVG({ seed:3, heroes }); assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s)); }
  assert.equal((prepSVG({ heroes:6 }).match(/<circle cx="[\d.]+" cy="[\d.]+" r="5"/g) || []).length, 6);   // (one figure's head for each hero)
  assert.match(prepSVG(), /<animate /);   // (the mist drifts and the candle flickers in a browser)
});
test('the veil and the DM\'s Setting up card show it', () => {
  assert.equal(artFields({ prep:9 }).prep, 6);
  assert.equal(artFields({ prep:'x' }), null);
  assert.match(readFileSync(new URL('../src/net/table.js', import.meta.url), 'utf8'), /art\.innerHTML = prepSVG\(/);
  assert.match(readFileSync(new URL('../index.html', import.meta.url), 'utf8'), /<div id="prepVeil" class="hidden"><div class="art"><\/div>/);
  assert.match(readFileSync(new URL('../src/game/maps.js', import.meta.url), 'utf8'), /prep:Math\.max\(1/);
});
