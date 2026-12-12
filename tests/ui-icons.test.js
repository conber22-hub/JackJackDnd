import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ICONS, ICON_IDS, iconSVG } from '../src/engine/ui-icons.js';

const TABS = ['story', 'valley', 'tokens', 'bestiary', 'dungeon', 'build', 'gaze', 'table', 'night', 'hero', 'map', 'log'];
const TOOLS = ['select', 'ping', 'focus', 'noise', 'shift', 'whim', 'undo', 'room', 'corridor', 'door', 'trap', 'stairs', 'prop', 'house', 'erase', 'dig', 'fill', 'rough', 'mist'];

test('every tab and every dock tool has an inked icon, drawn in the button\'s own colour', () => {
  for (const id of [...TABS, ...TOOLS]){
    const s = iconSVG(id, { size:20 });
    assert.ok(s.startsWith('<svg') && s.endsWith('</svg>'), id);
    assert.match(s, /stroke="currentColor"/, id);
    assert.ok(!/#[0-9a-f]{3,6}\b/i.test(ICONS[id]), `${id} uses no fixed colour`);
    assert.equal((s.match(/<svg/g) || []).length, 1);
  }
  assert.ok(ICON_IDS.length >= TABS.length + TOOLS.length);
});

test('sizes are clamped, unknown ids draw nothing, titles are cleaned', () => {
  assert.match(iconSVG('gaze', { size:9999 }), /width="96"/);
  assert.match(iconSVG('gaze', { size:2 }), /width="8"/);
  assert.equal(iconSVG('nope'), '');
  assert.ok(!iconSVG('gaze', { title:'<b>"x"</b>' }).includes('<b>'));
});

test('the tab bar, the dock and the Build grid use the icons, not emoji', () => {
  const hud = fs.readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');
  const tabs = hud.slice(hud.indexOf('export function renderTabs'), hud.indexOf('export const BUILD_TOOLS'));
  assert.match(tabs, /iconSVG\(k/);
  const tools = hud.slice(hud.indexOf('export const BUILD_TOOLS'), hud.indexOf('export function renderDock'));
  for (const id of TOOLS.slice(7)) assert.match(tools, new RegExp(`\\['${id}', iconSVG\\('${id}'`));
  const dock = hud.slice(hud.indexOf('export function renderDock'), hud.indexOf('export const hpBar'));
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(dock), 'no emoji left in the dock');
  const panels = fs.readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /toolgrid">\$\{BUILD_TOOLS\.map\(\(\[k, , l\]\) => `[^`]*iconSVG\(k/);
});

test('inkLead swaps only an emoji that opens a button, heading or summary', async () => {
  const { inkLead, EMOJI_INK } = await import('../src/engine/ui-icons.js');
  for (const id of Object.values(EMOJI_INK)) assert.ok(ICONS[id], id);
  const out = inkLead('<button class="btn small" data-act="x">🎲 Roll</button><h3>👁 Strahd\'s Gaze</h3><summary>🤫 Notes</summary><textarea>🎲 keep</textarea><span>📜 keep</span><button title="🎲 keep">✕</button><h4>🎲️ Ask</h4>');
  assert.equal((out.match(/<svg/g) || []).length, 4);
  assert.match(out, /<textarea>🎲 keep<\/textarea>/);
  assert.match(out, /<span>📜 keep<\/span>/);
  assert.match(out, /title="🎲 keep">✕/);
  assert.equal(inkLead('<button>🎲</button>'), '<button>🎲</button>', 'an emoji alone (no label after it) stays');
  assert.equal(inkLead(null), '');
  const panels = fs.readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /body\.innerHTML = inkLead\(/);
});

test('the selected card, the turn buttons, the fight setup, the read and slot boxes and the Wanderer\'s screen are inked too', () => {
  const hud = fs.readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');
  for (const [fn, box] of [['renderInit', '#initBtns'], ['renderSel', '#selCard'], ['renderFightSetup', '#fightBox'], ['readCard', '#pickBox'], ['pickSlot', '#pickBox']])
    assert.match(hud, new RegExp(`export function ${fn}\\([^)]*\\)\\{ const r = ${fn}Raw\\([^)]*\\); inkEl\\(\\$\\('${box}'\\)\\); return r; \\}`), fn);
  const sel = hud.slice(hud.indexOf('function renderSelRaw'));
  assert.ok(sel.indexOf('inkEl(el)') < sel.indexOf("querySelectorAll('.rot-badge')"), 'inked before the rot badges are drawn');
  const wander = fs.readFileSync(new URL('../src/ui/wander.js', import.meta.url), 'utf8');
  assert.match(wander, /el\.innerHTML = inkLead\(html\) \|\| html/);
});
