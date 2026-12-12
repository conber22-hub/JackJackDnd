import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findKinds } from '../src/engine/find-art.js';
import { TRAP_ART } from '../src/engine/trap-art.js';
import { OBJECT_ACTS } from '../src/engine/object-art.js';
import { VALLEY_PLACES as PLACES } from '../src/data/barovia-map.js';

const read = f => readFileSync(new URL(`../src/game/${f}`, import.meta.url), 'utf8');

test('the small moments carry pictures: the Mist Wall, the tripline, a locked door, a search, a potion, a nailed house', () => {
  const actions = read('actions.js'), wander = read('wander.js'), ways = read('ways.js');
  assert.ok(PLACES.some(p => p.id === 'mists'));
  assert.match(actions, /place:'mists', title:`The Mists turn/);
  assert.ok(TRAP_ART.includes('wire')); assert.match(actions, /trap:\{ k:'wire', s:1, seed:t\.x \* 31 \+ t\.y \}, title:`\$\{t\.name\} hits the tripline`/);
  assert.ok(OBJECT_ACTS.includes('pick') && OBJECT_ACTS.includes('force'));
  assert.match(actions, /obj:\{ a:'pick', m:'wood', ok:false \}, title:'Locked'/);
  assert.match(actions, /check:\{ id:'skill:Perception', ok:found\.length > 0 \}/);
  assert.deepEqual(findKinds('Potion of Healing').map(x => x.k), ['potion']);
  assert.match(wander, /find:findKinds\(it\.n\), title:`\$\{t\.name\}: \$\{it\.n\}`/);
  assert.equal((wander.match(/\.\.\.evArt\(e?v?\)/g) || []).length, 2);
  assert.match(ways, /obj:\{ a:'force', m:'wood', ok:false \}, title:b\.name \|\| 'The house'/);
});

test('more bare cards carry pictures: puzzle hints and traps, an eye among the hands, the Wanderer\'s level and fleeing foes', () => {
  const puzzles = read('puzzles.js'), holdings = read('holdings.js'), wander = read('wander.js');
  assert.equal((puzzles.match(/puzzle:view\(p\.state\), title:`🧩 \$\{p\.name\}`/g) || []).length, 2);
  assert.match(puzzles, /puzzle:view\(p\.state\), title:`🧩 \$\{p\.name\}: a trap`/);
  assert.match(holdings, /folk:\{ r:w\.role, n:w\.name \|\| '', s:w\.id \}, title:`👁 \$\{w\.name\} is one of the Count's eyes`/);
  assert.match(wander, /journey:'level', seed:next\.lvl, title:`\$\{t\.name\} is level/);
  assert.match(wander, /creature:plateFor\(BEST\[left\[0\]\.bid\], left\[0\]\), title:'They slip away'/);
});

test('a missing supply wagon shows in the mists, and a crate that won\'t go shows the push failing', () => {
  const led = readFileSync(new URL('../src/ui/ledger.js', import.meta.url), 'utf8');
  assert.equal((led.match(/wagon:LOST_WAGON/g) || []).length, 2);
  assert.match(led, /e:'mists'/);
  assert.match(readFileSync(new URL('../src/game/objects.js', import.meta.url), 'utf8'), /obj:\{ a:'push', m:o\.m, ok:false \}, title:`The \$\{name\} won't go`/);
});

test('a Calling\'s price, a nest\'s death, the DM\'s notes on one of the folk and the party\'s moods carry pictures', () => {
  const src = p => readFileSync(new URL(`../src/game/${p}`, import.meta.url), 'utf8');
  const cb = src('combat.js');
  assert.match(cb, /seep:\{ k:'rise', s:seepSeed\(t\.id\) \}, title:`\$\{t\.name\}: \$\{r\.n\}`/);
  assert.match(cb, /seep:\{ k:'burst', s:seepSeed\(bearer\.id\) \}/);
  assert.match(cb, /creature:plateFor\(BEST\[hit\[0\]\.bid\], hit\[0\]\)/);
  assert.match(src('folk.js'), /folk:\{ r:p\.role, n:p\.name \|\| '', s:p\.id \}, title:'For your eyes'/);
  assert.match(src('wander.js'), /title:'The party', lines:moods, journey:'won'/);
});
