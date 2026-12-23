/* Story roster. The 16 names, roles, and unlock missions are the canon file.
   That file only stores level 1 and "carries the skill tree", so the
   signature each person uses on the ground is defined here, from their role.
   The pasted RTS table (Mara Voss, Orbital Strafe, and the rest) is not
   in the canon and is not used. */
(function () {
  var STORE = "legendsCampaignHeroes";
  var STARTER_HERO_IDS = {
    humans: "STARTER-humans",
    creators: "STARTER-creators",
    kami: "STARTER-kami",
    brugholi: "STARTER-brugholi"
  };
  var STARTER_ALIAS = {
    "hero.hum.elena": "STARTER-humans",
    "hero.cre.general": "STARTER-creators",
    "hero.kam.zarael": "STARTER-kami",
    "hero.bru.kruul": "STARTER-brugholi"
  };
  var STARTERS = {
    "STARTER-humans": { id: "STARTER-humans", race: "humans", name: "Elena Jackson", role: "Keeps the pad, the names, and the gun.", unlockMission: null, ability: "Morale", cd: 50, kind: "morale", line: "You stand up, and the next blows land harder.", world: { atk: 0, hp: 0, speed: 1 } },
    "STARTER-creators": { id: "STARTER-creators", race: "creators", name: "General-01", role: "The command core that learned to refuse a reset.", unlockMission: null, ability: "Malfunction", cd: 90, kind: "jam", line: "Nearby hostiles forget who they were hitting.", world: { atk: 0, hp: 0, speed: 1 } },
    "STARTER-kami": { id: "STARTER-kami", race: "kami", name: "Zarael", role: "Cuts the Lattice before it grows a mouth.", unlockMission: null, ability: "Psychic Fire", cd: 45, kind: "pulse", line: "A ring of fire. They slow.", world: { atk: 0, hp: 0, speed: 1 } },
    "STARTER-brugholi": { id: "STARTER-brugholi", race: "brugholi", name: "Kruul", role: "Apex of the brood. Hides the Ark.", unlockMission: null, ability: "Infestation", cd: 30, kind: "frenzy", line: "", world: { atk: 0, hp: 0, speed: 1 } }
  };
  /* hp/damage/range/speed are the Dominion body. world is the small bias
     added on the story ground so a sergeant is not Elena with a new name. */
  var FIELD = {
    "hero.hum.mara": { ability: "Name Count", cd: 40, kind: "heal", line: "Names the living. You stand back up, and the next blows land harder.", hp: 340, damage: 24, range: 70, speed: 1.15, world: { atk: 1, hp: 18, speed: 0.96 } },
    "hero.hum.sol": { ability: "Second Ash", cd: 45, kind: "cone", line: "Aims the Ash a second time. A cone of fire in front of you.", hp: 280, damage: 36, range: 90, speed: 1.3, world: { atk: 4, hp: 0, speed: 1.04 } },
    "hero.hum.pike": { ability: "Cadence", cd: 35, kind: "cadence", line: "The river learned his walk. You take it back: faster, and they slow.", hp: 310, damage: 28, range: 65, speed: 1.45, world: { atk: 1, hp: 8, speed: 1.12 } },
    "hero.hum.oren": { ability: "Stay", cd: 50, kind: "ward", line: "The Lattice asked him to stay. A ward burns what stands too close and mends you.", hp: 300, damage: 30, range: 80, speed: 1.2, world: { atk: 2, hp: 10, speed: 1 } },
    "hero.cre.chorus": { ability: "False Match", cd: 40, kind: "halt", line: "The fire was real. Nearby hostiles forget who they were hitting.", hp: 300, damage: 26, range: 75, speed: 1.25, world: { atk: 1, hp: 8, speed: 1 } },
    "hero.cre.sable": { ability: "Door", cd: 30, kind: "blink", line: "Learned the word door before the word gun. Steps through and the next hit doubles.", hp: 270, damage: 32, range: 55, speed: 1.5, world: { atk: 3, hp: 0, speed: 1.1 } },
    "hero.cre.lumen": { ability: "Unrounded", cd: 45, kind: "mark", line: "Will not round the unarmed down. Marked hostiles take more.", hp: 290, damage: 30, range: 85, speed: 1.2, world: { atk: 2, hp: 6, speed: 1 } },
    "hero.cre.door": { ability: "Last Person", cd: 55, kind: "shield", line: "The last frame meant to be a person. A shield, and a push.", hp: 360, damage: 28, range: 60, speed: 1.15, world: { atk: 1, hp: 22, speed: 0.98 } },
    "hero.kam.ysolde": { ability: "Given Key", cd: 40, kind: "slip", line: "She went freely. Hostiles lose you, and the next strike is heavy.", hp: 250, damage: 34, range: 60, speed: 1.55, world: { atk: 3, hp: -4, speed: 1.12 } },
    "hero.kam.ness": { ability: "Second Fire", cd: 40, kind: "cone", line: "A second Ash cannot be called allied fire. Cone of heat and a slow.", hp: 270, damage: 32, range: 80, speed: 1.3, world: { atk: 3, hp: 0, speed: 1.04 } },
    "hero.kam.ilen": { ability: "Half Sentence", cd: 45, kind: "line", line: "Cuts the sentence in half. A line that hurts and stops them.", hp: 260, damage: 34, range: 100, speed: 1.2, world: { atk: 4, hp: 0, speed: 1 } },
    "hero.kam.lattice": { ability: "Unfinished", cd: 50, kind: "nova", line: "A vision that was not allowed to finish. It breaks outward.", hp: 280, damage: 36, range: 90, speed: 1.3, world: { atk: 4, hp: 4, speed: 1.02 } },
    "hero.bru.brakk": { ability: "Dying Tunnel", cd: 35, kind: "thorns", line: "Held a dying tunnel. You take less, and what hits you is cut.", hp: 400, damage: 30, range: 50, speed: 1.15, world: { atk: 1, hp: 24, speed: 0.96 } },
    "hero.bru.vetch": { ability: "Salt Lie", cd: 40, kind: "fear", line: "Doubled the count so the brood would not fly into the Ash. They scatter.", hp: 320, damage: 28, range: 80, speed: 1.25, world: { atk: 1, hp: 10, speed: 1.02 } },
    "hero.bru.grath": { ability: "Unbroken", cd: 45, kind: "slam", line: "Large enough to break a wall, and will not. The ground in front stops.", hp: 440, damage: 34, range: 48, speed: 1.0, world: { atk: 3, hp: 28, speed: 0.9 } },
    "hero.bru.hale": { ability: "Lullaby", cd: 50, kind: "lullaby", line: "The sleeper who woke. A human lullaby mends you and slows the brood.", hp: 300, damage: 22, range: 70, speed: 1.2, world: { atk: 0, hp: 16, speed: 1 } }
  };

  var listeners = [];
  var state = null;

  function canonList() {
    var data = window.LEGENDS_CAMPAIGN_DATA;
    return (data && data.unlockableHeroes) || [];
  }
  function load() {
    if (state) return state;
    try { state = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { state = null; }
    if (!state || state.version !== 1 || !Array.isArray(state.unlockedHeroes) || !state.selectedHeroes) {
      state = { version: 1, unlockedHeroes: [], selectedHeroes: {} };
    }
    return state;
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(load())); } catch (e) {}
  }
  function parseStats(raw) {
    if (raw && typeof raw === "object") {
      return { hp: raw.hp | 0, damage: raw.damage | 0, range: raw.range | 0, speed: typeof raw.speed === "number" ? raw.speed : 1, level: raw.level || 1 };
    }
    var parts = String(raw || "").split("/");
    return { hp: +parts[0] || 0, damage: +parts[1] || 0, range: +parts[2] || 0, speed: +parts[3] || 1 };
  }
  function parseCooldown(text) {
    var m = /(?:CD|\()\s*(\d+)\s*s/i.exec(String(text || ""));
    return m ? +m[1] : 0;
  }
  function recordFromCanon(row) {
    var field = FIELD[row.id] || { ability: "Hold", cd: 40, kind: "heal", line: row.role || "", hp: 300, damage: 28, range: 70, speed: 1.2, world: { atk: 0, hp: 0, speed: 1 } };
    return {
      id: row.id,
      race: row.race,
      name: row.name,
      unlockMission: row.unlockMission,
      silhouette: row.silhouette || "campaign",
      ability: field.ability,
      cd: field.cd,
      kind: field.kind,
      line: field.line,
      role: row.role || "",
      stats: row.stats || { level: 1 },
      field: field,
      world: field.world
    };
  }
  function allCampaign() {
    return canonList().map(recordFromCanon);
  }
  function get(id) {
    if (STARTERS[id]) return STARTERS[id];
    if (STARTER_ALIAS[id]) return STARTERS[STARTER_ALIAS[id]];
    var list = allCampaign();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function missionCleared(id) {
    try { return !!(window.LegendsCampaign && window.LegendsCampaign.progress.isCleared(id)); } catch (e) { return false; }
  }
  function isHeroUnlocked(id) {
    if (STARTERS[id] || STARTER_ALIAS[id]) return true;
    var rec = get(id);
    if (!rec) return false;
    if (rec.unlockMission && missionCleared(rec.unlockMission)) return true;
    return load().unlockedHeroes.indexOf(id) >= 0;
  }
  function announce(rec) {
    var text = "New hero unlocked: " + rec.name + ". Open Heroes and walk as them.";
    try { if (typeof showMessage === "function") showMessage(text, 4); } catch (e) {}
    var toast = document.getElementById("toast");
    if (toast) {
      toast.hidden = false;
      toast.textContent = text;
    }
    listeners.slice().forEach(function (fn) { try { fn(rec); } catch (e2) {} });
  }
  function unlockHero(heroId) {
    var rec = get(heroId);
    if (!rec || STARTERS[heroId] || STARTER_ALIAS[heroId]) return { ok: false, heroId: heroId, alreadyUnlocked: false };
    var bag = load();
    if (bag.unlockedHeroes.indexOf(heroId) >= 0) return { ok: true, heroId: heroId, alreadyUnlocked: true };
    bag.unlockedHeroes.push(heroId);
    save();
    announce(rec);
    return { ok: true, heroId: heroId, alreadyUnlocked: false };
  }
  function getUnlockedHeroes(race) {
    var out = [];
    Object.keys(STARTERS).forEach(function (id) {
      if (!race || STARTERS[id].race === race) out.push(STARTERS[id]);
    });
    allCampaign().forEach(function (rec) {
      if (race && rec.race !== race) return;
      if (isHeroUnlocked(rec.id)) out.push(rec);
    });
    return out;
  }
  function unlockLabel(missionId) {
    if (!missionId) return "";
    var n = String(missionId).split("-")[1] || "";
    return "Clear " + missionId;
  }
  function getRosterForRace(race) {
    var starter = STARTERS[STARTER_HERO_IDS[race]];
    var rows = [{
      id: starter.id, name: starter.name, race: race, unlocked: true,
      unlockMission: null, unlockLabel: "", ability: starter.ability, role: starter.role, cd: starter.cd
    }];
    allCampaign().forEach(function (rec) {
      if (rec.race !== race) return;
      var open = isHeroUnlocked(rec.id);
      rows.push({
        id: rec.id, name: rec.name, race: rec.race, unlocked: open,
        unlockMission: rec.unlockMission, unlockLabel: open ? "" : unlockLabel(rec.unlockMission),
        ability: rec.ability, role: rec.role, cd: rec.cd, line: rec.line
      });
    });
    return rows;
  }
  function selectHero(race, heroId) {
    var id = STARTER_ALIAS[heroId] || heroId;
    if (!isHeroUnlocked(id) && !isHeroUnlocked(heroId)) return false;
    var rec = get(id) || get(heroId);
    if (!rec || rec.race !== race) return false;
    load().selectedHeroes[race] = rec.id;
    save();
    return true;
  }
  function getSelectedHero(race) {
    var id = load().selectedHeroes[race];
    if (id && isHeroUnlocked(id)) return id;
    return STARTER_HERO_IDS[race] || null;
  }
  function abilityOf(heroId) {
    var rec = get(heroId) || get(STARTER_ALIAS[heroId]);
    if (!rec) return null;
    var field = rec.field || rec;
    return {
      id: rec.id,
      name: rec.ability,
      cd: rec.cd,
      kind: rec.kind,
      line: rec.line != null ? rec.line : (rec.role || ""),
      damage: field.damage || 30,
      world: rec.world || { atk: 0, hp: 0, speed: 1 }
    };
  }
  function worldBias(heroId) {
    var spec = abilityOf(heroId);
    if (!spec) return { atk: 0, hp: 0, speed: 1 };
    return spec.world || { atk: 0, hp: 0, speed: 1 };
  }
  function applyMissionRewards(mission) {
    var id = mission && mission.rewards && mission.rewards.unlockHero;
    if (!id) return null;
    return unlockHero(id);
  }
  function applySelectedHero(heroUnit, raceKey) {
    if (!heroUnit || !raceKey) return;
    var id = getSelectedHero(raceKey);
    if (!id || STARTERS[id]) return;
    var rec = get(id);
    if (!rec || !rec.field) return;
    var base = null;
    try {
      base = (typeof RACES !== "undefined" && RACES[raceKey] && RACES[raceKey].hero) || null;
    } catch (e) { base = null; }
    var bonusHp = base ? (heroUnit.hp - base.hp) : 0;
    var bonusAtk = base ? (heroUnit.damage - base.damage) : 0;
    var f = rec.field;
    heroUnit.name = rec.name;
    heroUnit.hp = f.hp + bonusHp;
    heroUnit.maxHp = heroUnit.hp;
    heroUnit.damage = f.damage + bonusAtk;
    heroUnit.baseDamage = heroUnit.damage;
    heroUnit.range = f.range;
    heroUnit.speed = f.speed;
    heroUnit.baseSpeed = f.speed;
    heroUnit.ability = f.ability;
    heroUnit.abilityCd = f.cd;
    heroUnit.campaignHeroId = rec.id;
  }
  function onHeroUnlocked(cb) {
    listeners.push(cb);
    return function () { listeners = listeners.filter(function (fn) { return fn !== cb; }); };
  }
  function renderRoster(race) {
    var view = document.getElementById("heroView");
    if (!view) return;
    var host = document.getElementById("campaignRoster");
    if (!host) {
      host = document.createElement("div");
      host.id = "campaignRoster";
      host.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;width:100%;max-width:520px;margin:10px 0 14px";
      var play = document.getElementById("btnHeroPlay");
      if (play && play.parentNode) view.insertBefore(host, play.parentNode);
      else view.appendChild(host);
    }
    var rows = getRosterForRace(race);
    host.innerHTML = "";
    var title = document.createElement("div");
    title.textContent = "Who walks";
    title.style.cssText = "width:100%;color:#ffe082;font-weight:800;letter-spacing:.08em;font-size:.78rem";
    host.appendChild(title);
    rows.forEach(function (row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "equip-slot";
      btn.style.cssText = "flex:1 1 140px;min-height:44px;text-align:left;opacity:" + (row.unlocked ? "1" : ".55");
      btn.innerHTML = "<b>" + row.name + "</b><div style='font-size:.75rem;color:#bbb'>" +
        (row.unlocked ? (row.ability + (row.role ? " · " + row.role : "")) : row.unlockLabel) + "</div>";
      if (getSelectedHero(race) === row.id) btn.style.outline = "2px solid #ffd54f";
      btn.onclick = function () {
        if (!row.unlocked) {
          var locked = row.name + " walks after " + (row.unlockMission || "their quest") + ".";
          try { if (typeof showMessage === "function") showMessage(locked, 3); } catch (e) {}
          return;
        }
        selectHero(race, row.id);
        if (typeof openHeroView === "function") openHeroView();
      };
      host.appendChild(btn);
    });
    var sel = get(getSelectedHero(race));
    if (sel && sel.field) {
      var name = document.getElementById("heroName");
      var ht = document.getElementById("heroTitle");
      var atk = document.getElementById("heroAtk");
      var hp = document.getElementById("heroHp");
      var rng = document.getElementById("heroRng");
      var ab = document.getElementById("heroAbility");
      if (name) name.textContent = sel.name;
      if (ht) ht.textContent = sel.role;
      if (atk) atk.textContent = String(sel.field.damage);
      if (hp) hp.textContent = String(sel.field.hp);
      if (rng) rng.textContent = String(sel.field.range);
      if (ab) ab.textContent = sel.ability + " — " + sel.line + " Cooldown " + sel.cd + "s";
    }
  }

  window.LegendsHeroes = {
    STARTER_HERO_IDS: STARTER_HERO_IDS,
    parseStats: parseStats,
    parseCooldown: parseCooldown,
    get: get,
    unlockHero: unlockHero,
    isHeroUnlocked: isHeroUnlocked,
    getUnlockedHeroes: getUnlockedHeroes,
    getRosterForRace: getRosterForRace,
    selectHero: selectHero,
    getSelectedHero: getSelectedHero,
    abilityOf: abilityOf,
    worldBias: worldBias,
    applyMissionRewards: applyMissionRewards,
    applySelectedHero: applySelectedHero,
    onHeroUnlocked: onHeroUnlocked,
    renderRoster: renderRoster,
    allCampaign: allCampaign
  };
})();
