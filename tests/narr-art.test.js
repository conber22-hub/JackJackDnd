import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { narrFrameSVG } from '../src/engine/narr-art.js';

test('the narration frame is painted, and the Count\'s Gaze turns its gilt red', () => {
  const calm = narrFrameSVG({ gaze:2, seed:4 }), hot = narrFrameSVG({ gaze:7, seed:4 });
  for (const s of [calm, hot]){ assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s)); assert.match(s, /preserveAspectRatio="xMidYMid slice"/); }
  assert.match(calm, /#a88a54/); assert.ok(!/#a88a54/.test(hot)); assert.match(hot, /#a8384a/);
});
test('the TV puts it behind narration and handouts', () => {
  const src = readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8');
  assert.equal((src.match(/<div class="sc-frame">\$\{narrFrameSVG\(/g) || []).length, 2);
  assert.match(readFileSync(new URL('../index.html', import.meta.url), 'utf8'), /\.sc-frame\{position:absolute;inset:0/);
});
