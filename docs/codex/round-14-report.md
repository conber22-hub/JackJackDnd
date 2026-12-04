# Codex, round 14: the report (pull request #128)

Saved from the pull request's description, so the next tuning pass can read it in the repository. Reproduce with the commands below.

## Round 14: no single roster sets a Path’s ranking

- Each level and difficulty has seven independently seeded, XP-capped encounters: a swarm of weaker enemies, one large foe, a ranged line, a weapon-resistant lead, a Seep majority by both bodies and XP, close assault, and spread reinforcements.
- Each shape has one vote. Within a role, the generator picks from the largest permitted XP band and prefers distinct names in that band. Close assault starts near the party and favours stronger listed attacks within each eligible XP band, without selecting on Path performance. The solo can leave XP unspent. It is a dry-land lane, so swim-dependent foes are excluded.
- All Paths face the same draw and matched trial seeds. Pool win rate weights encounters and partners equally. **Fight swing** compares the worst and best encounter means, averaged over partners. **Partner swing** compares the three partner means, averaged over encounters. The JSON preserves the individual matchup means and triggered mechanics.
- The tripline, post-shot step, distance bands, paid bonus damage and waves are unchanged. The pool runs Seep Paths with prices on and does not assume advance prep. The single-fight runner still supports stock, spread, Seep, grave and prepared cases.

```sh
node scripts/callings-balance.mjs 5 10 --fights=64
node scripts/callings-balance.mjs 10 --deadly --seed=41 --json
node scripts/callings-balance.mjs 10 --single-fight --hard --variants=stock
```

## Results to use for the next tuning pass

Seed 13, 64 trials per partner per encounter, or 1,344 per Path per tier. H / C / Y are Hoplite / Corpsman / Yeoman. Outrider and Marksman use the broken lane; the others use open.

| Reading | Range | Above 95% | Outside 50–92% | Worst fight under 25% | Partner swing over 30 pp |
|---|---:|---:|---:|---:|---:|
| Level 5 hard | 73.96%–95.01% | 2/36 | 8/36 | 0/36 | 0/36 |
| Level 10 deadly | 66.44%–93.82% | 0/36 | 3/36 | 10/36 | 0/36 |
| Level 10 hard | 83.85%–99.18% | 15/36 | 24/36 | 0/36 | 0/36 |

**Use deadly at level 10.** The spread is 27.38 percentage points, versus 15.33 for hard, and none of the 36 Paths sits above 95%. Hard still has 15 above 95%, so keep it as a comparison rather than the tuning target. Saboteur has the largest main-run partner swing at 29.9 points, just below the 30-point flag.

### What drove the differences

- **The old axe outlier was mostly the matchup.** In the preserved level-10 stock run (same 64 trials), Shieldbiter and Hearth-Sworn each win **7.8%** with Hoplite, versus **92–100%** with the other partners. On the hard pool they win **93.8%** and **96.0%** with Hoplite, and their largest partner gaps fall to **7.8 pp** and **7.4 pp**. The old sim applies the Pudding’s slashing immunity, not its Split reaction; the Ghost also resists weapon damage. Do not fix this by buffing the axe chassis.
- **The nasty fight still matters.** The level-10 deadly Swarm (Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy) isolates a real weakness against a crowd: Seepsight goes **7.3%** there even with Needle the Thread working in the separate Seep encounter. Most of the swarm is not Seep. Saboteur, Carrier, the other Marksmen, Bell-Keeper, Voice of the Chorus and the Heralds also have sub-25% swarm results. Most are comfortable in the full pool, so these are matchup warnings, not automatic buffs.
- **Seed sensitivity:** a separate 10-Path level-10 deadly spot-check (seed 41, 24 trials per partner per fight) still put Seepsight's worst swarm below 25% (23.6%). It flagged Saboteur (**39.9 pp**) and Carrier (**31.0 pp**) by partner, with Hoplite best and Yeoman last; both also rank those partners in that order in the main pool. Treat the exact threshold crossings as seed-sensitive; frontline support for the Outrider merits a check, especially with an unprepared Saboteur. Do not increase its tripline damage.

### Proposed data experiments, not changes in this PR

- **Level 5:** Relicborn is the clearest shared chassis candidate: Lattice and Keyed are both about **95%** even though neither has a simulated level-five Path damage rider, and Fused is **94%**. Test stepping down the shared early burst/defense one notch (one edit at a time); do not nerf all three Path riders. Check its best close-assault result with and without the shared protection before changing it.
- Hoplite and Hollowed also hold up against the level-five swarm (76.0% and 80.7%). Try a smaller early Vanguard Ward or a stricter refill cap in a paired comparison; leave Shield Rim and Packed Wound separate until the chassis effect is measured.
- Pit-Fighter reaches **96.9%** in level-five close assault; the Inside Elbow rider is repeatedly active there. A first pass could set that rider to a flat +2 instead of 1d4. Olympian and Twisted tie on this seed and are just over the band; leave their niche Path effects alone and check shared Focus/burst before making them weaker.
- For level 10, tune on **deadly**, retaining hard as a guardrail. Only the Relicborn Paths clear 92% there: Lattice 92.63%, Keyed 93.82%, Fused 92.63%. Retry the shared Relicborn chassis experiment at level 10, and check Ground Wire separately if Keyed still leads. Do not make blanket changes from the hard numbers. To help the low standalone swarm matchups, first check a narrow crowd-response hook rather than a permanent damage buff or an expansion of Seepsight’s Seep-only radiant rider.

