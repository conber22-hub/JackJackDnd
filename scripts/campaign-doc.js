// Writes docs/curse-of-strahd-flood-edition.md from src/data/campaign.js (run: npm run campaign-doc).
import { writeFileSync } from 'node:fs';
import { CAMPAIGN, SESSIONS, CLOCKS, CAST, NIGHT } from '../src/data/campaign.js';
import { BEST } from '../src/data/bestiary.js';
import { TEMPLATES } from '../src/data/themes.js';
import { VALLEY_PLACES, VALLEY_ROADS } from '../src/data/barovia-map.js';

const strip = s => String(s).replace(/<\/?b>/g, '**').replace(/<[^>]+>/g, '');
const name = id => BEST[id]?.name || id, cr = id => BEST[id]?.cr ?? '?';
const out = [`# ${CAMPAIGN.name}`, '', `*${CAMPAIGN.tagline}*`, '', `${CAMPAIGN.levels}. Built for Dread Delve: every dungeon below is one tap in the Story tab, and every encounter drops onto the map.`, '',
  '> This guide reprints nothing from the module. Run each location from your own book; use this for what the Flood Edition changes.', '',
  '## Pillars', ...CAMPAIGN.pillars.map(p => `- ${p}`), '', '## The Seeded rule', strip(CAMPAIGN.seeded), '', '## Salt', strip(CAMPAIGN.salt), '',
  '## Strahd\'s Gaze and the Whim Die', 'The top bar\'s **Gaze** (1–10) is how closely the Count is watching: thicker mist, redder light, his creatures fight harder, the dead rise, and from 8 his voice charms a hero each round. The **Whim Die** (d4 → d12) is how he toys with the heroes; it grows when his creatures fall and when they catch his eye.', '',
  ...(CAMPAIGN.arms?.length ? ['## Arc II: arms against the Undertow', ...CAMPAIGN.arms.map(a => `- **${a.name}** (session ${a.where}) — ${a.does}`), ''] : []),
  '## Clocks', ...CLOCKS.map(c => `- **${c.label}** (${c.max}, starts at ${c.start}) — ${c.full}`), '',
  '## The valley (the Valley tab)', 'Pick a place on the map and the app builds the road there as a chain of maps, with something different on it each journey. Arriving at a place with its own map offers to build it.', '',
  ...VALLEY_PLACES.map(p => `- **${p.name}**${p.sessions.length ? ` (session${p.sessions.length > 1 ? 's' : ''} ${p.sessions.join(', ')})` : ''} — ${p.blurb}`), '',
  '**Roads.** ' + VALLEY_ROADS.map(r => `${r.name} (${VALLEY_PLACES.find(p => p.id === r.a).name} – ${VALLEY_PLACES.find(p => p.id === r.b).name}, ${r.len} stretch${r.len > 1 ? 'es' : ''})`).join(' · '), ''];
for (const s of SESSIONS){
  out.push(`## Session ${s.n} · ${s.title}`, '', `*Level ${s.level} · start at Gaze ${s.gaze} · ${s.length}*`, '',
    `**Hook.** ${s.hook}`, '', s.premise, '', `**From your book.** ${s.book}`, '', `**Flood Edition.** ${s.flood}`, '', `> ${s.open}`, '');
  for (const sc of s.scenes){
    out.push(`### ${sc.t}`, ...sc.beats.map(b => `- ${b}`));
    if (sc.delve) out.push(`- ▦ **Dungeon:** ${(TEMPLATES.find(t => t.id === sc.delve.template) || {}).name || sc.delve.template} — ${sc.delve.note || ''}`);
    if (sc.enc) out.push(`- ⚔ **${sc.enc.label}:** ${sc.enc.group.map(([b, n]) => `${n} × ${name(b)} (CR ${cr(b)})`).join(', ')}`);
    out.push('');
  }
  if (s.npcs?.length) out.push(`**Faces.** ${s.npcs.map(id => CAST.find(c => c.id === id)?.name || id).join(' · ')}`, '');
  if (s.loot?.length) out.push(`**Loot.** ${s.loot.join(' · ')}`, '');
  out.push(`**Clocks.** ${Object.entries(s.tick || {}).map(([k, v]) => `${CLOCKS.find(c => c.id === k)?.label || k} ${v > 0 ? '+' : ''}${v}`).join(' · ') || '—'}`, '',
    `**End on.** ${s.ending}`, '', `**Level.** ${s.levelUp}`, '');
}
out.push('## Faces', ...CAST.map(c => `- **${c.name}** — ${c.look} *Want:* ${c.want} *Fear:* ${c.fear} *Lever:* ${c.lever} (${c.die})`), '');
for (const [k, list] of Object.entries(NIGHT)) if (Array.isArray(list)) out.push(`## ${k[0].toUpperCase() + k.slice(1)}`, ...list.map((x, i) => `${i + 1}. ${x}`), '');
const CLOCK_LABEL = id => CLOCKS.find(c => c.id === id)?.label || id;
for (const [k, list] of Object.entries(NIGHT.later || {})) out.push(`## ${k[0].toUpperCase() + k.slice(1)}, later`, '*Join the table once the clock reaches the number.*', '', ...list.map(l => `- **${CLOCK_LABEL(l.clock)} ${l.at}+.** ${l.text}`), '');
writeFileSync('docs/curse-of-strahd-flood-edition.md', out.join('\n'));
console.log('docs/curse-of-strahd-flood-edition.md written');
