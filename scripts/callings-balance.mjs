import { pathToFileURL } from 'node:url';
import { BEST } from '../src/data/bestiary.js';
import { CALLINGS } from '../src/data/callings.js';
import { featuresAt } from '../src/engine/callings.js';
import { xpOf } from '../src/engine/encounter.js';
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
const judgedLane = c => ['outrider', 'marksman'].includes(c) ? 'broken' : 'open';
const VARIANTS = ['stock', 'spread', 'seep', 'grave', 'prepared'];
const variedLevel = lvl => lvl === 5 || lvl === 10;
const idOf = foe => typeof foe === 'string' ? foe : foe.id;
const seepXpOf = foes => foes.reduce((sum, f) => {
  const b = BEST[idOf(f)];
  return sum + (b?.fam === 'seep' ? xpOf(b) : 0);
}, 0);

export function hardRoster(lvl, variant = 'stock'){
  if (!VARIANTS.includes(variant)) throw new RangeError('Unknown hard variant: ' + variant);
  const stock = benchmarkParty(lvl, 'hard');
  if (variant === 'stock' || variant === 'prepared') return { ...stock, seepXp:seepXpOf(stock.foes), prepared:variant === 'prepared' };
  if (!variedLevel(lvl)) throw new RangeError('Alternate rosters are defined at levels 5 and 10.');
  let foes;
  if (variant === 'spread'){
    // Keep the stock roster. Each wave comes in at opposing approaches; at level 5
    // every wave spans over 100 feet before anyone moves, rather than gifting one area cast the pack.
    const arrivals = lvl === 5
      ? [[1,25], [1,-25], [1,85], [3,-35], [3,25], [3,-85], [5,65], [5,-65]]
      : [[1,25], [1,-65], [3,60], [3,-60], [5,45]];
    if (arrivals.length !== stock.foes.length) throw new Error('Revisit the wave assignments when the stock roster changes.');
    foes = stock.foes.map((id, i) => ({ id, round:arrivals[i][0], x:arrivals[i][1] }));
  } else if (variant === 'seep'){
    // Swap equal-XP creatures in the same slots. Four Bloat-Mourners at 5; two CR 4 and a Bloat-Mourner at 10.
    const swap = lvl === 5 ? { 0:'bloat', 3:'bloat', 4:'bloat', 5:'bloat' } : { 0:'husktemplar', 1:'quill', 4:'bloat' };
    foes = stock.foes.map((id, i) => swap[i] ?? id);
  } else {
    foes = lvl === 5 ? ['srd-ghast', 'srd-minotaur-skeleton', 'srd-ogre-zombie', 'srd-shadow', 'srd-zombie'] :
      ['ghost', 'flameskull', 'banshee', 'unbaptized', 'grave-ghoul'];
  }
  const xp = foes.reduce((sum, f) => sum + xpOf(BEST[idOf(f)]), 0);
  const seepXp = seepXpOf(foes);
  if (xp !== stock.budget || variant === 'seep' && seepXp * 2 < xp) throw new Error('Hard variant lost its XP balance: ' + variant);
  return { foes, budget:stock.budget, xp, seepXp, prepared:false };
}

function measure(hero, foes, lane, fights, paid = false, prepared = false){
  const runs = partners.map(partner => simulateParty({ heroes:[hero, { ...partner, lvl:hero.lvl }],
    foes, lane, paid, fights, prepared, formation:'flanks', seed:SEED + hero.lvl }));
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
    snares:Object.fromEntries(['placed', 'triggered', 'failed', 'fell', 'stoppedFeet'].map(k => [k, tally(h => h.snares?.[k] ?? 0)])),
    prices:['marks','drain','hp'].map(k => tally(h => h.seep[k])) };
}

// The focused runner omits the unpathed and duel controls; recorded win, partner
// and price statistics are identical to partyTable for the stock judged lane.
export function hardResults(levels = [5, 10], { fights = FIGHTS, variants = VARIANTS, paths, lanes = 'judged' } = {}){
  if (!['judged', 'open', 'broken', 'both'].includes(lanes)) throw new RangeError('Unknown lane filter.');
  if (!Number.isSafeInteger(fights) || fights < 1) throw new RangeError('Choose a positive fight count.');
  const catalog = Object.values(CALLINGS).flatMap(c => c.paths.map(p => ({ c, p })));
  if (paths?.some(path => !catalog.some(({ p }) => p.id === path))) throw new RangeError('Unknown Path id.');
  const requested = paths ? catalog.filter(({ p }) => paths.includes(p.id)) : catalog;
  return { fights, partners:partners.map(p => p.path), levels:levels.map(lvl => ({
    lvl, seed:SEED + lvl, variants:variants.map(variant => {
      const group = hardRoster(lvl, variant);
      return { variant, ...group, rows:requested.flatMap(({ c, p }) => {
        const hero = { lvl, calling:c.id, path:p.id };
        const testLanes = lanes === 'both' ? ['open', 'broken'] : [lanes === 'judged' ? judgedLane(c.id) : lanes];
        return testLanes.map(lane => ({
          calling:c.id, callingName:c.name, path:p.id, pathName:p.name, lane,
          quoted:measure(hero, group.foes, lane, fights, false, group.prepared),
          paid:p.seep ? measure(hero, group.foes, lane, fights, true, group.prepared) : null,
        }));
      }) };
    }),
  })) };
}

