import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenFaceSVG, nameFaceSVG } from '../src/engine/token-face.js';
import { BEST } from '../src/data/bestiary.js';

test('a known creature gets its painted bestiary badge, an unknown one still gets a face', () => {
  const id = Object.keys(BEST)[0];
  const s = tokenFaceSVG({ kind:'monster', bid:id, name:BEST[id].name });
  assert.ok(s.startsWith('<svg')); assert.ok(s.includes('xMidYMid slice'));
  assert.ok(tokenFaceSVG({ kind:'monster', name:'Thing in the well', id:'t9' }).startsWith('<svg'));
});
test('a hero gets a painted cameo from their look, their sheet, or their name alone, the same every time', () => {
  const t = { kind:'hero', id:'h1', name:'Ilse', cls:'Fighter' };
  assert.ok(tokenFaceSVG(t).startsWith('<svg'));
  assert.equal(tokenFaceSVG(t), tokenFaceSVG({ ...t }));
  assert.ok(tokenFaceSVG({ kind:'hero', id:'h1', name:'Ilse' }, { id:'h1', name:'Ilse', cls:'Wizard', race:'Tiefling' }).startsWith('<svg'));
  assert.ok(nameFaceSVG('Dorin').startsWith('<svg'));
  assert.ok(!/NaN|undefined/.test(tokenFaceSVG(t)));
});
test('nothing at all gives no face', () => { assert.equal(tokenFaceSVG(null), ''); });
