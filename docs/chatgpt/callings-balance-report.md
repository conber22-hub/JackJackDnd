# Callings balance pass

Each cell compares 200 fresh-rest fights on the base revision `fbd0385` with 200 after tuning, using the same seed (11 plus level). Reproduce with `node scripts/callings-balance.mjs`. Each party includes a level-matched Hoplite, so changing the shared Ward affects all 36 party comparisons. The duel includes spell slots. Both modes record Seep prices without deducting HP.

## What changed at the table

- **Vanguard.** Ward capacity is half the Calling level, rounded down, plus proficiency. That gives 3, 5 and 9 HP at the tested levels, down from 10, 14 and 24. A round untouched still recharges it. The feature reader takes the capacity from the signature and supports the previous formula for data without a Ward mechanic.
- **Rotblood and Fused.** Red Blisters now bursts when the first hit of the turn is critical, with 2d6 extra necrotic dice before critical doubling. Level-10 quoted HP per duel went 25.90 → 5.52, and per party fight 38.50 → 10.46. Split Filament rises from d6 to d8 on the first hit each turn. Fused pays proficiency HP per invocation across its gifts because the data contract requires every gift to match its Path price. Its level-10 HP bill went 25.90 → 15.60 in duels and 10.05 → 8.90 in parties.
- **The Swarm and Wolfkin.** Small Envoy and Answering Howl still take an action. Both summons have six fewer HP, giving 9, 19 and 44 HP at levels 3, 5 and 10. A fixed subtraction reduces early durability most without adding a level threshold.
- **Penitent and Last Bastion.** Brand the Blight adds radiant damage only if the first hit of the turn lands on a Seep creature. Shoulder the Door reduces a hit on an adjacent ally by proficiency. The separate movement when an ally falls stays available. Level-10 Last Bastion party damage per round went 20.89 → 21.20.
- **Outrider.** Burst Satchel deals necrotic damage on dropping to zero, retaining its 2d6, radius and use limit. Level-10 Carrier duel damage per round went 3.40 → 3.99. The open lane supplies neither cover nor traps, so these trials give little basis for adjusting Horse-Archer, Saboteur or Ambush.
- **Pankratiast.** Reaching Tendon reduces an adjacent ally’s incoming hit by proficiency. Twisted survived 9% of level-10 party trials, up from 6%. The simulator spends Focus on extra strikes and omits Turn the Wrist’s physical deflection and defensive Breath choices. Low survival argues for testing those defences before cutting the shared offence.
- **Casters and Seep prices.** The older cantrip duel understated casters and denied the Outrider a companion for Ambush. Spells and party attacks supply both here. Shared caster features keep their existing budgets. Across all three levels, Seepsight and Twisted never triggered a price in the spell duel. Twisted can trigger a written price in company. A recorded written consequence counts as a trigger even when all three numeric price columns are zero.

## Target check

The band uses the population standard deviation of all 36 Path win rates in that mode and level. The middle column counts Paths inside the inclusive band. The last column counts Paths outside the separate level-5 target.

| Mode and level | Mean ± SD (percentage points) | Inside band | Below 40% / above 97% |
| --- | ---: | ---: | ---: |
| Party 3 | 97.5 ± 3.7 | 30/36 | — |
| Duel 3 | 85.8 ± 23.0 | 33/36 | — |
| Party 5 | 99.6 ± 1.0 | 33/36 | 0 / 33 |
| Duel 5 | 89.1 ± 18.6 | 33/36 | 3 / 13 |
| Party 10 | 90.8 ± 10.9 | 30/36 | — |
| Duel 10 | 70.4 ± 31.6 | 30/36 | — |

The level-5 ceiling persists. Only the three Outrider Paths land in the 40–97% party range. At level 10, all three Outriders and all three Pankratiasts fall below the party band. With the original Hoplite Ward held fixed, the new Reaching Tendon took Twisted from 72% to 79% party wins and the new satchel took Carrier from 79% to 79.5%. With the tuned partner, they finish at 67% and 72%. These paired runs show how much the companion influences the result.

## Win rates by Path

Figures are percentages, before → after. The first three columns are the party benchmark.

| Calling | Path | Party 3 | Party 5 | Party 10 | Duel 3 | Duel 5 | Duel 10 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Vanguard | Hoplite | 100 → 98.5 | 100 → 100 | 98 → 96 | 100 → 99 | 100 → 99.5 | 99 → 98.5 |
| Vanguard | Breacher | 100 → 98.5 | 100 → 100 | 98.5 → 94 | 99.5 → 98 | 100 → 100 | 99.5 → 97.5 |
| Vanguard | Hollowed | 100 → 99.5 | 99.5 → 100 | 100 → 94 | 100 → 99 | 100 → 100 | 98.5 → 96 |
| Huscarl | Shieldbiter | 100 → 100 | 100 → 100 | 100 → 98 | 99.5 → 99.5 | 95 → 95 | 98 → 98 |
| Huscarl | Hearth-Sworn | 100 → 100 | 100 → 100 | 99.5 → 100 | 99.5 → 99.5 | 95 → 95 | 99 → 99 |
| Huscarl | Rotblood | 100 → 99 | 100 → 100 | 100 → 99 | 100 → 99.5 | 95 → 94.5 | 100 → 98.5 |
| Outrider | Horse-Archer | 96 → 93.5 | 97 → 96.5 | 84 → 70 | 12.5 → 12.5 | 29.5 → 29.5 | 0.5 → 0.5 |
| Outrider | Saboteur | 96 → 93.5 | 97 → 96.5 | 82 → 68 | 12.5 → 12.5 | 29.5 → 29.5 | 1 → 1 |
| Outrider | Carrier | 96 → 93.5 | 97 → 96.5 | 79 → 72 | 12.5 → 12.5 | 29.5 → 29.5 | 0.5 → 0.5 |
| Marksman | Yeoman | 100 → 100 | 100 → 100 | 96 → 94 | 88 → 88 | 94 → 94 | 64.5 → 64.5 |
| Marksman | Long Watch | 99 → 99.5 | 100 → 100 | 95 → 88 | 80 → 80 | 93.5 → 93.5 | 55.5 → 55.5 |
| Marksman | Seepsight | 99 → 99.5 | 100 → 100 | 95 → 88 | 80 → 80 | 93.5 → 93.5 | 55.5 → 55.5 |
| Warden | Templar | 99 → 98.5 | 100 → 100 | 95 → 89.5 | 99.5 → 99.5 | 100 → 100 | 98 → 98 |
| Warden | Last Bastion | 99.5 → 96.5 | 99.5 → 99 | 91.5 → 81 | 98.5 → 98.5 | 99 → 99 | 93 → 93 |
| Warden | Penitent | 99 → 97.5 | 100 → 99 | 92 → 85 | 99 → 99 | 99 → 99 | 97.5 → 96.5 |
| Chaplain | Corpsman | 99 → 96 | 100 → 100 | 100 → 96.5 | 94.5 → 94.5 | 100 → 100 | 96.5 → 96.5 |
| Chaplain | Bell-Keeper | 99.5 → 97.5 | 100 → 100 | 96.5 → 92.5 | 95.5 → 95.5 | 97.5 → 97.5 | 91.5 → 91.5 |
| Chaplain | Mender of the Choir | 99 → 96 | 100 → 100 | 99 → 97 | 94.5 → 94.5 | 100 → 100 | 96.5 → 96.5 |
| Archivist | Librarian of Ashes | 99.5 → 98.5 | 100 → 99.5 | 96.5 → 93 | 92.5 → 92.5 | 81.5 → 81.5 | 56 → 56 |
| Archivist | Strategist | 100 → 99.5 | 100 → 99.5 | 98.5 → 94 | 92.5 → 92.5 | 81.5 → 81.5 | 68.5 → 68.5 |
| Archivist | Whispered Archive | 99.5 → 98.5 | 100 → 99.5 | 96.5 → 93 | 92.5 → 92.5 | 81.5 → 81.5 | 56 → 56 |
| Relicborn | Lattice | 100 → 99 | 100 → 100 | 99 → 99.5 | 94.5 → 94.5 | 91 → 91 | 83.5 → 83.5 |
| Relicborn | Keyed | 100 → 99 | 100 → 100 | 100 → 100 | 94.5 → 94.5 | 91 → 91 | 88 → 88 |
| Relicborn | Fused | 100 → 99.5 | 100 → 100 | 99.5 → 100 | 98 → 98 | 93 → 92.5 | 90 → 90.5 |
| Seepbound | Voice of the Chorus | 100 → 99.5 | 100 → 100 | 96.5 → 97 | 72 → 72 | 93 → 93 | 19 → 19 |
| Seepbound | The Swarm | 99.5 → 99 | 100 → 100 | 99 → 99 | 88 → 78.5 | 100 → 99.5 | 7 → 7 |
| Seepbound | The Bloom | 99.5 → 99.5 | 100 → 100 | 99.5 → 100 | 87 → 87 | 97 → 97 | 26.5 → 26.5 |
| Herald | Drummer | 100 → 100 | 100 → 100 | 99.5 → 99 | 91.5 → 91.5 | 91.5 → 91.5 | 54 → 54 |
| Herald | Standard-Bearer | 100 → 100 | 100 → 100 | 100 → 99.5 | 92 → 92 | 92.5 → 92.5 | 61 → 61 |
| Herald | Hollow Voice | 100 → 100 | 100 → 100 | 99.5 → 100 | 91.5 → 91.5 | 91.5 → 91.5 | 62 → 62 |
| Mistwalker | Wolfkin | 100 → 99.5 | 100 → 100 | 99 → 96.5 | 98.5 → 97 | 100 → 100 | 93 → 95.5 |
| Mistwalker | Grove-Keeper | 99.5 → 99.5 | 100 → 100 | 99.5 → 99 | 93 → 93 | 97.5 → 97.5 | 98.5 → 98.5 |
| Mistwalker | Mycelial | 99.5 → 99.5 | 100 → 100 | 97 → 95 | 93 → 93 | 97.5 → 97.5 | 93.5 → 93.5 |
| Pankratiast | Olympian | 95.5 → 84.5 | 99 → 99.5 | 79.5 → 63.5 | 88 → 88 | 94 → 94 | 83.5 → 83.5 |
| Pankratiast | Pit-Fighter | 95 → 93 | 99.5 → 99 | 81 → 70.5 | 93 → 93 | 92 → 92 | 81 → 81 |
| Pankratiast | Twisted | 94.5 → 85 | 99 → 99.5 | 72 → 67 | 88 → 88 | 94 → 94 | 75 → 75 |

