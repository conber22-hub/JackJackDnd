import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dinnerPages, placeCard, coverCard, coverSVG, crestSVG, DINNER_CSS } from '../src/engine/dinner-print.js';
import { dinnerCourses } from '../src/engine/bonds.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test("the Count's table: a place for every hero, Ireena and the empty chair", () => {
  const heroes = ['Ilsa', 'Tomas', 'Kestrel', 'Mara'];
  const html = dinnerPages({ heroes, courses:[{ name:'Ilsa', home:'Rye bread after rain' }] });
  assert.equal((html.match(/class="tent"/g) || []).length, 6);
  assert.ok(html.includes('Ireena') && html.includes('a place laid for no one he will name'));
  assert.equal((html.match(/class="cv"/g) || []).length, 4, 'a cover for every hero');
  assert.ok(html.includes('Rye bread after rain'));
  assert.equal((html.match(/class="lines"/g) || []).length, 3, 'lines to write in where nothing was written');
  assert.equal((html.match(/class="pg"/g) || []).length, 3);
  assert.equal((html.match(/class="half back"/g) || []).length, 6, 'every tent has its upside-down back');
});

test("the Count's table: works from the bonds as written, and escapes", () => {
  const courses = dinnerCourses(['A', 'B'], { A:{ home:'Salt <and> smoke' } });
  const html = dinnerPages({ heroes:['A', 'B'], courses });
  assert.ok(html.includes('Salt &lt;and&gt; smoke'));
  assert.ok(placeCard('<x>').includes('&lt;x&gt;'));
  assert.ok(coverCard({ name:'B', home:'' }).includes('class="lines"'));
  assert.equal((dinnerPages({ heroes:[], courses:[], guest:'' }).match(/class="tent"/g) || []).length, 1, 'even with no heroes the empty chair is laid');
});

test("the Count's table: the art and the shelf", () => {
  const a = coverSVG({ seed:3 }), b = coverSVG({ seed:4 });
  assert.ok(a.startsWith('<svg') && a !== b);
  assert.ok(!/x2="1"/.test(a) && a.includes('gradientUnits="userSpaceOnUse"'), 'user-space gradients so print engines keep them');
  assert.ok(crestSVG().includes("The Count's crest"));
  assert.match(DINNER_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printDinner')));
});
