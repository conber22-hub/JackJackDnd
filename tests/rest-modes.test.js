import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { restSceneSVG, REST_MODES, REST_KINDS } from '../src/engine/rest-art.js';

test('the short rest paints everyone sitting by the light, nobody asleep', () => {
  for (const kind of REST_KINDS){
    const svg = restSceneSVG({ kind, sleep:5, mode:'short', colours:['#8a2a2a'] });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 300"/);
    assert.match(svg, /A short rest: 5 by the light/);
    assert.match(svg, /An hour/);
    assert.ok(!/>z</.test(svg), 'nobody sleeps on a short rest');
    assert.match(svg, /#8a2a2a/);
  }
  // a light near the edge still keeps the ring inside the frame
  const xs = [...restSceneSVG({ kind:'inn', sleep:8, mode:'short' }).matchAll(/<ellipse cx="([\d.]+)" cy="[\d.]+" rx="24"/g)].map(m => +m[1]);
  assert.equal(xs.length, 8); assert.ok(xs.every(x => x >= 40 && x <= 600));
});

test('the long rest paints them all asleep, with no word about a watch it does not count', () => {
  assert.deepEqual(REST_MODES, ['night', 'long', 'short']);
  const long = restSceneSVG({ kind:'camp', sleep:4, mode:'long' }), night = restSceneSVG({ kind:'camp', sleep:4 });
  assert.equal((long.match(/>z</g) || []).length, 4);
  assert.ok(!/No one keeps watch/.test(long)); assert.match(night, /No one keeps watch/);
});

test('the short and long rest cards carry their picture', () => {
  const src = readFileSync(new URL('../src/game/resources.js', import.meta.url), 'utf8');
  assert.match(src, /title:'A short rest'[^\n]*rest:restArt\(list, 'short'\)/);
  assert.match(src, /title:'A long rest'[^\n]*rest:restArt\(list, 'long'\)/);
  const hud = readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');
  assert.match(hud, /mode:\['long', 'short'\]\.includes\(c\.rest\.m\)/);
});