## Second pass: the hard lanes, with three partners

Dot round 1, Job 2. The aim is 50–92% party wins at level 5, with no previously in-band level-10 Path pushed out. This is a fresh-rest benchmark, not a campaign-length tier list.

### Changes kept

- **Horse-Archer, Rein Hand:** 20 feet instead of 10 on the existing free step after a ranged weapon attack. This is room to get behind a pillar, not more Ambush dice. In isolation, 20 and 25 feet gave the same mean at level 5; 30 improved the mean slightly but made the Yeoman pairing worse. The shorter change avoids giving the rider more travel than it needs.
- **Yeoman, First Shaft:** 1d6 instead of 1d4 on the existing first hit each turn. This also changes the benchmark's Yeoman **partner**, so the matched tables distinguish direct edits from changes in party results.
- **Long Watch, Dawn Blind:** the same 15-foot step after hiding; first hits during round one now add 3d6 piercing if made at range. The opening shot rewards a prepared overlook, not every hit. Two dice only reached 49.2% in isolation; three reached 50.3%. This is an opening-shot rule, not a long-range rule: distance is not supplied by both the table and balance runner.

### What the benchmark does not justify changing

- **Saboteur:** Snare Wire still takes ten minutes to lay. The fresh fight has no pre-laid trap or crossing event. Don't convert it into a free generic hit. The integration needs a placed tripline, a first-crossing trigger before a creature completes a move, and the existing Dexterity save/prone outcome; then run a prepared version of the same crossing against all three partners.
- **Carrier:** The early Dust Lung is situational and the later Burst Satchel is already present in the level-10 test. Leave its level-10 payload alone; a poison-pressure encounter can evaluate Dust Lung independently of raw damage. No additional Seep powers should be counted without their prices.
- **Seepsight:** Thread Reader is an exploration clue, not a combat attack. The fixed level-5 pack has no matching Seep target. Leave the trait unchanged rather than trade its identity for generic damage. A future early anti-Seep benefit should have an invocation or hit trigger that charges the existing price on the table as well as in the simulator. Appending a rider to a text-only parent doesn't work in the simulator, which filters those parents before evaluating effects.
- **Bell-Keeper:** The stock open lane gives 45.0%. In a separate 1,500-XP open-lane encounter (Ghast, Minotaur Skeleton, Ogre Zombie, Shadow, Zombie), the unmodified Path reaches 63.3% (65.0 / 72.0 / 53.0). Trying 1d8 Passing Toll on otherwise identical trials gives 64.5% there but only 43.7% in the stock fight. The grave pack also has fewer foes, so these are different fights, not a controlled undead-only comparison. Leave it at 1d6; do not use this one stock low reading to buff every target.
- **Archivist and Relicborn:** No Path trim or changes to shared SRD spells. See the matched Fireball diagnostic below. The high numbers do not justify reducing the Paths' distinctive mechanics.
- **Pankratiast, Vanguard and Huscarl:** No direct edits; the higher-level Outrider features and the Rotblood and Fused prices are also unchanged. A single fresh fight does not measure between-fight attrition.

### Integration notes for Claude

- The hero sheet already reads the data via featuresAt. First Shaft and the extra-damage part of Dawn Blind use the existing hit hook in src/game/combat.js with no new engine shape.
- The bespoke Rein Hand trigger is consumed by src/engine/balance.js, not by the table's generic mechMove filter. In src/game/combat.js after a legal ranged weapon attack (hit or miss), offer the written step with no provoking; award it to the rider on foot or the mount instead. Route it through the live movement validation in src/game/rules.js; expose the same move in the Wanderer and multiplayer. Until wired, it is a written table rule, not automatic movement.
- Snare Wire and a long-range trigger would require new engine and game work; neither is in this data-only PR. Pass attack distance through the live combat context and the simulator before supporting a distance-gated trait.

### Matched diagnostics (not balance changes)

The alternate grave pack and the mixed-Seep probe both use the same 200 trials per partner, starting seed 16, and flanking formation as the stock level-5 fight. Replacing only the Grave Ghoul with a 200-XP Bloat-Mourner gives Seepsight 50.3% (49.5 / 57.5 / 44.0); a dry-run first ranged hit each turn for 1d6 radiant against the Seep gives 53.5% (53.5 / 60.5 / 46.5). That dry-run tracked 0.75–1.35 rider uses per fight depending on partner but cannot model the live exploration cost or prove the stock roster is fair. It was not kept.

For the high casters, isolated level-5 trials retained all gear, partners, slots, and Path features and omitted a spell only from the simulator's preparation for that diagnostic. Removing Fireball alone leaves the Strategist at 92.8% from 92.5%, and Keyed at 96.0% from 96.7%; both simply cast Lightning Bolt more often. Zero Path features fired in those two stock runs. The hypothesis is a shared area-spell package versus the benchmark geometry, not Fireball alone or an overpowering Path.

Omitting both Fireball and Lightning Bolt drops the same Archivist to 44.7% (67.0 / 42.5 / 24.5) and the same Relicborn to 63.8% (87.5 / 61.0 / 43.0), with Burning Hands taking their place. That supports the shared spell package explanation; it does not measure how much a less clustered encounter would change the result. To reproduce, use an uncommitted scratch copy of the unchanged engine, add Fireball alone or both spell names to the exclusions on the prepared-spell filter in buildHero, then call simulateParty with level 5 Strategist or Keyed, the stock open hard foes and each unchanged partner (seed 16, 200 trials each, flanking formation). The real spell preparation, spell rules and benchmark stay unchanged.

### Stock hard encounters: baseline → final

Reproduce with `node scripts/callings-balance.mjs 5` and `node scripts/callings-balance.mjs 10` on base commit `a251b86` and on this change. The table below uses just its hard fight, foes approaching from both flanks, with 200 matched trials per partner and seed 11 + level. Outrider and Marksman use the broken lane; the other Callings use open. Seep-touched Paths use the paid run. Each mean weights Hoplite, Corpsman and Yeoman equally. A row labelled “partner only” has no hero data change; wins can still shift when the tested hero is paired with the tuned Yeoman. Percentages are rounded to one decimal; band checks use the unrounded rates. Small deltas are descriptive, not evidence of a statistically independent effect.

- Level 5 (1,500 XP): Brown Bear, Giant Hyena, Dryad, Grave Ghoul, Imp, Dryad, Goblin Boss, Crocodile.
- Level 10 (4,600 XP): Ghost, Flameskull, Hippopotamus, Black Pudding, Spy.


#### Level 5

In the 50–92% band: **23/36 → 25/36**.
No previously in-band Path moved out of the band.