**Limits:** Two fresh-rest heroes on one lane, one listed foe attack per turn, no full monster caster AI, Multiattack, Split, or day-long attrition. Features and rosters are evidence for follow-up A/B trials, not proof of causation. No Calling data, live game wiring, or generated HTML changed.

**Verification:** `npm test` (910 passed), `npm run build`, and an exact legacy JSON fingerprint across all five prior hard variants. The engine sweep covers every Calling, with and without each Path, across every encounter and all three tiers at levels 1–10.


## Complete tables

<details>
<summary>Level 5 hard: rosters, 36 Paths and flagged matchups</summary>

## Level 5 · hard · 1500 XP cap

- **Swarm** (1500 XP, seed 1191215518): Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg
- **Solo** (1100 XP, seed 1201429160): Flameskull
- **Ranged line** (1500 XP, seed 1387840378): Wererat (round 1, -45 ft.), Druid (round 1, +45 ft.), Centaur Trooper (round 1, -55 ft.), Scout (round 1, +55 ft.), Riding Horse (round 1, -65 ft.)
- **Weapon-resistant** (1500 XP, seed 1917159493): Mist Thing, Bandit Captain, Brown Bear, Gnoll Warrior, Animated Flying Sword
- **Seep majority** (1500 XP, seed 470251924): Seep-Husk, Seep-Husk, Seep-Husk, Seepling, Zombie
- **Close assault** (1500 XP, seed 665152231): Ogre Zombie (round 1, -10 ft.), Mimic (round 1, +10 ft.), Minotaur Skeleton (round 1, -15 ft.), Ape (round 1, +15 ft.), Giant Owl (round 1, -20 ft.)
- **Spread reinforcements** (1500 XP, seed 4041788100): Berserker (round 1, +45 ft.), Silver-Lung Miner (round 1, -45 ft.), Black Dragon Wyrmling (round 2, +55 ft.), Warhorse (round 2, -55 ft.), Giant Wolf Spider (round 2, +65 ft.)

