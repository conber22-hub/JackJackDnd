import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { worldSVG, WORLD_ART } from '../src/engine/world-art.js';
import { TEMPLATES, THEMES } from '../src/data/themes.js';

test('every map template has its own painted banner', () => {
  for (const t of TEMPLATES){
    assert.ok(WORLD_ART.includes(t.id), `${t.id} has no skyline`);
    const th = THEMES.find(x => x.id === t.floors[0]?.theme) || THEMES[0];
    const s = worldSVG(t.id, { c:[th.floor, th.wall, th.trim, th.mist] });
    assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s), t.id);
  }
  assert.match(worldSVG('someone-elses', {}), /^<svg/);   // (a template added later gets blank stone)
});
test('the threshold\'s world picker shows them', () => {
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /worldSVG\(t\.id, \{ c:\[th\.floor, th\.wall, th\.trim, th\.mist\] \}\)/);
});
