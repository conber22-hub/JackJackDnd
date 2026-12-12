import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { burstSVG, BURST_TYPES } from '../src/engine/burst-art.js';
import { DAMAGE_TYPES } from '../src/engine/defenses.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('a blast is painted for every kind of damage, with its reach and the ones it caught', () => {
  assert.deepEqual([...BURST_TYPES].sort(), [...DAMAGE_TYPES].sort());
  const seen = new Set();
  for (const ty of BURST_TYPES){
    const svg = burstSVG({ ty, ft:20, n:3, s:1 });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined/.test(svg), ty);
    assert.match(svg, />20 ft\.</); assert.match(svg, /3 caught, 1 saved/);
    seen.add(svg.replace(/bu\d+_/g, ''));
  }
  assert.equal(seen.size, BURST_TYPES.length);
  assert.match(burstSVG({ ty:'mystery', ft:10, n:0 }), /No one close enough/);
  const many = burstSVG({ ty:'fire', ft:30, n:40, s:2 });
  assert.equal((many.match(/<g transform="translate\(/g) || []).length, 8);   // (eight figures at most round the edge)
});

test('area effects and saves asked of the party carry their pictures', () => {
  const src = readFileSync(new URL('../src/game/combat.js', import.meta.url), 'utf8');
  assert.match(src, /burst:\{ ty:String\(type \|\| ''\), ft:\+rad \* 5, n:targets\.length, s:savedN \}/);
  assert.match(src, /check:\{ id:`save:\$\{ab\[0\]\.toUpperCase\(\)\}\$\{ab\.slice\(1\)\}`/);
  assert.deepEqual(artFields({ burst:{ ty:'Fire', ft:20.5, n:3, s:1 } }), { burst:{ ty:'fire', ft:20, n:3, s:1 } });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /c\.burst && typeof c\.burst === 'object' \? burstSVG/);
});
