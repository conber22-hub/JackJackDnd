import { test } from 'node:test';
import assert from 'node:assert/strict';
import { improvPages, npcTables, d30Rows, d30Table, faceStrip, NO_D30, IMPROV_CSS } from '../src/engine/improv-print.js';
import * as S from '../src/data/npc-starter.js';
const { FIRST, QUIRKS } = S;
const NPC_TABLES = npcTables(S);
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('improv sheets: three landscape pages of d30 tables from the NPC starter tables', () => {
  const html = improvPages(NPC_TABLES);
  assert.equal((html.match(/class="pg"/g) || []).length, 3);
  for (const t of ['Names in the mist', 'Who they are', 'What they carry']) assert.ok(html.includes(t));
  assert.equal((html.match(/<tr><th>\d+<\/th>/g) || []).length, 90, 'thirty rows on each page');
  assert.ok(html.includes('<th>30</th>') && !html.includes('<th>31</th>'));
  // every name and every line from the tables appears, in its own order
  for (const n of [...NPC_TABLES.names.feminine, ...NPC_TABLES.vistani.surnames]) assert.ok(html.includes(`<td>${n}</td>`), n);
  for (const l of [...NPC_TABLES.voices, ...NPC_TABLES.fears]) assert.ok(html.includes(l.replace(/'/g, "'")), l);
  assert.ok(html.indexOf(NPC_TABLES.names.surnames[0]) < html.indexOf(NPC_TABLES.names.surnames[29]));
  // the flat lists Roll an NPC draws from are made of the same lines
  assert.ok(FIRST.includes(NPC_TABLES.names.neutral[4]));
  assert.equal(NPC_TABLES.occupations[0], 'Mender of storm lanterns');
  assert.equal(NPC_TABLES.voices[0], 'Speaks in a warm rumble, as though addressing someone through a thick door.');
  assert.equal(NPC_TABLES.looks[0], 'A plum-coloured coat has been turned inside out to hide its worn elbows.');
  assert.equal(NPC_TABLES.fears[29], 'Fears growing so used to hunger that they stop offering food to guests.');
  assert.equal(NPC_TABLES.vistani.surnames[0], 'Avenaric');
  assert.equal(NPC_TABLES.vistani.feminine[0], 'Avenira');
  assert.equal(NPC_TABLES.names.neutral[0], 'Bren');
  for (const [k, v] of Object.entries(NPC_TABLES)) for (const col of Array.isArray(v) ? [v] : Object.values(v)) assert.equal(col.length, 30, k);
  assert.equal(QUIRKS.length, 120);
  assert.match(IMPROV_CSS, /letter landscape/);
  assert.match(IMPROV_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.ok(html.includes('d10 and a d6') && NO_D30.includes('20'));
});

test('improv sheets: tables escape, faces paint, the shelf has it', () => {
  assert.ok(d30Rows([['<b>']]).includes('&lt;b&gt;'));
  assert.equal((d30Rows([Array(40).fill('x')]).match(/<tr>/g) || []).length, 30, 'never more than thirty rows');
  const t = d30Table(['A', 'B'], [['a'], ['b']], [{ label:'G', span:2 }]);
  assert.ok(t.includes('colspan="2"') && t.includes('<col class="dc">'));
  assert.equal((faceStrip(NPC_TABLES.names).match(/<svg/g) || []).length >= 8, true);
  assert.equal(faceStrip(NPC_TABLES.names), faceStrip(NPC_TABLES.names), 'the same faces every print');
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printImprov')));
});
