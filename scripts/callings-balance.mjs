import { pathToFileURL } from 'node:url';
import { BEST } from '../src/data/bestiary.js';
import { CALLINGS } from '../src/data/callings.js';
import { featuresAt } from '../src/engine/callings.js';
import { benchmarkFoe, benchmarkParty, simulate, simulateParty } from '../src/engine/balance.js';

const FIGHTS = 200;
const SEED = 11;
const metrics = {
  Win:r => r.won, Rounds:r => r.rounds, DPR:r => r.dpr, Taken:r => r.dmgTaken,
};
const prices = { Marks:r => r.seep.marks, Drain:r => r.seep.drain, 'HP price':r => r.seep.hp };

function bands(rows, fields){
  return Object.entries(fields).map(([name, value]) => {
    const values = rows.map(value);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const sd = Math.sqrt(values.reduce((sum, n) => sum + (n - mean) ** 2, 0) / values.length);
    return { name, value, mean, sd };
  });
}

function flags(row, fields){
  return fields.flatMap(({ name, value, mean, sd }) => {
    const delta = value(row) - mean;
    return sd > 1e-9 && Math.abs(delta) > sd ? [`${name}${delta > 0 ? '↑' : '↓'}`] : [];
  });
}

const num = n => n.toFixed(2);
const pct = n => (100 * n).toFixed(1) + '%';
const pp = n => (n > 0 ? '+' : '') + (100 * n).toFixed(1);
const cell = text => String(text).replaceAll('|', '\\|');

function duelTable(lines, rows){
  const summary = bands(rows, metrics), priceBands = bands(rows.filter(r => r.p.seep), prices);
  lines.push('Mean ± SD across Paths · ' + summary.map(({ name, mean, sd }) =>
    name === 'Win' ? `${name} ${pct(mean)} ± ${pct(sd)}` : `${name} ${num(mean)} ± ${num(sd)}`).join(' · '));
  const headers = ['Calling', 'Path', 'Win', 'Rounds', 'DPR', 'Taken',
    'Seep price (mark / drain / HP)', 'Δ Path (pp)', 'Δ Spells (pp)', 'Flags', 'Features and rites per fight'];
  lines.push('\n| ' + headers.join(' | ') + ' |');
  lines.push('| ' + headers.map(h => ['Calling', 'Path', 'Flags', 'Features and rites per fight'].includes(h) ? '---' : '---:').join(' | ') + ' |');
  for (const r of rows){
    const triggered = Object.entries(r.featuresUsed).sort((a, b) => b[1] - a[1]);
    const features = [
      ...triggered.filter(([name]) => r.pathNames.has(name)).map(([name, n]) => `**${name}** ${num(n)}`),
      ...triggered.filter(([name]) => !r.pathNames.has(name)).slice(0, 3).map(([name, n]) => `${name} ${num(n)}`),
      ...Object.entries(r.spells.casts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([name, n]) => `*${name}* ${num(n)}`),
    ];
    const price = [r.seep.marks, r.seep.drain, r.seep.hp].map(num).join(' / ');
    const written = Object.entries(r.seep.text).map(([s, n]) => `${s} (×${num(n)})`).join(', ');
    const outliers = flags(r, r.p.seep ? [...summary, ...priceBands] : summary);
    lines.push('| ' + [
      r.c.name, r.p.name, pct(r.won),
      num(r.rounds), num(r.dpr), num(r.dmgTaken), r.p.seep ? price + (written ? ` + ${written}` : '') : '—',
      pp(r.delta), pp(r.spellDelta), outliers.join(', ') || '—', features.join(', ') || '—',
    ].map(cell).join(' | ') + ' |');
  }
}

function biggestChanges(rows){
  const means = Object.values(CALLINGS).map(c => {
    const paths = rows.filter(r => r.c === c);
    return { name:c.name, delta:paths.reduce((sum, r) => sum + r.spellDelta, 0) / paths.length };
  });
  const list = direction => means.filter(r => direction * r.delta > 0).sort((a, b) => direction * (b.delta - a.delta))
    .slice(0, 3).map(r => `${r.name} ${pp(r.delta)} pp`).join(', ');
  const down = list(-1);
  return `Largest changes from the weapons and damage-cantrip duel, averaged across Paths — gains ${list(1) || 'none'}${down ? ` · losses ${down}` : ''}.`;
}

