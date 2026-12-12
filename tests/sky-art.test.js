import test from 'node:test';
import assert from 'node:assert/strict';
import { skySVG, SKY_KINDS } from '../src/engine/sky-art.js';
import { KINDS } from '../src/data/weather.js';
import { weatherFor, forecast } from '../src/engine/weather.js';

test('every kind of the valley\'s weather has a sky, at every hour', () => {
  assert.deepEqual([...SKY_KINDS].sort(), KINDS.map(k => k.id).sort());
  for (const kind of SKY_KINDS) for (const hour of [0, 6, 12, 19, 23]){
    const s = skySVG({ kind, wind:2, hour, gaze:7 }); assert.match(s, /viewBox="0 0 200 100"/); assert.ok(!/NaN|undefined/.test(s), `${kind} at ${hour}`); }
});
test('the engine\'s own readings paint (its ground is { snow, wet }), and so does what the table is sent', () => {
  for (let d = 1; d < 120; d += 7){ const w = weatherFor(d, { seed:'barovia', hour:d % 24, gaze:3 }); assert.ok(!/NaN|undefined/.test(skySVG(w))); }
  for (const w of forecast(30, 3, { seed:'x' })) assert.ok(skySVG(w).length > 500);
  assert.ok(skySVG({ kind:'snow', ground:'heavy snow' }).includes('#e8eef4'));
  assert.ok(!skySVG({ kind:'overcast', ground:'' }).includes('#e8eef4'));
  assert.match(skySVG({ kind:'no such sky' }), /aria-label="overcast"/);
});
test('rain, snow, lightning and the Count\'s red show where they should, and the same sky everywhere', () => {
  assert.ok(skySVG({ kind:'storm', hour:12 }).includes('#fffbe0'));
  assert.ok(!skySVG({ kind:'mist', hour:12 }).includes('#fffbe0'));
  assert.ok(skySVG({ kind:'rain', gaze:8 }).includes('#8a0a10') && !skySVG({ kind:'rain', gaze:5 }).includes('#8a0a10'));
  assert.equal(skySVG({ kind:'sleet', wind:1, hour:7 }), skySVG({ kind:'sleet', wind:1, hour:7 }));
});

test('the night sky shows the moon the calendar gives, and a blood moon from Gaze 6', async () => {
  const { litMoon } = await import('../src/engine/sky-art.js');
  const full = skySVG({ kind:'clear-cold', hour:0, gaze:1, moon:.5 }), none = skySVG({ kind:'clear-cold', hour:0, gaze:1, moon:0 });
  assert.match(full, /<circle cx="[\d.]+" cy="24" r="11" fill="#f0ecd8" opacity="0?\.95"\/>/);
  assert.doesNotMatch(none, /fill="#f0ecd8"/);
  assert.match(skySVG({ kind:'clear-cold', hour:0, gaze:1, moon:.8 }), /scale\(-1 1\)/);   // waning: lit on the left
  assert.doesNotMatch(skySVG({ kind:'clear-cold', hour:0, gaze:9, moon:.5 }), /fill="#f0ecd8" opacity/);   // reddened
  assert.match(skySVG({ kind:'clear-cold', hour:0, gaze:1 }), /r="10"/);   // no calendar: the old crescent
  assert.equal(litMoon(10, 10, 5, 0), ''); assert.match(litMoon(10, 10, 5, .25), /^<path/);
  assert.doesNotMatch(skySVG({ kind:'clear-cold', hour:12, moon:.5 }), /cy="24" r="11"/);   // by day, the sun
});
