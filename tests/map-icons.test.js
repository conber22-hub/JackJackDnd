import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mapIcon, MAP_ICONS, ICON_KINDS } from '../src/engine/map-icons.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';

test('every kind of place on the valley map has an ink icon', () => {
  for (const p of VALLEY_PLACES) assert.ok(MAP_ICONS[p.kind], `no icon for ${p.kind} (${p.id})`);
});
test('icons are closed SVG groups with no holes, and cut lines take the dark ink', () => {
  for (const k of ICON_KINDS){
    const s = mapIcon(k, { ink:'#fff', cut:'#000' });
    assert.match(s, /^<g class="vicon" transform="scale\(0\.25\)"/);
    assert.ok(s.endsWith('</g>'));
    assert.ok(!/NaN|undefined|class="(cut|win)"/.test(s), k);
  }
  assert.ok(mapIcon('coffin', { cut:'#123456' }).includes('stroke="#123456"'));
});
test('an unknown kind still gets a mark, not nothing', () => {
  assert.match(mapIcon('nowhere'), /<circle/);
});
