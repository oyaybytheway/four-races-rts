# Campaign engine A1

Dominion stays an RTS. Story Mode is a separate one-hero open world (Diablo-style camps, roads, monsters, chests). A1 still tracks missions, objectives, and tokens. Shops spend tokens. They do not grant mission equipment or hero unlocks by themselves.

## Story world

Story Mode opens `campaign.html`. Humans are from Earth. Earth was destroyed, so ten thousand of them slept on the origin ship. That ship landed on Landfall and is Habitat One: armory, weaponsmith, barracks, storage, and a med bay. The Brugholi are under that same planet, south of the habitat. Humans cannot reach them, and cannot play as them, until a human hero reaches level 8. Then the ground opens, Brakk comes up into the yard, and the Hold is walkable. Creators start in Frame Hab on the Cradle. Kami start in the Cloister on the Unfinished. Those two skies are too far to walk. Each people has five hero camps outside their habitat. Human, Creator, and Kami levels start at 1 by the walls. Brugholi ground starts at 8. Red names are above you.

Each level gives one stat point and one skill point. Stats are Might, Guard, and Focus. Skills are the three race branches plus a class tree: Warden, Marksman, or Field Medic for humans, and the matching three for each other people. A class is chosen at the barracks. Skill points, not tokens, raise a rank, and the rank above it has to be open first. Pack holds what is worn, a twelve-slot bag, and two setups, Field and Siege. The guide arrow points at the next camp goal, the grand chest, unspent points, or the side quest. The habitat vault pays 800 tokens once all five camps are quiet. Camp grand chests still pay `40 + minLevel * 10`, plus 180 on the last camp. Tonics and the worn set still carry into Dominion.

`index.html?campaign=H-01` still starts that battle in the RTS after the match script loads. The Battle button in a camp does this when the mission is unlocked.

## Integration

`src/campaign/inject_campaign.py` inlines three scripts just before `</body>`:

