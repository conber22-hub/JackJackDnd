import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ledgerPage, ledgerDoc, gazeRings, faceDot, LEDGER_CSS } from '../src/engine/session-ledger.js';
import { SESSIONS, CAST, CLOCKS, PLACES } from '../src/data/campaign.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

const base = { clocks:CLOCKS, cast:CAST, places:PLACES };

test('night ledger: a session page carries its title card, heroes, Gaze, clocks, faces and places', () => {
  const s = SESSIONS[4];
  const html = ledgerPage({ ...base, session:s, heroes:['Ilsa', 'Tomas<x>'], gaze:4, filled:{ patience:3 } });
  assert.ok(html.includes(`Session ${s.n}`) && html.includes('<h1>'));
  assert.ok(html.includes('Ilsa') && html.includes('Tomas&lt;x&gt;'));
  assert.equal((html.match(/class="hero"/g) || []).length, 6, 'room for six at least');
  assert.equal((html.match(/class="rg on"/g) || []).length, 1, 'only where the Gaze began is ringed');
  assert.ok(html.includes('<span class="rg on">4</span>'));
  assert.equal((html.match(/class="ck"/g) || []).length, CLOCKS.length);
  assert.match(html, /aria-label="The Count's patience: 3 of 6"/);
  assert.equal((html.match(/class="fc"/g) || []).length, CAST.length);
  for (const p of PLACES) assert.ok(html.includes(p.name), p.name);
  for (const h of ['Found, bought, lost', 'Who fell, who changed', 'Loose threads', 'What the Count now knows', 'Last time']) assert.ok(html.includes(h), h);
  assert.ok(html.includes('<svg'), 'painted title card');
});

test('night ledger: the blank one writes nothing in', () => {
  const html = ledgerPage({ ...base, filled:Object.fromEntries(CLOCKS.map(c => [c.id, 0])) });
  assert.ok(!html.includes('<h1>') && html.includes('Session ____'));
  assert.ok(!html.includes('rg on'));
  for (const c of CLOCKS) assert.ok(html.includes(`: 0 of ${c.max}"`), c.id);
  assert.equal((html.match(/class="hero"/g) || []).length, 6);
});

test('night ledger: pieces and the shelf', () => {
  assert.equal((gazeRings(10).match(/class="rg/g) || []).length, 10);
  assert.ok(faceDot(CAST[0].id).includes('viewBox="90 92 220 220"'));
  assert.ok(ledgerDoc({ ...base, session:SESSIONS[0] }).includes('class="intro"'));
  assert.match(LEDGER_CSS, /@media print\{\.intro\{display:none\}\}/);
  const acts = PRINT_SHELF.flatMap(g => g.items).filter(i => i.act === 'printLedger');
  assert.equal(acts.length, 2); assert.ok(acts.some(i => i.k === 'blank'));
});
