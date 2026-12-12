import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trapCardsPage, trapCardHTML, trapExtras, TRAPCARD_CSS } from '../src/engine/trap-cards.js';
import { TRAP_KINDS } from '../src/data/rooms.js';

test('a trap card gives the DCs, the save, the damage and the words to read', () => {
  const html = trapCardHTML('spore', TRAP_KINDS.spore);
  assert.match(html, /Spore Vent/);
  assert.match(html, /Spot it: DC 13/);
  assert.match(html, /DC 13 Constitution/);
  assert.match(html, /2d8 poison, half on a save/);
  assert.match(html, /On a fail<\/dt><dd>poisoned/);
  assert.match(html, /every square next to it/);
  assert.match(html, /Disarm: DC 13/);
  assert.equal((html.match(/<svg class="tp"/g) || []).length, 2);
  const bell = trapCardHTML('bell', TRAP_KINDS.bell);
  assert.match(bell, /Save<\/dt><dd>None/);
  assert.ok(!/half on a save/.test(bell));
  assert.deepEqual(trapExtras(TRAP_KINDS.pit), ['a hero who fails drops to the floor below']);
  assert.match(trapExtras(TRAP_KINDS.bell).join(), /Gaze rises/);
});

test('every trap gets a card, four to a page', () => {
  const html = trapCardsPage(TRAP_KINDS), n = Object.keys(TRAP_KINDS).length;
  assert.equal((html.match(/class="tc"/g) || []).length, n);
  assert.equal((html.match(/class="pg"/g) || []).length, Math.ceil(n / 4));
  assert.match(TRAPCARD_CSS, /@media print\{\.intro\{display:none\}\}/);
});
