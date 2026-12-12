import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { EMOJI_INK, ICONS, iconSVG } from '../src/engine/ui-icons.js';

test('every emoji that leads a button or heading in the panels has an inked icon', () => {
  const dir = new URL('../src/ui/', import.meta.url), miss = new Set();
  const re = /<(?:button|h2|h3|h4|summary)\b[^>]*>\s*(\p{Extended_Pictographic}|[↩⟲⬇⬆▶⏭⚜☣✝])️?(?=\s)/gu;
  for (const f of readdirSync(dir).filter(f => f.endsWith('.js'))) for (const m of readFileSync(new URL(f, dir), 'utf8').matchAll(re)) if (!EMOJI_INK[m[1]]) miss.add(m[1]);
  assert.deepEqual([...miss], []);
});

test('the last twenty drawings are real line drawings', () => {
  for (const id of ['down', 'up', 'play', 'skip', 'fright', 'fleur', 'bloom', 'palette', 'cross', 'mute', 'cards', 'joystick', 'clapper', 'columns', 'weather', 'ruin', 'fiddle', 'vista']){
    assert.ok(ICONS[id], id);
    assert.match(iconSVG(id, { size:20 }), /^<svg class="ink-ic"[^>]*viewBox="0 0 24 24"/);
  }
  for (const id of new Set(Object.values(EMOJI_INK))) assert.ok(ICONS[id], id);
});
