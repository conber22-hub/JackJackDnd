import { test } from 'node:test';
import assert from 'node:assert/strict';
import { portraitSVG, faceRecipe, FACES, FACE_IDS } from '../src/engine/portrait.js';
import { CAST } from '../src/data/campaign.js';

test('every face of the campaign has its own painted portrait', () => {
  for (const c of CAST) assert.ok(FACES[c.id], `no portrait recipe for ${c.id}`);
});
test('a portrait is a well-formed SVG with a nameplate, the same every time', () => {
  for (const id of FACE_IDS){
    const s = portraitSVG(id);
    assert.match(s, /^<svg [^>]*viewBox="0 0 400 500"/);
    assert.ok(s.trim().endsWith('</svg>'));
    assert.equal(s, portraitSVG(id));
    assert.ok(!/NaN|undefined/.test(s), `${id} has a hole in it`);
    assert.ok(s.includes(FACES[id].name.toUpperCase().replace(/&/g, '&amp;').replace(/'/g, '&#39;')), `${id} nameplate`);
  }
});
test('ids are unique per face, so many portraits can share a page', () => {
  const ids = FACE_IDS.map(id => portraitSVG(id).match(/id="(pt[^"]+?)bg"/)[1]);
  assert.equal(new Set(ids).size, ids.length);
});
test('no nameplate when asked, and a stranger without a recipe still gets a steady face', () => {
  assert.ok(!portraitSVG('count', { plate:false }).includes('STRAHD'));
  assert.equal(portraitSVG('someone-new'), portraitSVG('someone-new'));
  assert.equal(faceRecipe('someone-new').name, 'someone-new');
  assert.ok(!/NaN|undefined/.test(portraitSVG('someone-new')));
});
test('every companion of the Wanderer has a painted face for the conversation window', async () => {
  const { COMPANIONS } = await import('../src/data/wander.js');
  for (const c of COMPANIONS){ assert.ok(FACES[c.id], `no portrait for ${c.id}`); assert.equal(FACES[c.id].name, c.name); assert.ok(!/NaN|undefined/.test(portraitSVG(c.id, { plate:false }))); }
});
