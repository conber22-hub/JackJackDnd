import test from 'node:test';
import assert from 'node:assert/strict';
import { nightPool, pickNight } from '../src/engine/night-pool.js';
import { NIGHT, CLOCKS } from '../src/data/campaign.js';

const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

test('the later night lines wait for their clocks', () => {
  const omen0 = nightPool(NIGHT, 'omen', {});
  assert.equal(omen0.length, NIGHT.omen.length);
  const full = nightPool(NIGHT, 'omen', { undertow:8, price:4 });
  assert.equal(full.length, NIGHT.omen.length + NIGHT.later.omen.length);
  const mid = nightPool(NIGHT, 'rumor', { undertow:2 });
  assert.ok(mid.some(t => /swimming toward the boats/.test(t)) && !mid.some(t => /hole in the middle/.test(t)));
});

test('every later line names a real clock and a number it can reach', () => {
  for (const [kind, list] of Object.entries(NIGHT.later)) {
    assert.ok(Array.isArray(NIGHT[kind]), `${kind} is a night table`);
    for (const l of list) { const c = CLOCKS.find(c => c.id === l.clock); assert.ok(c, l.clock); assert.ok(l.at >= 1 && l.at <= c.max, `${l.clock} ${l.at}`); }
  }
});

test('with the Undertow awake its lines come up often; asleep, never', () => {
  const later = new Set(NIGHT.later.omen.map(l => l.text)), r = rng(42);
  let hits = 0; for (let i = 0; i < 400; i++) if (later.has(pickNight(NIGHT, 'omen', { undertow:8, price:4 }, r))) hits++;
  assert.ok(hits > 150, `${hits} of 400`);
  for (let i = 0; i < 200; i++) assert.ok(!later.has(pickNight(NIGHT, 'omen', {}, r)));
  assert.ok(NIGHT.counsel.includes(pickNight(NIGHT, 'counsel', { undertow:8 }, r)));
});
