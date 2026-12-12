import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creatureSVG, CREATURE_SHAPES } from '../src/engine/creature-art.js';
import { BESTIARY } from '../src/data/bestiary.js';
import { BAROVIA } from '../src/data/bestiary-barovia.js';
import { SRD_MONSTERS } from '../src/data/srd-monsters.js';

const ALL = [...BESTIARY, ...BAROVIA];

test('every shape a creature can take has its own figure', () => {
  for (const b of [...ALL, ...SRD_MONSTERS]) if (b.shape && !['pc', 'npc'].includes(b.shape)) assert.ok(CREATURE_SHAPES.includes(b.shape), `no figure for the ${b.shape} shape (${b.id})`);
});
test('every creature paints as a well-formed plate with its name, the same every time', () => {
  for (const b of [...ALL, ...SRD_MONSTERS]){
    const s = creatureSVG(b);
    assert.match(s, /^<svg [^>]*viewBox="0 0 640 480"/);
    assert.ok(s.trim().endsWith('</svg>'));
    assert.ok(!/NaN|undefined|Infinity/.test(s), `${b.id} has a hole in it`);
    assert.equal(s, creatureSVG(b), `${b.id} changes between draws`);
    const nm = String(b.name).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    assert.ok(s.includes(nm), `${b.id} nameplate`);
  }
});
test('a plate sent to the players carries no challenge rating, and odd or missing fields still paint', () => {
  const b = BAROVIA.find(x => x.id === 'vampire');
  assert.ok(creatureSVG(b).includes('CHALLENGE'));
  assert.ok(!creatureSVG({ ...b, cr:undefined }).includes('CHALLENGE'));
  for (const odd of [{}, { name:'Thing', shape:'nope', color:'red', eye:'', size:9 }, null]) assert.ok(!/NaN|undefined/.test(creatureSVG(odd)));
});
test('ids differ between creatures and sizes, so a page can hold many plates', () => {
  const ids = new Set(ALL.map(b => creatureSVG(b).match(/id="(cr[^"]+?)sky"/)[1]));
  assert.equal(ids.size, new Set(ALL.map(b => b.id)).size);
  const b = ALL[0];
  assert.notEqual(creatureSVG(b, { w:480 }).match(/id="(cr[^"]+?)sky"/)[1], creatureSVG(b).match(/id="(cr[^"]+?)sky"/)[1]);
});
test('a badge for the TV turn order: cropped, no nameplate, no filters it cannot find', async () => {
  const { creatureBadgeSVG } = await import('../src/engine/creature-art.js');
  for (const b of ALL){
    const s = creatureBadgeSVG(b);
    assert.ok(!s.includes('<text'), `${b.id} badge has text`);
    assert.ok(!/filter="url/.test(s), `${b.id} badge points at a filter`);
    assert.match(s, /viewBox="\d+ \d+ \d+ \d+" preserveAspectRatio="xMidYMid slice"/);
    assert.equal(s, creatureBadgeSVG(b));
  }
});