const partners = [
  { calling:'vanguard', path:'hoplite' }, { calling:'chaplain', path:'corpsman' }, { calling:'marksman', path:'yeoman' },
];
const mean = values => values.reduce((sum, n) => sum + n, 0) / values.length;

function measure(hero, foes, lane, fights, paid = false){
  const runs = partners.map(partner => simulateParty({ heroes:[hero, { ...partner, lvl:hero.lvl }],
    foes, lane, paid, fights, formation:'flanks', seed:SEED + hero.lvl }));
  const wins = runs.map(r => r.party.won);
  const sampled = runs.map(r => r.heroes[0]);
  const tally = read => mean(sampled.map(read));
  const triggers = sampled.map(h => ({ ...h.featuresUsed, ...h.spells.casts, ...h.spells.cantrips }));
  const names = new Set(triggers.flatMap(t => Object.keys(t)));
  const narrative = new Set(sampled.flatMap(h => Object.keys(h.seep.text)));
  return { won:mean(wins), wins, standing:tally(h => h.won), dpr:tally(h => h.dmgDealt / h.rounds),
    features:Object.fromEntries([...names].map(n => [n, mean(triggers.map(t => t[n] ?? 0))])),
    rounds:tally(h => h.rounds), taken:tally(h => h.dmgTaken),
    partyDpr:mean(runs.map(r => r.party.dmgDealt / r.party.rounds)),
    narrative:[...narrative].join(', '),
    prices:['marks','drain','hp'].map(k => tally(h => h.seep[k])) };
}

export function partyTable(lvl, difficulty, lane, fights){
  const group = benchmarkParty(lvl, difficulty);
  const rows = [];
  for (const c of Object.values(CALLINGS)){
    const baseline = measure({ lvl, calling:c.id }, group.foes, lane, fights);
    for (const p of c.paths){
      const hero = { lvl, calling:c.id, path:p.id };
      const result = measure(hero, group.foes, lane, fights);
      const paid = p.seep ? measure(hero, group.foes, lane, fights, true) : null;
      const features = new Set(featuresAt(hero).filter(f => f.from === 'path').map(f => f.n));
      const active = Object.entries(result.features).sort((a, b) => b[1] - a[1]);
      const drivers = [...active.filter(([n]) => features.has(n)).slice(0, 2),
        ...active.filter(([n]) => !features.has(n)).slice(0, 2)].map(([n, v]) => n + ' ×' + num(v)).join(', ');
      rows.push({ c, p, ...result, paid, drivers, delta:result.won - baseline.won });
    }
  }
  const lines = [`### Two-hero party · ${difficulty} · ${lane} lane`, '',
    `${group.xp} / ${group.budget} XP · ${group.foes.map(id => BEST[id].name).join(', ')}`, '',
    '| Calling | Path | Mean win | Hoplite / Corpsman / Yeoman | Min–max | Paid win | Paid marks / drain / HP | Hero standing | Hero DPR | Party DPR | Rounds | Taken | Δ Path (pp) | Written prices | Features and rites per fight |',
    '|---|---|---:|---|---|---:|---|---:|---:|---:|---:|---:|---:|---|---|'];
  for (const r of rows){
    lines.push('| ' + [r.c.name,r.p.name,pct(r.won),r.wins.map(pct).join(' / '),
      pct(Math.min(...r.wins)) + '–' + pct(Math.max(...r.wins)), r.paid ? pct(r.paid.won) : '—',
      r.paid ? r.paid.prices.map(num).join(' / ') : '—', pct(r.standing),num(r.dpr), num(r.partyDpr), num(r.rounds), num(r.taken), pp(r.delta), r.narrative || '—', r.drivers || '—'].map(cell).join(' | ') + ' |');
  }
  return { rows, lines };
}

