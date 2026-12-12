import test from 'node:test';
import assert from 'node:assert/strict';
import { STORMS, stormOf, nextStrike, flashAt, flashColour, boltPoints, seeded, FLASH_LONG } from '../src/engine/lightning.js';

test('only stormy skies throw lightning', () => {
  assert.equal(stormOf('storm').kind, 'storm');
  assert.equal(stormOf('dry-thunder').power, STORMS['dry-thunder'].power);
  assert.equal(stormOf('downpour').kind, 'downpour');
  for (const k of ['clear-cold', 'mist', 'snow', 'drizzle', 'rain']) assert.equal(stormOf(k), null);
  assert.equal(stormOf(null, 'A storm off the mountains').kind, 'storm');
  assert.equal(stormOf(null, 'Dry thunder over the hills').kind, 'dry-thunder');
  assert.equal(stormOf(null, 'Grey and still'), null);
});

test('strikes come in the storm\'s range, a fifth sooner from Gaze 6', () => {
  const r = seeded(7), spec = stormOf('storm');
  for (let i = 0; i < 50; i++){ const s = nextStrike(r, spec, 1); assert.ok(s >= 4 && s <= 11, s); }
  assert.equal(nextStrike(() => 1, spec, 6), +(11 * .8).toFixed(2));
  assert.equal(nextStrike(r, null), Infinity);
});

test('the flash: two hard flashes then a fade, never more than two in a second; soft is one glow', () => {
  assert.equal(flashAt(-.1), 0);
  assert.equal(flashAt(FLASH_LONG + .01), 0);
  assert.equal(flashAt(0), 1);
  assert.ok(flashAt(.15) < .3, 'a dip between flashes');
  assert.ok(flashAt(.2) > .7, 'the second flash');
  let peaks = 0, prev = 0, rising = true;
  for (let s = 0; s <= 1; s += .005){ const f = flashAt(s); if (rising && f < prev && prev > .5) peaks++; rising = f >= prev; prev = f; }
  assert.ok(peaks <= 2, `peaks ${peaks}`);
  for (let s = 0; s <= FLASH_LONG; s += .05) assert.ok(flashAt(s, true) <= .35);
  assert.equal(flashColour(2), '#d6e4ff');
  assert.equal(flashColour(6), '#ffd6dc');
});

test('a bolt runs from the sky to the ground, with branches dying away', () => {
  const a = boltPoints(seeded(3)), b = boltPoints(seeded(3));
  assert.deepEqual(a, b);
  assert.equal(a.main[0].y, 22);
  assert.equal(a.main.at(-1).y, 0);
  for (let i = 1; i < a.main.length; i++) assert.ok(a.main[i].y < a.main[i - 1].y);
  assert.ok(a.branches.length >= 2 && a.branches.length <= 3);
  for (const br of a.branches){ assert.ok(br.length >= 4); for (let i = 1; i < br.length; i++) assert.ok(br[i].y <= br[i - 1].y); }
});

test('the renderer is wired to the outdoor weather', async () => {
  const { readFileSync } = await import('node:fs');
  const amb = readFileSync(new URL('../src/render/ambience.js', import.meta.url), 'utf8');
  assert.match(amb, /updateLightning\(t, out \? stormOf/);
  const r = readFileSync(new URL('../src/render/lightning.js', import.meta.url), 'utf8');
  assert.match(r, /prefers-reduced-motion/);
});
