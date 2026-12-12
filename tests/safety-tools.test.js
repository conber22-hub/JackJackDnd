import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { xcardAllowed, XCARD_GAP_MS, xcardCard, XCARD_LOG, xcardSVG, safetyPage, VALLEY_SUBJECTS, SAFETY_CSS } from '../src/engine/safety-tools.js';

test('a phone\'s X-card is honoured, then not again until the gap has passed', () => {
  assert.equal(xcardAllowed(null, 1000), true);
  assert.equal(xcardAllowed(undefined, 1000), true);
  assert.equal(xcardAllowed(1000, 1000 + XCARD_GAP_MS - 1), false);
  assert.equal(xcardAllowed(1000, 1000 + XCARD_GAP_MS), true);
});

test('the DM\'s card and log line say what to do and carry no name', () => {
  const c = xcardCard();
  assert.equal(c.xcard, 1); assert.equal(c.stay, true);
  assert.match(c.flair, /no one asks/i);
  assert.deepEqual(Object.keys(c).sort(), ['flair', 'kind', 'stay', 'sub', 'title', 'xcard']);
  assert.match(XCARD_LOG, /X-card/);
});

test('the host hears an X-card only as a DM log line and its own card, never sent on', () => {
  const src = readFileSync(new URL('../src/net/table.js', import.meta.url), 'utf8');
  const i = src.indexOf("m.t === 'xcard'"), block = src.slice(i, src.indexOf('else if', i + 10));
  assert.ok(i > 0);
  assert.match(block, /log\(XCARD_LOG, true\)/);
  assert.match(block, /showCard\(xcardCard\(\), false\)/);
  assert.doesNotMatch(block, /seat\.name|me\.name|broadcast|screenMsg|toPlayers/);
});

test('the X-card draws on the table and on paper', () => {
  const s = xcardSVG({ w:480 });
  assert.match(s, /^<svg/); assert.match(s, /width="480"/); assert.match(s, /#7a1418/);
  const p = xcardSVG({ print:true });
  assert.match(p, /stroke-dasharray/); assert.match(p, /Touch this card/);
  assert.doesNotMatch(s + p, /NaN|undefined/);
});

test('the printed pages: two cards, every valley subject with fine, veil and line boxes, blank rows', () => {
  const h = safetyPage({ campaign:'Curse <of> Strahd', blanks:3 });
  assert.equal((h.match(/Touch this card/g) || []).length, 2);
  for (const s of VALLEY_SUBJECTS) assert.ok(h.includes(s.replace(/'/g, '&#39;')) || h.includes(s), s);
  assert.equal((h.slice(h.indexOf('class="lv"')).match(/<tr><td/g) || []).length, VALLEY_SUBJECTS.length + 3);
  assert.equal((h.match(/class="box"/g) || []).length, (VALLEY_SUBJECTS.length + 3) * 3);
  assert.match(h, /Curse &lt;of&gt; Strahd/);
  assert.match(SAFETY_CSS, /@media print\{\.intro\{display:none\}\}/);
});
