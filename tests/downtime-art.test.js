import test from 'node:test';
import assert from 'node:assert/strict';
import { downtimeSVG, DOWNTIME_KINDS } from '../src/engine/downtime-art.js';
import { ACTIVITIES } from '../src/data/downtime.js';

test('days-off art: every activity has its own scene', () => {
  assert.deepEqual([...DOWNTIME_KINDS].sort(), ACTIVITIES.map(a => a.id).sort());
  const seen = new Set();
  for (const k of DOWNTIME_KINDS){
    const s = downtimeSVG(k, { col:'#2a4a6a', seed:3 });
    assert.match(s, /^<svg [^>]*viewBox="0 0 640 300"/);
    assert.ok(!/NaN|undefined/.test(s), `${k} paints clean`);
    seen.add(s);
  }
  assert.equal(seen.size, DOWNTIME_KINDS.length);
});

test('days-off art: the hero wears their colour, and nothing unsafe gets into the picture', () => {
  assert.ok(downtimeSVG('recuperate', { col:'#123456' }).includes('#123456'));
  const bad = downtimeSVG('work', { col:'"><script>' });
  assert.ok(!bad.includes('<script>'));
  assert.match(downtimeSVG('nonsense'), /Days off: craft/);
  assert.equal(downtimeSVG('watch', { seed:9 }), downtimeSVG('watch', { seed:9 }));
});
