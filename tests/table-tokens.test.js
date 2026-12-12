import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conditionRing, initiativeTent, tableTokensPage, RING_KINDS, TOKENS_CSS } from '../src/engine/table-tokens.js';
import { SEAL_KINDS } from '../src/engine/cond-seals.js';

const dims = s => s.match(/width="([\d.]+)mm" height="([\d.]+)mm"/).slice(1).map(Number);

test('a condition ring fits over a one-inch base: 34 mm across, a 25.6 mm hole to cut out, its name round it', () => {
  const s = conditionRing('prone');
  assert.equal(dims(s)[0], 36);
  assert.match(s, /<circle r="128"[^>]*stroke-dasharray/, 'the dashed hole, wider than a 25 mm base');
  assert.match(s, /<textPath[^>]*>PRONE<\/textPath>/);
  assert.equal((s.match(/<svg/g) || []).length, 1, 'the seal is drawn inside, no nested svg');
  assert.match(s, /fill="#c9a46a"/, 'in the condition\'s colour');
  assert.equal(conditionRing('made up'), '');
});

test('every ring kind is a sealed condition, and concentration has its ring', () => {
  for (const k of RING_KINDS) assert.ok(SEAL_KINDS.includes(k), k);
  assert.match(conditionRing('concentration'), /#7aa8e8/);
});

test('an initiative tent folds into two faces: the players\' side with the roll box, the DM\'s with armour and hit points', () => {
  const s = initiativeTent({ kind:'monster', bid:'zombie', name:'Zombie', ac:8, maxHp:22 });
  assert.deepEqual(dims(s), [80, 64]);
  assert.equal((s.match(/>Zombie</g) || []).length, 2);
  assert.match(s, />Initiative</); assert.match(s, />AC</); assert.match(s, />HP</);
  assert.match(s, />8</); assert.match(s, />22</);
  assert.match(s, /rotate\(180/);
  const hero = initiativeTent({ kind:'pc', name:'Ilse', id:'h1' });
  assert.match(hero, /Ilse/); assert.doesNotMatch(hero, />undefined</);
});

test('the page prints copies of each ring and a tent for each figure', () => {
  const p = tableTokensPage([{ kind:'pc', name:'Ilse', id:'h1' }, { kind:'monster', bid:'zombie', name:'Zombie' }], { copies:2 });
  assert.equal((p.match(/class="ttk ring"/g) || []).length, RING_KINDS.length * 2);
  assert.equal((p.match(/class="ttk tent"/g) || []).length, 2);
  assert.doesNotMatch(tableTokensPage([]), /Initiative tents/);
  assert.match(TOKENS_CSS, /print-color-adjust/);
});

test('the Tokens tab prints them, and the print window is wired', async () => {
  const fs = await import('node:fs');
  assert.match(fs.readFileSync('src/ui/panels.js', 'utf8'), /data-act="printTokens"/);
  assert.match(fs.readFileSync('src/ui/events.js', 'utf8'), /case 'printTokens': printTableTokens\(\)/);
  assert.match(fs.readFileSync('src/game/standees.js', 'utf8'), /export function printTableTokens/);
});
