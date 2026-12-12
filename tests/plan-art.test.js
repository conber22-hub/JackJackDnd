import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { planSVG, planBits, planOpen } from '../src/engine/plan-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('a floor packs into hex and back, four cells a character', () => {
  const n = 10, grid = Array.from({ length:n * n }, (_, i) => (i * 7) % 3 === 0 ? 1 : 0);
  const b = planBits(grid, n);
  assert.equal(b.length, Math.ceil(n * n / 4));
  assert.match(b, /^[0-9a-f]+$/);
  const back = planOpen(b, n);
  for (let i = 0; i < n * n; i++) assert.equal(back[i], grid[i] > 0 ? 1 : 0);
});

test('the chart draws the open ground, the hatched rock, the stairs and the name', () => {
  const n = 12, grid = Array.from({ length:n * n }, (_, i) => { const x = i % n, y = (i / n) | 0; return x > 2 && x < 9 && y > 2 && y < 9 ? 1 : 0; });
  const svg = planSVG({ n, b:planBits(grid, n), c:['#222222', '#333333', '#8a5a2a'], u:[4, 4], d:[7, 7], name:'The Crypt <b>' });
  assert.match(svg, /^<svg /); assert.match(svg, /<\/svg>$/);
  assert.match(svg, /The Crypt b/);
  assert.ok(!svg.includes('<b>'));
  assert.equal((svg.match(/<circle r="[0-9.]+" fill="#f1e3c0"/g) || []).length, 2);   // up and down
  assert.ok(!/NaN|undefined/.test(svg));
  assert.ok(planSVG({}).startsWith('<svg'));   // nothing given: an empty chart, not a crash
});

test('a plan survives the card sanitizer only when it is well formed', () => {
  const good = artFields({ plan:{ n:8, b:'ff00ff00ff00ff00', c:['#101010', 'red', '#202020'], u:[1, 1], d:[9, 9], name:'X<y>' } });
  assert.equal(good.plan.n, 8); assert.deepEqual(good.plan.u, [1, 1]); assert.equal(good.plan.d, null);
  assert.deepEqual(good.plan.c, ['#101010', '', '#202020']); assert.equal(good.plan.name, 'Xy');
  assert.equal(artFields({ plan:{ n:8, b:'zz' } })?.plan, undefined);
  assert.equal(artFields({ plan:{ n:8, b:'f'.repeat(17) } })?.plan, undefined);
  assert.equal(artFields({ plan:{ n:200, b:'f' } })?.plan, undefined);
});

test('the imported map card carries its chart, and the TV intro sits on the narration frame', () => {
  assert.match(readFileSync('src/game/build.js', 'utf8'), /plan \? \{ plan \}/);
  assert.match(readFileSync('src/ui/hud.js', 'utf8'), /planSVG\(c\.plan/);
  const sc = readFileSync('src/ui/screen.js', 'utf8');
  assert.match(sc, /sc-frame">\$\{narrFrameSVG\(\{ gaze:state\?\.dread \|\| 1, seed:String\(m\.name/);
});

test('the party\'s own chart shows only what they saw, and stairs only if seen', async () => {
  const { drawnPlan } = await import('../src/engine/plan-art.js');
  const n = 10, grid = Array(n * n).fill(1), f = { W:n, H:n, grid, name:'Below', up:{ x:1, y:1 }, down:{ x:8, y:8 } };
  const seen = new Set(Array.from({ length:30 }, (_, i) => i));   // the first three rows
  const p = drawnPlan(f, seen);
  assert.equal(p.cells, 30); assert.deepEqual(p.u, [1, 1]); assert.equal(p.d, null);
  const open = planOpen(p.b, n);
  assert.equal(open[25], 1); assert.equal(open[55], 0);
  assert.equal(drawnPlan(f, new Set([1, 2, 3])), null);   // almost nothing seen: no chart
  assert.equal(drawnPlan({ ...f, W:10, H:12 }, seen), null);
});

test('going down the first time hands the party the chart of the floor they left', () => {
  const src = readFileSync('src/game/actions.js', 'utf8');
  assert.match(src, /if \(dir === 'down'\) chartLeft\(from, t\)/);
  assert.match(src, /f\.charted = true/);
  assert.match(src, /\['journey', 'trail'\]\.includes\(state\.meta\.template\)/);
});

test('a drawn chart leaves the edge onto unseen ground unwalled, and the sanitizer keeps its known rock', async () => {
  const { drawnPlan } = await import('../src/engine/plan-art.js');
  const n = 10, grid = Array.from({ length:n * n }, (_, i) => (i % n) === 0 ? 0 : 1), f = { W:n, H:n, grid, name:'Edge' };
  const p = drawnPlan(f, new Set(Array.from({ length:30 }, (_, i) => i)));
  assert.match(p.k, /^[0-9a-f]+$/);
  const full = planSVG({ n, b:p.b }), drawn = planSVG({ n, b:p.b, k:p.k });
  assert.ok(drawn.length < full.length);   // fewer walls and less hatching than the same ground fully known
  assert.equal(artFields({ plan:{ n, b:p.b, k:p.k } }).plan.k, p.k);
  assert.equal(artFields({ plan:{ n, b:p.b, k:'nope' } }).plan.k, undefined);
});

test('the DM can put the party\'s own map of a floor on the TV', () => {
  const night = readFileSync('src/game/night.js', 'utf8'), sc = readFileSync('src/ui/screen.js', 'utf8');
  assert.match(night, /export function showChart\(\)/);
  assert.match(night, /drawnPlan\(f, state\.explored\[ui\.floor\]/);
  assert.match(sc, /case 'chart':/);
  assert.match(sc, /planSVG\(m\.plan, \{ w:1600 \}\)/);
  assert.match(readFileSync('src/ui/panels.js', 'utf8'), /data-act="ntChart"/);
  assert.match(readFileSync('src/ui/events.js', 'utf8'), /case 'ntChart': showChart\(\)/);
});
