/* Versioned story inventory. Owns the pieces the road gave you and what
   each person is wearing. It does not touch fourRacesMeta. */
(function () {
  var STORE = "legendsCampaignInventory";
  var HERO_KEY = "legendsCampaignHeroes";
  var WORLD_KEY = "legendsOpenWorld";
  var SLOTS = ["weapon", "armor", "relic", "core", "crown"];
  var ALIAS = {
    "hero.hum.elena": "STARTER-humans",
    "hero.cre.general": "STARTER-creators",
    "hero.kam.zarael": "STARTER-kami",
    "hero.bru.kruul": "STARTER-brugholi"
  };
  var listeners = [];
  var state = null;

  function emptyLoadout() {
    return { weapon: null, armor: null, relic: null, core: null, crown: null };
  }
  function canonHero(id) {
    return ALIAS[id] || id;
  }
  function heroRace(id) {
    var key = canonHero(id);
    if (window.LegendsHeroes) {
      var rec = window.LegendsHeroes.get(key) || window.LegendsHeroes.get(id);
      if (rec && rec.race) return rec.race;
    }
    if (key === "STARTER-humans" || String(id).indexOf("hero.hum.") === 0) return "humans";
    if (key === "STARTER-creators" || String(id).indexOf("hero.cre.") === 0) return "creators";
    if (key === "STARTER-kami" || String(id).indexOf("hero.kam.") === 0) return "kami";
    if (key === "STARTER-brugholi" || String(id).indexOf("hero.bru.") === 0) return "brugholi";
    return null;
  }
  function knownItem(id) {
    return !!(window.LegendsEquipment && window.LegendsEquipment.get(id));
  }
  function readRaw(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; }
  }
  function fresh() {
    return { version: 1, unlockedHeroes: [], ownedEquipment: [], loadouts: {}, selectedHeroes: {} };
  }
  function sanitize(raw) {
    var next = fresh();
    if (!raw || typeof raw !== "object") return next;
    (raw.ownedEquipment || []).forEach(function (id) {
      if (knownItem(id) && next.ownedEquipment.indexOf(id) < 0) next.ownedEquipment.push(id);
    });
    (raw.unlockedHeroes || []).forEach(function (id) {
      if (id && next.unlockedHeroes.indexOf(id) < 0) next.unlockedHeroes.push(canonHero(id));
    });
    if (raw.selectedHeroes && typeof raw.selectedHeroes === "object") {
      Object.keys(raw.selectedHeroes).forEach(function (race) {
        next.selectedHeroes[race] = canonHero(raw.selectedHeroes[race]);
      });
    }
    if (raw.loadouts && typeof raw.loadouts === "object") {
      Object.keys(raw.loadouts).forEach(function (heroId) {
        var src = raw.loadouts[heroId] || {};
        var fit = emptyLoadout();
        var race = heroRace(heroId);
        SLOTS.forEach(function (slot) {
          var itemId = src[slot];
          if (!itemId || next.ownedEquipment.indexOf(itemId) < 0) return;
          var item = window.LegendsEquipment.get(itemId);
          if (!item || item.slot !== slot) return;
          if (race && item.race !== race) return;
          fit[slot] = itemId;
        });
        next.loadouts[canonHero(heroId)] = fit;
      });
    }
    return next;
  }
  function importHeroes(into) {
    var bag = readRaw(HERO_KEY);
    if (!bag || typeof bag !== "object") return;
    (bag.unlockedHeroes || []).forEach(function (id) {
      var key = canonHero(id);
      if (key && into.unlockedHeroes.indexOf(key) < 0) into.unlockedHeroes.push(key);
    });
    if (bag.selectedHeroes && typeof bag.selectedHeroes === "object") {
      Object.keys(bag.selectedHeroes).forEach(function (race) {
        if (!into.selectedHeroes[race]) into.selectedHeroes[race] = canonHero(bag.selectedHeroes[race]);
      });
    }
  }
  function importWorld(into) {
    var world = readRaw(WORLD_KEY);
    var byHero = world && world.byHero;
    if (!byHero) return;
    Object.keys(byHero).forEach(function (heroId) {
      var prog = byHero[heroId] || {};
      var pools = [prog.equipment || [], prog.bagGear || [], prog.storage || []];
      pools.forEach(function (list) {
        list.forEach(function (it) {
          if (it && it.id && knownItem(it.id) && into.ownedEquipment.indexOf(it.id) < 0) into.ownedEquipment.push(it.id);
        });
      });
      var fit = into.loadouts[canonHero(heroId)] || emptyLoadout();
      var race = heroRace(heroId);
      (prog.equipment || []).forEach(function (it) {
        if (!it || !knownItem(it.id)) return;
        var item = window.LegendsEquipment.get(it.id);
        if (!item || (race && item.race !== race)) return;
        if (!fit[item.slot]) fit[item.slot] = item.id;
      });
      into.loadouts[canonHero(heroId)] = fit;
    });
  }
  function load() {
    if (state) return state;
    var raw = readRaw(STORE);
    var imported = !raw || raw.version !== 1;
    state = sanitize(raw && raw.version === 1 ? raw : fresh());
    if (imported || !raw) {
      importHeroes(state);
      importWorld(state);
      state = sanitize(state);
    }
    save();
    return state;
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(load())); } catch (e) {}
  }
  function emit(evt) {
    listeners.slice().forEach(function (fn) { try { fn(evt); } catch (e) {} });
  }
  function grantEquipment(itemId) {
    var item = window.LegendsEquipment && window.LegendsEquipment.get(itemId);
    if (!item) return { ok: false, itemId: itemId, alreadyOwned: false };
    var bag = load();
    if (bag.ownedEquipment.indexOf(itemId) >= 0) return { ok: true, itemId: itemId, alreadyOwned: true };
    bag.ownedEquipment.push(itemId);
    save();
    emit({ type: "grant", itemId: itemId });
    return { ok: true, itemId: itemId, alreadyOwned: false };
  }
  function unlockHero(heroId) {
    var key = canonHero(heroId);
    if (!key) return { ok: false, heroId: heroId, alreadyUnlocked: false };
    var bag = load();
    var already = bag.unlockedHeroes.indexOf(key) >= 0;
    if (!already) {
      bag.unlockedHeroes.push(key);
      save();
    }
    if (window.LegendsHeroes && window.LegendsHeroes.unlockHero) {
      var starters = window.LegendsHeroes.STARTER_HERO_IDS || {};
      var isStarter = Object.keys(starters).some(function (race) { return starters[race] === key; });
      if (!isStarter) window.LegendsHeroes.unlockHero(key);
    }
    return { ok: true, heroId: key, alreadyUnlocked: already };
  }
  function isEquipmentOwned(itemId) {
    return load().ownedEquipment.indexOf(itemId) >= 0;
  }
  function hydrate(itemId) {
    if (!itemId || !window.LegendsEquipment) return null;
    return window.LegendsEquipment.get(itemId);
  }
  function getHeroLoadout(heroId) {
    var fit = load().loadouts[canonHero(heroId)] || emptyLoadout();
    var out = emptyLoadout();
    SLOTS.forEach(function (slot) { out[slot] = hydrate(fit[slot]); });
    return out;
  }
  function equipItem(heroId, itemId) {
    var item = window.LegendsEquipment && window.LegendsEquipment.get(itemId);
    if (!item) return { ok: false, reason: "unknown" };
    if (!isEquipmentOwned(itemId)) return { ok: false, reason: "unowned" };
    var race = heroRace(heroId);
    if (race && item.race !== race) return { ok: false, reason: "race" };
    var key = canonHero(heroId);
    var bag = load();
    var fit = bag.loadouts[key] || emptyLoadout();
    if (fit[item.slot] && fit[item.slot] !== itemId && !isEquipmentOwned(fit[item.slot])) fit[item.slot] = null;
    SLOTS.forEach(function (slot) { if (fit[slot] === itemId) fit[slot] = null; });
    fit[item.slot] = itemId;
    bag.loadouts[key] = fit;
    save();
    emit({ type: "equip", heroId: key, itemId: itemId, slot: item.slot });
    return { ok: true, heroId: key, itemId: itemId, slot: item.slot };
  }
  function unequipItem(heroId, slot) {
    if (SLOTS.indexOf(slot) < 0) return { ok: false, reason: "slot" };
    var key = canonHero(heroId);
    var bag = load();
    var fit = bag.loadouts[key] || emptyLoadout();
    var prev = fit[slot];
    fit[slot] = null;
    bag.loadouts[key] = fit;
    save();
    emit({ type: "unequip", heroId: key, slot: slot, itemId: prev });
    return { ok: true, heroId: key, slot: slot, itemId: prev };
  }
  function applyMissionRewards(mission) {
    var rewards = (mission && mission.rewards) || {};
    var equipment = rewards.equipment ? grantEquipment(rewards.equipment) : null;
    var hero = rewards.unlockHero ? unlockHero(rewards.unlockHero) : null;
    return { equipment: equipment, hero: hero };
  }
  function getCampaignInventory() {
    var bag = load();
    var loadouts = {};
    Object.keys(bag.loadouts).forEach(function (id) { loadouts[id] = getHeroLoadout(id); });
    return {
      unlockedHeroes: bag.unlockedHeroes.slice(),
      ownedEquipment: bag.ownedEquipment.slice(),
      loadouts: loadouts,
      selectedHeroes: JSON.parse(JSON.stringify(bag.selectedHeroes))
    };
  }
  function onInventoryChanged(cb) {
    listeners.push(cb);
    return function () { listeners = listeners.filter(function (fn) { return fn !== cb; }); };
  }

  window.LegendsCampaignInventory = {
    SLOTS: SLOTS,
    canonHero: canonHero,
    grantEquipment: grantEquipment,
    unlockHero: unlockHero,
    isEquipmentOwned: isEquipmentOwned,
    getCampaignInventory: getCampaignInventory,
    getHeroLoadout: getHeroLoadout,
    equipItem: equipItem,
    unequipItem: unequipItem,
    applyMissionRewards: applyMissionRewards,
    onInventoryChanged: onInventoryChanged
  };
  load();
})();
