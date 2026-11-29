# ChatGPT prompt: 🧭 the Wanderer's companions, as Callings

- **If ChatGPT can write to the repository:** it opens a pull request from `chatgpt/companions` against `claude/dread-delve-v0.2`.
- **If it can't:** paste its reply back to Claude Code, which adds it, runs the tests and wires it in.

---

You're helping **Dread Delve**, made **in memory of Chance ("Dutcher", the Dutch Oven)**, who loved Halo and history. You wrote its twelve **Callings**, their Origins, their spells' and weapons' names and their voices. **The Wanderer** is Dread Delve's solo game: one hero walks the valley of Barovia, and companions they meet can join them (`src/data/wander.js`: `COMPANIONS`, what each one likes in `LIKES`, what they say as they come to feel about the hero in `MOOD`, and their personal quests in `QUESTS`). There are three, written before the Callings, as D&D classes: **Ilse Varga** (the last of the village watch), **Brother Dorin** (a priest who lost his faith), and **Tamas** (a halfling fixer in Vallaki). Read `docs/homebrew/callings.md`, `src/data/callings.js`, `src/data/origins.js` and `src/data/wander.js`, and how the game uses them: `src/game/wander.js` (`companionSheet`, `join`), `src/engine/wander-life.js` (approval, reactions, quests).

Change exactly two files: `src/data/wander.js` and `tests/companions.test.js` (new). Nothing else.

## Do

1. **The three as Callings.** Give Ilse, Dorin and Tamas a `calling`, a `path` (never Seep-touched), an `origin` and a `back` (ids from `src/data/callings.js` and `src/data/origins.js`) that suit who they already are. Keep their `cls` as the Calling's chassis (the game builds the numbers from it) and keep everything they say; touch their words only where a line names a D&D class or species.
2. **Three new companions**, one in each of three other places in the valley (`place`: a valley place id the others use, e.g. `vallaki`, `krezk`, `crossroads`; `near`: a spot there, as the others have), each a different Calling from the first three:
   - **one of the far-future Drawn**, still wearing what's left of a uniform from a war that hasn't happened yet;
   - **one of the ancient Drawn**, out of the bronze age or the Games;
   - **one who knew Dutcher**: they were in the valley the winter the sun never came and ate his bread, and they tell it their own way. Respectful and warm: this is the memorial. They can be Barovian-born or Drawn.
   Each with every field the first three have (`hello`, `ask`, `pitch`, `yes`, `no`, `check`, `join`, `weapons`, `spells` from the SRD names the game knows, `color`), plus `calling`, `path`, `origin` and `back`.
3. **What they like** (`LIKES`) and **how they come to feel** (`MOOD`, all seven moods) for each of the three new ones, in their own voices.
4. **A personal quest for each new one** (`QUESTS`, `from:` their id, `need:25`), using only the step kinds the game already has: `arrive` at a place, `win` fights (with `road`, `near`, `n`), `rest` somewhere. The one who knew Dutcher asks to be taken to the Village of Barovia to rest a night at the Dutch Oven (`rest`, `place:'village'`); write the reward's words with care.
5. **Tests** (`tests/companions.test.js`, `node:test`): every companion has a real Calling, a non-Seep Path of that Calling, a real Origin and background, a chassis `cls` that matches their Calling's, weapons and spells the SRD has; every companion has `LIKES` and all seven `MOOD` lines; every companion quest uses only `arrive`, `win`, `rest` and real place ids; none of these words appears (case-insensitive, whole words): Master Chief, Covenant, Cortana, Spartan, Sangheili, Unggoy, Jiralhanae, Gravemind, Forerunner, UNSC, ODST, Warthog, Pelican, Needler, Halo, Flood, Arbiter, Guilty Spark, Mjolnir.

## Hard rules

- Plain data; keep every existing field's shape. `npm test` and `npm run build` must pass.
- **All original.** Nothing that belongs to the Halo games. History is everyone's. Gothic first. Respectful: this is a memorial.

## What Claude will do with it

The companions will join as Callings (their emblems, their own voices in a fight, their spells and gear by our names), stand in the places you put them, and their quests will open as the others' do.
