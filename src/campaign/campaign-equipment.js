/* Story equipment. The 30 names, rarities, and the quest that earns each
   piece come from the canon file. The pasted RTS table (Origin Survey Badge,
   Parley Seal Cloak, and the rest) is not in that file and is not used.
   A piece's slot is the last word of its name:
   Edge weapon, Guard armor, Band relic, Core core, Crown crown.
   One of each can be worn. Power is the same law the world already uses:
   4 * rarity attack, 20 * rarity health, then +6 health at two of a set
   and +8 attack at four. A set has five pieces, so the six-piece bonus
   stays in the law and is not reached by one set. */
(function () {
  var RARITY = { uncommon: 1, rare: 1.12, epic: 1.28, legendary: 1.5, pristine: 1.8 };
  var SLOTS = ["weapon", "armor", "relic", "core", "crown"];
  var SLOT_OF = { edge: "weapon", guard: "armor", band: "relic", core: "core", crown: "crown" };

  function catalog() {
    var data = window.LEGENDS_CAMPAIGN_DATA;
    return (data && data.equipment) || [];
  }
  function slotOfName(name) {
    var parts = String(name || "").trim().split(/\s+/);
    var last = (parts[parts.length - 1] || "").toLowerCase();
    return SLOT_OF[last] || null;
  }
  function parseSlotRarity(raw) {
    var text = String(raw || "").trim();
    var split = text.split(/\s*\/\s*/);
    if (split.length === 2 && SLOT_OF[split[0].toLowerCase()]) {
      return { slot: SLOT_OF[split[0].toLowerCase()], rarity: split[1].toLowerCase() };
    }
    return { slot: null, rarity: text.toLowerCase() };
  }
  function record(row) {
    if (!row) return null;
    var parsed = parseSlotRarity(row.slotRarity);
    var slot = slotOfName(row.name) || parsed.slot || "relic";
    var rarity = RARITY[parsed.rarity] ? parsed.rarity : (RARITY[String(row.slotRarity || "").toLowerCase()] ? String(row.slotRarity).toLowerCase() : "uncommon");
    return {
      id: row.id,
      race: row.race,
      name: row.name,
      slot: slot,
      rarity: rarity,
      perk: row.perk || "",
      earnedAt: row.earnedAt || "",
      condition: row.condition || "",
      set: String(row.name || "").split(" ")[0] || "Set"
    };
  }
  function all() { return catalog().map(record); }
  function get(id) {
    var rows = catalog();
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return record(rows[i]);
    return null;
  }
  function forRace(race) {
    return all().filter(function (it) { return it.race === race; });
  }
  function piecePower(it) {
    var mult = RARITY[it && it.rarity] || 1;
    return { atk: 4 * mult, hp: 20 * mult };
  }
  function skirmishBonus(existingGear) {
    var gear = existingGear || {};
    if (gear.skirmish) return { atk: gear.skirmish.atk || 0, hp: gear.skirmish.hp || 0 };
    var table = null;
    try { table = (typeof RARITY_BONUS !== "undefined") ? RARITY_BONUS : null; } catch (e) { table = null; }
    if (!table) return { atk: gear.weaponBonus || 0, hp: gear.armorBonus || 0 };
    var w = table[gear.weapon] || table.basic || { atk: 0, hp: 0 };
    var a = table[gear.armor] || table.basic || { atk: 0, hp: 0 };
    return { atk: w.atk || 0, hp: a.hp || 0 };
  }
  function computeLoadoutStats(heroBase, loadout, existingGear) {
    var base = heroBase || {};
    var atk = 0;
    var hp = 0;
    var perks = [];
    var sets = {};
    var seen = {};
    SLOTS.forEach(function (slot) {
      var it = loadout && loadout[slot];
      if (!it || !it.id || seen[it.id]) return;
      seen[it.id] = 1;
      var pow = piecePower(it);
      atk += pow.atk;
      hp += pow.hp;
      var setName = it.set || String(it.name || "").split(" ")[0] || "Set";
      sets[setName] = (sets[setName] || 0) + 1;
      if (it.perk) perks.push(it.name + ": " + it.perk);
    });
    Object.keys(sets).forEach(function (name) {
      var n = sets[name];
      if (n >= 2) hp += 6;
      if (n >= 4) atk += 8;
      if (n >= 6) { atk += 10; hp += 10; }
    });
    var skim = skirmishBonus(existingGear);
    return {
      atk: (base.damage || 0) + atk + skim.atk,
      hp: (base.hp || 0) + hp + skim.hp,
      range: base.range || 0,
      speed: base.speed || 1,
      atkDelta: atk + skim.atk,
      hpDelta: hp + skim.hp,
      campaignAtk: atk,
      campaignHp: hp,
      perks: perks
    };
  }
  function applyToHero(hero, raceKey) {
    if (!hero || hero._campaignGearApplied) return hero;
    hero._campaignGearApplied = true;
    hero.campaignPerks = [];
    var inv = window.LegendsCampaignInventory;
    if (!inv || !raceKey) return hero;
    var heroId = hero.campaignHeroId;
    if (!heroId && window.LegendsHeroes) heroId = window.LegendsHeroes.getSelectedHero(raceKey);
    var loadout = inv.getHeroLoadout(heroId);
    var worn = [];
    SLOTS.forEach(function (slot) {
      if (loadout && loadout[slot]) worn.push(loadout[slot]);
    });
    hero.campaignPerks = worn.map(function (it) { return it.perk; });
    if (!worn.length) return hero;
    try {
      var LC = window.LegendsCampaign;
      if (LC && LC.hero && LC.hero.getBuild && LC.hero.saveBuild) {
        var build = LC.hero.getBuild(raceKey) || { level: 1, skills: {}, equipment: [], stats: {}, sips: {} };
        build.equipment = worn.map(function (it) {
          return { id: it.id, name: it.name, rarity: it.rarity, set: it.set };
        });
        LC.hero.saveBuild(raceKey, build);
      }
    } catch (e) {}
    return hero;
  }

  window.LegendsEquipment = {
    SLOTS: SLOTS,
    RARITY: RARITY,
    all: all,
    get: get,
    forRace: forRace,
    slotOfName: slotOfName,
    parseSlotRarity: parseSlotRarity,
    piecePower: piecePower,
    computeLoadoutStats: computeLoadoutStats,
    applyToHero: applyToHero
  };
})();