| Calling | Path | Pool win | Worst fight | Best fight | Fight swing (pp) | Partner means (H / C / Y) | Partner swing (pp) |
|---|---|---:|---|---|---:|---|---:|
| Vanguard | Hoplite | 93.4% | Swarm 76.0% | Spread reinforcements 100.0% | 24.0 | 94.4% / 93.3% / 92.4% | 2.0 |
| Vanguard | Breacher | 90.8% | Close assault 70.8% | Spread reinforcements 100.0% | 29.2 | 90.2% / 92.0% / 90.2% | 1.8 |
| Vanguard | Hollowed | 93.7% | Swarm 80.7% | Spread reinforcements 100.0% | 19.3 | 95.3% / 92.9% / 92.9% | 2.5 |
| Huscarl | Shieldbiter | 88.5% | Swarm 67.2% | Spread reinforcements 100.0% | 32.8 | 87.7% / 92.0% / 85.9% | 6.0 |
| Huscarl | Hearth-Sworn | 90.7% | Swarm 75.0% | Spread reinforcements 100.0% | 25.0 | 87.9% / 94.9% / 89.3% | 6.9 |
| Huscarl | Rotblood | 89.5% | Swarm 69.3% | Spread reinforcements 100.0% | 30.7 | 88.4% / 92.0% / 88.2% | 3.8 |
| Outrider | Horse-Archer | 82.3% | Swarm 44.8% | Solo 100.0% | 55.2 | 92.2% / 77.0% / 77.7% | 15.2 |
| Outrider | Saboteur | 74.0% | Swarm 29.7% | Solo 100.0% | 70.3 | 86.4% / 70.5% / 65.0% | 21.4 |
| Outrider | Carrier | 78.6% | Swarm 30.2% | Solo 100.0% | 69.8 | 89.3% / 75.2% / 71.4% | 17.9 |
| Marksman | Yeoman | 82.4% | Swarm 28.6% | Seep majority 100.0% | 71.4 | 81.5% / 87.1% / 78.8% | 8.3 |
| Marksman | Long Watch | 82.2% | Swarm 37.5% | Seep majority 100.0% | 62.5 | 83.9% / 85.5% / 77.2% | 8.3 |
| Marksman | Seepsight | 80.1% | Swarm 29.2% | Solo 100.0% | 70.8 | 78.8% / 85.0% / 76.3% | 8.7 |
| Warden | Templar | 92.0% | Swarm 69.8% | Seep majority 100.0% | 30.2 | 88.6% / 94.9% / 92.4% | 6.3 |
| Warden | Last Bastion | 89.9% | Swarm 63.0% | Seep majority 100.0% | 37.0 | 84.6% / 94.6% / 90.4% | 10.0 |
| Warden | Penitent | 89.6% | Swarm 60.9% | Seep majority 100.0% | 39.1 | 84.6% / 93.3% / 90.8% | 8.7 |
| Chaplain | Corpsman | 84.2% | Swarm 40.6% | Spread reinforcements 100.0% | 59.4 | 79.7% / 88.4% / 84.4% | 8.7 |
| Chaplain | Bell-Keeper | 78.4% | Swarm 29.2% | Seep majority 100.0% | 70.8 | 73.7% / 83.0% / 78.6% | 9.4 |
| Chaplain | Mender of the Choir | 84.2% | Swarm 40.6% | Spread reinforcements 100.0% | 59.4 | 79.7% / 88.4% / 84.4% | 8.7 |
| Archivist | Librarian of Ashes | 88.8% | Close assault 59.4% | Spread reinforcements 100.0% | 40.6 | 90.2% / 90.0% / 86.4% | 3.8 |
| Archivist | Strategist | 88.8% | Close assault 59.4% | Spread reinforcements 100.0% | 40.6 | 90.2% / 90.0% / 86.4% | 3.8 |
| Archivist | Whispered Archive | 88.8% | Close assault 59.4% | Spread reinforcements 100.0% | 40.6 | 90.2% / 90.0% / 86.4% | 3.8 |
| Relicborn | Lattice | 95.0% | Close assault 81.8% | Spread reinforcements 100.0% | 18.2 | 96.4% / 96.0% / 92.6% | 3.8 |
| Relicborn | Keyed | 95.0% | Close assault 81.8% | Spread reinforcements 100.0% | 18.2 | 96.4% / 96.0% / 92.6% | 3.8 |
| Relicborn | Fused | 94.0% | Close assault 79.7% | Spread reinforcements 100.0% | 20.3 | 96.0% / 94.4% / 91.7% | 4.2 |
| Seepbound | Voice of the Chorus | 81.8% | Swarm 50.0% | Seep majority 100.0% | 50.0 | 87.7% / 81.3% / 76.6% | 11.2 |
| Seepbound | The Swarm | 86.2% | Swarm 52.1% | Spread reinforcements 100.0% | 47.9 | 89.5% / 85.0% / 84.2% | 5.4 |
| Seepbound | The Bloom | 83.5% | Close assault 55.2% | Seep majority 100.0% | 44.8 | 88.8% / 82.8% / 78.8% | 10.0 |
| Herald | Drummer | 79.8% | Swarm 31.8% | Spread reinforcements 100.0% | 68.2 | 75.7% / 83.5% / 80.1% | 7.8 |
| Herald | Standard-Bearer | 83.4% | Swarm 45.3% | Spread reinforcements 100.0% | 54.7 | 77.9% / 86.6% / 85.7% | 8.7 |
| Herald | Hollow Voice | 79.8% | Swarm 31.8% | Spread reinforcements 100.0% | 68.2 | 75.7% / 83.5% / 80.1% | 7.8 |
| Mistwalker | Wolfkin | 88.6% | Swarm 60.9% | Spread reinforcements 100.0% | 39.1 | 83.7% / 93.1% / 89.1% | 9.4 |
| Mistwalker | Grove-Keeper | 86.7% | Swarm 53.1% | Seep majority 100.0% | 46.9 | 83.9% / 89.5% / 86.6% | 5.6 |
| Mistwalker | Mycelial | 86.7% | Swarm 53.1% | Seep majority 100.0% | 46.9 | 83.9% / 89.5% / 86.6% | 5.6 |
| Pankratiast | Olympian | 92.6% | Swarm 70.3% | Spread reinforcements 100.0% | 29.7 | 90.2% / 97.1% / 90.6% | 6.9 |
| Pankratiast | Pit-Fighter | 94.2% | Swarm 74.0% | Spread reinforcements 100.0% | 26.0 | 92.0% / 96.9% / 93.8% | 4.9 |
| Pankratiast | Twisted | 92.6% | Swarm 70.3% | Spread reinforcements 100.0% | 29.7 | 90.2% / 97.1% / 90.6% | 6.9 |

**Range:** 74.0%–95.0%. **Above 95%:** 2/36.

