import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bondCardsPage, bondCardHTML, BOND_ASKS, BONDCARD_CSS } from '../src/engine/bond-cards.js';
import { BOND_FIELDS } from '../src/engine/bonds.js';

test('every bond the campaign keeps is asked on the card', () => {
  for (const f of BOND_FIELDS) assert.ok(BOND_ASKS[f.id], f.id);
  const blank = bondCardHTML();
  assert.equal((blank.match(/class="q"/g) || []).length, BOND_FIELDS.length);
  assert.equal((blank.match(/<i><\/i>/g) || []).length, BOND_FIELDS.length * 2 + 2);   // two lines a question, and the player and hero lines
  assert.match(blank, /BEFORE THE MIST/);
});

test('blank cards come four to a page; written bonds come out filled', () => {
  assert.equal((bondCardsPage({ blanks:5 }).match(/class="bc"/g) || []).length, 8);
  assert.equal((bondCardsPage().match(/class="pg"/g) || []).length, 1);
  const html = bondCardsPage({ rows:[{ name:'Ilse', home:'Rye bread & smoke', back:'' }] });
  assert.equal((html.match(/class="bc"/g) || []).length, 1);
  assert.match(html, /Rye bread &amp; smoke/);
  assert.match(html, /<i>Ilse<\/i>/);
  assert.match(BONDCARD_CSS, /@media print\{\.intro\{display:none\}\}/);
});
