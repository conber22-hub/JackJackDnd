import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moonNightMessage, moonNightSVG } from '../src/engine/moon-night.js';

test('the TV is sent only the day, the Gaze and the skies of the nights gone by', () => {
  const m = moonNightMessage({ day:33, gaze:12, kindFor:d => d % 2 ? 'rain' : 'mist' });
  assert.deepEqual(Object.keys(m).sort(), ['day', 'gaze', 'skies', 't']);
  assert.equal(m.t, 'moon'); assert.equal(m.gaze, 10);
  assert.equal(m.skies.length, 5);   // days 29 to 33
  assert.equal(m.skies[0], 'rain'); assert.equal(m.skies[4], 'rain');
});

test('the painting names the moon, rings tonight and marks the full moon', () => {
  const svg = moonNightSVG({ day:15, gaze:1, skies:Array(15).fill('mist') });
  assert.match(svg, /^<svg[^>]*viewBox="0 0 1600 900"/);
  assert.match(svg, /The Moon of Falling Leaves/); assert.match(svg, /Full moon tonight/); assert.match(svg, /DAY 15 IN THE VALLEY/);
  assert.equal((svg.match(/stroke="#e8c060" stroke-width="4"/g) || []).length, 1);
  assert.equal((svg.match(/stroke-dasharray="3 4"/g) || []).length, 1);
  assert.match(moonNightSVG({ day:15, gaze:9 }), /red as blood/);
  assert.doesNotMatch(moonNightSVG({ day:16, gaze:9 }), /red as blood/);
});

test('a sky the screen was sent is drawn only if it is a weather kind', () => {
  const ok = moonNightSVG({ day:2, skies:['rain', 'snow'] }), bad = moonNightSVG({ day:2, skies:['"><script>', null] });
  assert.ok((ok.match(/scale\(\.24\)/g) || []).length === 2);
  assert.ok(!bad.includes('<script')); assert.equal((bad.match(/scale\(\.24\)/g) || []).length, 0);
  assert.doesNotMatch(moonNightSVG({ day:'x' }), /NaN/);
});