**Pool mean outside 50–92% (8):**
- Hoplite: 93.4%; Swarm 76.0% (field 58.1%; Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg); active: Shield Rim ×1.00, Follow Through ×6.24, Ward ×2.62.
- Hollowed: 93.7%; Swarm 80.7% (field 58.1%; Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg); active: Packed Wound ×0.18, Follow Through ×6.42, Ward ×2.65.
- Lattice: 95.0%; Swarm 88.5% (field 58.1%; Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg); active: Furnace Heart ×1.35, Six-Sided Reflex ×1.17.
- Keyed: 95.0%; Swarm 88.5% (field 58.1%; Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg); active: Furnace Heart ×1.35, Six-Sided Reflex ×1.17.
- Fused: 94.0%; Swarm 87.0% (field 58.1%; Giant Hyena, Brown Bear, Giant Spider, Bugbear Warrior, Lion, Brass Dragon Wyrmling, Animated Armor, Worg); active: Split Filament ×0.14, Furnace Heart ×1.16, Six-Sided Reflex ×1.14.
- Olympian: 92.6%; Close assault 91.1% (field 65.7%; Ogre Zombie (round 1, -10 ft.), Mimic (round 1, +10 ft.), Minotaur Skeleton (round 1, -15 ft.), Ape (round 1, +15 ft.), Giant Owl (round 1, -20 ft.)); active: Follow Through ×4.42, Focus Points ×3.56.
- Pit-Fighter: 94.2%; Close assault 96.9% (field 65.7%; Ogre Zombie (round 1, -10 ft.), Mimic (round 1, +10 ft.), Minotaur Skeleton (round 1, -15 ft.), Ape (round 1, +15 ft.), Giant Owl (round 1, -20 ft.)); active: Inside Elbow ×4.43, Follow Through ×4.20, Focus Points ×3.44.
- Twisted: 92.6%; Close assault 91.1% (field 65.7%; Ogre Zombie (round 1, -10 ft.), Mimic (round 1, +10 ft.), Minotaur Skeleton (round 1, -15 ft.), Ape (round 1, +15 ft.), Giant Owl (round 1, -20 ft.)); active: Follow Through ×4.42, Focus Points ×3.56.

**Worst fight under 25% (0):**
- None.

**Partner swing over 30 pp (0):**
- None.


</details>

<details>
<summary>Level 10 deadly: rosters, 36 Paths and flagged matchups</summary>

## Level 10 · deadly · 6200 XP cap

- **Swarm** (5600 XP, seed 98717891): Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy
- **Solo** (5900 XP, seed 3583091727): Young Red Dragon
- **Ranged line** (6200 XP, seed 31105989): Ossuary Weaver (round 1, +45 ft.), Drider (round 1, -45 ft.), Lamia (round 1, +55 ft.), Pegasus (round 1, -55 ft.), Giant Frog (round 1, +65 ft.)
- **Weapon-resistant** (6200 XP, seed 2065177606): Invisible Stalker, Salamander, Revenant, Grave Ghoul, Hobgoblin Warrior
- **Seep majority** (6200 XP, seed 2911327889): Hollowstalker, Hollowstalker, Hollowstalker, Seep-Husk, Bloat-Mourner, Seepling, Giant Owl
- **Close assault** (6200 XP, seed 455275835): Medusa (round 1, +10 ft.), Wyvern (round 1, -10 ft.), Ettin (round 1, +15 ft.), Bandit Captain (round 1, -15 ft.), Animated Flying Sword (round 1, +20 ft.)
- **Spread reinforcements** (6200 XP, seed 2500432454): Hill Giant (round 1, +45 ft.), Hollowstalker (round 1, -45 ft.), Vampire Spawn (round 2, +55 ft.), Bugbear Stalker (round 2, -55 ft.), Cockatrice (round 2, +65 ft.)

