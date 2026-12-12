import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PRINT_CSS, printCover, printPoster, printHandouts } from '../src/engine/print-art.js';
import { SESSIONS, CAMPAIGN } from '../src/data/campaign.js';
import { HANDOUTS } from '../src/engine/handouts.js';

test('the printed guide opens on a painted cover with the campaign\'s name', () => {
  const c = printCover(CAMPAIGN);
  assert.match(c, /class="pr-cover"/);
  assert.match(c, /<svg[^>]*viewBox="0 0 1600 900"/);
  assert.ok(!/<svg[^>]*width="1600"/.test(c), 'sized by the page, not fixed');
  assert.ok(c.includes(CAMPAIGN.name.replace(/&/g, '&amp;')));
  assert.ok(!printCover({ name:'<script>' }).includes('<script>'));
});

test('every session prints under its own painted title card', () => {
  for (const s of SESSIONS){
    const p = printPoster(s);
    assert.match(p, /^<div class="pr-art"><svg/, `session ${s.n}`);
  }
  assert.equal(printPoster(null), '');
});

test('handouts print on their own page with cut lines, one per handout, and none for a session without', () => {
  const by = {};
  for (const h of HANDOUTS) by[h.session] = (by[h.session] || 0) + 1;
  for (const s of SESSIONS){
    const out = printHandouts(s.n);
    if (!by[s.n]){ assert.equal(out, ''); continue; }
    assert.match(out, /class="pr-hand"/);
    assert.equal((out.match(/class="pr-cut"/g) || []).length, by[s.n], `session ${s.n}`);
    assert.match(out, /figcaption>✂ <b>/);
  }
  assert.match(PRINT_CSS, /print-color-adjust:exact/);
  assert.match(PRINT_CSS, /\.pr-hand\{page-break-before:always\}/);
});

test('the print window uses them', () => {
  const src = fs.readFileSync(new URL('../src/game/campaign.js', import.meta.url), 'utf8');
  assert.match(src, /<h2>Session \$\{s\.n\} · \$\{esc\(s\.title\)\}<\/h2>\$\{printPoster\(s\)\}/);
  assert.match(src, /<\/section>\$\{printHandouts\(s\.n\)\}`/);
  assert.match(src, /\$\{PRINT_CSS\}/);
  assert.match(src, /list\.length > 1 \? printCover\(CAMPAIGN\)/);
});
