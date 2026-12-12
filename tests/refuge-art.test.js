import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { refugeSVG, REFUGE_ART_KINDS, REFUGE_STAGES } from '../src/engine/refuge-art.js';
import { REFUGES } from '../src/data/hidden-refuges.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every kind of hidden refuge is painted in each of its three states', () => {
  assert.deepEqual([...REFUGE_ART_KINDS].sort(), Object.keys(REFUGES).sort());
  for (const k of REFUGE_ART_KINDS){
    const seen = new Set();
    for (const st of REFUGE_STAGES){
      const svg = refugeSVG(k, st);
      assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
      assert.ok(svg.includes(`(${k}): ${st}`));
      assert.equal(/>Found</.test(svg), st === 'found');
      seen.add(svg.replace(/rf\d+_/g, ''));
    }
    assert.equal(seen.size, 3, `${k}: three different pictures`);
  }
  assert.match(refugeSVG('nowhere', 'odd'), /\(road\): hidden/);
});

test('the refuge cards carry their picture, kept small on the card', () => {
  const src = readFileSync(new URL('../src/game/refuges.js', import.meta.url), 'utf8');
  for (const st of ['hidden', 'found', 'inside']) assert.ok(src.includes(`refuge:{ k:s.kind, s:'${st}' }`));
  assert.equal((src.match(/refuge:\{ k:s\.kind/g) || []).length, 4);
  assert.deepEqual(artFields({ refuge:{ k:'cave', s:'gone' } }), { refuge:{ k:'cave', s:'hidden' } });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /refugeSVG\(c\.refuge\.k, c\.refuge\.s/);
});
