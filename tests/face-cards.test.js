import { test } from 'node:test';
import assert from 'node:assert/strict';
import { playerFaceCard, dmFaceCard, faceCardsPage, FACECARD_CSS } from '../src/engine/face-cards.js';
import { CAST } from '../src/data/campaign.js';
import { FACES } from '../src/engine/portrait.js';

test('the players get a painted card with the name and room for notes, and no secrets', () => {
  const c = CAST.find(x => x.id === 'ismark'), card = playerFaceCard(c);
  assert.match(card, /class="fc pl"/);
  assert.match(card, /<svg class="pt"/);
  assert.ok(card.includes(`<h2>${FACES.ismark.name}</h2>`));
  assert.ok(card.includes(c.look));
  assert.equal((card.match(/<i><\/i>/g) || []).length, 5);
  for (const k of ['want', 'fear', 'lever', 'die']) assert.ok(!card.includes(c[k].replace(/'/g, '&#39;')) && !card.includes(c[k]), `no ${k} on the players' card`);
});

test('the DM gets every face with want, fear, lever, voice and death', () => {
  const cards = CAST.map(dmFaceCard);
  assert.equal(cards.length, 18);
  for (const [i, card] of cards.entries()){
    assert.match(card, /class="fc dm"/);
    assert.match(card, /<b>Wants<\/b>/);
    assert.ok(card.includes('If they die'));
    assert.ok(card.length > 1000, CAST[i].id);
  }
  assert.match(faceCardsPage(cards), /class="grid"/);
  assert.equal(faceCardsPage([]), '');
  assert.match(FACECARD_CSS, /size:letter/);
});

test('words are escaped', () => {
  const card = dmFaceCard({ id:'nobody-at-all', name:'<b>', want:'<script>', look:'"x"' });
  assert.doesNotMatch(card, /<script>|<b><\/h2>/);
  assert.equal(playerFaceCard(null), '');
});
