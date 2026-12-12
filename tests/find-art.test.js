import test from 'node:test';
import assert from 'node:assert/strict';
import { findSVG, findKinds, itemFind, hoardFinds, FIND_KINDS, RARITY_GLOW } from '../src/engine/find-art.js';
import { LOOT } from '../src/data/loot.js';
import { MAGIC_ITEMS } from '../src/data/srd-items.js';
import { hoard } from '../src/engine/hoard.js';

const ok = svg => { assert.match(svg, /^<svg[^>]*viewBox="0 0 640 320"/); assert.ok(!/NaN|undefined|\[object|function/.test(svg), svg.slice(0, 200)); };

test('every thing on the table draws cleanly, alone and five at a time', () => {
  for (const k of FIND_KINDS) ok(findSVG([{ k }]));
  for (let i = 0; i < FIND_KINDS.length; i += 5) ok(findSVG(FIND_KINDS.slice(i, i + 5)));
  assert.equal(findSVG([]), '');
  assert.equal(findSVG([{ k:'nothing-like-it' }]), '');
});

test('a find\'s words pick what to draw, in the order they name it', () => {
  assert.deepEqual(findKinds('A potion of healing (2d4 + 2), the wax seal unbroken.').map(x => x.k), ['potion']);
  assert.equal(findKinds('A potion of healing').at(0).t, '#c01818');
  assert.deepEqual(findKinds('Bones in a burial shroud, and a copper coin on each eye (4 copper pieces).').map(x => x.k), ['bones', 'coins']);
  assert.deepEqual(findKinds('Salt — enough to draw a ring around a sleeping party.').map(x => x.k), ['sack']);
  assert.deepEqual(findKinds('Silver ore, worth 10 gp to the right buyer.').map(x => x.k), ['ore']);
  assert.deepEqual(findKinds('DM: the occupant opens its eyes.'), []);
  assert.deepEqual(findKinds('Empty. The silk lining is still warm.'), []);
});

test('most of the containers\' finds have something painted', () => {
  const lines = Object.values(LOOT).flat().map(x => x[1].replace('{coins}', '3 gold pieces')).filter(l => !l.startsWith('DM:'));
  const drawn = lines.filter(l => findKinds(l).length);
  assert.ok(drawn.length / lines.length > .75, `${drawn.length} of ${lines.length}`);
  for (const l of drawn) ok(findSVG(findKinds(l)));
});

test('magic items glow the colour of their rarity, and each kind of item has its own shape', () => {
  for (const i of MAGIC_ITEMS){ const f = itemFind(i); assert.ok(FIND_KINDS.includes(f.k), i.n); ok(findSVG([f])); }
  const ring = itemFind(MAGIC_ITEMS.find(i => /^Ring of Protection/.test(i.n)));
  assert.equal(ring.k, 'ring'); assert.equal(ring.g, 'rare'); assert.ok(findSVG([ring]).includes(RARITY_GLOW.rare));
  assert.equal(itemFind(MAGIC_ITEMS.find(i => /^Bag of Holding/.test(i.n))).k, 'bag');
  assert.equal(itemFind(MAGIC_ITEMS.find(i => /^Potions? of Healing/.test(i.n))).k, 'potion');
  assert.equal(itemFind({ n:'Longsword' }).g, undefined);
});

test('a room\'s hoard lays out its coins, its things and its art', () => {
  let s = 1; const rng = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40; i++){ const h = hoard(1 + i % 3, { level:1 + i % 12, fam:['folk', 'seep', 'barovia', 'dread'][i % 4], rng }), F = hoardFinds(h);
    assert.ok(F.length >= 1 && F.length <= 5); ok(findSVG(F)); }
  assert.deepEqual(hoardFinds(null), []);
});

test('the same find paints the same picture on every screen', () => {
  const F = findKinds('A silvered dagger wrapped in oilcloth.');
  assert.equal(findSVG(F), findSVG(JSON.parse(JSON.stringify(F))));
});
