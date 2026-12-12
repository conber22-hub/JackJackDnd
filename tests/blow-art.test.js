import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blowSVG, blowKind, BLOW_KINDS, BLOW_OUTCOMES } from '../src/engine/blow-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('what struck is read from the attack or weapon name, then from its damage', () => {
  const cases = { Longsword:'sword', Greataxe:'axe', Warhammer:'hammer', Mace:'hammer', Dagger:'dagger', Shortbow:'arrow', 'Light Crossbow':'arrow',
    Spear:'spear', Glaive:'spear', Bite:'bite', Claws:'claw', Slam:'fist', 'Unarmed Strike':'fist', Scimitar:'sword', Quarterstaff:'hammer' };
  for (const [n, k] of Object.entries(cases)) assert.equal(blowKind(n), k, n);
  assert.equal(blowKind('Rend', 'slashing'), 'sword');
  assert.equal(blowKind('Something', 'piercing'), 'spear');
  assert.equal(blowKind('Grave Touch', 'necrotic'), 'bolt');
  assert.equal(blowKind('Longsword', 'fire', true), 'bolt');
});
test('every kind and every outcome paints a whole medallion, the same each time', () => {
  for (const w of BLOW_KINDS) for (const o of BLOW_OUTCOMES) for (const t of ['slashing', 'fire', 'necrotic', '']){
    const a = blowSVG({ w, t, o }, { w:96 });
    assert.match(a, /^<svg[\s\S]*<\/svg>$/); assert.ok(!/NaN|undefined/.test(a), `${w} ${o} ${t}`);
    assert.equal(a, blowSVG({ w, t, o }, { w:96 }));
  }
  assert.match(blowSVG({ w:'sword', o:'crit' }), /gold\)/);
  assert.match(blowSVG({ w:'sword', o:'block' }), /M0 -50 L44 -36/);
  assert.match(blowSVG({ w:'nope', o:'nope' }), /aria-label="sword, hit"/);
});
test('the Chronicle keeps the blow', () => {
  assert.deepEqual(artFields({ blow:{ w:'axe', t:'slashing', o:'crit' } }), { blow:{ w:'axe', t:'slashing', o:'crit' } });
});
