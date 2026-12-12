import test from 'node:test';
import assert from 'node:assert/strict';
import { wagonSVG, wagonPic, WAGON_FRAMES, WAGON_EVENTS } from '../src/engine/wagon-art.js';
import { PARTS } from '../src/data/crafting.js';
import { FITTINGS } from '../src/data/wagons.js';

test('wagon art: every frame, team and trouble on the road paints clean', () => {
  const frames = PARTS.filter(p => p.slot === 'frame' && p.kinds.includes('wagon')).map(p => p.id);
  assert.deepEqual([...frames].sort(), [...WAGON_FRAMES].sort());
  const fits = FITTINGS.map(x => x.id);
  for (const frame of WAGON_FRAMES) for (const team of ['no-team', 'pony', 'draft-horse', 'oxen']) for (const event of ['', ...WAGON_EVENTS]){
    const s = wagonSVG({ frame, team, wheels:'iron-wheels', cover:'canvas', armour:'iron-bands', fittings:fits }, { event, dmg:.7, secret:true });
    assert.match(s, /^<svg [^>]*viewBox="0 0 640 300"/);
    assert.ok(!/NaN|undefined/.test(s), `${frame} ${team} ${event}`);
  }
});

test('wagon art: the hidden compartment shows only for the DM, and the fittings change the picture', () => {
  const p = { frame:'wagon', team:'oxen', fittings:['hidden-compartment'] };
  assert.equal(wagonSVG(p), wagonSVG({ frame:'wagon', team:'oxen' }), 'hidden from the table');
  assert.notEqual(wagonSVG(p, { secret:true }), wagonSVG(p));
  assert.notEqual(wagonSVG({ frame:'cart', team:'pony', fittings:['salt-barrels'] }), wagonSVG({ frame:'cart', team:'pony' }));
  assert.ok(!wagonSVG({ frame:'"><script>', fittings:['<b>'] }).includes('<script>'));
});

test('wagon art: a built wagon gives its picture fields, damage as a fraction', () => {
  const pic = wagonPic({ hp:40, damage:10, fittings:['lockbox'], design:{ parts:{ frame:'covered-wagon', team:'oxen', wheels:'iron-wheels' } } }, 'mists');
  assert.equal(pic.p.frame, 'covered-wagon'); assert.equal(pic.d, .25); assert.equal(pic.e, 'mists'); assert.deepEqual(pic.p.fittings, ['lockbox']);
  assert.equal(wagonPic(null), null);
});
