import test from 'node:test';
import assert from 'node:assert/strict';
import { SESSIONS } from '../src/data/campaign.js';
import { invitePage, stampSVG, INVITE_CSS } from '../src/engine/invite-print.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

const s4 = SESSIONS.find(s => s.n === 4);
test('postcards come two to a page, each page of fronts followed by its backs', () => {
  const h = invitePage(s4, { copies:3 });
  assert.equal((h.match(/class="card front"/g) || []).length, 4);
  assert.equal((h.match(/class="card back"/g) || []).length, 4);
  const pages = h.match(/<div class="pg">.*?(?=<div class="pg">|$)/gs);
  assert.equal(pages.length, 4);
  assert.ok(pages[0].includes('front') && pages[1].includes('back'));
  assert.equal((invitePage(s4, { copies:99 }).match(/card front/g) || []).length, 12);
  assert.equal(invitePage(null), '');
});

test('the back carries the hook, the session, and when and where if given', () => {
  const h = invitePage(s4, { when:'Friday <7 PM>', where:'Connor\'s', campaign:'Curse of Strahd' });
  assert.match(h, /You are summoned/); assert.ok(h.includes(s4.hook.replace(/'/g, "'")));
  assert.match(h, /SESSION 4: The Road West, Tser Pool and the Cards/);
  assert.match(h, /Friday &lt;7 PM&gt;/); assert.match(h, /Connor's/);
  assert.doesNotMatch(h, /NaN|undefined/);
  assert.match(INVITE_CSS, /width:6in;height:4in/);
});

test('the stamp is the castle under a red moon, perforated', () => {
  const s = stampSVG(); assert.match(s, /BAROVIA/); assert.match(s, /#c83030/); assert.ok((s.match(/r="3.2"/g) || []).length >= 40);
});

test('the invitations are on the print shelf', () => {
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printInvites')));
});
