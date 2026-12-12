import test from 'node:test';
import assert from 'node:assert/strict';
import { nightSVG, nightKindOf, hashText, NIGHT_KINDS } from '../src/engine/night-art.js';
import { NIGHT } from '../src/data/campaign.js';

test('every kind of night card (not counsel, not the later pool) has its own painted scene', () => {
  for (const k of Object.keys(NIGHT).filter(k => !['counsel', 'later'].includes(k))) assert.ok(NIGHT_KINDS.includes(k), k);
  const scenes = NIGHT_KINDS.map(k => nightSVG(k, { seed:3 }).replace(/nt\d+_/g, '').replace(/aria-label="[^"]*"/, ''));
  assert.equal(new Set(scenes).size, NIGHT_KINDS.length);
  for (const s of scenes){ assert.match(s, /viewBox="0 0 640 320"/); assert.ok(!/NaN|undefined/.test(s)); }
});
test('the same line paints the same scene; another line, another night', () => {
  const a = 'Road: A cart with no horse.', b = 'Road: Wolves keep pace off the road.';
  const s = l => nightSVG(nightKindOf(l), { seed:hashText(l) }).replace(/nt\d+_/g, '');
  assert.equal(s(a), s(a)); assert.notEqual(s(a), s(b));
});
test('a drawn line names its scene by its first word', () => {
  assert.equal(nightKindOf('Dinner: The soup is warm.'), 'dinner');
  assert.equal(nightKindOf('Omen: A bell rings thirteen.'), 'omen');
  assert.equal(nightKindOf('Counsel: Wait.'), null);
  assert.equal(nightKindOf(''), null);
});
