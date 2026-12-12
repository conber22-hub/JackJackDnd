import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wantedPages, wantedPoster, gatherNotices, hoodedSVG, TOWN_ASK, WANTED_CSS } from '../src/engine/wanted-posters.js';
import { newBountyLedger, recordOffence, reportOffence, postBounty, bountyNotices } from '../src/engine/town-bounties.js';
import { TOWN_LAWS } from '../src/data/town-bounties.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

function ledger(){
  let L = newBountyLedger();
  L = recordOffence(L, { id:'c1', townId:'vallaki', suspectId:'h1', offence:'theft', witnesses:['Udo'] });
  L = recordOffence(L, { id:'c2', townId:'vallaki', suspectId:'h1', offence:'assault', witnesses:['Udo'] });
  L = recordOffence(L, { id:'c3', townId:'vallaki', suspectId:'h2', offence:'trespass', witnesses:['Lina'] });
  for (const id of ['c1', 'c2']) L = reportOffence(L, { id, witnessId:'Udo' });
  for (const id of ['c1', 'c2']) L = postBounty(L, { id, publicName:'Ilsa, a stranger' });
  return L;
}

test('wanted posters: only posted notices, gathered by name, with no witness on them', () => {
  const notices = bountyNotices(ledger(), 'vallaki');
  const g = gatherNotices(notices);
  assert.equal(g.length, 1, 'the unreported trespass is not posted');
  assert.equal(g[0].offences.length, 2);
  assert.equal(g[0].fine, 40);
  const html = wantedPages(notices, { town:'vallaki' });
  assert.equal((html.match(/class="pg"/g) || []).length, 1);
  assert.ok(html.includes('Ilsa, a stranger') && html.includes('40 gold pieces') && html.includes('Vallaki'));
  assert.ok(!html.includes('Udo') && !html.includes('Lina'), 'no witnesses on a poster');
  for (const r of Object.values(TOWN_LAWS.vallaki.responses)) assert.ok(!html.includes(r), 'no guard orders on a poster');
  assert.ok(html.includes(TOWN_ASK.vallaki));
});

test('wanted posters: the likeness, the hooded figure, and nobody wanted', () => {
  const g = { name:'Mara <the quick>', offences:[{ label:'Theft', fine:15 }], fine:15 };
  assert.ok(wantedPoster(g).includes('A hooded figure'));
  assert.ok(wantedPoster(g, { likeness:'<svg id="face"></svg>' }).includes('id="face"'));
  assert.ok(wantedPoster(g).includes('Mara &lt;the quick&gt;'));
  const html = wantedPages([{ name:'A', offence:'Theft', fine:15 }, { name:'B', offence:'Trespass', fine:5 }], { town:'krezk', likenessFor:n => n === 'A' ? '<svg id="a"></svg>' : '' });
  assert.equal((html.match(/class="pg"/g) || []).length, 2);
  assert.ok(html.includes('id="a"') && html.includes('Krezk'));
  assert.match(wantedPages([], { town:'village' }), /No one is posted/);
  assert.ok(hoodedSVG().startsWith('<svg'));
  for (const k of Object.keys(TOWN_LAWS)) assert.ok(TOWN_ASK[k], k);
  assert.match(WANTED_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.ok(PRINT_SHELF.some(gr => gr.items.some(i => i.act === 'printWanted')));
});