| Calling | Path | Change source | Mean win | Partner wins (H / C / Y) | Partner spread |
|---|---|---|---|---|---|
| Vanguard | Hoplite | partner only | 86.8% → 87.0% | 85.0 / 91.5 / 84.0 → 85.0 / 91.5 / 84.5 | 84.0–91.5 → 84.5–91.5 |
| Vanguard | Breacher | partner only | 83.2% → 83.5% | 82.5 / 90.0 / 77.0 → 82.5 / 90.0 / 78.0 | 77.0–90.0 → 78.0–90.0 |
| Vanguard | Hollowed | partner only | 90.3% → 90.2% | 93.5 / 93.5 / 84.0 → 93.5 / 93.5 / 83.5 | 84.0–93.5 → 83.5–93.5 |
| Huscarl | Shieldbiter | partner only | 80.8% → 80.2% | 75.5 / 95.0 / 72.0 → 75.5 / 95.0 / 70.0 | 72.0–95.0 → 70.0–95.0 |
| Huscarl | Hearth-Sworn | partner only | 84.8% → 84.5% | 74.0 / 96.0 / 84.5 → 74.0 / 96.0 / 83.5 | 74.0–96.0 → 74.0–96.0 |
| Huscarl | Rotblood | partner only | 81.0% → 80.8% | 76.5 / 94.0 / 72.5 → 76.5 / 94.0 / 72.0 | 72.5–94.0 → 72.0–94.0 |
| Outrider | Horse-Archer | direct | 29.0% → 32.8% | 45.5 / 28.0 / 13.5 → 54.5 / 31.5 / 12.5 | 13.5–45.5 → 12.5–54.5 |
| Outrider | Saboteur | partner only | 31.7% → 31.3% | 52.5 / 31.5 / 11.0 → 52.5 / 31.5 / 10.0 | 11.0–52.5 → 10.0–52.5 |
| Outrider | Carrier | partner only | 31.7% → 31.3% | 52.5 / 31.5 / 11.0 → 52.5 / 31.5 / 10.0 | 11.0–52.5 → 10.0–52.5 |
| Marksman | Yeoman | direct | 49.2% → 51.8% | 49.5 / 55.0 / 43.0 → 51.5 / 57.0 / 47.0 | 43.0–55.0 → 47.0–57.0 |
| Marksman | Long Watch | direct | 42.7% → 50.8% | 43.5 / 48.0 / 36.5 → 53.0 / 52.5 / 47.0 | 36.5–48.0 → 47.0–53.0 |
| Marksman | Seepsight | partner only | 42.7% → 43.2% | 43.5 / 48.0 / 36.5 → 43.5 / 48.0 / 38.0 | 36.5–48.0 → 38.0–48.0 |
| Warden | Templar | partner only | 82.7% → 83.3% | 78.0 / 93.5 / 76.5 → 78.0 / 93.5 / 78.5 | 76.5–93.5 → 78.0–93.5 |
| Warden | Last Bastion | partner only | 79.2% → 80.2% | 69.5 / 93.0 / 75.0 → 69.5 / 93.0 / 78.0 | 69.5–93.0 → 69.5–93.0 |
| Warden | Penitent | partner only | 77.0% → 77.7% | 69.5 / 90.0 / 71.5 → 69.5 / 90.0 / 73.5 | 69.5–90.0 → 69.5–90.0 |
| Chaplain | Corpsman | partner only | 69.8% → 69.7% | 64.0 / 79.0 / 66.5 → 64.0 / 79.0 / 66.0 | 64.0–79.0 → 64.0–79.0 |
| Chaplain | Bell-Keeper | partner only | 45.0% → 45.3% | 35.5 / 52.0 / 47.5 → 35.5 / 52.0 / 48.5 | 35.5–52.0 → 35.5–52.0 |
| Chaplain | Mender of the Choir | partner only | 69.8% → 69.7% | 64.0 / 79.0 / 66.5 → 64.0 / 79.0 / 66.0 | 64.0–79.0 → 64.0–79.0 |
| Archivist | Librarian of Ashes | partner only | 92.5% → 92.7% | 94.5 / 90.5 / 92.5 → 94.5 / 90.5 / 93.0 | 90.5–94.5 → 90.5–94.5 |
| Archivist | Strategist | partner only | 92.5% → 92.7% | 94.5 / 90.5 / 92.5 → 94.5 / 90.5 / 93.0 | 90.5–94.5 → 90.5–94.5 |
| Archivist | Whispered Archive | partner only | 92.5% → 92.7% | 94.5 / 90.5 / 92.5 → 94.5 / 90.5 / 93.0 | 90.5–94.5 → 90.5–94.5 |
| Relicborn | Lattice | partner only | 96.7% → 96.8% | 98.5 / 96.5 / 95.0 → 98.5 / 96.5 / 95.5 | 95.0–98.5 → 95.5–98.5 |
| Relicborn | Keyed | partner only | 96.7% → 96.8% | 98.5 / 96.5 / 95.0 → 98.5 / 96.5 / 95.5 | 95.0–98.5 → 95.5–98.5 |
| Relicborn | Fused | none | 96.3% → 96.3% | 98.5 / 95.5 / 95.0 → 98.5 / 95.5 / 95.0 | 95.0–98.5 → 95.0–98.5 |
| Seepbound | Voice of the Chorus | partner only | 70.5% → 70.8% | 80.0 / 67.5 / 64.0 → 80.0 / 67.5 / 65.0 | 64.0–80.0 → 65.0–80.0 |
| Seepbound | The Swarm | partner only | 72.8% → 73.0% | 82.0 / 70.0 / 66.5 → 82.0 / 70.0 / 67.0 | 66.5–82.0 → 67.0–82.0 |
| Seepbound | The Bloom | partner only | 70.8% → 71.8% | 80.5 / 69.5 / 62.5 → 80.5 / 69.5 / 65.5 | 62.5–80.5 → 65.5–80.5 |
| Herald | Drummer | partner only | 54.0% → 54.8% | 44.5 / 56.0 / 61.5 → 44.5 / 56.0 / 64.0 | 44.5–61.5 → 44.5–64.0 |
| Herald | Standard-Bearer | partner only | 65.0% → 65.7% | 56.5 / 71.0 / 67.5 → 56.5 / 71.0 / 69.5 | 56.5–71.0 → 56.5–71.0 |
| Herald | Hollow Voice | partner only | 54.0% → 54.8% | 44.5 / 56.0 / 61.5 → 44.5 / 56.0 / 64.0 | 44.5–61.5 → 44.5–64.0 |
| Mistwalker | Wolfkin | partner only | 73.8% → 74.5% | 62.0 / 84.0 / 75.5 → 62.0 / 84.0 / 77.5 | 62.0–84.0 → 62.0–84.0 |
| Mistwalker | Grove-Keeper | none | 73.2% → 73.2% | 67.5 / 74.0 / 78.0 → 67.5 / 74.0 / 78.0 | 67.5–78.0 → 67.5–78.0 |
| Mistwalker | Mycelial | none | 73.2% → 73.2% | 67.5 / 74.0 / 78.0 → 67.5 / 74.0 / 78.0 | 67.5–78.0 → 67.5–78.0 |
| Pankratiast | Olympian | partner only | 84.3% → 84.7% | 75.5 / 95.0 / 82.5 → 75.5 / 95.0 / 83.5 | 75.5–95.0 → 75.5–95.0 |
| Pankratiast | Pit-Fighter | partner only | 86.8% → 87.5% | 81.0 / 95.0 / 84.5 → 81.0 / 95.0 / 86.5 | 81.0–95.0 → 81.0–95.0 |
| Pankratiast | Twisted | partner only | 84.3% → 84.7% | 75.5 / 95.0 / 82.5 → 75.5 / 95.0 / 83.5 | 75.5–95.0 → 75.5–95.0 |

#### Level 10

In the 50–92% band: **6/36 → 6/36**.
No previously in-band Path moved out of the band.

| Calling | Path | Change source | Mean win | Partner wins (H / C / Y) | Partner spread |
|---|---|---|---|---|---|
| Vanguard | Hoplite | none | 93.3% → 93.3% | 81.5 / 99.5 / 99.0 → 81.5 / 99.5 / 99.0 | 81.5–99.5 → 81.5–99.5 |
| Vanguard | Breacher | partner only | 95.3% → 95.5% | 89.0 / 99.5 / 97.5 → 89.0 / 99.5 / 98.0 | 89.0–99.5 → 89.0–99.5 |
| Vanguard | Hollowed | none | 69.3% → 69.3% | 10.5 / 99.5 / 98.0 → 10.5 / 99.5 / 98.0 | 10.5–99.5 → 10.5–99.5 |
| Huscarl | Shieldbiter | partner only | 66.2% → 66.3% | 7.0 / 98.5 / 93.0 → 7.0 / 98.5 / 93.5 | 7.0–98.5 → 7.0–98.5 |
| Huscarl | Hearth-Sworn | partner only | 68.2% → 68.8% | 10.0 / 100.0 / 94.5 → 10.0 / 100.0 / 96.5 | 10.0–100.0 → 10.0–100.0 |
| Huscarl | Rotblood | partner only | 73.7% → 74.0% | 25.5 / 99.5 / 96.0 → 25.5 / 99.5 / 97.0 | 25.5–99.5 → 25.5–99.5 |
| Outrider | Horse-Archer | direct | 92.2% → 92.5% | 97.0 / 97.5 / 82.0 → 97.0 / 97.5 / 83.0 | 82.0–97.5 → 83.0–97.5 |
| Outrider | Saboteur | partner only | 97.0% → 96.7% | 99.0 / 97.0 / 95.0 → 99.0 / 97.0 / 94.0 | 95.0–99.0 → 94.0–99.0 |
| Outrider | Carrier | partner only | 97.2% → 96.8% | 99.5 / 97.0 / 95.0 → 99.5 / 97.0 / 94.0 | 95.0–99.5 → 94.0–99.5 |
| Marksman | Yeoman | direct | 98.0% → 98.5% | 94.5 / 100.0 / 99.5 → 95.5 / 100.0 / 100.0 | 94.5–100.0 → 95.5–100.0 |
| Marksman | Long Watch | direct | 97.2% → 98.2% | 92.5 / 100.0 / 99.0 → 95.5 / 99.5 / 99.5 | 92.5–100.0 → 95.5–99.5 |
| Marksman | Seepsight | partner only | 97.2% → 97.0% | 92.5 / 100.0 / 99.0 → 92.5 / 100.0 / 98.5 | 92.5–100.0 → 92.5–100.0 |
| Warden | Templar | partner only | 95.5% → 95.7% | 87.0 / 100.0 / 99.5 → 87.0 / 100.0 / 100.0 | 87.0–100.0 → 87.0–100.0 |
| Warden | Last Bastion | none | 94.0% → 94.0% | 82.0 / 100.0 / 100.0 → 82.0 / 100.0 / 100.0 | 82.0–100.0 → 82.0–100.0 |
| Warden | Penitent | partner only | 94.2% → 94.3% | 84.0 / 100.0 / 98.5 → 84.0 / 100.0 / 99.0 | 84.0–100.0 → 84.0–100.0 |
| Chaplain | Corpsman | none | 97.5% → 97.5% | 92.5 / 100.0 / 100.0 → 92.5 / 100.0 / 100.0 | 92.5–100.0 → 92.5–100.0 |
| Chaplain | Bell-Keeper | none | 95.5% → 95.5% | 86.5 / 100.0 / 100.0 → 86.5 / 100.0 / 100.0 | 86.5–100.0 → 86.5–100.0 |
| Chaplain | Mender of the Choir | none | 97.8% → 97.8% | 93.5 / 100.0 / 100.0 → 93.5 / 100.0 / 100.0 | 93.5–100.0 → 93.5–100.0 |
| Archivist | Librarian of Ashes | none | 99.0% → 99.0% | 97.5 / 100.0 / 99.5 → 97.5 / 100.0 / 99.5 | 97.5–100.0 → 97.5–100.0 |
| Archivist | Strategist | partner only | 94.3% → 94.5% | 87.0 / 98.0 / 98.0 → 87.0 / 98.0 / 98.5 | 87.0–98.0 → 87.0–98.5 |
| Archivist | Whispered Archive | none | 98.3% → 98.3% | 95.5 / 100.0 / 99.5 → 95.5 / 100.0 / 99.5 | 95.5–100.0 → 95.5–100.0 |
| Relicborn | Lattice | partner only | 99.5% → 99.7% | 99.5 / 100.0 / 99.0 → 99.5 / 100.0 / 99.5 | 99.0–100.0 → 99.5–100.0 |
| Relicborn | Keyed | none | 99.8% → 99.8% | 100.0 / 100.0 / 99.5 → 100.0 / 100.0 / 99.5 | 99.5–100.0 → 99.5–100.0 |
| Relicborn | Fused | none | 99.5% → 99.5% | 99.0 / 100.0 / 99.5 → 99.0 / 100.0 / 99.5 | 99.0–100.0 → 99.0–100.0 |
| Seepbound | Voice of the Chorus | none | 91.5% → 91.5% | 84.5 / 98.0 / 92.0 → 84.5 / 98.0 / 92.0 | 84.5–98.0 → 84.5–98.0 |
| Seepbound | The Swarm | partner only | 99.5% → 99.7% | 99.5 / 100.0 / 99.0 → 99.5 / 100.0 / 99.5 | 99.0–100.0 → 99.5–100.0 |
| Seepbound | The Bloom | partner only | 99.8% → 99.7% | 99.5 / 100.0 / 100.0 → 99.5 / 100.0 / 99.5 | 99.5–100.0 → 99.5–100.0 |
| Herald | Drummer | partner only | 91.2% → 91.3% | 74.5 / 100.0 / 99.0 → 74.5 / 100.0 / 99.5 | 74.5–100.0 → 74.5–100.0 |
| Herald | Standard-Bearer | none | 93.5% → 93.5% | 83.5 / 99.5 / 97.5 → 83.5 / 99.5 / 97.5 | 83.5–99.5 → 83.5–99.5 |
| Herald | Hollow Voice | none | 92.8% → 92.8% | 79.5 / 99.5 / 99.5 → 79.5 / 99.5 / 99.5 | 79.5–99.5 → 79.5–99.5 |
| Mistwalker | Wolfkin | none | 98.3% → 98.3% | 95.0 / 100.0 / 100.0 → 95.0 / 100.0 / 100.0 | 95.0–100.0 → 95.0–100.0 |
| Mistwalker | Grove-Keeper | none | 98.7% → 98.7% | 96.0 / 100.0 / 100.0 → 96.0 / 100.0 / 100.0 | 96.0–100.0 → 96.0–100.0 |
| Mistwalker | Mycelial | none | 98.0% → 98.0% | 95.5 / 100.0 / 98.5 → 95.5 / 100.0 / 98.5 | 95.5–100.0 → 95.5–100.0 |
| Pankratiast | Olympian | none | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 |
| Pankratiast | Pit-Fighter | none | 99.8% → 99.8% | 99.5 / 100.0 / 100.0 → 99.5 / 100.0 / 100.0 | 99.5–100.0 → 99.5–100.0 |
| Pankratiast | Twisted | none | 99.3% → 99.3% | 100.0 / 100.0 / 98.0 → 100.0 / 100.0 / 98.0 | 98.0–100.0 → 98.0–100.0 |

