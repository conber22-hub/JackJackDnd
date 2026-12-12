import test from 'node:test';
import assert from 'node:assert/strict';
import { momentSVG, MOMENT_ART_IDS } from '../src/engine/moment-art.js';
import { MOMENTS } from '../src/data/wander.js';

test('every roadside scene is painted, before and after each choice', () => {
  for (const m of MOMENTS){
    assert.ok(MOMENT_ART_IDS.includes(m.id), m.id);
    const before = momentSVG(m.id);
    assert.match(before, /^<svg[^>]+viewBox="0 0 640 240"/);
    const after = new Set(m.options.map(o => momentSVG(m.id, { k:o.k })));
    for (const s of after) assert.match(s, /<\/svg>$/);
    assert.ok(after.size >= 2, `${m.id}: the choices leave different pictures`);
    assert.ok([...after].some(s => s !== before), `${m.id}: a choice changes the scene`);
  }
});

test('the same scene is painted the same way, and an unknown one is nothing', () => {
  assert.equal(momentSVG('cart', { k:'push' }), momentSVG('cart', { k:'push' }));
  assert.equal(momentSVG('nope'), '');
  assert.match(momentSVG('pup', { w:320 }), /width="320" height="120"/);
});