| Calling | Path | Pool win | Worst fight | Best fight | Fight swing (pp) | Partner means (H / C / Y) | Partner swing (pp) |
|---|---|---:|---|---|---:|---|---:|
| Vanguard | Hoplite | 91.4% | Swarm 62.0% | Spread reinforcements 100.0% | 38.0 | 87.5% / 97.8% / 88.8% | 10.3 |
| Vanguard | Breacher | 85.4% | Swarm 45.8% | Seep majority 100.0% | 54.2 | 87.1% / 87.9% / 81.3% | 6.7 |
| Vanguard | Hollowed | 86.6% | Swarm 50.5% | Seep majority 100.0% | 49.5 | 85.7% / 91.5% / 82.6% | 8.9 |
| Huscarl | Shieldbiter | 79.3% | Close assault 35.4% | Seep majority 100.0% | 64.6 | 72.8% / 87.7% / 77.5% | 15.0 |
| Huscarl | Hearth-Sworn | 83.3% | Swarm 45.8% | Seep majority 100.0% | 54.2 | 75.4% / 91.7% / 82.8% | 16.3 |
| Huscarl | Rotblood | 80.4% | Close assault 34.9% | Solo 100.0% | 65.1 | 74.6% / 87.7% / 79.0% | 13.2 |
| Outrider | Horse-Archer | 76.9% | Swarm 28.1% | Solo 100.0% | 71.9 | 89.7% / 75.2% / 65.6% | 24.1 |
| Outrider | Saboteur | 66.4% | Swarm 14.6% | Solo 100.0% | 85.4 | 80.4% / 68.5% / 50.4% | 29.9 |
| Outrider | Carrier | 74.9% | Swarm 19.3% | Solo 100.0% | 80.7 | 87.5% / 75.4% / 61.8% | 25.7 |
| Marksman | Yeoman | 74.0% | Swarm 19.8% | Seep majority 100.0% | 80.2 | 68.3% / 83.7% / 69.9% | 15.4 |
| Marksman | Long Watch | 71.7% | Swarm 14.6% | Seep majority 100.0% | 85.4 | 66.5% / 82.6% / 66.1% | 16.5 |
| Marksman | Seepsight | 69.3% | Swarm 7.3% | Seep majority 100.0% | 92.7 | 63.6% / 79.7% / 64.5% | 16.1 |
| Warden | Templar | 85.1% | Swarm 44.8% | Seep majority 100.0% | 55.2 | 75.2% / 96.2% / 83.9% | 21.0 |
| Warden | Last Bastion | 84.9% | Swarm 45.8% | Seep majority 100.0% | 54.2 | 76.6% / 96.0% / 82.1% | 19.4 |
| Warden | Penitent | 82.4% | Swarm 30.2% | Seep majority 100.0% | 69.8 | 75.9% / 92.6% / 78.8% | 16.7 |
| Chaplain | Corpsman | 82.1% | Swarm 43.2% | Seep majority 100.0% | 56.8 | 75.0% / 90.4% / 81.0% | 15.4 |
| Chaplain | Bell-Keeper | 75.0% | Swarm 17.2% | Seep majority 100.0% | 82.8 | 67.9% / 83.0% / 74.1% | 15.2 |
| Chaplain | Mender of the Choir | 83.9% | Swarm 47.9% | Seep majority 100.0% | 52.1 | 75.4% / 92.0% / 84.2% | 16.5 |
| Archivist | Librarian of Ashes | 88.2% | Close assault 56.8% | Spread reinforcements 100.0% | 43.2 | 86.4% / 91.3% / 86.8% | 4.9 |
| Archivist | Strategist | 80.7% | Swarm 44.3% | Seep majority 100.0% | 55.7 | 78.8% / 85.5% / 77.9% | 7.6 |
| Archivist | Whispered Archive | 86.8% | Swarm 54.7% | Spread reinforcements 100.0% | 45.3 | 84.6% / 90.0% / 85.7% | 5.4 |
| Relicborn | Lattice | 92.6% | Close assault 74.0% | Spread reinforcements 100.0% | 26.0 | 94.6% / 94.6% / 88.6% | 6.0 |
| Relicborn | Keyed | 93.8% | Close assault 73.4% | Spread reinforcements 100.0% | 26.6 | 95.3% / 95.1% / 91.1% | 4.2 |
| Relicborn | Fused | 92.6% | Close assault 72.4% | Spread reinforcements 100.0% | 27.6 | 94.6% / 94.0% / 89.3% | 5.4 |
| Seepbound | Voice of the Chorus | 70.8% | Swarm 17.7% | Solo 100.0% | 82.3 | 72.3% / 75.2% / 65.0% | 10.3 |
| Seepbound | The Swarm | 84.4% | Swarm 36.5% | Spread reinforcements 100.0% | 63.5 | 85.5% / 89.5% / 78.1% | 11.4 |
| Seepbound | The Bloom | 82.4% | Swarm 39.6% | Spread reinforcements 100.0% | 60.4 | 82.1% / 87.1% / 78.1% | 8.9 |
| Herald | Drummer | 74.1% | Swarm 19.8% | Solo 100.0% | 80.2 | 63.8% / 81.0% / 77.5% | 17.2 |
| Herald | Standard-Bearer | 74.5% | Swarm 17.7% | Seep majority 100.0% | 82.3 | 66.5% / 83.0% / 73.9% | 16.5 |
| Herald | Hollow Voice | 74.9% | Swarm 21.9% | Solo 100.0% | 78.1 | 62.7% / 82.8% / 79.2% | 20.1 |
| Mistwalker | Wolfkin | 87.4% | Swarm 50.5% | Seep majority 100.0% | 49.5 | 84.2% / 92.9% / 85.3% | 8.7 |
| Mistwalker | Grove-Keeper | 88.3% | Swarm 59.4% | Seep majority 100.0% | 40.6 | 82.1% / 93.1% / 89.7% | 10.9 |
| Mistwalker | Mycelial | 86.9% | Swarm 47.4% | Seep majority 100.0% | 52.6 | 82.4% / 92.6% / 85.7% | 10.3 |
| Pankratiast | Olympian | 90.2% | Swarm 66.7% | Seep majority 100.0% | 33.3 | 88.8% / 94.2% / 87.5% | 6.7 |
| Pankratiast | Pit-Fighter | 89.7% | Swarm 64.6% | Seep majority 100.0% | 35.4 | 88.4% / 93.5% / 87.1% | 6.5 |
| Pankratiast | Twisted | 88.9% | Swarm 63.0% | Seep majority 100.0% | 37.0 | 88.4% / 93.3% / 85.0% | 8.3 |

**Range:** 66.4%–93.8%. **Above 95%:** 0/36.

**Pool mean outside 50–92% (3):**
- Lattice: 92.6%; Swarm 80.7% (field 42.5%; Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy); active: Mirror Edge ×0.23, Six-Sided Reflex ×1.64, Furnace Heart ×1.49.
- Keyed: 93.8%; Swarm 87.0% (field 42.5%; Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy); active: Ground Wire ×0.50, Six-Sided Reflex ×1.64, Furnace Heart ×1.63.
- Fused: 92.6%; Swarm 81.8% (field 42.5%; Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy); active: Split Filament ×0.22, Hot Socket ×0.19, Six-Sided Reflex ×1.63, Furnace Heart ×1.43.

