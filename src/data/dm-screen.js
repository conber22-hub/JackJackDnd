/* THE DM'S SCREEN — quick rules for the printed screen (engine/dm-screen-print.js), written fresh in this app's own
   words from the SRD 5.2.1 rules: short enough to read across the table, not a copy of any book. The Seep's two
   conditions (seeded, no healing) and the Gaze come from this campaign. Edit freely. */
export const SCREEN_CONDITIONS = [
  ['blinded', 'Can\'t see; fails any check that needs sight. Attacks against it have advantage, its own attacks disadvantage.'],
  ['charmed', 'Can\'t attack the charmer or aim harm at them. The charmer has advantage on checks to deal with it socially.'],
  ['deafened', 'Can\'t hear; fails any check that needs hearing.'],
  ['exhaustion', 'Each level: −2 to every d20 test and −5 ft of speed. Level 6 is death. A long rest takes away one level.'],
  ['frightened', 'Disadvantage on checks and attacks while it can see the source; can\'t move closer to it by choice.'],
  ['grappled', 'Speed 0. Disadvantage on attacks against anyone but the grappler, who can drag it along. Ends if the grappler is incapacitated or it is pulled out of reach.'],
  ['incapacitated', 'No actions, bonus actions or reactions; can\'t speak; concentration ends. Disadvantage on initiative.'],
  ['invisible', 'Advantage on initiative. Attacks against it have disadvantage and its attacks advantage, unless the other side can see it anyway.'],
  ['paralyzed', 'Incapacitated, speed 0, fails Strength and Dexterity saves. Attacks against it have advantage; a hit from within 5 ft is a critical.'],
  ['petrified', 'Turned to stone: incapacitated, speed 0, fails Strength and Dexterity saves, resists all damage, immune to poison. Attacks against it have advantage.'],
  ['poisoned', 'Disadvantage on attack rolls and ability checks.'],
  ['prone', 'Can only crawl or spend half its speed to stand. Its attacks have disadvantage. Attacks from within 5 ft have advantage, from farther disadvantage.'],
  ['restrained', 'Speed 0. Its attacks have disadvantage and attacks against it advantage. Disadvantage on Dexterity saves.'],
  ['stunned', 'Incapacitated; fails Strength and Dexterity saves. Attacks against it have advantage.'],
  ['unconscious', 'Incapacitated and prone, drops what it holds, speed 0, unaware. Fails Strength and Dexterity saves. Attacks against it have advantage; a hit from within 5 ft is a critical.'],
  ['seeded', 'This campaign: a Seep seed under the skin. Any healing, or Lesser or Greater Restoration, burns it out. Dropping while seeded, they rise as a husk next round unless healed first; fire or radiant on the body stops it.'],
  ['no healing', 'This campaign: can\'t regain hit points while it lasts (a rot or a wick-drain; most last a round).'],
];
export const SCREEN_DCS = [['Very easy', 5], ['Easy', 10], ['Medium', 15], ['Hard', 20], ['Very hard', 25], ['Nearly impossible', 30]];
export const SCREEN_COVER = [['Half', '+2 to AC and Dexterity saves'], ['Three-quarters', '+5 to AC and Dexterity saves'], ['Total', 'can\'t be targeted directly']];
export const SCREEN_ACTIONS = [
  ['Attack', 'make an attack, or as many as a feature allows'], ['Dash', 'gain extra movement equal to your speed'],
  ['Disengage', 'your movement provokes no opportunity attacks this turn'], ['Dodge', 'attacks against you have disadvantage; advantage on Dex saves'],
  ['Help', 'give an ally advantage on a check, or on an attack against a foe within 5 ft of you'], ['Hide', 'Dexterity (Stealth) check, DC 15, out of sight'],
  ['Influence', 'a Charisma (or Wisdom) check to sway a creature'], ['Magic', 'cast a spell or use a magic item or feature'],
  ['Ready', 'set a trigger and an action to take with your reaction'], ['Search', 'a Wisdom check: Insight, Medicine, Perception or Survival'],
  ['Study', 'an Intelligence check: Arcana, History, Investigation, Nature or Religion'], ['Utilize', 'use an object that needs an action'],
];
export const SCREEN_RULES = [
  ['Death saves', 'At 0 HP, a d20 each turn: 10 or more succeeds. Three successes, stable; three failures, dead. A 1 counts twice, a 20 brings back 1 HP. Damage at 0 HP is a failure (a critical, two).'],
  ['Concentration', 'Taking damage: Constitution save, DC 10 or half the damage, whichever is higher (at most 30). Fails, the spell ends.'],
  ['Light', 'Dim light: lightly obscured, disadvantage on Perception by sight. Darkness: heavily obscured, as good as blinded.'],
  ['Falling', '1d6 bludgeoning for every 10 ft fallen, at most 20d6; lands prone unless it takes no damage.'],
  ['Travel pace', 'Fast 4 mph, 30 miles a day, disadvantage on Perception. Normal 3 mph, 24 miles. Slow 2 mph, 18 miles, advantage on Perception and Survival.'],
  ['Opportunity attack', 'When a creature you can see leaves your reach, your reaction makes one melee attack against it.'],
];