## Third pass: triplines, distance and paid hits

This pass keeps the stock hard encounters and their existing lanes. Beside that reference it adds a prepared stock crossing, a spread fight with three waves on opposing approaches, a majority-Seep roster at each level, and the earlier grave pack. The simulator uses the same seeded dice for saves, attacks and prices. A placed line is spent by the first crossing foe even if it saves; on failure it falls prone. Rein Hand uses the same post-ranged-weapon-attack rule as the table. A far attack is at least 30 feet; the separate long-range band begins past a weapon's normal range. A damage rider pays only when it contributes damage after defences.

### How to reproduce and read the results

`node scripts/callings-balance.mjs 5 10 --hard --fights=100 --variants=stock,spread,seep`

Add `--json` for exact results or `--paths=horse-archer,saboteur,carrier,seepsight` for a quick subset. The comparison below uses 100 matched trials per partner and price mode (seeds 16–115 at level 5; 21–120 at level 10), three equal-weight partners, and paid results for all Seep-touched Paths. **Before** uses the current simulator/rosters with the base branch's Calling data (`9e910ee`); **after** swaps in this pass's data. Neither a different roster nor a changed tactic is counted as a before/after data gain. Untouched rows are unchanged because neither they nor the three partners had data edits. Stock geometry and RNG also reproduced the original simulator in a separate 216-group comparison (three paired trials per group; the new zero snare counters are excluded).

H / C / Y means Hoplite / Corpsman / Yeoman. Outrider and Marksman use the broken lane; all others use the open lane. Stock is shown for every Path; the variants compare the eleven named Paths. For judging: Saboteur uses the prepared stock crossing; Seepsight averages stock and Seep; Bell-Keeper averages stock and grave; Archivist and Relicborn are judged on spread. For the two-encounter readings, average each partner across the encounters before averaging partners, so an easier or longer fight cannot receive extra weight. Level 10 is checked against stock for regressions. Variants are diagnostics, not multiple chances to choose a preferred score.

### Level 5: judged results

**11/11 named Paths** and **36/36 overall** land in 50–92% on this 100-trial set. On the same rules before tuning, 33/36 were in range. Paths near an edge should not be read as more precise than the trials warrant.

| Path | Judgment | Win before → after | After H / C / Y | After spread |
|---|---|---:|---|---|
| Horse-Archer | stock | 34.3% → 59.0% | 86.0 / 53.0 / 38.0 | 38.0–86.0 |
| Saboteur | prepared | 29.7% → 52.7% | 84.0 / 45.0 / 29.0 | 29.0–84.0 |
| Carrier | stock | 29.7% → 52.3% | 77.0 / 42.0 / 38.0 | 38.0–77.0 |
| Seepsight | stock + seep | 67.0% → 69.7% | 70.5 / 73.5 / 65.0 | 65.0–73.5 |
| Bell-Keeper | stock + grave | 56.0% → 56.0% | 50.5 / 65.0 / 52.5 | 50.5–65.0 |
| Librarian of Ashes | spread | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 | 76.0–88.0 |
| Strategist | spread | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 | 76.0–88.0 |
| Whispered Archive | spread | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 | 76.0–88.0 |
| Lattice | spread | 87.3% → 87.3% | 94.0 / 90.0 / 78.0 | 78.0–94.0 |
| Keyed | spread | 87.3% → 87.3% | 94.0 / 90.0 / 78.0 | 78.0–94.0 |
| Fused | spread | 90.3% → 90.3% | 94.0 / 85.0 / 92.0 | 85.0–94.0 |
### Cross-check at 200 trials per partner

All eleven remain in band: Horse-Archer **58.0%**, prepared Saboteur **51.3%**, Carrier **54.3%**, blended Seepsight **67.9%**, blended Bell-Keeper **54.8%**, each Archivist Path **82.3%**, Lattice and Keyed **89.8%**, Fused **90.0%**. Saboteur was 49.3% without preparation; its prepared line triggered in 99.8% of fights and dropped a foe prone in 57.5%. Seepsight paid 5.04 marks per Seep fight on average; Carrier paid 4.38 per stock fight. Level 10's revised Outrider Paths were already above 92% in stock before this pass and remain above it; this guardrail prevents regressions of previously in-band Paths, not a claim that the level-10 stock test is well calibrated. The revised level-10 stock readings were 99.7% Horse-Archer, 99.3% Saboteur, 99.5% Carrier, and 97.0% Seepsight.

### Changes kept and limits

- **Horse-Archer:** Rein Hand now lets a ranged attack set up the next move, grants 30 feet after a ranged weapon attack, and rewards keeping a 30-foot lane with its first-hit rider. The cavalry Path improves by shooting and changing position, not by increasing Ambush for the whole Calling.
- **Saboteur:** Snare Wire keeps the ten-minute visible preparation and the Dexterity save. Sighting knots and a smoke-cord reaction keep the toolkit useful after the line goes off. The reaction reduces one blow at a time and competes with the other reactive defences; the wire itself gained no damage dice. The simulator abstracts the table's square-ahead placement by placing one line up to two squares past the party edge, toward the approaching threat, rather than planning a full map.
- **Carrier:** Dust Lung retains the poison-resisting invocation and gains one dust charge on the first ranged hit of the turn. The charge exacts a mark when it deals damage. Burst Satchel still has its different job as a later fail-safe on falling; it was not turned into another free damage button.
- **Seepsight:** Thread Reader stays a clue. The early Needle the Thread rider only works on ranged hits against the Seep and charges an actual rot mark as well as the Path's colour-vision cost. It cannot improve the Seep-free stock roster; the matched Seep roster checks whether its intended job now matters.
- **Bell-Keeper:** Passing Toll is unchanged; the grave and stock results together put this role in the requested range without buffing its already stronger undead encounter.
- **Archivist / Relicborn:** The alternate fight keeps XP and the stock roster, but opposing arrivals are separated in both time and position. The stock clustering is still reported, not rewritten. No SRD spell was changed. The simulator does not model a shared Ghostlight or Shardfire bonus as a source of the level-five spread wins; it still cannot assess all live spell selection, enemy specials, or between-fight attrition.

### Before and after by encounter

