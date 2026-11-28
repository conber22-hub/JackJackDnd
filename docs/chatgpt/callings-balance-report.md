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
