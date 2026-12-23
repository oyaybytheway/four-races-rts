#!/usr/bin/env python3
"""Read-only checks for campaign_data.json. Does not modify the file."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "Legends" / "campaign" / "campaign_data.json"
DIFFS = ["easy", "normal", "hard", "nightmare"]
BASE = {"easy": 10, "normal": 25, "hard": 50, "nightmare": 100}
STEP = {"easy": 1, "normal": 2, "hard": 4, "nightmare": 8}
RACES = ["humans", "creators", "kami", "brugholi"]
PREFIX = {"humans": "H", "creators": "C", "kami": "K", "brugholi": "B"}
KEYS = [
    "game", "version", "generatedFor", "difficulties", "tokenRules",
    "existingHeroEquipmentSystem", "canonLocks", "crossoverEvents",
    "unlockableHeroes", "equipment", "campaigns", "canonTimeline",
]
fails = []


def check(ok, msg):
    if not ok:
        fails.append(msg)


def main():
    before = DATA.read_bytes()
    raw = json.loads(before.decode("utf-8"))
    check(raw.get("version") == "v3-25x4-origin-canon-t288u", "version")
    check(raw.get("difficulties") == DIFFS, "difficulties")
    for key in KEYS:
        check(key in raw, "missing " + key)
    rules = raw.get("tokenRules") or {}
    bonus = rules.get("campaignCompletionBonus") or {}
    for diff in DIFFS:
        check(isinstance(bonus.get(diff), int), "completion " + diff)
    check(isinstance(raw.get("canonLocks"), list), "canonLocks")
    check(isinstance(raw.get("crossoverEvents"), list), "crossoverEvents")
    heroes = raw.get("unlockableHeroes") or []
    gear = raw.get("equipment") or []
    check(len(heroes) == 16, "heroes %s" % len(heroes))
    check(len(gear) == 30, "equipment %s" % len(gear))
    hero_ids = {h.get("id") for h in heroes}
    gear_ids = {g.get("id") for g in gear}
    camps = raw.get("campaigns") or []
    check(len(camps) == 4, "campaign count")
    seen = set()
    for index, camp in enumerate(camps):
        check(camp.get("race") == RACES[index], "race order")
        missions = camp.get("missions") or []
        check(len(missions) == 25, camp.get("race") + " count")
        for mission in missions:
            mid = mission.get("id")
            check(mid not in seen, "dup " + str(mid))
            seen.add(mid)
            check(bool(__import__("re").match(r"^(H|C|K|B)-\d\d$", mid or "")), "id " + str(mid))
            check(mission.get("number") == int(mid[2:]), "number " + str(mid))
            check(mid.startswith(PREFIX[camp["race"]]), "prefix " + str(mid))
            for field in ("title", "act", "actLabel", "setting", "featured", "objective", "bonusObjectives"):
                check(mission.get(field) not in (None, ""), mid + " " + field)
            check("crossover" in mission, mid + " crossover")
            lore = mission.get("lore_unlock") or {}
            check(bool(lore.get("title") and lore.get("text")), mid + " lore")
            cuts = mission.get("cutscene_scripts") or {}
            for part in ("pre", "mid", "post"):
                check(isinstance(cuts.get(part), list) and len(cuts.get(part)) > 0, mid + " cut " + part)
            tokens = (mission.get("rewards") or {}).get("tokens") or {}
            for diff in DIFFS:
                cell = tokens.get(diff) or {}
                expect = BASE[diff] + STEP[diff] * (mission["number"] - 1)
                check(cell.get("firstClear") == expect, "%s %s firstClear" % (mid, diff))
                check(cell.get("defeat") == int(expect * 0.15), "%s %s defeat" % (mid, diff))
                for field in ("replay", "perBonusObjective", "noHeroDeath"):
                    check(isinstance(cell.get(field), int), "%s %s %s" % (mid, diff, field))
            eq = (mission.get("rewards") or {}).get("equipment")
            hero = (mission.get("rewards") or {}).get("unlockHero")
            check(eq is None or eq in gear_ids, mid + " equipment id")
            check(hero is None or hero in hero_ids, mid + " hero id")
    check(len(seen) == 100, "mission total")
    h25 = None
    for mission in camps[0]["missions"]:
        if mission["id"] == "H-25":
            h25 = mission
    check(h25 and h25["rewards"]["tokens"]["nightmare"]["firstClear"] == 292, "M25 nightmare")
    check(h25 and h25["rewards"]["tokens"]["easy"]["firstClear"] == 34, "H-25 easy")
    h01 = camps[0]["missions"][0]
    check(h01["rewards"]["tokens"]["normal"]["firstClear"] == 25, "H-01 first")
    check(h01["rewards"]["tokens"]["normal"]["replay"] == 8, "H-01 replay")
    check(h01["rewards"]["tokens"]["easy"]["defeat"] == 1, "H-01 easy defeat")
    after = DATA.read_bytes()
    check(after == before, "file was modified")
    if fails:
        print("FAIL")
        for item in fails:
            print(" -", item)
        return 1
    print("ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
