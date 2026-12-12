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

import { setVotes, safetyTally, voterKey, safetyMessage, safetySVG, EXTRA_MAX, EXTRA_LEN } from '../src/engine/safety-tools.js';

test('each phone\'s marks are kept under a scrambled key and the table comes to the strongest mark', () => {
  const S = {}, a = voterKey('ana|k1'), b = voterKey('ben|k2');
  assert.match(a, /^v[0-9a-z]+$/); assert.notEqual(a, b); assert.doesNotMatch(a, /ana/);
  setVotes(S, a, { marks:{ 0:'veil', 2:'line', 5:'fine', 99:'line', x:'veil', 3:'nope' }, extras:[{ t:'  Clowns   in the mist ', m:'veil' }] });
  setVotes(S, b, { marks:{ 0:'line', 1:'veil' }, extras:[{ t:'clowns in the mist', m:'line' }, { t:'', m:'line' }, { t:'x', m:'maybe' }] });
  assert.deepEqual(S.votes[a].marks, { 0:'veil', 2:'line' });
  const T = safetyTally(S);
  assert.equal(T.phones, 2);
  assert.deepEqual(T.rows[0], { i:0, label:T.rows[0].label, veil:1, line:1, call:'line' });
  assert.equal(T.rows[1].call, 'veil'); assert.equal(T.rows[4].call, null);
  assert.deepEqual(T.extras, [{ label:'Clowns in the mist', call:'line' }]);
  assert.ok(T.lines.includes('Clowns in the mist')); assert.equal(T.veils.length, 1);
  setVotes(S, b, { marks:{}, extras:[] });
  assert.equal(S.votes[b], undefined); assert.equal(safetyTally(S).phones, 1);
});

test('a phone may add a few subjects of its own, each kept short', () => {
  const S = {};
  setVotes(S, 'v1', { extras:Array.from({ length:6 }, (_, i) => ({ t:'z'.repeat(200) + i, m:'line' })) });
  assert.equal(S.votes.v1.extras.length, EXTRA_MAX);
  assert.ok(S.votes.v1.extras.every(e => e.t.length === EXTRA_LEN));
});

test('the TV gets only the two lists and paints them, struck through and veiled', () => {
  const S = {}; setVotes(S, 'v1', { marks:{ 0:'line', 3:'veil' }, extras:[{ t:'<Mirrors>', m:'veil' }] });
  const m = safetyMessage(safetyTally(S));
  assert.deepEqual(Object.keys(m).sort(), ['lines', 't', 'veils']);
  const svg = safetySVG(m, { w:800 });
  assert.match(svg, /What we keep off the table/); assert.match(svg, /&lt;Mirrors&gt;/); assert.match(svg, /#9a1418/); assert.match(svg, /url\(#sfV\)/);
  assert.doesNotMatch(svg, /NaN|undefined/);
  assert.match(safetySVG({ lines:[], veils:[] }), /Nothing marked yet/);
});

test('the agreed sheet ticks the table\'s marks and lists what the phones added', () => {
  const S = {}; setVotes(S, 'v1', { marks:{ 0:'line', 3:'veil' }, extras:[{ t:'Mirrors', m:'veil' }] });
  const h = safetyPage({ tally:safetyTally(S) });
  assert.equal((h.match(/class="box">✓</g) || []).length, VALLEY_SUBJECTS.length + 1);
  assert.match(h, /<td>Mirrors<\/td>/);
  assert.equal((safetyPage().match(/✓/g) || []).length, 0);
});

test('the players\' copy of the game never carries the votes', () => {
  const src = readFileSync(new URL('../src/engine/redact.js', import.meta.url), 'utf8');
  assert.match(src, /delete out\.campaign/);
});
