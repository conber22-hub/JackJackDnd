import test from 'node:test';
import assert from 'node:assert/strict';
import { gearName, gearLine, gearFor, validateGearWords } from '../src/engine/gear-words.js';
import { GEAR_WORDS } from '../src/data/gear-words.js';
import { SRD_WEAPONS, ARMOR_ITEMS } from '../src/data/srd-items.js';
import { CALLINGS } from '../src/data/callings.js';

const items = [...SRD_WEAPONS, ...ARMOR_ITEMS].map(({ n }) => n);
const excluded = /\b(?:Master Chief|Covenant|Cortana|Spartan|Sangheili|Unggoy|Jiralhanae|Gravemind|Forerunner|UNSC|ODST|Warthog|Pelican|Needler|Halo|Flood|Arbiter|Guilty Spark|Mjolnir|MA5|Magnum|Battle Rifle|Energy Sword)\b/i;

test('the gear catalogue covers exactly the Callings', () => {
  assert.deepEqual(Object.keys(GEAR_WORDS).sort(), Object.keys(CALLINGS).sort());
  assert.deepEqual(validateGearWords(), []);
});

for (const id of Object.keys(CALLINGS)) {
  test(id + ' has original words for every item in catalogue order', () => {
    const words = GEAR_WORDS[id];
    assert.deepEqual(new Set(Object.keys(words)), new Set(items));
    const names = new Set();
    const expected = items.map((item, index) => {
      const { n, line } = words[item];
      assert.deepEqual(Object.keys(words[item]).sort(), ['line', 'n']);
      assert.ok(n.trim() && n.length < 32, n);
      assert.ok(line.trim() && line.length < 90, line);
      assert.ok(!n.toLowerCase().includes(item.toLowerCase()), n);
      assert.doesNotMatch(n, excluded);
      assert.doesNotMatch(line, excluded);
      names.add(n.toLowerCase());
      assert.equal(gearName(item, id), n);
      assert.equal(gearLine(item, id), line);
      return { item, n, line, kind: index < SRD_WEAPONS.length ? 'weapon' : 'armor' };
    });
    assert.equal(names.size, items.length);
    assert.deepEqual(gearFor(id), expected);
  });
}

test('Classic heroes, custom items and malformed keys have safe fallbacks', () => {
  for (const key of [null, {}, undefined, 'constructor', '__proto__', 'unlisted']) {
    assert.equal(gearName('Longsword', key), 'Longsword');
    assert.equal(gearLine('Longsword', key), '');
    assert.deepEqual(gearFor(key), []);
    assert.equal(gearName(key, 'vanguard'), key);
    assert.equal(gearLine(key, 'vanguard'), '');
  }
});