**Worst fight under 25% (10):**
- Saboteur: Swarm 14.6% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Snare Wire ×8.53, Slip Away ×8.90, Ambush ×6.04.
- Carrier: Swarm 19.3% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Dust Lung ×5.83, Burst Satchel ×0.26, Slip Away ×7.32, Ambush ×4.67.
- Yeoman: Swarm 19.8% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: First Shaft ×5.47, Follow Through ×5.61, Cut the Quarry Notch ×2.11.
- Long Watch: Swarm 14.6% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Dawn Blind ×0.97, Follow Through ×5.75, Cut the Quarry Notch ×2.10.
- Seepsight: Swarm 7.3% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Needle the Thread ×2.24, Follow Through ×5.63, Cut the Quarry Notch ×2.06.
- Bell-Keeper: Swarm 17.2% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Passing Toll ×1.80, Noon at the Grave ×0.85, Prayer of the Ivory Petal ×3.18, Stay for Matins ×2.49.
- Voice of the Chorus: Swarm 17.7% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Take This Rib of Ours ×4.42, Furnace Heart ×0.93.
- Drummer: Swarm 19.8% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Blue Wick Refrain ×2.99, Call of the Glass Funeral ×2.98.
- Standard-Bearer: Swarm 17.7% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Rally Cloth ×1.00, Colour Guard ×0.85, Call of the Glass Funeral ×3.12, Blue Wick Refrain ×2.47.
- Hollow Voice: Swarm 21.9% against Bellmouth Ghoul, Blue Dragon Wyrmling, Werewolf, Nightmare, Wight, Bloom Stalker, Hell Hound, Mummy; active: Rot Canticle ×2.14, Blue Wick Refrain ×3.16, Call of the Glass Funeral ×2.97.

**Partner swing over 30 pp (0):**
- None.


</details>

<details>
<summary>Level 10 hard: rosters, 36 Paths and flagged matchups</summary>

## Level 10 · hard · 4600 XP cap

- **Swarm** (4600 XP, seed 4152614086): Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior
- **Solo** (3900 XP, seed 3312262832): Frost Giant
- **Ranged line** (4600 XP, seed 1369663971): Hill Giant (round 1, -45 ft.), Earth Elemental (round 1, +45 ft.), Green Hag (round 1, -55 ft.), Harpy (round 1, +55 ft.), Darkmantle (round 1, -65 ft.)
- **Weapon-resistant** (4600 XP, seed 633353215): Invisible Stalker, Weretiger, Tough Boss, Thug
- **Seep majority** (4600 XP, seed 2629806765): Hollowstalker, Hollowstalker, Seep-Husk, Seep-Husk, Seepling
- **Close assault** (4600 XP, seed 3679706695): Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)
- **Spread reinforcements** (4600 XP, seed 2409559542): Husk-Templar (round 1, +45 ft.), Chuul (round 1, -45 ft.), Succubus (round 2, +55 ft.), Quill-Choir (round 2, -55 ft.), Harpy (round 2, +65 ft.)

