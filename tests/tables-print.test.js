import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tablesPrintPage, fxWords, shiftKind, whimDieFor, TABLES_PRINT_CSS } from '../src/engine/tables-print.js';
import { parseTable } from '../src/engine/tables.js';
import { DEFAULT_SHIFT_TABLE, DEFAULT_WHIM_TABLE } from '../src/data/tables.js';

test('effects come out in plain words', () => {
  const names = { 'barovian-wolf':'Barovian Wolf' };
  assert.equal(fxWords('spawn:barovian-wolf:2@party', names), 'Barovian Wolf ×2 beside the party');
  assert.equal(fxWords('party:wis:14:0:psychic:frightened:all'), 'Everyone: DC 14 Wisdom save or frightened');
  assert.equal(fxWords('party:dex:13:2d6:bludgeoning:pit:random'), 'One hero: DC 13 Dexterity save or 2d6 bludgeoning damage and dragged to the floor below');
  assert.equal(fxWords('dread+1'), 'his Gaze +1');
  assert.equal(fxWords('trap:2'), '2 hidden traps arm in the corridors');
  assert.equal(fxWords('doors:lock'), 'every closed door locks');
  assert.equal(shiftKind(['whisper']), 'rewire');
  assert.equal(shiftKind(['dread+1', 'trap:2']), 'trap');
  assert.equal(whimDieFor(5), 6);
  assert.equal(whimDieFor(12), 12);
});

test('both tables print a row each, with the die ladder lit at the die in play', () => {
  const whim = parseTable(DEFAULT_WHIM_TABLE).rows, shift = parseTable(DEFAULT_SHIFT_TABLE).rows;
  const html = tablesPrintPage({ whim, shift, die:8 });
  assert.equal((html.match(/<li>/g) || []).length, whim.length + shift.length);
  assert.equal((html.match(/class="tp"/g) || []).length, 2);
  assert.match(html, /<span class="on">d8<\/span>/);
  assert.match(html, />00</);
  assert.match(html, /The Game Ends/);
  assert.match(tablesPrintPage({ whim:[{ lo:1, hi:1, name:'<x>', text:'a&b', fx:[] }] }), /&lt;x&gt;.*a&amp;b/s);
  assert.match(TABLES_PRINT_CSS, /@media print\{\.intro\{display:none\}\}/);
});