#### Level 5 · stock · 1,500 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Hoplite | 86.3% → 86.3% | 85.0 / 94.0 / 80.0 → 85.0 / 94.0 / 80.0 | 80.0–94.0 → 80.0–94.0 | — |
| Breacher | 84.3% → 84.3% | 83.0 / 93.0 / 77.0 → 83.0 / 93.0 / 77.0 | 77.0–93.0 → 77.0–93.0 | — |
| Hollowed | 91.7% → 91.7% | 97.0 / 95.0 / 83.0 → 97.0 / 95.0 / 83.0 | 83.0–97.0 → 83.0–97.0 | 0.00 / 0.34 / 0.00 → 0.00 / 0.34 / 0.00 |
| Shieldbiter | 82.0% → 82.0% | 82.0 / 96.0 / 68.0 → 82.0 / 96.0 / 68.0 | 68.0–96.0 → 68.0–96.0 | — |
| Hearth-Sworn | 87.0% → 87.0% | 81.0 / 96.0 / 84.0 → 81.0 / 96.0 / 84.0 | 81.0–96.0 → 81.0–96.0 | — |
| Rotblood | 81.7% → 81.7% | 80.0 / 95.0 / 70.0 → 80.0 / 95.0 / 70.0 | 70.0–95.0 → 70.0–95.0 | 0.00 / 0.00 / 1.10 → 0.00 / 0.00 / 1.10 |
| Horse-Archer | 34.3% → 59.0% | 51.0 / 36.0 / 16.0 → 86.0 / 53.0 / 38.0 | 16.0–51.0 → 38.0–86.0 | — |
| Saboteur | 29.7% → 49.7% | 52.0 / 29.0 / 8.0 → 83.0 / 40.0 / 26.0 | 8.0–52.0 → 26.0–83.0 | — |
| Carrier | 29.7% → 52.3% | 52.0 / 29.0 / 8.0 → 77.0 / 42.0 / 38.0 | 8.0–52.0 → 38.0–77.0 | 0.00 / 0.00 / 0.00 → 4.40 / 0.00 / 0.00 |
| Yeoman | 53.7% → 53.7% | 53.0 / 61.0 / 47.0 → 53.0 / 61.0 / 47.0 | 47.0–61.0 → 47.0–61.0 | — |
| Long Watch | 55.0% → 55.0% | 56.0 / 56.0 / 53.0 → 56.0 / 56.0 / 53.0 | 53.0–56.0 → 53.0–56.0 | — |
| Seepsight | 45.3% → 45.3% | 43.0 / 51.0 / 42.0 → 43.0 / 51.0 / 42.0 | 42.0–51.0 → 42.0–51.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Templar | 84.3% → 84.3% | 76.0 / 94.0 / 83.0 → 76.0 / 94.0 / 83.0 | 76.0–94.0 → 76.0–94.0 | — |
| Last Bastion | 82.0% → 82.0% | 74.0 / 93.0 / 79.0 → 74.0 / 93.0 / 79.0 | 74.0–93.0 → 74.0–93.0 | — |
| Penitent | 79.7% → 79.7% | 74.0 / 92.0 / 73.0 → 74.0 / 92.0 / 73.0 | 73.0–92.0 → 73.0–92.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Corpsman | 68.7% → 68.7% | 65.0 / 77.0 / 64.0 → 65.0 / 77.0 / 64.0 | 64.0–77.0 → 64.0–77.0 | — |
| Bell-Keeper | 47.0% → 47.0% | 34.0 / 57.0 / 50.0 → 34.0 / 57.0 / 50.0 | 34.0–57.0 → 34.0–57.0 | — |
| Mender of the Choir | 68.7% → 68.7% | 65.0 / 77.0 / 64.0 → 65.0 / 77.0 / 64.0 | 64.0–77.0 → 64.0–77.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Librarian of Ashes | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | — |
| Strategist | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | — |
| Whispered Archive | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 97.3% → 97.3% | 98.0 / 98.0 / 96.0 → 98.0 / 98.0 / 96.0 | 96.0–98.0 → 96.0–98.0 | — |
| Keyed | 97.3% → 97.3% | 98.0 / 98.0 / 96.0 → 98.0 / 98.0 / 96.0 | 96.0–98.0 → 96.0–98.0 | — |
| Fused | 96.7% → 96.7% | 98.0 / 97.0 / 95.0 → 98.0 / 97.0 / 95.0 | 95.0–98.0 → 95.0–98.0 | 0.00 / 0.00 / 1.94 → 0.00 / 0.00 / 1.94 |
| Voice of the Chorus | 71.0% → 71.0% | 82.0 / 66.0 / 65.0 → 82.0 / 66.0 / 65.0 | 65.0–82.0 → 65.0–82.0 | — |
| The Swarm | 73.0% → 73.0% | 80.0 / 68.0 / 71.0 → 80.0 / 68.0 / 71.0 | 68.0–80.0 → 68.0–80.0 | — |
| The Bloom | 72.3% → 72.3% | 80.0 / 69.0 / 68.0 → 80.0 / 69.0 / 68.0 | 68.0–80.0 → 68.0–80.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Drummer | 58.3% → 58.3% | 44.0 / 62.0 / 69.0 → 44.0 / 62.0 / 69.0 | 44.0–69.0 → 44.0–69.0 | — |
| Standard-Bearer | 69.3% → 69.3% | 60.0 / 75.0 / 73.0 → 60.0 / 75.0 / 73.0 | 60.0–75.0 → 60.0–75.0 | — |
| Hollow Voice | 58.3% → 58.3% | 44.0 / 62.0 / 69.0 → 44.0 / 62.0 / 69.0 | 44.0–69.0 → 44.0–69.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Wolfkin | 72.7% → 72.7% | 60.0 / 85.0 / 73.0 → 60.0 / 85.0 / 73.0 | 60.0–85.0 → 60.0–85.0 | — |
| Grove-Keeper | 74.3% → 74.3% | 64.0 / 78.0 / 81.0 → 64.0 / 78.0 / 81.0 | 64.0–81.0 → 64.0–81.0 | — |
| Mycelial | 74.3% → 74.3% | 64.0 / 78.0 / 81.0 → 64.0 / 78.0 / 81.0 | 64.0–81.0 → 64.0–81.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Olympian | 85.7% → 85.7% | 78.0 / 97.0 / 82.0 → 78.0 / 97.0 / 82.0 | 78.0–97.0 → 78.0–97.0 | — |
| Pit-Fighter | 89.3% → 89.3% | 84.0 / 97.0 / 87.0 → 84.0 / 97.0 / 87.0 | 84.0–97.0 → 84.0–97.0 | — |
| Twisted | 85.7% → 85.7% | 78.0 / 97.0 / 82.0 → 78.0 / 97.0 / 82.0 | 78.0–97.0 → 78.0–97.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |

#### Level 5 · spread · 1,500 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 66.3% → 90.3% | 91.0 / 52.0 / 56.0 → 99.0 / 84.0 / 88.0 | 52.0–91.0 → 84.0–99.0 | — |
| Saboteur | 67.7% → 86.3% | 92.0 / 56.0 / 55.0 → 96.0 / 81.0 / 82.0 | 55.0–92.0 → 81.0–96.0 | — |
| Carrier | 67.7% → 91.7% | 92.0 / 56.0 / 55.0 → 98.0 / 86.0 / 91.0 | 55.0–92.0 → 86.0–98.0 | 0.00 / 0.00 / 0.00 → 5.82 / 0.00 / 0.00 |
| Seepsight | 94.3% → 94.3% | 96.0 / 93.0 / 94.0 → 96.0 / 93.0 / 94.0 | 93.0–96.0 → 93.0–96.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Bell-Keeper | 80.3% → 80.3% | 69.0 / 83.0 / 89.0 → 69.0 / 83.0 / 89.0 | 69.0–89.0 → 69.0–89.0 | — |
| Librarian of Ashes | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 → 86.0 / 76.0 / 88.0 | 76.0–88.0 → 76.0–88.0 | — |
| Strategist | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 → 86.0 / 76.0 / 88.0 | 76.0–88.0 → 76.0–88.0 | — |
| Whispered Archive | 83.3% → 83.3% | 86.0 / 76.0 / 88.0 → 86.0 / 76.0 / 88.0 | 76.0–88.0 → 76.0–88.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 87.3% → 87.3% | 94.0 / 90.0 / 78.0 → 94.0 / 90.0 / 78.0 | 78.0–94.0 → 78.0–94.0 | — |
| Keyed | 87.3% → 87.3% | 94.0 / 90.0 / 78.0 → 94.0 / 90.0 / 78.0 | 78.0–94.0 → 78.0–94.0 | — |
| Fused | 90.3% → 90.3% | 94.0 / 85.0 / 92.0 → 94.0 / 85.0 / 92.0 | 85.0–94.0 → 85.0–94.0 | 0.00 / 0.00 / 12.32 → 0.00 / 0.00 / 12.32 |

#### Level 5 · seep · 1,500 XP (800 Seep XP)

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 65.0% → 82.0% | 89.0 / 79.0 / 27.0 → 100.0 / 81.0 / 65.0 | 27.0–89.0 → 65.0–100.0 | — |
| Saboteur | 62.3% → 76.3% | 91.0 / 67.0 / 29.0 → 100.0 / 82.0 / 47.0 | 29.0–91.0 → 47.0–100.0 | — |
| Carrier | 62.3% → 79.7% | 91.0 / 67.0 / 29.0 → 98.0 / 78.0 / 63.0 | 29.0–91.0 → 63.0–98.0 | 0.00 / 0.00 / 0.00 → 5.81 / 0.00 / 0.00 |
| Seepsight | 88.7% → 94.0% | 91.0 / 97.0 / 78.0 → 98.0 / 96.0 / 88.0 | 78.0–97.0 → 88.0–98.0 | 0.00 / 0.00 / 0.00 → 5.11 / 0.00 / 0.00 |
| Bell-Keeper | 91.0% → 91.0% | 90.0 / 96.0 / 87.0 → 90.0 / 96.0 / 87.0 | 87.0–96.0 → 87.0–96.0 | — |
| Librarian of Ashes | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | — |
| Strategist | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | — |
| Whispered Archive | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Keyed | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Fused | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | 0.00 / 0.00 / 2.77 → 0.00 / 0.00 / 2.77 |

#### Level 5 · grave · 1,500 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 28.3% → 28.3% | 58.0 / 19.0 / 8.0 → 58.0 / 19.0 / 8.0 | 8.0–58.0 → 8.0–58.0 | — |
| Saboteur | 28.0% → 28.0% | 59.0 / 15.0 / 10.0 → 59.0 / 15.0 / 10.0 | 10.0–59.0 → 10.0–59.0 | — |
| Carrier | 28.0% → 28.0% | 59.0 / 15.0 / 10.0 → 59.0 / 15.0 / 10.0 | 10.0–59.0 → 10.0–59.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Seepsight | 53.0% → 53.0% | 66.0 / 54.0 / 39.0 → 66.0 / 54.0 / 39.0 | 39.0–66.0 → 39.0–66.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Bell-Keeper | 65.0% → 65.0% | 67.0 / 73.0 / 55.0 → 67.0 / 73.0 / 55.0 | 55.0–73.0 → 55.0–73.0 | — |
| Librarian of Ashes | 66.0% → 66.0% | 84.0 / 53.0 / 61.0 → 84.0 / 53.0 / 61.0 | 53.0–84.0 → 53.0–84.0 | — |
| Strategist | 66.0% → 66.0% | 84.0 / 53.0 / 61.0 → 84.0 / 53.0 / 61.0 | 53.0–84.0 → 53.0–84.0 | — |
| Whispered Archive | 66.0% → 66.0% | 84.0 / 53.0 / 61.0 → 84.0 / 53.0 / 61.0 | 53.0–84.0 → 53.0–84.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 79.7% → 79.7% | 94.0 / 68.0 / 77.0 → 94.0 / 68.0 / 77.0 | 68.0–94.0 → 68.0–94.0 | — |
| Keyed | 79.7% → 79.7% | 94.0 / 68.0 / 77.0 → 94.0 / 68.0 / 77.0 | 68.0–94.0 → 68.0–94.0 | — |
| Fused | 78.3% → 78.3% | 94.0 / 65.0 / 76.0 → 94.0 / 65.0 / 76.0 | 65.0–94.0 → 65.0–94.0 | 0.00 / 0.00 / 3.07 → 0.00 / 0.00 / 3.07 |

