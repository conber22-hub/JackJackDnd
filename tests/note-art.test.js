import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { noteSVG } from '../src/engine/note-art.js';

test('a passed note and the Count\'s voice each have a picture', () => {
  const a = noteSVG(), b = noteSVG({ strahd:true });
  for (const s of [a, b]){ assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s)); }
  assert.match(a, /A sealed note/); assert.match(b, /A voice/);
});
test('the TV shows them on its strip, and the table\'s roll results sit in the frame', () => {
  const src = readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8');
  assert.match(src, /noteSVG\(\{ strahd:!!m\.strahd \}/);
  assert.equal((src.match(/<div class="sc-frame">\$\{narrFrameSVG\(/g) || []).length, 3);
});
