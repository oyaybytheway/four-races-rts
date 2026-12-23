import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const data = JSON.parse(fs.readFileSync(path.join(root, "Legends/campaign/campaign_data.json"), "utf8"));

function boot(store) {
  const sandbox = {
    console,
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem(k, v) { store[k] = String(v); }
    },
    document: { getElementById() { return null; } }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  sandbox.LEGENDS_CAMPAIGN_DATA = data;
  sandbox.window.LEGENDS_CAMPAIGN_DATA = data;
  vm.runInContext(fs.readFileSync(path.join(root, "src/campaign/campaign-heroes.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "src/campaign/campaign-equipment.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "src/campaign/campaign-inventory.js"), "utf8"), sandbox);
  return sandbox;
}

test("canon has 30 pieces and every earned quest grants that piece", () => {
  const eq = data.equipment;
  assert.equal(eq.length, 30);
  const missions = {};
  data.campaigns.forEach((c) => c.missions.forEach((m) => { missions[m.id] = m; }));
  eq.forEach((item) => {
    assert.ok(item.earnedAt, item.id);
    assert.equal(missions[item.earnedAt].rewards.equipment, item.id, item.id);
    assert.ok(["uncommon", "rare", "epic", "legendary", "pristine"].includes(item.slotRarity), item.id);
  });
  assert.equal(eq.some((item) => item.name === "Origin Survey Badge"), false);
});

test("slots come from the piece name, not the old weapon/armor/relic table", () => {
  const s = boot({});
  const EQ = s.LegendsEquipment;
  assert.equal(EQ.get("gear.hum.vesper_1").slot, "weapon");
  assert.equal(EQ.get("gear.hum.vesper_2").slot, "armor");
  assert.equal(EQ.get("gear.hum.vesper_3").slot, "relic");
  assert.equal(EQ.get("gear.hum.vesper_4").slot, "core");
  assert.equal(EQ.get("gear.hum.vesper_5").slot, "crown");
  assert.equal(EQ.forRace("humans").length, 10);
  assert.equal(EQ.forRace("brugholi").length, 5);
});

test("equip, reject, and stats do not double count", () => {
  const s = boot({});
  const INV = s.LegendsCampaignInventory;
  const EQ = s.LegendsEquipment;
  assert.equal(INV.equipItem("hero.hum.elena", "gear.hum.vesper_1").reason, "unowned");
  const first = INV.grantEquipment("gear.hum.vesper_1");
  assert.equal(first.alreadyOwned, false);
  assert.equal(INV.grantEquipment("gear.hum.vesper_1").alreadyOwned, true);
  assert.equal(INV.equipItem("STARTER-creators", "gear.hum.vesper_1").reason, "race");
  assert.equal(INV.equipItem("hero.hum.elena", "gear.hum.vesper_1").ok, true);
  INV.grantEquipment("gear.hum.vesper_2");
  INV.equipItem("STARTER-humans", "gear.hum.vesper_2");
  const load = INV.getHeroLoadout("hero.hum.elena");
  assert.equal(load.weapon.name, "Vesper Edge");
  assert.equal(load.armor.name, "Vesper Guard");
  const once = EQ.computeLoadoutStats({ damage: 30, hp: 300, range: 70, speed: 1.35 }, load, { weapon: "basic", armor: "basic" });
  const again = EQ.computeLoadoutStats({ damage: 30, hp: 300, range: 70, speed: 1.35 }, load, { weapon: "basic", armor: "basic" });
  assert.equal(once.campaignAtk, again.campaignAtk);
  assert.ok(once.campaignHp > 40);
  assert.equal(once.atk, 30 + once.campaignAtk);
  INV.unequipItem("STARTER-humans", "weapon");
  assert.equal(INV.getHeroLoadout("STARTER-humans").weapon, null);
  assert.equal(INV.equipItem("STARTER-humans", "gear.cre.cradle_1").reason, "unowned");
});

test("mission rewards grant the piece and the person once", () => {
  const s = boot({});
  const INV = s.LegendsCampaignInventory;
  const mission = data.campaigns[0].missions.find((m) => m.id === "H-02");
  const paid = INV.applyMissionRewards(mission);
  assert.equal(paid.equipment.itemId, "gear.hum.vesper_1");
  assert.equal(paid.equipment.alreadyOwned, false);
  const replay = INV.applyMissionRewards(mission);
  assert.equal(replay.equipment.alreadyOwned, true);
  assert.equal(INV.getCampaignInventory().ownedEquipment.filter((id) => id === "gear.hum.vesper_1").length, 1);
});

test("corrupt save and the hero-roster key migrate without inventing pieces", () => {
  const store = {
    legendsCampaignInventory: "{not json",
    legendsCampaignHeroes: JSON.stringify({ version: 1, unlockedHeroes: ["hero.hum.mara"], selectedHeroes: { humans: "hero.hum.mara" } }),
    legendsOpenWorld: JSON.stringify({
      byHero: {
        "hero.hum.elena": {
          equipment: [{ id: "gear.hum.ark_1", name: "Ark Edge", rarity: "uncommon" }],
          bagGear: [{ id: "nope", name: "Fake" }],
          storage: []
        }
      }
    })
  };
  const s = boot(store);
  const bag = s.LegendsCampaignInventory.getCampaignInventory();
  assert.ok(bag.ownedEquipment.includes("gear.hum.ark_1"));
  assert.equal(bag.ownedEquipment.includes("nope"), false);
  assert.equal(bag.unlockedHeroes.includes("hero.hum.mara"), true);
  assert.equal(s.LegendsCampaignInventory.getHeroLoadout("STARTER-humans").weapon.name, "Ark Edge");
  const hero = { damage: 30, hp: 300, maxHp: 300, baseDamage: 30 };
  s.LegendsEquipment.applyToHero(hero, "humans");
  s.LegendsEquipment.applyToHero(hero, "humans");
  assert.equal(hero._campaignGearApplied, true);
  assert.equal(hero.damage, 30);
});
