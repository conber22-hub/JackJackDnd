import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spellCardHTML, heroSpellCards, spellCardsPage, spellTextHTML, SPELLCARD_CSS } from '../src/engine/spell-cards.js';
import { SPELLS } from '../src/data/srd.js';
import { newHero, heroStats } from '../src/engine/hero.js';

const SP = n => SPELLS.find(s => s.n === n);

test('a spell card has its sigil, level and school, the facts and the words', () => {
  const c = spellCardHTML(SP('Fire Bolt'));
  assert.match(c, /class="spc lg"/, "a short spell gets larger type");
  assert.match(c, /<svg class="sigil"/);
  assert.match(c, /<h2>Fire Bolt<\/h2>/);
  assert.match(c, /Cantrip · Evocation/);
  assert.match(c, /Casting time<\/small>Action/);
  assert.match(c, /120 feet/);
  assert.match(c, /<i>Cantrip Upgrade\.<\/i>/);
  assert.match(c, />fire<\/em>/);
});

test('concentration and ritual are marked; long spells get smaller type', () => {
  const c = spellCardHTML(SP('Detect Magic'));
  assert.match(c, /class="cn">Concentration/);
  assert.match(c, /class="rt">Ritual/);
  const long = SPELLS.slice().sort((a, b) => (b.text || '').length - (a.text || '').length)[0];
  assert.match(spellCardHTML(long), /class="spc xs"/);
  assert.match(spellCardHTML(SP('Cure Wounds')), /With a higher slot\./);
});

test('a hero gets a card for each spell, cantrips first, with their own DC and attack', () => {
  const h = Object.assign(newHero('Cleric'), { name:'Ilse Varga', lvl:5, spells:['Cure Wounds', 'Bless', 'Sacred Flame'] });
  const st = heroStats(h), cards = heroSpellCards(h);
  assert.ok(cards.length >= 3);
  assert.match(cards[0], /Sacred Flame/);
  assert.ok(cards.every(c => c.includes(`Save DC <b>${st.dc}</b>`)));
  assert.ok(cards.every(c => c.includes('Ilse Varga')));
  assert.deepEqual(heroSpellCards(Object.assign(newHero('Fighter'), { name:'Dorin' })), []);
  assert.match(spellCardsPage(cards), /class="grid"/);
  assert.equal(spellCardsPage([]), '');
  assert.match(SPELLCARD_CSS, /size:letter/);
});

test('words from the data are escaped', () => {
  assert.equal(spellTextHTML('a <b>x</b>\n\nb & c'), '<p>a &lt;b&gt;x&lt;/b&gt;</p><p>b &amp; c</p>');
  const c = spellCardHTML({ n:'<script>', l:1, school:'"x', text:'<img src=y>' }, { name:'<i>', dc:12, atk:4 });
  assert.doesNotMatch(c, /<script>|<img|<i>&/);
});
