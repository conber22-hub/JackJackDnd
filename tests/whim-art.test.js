import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { whimSVG, WHIM_SCENES, WHIM_DICE } from '../src/engine/whim-art.js';
import { WHIM_STEPS, DEFAULT_WHIM_TABLE } from '../src/data/tables.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every row of the Whim Die table is painted, behind the die it rolled', () => {
  assert.deepEqual(WHIM_DICE, WHIM_STEPS);
  const names = DEFAULT_WHIM_TABLE.split('\n').filter(l => /^\d\d \|/.test(l)).map(l => l.split('|')[1].trim());
  assert.deepEqual(names, WHIM_SCENES);
  const seen = new Set();
  WHIM_SCENES.forEach((nm, i) => {
    const svg = whimSVG({ d:12, r:i + 1, n:nm });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined/.test(svg), nm);
    assert.match(svg, new RegExp(`>${i + 1}</text>`));
    seen.add(svg.replace(/wm\d+_/g, ''));
  });
  assert.equal(seen.size, WHIM_SCENES.length);
  for (const d of WHIM_DICE) assert.match(whimSVG({ d, r:1, n:'A Raven' }), new RegExp(`>d${d}</text>`));
  assert.match(whimSVG({ d:8, r:3, n:'A row the DM wrote <b>' }), /A row the DM wrote b/);
});

test('a roll of the Whim Die carries its picture, and it survives the Chronicle', () => {
  assert.match(readFileSync(new URL('../src/game/whim.js', import.meta.url), 'utf8'), /whim:\{ d:die, r, n:String\(row\.name \|\| ''\) \}/);
  assert.deepEqual(artFields({ whim:{ d:10, r:99, n:'Bats' } }), { whim:{ d:10, r:12, n:'Bats' } });
  assert.equal(artFields({ whim:{ d:7, r:1 } }), null);
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /includes\(c\.whim\.d\) \? whimSVG/);
});

test('the court\'s cards and the Count\'s eyes show the court member\'s face', () => {
  const court = readFileSync(new URL('../src/game/court.js', import.meta.url), 'utf8'), folk = readFileSync(new URL('../src/game/folk.js', import.meta.url), 'utf8');
  assert.match(court, /nem:courtFields\(m\), title:`\$\{m\.name\} will not fall`/);
  assert.match(court, /nem:courtFields\(m\), title:r\.stays/);
  assert.match(folk, /nem:courtFields\(first\)/);
});
