import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { roadEventSVG, ROAD_EVENT_ART } from '../src/engine/road-event-art.js';
import { ROAD_EVENTS } from '../src/data/barovia-map.js';
import { BEST } from '../src/data/bestiary.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every road event has a picture: its creature, or what the road shows', () => {
  const plain = ROAD_EVENTS.filter(e => !e.enc).map(e => e.label);
  assert.deepEqual([...ROAD_EVENT_ART].sort(), [...plain].sort());
  for (const e of ROAD_EVENTS.filter(e => e.enc)) assert.ok(BEST[e.enc[0][0]], `${e.label}: ${e.enc[0][0]} has a plate`);
  const seen = new Set();
  for (const l of ROAD_EVENT_ART){
    const svg = roadEventSVG(l);
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined/.test(svg), l);
    seen.add(svg.replace(/re\d+_/g, ''));
  }
  assert.equal(seen.size, ROAD_EVENT_ART.length);
  assert.equal(roadEventSVG('Nothing at all'), '');
});

test('reading an event on the map shows its picture', () => {
  const src = readFileSync(new URL('../src/game/overworld.js', import.meta.url), 'utf8');
  assert.match(src, /creature:plateFor\(b\) \} : ROAD_EVENT_ART\.includes\(e\.label\) \? \{ roadev:e\.label \}/);
  assert.deepEqual(artFields({ roadev:'A child\'s shoe' }), { roadev:'A child\'s shoe' });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /ROAD_EVENT_ART\.includes\(c\.roadev\) \? roadEventSVG/);
});