1. `campaign_data.embed.js` sets `window.LEGENDS_CAMPAIGN_DATA` to the exact JSON text. No `fetch()` (file:// cannot load it).
2. `campaign_engine.js` sets `window.LegendsCampaign`.
3. `campaign_objectives.js` sets `window.CAMPAIGN_OBJECTIVE_RULES`.

The match keeps `players`, `units`, `buildings`, `meta`, `matchEnded`, and `_matchAge` inside its own script, so another script cannot read them. The match publishes `window.__legendLive` and honors two optional flags:

- `window.__legendPlanet` — set by `startMission` before `startGame`. Cleared when the mission ends or is left. Dominion uses `selectedMap` when this flag is null.
- `window.__legendCampaignResult` — the campaign payout, set immediately before the real `endMatch`. After `MatchStats.finalize()`, `endMatch` copies that number onto the player's `tokensEarned`, and the existing `meta.tokens` line pays it. If the flag is absent, Dominion pays the MatchStats formula.

Hooks install only after `startGame`, `_startGameAfterTerrain`, `update`, `checkEndGame`, and `endMatch` exist:

- After terrain, an active mission starts its objective tracker and applies a saved hero build. With no active mission, a saved build is still applied. No saved build changes nothing.
- In a campaign mission, `checkEndGame` loses only when the player has zero buildings. Enemy buildings at zero is not a win.
- `update` ticks objectives after that check.
- `leaveMatch` clears the mission with no tokens and no unlock.

Progress uses `window.LegendsCampaignSave` when that adapter exists. Otherwise it uses `localStorage` key `legendsCampaignProgress`. Tokens go into `fourRacesMeta` only through `endMatch`. Campaign progress is not stored inside `fourRacesMeta`.

## Token law

Payout uses the integers stored on the mission. They were authored as `firstClear = base + step * (number - 1)` with easy 10/1, normal 25/2, hard 50/4, nightmare 100/8, and `defeat = floor(firstClear * 0.15)`.

- First clear: `firstClear + perBonusObjective * bonuses + (hero lived ? noHeroDeath : 0)`.
- Replay at the same or a lower difficulty: `replay + bonuses + no-hero-death`.
- A win above `bestDiff`: the difference of the two `firstClear` values, plus bonuses and no-hero-death.
- Defeat: `defeat` only.
- The first time all 25 missions of a race are cleared at difficulty D or higher, add `tokenRules.campaignCompletionBonus[D]` once. A win can complete several difficulties and pays each new one once. Later wins do not pay them again.

Spot checks: H-01 normal, 0 bonuses, hero alive = 30. H-01 normal replay, hero dead, 0 bonuses = 8. H-01 easy defeat = 1. Mission 25 nightmare `firstClear` = 292.

## Hero carry

Stored on the progress object as `heroBuilds`. Not written into `fourRacesMeta`.

- Rarities: uncommon, rare, epic, legendary, pristine. Multipliers 1, 1.12, 1.28, 1.5, 1.8.
- Each piece adds `4 * rarity` attack and `20 * rarity` health.
- The set name is the first word of the item name (Vesper, Cradle, Lattice, Goreheart, Ark, Cinder). Two pieces: +6 health. Four: +8 attack. Six: +10 attack and +10 health.
- Each race has might, guard, and command, three ranks each. Might and command add 3 attack per rank. Guard adds 18 health per rank.
- Each level above 1 adds 2 attack and 12 health.
- `applyToUnit` stores `_campBase` so the bonus does not stack. No saved build leaves the starting hero exactly as Dominion created it.
- `missionComplete.equipmentReward` and `heroUnlock` are reported only. A1 does not grant them.

## Assumptions

- "Before the second dawn" and "before the timer" mean 600 seconds. No current mission uses those phrases. Clocks written in the text are exact: 8:00 = 480s, 10:00 = 600s, 1:14 = 74s, 1:30 = 90s, 2:00 = 120s.
- A lost worker is a dead player unit of type `worker` or `sciencedrone`.
- The main building is the player's building with `btype === "main"`.
- Waves are not counted. No objective asks for a wave.
- A fail clock that the sentence does not state as a loss is marked `approx`.

### Assumed fail clocks

| mission | note |
|---|---|
| H-03 | fail at 900s is an assumption; the objective sentence does not make that clock a loss |
| H-04 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| H-09 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| H-14 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| H-19 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| H-24 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| C-04 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| C-09 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| C-14 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| C-19 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| C-24 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| K-04 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| K-09 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| K-14 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| K-19 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| K-24 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| B-04 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| B-09 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| B-14 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| B-19 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |
| B-24 | fail at 600s is an assumption; the objective sentence does not make that clock a loss |

## Objective map

| mission | text | implemented condition | exact/approx |
|---|---|---|---|
| H-01 | Destroy 5 enemy units. | {"k":"kills","n":5} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| H-02 | Hold for 1:14. Your hero is still standing. | {"k":"timeOver","s":74} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| H-03 | Finish a supply. Finish a reactor. Finish a barracks. Gather 1500 minerals. | {"k":"built","b":"supply","n":1} {"k":"built","b":"reactor","n":1} {"k":"built","b":"barracks","n":1} {"k":"minerals","n":1500} bonus1:[{"k":"workersLostMax","n":1}] bonus2:[{"k":"timeUnder","s":600}] fail:[{"k":"timeOver","s":900}] | approx |
| H-04 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| H-05 | Keep your main building above 60% HP. Hold for 1:30. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":90} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] fail:[{"k":"mainHpBelow","n":0.6}] | exact |
| H-06 | Destroy 10 enemy units. | {"k":"kills","n":10} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| H-07 | Hold for 1:24. Your hero is still standing. | {"k":"timeOver","s":84} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| H-08 | Gather 720 minerals. Finish a barracks. | {"k":"minerals","n":720} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| H-09 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| H-10 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| H-11 | Destroy 15 enemy units. | {"k":"kills","n":15} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| H-12 | Hold for 1:34. Your hero is still standing. | {"k":"timeOver","s":94} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| H-13 | Gather 920 minerals. Finish a barracks. | {"k":"minerals","n":920} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| H-14 | Destroy 3 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":3} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| H-15 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| H-16 | Destroy 20 enemy units. | {"k":"kills","n":20} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| H-17 | Hold for 1:44. Your hero is still standing. | {"k":"timeOver","s":104} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| H-18 | Gather 1120 minerals. Finish a barracks. | {"k":"minerals","n":1120} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| H-19 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| H-20 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| H-21 | Destroy 25 enemy units. | {"k":"kills","n":25} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| H-22 | Hold for 1:54. Your hero is still standing. | {"k":"timeOver","s":114} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| H-23 | Gather 1320 minerals. Finish a barracks. | {"k":"minerals","n":1320} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| H-24 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| H-25 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| C-01 | Destroy 5 enemy units. | {"k":"kills","n":5} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| C-02 | Hold for 1:14. Your hero is still standing. | {"k":"timeOver","s":74} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| C-03 | Gather 520 minerals. Finish a barracks. | {"k":"minerals","n":520} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| C-04 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| C-05 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| C-06 | Destroy 10 enemy units. | {"k":"kills","n":10} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| C-07 | Hold for 1:24. Your hero is still standing. | {"k":"timeOver","s":84} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| C-08 | Gather 720 minerals. Finish a barracks. | {"k":"minerals","n":720} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| C-09 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| C-10 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| C-11 | Destroy 15 enemy units. | {"k":"kills","n":15} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| C-12 | Hold for 1:34. Your hero is still standing. | {"k":"timeOver","s":94} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| C-13 | Gather 920 minerals. Finish a barracks. | {"k":"minerals","n":920} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| C-14 | Destroy 3 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":3} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| C-15 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| C-16 | Destroy 20 enemy units. | {"k":"kills","n":20} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| C-17 | Hold for 1:44. Your hero is still standing. | {"k":"timeOver","s":104} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| C-18 | Gather 1120 minerals. Finish a barracks. | {"k":"minerals","n":1120} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| C-19 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| C-20 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| C-21 | Destroy 25 enemy units. | {"k":"kills","n":25} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| C-22 | Hold for 1:54. Your hero is still standing. | {"k":"timeOver","s":114} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| C-23 | Gather 1320 minerals. Finish a barracks. | {"k":"minerals","n":1320} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| C-24 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| C-25 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| K-01 | Destroy 5 enemy units. | {"k":"kills","n":5} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| K-02 | Hold for 1:14. Your hero is still standing. | {"k":"timeOver","s":74} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| K-03 | Gather 520 minerals. Finish a barracks. | {"k":"minerals","n":520} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| K-04 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| K-05 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| K-06 | Destroy 10 enemy units. | {"k":"kills","n":10} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| K-07 | Hold for 1:24. Your hero is still standing. | {"k":"timeOver","s":84} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| K-08 | Gather 720 minerals. Finish a barracks. | {"k":"minerals","n":720} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| K-09 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| K-10 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| K-11 | Destroy 15 enemy units. | {"k":"kills","n":15} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| K-12 | Hold for 1:34. Your hero is still standing. | {"k":"timeOver","s":94} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| K-13 | Gather 920 minerals. Finish a barracks. | {"k":"minerals","n":920} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| K-14 | Destroy 3 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":3} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| K-15 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| K-16 | Destroy 20 enemy units. | {"k":"kills","n":20} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| K-17 | Hold for 1:44. Your hero is still standing. | {"k":"timeOver","s":104} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| K-18 | Gather 1120 minerals. Finish a barracks. | {"k":"minerals","n":1120} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| K-19 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| K-20 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| K-21 | Destroy 25 enemy units. | {"k":"kills","n":25} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| K-22 | Hold for 1:54. Your hero is still standing. | {"k":"timeOver","s":114} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| K-23 | Gather 1320 minerals. Finish a barracks. | {"k":"minerals","n":1320} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| K-24 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| K-25 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| B-01 | Destroy 5 enemy units. | {"k":"kills","n":5} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| B-02 | Hold for 1:14. Your hero is still standing. | {"k":"timeOver","s":74} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| B-03 | Gather 520 minerals. Finish a barracks. | {"k":"minerals","n":520} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| B-04 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| B-05 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| B-06 | Destroy 10 enemy units. | {"k":"kills","n":10} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| B-07 | Hold for 1:24. Your hero is still standing. | {"k":"timeOver","s":84} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| B-08 | Gather 720 minerals. Finish a barracks. | {"k":"minerals","n":720} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| B-09 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| B-10 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| B-11 | Destroy 15 enemy units. | {"k":"kills","n":15} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| B-12 | Hold for 1:34. Your hero is still standing. | {"k":"timeOver","s":94} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| B-13 | Gather 920 minerals. Finish a barracks. | {"k":"minerals","n":920} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| B-14 | Destroy 3 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":3} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| B-15 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| B-16 | Destroy 20 enemy units. | {"k":"kills","n":20} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| B-17 | Hold for 1:44. Your hero is still standing. | {"k":"timeOver","s":104} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| B-18 | Gather 1120 minerals. Finish a barracks. | {"k":"minerals","n":1120} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| B-19 | Destroy 2 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":2} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| B-20 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
| B-21 | Destroy 25 enemy units. | {"k":"kills","n":25} bonus1:[{"k":"workersLostMax","n":2}] bonus2:[{"k":"timeUnder","s":480}] | exact |
| B-22 | Hold for 1:54. Your hero is still standing. | {"k":"timeOver","s":114} {"k":"heroAlive"} bonus1:[{"k":"buildingsDestroyed","n":2}] bonus2:[{"k":"mainHp","n":0.8}] fail:[{"k":"heroDead"}] | exact |
| B-23 | Gather 1320 minerals. Finish a barracks. | {"k":"minerals","n":1320} {"k":"built","b":"barracks","n":1} bonus1:[{"k":"built","b":"supply","n":1}] bonus2:[{"k":"workersLostMax","n":0}] | exact |
| B-24 | Destroy 1 enemy buildings. Destroy 5 enemy units. | {"k":"buildingsDestroyed","n":1} {"k":"kills","n":5} bonus1:[{"k":"timeUnder","s":600}] bonus2:[{"k":"heroAlive"}] fail:[{"k":"timeOver","s":600}] | approx |
| B-25 | Keep your main building above 60% HP. Hold for 2:00. | {"k":"mainHp","n":0.6} {"k":"timeOver","s":120} bonus1:[{"k":"kills","n":8}] bonus2:[{"k":"minerals","n":500}] | exact |