#### Level 5 · prepared · 1,500 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 34.3% → 59.0% | 51.0 / 36.0 / 16.0 → 86.0 / 53.0 / 38.0 | 16.0–51.0 → 38.0–86.0 | — |
| Saboteur | 29.7% → 52.7% | 52.0 / 29.0 / 8.0 → 84.0 / 45.0 / 29.0 | 8.0–52.0 → 29.0–84.0 | — |
| Carrier | 29.7% → 52.3% | 52.0 / 29.0 / 8.0 → 77.0 / 42.0 / 38.0 | 8.0–52.0 → 38.0–77.0 | 0.00 / 0.00 / 0.00 → 4.40 / 0.00 / 0.00 |
| Seepsight | 45.3% → 45.3% | 43.0 / 51.0 / 42.0 → 43.0 / 51.0 / 42.0 | 42.0–51.0 → 42.0–51.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Bell-Keeper | 47.0% → 47.0% | 34.0 / 57.0 / 50.0 → 34.0 / 57.0 / 50.0 | 34.0–57.0 → 34.0–57.0 | — |
| Librarian of Ashes | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | — |
| Strategist | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | — |
| Whispered Archive | 93.0% → 93.0% | 96.0 / 90.0 / 93.0 → 96.0 / 90.0 / 93.0 | 90.0–96.0 → 90.0–96.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 97.3% → 97.3% | 98.0 / 98.0 / 96.0 → 98.0 / 98.0 / 96.0 | 96.0–98.0 → 96.0–98.0 | — |
| Keyed | 97.3% → 97.3% | 98.0 / 98.0 / 96.0 → 98.0 / 98.0 / 96.0 | 96.0–98.0 → 96.0–98.0 | — |
| Fused | 96.7% → 96.7% | 98.0 / 97.0 / 95.0 → 98.0 / 97.0 / 95.0 | 95.0–98.0 → 95.0–98.0 | 0.00 / 0.00 / 1.94 → 0.00 / 0.00 / 1.94 |

#### Level 10 · stock · 4,600 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Hoplite | 93.7% → 93.7% | 82.0 / 99.0 / 100.0 → 82.0 / 99.0 / 100.0 | 82.0–100.0 → 82.0–100.0 | — |
| Breacher | 97.3% → 97.3% | 93.0 / 100.0 / 99.0 → 93.0 / 100.0 / 99.0 | 93.0–100.0 → 93.0–100.0 | — |
| Hollowed | 70.0% → 70.0% | 12.0 / 100.0 / 98.0 → 12.0 / 100.0 / 98.0 | 12.0–100.0 → 12.0–100.0 | 0.00 / 0.72 / 0.00 → 0.00 / 0.72 / 0.00 |
| Shieldbiter | 66.3% → 66.3% | 9.0 / 98.0 / 92.0 → 9.0 / 98.0 / 92.0 | 9.0–98.0 → 9.0–98.0 | — |
| Hearth-Sworn | 69.7% → 69.7% | 12.0 / 100.0 / 97.0 → 12.0 / 100.0 / 97.0 | 12.0–100.0 → 12.0–100.0 | — |
| Rotblood | 75.7% → 75.7% | 31.0 / 100.0 / 96.0 → 31.0 / 100.0 / 96.0 | 31.0–100.0 → 31.0–100.0 | 0.00 / 0.00 / 12.37 → 0.00 / 0.00 / 12.37 |
| Horse-Archer | 92.7% → 99.7% | 99.0 / 97.0 / 82.0 → 99.0 / 100.0 / 100.0 | 82.0–99.0 → 99.0–100.0 | — |
| Saboteur | 97.0% → 99.3% | 100.0 / 97.0 / 94.0 → 100.0 / 99.0 / 99.0 | 94.0–100.0 → 99.0–100.0 | — |
| Carrier | 97.0% → 99.7% | 100.0 / 97.0 / 94.0 → 99.0 / 100.0 / 100.0 | 94.0–100.0 → 99.0–100.0 | 0.00 / 0.00 / 0.00 → 4.69 / 0.00 / 0.00 |
| Yeoman | 97.7% → 97.7% | 93.0 / 100.0 / 100.0 → 93.0 / 100.0 / 100.0 | 93.0–100.0 → 93.0–100.0 | — |
| Long Watch | 99.3% → 99.3% | 98.0 / 100.0 / 100.0 → 98.0 / 100.0 / 100.0 | 98.0–100.0 → 98.0–100.0 | — |
| Seepsight | 96.0% → 96.0% | 90.0 / 100.0 / 98.0 → 90.0 / 100.0 / 98.0 | 90.0–100.0 → 90.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Templar | 94.7% → 94.7% | 84.0 / 100.0 / 100.0 → 84.0 / 100.0 / 100.0 | 84.0–100.0 → 84.0–100.0 | — |
| Last Bastion | 94.0% → 94.0% | 82.0 / 100.0 / 100.0 → 82.0 / 100.0 / 100.0 | 82.0–100.0 → 82.0–100.0 | — |
| Penitent | 95.0% → 95.0% | 86.0 / 100.0 / 99.0 → 86.0 / 100.0 / 99.0 | 86.0–100.0 → 86.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Corpsman | 97.3% → 97.3% | 92.0 / 100.0 / 100.0 → 92.0 / 100.0 / 100.0 | 92.0–100.0 → 92.0–100.0 | — |
| Bell-Keeper | 94.7% → 94.7% | 84.0 / 100.0 / 100.0 → 84.0 / 100.0 / 100.0 | 84.0–100.0 → 84.0–100.0 | — |
| Mender of the Choir | 97.3% → 97.3% | 92.0 / 100.0 / 100.0 → 92.0 / 100.0 / 100.0 | 92.0–100.0 → 92.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Librarian of Ashes | 99.0% → 99.0% | 97.0 / 100.0 / 100.0 → 97.0 / 100.0 / 100.0 | 97.0–100.0 → 97.0–100.0 | — |
| Strategist | 94.3% → 94.3% | 88.0 / 98.0 / 97.0 → 88.0 / 98.0 / 97.0 | 88.0–98.0 → 88.0–98.0 | — |
| Whispered Archive | 99.0% → 99.0% | 97.0 / 100.0 / 100.0 → 97.0 / 100.0 / 100.0 | 97.0–100.0 → 97.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Keyed | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Fused | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | 0.00 / 0.00 / 6.81 → 0.00 / 0.00 / 6.81 |
| Voice of the Chorus | 91.3% → 91.3% | 85.0 / 97.0 / 92.0 → 85.0 / 97.0 / 92.0 | 85.0–97.0 → 85.0–97.0 | — |
| The Swarm | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| The Bloom | 99.3% → 99.3% | 99.0 / 100.0 / 99.0 → 99.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Drummer | 91.7% → 91.7% | 76.0 / 100.0 / 99.0 → 76.0 / 100.0 / 99.0 | 76.0–100.0 → 76.0–100.0 | — |
| Standard-Bearer | 95.3% → 95.3% | 89.0 / 99.0 / 98.0 → 89.0 / 99.0 / 98.0 | 89.0–99.0 → 89.0–99.0 | — |
| Hollow Voice | 93.3% → 93.3% | 81.0 / 100.0 / 99.0 → 81.0 / 100.0 / 99.0 | 81.0–100.0 → 81.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Wolfkin | 98.0% → 98.0% | 94.0 / 100.0 / 100.0 → 94.0 / 100.0 / 100.0 | 94.0–100.0 → 94.0–100.0 | — |
| Grove-Keeper | 98.3% → 98.3% | 95.0 / 100.0 / 100.0 → 95.0 / 100.0 / 100.0 | 95.0–100.0 → 95.0–100.0 | — |
| Mycelial | 97.3% → 97.3% | 95.0 / 100.0 / 97.0 → 95.0 / 100.0 / 97.0 | 95.0–100.0 → 95.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Olympian | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | — |
| Pit-Fighter | 99.7% → 99.7% | 99.0 / 100.0 / 100.0 → 99.0 / 100.0 / 100.0 | 99.0–100.0 → 99.0–100.0 | — |
| Twisted | 99.7% → 99.7% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |

#### Level 10 · spread · 4,600 XP

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Saboteur | 99.7% → 100.0% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 100.0 | 99.0–100.0 → 100.0–100.0 | — |
| Carrier | 99.7% → 100.0% | 100.0 / 100.0 / 99.0 → 100.0 / 100.0 / 100.0 | 99.0–100.0 → 100.0–100.0 | 0.00 / 0.00 / 0.00 → 5.75 / 0.00 / 0.00 |
| Seepsight | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Bell-Keeper | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Librarian of Ashes | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Strategist | 99.3% → 99.3% | 98.0 / 100.0 / 100.0 → 98.0 / 100.0 / 100.0 | 98.0–100.0 → 98.0–100.0 | — |
| Whispered Archive | 99.7% → 99.7% | 99.0 / 100.0 / 100.0 → 99.0 / 100.0 / 100.0 | 99.0–100.0 → 99.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Keyed | 100.0% → 100.0% | 100.0 / 100.0 / 100.0 → 100.0 / 100.0 / 100.0 | 100.0–100.0 → 100.0–100.0 | — |
| Fused | 99.3% → 99.3% | 98.0 / 100.0 / 100.0 → 98.0 / 100.0 / 100.0 | 98.0–100.0 → 98.0–100.0 | 0.00 / 0.00 / 16.68 → 0.00 / 0.00 / 16.68 |

#### Level 10 · seep · 4,600 XP (2,400 Seep XP)