| Calling | Path | Pool win | Worst fight | Best fight | Fight swing (pp) | Partner means (H / C / Y) | Partner swing (pp) |
|---|---|---:|---|---|---:|---|---:|
| Vanguard | Hoplite | 95.6% | Swarm 71.9% | Seep majority 100.0% | 28.1 | 96.9% / 96.7% / 93.3% | 3.6 |
| Vanguard | Breacher | 93.7% | Swarm 60.4% | Spread reinforcements 100.0% | 39.6 | 97.5% / 94.6% / 88.8% | 8.7 |
| Vanguard | Hollowed | 93.1% | Swarm 58.9% | Seep majority 100.0% | 41.1 | 98.2% / 93.3% / 87.7% | 10.5 |
| Huscarl | Shieldbiter | 90.6% | Swarm 44.8% | Seep majority 100.0% | 55.2 | 93.8% / 92.2% / 85.9% | 7.8 |
| Huscarl | Hearth-Sworn | 92.6% | Swarm 53.1% | Seep majority 100.0% | 46.9 | 96.0% / 93.3% / 88.6% | 7.4 |
| Huscarl | Rotblood | 93.2% | Swarm 57.8% | Spread reinforcements 100.0% | 42.2 | 95.3% / 94.2% / 90.2% | 5.1 |
| Outrider | Horse-Archer | 89.7% | Swarm 44.3% | Spread reinforcements 100.0% | 55.7 | 96.4% / 90.2% / 82.6% | 13.8 |
| Outrider | Saboteur | 85.1% | Swarm 45.3% | Seep majority 100.0% | 54.7 | 94.2% / 89.1% / 72.1% | 22.1 |
| Outrider | Carrier | 86.7% | Swarm 40.1% | Seep majority 100.0% | 59.9 | 92.6% / 90.4% / 77.0% | 15.6 |
| Marksman | Yeoman | 88.9% | Swarm 57.8% | Seep majority 100.0% | 42.2 | 84.2% / 96.0% / 86.6% | 11.8 |
| Marksman | Long Watch | 88.7% | Swarm 56.3% | Seep majority 100.0% | 43.8 | 86.8% / 94.9% / 84.4% | 10.5 |
| Marksman | Seepsight | 87.1% | Swarm 54.2% | Seep majority 100.0% | 45.8 | 80.8% / 96.0% / 84.4% | 15.2 |
| Warden | Templar | 96.4% | Swarm 80.7% | Spread reinforcements 100.0% | 19.3 | 94.2% / 99.1% / 95.8% | 4.9 |
| Warden | Last Bastion | 96.6% | Swarm 83.3% | Spread reinforcements 100.0% | 16.7 | 93.5% / 99.3% / 96.9% | 5.8 |
| Warden | Penitent | 94.7% | Swarm 75.5% | Seep majority 100.0% | 24.5 | 91.3% / 98.7% / 94.2% | 7.4 |
| Chaplain | Corpsman | 93.8% | Swarm 71.9% | Spread reinforcements 100.0% | 28.1 | 88.4% / 98.7% / 94.4% | 10.3 |
| Chaplain | Bell-Keeper | 90.6% | Swarm 58.9% | Spread reinforcements 100.0% | 41.1 | 83.5% / 97.8% / 90.6% | 14.3 |
| Chaplain | Mender of the Choir | 94.2% | Swarm 71.4% | Spread reinforcements 100.0% | 28.6 | 88.2% / 99.1% / 95.3% | 10.9 |
| Archivist | Librarian of Ashes | 97.2% | Swarm 87.5% | Spread reinforcements 100.0% | 12.5 | 94.4% / 99.6% / 97.8% | 5.1 |
| Archivist | Strategist | 92.7% | Swarm 72.9% | Seep majority 100.0% | 27.1 | 92.6% / 97.1% / 88.4% | 8.7 |
| Archivist | Whispered Archive | 97.1% | Swarm 86.5% | Spread reinforcements 100.0% | 13.5 | 94.0% / 99.6% / 97.8% | 5.6 |
| Relicborn | Lattice | 99.2% | Close assault 97.4% | Spread reinforcements 100.0% | 2.6 | 98.7% / 100.0% / 98.9% | 1.3 |
| Relicborn | Keyed | 99.2% | Close assault 96.9% | Spread reinforcements 100.0% | 3.1 | 98.9% / 100.0% / 98.7% | 1.3 |
| Relicborn | Fused | 99.1% | Close assault 96.4% | Spread reinforcements 100.0% | 3.6 | 98.7% / 99.8% / 98.9% | 1.1 |
| Seepbound | Voice of the Chorus | 83.9% | Swarm 43.8% | Seep majority 100.0% | 56.3 | 90.2% / 88.2% / 73.2% | 17.0 |
| Seepbound | The Swarm | 94.6% | Close assault 81.3% | Seep majority 100.0% | 18.8 | 96.9% / 97.3% / 89.7% | 7.6 |
| Seepbound | The Bloom | 96.1% | Swarm 83.9% | Spread reinforcements 100.0% | 16.1 | 94.4% / 98.7% / 95.1% | 4.2 |
| Herald | Drummer | 88.8% | Swarm 44.8% | Seep majority 100.0% | 55.2 | 82.6% / 93.3% / 90.4% | 10.7 |
| Herald | Standard-Bearer | 88.5% | Swarm 40.6% | Seep majority 100.0% | 59.4 | 84.4% / 92.9% / 88.2% | 8.5 |
| Herald | Hollow Voice | 89.7% | Swarm 45.8% | Seep majority 100.0% | 54.2 | 82.1% / 94.9% / 92.2% | 12.7 |
| Mistwalker | Wolfkin | 96.6% | Swarm 80.2% | Spread reinforcements 100.0% | 19.8 | 93.1% / 98.4% / 98.2% | 5.4 |
| Mistwalker | Grove-Keeper | 97.3% | Swarm 85.9% | Spread reinforcements 100.0% | 14.1 | 94.0% / 99.8% / 98.2% | 5.8 |
| Mistwalker | Mycelial | 97.2% | Swarm 84.4% | Spread reinforcements 100.0% | 15.6 | 94.4% / 98.7% / 98.4% | 4.2 |
| Pankratiast | Olympian | 97.3% | Swarm 82.3% | Spread reinforcements 100.0% | 17.7 | 98.7% / 97.1% / 96.2% | 2.5 |
| Pankratiast | Pit-Fighter | 97.0% | Swarm 80.2% | Spread reinforcements 100.0% | 19.8 | 98.4% / 97.1% / 95.5% | 2.9 |
| Pankratiast | Twisted | 96.4% | Swarm 77.6% | Spread reinforcements 100.0% | 22.4 | 97.3% / 96.9% / 94.9% | 2.5 |

