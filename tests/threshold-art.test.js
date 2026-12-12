import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { thresholdSVG, THRESHOLD_ART } from '../src/engine/threshold-art.js';

test('the threshold\'s emblems are painted', () => {
  for (const k of THRESHOLD_ART){ const s = thresholdSVG(k); assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s), k); }
  assert.equal(thresholdSVG('nope'), '');
});
test('each door the first screen has gets its emblem, and Session Zero and Continue theirs', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const k of (html.match(/class="th-door" data-act="thRole" data-k="(\w+)"/g) || []).map(x => x.match(/data-k="(\w+)"/)[1])) assert.ok(THRESHOLD_ART.includes(k), k);
  const ev = readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8');
  assert.match(ev, /thresholdSVG\(b\.dataset\.k/); assert.match(ev, /thresholdSVG\('salt'/); assert.match(ev, /thresholdSVG\('continue'/);
});

test('Carry on in the Wanderer shows where the hero waits, painted', () => {
  const src = readFileSync(new URL('../src/ui/wander.js', import.meta.url), 'utf8');
  assert.match(src, /placePoster\(at, \{ w:960, h:300/);
  assert.match(src, /<div class="wd-cont-art">/);
});