| Path | Mean win before → after | H / C / Y before → after | Spread before → after | Paid marks / drain / HP before → after |
|---|---:|---|---|---|
| Horse-Archer | 93.3% → 99.7% | 95.0 / 99.0 / 86.0 → 99.0 / 100.0 / 100.0 | 86.0–99.0 → 99.0–100.0 | — |
| Saboteur | 95.7% → 99.3% | 97.0 / 98.0 / 92.0 → 100.0 / 100.0 / 98.0 | 92.0–98.0 → 98.0–100.0 | — |
| Carrier | 95.7% → 98.0% | 97.0 / 98.0 / 92.0 → 100.0 / 99.0 / 95.0 | 92.0–98.0 → 95.0–100.0 | 0.00 / 0.00 / 0.00 → 5.20 / 0.00 / 0.00 |
| Seepsight | 98.7% → 94.7% | 96.0 / 100.0 / 100.0 → 85.0 / 100.0 / 99.0 | 96.0–100.0 → 85.0–100.0 | 0.00 / 0.00 / 0.00 → 5.07 / 0.00 / 0.00 |
| Bell-Keeper | 96.3% → 96.3% | 90.0 / 100.0 / 99.0 → 90.0 / 100.0 / 99.0 | 90.0–100.0 → 90.0–100.0 | — |
| Librarian of Ashes | 99.0% → 99.0% | 98.0 / 100.0 / 99.0 → 98.0 / 100.0 / 99.0 | 98.0–100.0 → 98.0–100.0 | — |
| Strategist | 96.7% → 96.7% | 94.0 / 100.0 / 96.0 → 94.0 / 100.0 / 96.0 | 94.0–100.0 → 94.0–100.0 | — |
| Whispered Archive | 99.0% → 99.0% | 98.0 / 100.0 / 99.0 → 98.0 / 100.0 / 99.0 | 98.0–100.0 → 98.0–100.0 | 0.00 / 0.00 / 0.00 → 0.00 / 0.00 / 0.00 |
| Lattice | 99.3% → 99.3% | 99.0 / 100.0 / 99.0 → 99.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | — |
| Keyed | 99.3% → 99.3% | 99.0 / 100.0 / 99.0 → 99.0 / 100.0 / 99.0 | 99.0–100.0 → 99.0–100.0 | — |
| Fused | 99.3% → 99.3% | 98.0 / 100.0 / 100.0 → 98.0 / 100.0 / 100.0 | 98.0–100.0 → 98.0–100.0 | 0.00 / 0.00 / 4.20 → 0.00 / 0.00 / 4.20 |

## Dot round 3: tuning on the seven-fight pools

Matched baseline: `34e5a96`. Seed 13, 64 trials per partner per encounter; each of seven encounters and each of the Hoplite, Corpsman and Yeoman partners weighs the same. The full paired results below include changes caused by those partners, not just changes to a Path's own features.

```sh
node scripts/callings-balance.mjs 5 10 --fights=64
node scripts/callings-balance.mjs 10 --deadly --fights=64
```

### At the table

- **Vanguard:** Ward holds 2 at level 5 instead of 5; lower levels retain at least 1. Level 10 and later retain the prior capacity and the refill after an untouched round. Shield Rim and Packed Wound are unchanged.
- **Pankratiast:** Inside Elbow now adds 1 piercing damage to the first hit each turn only while bloodied and surrounded, rather than adding 1d4 every turn. Olympian and Twisted are unchanged; the weaker level-five Hoplite partner is enough to bring their measured means in.
- **Back line:** ten level 6+ features invoke once per short rest. The benefit lasts at most a minute, only while two or more living foes are within 5 feet. They resist selected damage types while it holds. Most address weapon damage; the final pass gives Yeoman bludgeoning and fire only, Bell-Keeper and Standard-Bearer bludgeoning only, and Hollow Voice piercing and slashing only. Seepsight keeps fire; Carrier covers fire and necrotic as well as weapons to compensate for the weaker Yeoman pairing. The Seep-touched features keep their Paths' written costs; prices do not add outgoing damage. **Needle the Thread**, the placed tripline and the Carrier's current attack rider are unchanged.

### Simulator parity and verification

- The simulator can now invoke this specific crowd-resistance shape before closing: two foes within 5 feet, or close enough to threaten a crush (a melee foe up to 20 feet). The invocation uses the existing short-rest charge without spending the simulated bonus action, as in the tabletop's generic feature use. Resistance still checks for **two foes within 5 feet on each actual hit**. Activation and `(shielded)` counters are separate. Neither the generated pool nor the stock encounter rules changed.
- The regression test verifies no solo activation, protection only in the crush, at most one invocation and no loss of the Outrider's Slip Away. The legacy JSON fingerprint retains the old Ward and old Path/partner data for an apples-to-apples check. The existing Ward test now verifies the actual capacity progression, as well as the legacy missing-data fallback.
- In a local Chromium tabletop scene with two wolves, each of the ten features reduced an otherwise 8-point hit to 4 when active and crowded, did not reduce it against one wolf, rejected a second activation, and recovered one charge after short rest. No live-engine source or built HTML is in this change.


### Follow-up for Claude

- **Relicborn:** the excess persists on all three Paths because `heroStats()` still inherits the default Sorcerer subclass's natural armour (10 + Dexterity + Charisma without worn armour) and +1 HP per level. Neither is an editable Calling statistic. The Relicborn Path features with mechanics do not explain the shared level-five result. Keep the Path data as-is rather than adding unrelated drawbacks or changing the simulator alone. A Relicborn-only experiment applied one less natural AC and half the inherited HP (round down), without altering classic Sorcerers or Ground Wire. It put Lattice and Keyed at 91.74% and Fused at 91.07% in level-five hard on the matched fixture, and 89.21%, 90.03%, and 89.21% respectively in level-ten deadly with the original partner data. This was an unshipped counterfactual, requiring a live rule change in `heroStats()`.
- **Saboteur:** Low Smoke raises the matched worst fight from 14.58% to 16.67%, short of the 25% target. Saboteur’s partner swing narrows from 29.91 to 24.78 points, and Carrier’s from 25.67 to 22.32. Extra ordinary movement, ally mitigation and even a deliberately broad resistance/temporary-HP prototype failed to solve it. The existing Snare Wire reaction already absorbs many opening hits; the missing tool is a single paid interruption before the rest of the crowd attacks. Consider an immediate opportunity-attack-free withdrawal or a short, save-gated push when the second foe closes, once per short rest with no damage. The live engine does not currently support that charged reaction; it needs a paired tabletop and simulator check before tuning.
- Fresh-rest win fractions measure a specific pool, not all maps or actual table play. No blanket buffs or benchmark changes were used to force thresholds.

### Matched results

| Benchmark | In band, before → after | Worst fight >25%, targeted paths | New >95% crossings |
|---|---|---|---|
| 5 hard | 28/36 → 33/36 | — | — |
| 10 deadly | 33/36 → 33/36 | 0/10 → 9/10 | — |
| 10 hard | 21/36 → 21/36 | — | None |

<details>
<summary>5 hard: 36 matched rows</summary>

| Path | Pool mean | Worst fight | Partner swing (pp) |
|---|---:|---|---:|
| Librarian of Ashes | 88.84% → 88.62% | Close assault 59.38% → Close assault 59.38% | 3.79 → 3.57 |
| Strategist | 88.84% → 88.62% | Close assault 59.38% → Close assault 59.38% | 3.79 → 3.57 |
| Whispered Archive | 88.84% → 88.62% | Close assault 59.38% → Close assault 59.38% | 3.79 → 3.57 |
| Bell-Keeper | 78.42% → 77.23% | Swarm 29.17% → Swarm 29.17% | 9.38 → 12.95 |
| Corpsman | 84.15% → 83.33% | Swarm 40.63% → Swarm 40.10% | 8.71 → 11.16 |
| Mender of the Choir | 84.15% → 83.33% | Swarm 40.63% → Swarm 40.10% | 8.71 → 11.16 |
| Drummer | 79.76% → 78.65% | Swarm 31.77% → Swarm 30.73% | 7.81 → 11.16 |
| Hollow Voice | 79.76% → 78.65% | Swarm 31.77% → Swarm 30.73% | 7.81 → 11.16 |
| Standard-Bearer | 83.41% → 82.29% | Swarm 45.31% → Swarm 45.31% | 8.71 → 12.05 |
| Hearth-Sworn | 90.70% → 89.73% | Swarm 75.00% → Swarm 72.40% | 6.92 → 9.82 |
| Rotblood | 89.51% → 88.62% | Swarm 69.27% → Swarm 66.67% | 3.79 → 6.25 |
| Shieldbiter | 88.54% → 87.65% | Swarm 67.19% → Swarm 65.10% | 6.03 → 6.92 |
| Long Watch | 82.22% → 80.51% | Swarm 37.50% → Swarm 34.90% | 8.26 → 8.26 |
| Seepsight | 80.06% → 79.24% | Swarm 29.17% → Swarm 27.08% | 8.71 → 8.71 |
| Yeoman | 82.44% → 81.77% | Swarm 28.65% → Swarm 27.08% | 8.26 → 8.26 |
| Grove-Keeper | 86.68% → 86.53% | Swarm 53.13% → Swarm 52.08% | 5.58 → 6.03 |
| Mycelial | 86.68% → 86.53% | Swarm 53.13% → Swarm 52.08% | 5.58 → 6.03 |
| Wolfkin | 88.62% → 88.32% | Swarm 60.94% → Swarm 61.98% | 9.38 → 10.27 |
| Carrier | 78.65% → 77.83% | Swarm 30.21% → Swarm 28.13% | 17.86 → 15.40 |
| Horse-Archer | 82.29% → 82.22% | Swarm 44.79% → Swarm 44.27% | 15.18 → 14.96 |
| Saboteur | 73.96% → 73.21% | Swarm 29.69% → Swarm 28.13% | 21.43 → 19.20 |
| Olympian | 92.63% → 91.74% | Swarm 70.31% → Swarm 69.27% | 6.92 → 9.60 |
| Pit-Fighter | 94.20% → 91.96% | Swarm 73.96% → Swarm 70.83% | 4.91 → 9.60 |
| Twisted | 92.63% → 91.74% | Swarm 70.31% → Swarm 69.27% | 6.92 → 9.60 |
| Fused | 94.05% → 93.97% | Close assault 79.69% → Close assault 79.69% | 4.24 → 4.02 |
| Keyed | 95.01% → 94.94% | Close assault 81.77% → Close assault 81.77% | 3.79 → 3.57 |
| Lattice | 95.01% → 94.94% | Close assault 81.77% → Close assault 81.77% | 3.79 → 3.57 |
| The Bloom | 83.48% → 82.59% | Close assault 55.21% → Close assault 53.65% | 10.04 → 7.37 |
| The Swarm | 86.24% → 85.64% | Swarm 52.08% → Swarm 50.52% | 5.36 → 3.57 |
| Voice of the Chorus | 81.85% → 81.25% | Swarm 50.00% → Swarm 48.96% | 11.16 → 9.38 |
| Breacher | 90.77% → 88.84% | Close assault 70.83% → Close assault 68.23% | 1.79 → 3.57 |
| Hollowed | 93.68% → 91.67% | Swarm 80.73% → Swarm 75.00% | 2.46 → 0.67 |
| Hoplite | 93.38% → 91.89% | Swarm 76.04% → Swarm 72.92% | 2.01 → 2.01 |
| Last Bastion | 89.88% → 89.36% | Swarm 63.02% → Swarm 61.98% | 10.04 → 11.61 |
| Penitent | 89.58% → 89.06% | Swarm 60.94% → Swarm 59.90% | 8.71 → 10.27 |
| Templar | 91.96% → 91.29% | Swarm 69.79% → Swarm 66.67% | 6.25 → 8.26 |

