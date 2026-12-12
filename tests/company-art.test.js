import { test } from 'node:test';
import assert from 'node:assert/strict';
import { companyMessage, companySVG, frameSlots, COMPANY_MAX } from '../src/engine/company-art.js';

const pcs = n => Array.from({ length:n }, (_, i) => ({ id:'h' + i, kind:'pc', name:'Hero ' + i, cls:'Fighter 3', look:{}, hp:9, ac:16, dead:i === 1 }));

test('only the heroes go to the screen, with what the table already sees', () => {
  const m = companyMessage([...pcs(3), { id:'m', kind:'monster', name:'Wolf' }], { day:12, gaze:3 });
  assert.equal(m.t, 'company'); assert.equal(m.heroes.length, 3); assert.equal(m.day, 12);
  assert.deepEqual(Object.keys(m.heroes[0]).sort(), ['cls', 'dead', 'id', 'look', 'name']);
  assert.equal(m.heroes[1].dead, true);
  assert.equal(companyMessage(pcs(14)).heroes.length, COMPANY_MAX);
  assert.equal(companyMessage(pcs(1), { day:'x' }).day, null);
});

test('frames hang in one row up to five and two rows after, all on the wall', () => {
  for (let n = 1; n <= COMPANY_MAX; n++){
    const sl = frameSlots(n); assert.equal(sl.length, n);
    assert.equal(new Set(sl.map(s => s.y)).size, n > 5 ? 2 : 1, `rows for ${n}`);
    for (const s of sl){ assert.ok(s.x >= 40 && s.x + s.w <= 1560, `${n}: frame inside the wall`); }
    for (let i = 1; i < n; i++) if (sl[i].y === sl[i - 1].y) assert.ok(sl[i].x >= sl[i - 1].x + sl[i - 1].w, 'frames do not overlap');
  }
});

test('the painting has a frame and plate for each hero, the fallen marked, and eyes from Gaze 6', () => {
  const svg = companySVG({ heroes:companyMessage(pcs(4)).heroes, day:9, gaze:2 });
  assert.equal((svg.match(/clip-path="url\(#co\d+c\)"/g) || []).length, 4);
  assert.match(svg, /Hero 3/); assert.match(svg, /Fallen/); assert.match(svg, /Day 9 in the valley/);
  assert.doesNotMatch(svg, /#ff2a1a/); assert.match(companySVG({ heroes:[], gaze:7 }), /#ff2a1a/);
  assert.match(companySVG({ heroes:[] }), /frames are waiting/);
  assert.match(companySVG({ heroes:[{ name:'<b>x</b>', look:'bad' }] }), /&lt;b&gt;x/);
  assert.equal((svg.match(/<svg /g) || []).length, 5);   // the wall and four nested faces
});

test('the company prints on one page and is on the print shelf', async () => {
  const { companyPrintPage } = await import('../src/engine/company-art.js');
  const { PRINT_SHELF } = await import('../src/engine/print-shelf.js');
  const html = companyPrintPage(companyMessage(pcs(2)));
  assert.match(html, /Hero 0, Hero 1/); assert.equal((html.match(/aria-label="The company"/g) || []).length, 1);
  assert.ok(PRINT_SHELF.flatMap(g => g.items).some(i => i.act === 'printCompany'));
});
