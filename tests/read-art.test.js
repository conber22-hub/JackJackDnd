import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readSVG, READ_ART } from '../src/engine/read-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every thing to read is painted, and only those', () => {
  for (const k of READ_ART){ const s = readSVG(k); assert.match(s, /^<svg/); assert.ok(s.length > 1500, k); assert.ok(!/NaN|undefined/.test(s), k); }
  assert.equal(readSVG('nope'), '');
  assert.equal(readSVG(), '');
});
test('each read card says which it is, and the field crosses the table', () => {
  const src = readFileSync(new URL('../src/game/finds.js', import.meta.url), 'utf8');
  assert.match(src, /read:onOf\(fd\)/);
  assert.match(src, /read:'page'/);
  for (const on of ['gravestone', 'shrine', 'altar', 'notice', 'statue', 'well', 'milestone']) assert.ok(READ_ART.includes(on), on);
  assert.equal(artFields({ read:'gravestone' }).read, 'gravestone');
  assert.equal(artFields({ read:'<script>' })?.read, undefined);
});
test('a finished piece of work shows what was made', () => {
  const src = readFileSync(new URL('../src/game/workshop.js', import.meta.url), 'utf8');
  assert.match(src, /wagon:wagonPic\(item\)/);
  assert.match(src, /find:\[itemFind\(item\)\]/);
});
