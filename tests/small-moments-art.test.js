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
