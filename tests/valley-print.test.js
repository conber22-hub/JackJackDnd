import { test } from 'node:test';
import assert from 'node:assert/strict';
import { valleyPosterSVG, valleyPrintPage, shownPlaces, VALLEY_PRINT_CSS } from '../src/engine/valley-print.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';

test("the DM's map names every place and the castle", () => {
  const svg = valleyPosterSVG({ at:'vallaki' });
  assert.match(svg, /^<svg[^>]*viewBox="0 0 100 64"/);
  for (const p of VALLEY_PLACES) assert.ok(svg.includes(p.name.replace(/^The /, '').replace(/'/g, "'")), p.name);
  assert.match(svg, /Castle Ravenloft/);
  assert.match(svg, /stroke="#8a1010"/, 'where the party is, ringed in red');
  assert.match(svg, /stroke-dasharray="\.9 \.55"/, 'paths dashed');
});

test("the players' map shows only where they have been, and question marks next door", () => {
  const visited = ['mists', 'gates', 'village'];
  const { places, known } = shownPlaces(visited, true);
  assert.ok(places.has('crossroads') && !known.has('crossroads'));
  const svg = valleyPosterSVG({ player:true, visited, at:'village' });
  assert.match(svg, /Village of Barovia/);
  assert.doesNotMatch(svg, /Vallaki|Krezk|Argynvostholt/);
  assert.match(svg, />\?<\/text>/);
  assert.match(svg, /Castle Ravenloft/, 'everyone can see the castle');
  assert.match(svg, /as far as we have walked it/);
});

test('it prints on one page, or as a four-page poster', () => {
  const one = valleyPrintPage({ at:'village' });
  assert.equal((one.match(/class="pg"/g) || []).length, 1);
  const poster = valleyPrintPage({ at:'village' }, { poster:true });
  assert.equal((poster.match(/class="pg"/g) || []).length, 5);
  assert.match(poster, /viewBox="48 30.5 52 33.5"/);
  assert.match(VALLEY_PRINT_CSS, /letter landscape/);
});
