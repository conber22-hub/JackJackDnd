import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { horrorSVG, HORROR_ART_IDS, HORROR_BEATS } from '../src/engine/horror-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

const planner = readFileSync(new URL('../src/render/barovia-horror-planner.js', import.meta.url), 'utf8');
const sceneIds = [...planner.matchAll(/\{id:'([\w-]+)',name:'/g)].map(m => m[1]);

test('every roadside horror is painted in both its beats, each one its own picture', () => {
  assert.ok(sceneIds.length >= 13);
  assert.deepEqual([...HORROR_ART_IDS].sort(), [...sceneIds].sort());
  assert.deepEqual(HORROR_BEATS, ['approach', 'reveal']);
  const all = new Set();
  for (const id of HORROR_ART_IDS) for (const b of HORROR_BEATS){
    const svg = horrorSVG(id, b);
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(svg.includes(`(${id}): the ${b}`));
    assert.ok(!/NaN|undefined/.test(svg), `${id} ${b}`);
    all.add(svg.replace(/(hr|hsk)\d+_?/g, ''));
  }
  assert.equal(all.size, HORROR_ART_IDS.length * 2);
  assert.equal(horrorSVG('nothing-here', 'approach'), '');
});

test('the horror cards carry their beat, kept small', () => {
  const src = readFileSync(new URL('../src/game/horror.js', import.meta.url), 'utf8');
  assert.match(src, /horror:\{ id:s\.id, b:'approach' \}, flair:s\.beats\.approach/);
  assert.match(src, /horror:\{ id:s\.id, b:'reveal' \}, flair:s\.beats\.reveal/);
  assert.deepEqual(artFields({ horror:{ id:'last-light', b:'odd' } }), { horror:{ id:'last-light', b:'approach' } });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /HORROR_ART_IDS\.includes\(c\.horror\.id\) \? horrorSVG/);
});
