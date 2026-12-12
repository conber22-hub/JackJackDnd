import test from 'node:test';
import assert from 'node:assert/strict';
import { restSceneSVG, REST_KINDS } from '../src/engine/rest-art.js';
// (game/rest.js REST_PLACES: its keys, kept here since that file pulls in the screens)
const REST_PLACES = { holding:1, inn:1, village:1, camp:1, road:1, dungeon:1 };

test('every place to rest is painted, each its own', () => {
  for (const k of Object.keys(REST_PLACES)) assert.ok(REST_KINDS.includes(k), k);
  const all = REST_KINDS.map(k => restSceneSVG({ kind:k, sleep:2, watch:1 }).replace(/rs\d+_/g, ''));
  assert.equal(new Set(all).size, REST_KINDS.length);
  for (const s of all){ assert.match(s, /viewBox="0 0 640 300"/); assert.ok(!/NaN|undefined/.test(s)); }
});
test('a bedroll for each sleeper and a figure for each on watch; no watch is said', () => {
  const s = restSceneSVG({ kind:'camp', sleep:3, watch:2, colours:['#112233'] });
  assert.ok(s.includes('3 asleep, 2 on watch')); assert.equal((s.match(/>z</g) || []).length, 3); assert.ok(s.includes('#112233'));
  assert.ok(restSceneSVG({ kind:'road', sleep:4, watch:0 }).includes('No one keeps watch'));
  assert.ok(!restSceneSVG({ kind:'road', sleep:4, watch:1 }).includes('No one keeps watch'));
  assert.ok(restSceneSVG({ kind:'nowhere', sleep:99, watch:-3 }).includes('8 asleep, 0 on watch'));
});