</details>

<details>
<summary>10 deadly: 36 matched rows</summary>

| Path | Pool mean | Worst fight | Partner swing (pp) |
|---|---:|---|---:|
| Librarian of Ashes | 88.17% → 88.54% | Close assault 56.77% → Close assault 56.77% | 4.91 → 4.91 |
| Strategist | 80.73% → 81.32% | Swarm 44.27% → Close assault 44.27% | 7.59 → 6.70 |
| Whispered Archive | 86.76% → 87.13% | Swarm 54.69% → Close assault 56.77% | 5.36 → 5.36 |
| Bell-Keeper | 75.00% → 78.05% | Swarm 17.19% → Swarm 27.08% | 15.18 → 12.50 |
| Corpsman | 82.14% → 82.44% | Swarm 43.23% → Swarm 44.79% | 15.40 → 15.40 |
| Mender of the Choir | 83.85% → 84.08% | Swarm 47.92% → Swarm 49.48% | 16.52 → 16.52 |
| Drummer | 74.11% → 80.51% | Swarm 19.79% → Close assault 36.46% | 17.19 → 11.38 |
| Hollow Voice | 74.93% → 79.24% | Swarm 21.88% → Swarm 33.85% | 20.09 → 16.52 |
| Standard-Bearer | 74.48% → 76.93% | Swarm 17.71% → Swarm 27.08% | 16.52 → 18.08 |
| Hearth-Sworn | 83.33% → 83.56% | Swarm 45.83% → Swarm 45.83% | 16.29 → 16.29 |
| Rotblood | 80.43% → 80.73% | Close assault 34.90% → Close assault 34.90% | 13.17 → 13.17 |
| Shieldbiter | 79.32% → 79.69% | Close assault 35.42% → Close assault 35.42% | 14.96 → 14.96 |
| Long Watch | 71.73% → 79.02% | Swarm 14.58% → Close assault 33.33% | 16.52 → 16.96 |
| Seepsight | 69.27% → 76.93% | Swarm 7.29% → Swarm 26.56% | 16.07 → 15.18 |
| Yeoman | 73.96% → 76.64% | Swarm 19.79% → Swarm 27.08% | 15.40 → 15.85 |
| Grove-Keeper | 88.32% → 88.69% | Swarm 59.38% → Swarm 61.98% | 10.94 → 10.94 |
| Mycelial | 86.90% → 87.35% | Swarm 47.40% → Swarm 49.48% | 10.27 → 10.27 |
| Wolfkin | 87.43% → 87.87% | Swarm 50.52% → Swarm 53.13% | 8.71 → 8.71 |
| Carrier | 74.93% → 77.60% | Swarm 19.27% → Swarm 27.60% | 25.67 → 22.32 |
| Horse-Archer | 76.86% → 77.90% | Swarm 28.13% → Swarm 28.13% | 24.11 → 20.98 |
| Saboteur | 66.44% → 68.82% | Swarm 14.58% → Swarm 16.67% | 29.91 → 24.78 |
| Olympian | 90.18% → 90.40% | Swarm 66.67% → Swarm 68.23% | 6.70 → 6.03 |
| Pit-Fighter | 89.66% → 89.43% | Swarm 64.58% → Swarm 64.06% | 6.47 → 6.25 |
| Twisted | 88.91% → 89.21% | Swarm 63.02% → Close assault 64.06% | 8.26 → 7.37 |
| Fused | 92.63% → 93.15% | Close assault 72.40% → Close assault 72.40% | 5.36 → 3.79 |
| Keyed | 93.82% → 94.42% | Close assault 73.44% → Close assault 73.44% | 4.24 → 2.46 |
| Lattice | 92.63% → 93.45% | Close assault 73.96% → Close assault 73.96% | 6.03 → 3.57 |
| The Bloom | 82.44% → 82.96% | Swarm 39.58% → Swarm 40.10% | 8.93 → 7.37 |
| The Swarm | 84.38% → 85.27% | Swarm 36.46% → Swarm 39.06% | 11.38 → 8.71 |
| Voice of the Chorus | 70.83% → 75.45% | Swarm 17.71% → Close assault 28.13% | 10.27 → 9.60 |
| Breacher | 85.42% → 85.34% | Swarm 45.83% → Swarm 45.31% | 6.70 → 6.92 |
| Hollowed | 86.61% → 87.13% | Swarm 50.52% → Swarm 53.65% | 8.93 → 7.37 |
| Hoplite | 91.37% → 91.82% | Swarm 61.98% → Swarm 64.06% | 10.27 → 10.27 |
| Last Bastion | 84.90% → 84.45% | Swarm 45.83% → Swarm 42.19% | 19.42 → 19.42 |
| Penitent | 82.44% → 83.04% | Swarm 30.21% → Swarm 32.29% | 16.74 → 16.74 |
| Templar | 85.12% → 85.49% | Swarm 44.79% → Swarm 45.83% | 20.98 → 20.98 |

</details>

<details>
<summary>10 hard: 36 matched rows</summary>

| Path | Pool mean | Worst fight | Partner swing (pp) |
|---|---:|---|---:|
| Librarian of Ashes | 97.25% → 97.25% | Swarm 87.50% → Swarm 87.50% | 5.13 → 5.13 |
| Strategist | 92.71% → 92.49% | Swarm 72.92% → Swarm 71.35% | 8.71 → 9.38 |
| Whispered Archive | 97.10% → 97.10% | Swarm 86.46% → Swarm 86.46% | 5.58 → 5.58 |
| Bell-Keeper | 90.63% → 91.15% | Swarm 58.85% → Swarm 62.50% | 14.29 → 13.17 |
| Corpsman | 93.82% → 93.75% | Swarm 71.88% → Swarm 71.88% | 10.27 → 10.27 |
| Mender of the Choir | 94.20% → 94.20% | Swarm 71.35% → Swarm 71.35% | 10.94 → 10.94 |
| Drummer | 88.76% → 93.60% | Swarm 44.79% → Swarm 64.06% | 10.71 → 4.02 |
| Hollow Voice | 89.73% → 93.75% | Swarm 45.83% → Swarm 58.85% | 12.72 → 1.79 |
| Standard-Bearer | 88.47% → 89.14% | Swarm 40.63% → Swarm 43.75% | 8.48 → 6.92 |
| Hearth-Sworn | 92.63% → 93.38% | Swarm 53.13% → Swarm 56.77% | 7.37 → 5.13 |
| Rotblood | 93.23% → 93.68% | Swarm 57.81% → Swarm 60.42% | 5.13 → 3.79 |
| Shieldbiter | 90.63% → 91.15% | Swarm 44.79% → Swarm 46.88% | 7.81 → 6.25 |
| Long Watch | 88.69% → 90.92% | Swarm 56.25% → Swarm 64.06% | 10.49 → 11.61 |
| Seepsight | 87.05% → 90.10% | Swarm 54.17% → Swarm 61.46% | 15.18 → 10.94 |
| Yeoman | 88.91% → 89.58% | Swarm 57.81% → Swarm 60.42% | 11.83 → 10.71 |
| Grove-Keeper | 97.32% → 97.32% | Swarm 85.94% → Swarm 85.94% | 5.80 → 5.80 |
| Mycelial | 97.17% → 97.25% | Swarm 84.38% → Swarm 84.90% | 4.24 → 4.24 |
| Wolfkin | 96.58% → 96.65% | Swarm 80.21% → Swarm 80.73% | 5.36 → 5.36 |
| Carrier | 86.68% → 88.17% | Swarm 40.10% → Swarm 43.75% | 15.63 → 14.73 |
| Horse-Archer | 89.73% → 90.03% | Swarm 44.27% → Swarm 45.31% | 13.84 → 12.95 |
| Saboteur | 85.12% → 86.61% | Swarm 45.31% → Swarm 48.96% | 22.10 → 19.20 |
| Olympian | 97.32% → 97.69% | Swarm 82.29% → Swarm 84.90% | 2.46 → 1.56 |
| Pit-Fighter | 97.02% → 96.80% | Swarm 80.21% → Swarm 79.69% | 2.90 → 1.12 |
| Twisted | 96.35% → 96.65% | Swarm 77.60% → Swarm 79.69% | 2.46 → 1.56 |
| Fused | 99.11% → 99.11% | Close assault 96.35% → Close assault 96.35% | 1.12 → 1.12 |
| Keyed | 99.18% → 99.18% | Close assault 96.88% → Close assault 96.88% | 1.34 → 1.34 |
| Lattice | 99.18% → 99.18% | Close assault 97.40% → Close assault 97.40% | 1.34 → 1.34 |
| The Bloom | 96.06% → 96.06% | Swarm 83.85% → Swarm 83.85% | 4.24 → 4.24 |
| The Swarm | 94.64% → 94.64% | Close assault 81.25% → Close assault 81.25% | 7.59 → 7.59 |
| Voice of the Chorus | 83.85% → 85.94% | Swarm 43.75% → Swarm 47.92% | 16.96 → 17.63 |
| Breacher | 93.68% → 93.90% | Swarm 60.42% → Swarm 61.98% | 8.71 → 8.04 |
| Hollowed | 93.08% → 93.23% | Swarm 58.85% → Swarm 59.90% | 10.49 → 10.04 |
| Hoplite | 95.61% → 95.76% | Swarm 71.88% → Swarm 72.92% | 3.57 → 3.13 |
| Last Bastion | 96.58% → 96.65% | Swarm 83.33% → Swarm 83.85% | 5.80 → 5.80 |
| Penitent | 94.72% → 94.79% | Swarm 75.52% → Swarm 75.52% | 7.37 → 7.37 |
| Templar | 96.35% → 96.35% | Swarm 80.73% → Swarm 80.73% | 4.91 → 4.91 |

</details>