function outliers(open, broken){
  const rows = open.map((r, i) => ['outrider','marksman'].includes(r.c.id) ? broken[i] : r);
  const score = r => r.paid?.won ?? r.won;
  const [band] = bands(rows, { Win:score });
  const flagged = rows.filter(r => Math.abs(score(r) - band.mean) > band.sd);
  return [`Hard fight band (mean ± one population SD): ${pct(band.mean)} ± ${pct(band.sd)}. Paid where applicable; broken lane for Outriders and Marksmen, open for the rest. Most frequent observed features alongside each outlier:`,
    ...flagged.map(r => `- ${r.p.name}: ${pct(score(r))} · ${r.drivers || 'no recorded feature'}`)];
}

export function report(levels = [3, 5, 10], fights = FIGHTS){
  const lines = ['# Callings balance', '',
    `${fights} fresh-rest fights per partner and mode. Each trial uses seed 11 + level + trial index. Party wins require at least one survivor by round 30. Every partner begins five feet ahead. Mean weights partners equally; the range compares partners.`,
    'Easy, hard and deadly use the two-character low, moderate and high XP caps in encounter.js. A fixed seed (13 + level) selects bestiary foes up to a quarter of the budget apiece. Groups approach from both ends of the lane, the first pair at ±20 feet and the rest 10 feet further per pair. Foes make one listed attack per turn; monster specials, traps, death saves and day-long attrition are outside this simulation.',
    'On the broken lane, pillars every 20 feet from −60 to +60 give three-quarters cover (+5 AC against distant attack rolls); neighbouring squares have low walls (+2). Ranged foes seek pillars within their movement. An Outrider at a corner with no adjacent enemy spends its bonus action to Hide (DC 15 Stealth); its first attack reveals it. A pressed scout can spend its bonus action to Disengage and move to a clear corner. Moving around a foe costs another ten feet. A Horse-Archer can take its data-defined free step after shooting. Bloodied Pankratiasts spend one Breath to Dodge until their next turn. Turn the Wrist consumes a reaction on a qualifying hit.',
    'In the duel, arrows flag metrics outside one population standard deviation. Δ Path compares the same build with its Path omitted. Δ Spells compares the full duel to the weapons and damage-cantrip reference.',
    'Paid repeats the same trials with direct HP loss and maximum drain capped at one remaining HP, as in play. Marks are counted; narrative prices remain descriptive. Hero DPR is actual enemy HP removed per round. The duel retains the open-lane reference and its Path and spell comparisons.'];
  for (const lvl of levels){
    const foe = benchmarkFoe(lvl);
    lines.push('', `## Level ${lvl} · party and duel`, '');
    for (const difficulty of ['hard','deadly','easy']){
      const open = partyTable(lvl, difficulty, 'open', fights);
      const broken = partyTable(lvl, difficulty, 'broken', fights);
      lines.push(...broken.lines, '', ...open.lines, '');
      if (difficulty === 'hard') lines.push(...outliers(open.rows, broken.rows), '');
    }
    const rows = [];
    const duel = (hero, spells = true) => simulate({ ...hero, foe, spells, fights, seed:SEED + lvl });
    for (const c of Object.values(CALLINGS)){
      const chassis = { lvl, calling:c.id }, baseline = duel(chassis).won;
      for (const p of c.paths){
        const hero = { ...chassis, path:p.id }, d = duel(hero);
        const pathNames = new Set(featuresAt(hero).filter(f => f.from === 'path').map(f => f.n));
        rows.push({ ...d, c, p, pathNames, dpr:d.dmgDealt / d.rounds, delta:d.won - baseline,
          spellDelta:d.won - duel(hero, false).won });
      }
    }
    lines.push('### Duel with spells', '', BEST[foe].name, '');
    duelTable(lines, rows);
    lines.push('', biggestChanges(rows));
  }
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
  const args = process.argv.slice(2);
  const lvl = Number(args[0]);
  if (args.length > 1 || args.length && (!Number.isInteger(lvl) || lvl < 1 || lvl > 20)){
    console.error('Usage: node scripts/callings-balance.mjs [level 1–20]');
    process.exitCode = 1;
  } else console.log(report(args.length ? [lvl] : undefined));
}
