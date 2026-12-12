import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { genDelve } from '../src/engine/generator.js';
import { mapArea, battleMapPages, battleMapOverview, battleMapPage, BATTLEMAP_CSS } from '../src/engine/battlemap-print.js';

// a 12-square-wide room with a door in its corridor, a secret door, and stairs down
function floor(){
  const W = 20, H = 20, grid = new Array(W * H).fill(0);
  for (let y = 2; y < 8; y++) for (let x = 2; x < 14; x++) grid[y * W + x] = 1;
  for (let x = 14; x < 18; x++) grid[4 * W + x] = 1;
  return { W, H, grid, name:'Test <crypt>', down:{ x:3, y:3 }, up:null,
    doors:[{ i:4 * W + 15, state:'locked' }, { i:4 * W + 16, state:'secret' }] };
}

test('the print covers the open ground with a square to spare, cut into 7 by 9 pages that name themselves', () => {
  const f = floor(), A = mapArea(f);
  assert.deepEqual([A.x0, A.y0, A.w, A.h], [1, 1, 18, 8]);
  const pages = battleMapPages(f);
  assert.deepEqual(pages.map(p => p.label), ['A1', 'B1', 'C1']);
  for (const p of pages){
    assert.match(p.svg, /width="7\.3in" height="9\.7in"/, 'one inch a square');
    assert.match(p.svg, new RegExp(`<tspan font-weight="bold">${p.label}</tspan>`));
    assert.ok(!p.svg.includes('<crypt>'));
  }
});

test('doors print, secret ones never; stairs print where they are; empty pages are skipped', () => {
  const pages = battleMapPages(floor());
  const all = pages.map(p => p.svg).join('');
  assert.equal((all.match(/<rect [^>]*fill="#ffffff" stroke="#111" stroke-width="5"\/>/g) || []).length, 1, 'one door drawn: the locked one, not the secret one');
  assert.equal((all.match(/<circle cx="[\d.]+" cy="[\d.]+" r="7" fill="#111"\/>/g) || []).length, 1, 'the locked door has its lock');
  assert.match(all, />down</);
  const sparse = { W:30, H:30, grid:new Array(900).fill(0), name:'x' };
  sparse.grid[0] = 1; sparse.grid[29 * 30 + 29] = 1;
  const p = battleMapPages(sparse);
  assert.ok(p.length < Math.ceil(30 / 7) * Math.ceil(30 / 9), 'pages with no ground are left out');
});

test('with what the party has seen, only that is printed; nothing seen prints nothing', () => {
  const f = floor(), seen = new Set();
  for (let y = 2; y < 8; y++) for (let x = 2; x < 6; x++) seen.add(y * 20 + x);
  assert.equal(battleMapPages(f, { seen }).length, 1);
  assert.equal(battleMapPages(f, { seen:new Set() }).length, 0);
  assert.equal(battleMapPage(f, { seen:new Set() }), '');
});

test('a real floor prints, with a first sheet showing how its pages go together', () => {
  const f = genDelve({ seed:'bm-1', template:'crypt', floors:1, size:40 })[0];
  const pages = battleMapPages(f), ov = battleMapOverview(f);
  assert.ok(pages.length > 3);
  for (const p of pages) assert.ok(ov.includes(`>${p.label}</text>`), p.label);
  assert.match(ov, new RegExp(`how the ${pages.length} pages go together`));
  const page = battleMapPage(f);
  assert.ok(page.startsWith('<svg') && page.includes('Print at 100%'));
  assert.match(BATTLEMAP_CSS, /@page\{size:letter portrait/);
});

test('the Maps tab prints the whole floor or only what they have seen', () => {
  const panels = fs.readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /data-act="printMap" data-k="all"/);
  assert.match(panels, /data-act="printMap" data-k="seen"/);
  const events = fs.readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8');
  assert.match(events, /case 'printMap': printBattleMap\(k === 'seen' \? 'seen' : 'all'\); break;/);
  const game = fs.readFileSync(new URL('../src/game/standees.js', import.meta.url), 'utf8');
  assert.match(game, /state\.explored\?\.\[ui\.floor\]/);
});
