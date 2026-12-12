import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { journeyRoute, routeOverlay, valleyPosterSVG, roadSub } from '../src/engine/valley-print.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';

const [A, B, C] = VALLEY_PLACES.map(p => p.id);
test('the road follows the days, folding days spent in one place into one stop', () => {
  const r = journeyRoute({ 1:A, 2:A, 3:B, 5:C, 4:B, 6:'nowhere', x:A });
  assert.deepEqual(r, [{ day:1, id:A }, { day:3, id:B }, { day:5, id:C }]);
});

test('before the valley kept days, the order places were first reached stands in', () => {
  assert.deepEqual(journeyRoute({}, [A, B, 'nowhere', C]), [{ day:null, id:A }, { day:null, id:B }, { day:null, id:C }]);
  assert.deepEqual(journeyRoute({ 2:B }, [A, B]), [{ day:null, id:A }, { day:null, id:B }]);
});

test('the overlay draws a stretch and boot prints for each leg, and a wax dot for each stop', () => {
  const s = routeOverlay([{ day:1, id:A }, { day:3, id:B }, { day:5, id:C }]);
  assert.equal((s.match(/stroke-dasharray="1.1 .6"/g) || []).length, 2);
  assert.equal((s.match(/<ellipse/g) || []).length, 4);
  assert.match(s, />3<\/text>/); assert.doesNotMatch(s, /NaN|undefined/);
  assert.equal(routeOverlay([{ day:1, id:A }]), '');
});

test('the players\' map with the road shows no place they have not heard of', () => {
  const svg = valleyPosterSVG({ visited:[A, B], at:B, player:true, route:[{ day:1, id:A }, { day:2, id:B }], title:'The road so far', sub:roadSub({ day:2 }) });
  assert.match(svg, /The road so far/); assert.match(svg, /2 days in the valley, and counting/); assert.match(svg, /class="route"/);
  assert.equal(roadSub({}), '1 day in the valley, and counting');
});

test('the Valley tab offers it, the TV draws it and it is on the print shelf', () => {
  const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.match(read('../src/ui/valley.js'), /data-act="ntRoad"/);
  assert.match(read('../src/ui/screen.js'), /case 'road'/);
  assert.match(read('../src/engine/print-shelf.js'), /act:'printValley', k:'route'/);
});