**Range:** 83.9%–99.2%. **Above 95%:** 15/36.

**Pool mean outside 50–92% (24):**
- Hoplite: 95.6%; Close assault 98.4% (field 87.7%; Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)); active: Spear Lane ×7.06, Shield Rim ×1.00, Follow Through ×8.08, Ward ×3.72.
- Breacher: 93.7%; Close assault 95.8% (field 87.7%; Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)); active: Pile Driver ×7.07, First Through the Breach ×0.30, Follow Through ×7.92, Ward ×3.59.
- Hollowed: 93.1%; Close assault 96.4% (field 87.7%; Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)); active: Vacant Ribs ×0.15, Packed Wound ×0.14, Follow Through ×8.72, Ward ×3.88.
- Hearth-Sworn: 92.6%; Close assault 98.4% (field 87.7%; Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)); active: Banked Hearth ×1.00, Benchmate ×0.87, Follow Through ×6.98, Fury ×1.26.
- Rotblood: 93.2%; Close assault 95.8% (field 87.7%; Roper (round 1, +10 ft.), Triceratops (round 1, -10 ft.), Vampire Familiar (round 1, +15 ft.), Dryad (round 1, -15 ft.), Warhorse (round 1, +20 ft.)); active: Hungry Marrow ×2.14, Red Blisters ×0.49, Follow Through ×7.06, Fury ×1.24.
- Templar: 96.4%; Swarm 80.7% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Pilgrim Guard ×1.00, Hands of Mercy ×6.21, Follow Through ×5.97.
- Last Bastion: 96.6%; Swarm 83.3% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Shoulder the Door ×2.16, Reach the Fallen ×0.00, Hands of Mercy ×6.64, Follow Through ×6.01.
- Penitent: 94.7%; Swarm 75.5% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Brand the Blight ×1.31, Chain Mantle ×0.18, Hands of Mercy ×6.56, Follow Through ×5.76.
- Corpsman: 93.8%; Swarm 71.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Close the Wound ×2.62, Under Fire ×0.02, Prayer of the Ivory Petal ×1.88, Stay for Matins ×1.22.
- Mender of the Choir: 94.2%; Swarm 71.4% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Choir Stitch ×2.41, Living Thread ×0.39, Prayer of the Ivory Petal ×1.60, Names on the Chapel Wall ×1.15.
- Librarian of Ashes: 97.2%; Swarm 87.5% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Witness Lamp ×0.97, Ember Sleeve ×0.12, The Burning Index ×1.14, Close the Glass Cover ×1.06.
- Strategist: 92.7%; Swarm 72.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Reserve File ×1.16, The Burning Index ×1.55, Close the Glass Cover ×1.17.
- Whispered Archive: 97.1%; Swarm 86.5% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Index Ghost ×0.97, The Burning Index ×1.13, Close the Glass Cover ×1.06.
- Lattice: 99.2%; Swarm 97.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Mirror Edge ×0.25, Furnace Heart ×1.33, Six-Sided Reflex ×1.26.
- Keyed: 99.2%; Swarm 98.4% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Ground Wire ×0.08, Furnace Heart ×1.57, Six-Sided Reflex ×1.28.
- Fused: 99.1%; Swarm 97.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Split Filament ×0.53, Hot Socket ×0.00, Furnace Heart ×1.28, Six-Sided Reflex ×1.26.
- The Swarm: 94.6%; Swarm 84.4% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Scavenger Tithe ×1.61, Husk Coat ×1.00, Take This Rib of Ours ×3.39, Furnace Heart ×1.17.
- The Bloom: 96.1%; Swarm 83.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Black Nectar ×2.72, First Corolla ×2.70, Take This Rib of Ours ×2.77, Furnace Heart ×1.38.
- Wolfkin: 96.6%; Swarm 80.2% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Answering Howl ×0.98, Rime Coat ×0.01, Blue Wick in the Mire ×1.86, Bud Under Snow ×1.31.
- Grove-Keeper: 97.3%; Swarm 85.9% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Sap Dressing ×2.45, Bark Shelter ×1.00, Furnace Heart ×1.21, Blue Wick in the Mire ×1.17.
- Mycelial: 97.2%; Swarm 84.4% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Spore Runner ×0.98, Blue Wick in the Mire ×1.85, Bud Under Snow ×1.26.
- Olympian: 97.3%; Swarm 82.3% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Sand Throw ×5.89, Starting Stone ×0.00, Follow Through ×5.51, Focus Points ×5.16.
- Pit-Fighter: 97.0%; Swarm 80.2% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Inside Elbow ×5.96, Follow Through ×5.70, Focus Points ×5.33.
- Twisted: 96.4%; Swarm 77.6% (field 68.4%; Bearded Devil, Minotaur of Baphomet, Bugbear Stalker, Hell Hound, Bloom Stalker, Manticore, Giant Vulture, Bugbear Warrior); active: Reaching Tendon ×0.57, Follow Through ×5.93, Focus Points ×5.54.

**Worst fight under 25% (0):**
- None.

**Partner swing over 30 pp (0):**
- None.


</details>


