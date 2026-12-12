import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { dmScreenPage, gazeEffects, SCREEN_CSS } from '../src/engine/dm-screen-print.js';
import { SCREEN_CONDITIONS, SCREEN_DCS, SCREEN_ACTIONS } from '../src/data/dm-screen.js';
import { SEAL_KINDS } from '../src/engine/cond-seals.js';
import { DREAD } from '../src/data/dread.js';

test('every condition on the screen has its painted seal and a line', () => {
  for (const [n, t] of SCREEN_CONDITIONS){ assert.ok(SEAL_KINDS.includes(n), n); assert.ok(t.length > 20 && t.length < 260, n); }
  const p = dmScreenPage();
  assert.equal((p.match(/class="cseal"/g) || []).length, SCREEN_CONDITIONS.length);
});

test('the Gaze column reads its numbers from the Gaze itself', () => {
  assert.equal(gazeEffects(DREAD[1]), 'nothing in a fight yet');
  assert.match(gazeEffects(DREAD[8]), new RegExp(`heal ${DREAD[8].regen} a turn.*DC ${DREAD[8].charm}`));
  const p = dmScreenPage();
  for (let i = 1; i <= 10; i++) assert.ok(p.includes(`${i} · ${DREAD[i].n.replace(/'/g, '&#39;').replace(/&#39;/g, "'")}`), `level ${i}`);
});

test('two landscape sides: the DM\'s rules and the players\' castle with the eye and a 1 to 10 track', () => {
  const p = dmScreenPage({ title:'Curse of Strahd — Flood Edition' });
  assert.equal((p.match(/<section class="scr/g) || []).length, 2);
  assert.equal((p.match(/<tr>/g) || []).length, SCREEN_DCS.length + 3);
  assert.equal((p.match(/<li><b>/g) || []).length >= SCREEN_ACTIONS.length, true);
  const pl = p.split('class="scr pl"')[1];
  assert.match(pl, /STRAHD'S GAZE/); assert.match(pl, />10<\/text>/); assert.match(pl, /CURSE OF STRAHD/); assert.match(pl, /Flood Edition/);
  assert.equal((pl.match(/stroke-dasharray="30 22"/g) || []).length, 2, 'two folds');
  assert.match(SCREEN_CSS, /size:letter landscape/);
});

test('the Maps tab prints it', () => {
  assert.match(fs.readFileSync('src/ui/panels.js', 'utf8'), /data-act="printScreen"/);
  assert.match(fs.readFileSync('src/ui/events.js', 'utf8'), /case 'printScreen': printDmScreen\(\)/);
});
