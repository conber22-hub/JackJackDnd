import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itemCardHTML, relicCardHTML, carriedMagic, itemCardsPage, itemTextHTML, chargesOf, ITEMCARD_CSS } from '../src/engine/item-cards.js';
import { CAMPAIGN } from '../src/data/campaign.js';
import { MAGIC_ITEMS } from '../src/data/srd-items.js';
import { RARITY_GLOW } from '../src/engine/find-art.js';
import { newHero } from '../src/engine/hero.js';

test('a magic item card is painted, glows its rarity and carries its words', () => {
  const c = itemCardHTML('Amulet of Health', { owner:'Ilse' });
  assert.match(c, /<h2>Amulet of Health<\/h2>/);
  assert.match(c, /<svg class="pl"/);
  assert.ok(c.includes(`--g:${RARITY_GLOW.rare}`));
  assert.match(c, /Attuned to <em>/);
  assert.match(c, /Constitution is 19/);
  assert.match(c, /Carried by <b>Ilse<\/b>/);
});

test('charges become bubbles', () => {
  assert.equal(chargesOf('This wand has 7 charges. It regains 1d6 + 1'), 7);
  assert.equal(chargesOf('no charge here'), 0);
  const wand = MAGIC_ITEMS.find(i => chargesOf(i.text) > 0);
  const n = chargesOf(wand.text), c = itemCardHTML(wand);
  assert.equal(((c.match(/Charges <b>(.*?)<\/b>/) || [])[1].match(/<i><\/i>/g) || []).length, n);
});

test('the six arms against the Undertow print on velvet', () => {
  const cards = CAMPAIGN.arms.map(relicCardHTML);
  assert.equal(cards.length, 6);
  for (const [i, c] of cards.entries()){ assert.match(c, /class="ic lg relic"/); assert.ok(c.includes(CAMPAIGN.arms[i].name.replace(/'/g, "'"))); }
  assert.match(itemCardsPage(cards), /class="grid"/);
  assert.equal(itemCardsPage([]), '');
  assert.match(ITEMCARD_CSS, /size:letter/);
});

test('only the magic things a hero carries get cards, once each', () => {
  const h = Object.assign(newHero('Fighter'), { name:'Dorin', inv:[{ n:'Longsword', qty:1 }, { n:'Bag of Holding', qty:1 }, { n:'Bag of Holding', qty:1 }, { n:'Potion of Healing', qty:3 }] });
  const cards = carriedMagic([h]);
  assert.ok(cards.some(c => c.includes('Bag of Holding')));
  assert.equal(cards.filter(c => c.includes('<h2>Bag of Holding')).length, 1);
  assert.ok(!cards.some(c => c.includes('<h2>Longsword')));
});

test('item words are escaped, with bold and italic kept', () => {
  assert.equal(itemTextHTML('**Hi.** <x> _so_'), '<p><b>Hi.</b> &lt;x&gt; <i>so</i></p>');
  assert.doesNotMatch(itemCardHTML({ n:'<img src=q>', text:'<script>' }), /<img|<script/);
});
