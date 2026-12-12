import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkEmblemSVG } from '../src/engine/check-emblem.js';
import { objectActSVG } from '../src/engine/object-art.js';

test('a turn\'s saves show the warded seal of the save, and a monster\'s turn its plate', () => {
  const src = readFileSync('src/game/combat.js', 'utf8');
  assert.match(src, /check:\{ id:`save:\$\{Ab\}`/);
  assert.match(src, /creature:plateFor\(BEST\[t\.bid\], t\)/);
  for (const ab of ['Str', 'Dex', 'Con', 'Int', 'Wis', 'Cha']) assert.match(checkEmblemSVG(`save:${ab}`, { ok:false }), /^<svg/);
});

test('opening, forcing or smashing something open shows the hands on it, even when nothing is inside', () => {
  const src = readFileSync('src/game/objects.js', 'utf8');
  assert.match(src, /how\.startsWith\('smash'\) \? 'smash' : how\.startsWith\('force'\) \? 'force' : 'lid'/);
  assert.match(src, /\{ kind:'', obj, title:/);
  assert.match(src, /find\.length \? \{ find \} : \{ obj \}/);
  for (const a of ['lid', 'force', 'smash']) assert.match(objectActSVG({ a, m:'wood' }), /^<svg/);
});
