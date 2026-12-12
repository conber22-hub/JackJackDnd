import test from 'node:test';
import assert from 'node:assert/strict';
import { moodLayer, placeMood, MOODS } from '../src/engine/place-mood.js';
import { placePoster } from '../src/engine/poster.js';
import { PLACE_STATES } from '../src/data/campaign.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';

test('every mood a place can have is painted, and quiet adds nothing', () => {
  for (const s of PLACE_STATES) assert.ok(MOODS.includes(s), s);
  assert.equal(moodLayer('quiet', 1600, 900), '');
  const layers = MOODS.filter(m => m !== 'quiet').map(m => moodLayer(m, 1600, 900, 5));
  for (const l of layers){ assert.ok(l.startsWith('<g>')); assert.ok(!/NaN|undefined/.test(l)); }
  assert.equal(new Set(layers).size, layers.length);
});
test('a place takes its mood from the campaign, by its state key, and is quiet otherwise', () => {
  const p = VALLEY_PLACES.find(x => x.id === 'village');
  assert.equal(placeMood(p, { places:{ [p.state]:'burned' } }), 'burned');
  assert.equal(placeMood(p, { places:{} }), 'quiet');
  assert.equal(placeMood(p, { places:{ [p.state]:'nonsense' } }), 'quiet');
  assert.equal(placeMood(null, null), 'quiet');
});
test('the vista carries its mood, under the title; an unknown mood is ignored', () => {
  const p = VALLEY_PLACES[0], plain = placePoster(p, { w:640, h:360 });
  const burned = placePoster(p, { w:640, h:360, mood:'burned' });
  assert.notEqual(plain, burned); assert.ok(burned.indexOf('mbg') < burned.indexOf(String(p.name).replace(/^The /, '').toUpperCase()));
  assert.equal(placePoster(p, { w:640, h:360, mood:'<script>' }), plain);
});
