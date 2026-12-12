import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { heroSheetHTML, heroSheetsPage, SHEET_CSS } from '../src/engine/sheet-print.js';
import { newHero, heroStats } from '../src/engine/hero.js';

const cleric = () => Object.assign(newHero('Cleric'), { name:'Ilse Varga', lvl:5, spells:['Bless', 'Cure Wounds', 'Sacred Flame'], goBackFor:'Her brother <Dorin>' });

test('a printed sheet carries the portrait, the six scores, armour and hit points from the rules', () => {
  const h = cleric(), st = heroStats(h), s = heroSheetHTML(h);
  assert.match(s, /<h1>Ilse Varga<\/h1>/);
  assert.match(s, /<svg[^>]*viewBox/, 'the painted portrait');
  assert.equal((s.match(/class="sh"/g) || []).length, 6, 'a shield for each score');
  assert.match(s, new RegExp(`>${st.ac}</text>`), 'armour in its shield');
  assert.match(s, new RegExp(`most ${st.hp}`));
  assert.equal((s.match(/<div class="hpb">/g) || []).length, 1);
  assert.equal(((s.match(/<div class="hpb">(.*?)<\/div>/) || [])[1].match(/<i><\/i>/g) || []).length, st.hp, 'a box to tick for each hit point');
});

test('saves and skills show proficiency; casters get slot bubbles and their spells by level', () => {
  const s = heroSheetHTML(cleric());
  assert.equal((s.match(/class="pd on"/g) || []).length >= 2, true);
  assert.match(s, /save DC \d+/);
  assert.match(s, /<b>Level 1<\/b> <span class="bub">(<i><\/i>){4}<\/span>/);
  assert.match(s, /<b>Cantrips:<\/b>[^<]*Sacred Flame/);
  const f = heroSheetHTML(Object.assign(newHero('Fighter'), { name:'Dorin' }));
  assert.doesNotMatch(f, /<h3>Spells/, 'no spells section for a fighter');
});

test('the Session 0 answers go at the foot, escaped', () => {
  const s = heroSheetHTML(cleric());
  assert.match(s, /Who they would go back for:<\/b> Her brother &lt;Dorin&gt;/);
  assert.doesNotMatch(s, /<Dorin>/);
});

test('one to a page, and the Party tab prints one or all', () => {
  assert.equal((heroSheetsPage([cleric(), cleric(), null]).match(/<article class="hs">/g) || []).length, 2);
  assert.equal(heroSheetHTML(null), '');
  assert.match(SHEET_CSS, /@page\{size:letter portrait/);
  assert.match(fs.readFileSync('src/ui/panels.js', 'utf8'), /data-act="printSheet" data-id="\$\{c\.id\}"/);
  assert.match(fs.readFileSync('src/ui/events.js', 'utf8'), /case 'printSheet': printHeroSheets\(id\)/);
});

test('every class prints at every tier without a gap', async () => {
  const { CLASSES } = await import('../src/data/srd.js');
  for (const c of Object.keys(CLASSES)) for (const lvl of [1, 5, 11, 20]){
    const s = heroSheetHTML(Object.assign(newHero(c), { name:`${c} ${lvl}`, lvl }));
    assert.match(s, /<article class="hs">/, `${c} ${lvl}`);
    assert.doesNotMatch(s, /undefined|NaN/, `${c} ${lvl}`);
  }
});