const rosterLabel = foes => foes.map(f => BEST[idOf(f)].name +
  (typeof f === 'string' ? '' : ` (round ${f.round}, ${f.x > 0 ? '+' : ''}${f.x} ft.)`)).join(', ');

function hardTables(result){
  const lines = [`${result.fights} matched fights per partner and price mode; partner order: Hoplite, Corpsman, Yeoman. Seep-touched rows use paid mode.`];
  for (const { lvl, seed, variants } of result.levels){
    lines.push('', `## Level ${lvl} · hard · seed ${seed}`);
    for (const { variant, xp, budget, seepXp, prepared, foes, rows } of variants){
      lines.push('', `### ${variant}`, '',
        `${xp} / ${budget} XP${seepXp ? ` (${seepXp} Seep XP)` : ''}${prepared ? ' · preparation allowed' : ''} · ${rosterLabel(foes)}`, '',
        '| Calling | Path | Lane | Mean win | Hoplite / Corpsman / Yeoman | Min–max | Paid marks / drain / HP |',
        '|---|---|---|---:|---|---|---:|');
      for (const r of rows){
        const m = r.paid ?? r.quoted;
        const range = pct(Math.min(...m.wins)) + '–' + pct(Math.max(...m.wins));
        lines.push('| ' + [r.callingName, r.pathName, r.lane, pct(m.won), m.wins.map(pct).join(' / '),
          range, r.paid ? m.prices.map(num).join(' / ') : '—'].map(cell).join(' | ') + ' |');
      }
    }
  }
  return lines;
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
  const rows = open.map((r, i) => judgedLane(r.c.id) === 'broken' ? broken[i] : r);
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
  const varied = levels.filter(variedLevel);
  if (varied.length) lines.push('', '# Alternate hard encounters', '',
    ...hardTables(hardResults(varied, { fights, variants:VARIANTS.slice(1) })));
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
  const levels = [], options = {}, seen = new Set();
  let hard = false, json = false;
  const usage = 'Usage: node scripts/callings-balance.mjs [level...] [--hard [--json] [--fights=N] [--paths=id,id] [--variants=stock,spread,seep,grave,prepared] [--lanes=judged|open|broken|both]]';
  try {
    for (const arg of process.argv.slice(2)){
      if (/^\d+$/.test(arg)){ levels.push(Number(arg)); continue; }
      const separator = arg.indexOf('=');
      const flag = separator < 0 ? arg : arg.slice(0, separator);
      const value = separator < 0 ? '' : arg.slice(separator + 1);
      if (seen.has(flag)) throw new Error('Duplicate option: ' + flag);
      seen.add(flag);
      if (flag === '--hard' && arg === flag) hard = true;
      else if (flag === '--json' && arg === flag) json = true;
      else if (flag === '--fights' && /^\d+$/.test(value)) options.fights = Number(value);
      else if (flag === '--lanes' && value) options.lanes = value;
      else if ((flag === '--paths' || flag === '--variants') && /^[a-z0-9-]+(?:,[a-z0-9-]+)*$/.test(value))
        options[flag.slice(2)] = [...new Set(value.split(','))];
      else throw new Error('Unknown or invalid option: ' + arg);
    }
    if (levels.some(lvl => lvl < 1 || lvl > 20)) throw new RangeError('Level must be 1–20.');
    if (!hard && seen.size) throw new Error('Focused options require --hard.');
    if (hard){
      const result = hardResults(levels.length ? levels : undefined, options);
      console.log(json ? JSON.stringify(result) : ['# Callings hard encounters', '', ...hardTables(result)].join('\n'));
    } else console.log(report(levels.length ? levels : undefined));
  } catch (err){
    console.error(err.message + '\n' + usage);
    process.exitCode = 1;
  }
}
