import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { darkSVG } from '../src/engine/dark-art.js';

test('the dark is painted: one candle, eyes that blink, and his from Gaze 6', () => {
  const calm = darkSVG({ gaze:2 }), hot = darkSVG({ gaze:7 });
  for (const s of [calm, hot]){ assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s)); assert.match(s, /attributeName="ry"/); }
  assert.ok(!/#ff2a3a/.test(calm)); assert.match(hot, /#ff2a3a/);
});
test('the TV shows it when the DM turns the lights out', () => {
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /if \(S\.dark\) \$\('#scDark'\)\.innerHTML = `<div class="dk">\$\{darkSVG\(/);
});
