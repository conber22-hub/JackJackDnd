import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { featCrestSVG, FEAT_CRESTS } from '../src/engine/feat-crest.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every class feature a hero can spend has its own crest', () => {
  const hero = readFileSync(new URL('../src/engine/hero.js', import.meta.url), 'utf8');
  const ids = [...hero.matchAll(/\bf\('([a-z]+)', '/g)].map(m => m[1]);
  assert.ok(ids.length >= 16);
  for (const id of new Set(ids)) assert.ok(FEAT_CRESTS.includes(id), id);
  assert.ok(FEAT_CRESTS.includes('hd'));   // (Hit Dice)
  const seen = new Set();
  for (const id of FEAT_CRESTS){
    const svg = featCrestSVG({ id, left:2, max:4 });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 200 200"/);
    assert.ok(!/NaN|undefined|\$\{/.test(svg), id);
    assert.equal((svg.match(/<circle cx="[\d.]+" cy="[\d.]+" r="6"/g) || []).length, 4, `${id}: a bead a use`);
    seen.add(svg.replace(/fc\w+?(g|b)"/g, ''));
  }
  assert.equal(seen.size, FEAT_CRESTS.length);
  assert.equal(featCrestSVG({ id:'calling-snare' }), '');
});

test('spending a feature puts its crest on the card, and it survives the Chronicle', () => {
  assert.match(readFileSync(new URL('../src/game/resources.js', import.meta.url), 'utf8'), /feat:\{ id, left:t\.res\[id\], max:r\.max \}/);
  assert.deepEqual(artFields({ feat:{ id:'rage', left:2.7, max:99 } }), { feat:{ id:'rage', left:2, max:20 } });
  const hud = readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');
  assert.match(hud, /c\.feat \? featCrestSVG\(c\.feat, \{ w:150 \}\)/);
  assert.match(hud, /c\.feat \? featCrestSVG\(c\.feat, \{ w:Math\.round\(w \/ 3\) \}\)/);
});
