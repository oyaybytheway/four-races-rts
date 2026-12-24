/* Story Mode.
   Humans are from Earth. Earth was destroyed, so ten thousand of them
   slept on the origin ship. The ship landed on Landfall and is Habitat One.
   The Brugholi are under that same planet. Humans do not know until a
   human reaches level 8. Creators and Kami keep their own skies. */

(function () {
  var STORE = "legendsOpenWorld";
  var WAKE = 8;
  var SEAL_Z = 130;
  var PRICE = { uncommon: 30, rare: 55, epic: 90, legendary: 140, pristine: 220 };
  var RACE_ORDER = ["humans", "creators", "kami", "brugholi"];
  var BIOME = {
    humans: { sky: 0x1a120c, fog: 0x2a1c12, ground: 0x6a5340, accent: 0xc9a227, body: 0xc4a574, road: 0x8a7058 },
    creators: { sky: 0x120818, fog: 0x1c1030, ground: 0x3a3348, accent: 0xce93d8, body: 0x8e78aa, road: 0x4a4458 },
    kami: { sky: 0x070814, fog: 0x14122c, ground: 0x2a2744, accent: 0x7b5cff, body: 0x6e5c98, road: 0x3a3458 },
    brugholi: { sky: 0x160808, fog: 0x2a1010, ground: 0x4a2822, accent: 0xef5350, body: 0x7a4038, road: 0x5a3028 },
    meridian: { sky: 0x101018, fog: 0x1a1a24, ground: 0x3e404c, accent: 0xffd54f, body: 0xa8a8b8, road: 0x6a6a78 }
  };
  var MON = {
    humans: ["Raider", "Deserter", "Ash Dog"],
    creators: ["Drone", "Frame", "Cinder Mite"],
    kami: ["Wisp", "Cut-Thing", "Fog Puppet"],
    brugholi: ["Brood", "Gnawer", "Spore"],
    meridian: ["Stray", "Stray"]
  };
  var PLACES = {
    humans: ["Ruined Pad", "Seal Yard", "Bandage Steps", "River Camp", "Name Stones"],
    creators: ["Door Yard", "Frame Cradle", "Cinder Walk", "Count Hall", "Reset Gate"],
    kami: ["Cut Terrace", "Fog Steps", "Half Court", "Lattice Well", "Unfinished Mouth"],
    brugholi: ["Warren Mouth", "Bone Nest", "Side Tunnel", "Lullaby Pit", "Ark Hide"]
  };
  var NPC_NAMES = {
    humans: ["Smith Yarrow", "Moll's Caravan", "Weaver Solace", "Potions Mae"],
    creators: ["Anvil Frame", "Unit Caravan", "Chorus Weaver", "Tonic Vat"],
    kami: ["Quiet Smith", "Night Caravan", "Sentence Weaver", "Fog Distiller"],
    brugholi: ["Knuckle-Smith", "Gut Caravan", "Brood Weaver", "Salt Speaker"],
    meridian: ["Road Smith", "Meridian Caravan", "Gray Weaver", "Warden's Still"]
  };
  var TONIC = [
    { id: "salt", name: "Blood Salt", atk: 0, hp: 8, cost: 12 },
    { id: "ash", name: "Ash Tonic", atk: 3, hp: 0, cost: 12 },
    { id: "clear", name: "Clear Head", atk: 1, hp: 4, cost: 18 }
  ];
  var ROAD = {
    humans: "",
    creators: "The Cradle was never Earth. Frame Hab is a dock that refused the reset. That sky is not Landfall, and there is no road between them.",
    kami: "The Unfinished is a sky of half-sentences. The cloister cuts them short. It is not the human planet.",
    brugholi: "The brood was already under Landfall when the origin ship came down. Ten thousand humans slept through the landing and did not know. The Hold is south of Habitat One, on their planet. It stays shut until a human reaches level 8."
  };
  function roadText(race) {
    if (race === "humans") {
      var base = "Earth was destroyed. Ten thousand humans slept through the end of it on the origin ship. The ship set down on Landfall and is Habitat One. Armor, the weaponsmith, the barracks, storage, and the med bay are inside the walls. The rest of the ten thousand are still asleep in the hull.";
      if (!bruKnown()) return base + " The ground south of the yard is shut. The sleepers have no name for what is under it.";
      return base + " At level 8 the ground south opened. The Brugholi have been under Landfall the whole time. The humans did not know.";
    }
    return ROAD[race] || "";
  }
  var ORIGIN = {
    humans: { x: 0, z: 0, planet: "Landfall", habitat: "Habitat One", story: "The origin ship. Earth was destroyed, so ten thousand humans slept aboard. This is where it landed." },
    creators: { x: 0, z: -16000, planet: "the Cradle", habitat: "Frame Hab", story: "A dock that learned to refuse a reset. Not a human sky." },
    kami: { x: 16000, z: 0, planet: "the Unfinished", habitat: "The Cloister", story: "A sky that was a sentence. The cloister keeps it unfinished." },
    brugholi: { x: 0, z: 300, planet: "Landfall", habitat: "The Hold", story: "Under Landfall, south of the sleepers. The humans on the origin ship did not know." }
  };
  var STATIONS = {
    humans: [
      { kind: "armory", name: "Armorer Vess", title: "Armor", x: -7, z: -5 },
      { kind: "weapons", name: "Smith Holt", title: "Weaponsmith", x: 6, z: -5 },
      { kind: "barracks", name: "Sergeant Dunn", title: "Barracks", x: -7, z: 5 },
      { kind: "storage", name: "Keeper Bram", title: "Storage", x: 6, z: 5 },
      { kind: "medbay", name: "Medic Ione", title: "Med bay", x: 0, z: -8 }
    ],
    creators: [
      { kind: "armory", name: "Plate Anvil", title: "Plating", x: -7, z: -5 },
      { kind: "weapons", name: "Toolwright Six", title: "Weapons", x: 6, z: -5 },
      { kind: "barracks", name: "Drill Frame", title: "Barracks", x: -7, z: 5 },
      { kind: "storage", name: "Rack Keeper", title: "Storage", x: 6, z: 5 },
      { kind: "medbay", name: "Vat Medic", title: "Med bay", x: 0, z: -8 }
    ],
    kami: [
      { kind: "armory", name: "Quiet Plate", title: "Armor", x: -7, z: -5 },
      { kind: "weapons", name: "Edge Cutter", title: "Weapons", x: 6, z: -5 },
      { kind: "barracks", name: "Drill Voice", title: "Barracks", x: -7, z: 5 },
      { kind: "storage", name: "Fold Keeper", title: "Storage", x: 6, z: 5 },
      { kind: "medbay", name: "Fog Medic", title: "Med bay", x: 0, z: -8 }
    ],
    brugholi: [
      { kind: "armory", name: "Hide-Smith", title: "Armor", x: -7, z: -5 },
      { kind: "weapons", name: "Bone Wright", title: "Weapons", x: 6, z: -5 },
      { kind: "barracks", name: "Pit Sergeant", title: "Barracks", x: -7, z: 5 },
      { kind: "storage", name: "Gut Locker", title: "Storage", x: 6, z: 5 },
      { kind: "medbay", name: "Salt Medic", title: "Med bay", x: 0, z: -8 }
    ]
  };
  var FIELD = {
    humans: "Moll's cart",
    creators: "Unit cart",
    kami: "Night cart",
    brugholi: "Gut cart"
  };
  var TALE = {
    "hero.hum.elena": { type: "elite", need: 1, title: "End the raider rewriting the pad", line: "One wall still has Elena's name. Something on the pad is rewriting it." },
    "hero.hum.mara": { type: "relics", need: 3, title: "Pick up Mara's three name-plates", line: "Mara sealed this yard so the living could be counted. The plates are still on the ground." },
    "hero.hum.sol": { type: "kills", need: 5, title: "Clear the steps of the bandaged", line: "Sol aimed the Ash a second time from these steps. Five hunters still work the stair." },
    "hero.hum.pike": { type: "elite", need: 1, title: "Drown what learned Pike's cadence", line: "Pike is trying to bring the Ark home. The river learned his walk and kept it." },
    "hero.hum.oren": { type: "relics", need: 3, title: "Carry three stones that still say the living", line: "Oren walked into the Lattice from here. The last west camp keeps three living names, and its grand chest pays extra." },
    "hero.cre.general": { type: "kills", need: 5, title: "Stop five frames that still take orders", line: "General-01 refused the reset. The door yard is still full of frames who did not." },
    "hero.cre.chorus": { type: "elite", need: 1, title: "Silence the voice Chorus-7 left in the cradle", line: "Chorus-7 lied about who held the match. The cradle kept the voice anyway." },
    "hero.cre.sable": { type: "relics", need: 3, title: "Carry three cinders that remember a person", line: "Frame Sable learned the word door before the word gun. Three cinders on the walk still remember that." },
    "hero.cre.lumen": { type: "kills", need: 5, title: "Break five counts in the hall", line: "Unit Lumen will not round the unarmed down. The hall is counting them anyway." },
    "hero.cre.door": { type: "elite", need: 1, title: "End the keeper of the Reset Gate", line: "Doorwright was the last frame meant to be a person. The last north camp still has a keeper, and its grand chest pays extra." },
    "hero.kam.zarael": { type: "elite", need: 1, title: "Cut the sentence that grew legs", line: "Zarael cuts the Lattice before it grows a mouth. One sentence on the terrace already has legs." },
    "hero.kam.ysolde": { type: "relics", need: 3, title: "Gather three half-words from the fog", line: "Ysolde went freely and told Zarael she was taken. The fog steps dropped three half-words." },
    "hero.kam.ness": { type: "kills", need: 5, title: "Dismiss the five wisps in the court", line: "Ness lied about the ceasefire so a second Ash would not be called a friend. The court is still in session." },
    "hero.kam.ilen": { type: "relics", need: 3, title: "Draw three pieces out of the well", line: "Seer Ilen hates a finished mouth. The well is coughing lattice, and it wants a name." },
    "hero.kam.lattice": { type: "elite", need: 1, title: "End the thing speaking the unfinished mouth", line: "Lattice-Cut is a vision that was not allowed to finish. The last east camp is one word from a mouth, and its grand chest pays extra." },
    "hero.bru.kruul": { type: "kills", need: 5, title: "Clear five at the mouth of the warren", line: "Kruul hides the Ark. The mouth of the warren is chewing its own to find it." },
    "hero.bru.brakk": { type: "elite", need: 1, title: "End the mother in Brakk's nest", line: "Brakk held a dying tunnel for the wrong dead. Something else is mothering the nest." },
    "hero.bru.vetch": { type: "relics", need: 3, title: "Find the three salts Vetch hid", line: "Vetch doubled the human count so Kruul would not fly into the Ash. The salts are how that lie is kept." },
    "hero.bru.grath": { type: "kills", need: 5, title: "Stop the five spores singing in the pit", line: "Grath can break a wall and will not. The pit under it is singing the people on the other side to sleep." },
    "hero.bru.hale": { type: "elite", need: 1, title: "Put down the patient that woke up wrong", line: "Dr. Hale is one of the ten thousand sleepers who woke wrong, still humming a human lullaby. The last camp under Landfall has the patient, and its grand chest pays extra." }
  };

  var THREE = null;
  var state = null;
  var regions = [];
  var regionById = {};
  var scene, camera, renderer, raycaster, groundPlane, clock;
  var looping = false;
  var last = 0;
  var currentRegion = null;
  var cameraYaw = 0.7;
  var keys = {};
  var pointer = null;
  var down = null;
  var saveTimer = 0;
  var hudT = 0;
  var toastTimer = 0;
  var floats = [];
  var tagPool = {};
  var shop = null;
  var player = {
    heroId: null, race: null, x: 0, z: 0, tx: 0, tz: 0,
    restX: 0, restZ: 0, hp: 1, cool: 0, hurt: 0,
    chase: null, pending: null, mesh: null
  };

  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed || 1;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "\u0026amp;")
      .replace(/</g, "\u0026lt;")
      .replace(/>/g, "\u0026gt;")
      .replace(/"/g, "\u0026quot;");
  }
  function biome(region) { return BIOME[region.race] || BIOME.meridian; }

  function loadState() {
    if (state) return state;
    try { state = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { state = null; }
    if (!state || !state.byHero) state = { v: 3, byHero: {}, known: {} };
    if (state.v !== 3) {
      Object.keys(state.byHero).forEach(function (id) {
        var row = state.byHero[id];
        if (!row) return;
        delete row.x;
        delete row.z;
        delete row.restX;
        delete row.restZ;
      });
      state.v = 3;
    }
    state.byHero = state.byHero || {};
    state.known = state.known || {};
    return state;
  }
  function save() {
    if (player.heroId) {
      var p = heroProg();
      p.x = player.x;
      p.z = player.z;
      p.restX = player.restX;
      p.restZ = player.restZ;
    }
    try { localStorage.setItem(STORE, JSON.stringify(loadState())); } catch (e) {}
  }
  function saveSoon() {
    if (saveTimer) return;
    saveTimer = setTimeout(function () { saveTimer = 0; save(); }, 350);
  }
  function freshProg() {
    return {
      level: 1, xp: 0, skills: {}, equipment: [], sips: { atk: 0, hp: 0 },
      stats: { might: 0, guard: 0, focus: 0 }, statPoints: 1, skillPoints: 1, classId: "",
      bag: { bandage: 0 }, bagGear: [], storage: [], loadouts: { field: [], siege: [] },
      chests: {}, quests: {}, found: {}, seen: {}, side: null, _pointsReady: 1
    };
  }
  function heroProg() {
    var st = loadState();
    if (!st.byHero[player.heroId]) st.byHero[player.heroId] = freshProg();
    var p = st.byHero[player.heroId];
    p.skills = p.skills || {};
    p.equipment = p.equipment || [];
    p.sips = p.sips || { atk: 0, hp: 0 };
    if (typeof p.sips.atk !== "number") p.sips.atk = 0;
    if (typeof p.sips.hp !== "number") p.sips.hp = 0;
    p.stats = p.stats || { might: 0, guard: 0, focus: 0 };
    if (typeof p.stats.might !== "number") p.stats.might = 0;
    if (typeof p.stats.guard !== "number") p.stats.guard = 0;
    if (typeof p.stats.focus !== "number") p.stats.focus = 0;
    if (!p.classId) p.classId = "";
    p.bag = p.bag || { bandage: 0 };
    p.bagGear = p.bagGear || [];
    p.storage = p.storage || [];
    p.loadouts = p.loadouts || { field: [], siege: [] };
    p.chests = p.chests || {};
    p.quests = p.quests || {};
    p.found = p.found || {};
    p.seen = p.seen || {};
    p.level = p.level || 1;
    p.xp = p.xp || 0;
    if (!p._pointsReady) {
      var spentStats = (p.stats.might | 0) + (p.stats.guard | 0) + (p.stats.focus | 0);
      var spentSkills = 0;
      Object.keys(p.skills).forEach(function (id) { spentSkills += p.skills[id] | 0; });
      p.statPoints = Math.max(0, (p.level | 0) - spentStats);
      p.skillPoints = Math.max(0, (p.level | 0) - spentSkills);
      p._pointsReady = 1;
    }
    p.statPoints = p.statPoints | 0;
    p.skillPoints = p.skillPoints | 0;
    return p;
  }
  function awardLevels(n) {
    if (!n) return;
    var p = heroProg();
    p.statPoints = (p.statPoints | 0) + n;
    p.skillPoints = (p.skillPoints | 0) + n;
  }
  function kit() {
    var p = heroProg();
    return { level: p.level, skills: p.skills, equipment: p.equipment, sips: p.sips, stats: p.stats, classId: p.classId || "" };
  }
  function power() {
    try { return window.LegendsCampaign.hero.powerOf(player.race, kit()); }
    catch (e) { return { atk: 0, hp: 0, level: 1 }; }
  }
  function syncBuild() {
    try { window.LegendsCampaign.hero.saveBuild(player.race, kit()); } catch (e) {}
    syncWornLoadout();
    saveSoon();
  }
  function meta() {
    try {
      var m = JSON.parse(localStorage.getItem("fourRacesMeta") || "null");
      if (!m || typeof m !== "object") m = { tokens: 0, equips: {} };
      if (typeof m.tokens !== "number") m.tokens = m.tokens | 0;
      if (!m.equips || typeof m.equips !== "object") m.equips = {};
      return m;
    } catch (e) { return { tokens: 0, equips: {} }; }
  }
  function writeMeta(m) {
    try { localStorage.setItem("fourRacesMeta", JSON.stringify(m)); } catch (e) {}
  }
  function addTokens(n) {
    if (!n) return;
    var m = meta();
    m.tokens = (m.tokens | 0) + n;
    writeMeta(m);
  }
  function spend(n) {
    var m = meta();
    if ((m.tokens | 0) < n) return false;
    m.tokens -= n;
    writeMeta(m);
    return true;
  }
  function xpNeed(level) { return 20 + level * 12; }
  function heroBias() {
    var LH = window.LegendsHeroes;
    if (!LH || !player.heroId) return { atk: 0, hp: 0, speed: 1 };
    var b = LH.worldBias(player.heroId);
    if (!b) return { atk: 0, hp: 0, speed: 1 };
    return { atk: b.atk || 0, hp: b.hp || 0, speed: b.speed || 1 };
  }
  function signSpec() {
    var LH = window.LegendsHeroes;
    if (!LH || !player.heroId) return null;
    return LH.abilityOf(player.heroId);
  }
  function maxHp() { return 70 + power().hp + heroBias().hp; }
  function grantXp(n) {
    var p = heroProg();
    p.xp += n;
    var ups = 0;
    while (p.level < 30 && p.xp >= xpNeed(p.level)) {
      p.xp -= xpNeed(p.level);
      p.level += 1;
      ups += 1;
    }
    if (ups) {
      player.hp = maxHp();
      awardLevels(ups);
      var opened = player.race === "humans" && p.level >= WAKE && !(loadState().known && loadState().known.brugholi);
      if (opened) openWarren(true);
      else toast("Level " + p.level + ". +" + ups + " stat, +" + ups + " skill.");
      syncBuild();
    } else saveSoon();
  }

  function roster() {
    var data = window.LEGENDS_CAMPAIGN_DATA || {};
    var list = [
      { id: "hero.hum.elena", race: "humans", name: "Elena Jackson", role: "Keeps the pad, the names, and the gun.", unlock: null },
      { id: "hero.cre.general", race: "creators", name: "General-01", role: "The command core that learned to refuse a reset.", unlock: null },
      { id: "hero.kam.zarael", race: "kami", name: "Zarael", role: "Cuts the Lattice before it grows a mouth.", unlock: null },
      { id: "hero.bru.kruul", race: "brugholi", name: "Kruul", role: "Apex of the brood. Hides the Ark.", unlock: null }
    ];
    (data.unlockableHeroes || []).forEach(function (h) {
      list.push({ id: h.id, race: h.race, name: h.name, role: h.role || "", unlock: h.unlockMission || null });
    });
    return list;
  }
  function grouped() {
    var map = { humans: [], creators: [], kami: [], brugholi: [] };
    roster().forEach(function (h) { if (map[h.race]) map[h.race].push(h); });
    return map;
  }
  function heroById(id) {
    var all = roster();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function cleared(id) {
    try { return window.LegendsCampaign.progress.isCleared(id); } catch (e) { return false; }
  }
  function unlockedMission(id) {
    try { return window.LegendsCampaign.progress.isUnlocked(id); } catch (e) { return false; }
  }

  function currentFieldMission() {
    var LC = window.LegendsCampaign;
    if (!LC || !LC.data || LC.data.disabled || !player.race) return null;
    var camp = LC.data.getCampaign(player.race);
    if (!camp) return null;
    for (var i = 0; i < camp.missions.length; i++) {
      var m = camp.missions[i];
      if (LC.progress.isUnlocked(m.id) && !LC.progress.isCleared(m.id)) return m;
    }
    return null;
  }
  function blankField(id, diff) {
    return { id: id, diff: diff || "normal", kills: 0, elites: 0, chests: 0, relics: 0, road: 0, talks: {}, points: 0, mid: 0, pre: 0, ready: 0 };
  }
  function ensureField() {
    var p = heroProg();
    var m = currentFieldMission();
    var id = m ? m.id : "";
    if (!p.field) p.field = blankField(id, "normal");
    if (p.field.id !== id) {
      var diff = p.field.diff || "normal";
      p.field = blankField(id, diff);
    }
    p.field.talks = p.field.talks || {};
    return p.field;
  }
  function fieldSnap() {
    var p = heroProg();
    var bag = ensureField();
    var seenN = 0;
    regions.forEach(function (r) {
      if (r.race === player.race && p.seen && p.seen[r.id]) seenN += 1;
    });
    return {
      kills: bag.kills | 0,
      elites: bag.elites | 0,
      chests: bag.chests | 0,
      relics: bag.relics | 0,
      road: bag.road | 0,
      points: bag.points | 0,
      talks: bag.talks,
      level: p.level | 0,
      camps: campsQuiet(player.race),
      regions: seenN,
      classId: p.classId || "",
      bandage: (p.bag && p.bag.bandage) | 0,
      seal: ((p.level | 0) >= WAKE || bruKnown()) ? 1 : 0
    };
  }
  function fieldRule() {
    var m = currentFieldMission();
    if (!m || !window.LegendsField) return null;
    return window.LegendsField.rule(m, ensureField().diff || "normal");
  }
  function bumpField(kind, extra) {
    var bag = ensureField();
    if (!bag.id) return;
    if (kind === "kills") bag.kills += 1;
    else if (kind === "elites") bag.elites += 1;
    else if (kind === "chests") bag.chests += 1;
    else if (kind === "relics") bag.relics += 1;
    else if (kind === "road") bag.road += 1;
    else if (kind === "points") bag.points += 1;
    else if (kind === "talk" && extra) bag.talks[extra] = 1;
  }
  var fieldBusy = false;
  var loreSeen = {};
  function rewardName(id, listName) {
    if (!id) return "";
    var data = window.LEGENDS_CAMPAIGN_DATA || {};
    var arr = data[listName] || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i].name || id;
    return String(id);
  }
  function missionSheet() {
    var LC = window.LegendsCampaign;
    var camp = LC.data.getCampaign(player.race);
    if (!camp) return "<p>No campaign for this people.</p>";
    var clearedN = 0;
    camp.missions.forEach(function (m) { if (LC.progress.isCleared(m.id)) clearedN += 1; });
    var html = "<p>" + esc(camp.title) + ". " + clearedN + " / 25 done on the ground. Pay still follows the token table. Difficulty changes the quest you are on.</p>";
    var act = "";
    var current = currentFieldMission();
    camp.missions.forEach(function (m) {
      if (m.actLabel !== act) {
        act = m.actLabel;
        html += "<p><b>" + esc(act) + "</b></p>";
      }
      var status = LC.progress.missionStatus(m.id);
      var mark = status === "cleared" ? "done" : status === "unlocked" ? "open" : "locked";
      var best = "";
      if (status === "cleared") {
        var slot = LC.progress.getState().races[player.race].missions[m.id];
        if (slot && slot.bestDiff) best = " · " + slot.bestDiff;
      }
      var cross = window.LegendsField.cross(m);
      var rule = window.LegendsField.rule(m, "normal");
      var sub = status === "locked" ? "Locked" : rule.text;
      html += "<button type='button' data-mission='" + esc(m.id) + "'>" + m.number + ". " + esc(m.title) + " · " + mark + esc(best) + (cross ? " · " + esc(cross) : "") + "<br><small>" + esc(sub) + "</small></button>";
    });
    if (!current) html += "<p>Nothing left to turn in.</p>";
    html += "<button type='button' id='openCodex'>Lore Codex</button>";
    return html;
  }
  function missionDetail() {
    var m = window.LegendsCampaign.data.getMission(shop.focus);
    if (!m) return "<p>That quest is missing.</p>";
    var bag = ensureField();
    var current = currentFieldMission();
    var live = current && current.id === m.id;
    var diff = live ? (bag.diff || "normal") : "normal";
    var rule = window.LegendsField.rule(m, diff);
    var status = window.LegendsCampaign.progress.missionStatus(m.id);
    var html = "<p>" + esc(m.id) + " · " + esc(m.setting || "") + "</p>";
    html += "<p>" + esc(rule.text) + "</p>";
    if (live) {
      var have = window.LegendsField.have(rule, fieldSnap());
      html += "<p>" + Math.min(have, rule.need) + " / " + rule.need + (have >= rule.need ? " · ready" : "") + "</p>";
    }
    (rule.bonus || []).forEach(function (b, i) {
      html += "<p>Bonus " + (i + 1) + ": " + esc(b.text) + "</p>";
    });
    var gear = rewardName(m.rewards && m.rewards.equipment, "equipment");
    var hero = rewardName(m.rewards && m.rewards.unlockHero, "unlockableHeroes");
    if (gear) html += "<p>Clearing this puts " + esc(gear) + " in the bag.</p>";
    if (hero) html += "<p>After this quest you can walk as " + esc(hero) + ".</p>";
    var cross = window.LegendsField.cross(m);
    if (cross) html += "<p>Crossover: " + esc(cross) + "</p>";
    if (status !== "locked") {
      ["easy", "normal", "hard", "nightmare"].forEach(function (d) {
        var prev = window.LegendsCampaign.previewTokens(m.id, d);
        var on = d === diff ? " · set" : "";
        var line = prev ? ("first " + prev.firstClear + " · replay " + prev.replay + " · bonus " + prev.perBonusObjective + " · alive " + prev.noHeroDeath) : "";
        html += "<button type='button' data-diff='" + d + "'>" + d + on + "<br><small>" + esc(line) + "</small></button>";
      });
    } else html += "<p>Locked. Clear the quest before it.</p>";
    if (live) {
      html += "<button type='button' id='turnIn'>Turn in</button>";
      html += "<button type='button' id='guideWalk'>Walk there</button>";
    } else if (status === "cleared") html += "<button type='button' id='replayCut'>Replay the words</button>";
    html += "<button type='button' id='backMissions'>Back</button>";
    html += "<div id='campaignLoadoutSlot' data-owner='workloadB' hidden></div>";
    return html;
  }
  function codexEntry() {
    var LC = window.LegendsCampaign;
    var m = LC.data.getMission(shop.entry);
    if (!m || !LC.progress.isLoreUnlocked(m.id)) return "<p>That page is still shut.</p>";
    loreSeen[m.id] = 1;
    var race = m.id.charAt(0) === "H" ? "humans" : m.id.charAt(0) === "C" ? "creators" : m.id.charAt(0) === "K" ? "kami" : "brugholi";
    var html = "<p><b>" + esc(m.lore_unlock.title) + "</b></p>";
    html += "<p>" + esc(race) + " · " + esc(m.id) + " " + esc(m.title) + "</p>";
    html += "<p>" + esc(m.lore_unlock.text) + "</p>";
    html += "<div class='rowbtns'><button type='button' id='lorePrev'>Prev</button><button type='button' id='loreNext'>Next</button></div>";
    html += "<button type='button' id='loreBack'>All pages</button>";
    return html;
  }
  function codexList() {
    var LC = window.LegendsCampaign;
    var missions = LC.data.allMissions();
    var openN = 0;
    missions.forEach(function (m) { if (LC.progress.isLoreUnlocked(m.id)) openN += 1; });
    var html = "<p>Lore Codex — " + openN + " / 100</p>";
    html += "<p>" + esc(roadText(player.race)) + "</p>";
    ["all", "humans", "creators", "kami", "brugholi"].forEach(function (r) {
      html += "<button type='button' data-codex-race='" + r + "'>" + (shop.raceFilter === r ? "· " : "") + r + "</button>";
    });
    ["all", "unlocked", "locked"].forEach(function (s) {
      html += "<button type='button' data-codex-status='" + s + "'>" + (shop.statusFilter === s ? "· " : "") + s + "</button>";
    });
    missions.forEach(function (m) {
      var race = m.id.charAt(0) === "H" ? "humans" : m.id.charAt(0) === "C" ? "creators" : m.id.charAt(0) === "K" ? "kami" : "brugholi";
      if (shop.raceFilter && shop.raceFilter !== "all" && shop.raceFilter !== race) return;
      var open = LC.progress.isLoreUnlocked(m.id);
      if (shop.statusFilter === "unlocked" && !open) return;
      if (shop.statusFilter === "locked" && open) return;
      if (!open) html += "<p>??? · Win " + esc(m.id) + "</p>";
      else html += "<button type='button' data-lore='" + esc(m.id) + "'>" + esc(m.lore_unlock.title) + (loreSeen[m.id] ? "" : " · NEW") + "</button>";
    });
    return html;
  }
  function codexSheet() {
    return shop.entry ? codexEntry() : codexList();
  }
  function cutsceneSheet() {
    var lines = shop.lines || [];
    var i = shop.index | 0;
    if (i >= lines.length) i = lines.length - 1;
    var parsed = window.LegendsField.parseLine(lines[i] || "");
    var html = "";
    if (parsed.type === "elena" || parsed.elena) html += window.LegendsField.portrait();
    if (parsed.type === "direction") html += "<p style=\"color:#c5d0d8;font-style:italic\">" + esc(parsed.text) + "</p>";
    else {
      if (parsed.speaker) html += "<p><b>" + esc(parsed.speaker) + "</b></p>";
      html += "<p>" + esc(parsed.text) + "</p>";
    }
    html += "<p>" + (i + 1) + " / " + lines.length + "</p>";
    html += "<button type='button' id='cutNext'>Next</button>";
    html += "<button type='button' id='cutSkip'>Skip</button>";
    return html;
  }
  function resultSheet() {
    var evt = shop.evt || {};
    var b = evt.tokenBreakdown || {};
    var html = "<p>+" + (evt.tokensEarned | 0) + " tokens · base " + (b.base | 0) + " · bonus " + (b.bonus | 0) + " · still standing " + (b.noHeroDeath | 0) + "</p>";
    if (evt.newlyUnlockedMissionId) html += "<p>Next quest unlocked: " + esc(evt.newlyUnlockedMissionId) + "</p>";
    (evt.newlyUnlockedLoreIds || []).forEach(function (id) {
      html += "<button type='button' data-lore='" + esc(id) + "'>New lore</button>";
    });
    var gear = rewardName(evt.equipmentReward, "equipment");
    var hero = rewardName(evt.heroUnlock, "unlockableHeroes");
    if (gear) html += "<p>In the bag: " + esc(gear) + ". Wear it from Pack.</p>";
    if (hero) {
      var walked = window.LegendsHeroes && window.LegendsHeroes.abilityOf(evt.heroUnlock);
      html += "<p>You can walk as " + esc(hero) + (walked && walked.name ? ". Their sign is " + esc(walked.name) + ". Open Heroes." : ". Open Heroes.") + "</p>";
    }
    html += "<div id='campaignHeroRewardSlot' data-owner='workloadB' hidden></div>";
    html += "<button type='button' id='backMissions'>Quest list</button>";
    return html;
  }
  function finishCut() {
    var done = shop && shop.done;
    shop = null;
    var el = document.getElementById("sheet");
    if (el) el.hidden = true;
    if (done) done();
  }
  function advanceCut() {
    if (!shop || shop.kind !== "cutscene") return;
    shop.index = (shop.index | 0) + 1;
    if (shop.index >= (shop.lines || []).length) finishCut();
    else renderShop();
  }
  function bindFieldSheet(el) {
    var turn = document.getElementById("turnIn");
    if (turn) turn.onclick = function () {
      if (!fieldCheck(true)) toast("Not ready yet.");
    };
    el.querySelectorAll("[data-mission]").forEach(function (btn) {
      btn.onclick = function () {
        shop.kind = "mission";
        shop.focus = btn.getAttribute("data-mission");
        shop.name = "Quest";
        renderShop();
      };
    });
    el.querySelectorAll("[data-diff]").forEach(function (btn) {
      btn.onclick = function () {
        var m = currentFieldMission();
        if (!m || shop.focus !== m.id) { toast("That changes the quest you are standing in."); return; }
        ensureField().diff = btn.getAttribute("data-diff");
        saveSoon();
        renderShop();
        paintHud();
      };
    });
    var back = document.getElementById("backMissions");
    if (back) back.onclick = function () {
      shop.kind = "missions";
      shop.name = "Quests";
      renderShop();
    };
    var openC = document.getElementById("openCodex");
    if (openC) openC.onclick = function () {
      shop = { kind: "codex", name: "Lore Codex", title: "What the road remembers", raceFilter: "all", statusFilter: "all", entry: "" };
      renderShop();
    };
    el.querySelectorAll("[data-codex-race]").forEach(function (btn) {
      btn.onclick = function () { shop.raceFilter = btn.getAttribute("data-codex-race"); shop.entry = ""; renderShop(); };
    });
    el.querySelectorAll("[data-codex-status]").forEach(function (btn) {
      btn.onclick = function () { shop.statusFilter = btn.getAttribute("data-codex-status"); shop.entry = ""; renderShop(); };
    });
    el.querySelectorAll("[data-lore]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-lore");
        loreSeen[id] = 1;
        if (shop.kind !== "codex") shop = { kind: "codex", name: "Lore Codex", title: "What the road remembers", raceFilter: "all", statusFilter: "all", entry: id };
        else shop.entry = id;
        renderShop();
      };
    });
    var prev = document.getElementById("lorePrev");
    var next = document.getElementById("loreNext");
    var loreBack = document.getElementById("loreBack");
    function neighbors() {
      var list = window.LegendsCampaign.data.allMissions().filter(function (m) {
        return window.LegendsCampaign.progress.isLoreUnlocked(m.id);
      });
      var at = 0;
      list.forEach(function (m, i) { if (m.id === shop.entry) at = i; });
      return { list: list, at: at };
    }
    if (prev) prev.onclick = function () {
      var n = neighbors();
      if (!n.list.length) return;
      shop.entry = n.list[(n.at + n.list.length - 1) % n.list.length].id;
      renderShop();
    };
    if (next) next.onclick = function () {
      var n = neighbors();
      if (!n.list.length) return;
      shop.entry = n.list[(n.at + 1) % n.list.length].id;
      renderShop();
    };
    if (loreBack) loreBack.onclick = function () { shop.entry = ""; renderShop(); };
    var cutNext = document.getElementById("cutNext");
    var cutSkip = document.getElementById("cutSkip");
    if (cutNext) cutNext.onclick = advanceCut;
    if (cutSkip) cutSkip.onclick = finishCut;
    var replay = document.getElementById("replayCut");
    if (replay) replay.onclick = function () {
      var m = window.LegendsCampaign.data.getMission(shop.focus);
      if (m) playScript(m, "post");
    };
  }

  function showFieldResult(evt, mission) {
    shop = { kind: "result", name: "Quest complete", title: mission.title, evt: evt, mission: mission };
    renderShop();
  }
  function playScript(mission, phase, done) {
    var lines = (mission.cutscene_scripts && mission.cutscene_scripts[phase]) || [];
    if (!lines.length) {
      if (done) done();
      return;
    }
    if (phase === "mid") {
      var parsed = window.LegendsField.parseLine(lines[0]);
      toast(parsed.text || lines[0]);
      return;
    }
    shop = {
      kind: "cutscene",
      name: phase === "pre" ? "Before the road" : "After",
      title: mission.title,
      lines: lines,
      index: 0,
      phase: phase,
      mission: mission,
      done: done || null
    };
    renderShop();
  }
  function fieldCheck(fromEvent) {
    if (fieldBusy || !window.LegendsField || !player.heroId) return false;
    var m = currentFieldMission();
    if (!m) return false;
    var bag = ensureField();
    var rule = window.LegendsField.rule(m, bag.diff || "normal");
    var snap = fieldSnap();
    var have = window.LegendsField.have(rule, snap);
    if (have < rule.need) {
      bag.ready = 0;
      if (fromEvent && !bag.mid && rule.need > 1 && have * 2 >= rule.need) {
        bag.mid = 1;
        playScript(m, "mid");
        saveSoon();
      }
      return false;
    }
    bag.ready = 1;
    if (!fromEvent) return false;
    var bonuses = 0;
    (rule.bonus || []).forEach(function (b) {
      if (window.LegendsField.have(b, snap) >= b.need) bonuses += 1;
    });
    fieldBusy = true;
    var evt = null;
    try { evt = window.LegendsCampaign.completeFieldMission(m.id, bag.diff || "normal", bonuses, false); }
    catch (err) { evt = null; }
    fieldBusy = false;
    if (!evt) return false;
    toast(m.title + " complete. +" + (evt.tokensEarned | 0) + " tokens.");
    if (evt.heroUnlock && window.LegendsHeroes && !window.LegendsCampaignInventory) window.LegendsHeroes.unlockHero(evt.heroUnlock);
    if (window.LegendsCampaignInventory) window.LegendsCampaignInventory.applyMissionRewards(m);
    saveSoon();
    playScript(m, "post", function () { showFieldResult(evt, m); });
    return true;
  }
  function fieldIntro() {
    var m = currentFieldMission();
    if (!m) return;
    var bag = ensureField();
    if (bag.pre) return;
    bag.pre = 1;
    saveSoon();
    playScript(m, "pre");
  }
  function fieldTarget(rule) {
    var home = regionById["habitat." + player.race];
    function npc(kind) {
      var hit = null;
      if (home) (home.npcs || []).forEach(function (n) { if (n.kind === kind) hit = n; });
      return hit || home || { x: player.x, z: player.z };
    }
    if (!rule) return home || { x: player.x, z: player.z };
    if (rule.guide === "barracks") return npc("barracks");
    if (rule.guide === "medbay") return npc("medbay");
    if (rule.guide === "chest") {
      var chest = null;
      var chestD = 1e9;
      regions.forEach(function (r) {
        if (r.race !== player.race || !reachable(r)) return;
        (r.chests || []).forEach(function (c) {
          if (heroProg().chests[c.id] || chestLocked(c)) return;
          var d = Math.hypot(c.x - player.x, c.z - player.z);
          if (d < chestD) { chestD = d; chest = c; }
        });
      });
      return chest || npc("barracks");
    }
    if (rule.guide === "relic") {
      var relic = null;
      var relicD = 1e9;
      var found = heroProg().found || {};
      regions.forEach(function (r) {
        if (r.race !== player.race || !reachable(r)) return;
        (r.relics || []).forEach(function (rel) {
          if (found[rel.id]) return;
          var d = Math.hypot(rel.x - player.x, rel.z - player.z);
          if (d < relicD) { relicD = d; relic = rel; }
        });
      });
      return relic || (home || { x: player.x, z: player.z });
    }
    if (rule.guide === "camp") {
      var camp = null;
      regions.forEach(function (r) {
        if (!r.hero || r.race !== player.race || !reachable(r)) return;
        var done = heroProg().quests[r.id] && heroProg().quests[r.id].done;
        if (done) return;
        if (!camp || r.depth < camp.depth) camp = r;
      });
      return camp || (home || { x: player.x, z: player.z });
    }
    if (rule.guide === "region") {
      var place = null;
      var placeD = 1e9;
      var seen = heroProg().seen || {};
      regions.forEach(function (r) {
        if (r.race !== player.race || !reachable(r) || seen[r.id]) return;
        var d = Math.hypot(r.x - player.x, r.z - player.z);
        if (d < placeD) { placeD = d; place = r; }
      });
      return place || (home || { x: player.x, z: player.z });
    }
    var wantRoad = rule.guide === "road";
    var wantElite = rule.guide === "elite";
    var mob = null;
    var mobD = 1e9;
    regions.forEach(function (r) {
      if (!reachable(r)) return;
      (r.monsters || []).forEach(function (mon) {
        if (!mon.alive) return;
        if (wantRoad && !mon.road) return;
        if (wantElite && !(mon.elite || mon.alpha)) return;
        if (!wantRoad && !wantElite && mon.road) return;
        var d = Math.hypot(mon.x - player.x, mon.z - player.z);
        if (d < mobD) { mobD = d; mob = mon; }
      });
    });
    return mob || (home || { x: player.x, z: player.z });
  }
  function fieldLine() {
    var m = currentFieldMission();
    if (!player.heroId) return "";
    if (!m) return "All 25 quests for your people are done. The land is still yours.";
    var rule = fieldRule();
    if (!rule) return m.title;
    var have = window.LegendsField.have(rule, fieldSnap());
    if (have >= rule.need) return m.id + " ready to turn in. Open Quests.";
    return m.id + " " + rule.text + " " + Math.min(have, rule.need) + "/" + rule.need;
  }


  function link(a, b) {
    if (a.links.indexOf(b.id) < 0) a.links.push(b.id);
    if (b.links.indexOf(a.id) < 0) b.links.push(a.id);
  }
  function ringPoint(region, rnd, minR, maxR) {
    var a = rnd() * Math.PI * 2;
    var d = minR + rnd() * (maxR - minR);
    return { x: region.x + Math.cos(a) * d, z: region.z + Math.sin(a) * d };
  }
  function questFor(region) {
    if (!region.hero) return null;
    var tale = TALE[region.hero.id];
    if (!tale) {
      var n = hash(region.id) % 3;
      if (n === 0) return { type: "kills", need: 5, title: "Clear " + region.place };
      if (n === 1) return { type: "relics", need: 3, title: "Gather what " + region.place + " hid" };
      return { type: "elite", need: 1, title: "End the thing that owns " + region.place };
    }
    region.story = tale.line;
    return { type: tale.type, need: tale.need, title: tale.title };
  }
  function grandPay(region) {
    if (!region || !region.hero) return 1000;
    return 40 + region.min * 10 + (region.depth === 4 ? 180 : 0);
  }
  function monsterMax(level, elite) {
    return Math.round((16 + level * 7) * (elite ? 2.3 : 1));
  }
  function makeMonster(region, rnd, level, elite, index, pos) {
    var p = pos || ringPoint(region, rnd, 14, 28);
    var names = MON[region.race] || MON.meridian;
    var name = names[index % names.length];
    if (elite) name = "Alpha " + name;
    var max = monsterMax(level, elite);
    return {
      id: region.id + ":m" + index, regionId: region.id, name: name, level: level, elite: !!elite,
      alpha: false, road: false,
      x: p.x, z: p.z, homeX: p.x, homeZ: p.z, hp: max, maxHp: max, alive: true, cool: 0, respawn: 0, mesh: null
    };
  }
  function buildRegions() {
    var groups = grouped();
    regions = [];
    RACE_ORDER.forEach(function (race) {
      var origin = ORIGIN[race];
      var buried = race === "brugholi";
      regions.push({
        id: "habitat." + race, race: race, hero: null, habitat: true,
        name: origin.habitat, place: origin.habitat, planet: origin.planet,
        x: origin.x, z: origin.z, min: buried ? WAKE : 1, max: buried ? WAKE + 1 : 2, depth: -1, safe: 14,
        links: [], kind: 0, story: origin.story
      });
      groups[race].forEach(function (hero, i) {
        var dist = 170 + i * 105;
        var side = (i % 2 === 0 ? -1 : 1) * 20;
        var min = (buried ? WAKE : 1) + i * 2;
        regions.push({
          id: hero.id, race: race, hero: hero, name: hero.name,
          place: PLACES[race][i % PLACES[race].length],
          planet: origin.planet,
          x: origin.x + dist, z: origin.z + side,
          min: min, max: min + 2, depth: i, links: [], kind: hash(hero.id) % 5, story: hero.role
        });
      });
    });
    regionById = {};
    regions.forEach(function (r) { regionById[r.id] = r; });
    RACE_ORDER.forEach(function (race) {
      var camps = regions.filter(function (r) { return r.race === race && r.hero; });
      var home = regionById["habitat." + race];
      if (!camps.length || !home) return;
      link(home, camps[0]);
      for (var i = 0; i < camps.length - 1; i++) link(camps[i], camps[i + 1]);
    });
    if (bruKnown()) {
      loadState().known.brugholi = true;
      var pad = regionById["habitat.humans"];
      var hold = regionById["habitat.brugholi"];
      if (pad && hold) link(pad, hold);
    }
    regions.forEach(rollRegion);
    seedRoads();
    if (bruKnown()) ensureEnvoy();
  }
  function rollRegion(region) {
    region.posts = [];
    var rnd = rng(hash(region.id));
    var monsters = [];
    if (region.habitat) {
      var angs = [2.1, 2.7, 3.5, 4.3];
      for (var h = 0; h < angs.length; h++) {
        var rad = 32 + (hash(region.id + ":" + h) % 8);
        monsters.push(makeMonster(region, rnd, region.min + (h % 2), false, h, {
          x: region.x + Math.cos(angs[h]) * rad,
          z: region.z + Math.sin(angs[h]) * rad
        }));
      }
    } else {
      var count = 6 + (hash(region.id) % 3);
      for (var j = 0; j < count; j++) {
        var elite = j === 0;
        var lv = elite ? region.max + 2 : region.min + Math.floor(rnd() * (region.max - region.min + 1));
        var mon = makeMonster(region, rnd, lv, elite, j);
        if (elite) mon.alpha = true;
        monsters.push(mon);
      }
      for (var w = 0; w < 2; w++) {
        var wp = ringPoint(region, rnd, 34, 46);
        var wlv = region.min + Math.floor(rnd() * (region.max - region.min + 1));
        monsters.push(makeMonster(region, rnd, wlv, false, 20 + w, wp));
      }
    }
    var chests = [];
    if (region.habitat) {
      for (var c = 0; c < 2; c++) {
        var ang = 2.3 + c * 1.4;
        chests.push({
          id: region.id + ":c" + c,
          x: region.x + Math.cos(ang) * 38,
          z: region.z + Math.sin(ang) * 38,
          grand: false, road: false, regionId: region.id,
          tokens: 8 + region.min + c * 3
        });
      }
      chests.push({
        id: region.id + ":vault",
        x: region.x - 1.6, z: region.z + 2.4,
        grand: true, world: true, race: region.race,
        tokens: 800, regionId: region.id
      });
    } else {
      var chestN = region.hero ? 3 + (hash(region.id + "c") % 2) : 1;
      for (var c = 0; c < chestN; c++) {
        var p = ringPoint(region, rnd, 10, 26);
        chests.push({
          id: region.id + ":c" + c, x: p.x, z: p.z, grand: false, road: false,
          regionId: region.id,
          tokens: 6 + region.min + Math.floor(rnd() * 8)
        });
      }
    }
    if (region.hero) {
      for (var o = 0; o < 2; o++) {
        var op = ringPoint(region, rnd, 32, 44);
        chests.push({
          id: region.id + ":o" + o, x: op.x, z: op.z, grand: false, road: false,
          regionId: region.id,
          tokens: 5 + region.min + Math.floor(rnd() * 7)
        });
      }
      var g = ringPoint(region, rnd, 6, 12);
      chests.push({ id: region.id + ":grand", x: g.x, z: g.z, grand: true, tokens: grandPay(region), regionId: region.id });
    }
    var relics = [];
    var q = questFor(region);
    if (q && q.type === "relics") {
      for (var i = 0; i < 3; i++) {
        var rp = ringPoint(region, rnd, 8, 24);
        relics.push({ id: region.id + ":r" + i, x: rp.x, z: rp.z });
      }
    }
    var npcs;
    if (region.habitat) {
      npcs = (STATIONS[region.race] || []).map(function (s) {
        return { kind: s.kind, name: s.name, title: s.title, x: region.x + s.x, z: region.z + s.z };
      });
    } else {
      npcs = [{
        kind: "caravan",
        name: FIELD[region.race] || "Field cart",
        title: "Field trader",
        x: region.x + 5, z: region.z + 3
      }];
    }
    region.npcs = npcs;
    region.quest = q;
    region.monsters = monsters;
    region.chests = chests;
    region.relics = relics;
    region.built = false;
  }
  function roadPoint(a, b, t, side, rnd) {
    var x = a.x + (b.x - a.x) * t;
    var z = a.z + (b.z - a.z) * t;
    var dx = b.x - a.x;
    var dz = b.z - a.z;
    var len = Math.hypot(dx, dz) || 1;
    var off = (5 + rnd() * 9) * side;
    return { x: x + (-dz / len) * off, z: z + (dx / len) * off };
  }
  function seedLink(low, high, key) {
    var rnd = rng(hash("road:" + key));
    var cross = low.race !== high.race && low.race !== "meridian" && high.race !== "meridian";
    var secret = (low.race === "humans" && high.race === "brugholi") || (low.race === "brugholi" && high.race === "humans");
    var count = 3 + (hash(key) % 3);
    var names = MON[high.race] || MON.meridian;
    for (var i = 0; i < count; i++) {
      var t = 0.24 + ((i + 0.4) / count) * 0.52;
      var side = i % 2 === 0 ? 1 : -1;
      var p = roadPoint(low, high, t, side, rnd);
      var lv = secret ? Math.round((WAKE - 2) + t * 6) : Math.round(low.min + (high.max - low.min) * t);
      lv = clamp(lv, 1, 36);
      var elite = i === 1 && (secret || high.min >= low.min + 4);
      var m = makeMonster(high, rnd, lv, elite, 100 + i, p);
      m.road = true;
      m.alpha = false;
      m.id = "road:" + key + ":" + i;
      m.name = (elite ? "Waykeeper " : "Road ") + names[i % names.length];
      high.monsters.push(m);
    }
    var mid = roadPoint(low, high, 0.5, 0, rnd);
    high.posts.push({ x: mid.x, z: mid.z, arch: cross });
    var chests = 1 + (hash(key + "c") % 2);
    for (var c = 0; c < chests; c++) {
      var cp = roadPoint(low, high, 0.33 + c * 0.28, c === 0 ? -1 : 1, rnd);
      high.chests.push({
        id: "road:" + key + ":c" + c,
        x: cp.x, z: cp.z, grand: false, road: true, regionId: high.id,
        tokens: 4 + high.min + Math.floor(rnd() * 6)
      });
    }
  }
  function seedRoads() {
    var seen = {};
    regions.forEach(function (region) {
      region.links.forEach(function (id) {
        var other = regionById[id];
        if (!other) return;
        var key = region.id < other.id ? region.id + "|" + other.id : other.id + "|" + region.id;
        if (seen[key]) return;
        seen[key] = 1;
        var low = region.min < other.min ? region : region.min > other.min ? other : (region.id < other.id ? region : other);
        var high = low === region ? other : region;
        seedLink(low, high, key);
      });
    });
  }
  function humanWoke() {
    var st = loadState();
    var woke = false;
    roster().forEach(function (h) {
      if (h.race !== "humans") return;
      var row = st.byHero[h.id];
      if (row && (row.level || 1) >= WAKE) woke = true;
    });
    return woke;
  }
  function bruKnown() {
    var st = loadState();
    return !!((st.known && st.known.brugholi) || humanWoke());
  }
  function onLandfall(x, z) {
    return x > -900 && x < 1100 && z > -200 && z < 1100;
  }
  function holdLinked() {
    var home = regionById["habitat.humans"];
    var hold = regionById["habitat.brugholi"];
    return !!(home && hold && home.links.indexOf(hold.id) >= 0);
  }
  function layHalfRoad(region, other) {
    var b = biome(region);
    var mx = (region.x + other.x) / 2;
    var mz = (region.z + other.z) / 2;
    var dx = mx - region.x;
    var dz = mz - region.z;
    var len = Math.hypot(dx, dz);
    var road = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, Math.max(0.5, len)), lambert(b.road));
    road.position.set(region.x + dx / 2, 0.05, region.z + dz / 2);
    road.rotation.y = Math.atan2(dx, dz);
    addMesh(region, road);
  }
  function ensureEnvoy() {
    if (!bruKnown()) return;
    var home = regionById["habitat.humans"];
    if (!home || !home.npcs) return;
    var envoy = null;
    for (var i = 0; i < home.npcs.length; i++) if (home.npcs[i].kind === "envoy") envoy = home.npcs[i];
    if (!envoy) {
      envoy = { kind: "envoy", name: "Brakk", title: "From under Landfall", x: home.x, z: home.z + 8 };
      home.npcs.push(envoy);
    }
    if (home.built && home.group && !envoy.mesh) {
      var g = person("brugholi", 0.95, BIOME.brugholi.accent);
      g.position.set(envoy.x, 0, envoy.z);
      addMesh(home, g);
      envoy.mesh = g;
    }
  }
  function openWarren(announce) {
    var st = loadState();
    st.known = st.known || {};
    var first = !st.known.brugholi;
    st.known.brugholi = true;
    if (!holdLinked()) {
      var home = regionById["habitat.humans"];
      var hold = regionById["habitat.brugholi"];
      if (home && hold) {
        link(home, hold);
        var low = home.min <= hold.min ? home : hold;
        var high = low === home ? hold : home;
        seedLink(low, high, home.id + "|" + hold.id);
        if (home.built) layHalfRoad(home, hold);
        if (hold.built) layHalfRoad(hold, home);
      }
    }
    ensureEnvoy();
    if (first && announce) {
      if (player.heroId) heroProg().seen._warrenTold = 1;
      toast("Level " + WAKE + ". The ground south of Habitat One opens. The Brugholi were under Landfall. Ten thousand sleepers did not know.");
    }
    saveSoon();
  }

  function lambert(color, emissive) {
    return new THREE.MeshLambertMaterial({ color: color, emissive: emissive || 0x000000 });
  }
  function reachable(r) {
    if (!r || r.race !== "brugholi") return true;
    if (bruKnown()) return true;
    if (player.race === "brugholi") return true;
    return false;
  }
  function nearestRegion(x, z) {
    var best = null;
    var bestD = Infinity;
    for (var i = 0; i < regions.length; i++) {
      var r = regions[i];
      if (!reachable(r)) continue;
      var d = (r.x - x) * (r.x - x) + (r.z - z) * (r.z - z);
      if (d < bestD) { bestD = d; best = r; }
    }
    return best || regions[0];
  }
  function activeSet() {
    var here = nearestRegion(player.x, player.z);
    var ids = {};
    ids[here.id] = true;
    here.links.forEach(function (id) { ids[id] = true; });
    return { here: here, ids: ids };
  }
  function campsQuiet(race) {
    var n = 0;
    var p = heroProg();
    regions.forEach(function (r) {
      if (!r.hero || r.race !== race) return;
      var q = p.quests[r.id];
      if (q && q.done) n += 1;
    });
    return n;
  }
  function questState(region) {
    if (!region || !region.quest) return null;
    var p = heroProg();
    if (!p.quests[region.id]) p.quests[region.id] = { kills: 0, relics: 0, elite: 0, done: false, chest: false };
    return p.quests[region.id];
  }
  function checkQuest(region) {
    var q = region.quest;
    var s = questState(region);
    if (!q || !s || s.done) return;
    var have = q.type === "kills" ? s.kills : q.type === "relics" ? s.relics : s.elite;
    if (have >= q.need) {
      s.done = true;
      toast("Quest complete. The grand chest is awake.");
      refreshChests(region);
      var home = regionById["habitat." + region.race];
      if (home && home.built) refreshChests(home);
      saveSoon();
    }
  }
  function chestLocked(chest) {
    if (!chest.grand) return false;
    if (chest.world) return campsQuiet(chest.race || (nearestRegion(chest.x, chest.z).race)) < 5;
    var region = nearestRegion(chest.x, chest.z);
    var s = questState(region);
    return !s || !s.done;
  }
  function questLine(region) {
    if (!region) return "";
      if (region.habitat) {
      var n = campsQuiet(region.race);
      var vault = n >= 5 ? "Vault open · 800" : ("Vault " + n + "/5 · 800");
      var line = vault + ". Armor, weapons, barracks, storage, med bay.";
      if (region.race === "humans" && !bruKnown()) line += " South ground shut.";
      else if (region.race === "humans") line += " The Hold is south.";
      return line;
    }
    var s = questState(region);
    var q = region.quest;
    var have = q.type === "kills" ? s.kills : q.type === "relics" ? s.relics : s.elite;
    if (s.chest) return q.title + " — chest emptied.";
    if (s.done) return q.title + " — grand chest pays " + grandPay(region) + " tokens.";
    return q.title + "  " + have + "/" + q.need + "  ·  levels " + region.min + "–" + region.max;
  }

  function addMesh(region, mesh) { region.group.add(mesh); }
  function propMesh(region, i) {
    var race = region.race;
    var color = biome(region).accent;
    if (race === "humans") return new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8 + (i % 3) * 0.35, 0.9), lambert(0x6d5844));
    if (race === "creators") return new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 1.4, 6), lambert(color));
    if (race === "kami") return new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 5), lambert(color));
    if (race === "brugholi") return new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), lambert(0x6a3030));
    return new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.6, 0.8), lambert(0x555566));
  }
  function addLandmark(region) {
    var b = biome(region);
    var x = region.x;
    var z = region.z - 8;
    var kind = region.kind % 5;
    if (kind === 0) {
      var ob = new THREE.Mesh(new THREE.BoxGeometry(1.3, 7, 1.3), lambert(b.accent));
      ob.position.set(x, 3.5, z);
      addMesh(region, ob);
    } else if (kind === 1) {
      [-2.2, 2.2].forEach(function (dx) {
        var pil = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.2, 0.8), lambert(b.accent));
        pil.position.set(x + dx, 2.1, z);
        addMesh(region, pil);
      });
      var lintel = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.6, 0.8), lambert(b.accent));
      lintel.position.set(x, 4.3, z);
      addMesh(region, lintel);
    } else if (kind === 2) {
      for (var i = 0; i < 5; i++) {
        var rib = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.6, 0.35), lambert(0xd7c4a8));
        var a = i / 5 * Math.PI;
        rib.position.set(x + Math.cos(a) * 2.2, 1.3, z + Math.sin(a) * 1.2);
        rib.rotation.z = (i - 2) * 0.25;
        addMesh(region, rib);
      }
    } else if (kind === 3) {
      var spire = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 1.1, 6, 6), lambert(b.accent));
      spire.position.set(x, 3, z);
      addMesh(region, spire);
    } else {
      var well = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.8, 10), lambert(0x666677));
      well.position.set(x, 0.4, z);
      addMesh(region, well);
    }
  }
  function person(race, scale, accent) {
    var g = new THREE.Group();
    var bodyColor = (BIOME[race] || BIOME.meridian).body;
    var cloth = accent || bodyColor;
    var parts = {};
    function pivot(name, x, y, z) {
      var p = new THREE.Group();
      p.position.set(x * scale, y * scale, z * scale);
      g.add(p);
      parts[name] = p;
      return p;
    }
    function box(parent, w, h, d, color, x, y, z) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w * scale, h * scale, d * scale), lambert(color));
      m.position.set(x * scale, y * scale, z * scale);
      parent.add(m);
      return m;
    }
    pivot("hips", 0, 0.92, 0);
    box(parts.hips, 0.36, 0.22, 0.22, cloth, 0, 0, 0);
    pivot("torso", 0, 1.05, 0);
    box(parts.torso, 0.42, 0.48, 0.24, bodyColor, 0, 0.22, 0);
    pivot("head", 0, 1.52, 0);
    box(parts.head, 0.28, 0.28, 0.26, bodyColor, 0, 0.16, 0);
    if (race === "brugholi") box(parts.head, 0.08, 0.22, 0.08, 0xddc8a0, 0.08, 0.36, 0);
    else if (race === "creators") box(parts.head, 0.06, 0.2, 0.06, cloth, 0, 0.38, 0);
    else if (race === "kami") box(parts.head, 0.08, 0.08, 0.06, 0x40e0ff, 0.06, 0.18, 0.1);
    else box(parts.head, 0.3, 0.08, 0.3, cloth, 0, 0.28, 0);
    function arm(name, side) {
      var a = pivot(name, side * 0.28, 1.42, 0);
      box(a, 0.12, 0.42, 0.12, bodyColor, 0, -0.22, 0);
    }
    function leg(name, side) {
      var a = pivot(name, side * 0.12, 0.9, 0);
      box(a, 0.14, 0.46, 0.14, cloth, 0, -0.24, 0);
    }
    arm("armL", -1);
    arm("armR", 1);
    leg("legL", -1);
    leg("legR", 1);
    g.userData.parts = parts;
    g.userData.phase = (hash(race + scale) % 628) / 100;
    return g;
  }
  function faceToward(mesh, dx, dz, dt) {
    if (!mesh || (!dx && !dz)) return;
    var want = Math.atan2(dx, dz);
    var cur = mesh.rotation.y;
    var diff = Math.atan2(Math.sin(want - cur), Math.cos(want - cur));
    mesh.rotation.y = cur + diff * Math.min(1, (dt || 0.016) * 10);
  }
  function poseFigure(mesh, moving, dt) {
    if (!mesh || !mesh.userData.parts) return;
    var p = mesh.userData.parts;
    mesh.userData.phase = (mesh.userData.phase || 0) + (moving ? 10 : 2.2) * (dt || 0.016);
    var swing = moving ? Math.sin(mesh.userData.phase) * 0.75 : Math.sin(mesh.userData.phase) * 0.05;
    if (p.legL) p.legL.rotation.x = swing;
    if (p.legR) p.legR.rotation.x = -swing;
    if (p.armL) p.armL.rotation.x = -swing * 0.85;
    if (p.armR) p.armR.rotation.x = swing * 0.85;
    if (p.torso) p.torso.rotation.x = moving ? 0.1 : 0;
    if (p.head) p.head.rotation.x = moving ? -0.06 : Math.sin(mesh.userData.phase) * 0.04;
  }
  function addHabitat(region) {
    var x = region.x;
    var z = region.z;
    var b = biome(region);
    var pad = new THREE.Mesh(new THREE.BoxGeometry(26, 0.18, 22), lambert(0x3c3832));
    pad.position.set(x, 0.08, z);
    addMesh(region, pad);
    function wall(wx, wz, ww, wd) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(ww, 2.5, wd), lambert(0x6e675c));
      m.position.set(x + wx, 1.25, z + wz);
      addMesh(region, m);
    }
    wall(0, -11, 26, 0.55);
    wall(0, 11, 26, 0.55);
    wall(-13, 0, 0.55, 22);
    wall(13, -7.2, 0.55, 7.2);
    wall(13, 7.2, 0.55, 7.2);
    function bld(bx, bz, w, h, d, color) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lambert(color));
      m.position.set(x + bx, h / 2, z + bz);
      addMesh(region, m);
    }
    bld(-7, -5, 4.4, 2.3, 3.2, 0x5c5348);
    bld(6, -5, 4.4, 2.5, 3.2, 0x2e2c2a);
    bld(-7, 5, 5.6, 2.1, 3.4, 0x6a5534);
    bld(6, 5, 3.8, 2.3, 3.2, 0x4a4036);
    bld(0, -8, 3.6, 2.2, 2.6, 0x23423c);
    var crossV = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.15, 0.08), lambert(0xe8f5e9, 0x43a047));
    crossV.position.set(x, 2.5, z - 6.6);
    addMesh(region, crossV);
    var crossH = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.2, 0.08), lambert(0xe8f5e9, 0x43a047));
    crossH.position.set(x, 2.55, z - 6.6);
    addMesh(region, crossH);
    for (var i = 0; i < 3; i++) {
      var crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.55), lambert(0x8d6e43));
      crate.position.set(x + 8.4, 0.28, z + 4.2 + i * 0.7);
      addMesh(region, crate);
    }
    if (region.race === "humans") {
      var hull = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.05, 6.2), lambert(0x8d8880));
      hull.position.set(x - 1.2, 0.7, z + 1.2);
      hull.rotation.y = 0.35;
      hull.rotation.z = 0.18;
      addMesh(region, hull);
      var fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.5, 1.1), lambert(b.accent));
      fin.position.set(x - 1.5, 1.7, z + 3.6);
      addMesh(region, fin);
      var shut = new THREE.Mesh(new THREE.SphereGeometry(1.35, 8, 6), lambert(0x3a2420));
      shut.position.set(x, 0.5, z + 16);
      addMesh(region, shut);
      var slab = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.15, 0.7), lambert(b.accent));
      slab.position.set(x + 1.7, 0.6, z + 15.4);
      addMesh(region, slab);
    } else if (region.race === "creators") {
      var spine = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.7, 6, 6), lambert(b.accent));
      spine.position.set(x, 3, z + 1);
      addMesh(region, spine);
    } else if (region.race === "kami") {
      var cut = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.5, 5), lambert(b.accent));
      cut.position.set(x, 2.3, z + 1);
      addMesh(region, cut);
    } else {
      var mound = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), lambert(0x5a2824));
      mound.position.set(x, 0.7, z + 1);
      addMesh(region, mound);
    }
  }
  function buildRegion(region) {
    if (region.built) return;
    region.built = true;
    region.group = new THREE.Group();
    scene.add(region.group);
    var b = biome(region);
    var ground = new THREE.Mesh(new THREE.CircleGeometry(50, 28), lambert(tweak(b.ground, region)));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(region.x, 0, region.z);
    addMesh(region, ground);
    if (region.habitat) {
      addHabitat(region);
    } else {
      var rim = new THREE.Mesh(new THREE.RingGeometry(16.5, 17.1, 36), lambert(b.accent));
      rim.rotation.x = -Math.PI / 2;
      rim.position.set(region.x, 0.04, region.z);
      addMesh(region, rim);
      addLandmark(region);
      if (region.hero) {
        var stone = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.7, 0.22), lambert(b.accent));
        stone.position.set(region.x + 2.4, 0.85, region.z + 1.2);
        addMesh(region, stone);
      }
      var rnd = rng(hash(region.id + "prop"));
      for (var i = 0; i < 10; i++) {
        var p = ringPoint(region, rnd, 9, 30);
        var rock = propMesh(region, i);
        rock.position.set(p.x, 0.5, p.z);
        rock.rotation.y = rnd() * 6;
        addMesh(region, rock);
      }
    }
    var fire = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), lambert(0xffab40, 0xff6d00));
    fire.position.set(region.x, 0.55, region.z);
    addMesh(region, fire);
    var glow = new THREE.PointLight(b.accent, 0.9, 22);
    glow.position.set(region.x, 2.4, region.z);
    addMesh(region, glow);
    region.links.forEach(function (id) {
      var other = regionById[id];
      if (!other) return;
      layHalfRoad(region, other);
    });
    (region.posts || []).forEach(function (post) {
      if (post.arch) {
        [-1.4, 1.4].forEach(function (dx) {
          var pil = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.6, 0.35), lambert(b.accent));
          pil.position.set(post.x + dx, 1.3, post.z);
          addMesh(region, pil);
        });
        var bar = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.28, 0.35), lambert(b.accent));
        bar.position.set(post.x, 2.6, post.z);
        addMesh(region, bar);
      } else {
        var mile = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.6, 5), lambert(b.accent));
        mile.position.set(post.x, 0.8, post.z);
        addMesh(region, mile);
      }
    });
    region.npcs.forEach(function (npc) {
      var npcRace = npc.kind === "envoy" ? "brugholi" : (region.race === "meridian" ? "humans" : region.race);
      var g = person(npcRace, 0.95, npc.kind === "envoy" ? BIOME.brugholi.accent : b.accent);
      if (npc.kind === "smith" || npc.kind === "armory" || npc.kind === "weapons") {
        var anvil = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.45), lambert(0x222228));
        anvil.position.set(0.8, 0.4, 0.2);
        g.add(anvil);
      } else if (npc.kind === "caravan") {
        var wagon = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 0.8), lambert(0x5a4030));
        wagon.position.set(0.2, 0.7, 0.6);
        g.add(wagon);
      } else if (npc.kind === "weaver" || npc.kind === "barracks") {
        var rack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.3, 0.12), lambert(b.accent));
        rack.position.set(0.55, 0.8, 0.1);
        g.add(rack);
      } else if (npc.kind === "storage") {
        var box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.4, 0.45), lambert(0x8d6e43));
        box.position.set(0.7, 0.3, 0.2);
        g.add(box);
      } else if (npc.kind === "potions" || npc.kind === "medbay") {
        var pot = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), lambert(0x2e7d32, 0x1b5e20));
        pot.position.set(-0.5, 0.4, 0.3);
        g.add(pot);
      }
      g.position.set(npc.x, 0, npc.z);
      addMesh(region, g);
      npc.mesh = g;
    });
    region.monsters.forEach(function (m) {
      var g = person(region.race === "meridian" ? "humans" : region.race, m.elite ? 1.25 : 0.78, 0xef5350);
      g.position.set(m.x, 0, m.z);
      g.visible = m.alive;
      addMesh(region, g);
      m.mesh = g;
    });
    region.chests.forEach(function (c) {
      var big = c.grand && (c.world || region.depth === 4);
      var mesh = new THREE.Mesh(
        new THREE.BoxGeometry(big ? 1.55 : c.grand ? 1.3 : 0.8, big ? 1.05 : c.grand ? 0.9 : 0.55, big ? 1.05 : c.grand ? 0.9 : 0.55),
        lambert(c.grand ? 0xffd54f : 0x8d6e43, c.grand ? 0xffab00 : 0x000000)
      );
      mesh.position.set(c.x, c.grand ? 0.55 : 0.35, c.z);
      addMesh(region, mesh);
      c.mesh = mesh;
    });
    region.relics.forEach(function (rel) {
      var mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.28), lambert(b.accent, b.accent));
      mesh.position.set(rel.x, 0.8, rel.z);
      addMesh(region, mesh);
      rel.mesh = mesh;
    });
    refreshChests(region);
    hideFound(region);
  }
  function tweak(hex, region) {
    var n = (hash(region.id) % 24) - 12;
    var r = clamp(((hex >> 16) & 255) + n, 0, 255);
    var g = clamp(((hex >> 8) & 255) + n, 0, 255);
    var b = clamp((hex & 255) + (n >> 1), 0, 255);
    return (r << 16) | (g << 8) | b;
  }
  function refreshChests(region) {
    if (!region.chests || !player.heroId) return;
    var opened = heroProg().chests;
    region.chests.forEach(function (c) {
      if (!c.mesh) return;
      var gone = !!opened[c.id];
      var locked = c.grand && chestLocked(c) && !gone;
      c.mesh.position.y = gone ? 0.12 : (c.grand ? 0.55 : 0.35);
      c.mesh.rotation.z = gone ? 0.4 : 0;
      if (c.mesh.material && c.mesh.material.emissive) {
        c.mesh.material.emissive.setHex(gone ? 0x000000 : locked ? 0x3a2a10 : (c.grand ? 0xffab00 : 0x000000));
      }
    });
  }
  function hideFound(region) {
    if (!player.heroId) return;
    var found = heroProg().found;
    (region.relics || []).forEach(function (rel) {
      if (found[rel.id] && rel.mesh) rel.mesh.visible = false;
    });
  }

  function makePlayerMesh() {
    if (player.mesh) scene.remove(player.mesh);
    player.mesh = person(player.race, 1.05, biome({ race: player.race }).accent);
    scene.add(player.mesh);
    player.mesh.position.set(player.x, 0, player.z);
  }
  function onEnter(region) {
    currentRegion = region;
    var b = biome(region);
    scene.fog.color.setHex(b.fog);
    scene.fog.near = 22;
    scene.fog.far = 130;
    scene.background.setHex(b.sky);
    if (player.heroId) {
      var seen = heroProg().seen;
      if (!seen[region.id]) {
        seen[region.id] = 1;
        var lv = heroProg().level;
        var warn = "";
        if (region.min > lv + 2) warn = " This ground is above you.";
        else if (lv > region.max + 4) warn = " This ground is far beneath you. It will not pay.";
        var extra = "";
        if (region.id === "habitat.humans" && bruKnown() && !seen._warrenTold) {
          seen._warrenTold = 1;
          extra = " The ground south is open. The Brugholi were under Landfall.";
        }
        toast(region.place + ". " + (region.hero ? "Levels " + region.min + "–" + region.max + ". " : "") + region.story + warn + extra);
        saveSoon();
        fieldCheck(true);
      } else if (region.id === "habitat.humans" && bruKnown() && !seen._warrenTold) {
        seen._warrenTold = 1;
        toast("The ground south is open. The Brugholi were under Landfall. The sleepers did not know.");
        saveSoon();
      }
    }
  }

  function hurtPlayer(m) {
    if (player.hurt > 0 || player.hp <= 0) return;
    player.hurt = 0.4;
    var gap = m.level - heroProg().level;
    var dmg = 3 + m.level;
    if (gap > 2) dmg *= 1.45;
    if (gap < -4) dmg *= 0.55;
    dmg = Math.max(1, Math.round(dmg));
    if (player.signThorns && clock < (player.signThornsUntil || 0)) {
      dmg = Math.max(1, Math.round(dmg * (player.signTaken || 0.7)));
      if (m && m.alive) {
        m.hp -= Math.max(1, Math.round(dmg * 0.5));
        if (m.hp <= 0) killMonster(m);
      }
    }
    player.hp -= dmg;
    floatAt(player.x, player.z, "-" + dmg, "#ff8a80");
    if (player.hp <= 0) die();
  }
  function hitMonster(m) {
    var level = heroProg().level;
    var gap = level - m.level;
    var dmg = 6 + level * 2 + power().atk * 0.5 + heroBias().atk;
    if (player.signAtk && clock < (player.signAtkUntil || 0)) dmg *= player.signAtk;
    if (player.signNext) { dmg *= player.signNext; player.signNext = 0; }
    if (gap < -2) {
      dmg *= 0.7;
      var seen = heroProg().seen;
      if (!seen._high) {
        seen._high = 1;
        toast("That one is above your level. Red names hit harder, and you hit softer.");
      }
    }
    if (gap > 4) dmg *= 1.35;
    dmg = Math.max(1, Math.round(dmg));
    m.hp -= dmg;
    floatAt(m.x, m.z, String(dmg), "#ffe082");
    if (m.hp <= 0) killMonster(m);
  }
  function killMonster(m) {
    if (!m.alive) return;
    m.alive = false;
    m.respawn = 22;
    if (m.mesh) m.mesh.visible = false;
    var level = heroProg().level;
    var over = level > m.level + 4;
    grantXp(over ? 2 : 6 + m.level * 2);
    var coins = over ? 0 : 1 + Math.floor(m.level / 3) + (m.elite ? 4 : 0);
    if (coins) addTokens(coins);
    var region = regionById[m.regionId];
    var s = questState(region);
    if (region && region.quest && s && !s.done) {
      if (region.quest.type === "kills") s.kills += 1;
      if (region.quest.type === "elite" && m.alpha) s.elite = 1;
      checkQuest(region);
    }
    if (player.chase === m) player.chase = null;
    if (m.road) bumpSide("road", 1);
    bumpField("kills");
    if (m.elite || m.alpha) bumpField("elites");
    if (m.road) bumpField("road");
    fieldCheck(true);
    saveSoon();
  }
  function revive(m) {
    m.alive = true;
    m.hp = m.maxHp;
    m.x = m.homeX;
    m.z = m.homeZ;
    if (m.mesh) {
      m.mesh.visible = true;
      m.mesh.position.set(m.x, 0, m.z);
    }
  }
  function die() {
    toast("You fall. The last fire pulls you back.");
    player.hp = maxHp();
    player.x = player.restX;
    player.z = player.restZ;
    player.tx = player.x;
    player.tz = player.z;
    player.chase = null;
    player.pending = null;
    if (player.mesh) player.mesh.position.set(player.x, 0, player.z);
  }
  function restAt(region) {
    player.hp = maxHp();
    player.restX = region.x;
    player.restZ = region.z;
    toast("Rested at " + region.place + ". The fire remembers you.");
    save();
  }
  function openChest(chest) {
    var opened = heroProg().chests;
    if (opened[chest.id]) { toast("Already empty."); return; }
    if (chestLocked(chest)) {
      toast(chest.world ? ("The habitat vault wants all five camps quiet. " + campsQuiet(chest.race) + "/5.") : "The lock is waiting on the quest.");
      return;
    }
    opened[chest.id] = 1;
    var owner = regionById[chest.regionId] || nearestRegion(chest.x, chest.z);
    if (chest.grand && owner && owner.quest) {
      var s = questState(owner);
      if (s) s.chest = true;
    }
    addTokens(chest.tokens);
    toast("+" + chest.tokens + " tokens");
    if (owner) refreshChests(owner);
    bumpField("chests");
    fieldCheck(true);
    save();
    paintHud();
  }
  function takeRelic(region, rel) {
    var found = heroProg().found;
    if (found[rel.id]) return;
    found[rel.id] = 1;
    rel.taken = true;
    if (rel.mesh) rel.mesh.visible = false;
    var s = questState(region);
    if (s && region.quest && region.quest.type === "relics" && !s.done) {
      s.relics += 1;
      toast("Relic " + s.relics + "/" + region.quest.need);
      checkQuest(region);
    }
    bumpField("relics");
    fieldCheck(true);
    saveSoon();
  }

  function gearList() {
    var data = window.LEGENDS_CAMPAIGN_DATA || {};
    return (data.equipment || []).filter(function (g) { return g.race === player.race; });
  }
  function carrying(id) {
    var p = heroProg();
    return [kit().equipment, p.bagGear || [], p.storage || []].some(function (arr) {
      return arr.some(function (e) { return e && e.id === id; });
    });
  }
  function placeEarned(itemId) {
    var EQ = window.LegendsEquipment;
    var item = EQ && EQ.get(itemId);
    if (!item || !player.heroId || item.race !== player.race) return;
    if (carrying(itemId)) return;
    var p = heroProg();
    p.bagGear = p.bagGear || [];
    if (p.bagGear.length >= 12) {
      toast(item.name + " is yours. The bag is full, so the armory is holding it.");
      return;
    }
    p.bagGear.push({ id: item.id, name: item.name, rarity: item.rarity, set: item.set });
    saveSoon();
    toast(item.name + " is in the bag.");
  }
  function syncWornLoadout() {
    var INV = window.LegendsCampaignInventory;
    var EQ = window.LegendsEquipment;
    if (!INV || !EQ || !player.heroId) return;
    EQ.SLOTS.forEach(function (slot) { INV.unequipItem(player.heroId, slot); });
    kit().equipment.forEach(function (it) {
      if (INV.isEquipmentOwned(it.id)) INV.equipItem(player.heroId, it.id);
    });
  }
  function applyWornFromLoadout(heroId) {
    var INV = window.LegendsCampaignInventory;
    var EQ = window.LegendsEquipment;
    if (!INV || !EQ) return;
    var load = INV.getHeroLoadout(heroId);
    var ids = [];
    EQ.SLOTS.forEach(function (slot) { if (load[slot]) ids.push(load[slot].id); });
    if (!ids.length) return;
    var p = heroProg();
    var worn = kit().equipment;
    while (worn.length && p.bagGear.length < 12) p.bagGear.push(worn.pop());
    ids.forEach(function (id) {
      var got = takeItem(id);
      if (!got) {
        var item = EQ.get(id);
        if (!item) return;
        got = { id: item.id, name: item.name, rarity: item.rarity, set: item.set };
      }
      var slot = EQ.slotOfName(got.name);
      if (slot) {
        for (var i = worn.length - 1; i >= 0; i--) {
          if (EQ.slotOfName(worn[i].name) === slot && p.bagGear.length < 12) p.bagGear.push(worn.splice(i, 1)[0]);
        }
      }
      if (worn.length >= 6) return;
      if (!worn.some(function (e) { return e.id === got.id; })) worn.push(got);
    });
    syncBuild();
  }
  function setLine() {
    var sets = {};
    kit().equipment.forEach(function (it) {
      var s = it.set || String(it.name).split(" ")[0];
      sets[s] = (sets[s] || 0) + 1;
    });
    var bits = Object.keys(sets).map(function (k) { return k + " " + sets[k] + "/5"; });
    return bits.join(" · ") || "No set pieces yet. Two of a name, then four.";
  }
  function buyGear(g) {
    var INV = window.LegendsCampaignInventory;
    if (INV && !INV.isEquipmentOwned(g.id)) {
      toast(g.name + " is still on the road. Clear " + g.earnedAt + ".");
      return;
    }
    if (carrying(g.id)) { toast("Already with you."); return; }
    placeEarned(g.id);
    renderShop();
  }
  function sellGear(index) {
    var k = kit();
    var it = k.equipment[index];
    if (!it) return;
    var INV = window.LegendsCampaignInventory;
    if (INV && INV.isEquipmentOwned(it.id)) {
      if (heroProg().bagGear.length >= 12) { toast("Bag is full."); return; }
      k.equipment.splice(index, 1);
      heroProg().bagGear.push(it);
      syncBuild();
      toast(it.name + " stays yours. It is in the bag.");
      renderShop();
      return;
    }
    var refund = Math.floor((PRICE[it.rarity] || 20) * 0.45);
    k.equipment.splice(index, 1);
    addTokens(refund);
    syncBuild();
    toast("Sold for " + refund);
    renderShop();
  }
  function findNode(id) {
    var tree = (window.LegendsCampaign.hero.trees || {})[player.race] || {};
    var node = null;
    ["might", "guard", "command"].forEach(function (br) {
      (tree[br] || []).forEach(function (n) { if (n.id === id) node = n; });
    });
    if (!node && window.LegendsCampaign.hero.classNodes) {
      window.LegendsCampaign.hero.classNodes(player.race).forEach(function (n) { if (n.id === id) node = n; });
    }
    return node;
  }
  function branchOf(node) {
    if (!node) return [];
    if (node.classId && window.LegendsCampaign.hero.classNodes) {
      return window.LegendsCampaign.hero.classNodes(player.race).filter(function (n) { return n.classId === node.classId; });
    }
    var tree = (window.LegendsCampaign.hero.trees || {})[player.race] || {};
    var found = [];
    ["might", "guard", "command"].forEach(function (br) {
      var arr = tree[br] || [];
      arr.forEach(function (n) { if (n.id === node.id) found = arr; });
    });
    return found;
  }
  function nodeOpen(node) {
    var branch = branchOf(node);
    var idx = -1;
    for (var i = 0; i < branch.length; i++) if (branch[i].id === node.id) idx = i;
    if (idx <= 0) return true;
    return (kit().skills[branch[idx - 1].id] | 0) >= 1;
  }
  function spendStat(key) {
    var p = heroProg();
    if ((p.statPoints | 0) < 1) { toast("No stat points. Level up."); return; }
    if ((p.stats[key] | 0) >= 40) { toast("That stat is full."); return; }
    p.statPoints -= 1;
    p.stats[key] = (p.stats[key] | 0) + 1;
    player.hp = Math.min(maxHp(), player.hp + (key === "might" ? 0 : 6));
    syncBuild();
    toast(key.charAt(0).toUpperCase() + key.slice(1) + " " + p.stats[key]);
    bumpField("points");
    if (!fieldCheck(true)) { renderShop(); paintHud(); }
  }
  function setClass(id) {
    var specs = (window.LegendsCampaign.hero.classes || {})[player.race] || [];
    var spec = null;
    specs.forEach(function (c) { if (c.id === id) spec = c; });
    if (!spec) return;
    var p = heroProg();
    if (p.classId === id) return;
    var refund = 0;
    if (window.LegendsCampaign.hero.classNodes) {
      window.LegendsCampaign.hero.classNodes(player.race).forEach(function (n) {
        if (p.skills[n.id]) {
          refund += p.skills[n.id] | 0;
          delete p.skills[n.id];
        }
      });
    }
    p.skillPoints = (p.skillPoints | 0) + refund;
    p.classId = id;
    syncBuild();
    toast(spec.name + (refund ? " · " + refund + " skill returned" : ""));
    if (!fieldCheck(true)) { renderShop(); paintHud(); }
  }
  function respec() {
    if (!spend(15)) { toast("Need 15 tokens to refund the build."); return; }
    var p = heroProg();
    var st = (p.stats.might | 0) + (p.stats.guard | 0) + (p.stats.focus | 0);
    var sk = 0;
    Object.keys(p.skills).forEach(function (id) { sk += p.skills[id] | 0; delete p.skills[id]; });
    p.stats.might = 0;
    p.stats.guard = 0;
    p.stats.focus = 0;
    p.statPoints = (p.statPoints | 0) + st;
    p.skillPoints = (p.skillPoints | 0) + sk;
    p.classId = "";
    syncBuild();
    toast("Build refunded.");
    renderShop();
    paintHud();
  }
  function copyItem(it) {
    return { id: it.id, name: it.name, rarity: it.rarity, set: it.set || String(it.name || "").split(" ")[0] };
  }
  function saveSetup(name) {
    var p = heroProg();
    if (name !== "field" && name !== "siege") return;
    p.loadouts[name] = kit().equipment.map(copyItem);
    saveSoon();
    toast(name === "field" ? "Field setup saved." : "Siege setup saved.");
    renderShop();
  }
  function takeItem(id) {
    var p = heroProg();
    var pools = [kit().equipment, p.bagGear, p.storage];
    for (var i = 0; i < pools.length; i++) {
      var arr = pools[i];
      for (var j = 0; j < arr.length; j++) {
        if (arr[j] && arr[j].id === id) return arr.splice(j, 1)[0];
      }
    }
    return null;
  }
  function wearSetup(name) {
    var p = heroProg();
    var want = (p.loadouts && p.loadouts[name]) || [];
    if (!want.length) { toast("That setup is empty. Wear gear, then save it."); return; }
    var worn = kit().equipment;
    if (p.bagGear.length + worn.length > 12) { toast("Bag can't hold what you're wearing."); return; }
    while (worn.length) p.bagGear.push(worn.pop());
    var missing = [];
    want.forEach(function (it) {
      if (worn.length >= 6) { missing.push(it.name); return; }
      var got = takeItem(it.id);
      if (!got) missing.push(it.name);
      else worn.push(copyItem(got));
    });
    syncBuild();
    checkPairSide();
    toast(missing.length ? ("Wearing what you have. Missing " + missing[0] + ".") : (name === "field" ? "Field setup on." : "Siege setup on."));
    renderShop();
  }
  function moveWornToBag(index) {
    var worn = kit().equipment;
    var it = worn[index];
    if (!it) return;
    var p = heroProg();
    if (p.bagGear.length >= 12) { toast("Bag is full."); return; }
    worn.splice(index, 1);
    p.bagGear.push(it);
    syncBuild();
    renderShop();
  }
  function moveBagToWorn(index) {
    var p = heroProg();
    var it = p.bagGear[index];
    if (!it) return;
    var worn = kit().equipment;
    var EQ = window.LegendsEquipment;
    var slot = EQ && EQ.slotOfName(it.name);
    if (slot) {
      var clashAt = -1;
      for (var s = 0; s < worn.length; s++) if (EQ.slotOfName(worn[s].name) === slot) clashAt = s;
      if (clashAt >= 0 && p.bagGear.length >= 12) { toast("Bag is full."); return; }
      if (clashAt >= 0) p.bagGear.push(worn.splice(clashAt, 1)[0]);
    }
    if (worn.length >= 6) { toast("Six pieces is the limit."); return; }
    if (worn.some(function (e) { return e.id === it.id; })) { toast("Already wearing that."); return; }
    p.bagGear.splice(index, 1);
    worn.push(it);
    syncBuild();
    checkPairSide();
    renderShop();
  }
  function buySkill(node) {
    var rank = kit().skills[node.id] | 0;
    if (rank >= 3) return;
    if (node.classId && heroProg().classId !== node.classId) { toast("Pick that class first."); return; }
    if (!nodeOpen(node)) { toast("The step before this one is still shut."); return; }
    var p = heroProg();
    if ((p.skillPoints | 0) < 1) { toast("No skill points. Level up."); return; }
    p.skillPoints -= 1;
    kit().skills[node.id] = rank + 1;
    syncBuild();
    toast(node.name + " " + (rank + 1));
    bumpField("points");
    if (!fieldCheck(true)) { renderShop(); paintHud(); }
  }
  function buyLevel() {
    var lv = heroProg().level;
    if (lv >= 30) { toast("The weaver has nothing higher."); return; }
    var cost = 20 * lv;
    if (!spend(cost)) { toast("Need " + cost + " tokens."); return; }
    heroProg().level = lv + 1;
    player.hp = maxHp();
    awardLevels(1);
    syncBuild();
    if (player.race === "humans" && heroProg().level >= WAKE && !(loadState().known && loadState().known.brugholi)) openWarren(true);
    else toast("Level " + heroProg().level + ". +1 stat, +1 skill.");
    if (!fieldCheck(true)) renderShop();
  }
  function buyTonic(item) {
    var sips = kit().sips;
    if (sips.atk + item.atk > 24 || sips.hp + item.hp > 80) { toast("That blood is already loud."); return; }
    if (!spend(item.cost)) { toast("Need " + item.cost + " tokens."); return; }
    sips.atk += item.atk;
    sips.hp += item.hp;
    player.hp = Math.min(maxHp(), player.hp + item.hp);
    syncBuild();
    toast(item.name);
    renderShop();
  }
  function buyBandage() {
    var bag = heroProg().bag;
    if ((bag.bandage | 0) >= 5) { toast("Pockets are full."); return; }
    if (!spend(10)) { toast("Need 10 tokens."); return; }
    bag.bandage = (bag.bandage | 0) + 1;
    saveSoon();
    toast("Field bandage");
    if (!fieldCheck(true)) { renderShop(); paintHud(); }
  }
  function useBandage() {
    var bag = heroProg().bag;
    if (!(bag.bandage | 0)) { toast("No bandages."); return; }
    bag.bandage -= 1;
    player.hp = Math.min(maxHp(), player.hp + Math.round(maxHp() * 0.35));
    toast("Bandage");
    saveSoon();
    paintHud();
  }
  function isWeapon(item) { return /Edge/.test(item.name || ""); }
  function depositGear(index) {
    var worn = kit().equipment;
    var it = worn[index];
    if (!it) return;
    var locker = heroProg().storage;
    if (locker.length >= 24) { toast("Storage is full."); return; }
    worn.splice(index, 1);
    locker.push(it);
    syncBuild();
    toast("Stored " + it.name);
    renderShop();
  }
  function withdrawGear(index) {
    var locker = heroProg().storage;
    var it = locker[index];
    if (!it) return;
    var worn = kit().equipment;
    var EQ = window.LegendsEquipment;
    var slot = EQ && EQ.slotOfName(it.name);
    locker.splice(index, 1);
    if (slot) {
      for (var s = worn.length - 1; s >= 0; s--) {
        if (EQ.slotOfName(worn[s].name) === slot) locker.push(worn.splice(s, 1)[0]);
      }
    }
    if (worn.length >= 6) {
      locker.push(it);
      toast("Six pieces is the limit.");
      renderShop();
      return;
    }
    worn.push(it);
    syncBuild();
    toast(it.name);
    renderShop();
  }
  function buyTreatment() {
    if (player.hp >= maxHp() - 0.5) { toast("You're already on your feet."); return; }
    if (!spend(8)) { toast("Need 8 tokens."); return; }
    player.hp = maxHp();
    toast("The med bay put you back together.");
    saveSoon();
    renderShop();
    paintHud();
  }

  function skillRow(node) {
    var rank = kit().skills[node.id] | 0;
    var open = nodeOpen(node);
    var cost = rank >= 3 ? "max" : open ? "1 skill point" : "shut";
    return "<button type='button' data-skill='" + esc(node.id) + "'>" + esc(node.name) + " · " + rank + "/3 · " + cost + "</button>";
  }
  function ensureSide() {
    var p = heroProg();
    if (p.side && p.side.title) return p.side;
    var n = hash(player.heroId || "side") % 3;
    if (n === 0) p.side = { id: "bandage", title: "Carry a field bandage", need: 1, have: 0, done: false };
    else if (n === 1) p.side = { id: "road", title: "Quiet three things on the road", need: 3, have: 0, done: false };
    else p.side = { id: "pair", title: "Wear two pieces of one set", need: 2, have: 0, done: false };
    return p.side;
  }
  function finishSide() {
    var s = heroProg().side;
    if (!s || s.done) return;
    s.done = true;
    s.have = s.need;
    addTokens(20);
    toast("Side quest done. +20 tokens.");
    saveSoon();
  }
  function bumpSide(id, n) {
    var s = ensureSide();
    if (!s || s.done || s.id !== id) return;
    s.have = Math.min(s.need, (s.have | 0) + (n || 1));
    if (s.have >= s.need) finishSide();
  }
  function checkPairSide() {
    var s = ensureSide();
    if (!s || s.done || s.id !== "pair") return;
    var sets = {};
    var best = 0;
    kit().equipment.forEach(function (it) {
      var name = it.set || "";
      sets[name] = (sets[name] || 0) + 1;
      if (sets[name] > best) best = sets[name];
    });
    s.have = Math.min(s.need, best);
    if (best >= 2) finishSide();
  }
  function aimQuest(region, q) {
    var p = heroProg();
    if (q.type === "relics") {
      var relic = null;
      var relicD = 1e9;
      (region.relics || []).forEach(function (r) {
        if (p.found[r.id]) return;
        var d = Math.hypot(r.x - player.x, r.z - player.z);
        if (d < relicD) { relicD = d; relic = r; }
      });
      if (relic) return relic;
    }
    var best = null;
    var bestD = 1e9;
    (region.monsters || []).forEach(function (m) {
      if (!m.alive) return;
      if (q.type === "elite" && !m.alpha) return;
      var d = Math.hypot(m.x - player.x, m.z - player.z);
      if (d < bestD) { bestD = d; best = m; }
    });
    return best || region;
  }
  function questFraction(s, q) {
    var have = q.type === "kills" ? s.kills : q.type === "relics" ? s.relics : s.elite;
    return have + "/" + q.need;
  }
  function guideNow() {
    var p = heroProg();
    var steps = [];
    var side = ensureSide();
    if (side && !side.done && side.id === "bandage" && (p.bag.bandage | 0) >= 1) finishSide();
    if (side && !side.done && side.id === "pair") checkPairSide();
    side = p.side;
    var mission = currentFieldMission();
    var frule = fieldRule();
    if (mission && frule) {
      var have = window.LegendsField.have(frule, fieldSnap());
      var ready = have >= frule.need;
      var spot = ready ? (regionById["habitat." + player.race] || { x: player.x, z: player.z }) : fieldTarget(frule);
      var title = ready ? ("Turn in " + mission.title) : (frule.text + " " + Math.min(have, frule.need) + "/" + frule.need);
      if (side && !side.done) steps.push("Side: " + side.title + " " + (side.have | 0) + "/" + side.need);
      steps.unshift(mission.id + " · " + mission.title);
      return { text: title, x: spot.x, z: spot.z, steps: steps, ready: ready };
    }
    var home = regionById["habitat." + player.race];
    var barracks = null;
    if (home) (home.npcs || []).forEach(function (n) { if (n.kind === "barracks") barracks = n; });
    var bx = barracks ? barracks.x : (home ? home.x : player.x);
    var bz = barracks ? barracks.z : (home ? home.z : player.z);
    if (side && !side.done) steps.push("Side: " + side.title + " " + (side.have | 0) + "/" + side.need);
    steps.push("Side jobs sit under the campaign quest.");
    if (!p.classId) steps.push("Choose a class at the barracks.");
    else if ((p.statPoints | 0) > 0 || (p.skillPoints | 0) > 0) steps.push("Unspent. Stat " + (p.statPoints | 0) + ", skill " + (p.skillPoints | 0) + ".");
    var region = currentRegion && currentRegion.quest ? currentRegion : null;
    if (region) {
      var qs = questState(region);
      var q = region.quest;
      if (qs && !qs.done) {
        var spot = aimQuest(region, q);
        var title = q.title + " " + questFraction(qs, q);
        steps.unshift(title);
        return { text: title, x: spot.x, z: spot.z, steps: steps };
      }
      if (qs && qs.done && !qs.chest) {
        var chest = null;
        (region.chests || []).forEach(function (c) { if (c.grand && !c.world) chest = c; });
        steps.unshift("The grand chest is awake.");
        return { text: "Open the grand chest.", x: chest ? chest.x : region.x, z: chest ? chest.z : region.z, steps: steps };
      }
    }
    if (!p.classId) return { text: "Choose a class at the barracks.", x: bx, z: bz, steps: steps };
    var next = null;
    regions.forEach(function (r) {
      if (!r.hero || r.race !== player.race || !reachable(r)) return;
      var done = p.quests[r.id] && p.quests[r.id].done;
      if (done) return;
      if (!next || r.depth < next.depth) next = r;
    });
    if (next) {
      if (player.race === "humans" && !bruKnown()) steps.push("South ground stays shut until level 8.");
      steps.unshift(next.place + (next.quest ? ". " + next.quest.title : ""));
      return { text: "Next: " + next.place, x: next.x, z: next.z, steps: steps };
    }
    if (home) {
      var vault = null;
      (home.chests || []).forEach(function (c) { if (c.world) vault = c; });
      if (vault && !p.chests[vault.id] && campsQuiet(player.race) >= 5) {
        return { text: "Habitat vault is open.", x: vault.x, z: vault.z, steps: ["All five camps are quiet."] };
      }
    }
    if (player.race === "humans" && bruKnown() && !(p.seen && p.seen["habitat.brugholi"])) {
      var hold = regionById["habitat.brugholi"];
      if (hold) return { text: "South. The Hold is under Landfall.", x: hold.x, z: hold.z, steps: ["The brood was here before the ship."] };
    }
    var idle = side && !side.done ? ("Side: " + side.title) : "The yard is quiet. Rest, or take Battle.";
    return { text: idle, x: bx, z: bz, steps: steps };
  }
  function paintGuide() {
    var g = guideNow();
    player._guide = g;
    var text = document.getElementById("guideText");
    if (text) text.textContent = g.text;
    var needle = document.getElementById("needle");
    if (!needle || g.x == null) return;
    var dx = g.x - player.x;
    var dz = g.z - player.z;
    var fwdX = -Math.sin(cameraYaw);
    var fwdZ = -Math.cos(cameraYaw);
    var rightX = Math.cos(cameraYaw);
    var rightZ = -Math.sin(cameraYaw);
    var fx = dx * fwdX + dz * fwdZ;
    var rx = dx * rightX + dz * rightZ;
    var ang = Math.atan2(rx, fx) * 180 / Math.PI;
    needle.style.transform = "rotate(" + ang + "deg)";
  }

  function renderShop() {
    var el = document.getElementById("sheet");
    if (!shop) { el.hidden = true; return; }
    el.hidden = false;
    var tokens = meta().tokens | 0;
    var html = "<div class='rowbtns'><button type='button' id='sheetClose'>Close</button></div>";
    html += "<h3>" + esc(shop.name) + "</h3>";
    var storySheet = shop.kind === "cutscene" || shop.kind === "result" || shop.kind === "codex" || shop.kind === "missions" || shop.kind === "mission";
    if (!storySheet) {
      var pow = power();
      html += "<p>" + esc(shop.title) + " · ◈ " + tokens + " · camp +" + Math.round(pow.atk) + " atk / +" + Math.round(pow.hp) + " hp. This hero leads their race in Dominion.</p>";
      html += "<p>" + esc(setLine()) + "</p>";
    } else {
      html += "<p>" + esc(shop.title) + " · ◈ " + tokens + "</p>";
    }
    if (shop.kind === "smith" || shop.kind === "caravan" || shop.kind === "armory" || shop.kind === "weapons") {
      var selling = gearList().filter(function (g) {
        if (shop.kind === "armory") return !isWeapon(g);
        if (shop.kind === "weapons") return isWeapon(g);
        return true;
      });
      if (shop.kind === "smith") html += "<p>The smith hands over pieces the road already paid you. Clear the quest, then take it. Token upgrades in Dominion are a different rack.</p>";
      if (shop.kind === "armory") html += "<p>Plates, bands, and the pieces that are not a blade. Earned pieces can be stowed. They are not sold.</p>";
      if (shop.kind === "weapons") html += "<p>Edges only, and only the ones you have earned.</p>";
      if (shop.kind === "caravan") html += "<p>A cart outside the walls. Story pieces stay yours. Anything else, it buys under half.</p>";
      kit().equipment.forEach(function (it, i) {
        if (shop.kind === "armory" && isWeapon(it)) return;
        if (shop.kind === "weapons" && !isWeapon(it)) return;
        if (shop.kind === "smith") return;
        var refund = Math.floor((PRICE[it.rarity] || 20) * 0.45);
        html += "<button type='button' data-sell='" + i + "'>Sell " + esc(it.name) + " · +" + refund + "</button>";
      });
      selling.forEach(function (g) {
        var owned = window.LegendsCampaignInventory && window.LegendsCampaignInventory.isEquipmentOwned(g.id);
        if (!owned) {
          html += "<button type='button' data-locked-gear='" + esc(g.id) + "'>" + esc(g.name) + " · Clear " + esc(g.earnedAt) + "</button>";
          return;
        }
        if (carrying(g.id)) {
          html += "<p>" + esc(g.name) + " · with you · " + esc(g.slotRarity) + "</p>";
          return;
        }
        html += "<button type='button' data-gear='" + esc(g.id) + "'>Take " + esc(g.name) + " · " + esc(g.slotRarity) + "</button>";
      });
    } else if (shop.kind === "weaver" || shop.kind === "barracks") {
      var p = heroProg();
      var lv = p.level;
      if (player.race === "humans") html += "<p>Sergeant Dunn drills the ones who woke. Earth is gone. The other sleepers of the ten thousand stay in the hull.</p>";
      html += "<p>Stat points " + (p.statPoints | 0) + " · skill points " + (p.skillPoints | 0) + ". A class opens its own tree. The step above a skill must be learned before the next.</p>";
      html += "<button type='button' data-stat='might'>Might " + (p.stats.might | 0) + " · +2 attack</button>";
      html += "<button type='button' data-stat='guard'>Guard " + (p.stats.guard | 0) + " · +8 health</button>";
      html += "<button type='button' data-stat='focus'>Focus " + (p.stats.focus | 0) + " · +1 attack +4 health</button>";
      var specs = (window.LegendsCampaign.hero.classes || {})[player.race] || [];
      specs.forEach(function (cls) {
        var on = p.classId === cls.id ? " · chosen" : "";
        html += "<button type='button' data-class='" + esc(cls.id) + "'>" + esc(cls.name) + on + " · " + esc(cls.line) + "</button>";
      });
      html += "<button type='button' id='buyLevel'>Raise level to " + (lv + 1) + " · " + (20 * lv) + " tokens · +1 stat +1 skill</button>";
      html += "<button type='button' id='respec'>Refund the build · 15 tokens</button>";
      var tree = window.LegendsCampaign.hero.trees[player.race] || {};
      ["might", "guard", "command"].forEach(function (br) {
        (tree[br] || []).forEach(function (node) {
          html += skillRow(node);
        });
      });
      if (p.classId && window.LegendsCampaign.hero.classNodes) {
        window.LegendsCampaign.hero.classNodes(player.race).forEach(function (node) {
          if (node.classId === p.classId) html += skillRow(node);
        });
      }
    } else if (shop.kind === "potions" || shop.kind === "medbay") {
      if (player.race === "humans") html += "<p>Med bay of the origin ship. Earth was destroyed, so ten thousand humans slept aboard. Bandages, tonics, and a treatment are for the ones who woke. The rest are still in the hull.</p>";
      else html += "<p>Med bay. Tonics stay in the blood and ride into Dominion. Bandages are for the road. A treatment stands you up.</p>";
      html += "<button type='button' id='buyTreat'>Treatment · full health · 8 tokens</button>";
      TONIC.forEach(function (item) {
        html += "<button type='button' data-tonic='" + item.id + "'>" + esc(item.name) + " · +" + item.atk + " atk +" + item.hp + " hp · " + item.cost + "</button>";
      });
      html += "<button type='button' id='buyBand'>Field bandage · 10 tokens · carrying " + (heroProg().bag.bandage | 0) + "/5</button>";
    } else if (shop.kind === "storage") {
      html += "<p>Lockers. Worn fights with you. The bag travels. The locker stays in the habitat. Six worn, twelve in the bag, twenty-four stored.</p>";
      kit().equipment.forEach(function (it, i) {
        html += "<button type='button' data-store='" + i + "'>Store " + esc(it.name) + " · " + esc(it.rarity || "") + "</button>";
      });
      heroProg().bagGear.forEach(function (it, i) {
        html += "<button type='button' data-bag-store='" + i + "'>Store from bag · " + esc(it.name) + "</button>";
      });
      heroProg().storage.forEach(function (it, i) {
        html += "<button type='button' data-take='" + i + "'>Take " + esc(it.name) + " · " + esc(it.rarity || "") + "</button>";
      });
      if (!kit().equipment.length && !heroProg().storage.length && !heroProg().bagGear.length) html += "<p>Nothing in the lockers yet. The armory and the weaponsmith are across the yard.</p>";
    } else if (shop.kind === "pack") {
      var pp = heroProg();
      html += "<p>Worn " + kit().equipment.length + "/6 · bag " + pp.bagGear.length + "/12. Save a setup, then wear it later.</p>";
      html += "<div class='rowbtns'><button type='button' data-setup-save='field'>Save field</button><button type='button' data-setup-wear='field'>Wear field</button></div>";
      html += "<div class='rowbtns'><button type='button' data-setup-save='siege'>Save siege</button><button type='button' data-setup-wear='siege'>Wear siege</button></div>";
      html += "<p>Wearing</p>";
      if (!kit().equipment.length) html += "<p>Nothing worn.</p>";
      kit().equipment.forEach(function (it, i) {
        html += "<button type='button' data-to-bag='" + i + "'>Bag " + esc(it.name) + " · " + esc(it.rarity || "") + "</button>";
      });
      html += "<p>Bag</p>";
      if (!pp.bagGear.length) html += "<p>Bag is empty.</p>";
      pp.bagGear.forEach(function (it, i) {
        html += "<button type='button' data-from-bag='" + i + "'>Wear " + esc(it.name) + " · " + esc(it.rarity || "") + "</button>";
      });
    } else if (shop.kind === "guide") {
      var gnow = guideNow();
      html += "<p>" + esc(gnow.text) + "</p>";
      (gnow.steps || []).forEach(function (s) { html += "<p>" + esc(s) + "</p>"; });
      if (gnow.ready) html += "<button type='button' id='turnIn'>Turn the quest in</button>";
      html += "<button type='button' id='guideWalk'>Walk there</button>";
    } else if (shop.kind === "missions") {
      html += missionSheet();
    } else if (shop.kind === "mission") {
      html += missionDetail();
    } else if (shop.kind === "codex") {
      html += codexSheet();
    } else if (shop.kind === "cutscene") {
      html += cutsceneSheet();
    } else if (shop.kind === "result") {
      html += resultSheet();
    } else if (shop.kind === "envoy") {
      html += "<p>Brakk came up when the ground opened. The brood was under Landfall before the origin ship landed. Ten thousand humans slept through that landing and never knew. The Hold is south. Its camps start at level " + WAKE + ".</p>";
    } else if (shop.kind === "chronicle") {
      var roadRace = player.race;
      var home = regionById["habitat." + roadRace];
      html += "<p>" + esc(roadText(roadRace)) + "</p>";
      if (home) html += "<p><b>" + esc(home.place) + "</b> on " + esc(home.planet) + "<br>" + esc(home.story) + "</p>";
      var mine = regions.filter(function (r) { return r.hero && r.race === roadRace && reachable(r); });
      mine.sort(function (a, b) { return a.depth - b.depth; });
      var seen = heroProg().seen;
      mine.forEach(function (r) {
        var s = heroProg().quests[r.id];
        var mark = s && s.chest ? "chest taken" : s && s.done ? "chest awake · " + grandPay(r) : seen[r.id] ? "seen" : "outside, not walked";
        var line = seen[r.id] ? r.story : "Further from the habitat.";
        html += "<p><b>" + esc(r.place) + "</b> · levels " + r.min + "–" + r.max + " · " + esc(mark) + "<br>" + esc(line) + "</p>";
      });
      if (roadRace === "humans") {
        html += "<p>" + (bruKnown()
          ? "Creators and Kami are other skies. The Brugholi are south, under this same planet. "
          : "Creators and Kami are other skies. The ground south of Habitat One has no name yet. ")
          + "Vault: " + campsQuiet(roadRace) + "/5 camps, 800 tokens, once.</p>";
      } else if (roadRace === "brugholi") {
        html += "<p>This hold is under Landfall, the planet the origin ship landed on. The ten thousand sleepers did not know. Creators and Kami are other skies. Vault: " + campsQuiet(roadRace) + "/5 camps, 800 tokens, once.</p>";
      } else {
        html += "<p>This world only. The other peoples are in other skies. Vault: " + campsQuiet(roadRace) + "/5 camps, 800 tokens, once.</p>";
      }
    }
    el.innerHTML = html;
    document.getElementById("sheetClose").onclick = function () { shop = null; el.hidden = true; };
    el.querySelectorAll("[data-gear]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-gear");
        var g = gearList().filter(function (item) { return item.id === id; })[0];
        if (g) buyGear(g);
      };
    });
    el.querySelectorAll("[data-locked-gear]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-locked-gear");
        var g = gearList().filter(function (item) { return item.id === id; })[0];
        if (g) toast(g.name + " is still on the road. Clear " + g.earnedAt + ".");
      };
    });
    el.querySelectorAll("[data-sell]").forEach(function (btn) {
      btn.onclick = function () { sellGear(btn.getAttribute("data-sell") | 0); };
    });
    el.querySelectorAll("[data-skill]").forEach(function (btn) {
      btn.onclick = function () {
        var node = findNode(btn.getAttribute("data-skill"));
        if (node) buySkill(node);
      };
    });
    el.querySelectorAll("[data-stat]").forEach(function (btn) {
      btn.onclick = function () { spendStat(btn.getAttribute("data-stat")); };
    });
    el.querySelectorAll("[data-class]").forEach(function (btn) {
      btn.onclick = function () { setClass(btn.getAttribute("data-class")); };
    });
    var respecBtn = document.getElementById("respec");
    if (respecBtn) respecBtn.onclick = respec;
    el.querySelectorAll("[data-setup-save]").forEach(function (btn) {
      btn.onclick = function () { saveSetup(btn.getAttribute("data-setup-save")); };
    });
    el.querySelectorAll("[data-setup-wear]").forEach(function (btn) {
      btn.onclick = function () { wearSetup(btn.getAttribute("data-setup-wear")); };
    });
    el.querySelectorAll("[data-to-bag]").forEach(function (btn) {
      btn.onclick = function () { moveWornToBag(btn.getAttribute("data-to-bag") | 0); };
    });
    el.querySelectorAll("[data-from-bag]").forEach(function (btn) {
      btn.onclick = function () { moveBagToWorn(btn.getAttribute("data-from-bag") | 0); };
    });
    el.querySelectorAll("[data-bag-store]").forEach(function (btn) {
      btn.onclick = function () {
        var i = btn.getAttribute("data-bag-store") | 0;
        var p = heroProg();
        var it = p.bagGear[i];
        if (!it) return;
        if (p.storage.length >= 24) { toast("Storage is full."); return; }
        p.bagGear.splice(i, 1);
        p.storage.push(it);
        saveSoon();
        renderShop();
      };
    });
    var walk = document.getElementById("guideWalk");
    if (walk) walk.onclick = function () {
      var g = player._guide || guideNow();
      if (g && g.x != null) {
        player.chase = null;
        player.pending = null;
        player.tx = g.x;
        player.tz = g.z;
      }
      shop = null;
      el.hidden = true;
    };
    var lvlBtn = document.getElementById("buyLevel");
    if (lvlBtn) lvlBtn.onclick = buyLevel;
    el.querySelectorAll("[data-tonic]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-tonic");
        var item = TONIC.filter(function (t) { return t.id === id; })[0];
        if (item) buyTonic(item);
      };
    });
    var band = document.getElementById("buyBand");
    if (band) band.onclick = buyBandage;
    var treat = document.getElementById("buyTreat");
    if (treat) treat.onclick = buyTreatment;
    el.querySelectorAll("[data-store]").forEach(function (btn) {
      btn.onclick = function () { depositGear(btn.getAttribute("data-store") | 0); };
    });
    el.querySelectorAll("[data-take]").forEach(function (btn) {
      btn.onclick = function () { withdrawGear(btn.getAttribute("data-take") | 0); };
    });
    bindFieldSheet(el);
  }
  function interact(hit) {
    if (!hit) return;
    if (hit.kind === "fire") restAt(hit.region);
    else if (hit.kind === "chest") openChest(hit.chest);
    else if (hit.kind === "npc") {
      shop = hit.npc;
      var stole = false;
      if (hit.npc.kind === "barracks" || hit.npc.kind === "weaver") {
        bumpField("talk", "barracks");
        stole = fieldCheck(true);
      } else if (hit.npc.kind === "medbay" || hit.npc.kind === "potions") {
        bumpField("talk", "medbay");
        stole = fieldCheck(true);
      }
      if (!stole) renderShop();
    } else if (hit.kind === "monster") player.chase = hit.monster;
  }

  function collect(ids) {
    var out = [];
    regions.forEach(function (r) {
      if (!ids[r.id] || !r.built) return;
      out.push({ kind: "fire", x: r.x, z: r.z, region: r, name: "Camp fire" });
      r.npcs.forEach(function (n) { out.push({ kind: "npc", x: n.x, z: n.z, npc: n, region: r, name: n.name }); });
      r.chests.forEach(function (c) { out.push({ kind: "chest", x: c.x, z: c.z, chest: c, region: r, name: c.grand ? "Grand chest" : "Chest" }); });
      r.monsters.forEach(function (m) {
        if (m.alive) out.push({ kind: "monster", x: m.x, z: m.z, monster: m, region: r, name: "Lv " + m.level + " " + m.name });
      });
    });
    return out;
  }
  function pick(clientX, clientY) {
    var rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    var hit = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(groundPlane, hit)) return null;
    var active = activeSet();
    var best = null;
    var bestD = 2.5;
    collect(active.ids).forEach(function (e) {
      var reach = e.kind === "monster" ? 2.6 : 1.9;
      var d = Math.hypot(e.x - hit.x, e.z - hit.z);
      if (d < reach && d < bestD) { best = e; bestD = d; }
    });
    if (best) return best;
    return { kind: "ground", x: hit.x, z: hit.z };
  }
  function onTap(clientX, clientY) {
    var hit = pick(clientX, clientY);
    if (!hit) return;
    if (hit.kind === "ground") {
      player.chase = null;
      player.pending = null;
      player.tx = hit.x;
      player.tz = hit.z;
      return;
    }
    player.pending = hit;
    player.chase = hit.kind === "monster" ? hit.monster : null;
    player.tx = hit.x;
    player.tz = hit.z;
  }

  function tickRegion(region, dt) {
    region.monsters.forEach(function (m) {
      if (!m.alive) {
        m.respawn -= dt;
        if (m.respawn <= 0) revive(m);
        return;
      }
      m.cool -= dt;
      if (m.halt > 0) m.halt -= dt;
      if (m.slow > 0) m.slow -= dt;
      if (m.fear > 0) m.fear -= dt;
      var dx = player.x - m.x;
      var dz = player.z - m.z;
      var d = Math.hypot(dx, dz) || 0.0001;
      var home = Math.hypot(m.x - m.homeX, m.z - m.homeZ);
      var aggro = m.elite ? 12 : 8;
      var pace = (m.elite ? 3.6 : 3.1) * (m.slow > 0 ? 0.7 : 1);
      var playerInside = region.habitat && Math.hypot(player.x - region.x, player.z - region.z) < (region.safe || 14);
      if (m.halt > 0) {
        /* stopped */
      } else if (m.fear > 0) {
        m.x -= dx / d * 4 * dt;
        m.z -= dz / d * 4 * dt;
      } else if (!playerInside && d < aggro && home < 22) {
        if (d > 1.55) {
          m.x += dx / d * pace * dt;
          m.z += dz / d * pace * dt;
        } else if (m.cool <= 0) {
          m.cool = 1.15;
          hurtPlayer(m);
        }
      } else if (home > 0.5) {
        var hx = m.homeX - m.x;
        var hz = m.homeZ - m.z;
        var hd = Math.hypot(hx, hz) || 1;
        m.x += hx / hd * 2.5 * dt;
        m.z += hz / hd * 2.5 * dt;
      }
      if (region.habitat) {
        var ox = m.x - region.x;
        var oz = m.z - region.z;
        var od = Math.hypot(ox, oz) || 1;
        var wall = (region.safe || 14) + 0.8;
        if (od < wall) {
          m.x = region.x + ox / od * wall;
          m.z = region.z + oz / od * wall;
        }
      }
      if (m.mesh) {
        var moved = Math.hypot(m.x - (m._px == null ? m.x : m._px), m.z - (m._pz == null ? m.z : m._pz)) > 0.004;
        m.mesh.position.set(m.x, 0, m.z);
        faceToward(m.mesh, player.x - m.x, player.z - m.z, dt);
        poseFigure(m.mesh, moved, dt);
        m._px = m.x;
        m._pz = m.z;
      }
    });
    (region.npcs || []).forEach(function (n) { if (n.mesh) poseFigure(n.mesh, false, dt); });
    (region.relics || []).forEach(function (rel) {
      if (rel.mesh) rel.mesh.rotation.y += dt;
      if (heroProg().found[rel.id]) return;
      if (Math.hypot(rel.x - player.x, rel.z - player.z) < 1.6) takeRelic(region, rel);
    });
    if (player.chase && player.chase.alive && region.id === player.chase.regionId) {
      var cd = Math.hypot(player.chase.x - player.x, player.chase.z - player.z);
      if (cd < 2.15) {
        player.cool -= dt;
        if (player.cool <= 0) {
          player.cool = 0.62;
          hitMonster(player.chase);
        }
      }
    }
  }
  function movePlayer(dt) {
    var mx = 0;
    var mz = 0;
    if (keys.w || keys.arrowup) mz -= 1;
    if (keys.s || keys.arrowdown) mz += 1;
    if (keys.a || keys.arrowleft) mx -= 1;
    if (keys.d || keys.arrowright) mx += 1;
    if (mx || mz) {
      var len = Math.hypot(mx, mz) || 1;
      player.chase = null;
      player.pending = null;
      player.tx = player.x + mx / len * 3;
      player.tz = player.z + mz / len * 3;
    }
    if (player.chase && player.chase.alive) {
      player.tx = player.chase.x;
      player.tz = player.chase.z;
    }
    var dx = player.tx - player.x;
    var dz = player.tz - player.z;
    var dist = Math.hypot(dx, dz);
    var moving = dist > 0.18;
    if (moving) {
      var step = Math.min(dist, 11 * dt * heroBias().speed * (player.signHaste && clock < (player.signHasteUntil || 0) ? 1.35 : 1));
      player.x += dx / dist * step;
      player.z += dz / dist * step;
    }
    if (player.mesh) {
      player.mesh.position.set(player.x, 0, player.z);
      if (moving) faceToward(player.mesh, dx, dz, dt);
      poseFigure(player.mesh, moving, dt);
    }
    if (player.race === "humans" && !bruKnown() && onLandfall(player.x, player.z) && player.z > SEAL_Z) {
      player.z = SEAL_Z;
      if (player.tz > SEAL_Z) player.tz = SEAL_Z;
      player.chase = null;
      if (player.mesh) player.mesh.position.z = player.z;
      var seenSeal = heroProg().seen;
      if (!seenSeal._seal) {
        seenSeal._seal = 1;
        toast("The ground is shut. Earth is gone. Ten thousand slept on the origin ship, and none of them have a name for what is under Landfall.");
        saveSoon();
      }
    }
    if (player.pending && player.pending.kind !== "monster") {
      var pd = Math.hypot(player.pending.x - player.x, player.pending.z - player.z);
      if (pd < 2.35) {
        var pending = player.pending;
        player.pending = null;
        player.tx = player.x;
        player.tz = player.z;
        interact(pending);
      }
    }
  }
  function updateCamera() {
    var portrait = window.innerHeight > window.innerWidth * 1.05;
    var dist = portrait ? 15 : 14;
    var height = portrait ? 12 : 11;
    var tx = player.x + Math.sin(cameraYaw) * dist;
    var tz = player.z + Math.cos(cameraYaw) * dist;
    camera.position.x += (tx - camera.position.x) * 0.14;
    camera.position.z += (tz - camera.position.z) * 0.14;
    camera.position.y += (height - camera.position.y) * 0.14;
    camera.lookAt(player.x, 1.2, player.z);
  }
  function project(x, y, z) {
    var v = new THREE.Vector3(x, y, z);
    v.project(camera);
    if (v.z > 1) return null;
    var rect = renderer.domElement.getBoundingClientRect();
    return { x: (v.x * 0.5 + 0.5) * rect.width, y: (-v.y * 0.5 + 0.5) * rect.height };
  }
  function tag(id, x, y, z, text, color) {
    var el = tagPool[id];
    if (!el) {
      el = document.createElement("div");
      el.className = "tag";
      document.getElementById("tags").appendChild(el);
      tagPool[id] = el;
    }
    el._on = 1;
    var s = project(x, y, z);
    if (!s) { el.style.display = "none"; return; }
    el.style.display = "block";
    el.style.left = s.x + "px";
    el.style.top = s.y + "px";
    el.style.color = color || "#fff";
    el.textContent = text;
  }
  function tickTags(active) {
    Object.keys(tagPool).forEach(function (k) { tagPool[k]._on = 0; });
    var level = player.heroId ? heroProg().level : 1;
    regions.forEach(function (r) {
      if (!active.ids[r.id] || !r.built) return;
      r.npcs.forEach(function (n) {
        if (Math.hypot(n.x - player.x, n.z - player.z) < 18) tag("n" + r.id + n.kind, n.x, 2.3, n.z, n.name, "#ffe082");
      });
      r.monsters.forEach(function (m) {
        if (!m.alive) return;
        if (Math.hypot(m.x - player.x, m.z - player.z) > 22 && player.chase !== m) return;
        var color = "#fff";
        if (m.level > level + 2) color = "#ff8a80";
        else if (level > m.level + 4) color = "#9e9e9e";
        tag("m" + m.id, m.x, m.elite ? 2.6 : 2.1, m.z, "Lv " + m.level + " " + m.name, color);
      });
      r.chests.forEach(function (c) {
        if (!c.grand) return;
        if (Math.hypot(c.x - player.x, c.z - player.z) < 26) {
          var label = "Grand chest";
          if (heroProg().chests[c.id]) label = "Empty grand";
          else if (chestLocked(c)) label = c.world ? ("Sealed vault · " + campsQuiet(c.race) + "/5") : "Sealed grand";
          else label = "Grand · " + c.tokens;
          tag("c" + c.id, c.x, 1.6, c.z, label, "#ffd54f");
        }
      });
    });
    Object.keys(tagPool).forEach(function (k) {
      if (!tagPool[k]._on) tagPool[k].style.display = "none";
    });
  }
  function floatAt(x, z, text, color) {
    var el = document.createElement("div");
    el.className = "floater";
    el.style.color = color;
    el.textContent = text;
    document.getElementById("tags").appendChild(el);
    floats.push({ el: el, x: x, y: 2, z: z, life: 0.85 });
  }
  function tickFloats(dt) {
    for (var i = floats.length - 1; i >= 0; i--) {
      var f = floats[i];
      f.life -= dt;
      f.y += dt * 0.9;
      if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; }
      var s = project(f.x, f.y, f.z);
      if (!s) { f.el.style.display = "none"; continue; }
      f.el.style.display = "block";
      f.el.style.left = s.x + "px";
      f.el.style.top = s.y + "px";
    }
  }
  function drawMini() {
    var canvas = document.getElementById("mini");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(0, 0, w, h);
    var span = 980;
    function sx(x) { return w / 2 + (x - player.x) / span * w; }
    function sz(z) { return h / 2 + (z - player.z) / span * h; }
    ctx.strokeStyle = "rgba(255,213,79,0.35)";
    ctx.lineWidth = 2;
    regions.forEach(function (r) {
      if (!reachable(r)) return;
      r.links.forEach(function (id) {
        if (id < r.id) return;
        var o = regionById[id];
        if (!o || !reachable(o)) return;
        ctx.beginPath();
        ctx.moveTo(sx(r.x), sz(r.z));
        ctx.lineTo(sx(o.x), sz(o.z));
        ctx.stroke();
      });
    });
    regions.forEach(function (r) {
      if (!reachable(r)) return;
      ctx.fillStyle = currentRegion && r.id === currentRegion.id ? "#ffd54f" : "#9aa0b0";
      ctx.beginPath();
      ctx.arc(sx(r.x), sz(r.z), r.habitat ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#fff";
    ctx.fillRect(w / 2 - 3, h / 2 - 3, 6, 6);
  }
  function paintHud() {
    if (!player.heroId) return;
    var p = heroProg();
    var hero = heroById(player.heroId);
    document.getElementById("who").textContent = hero ? (hero.name + "  ·  Lv " + p.level) : "";
    var clsName = "";
    if (p.classId) {
      var specs = (window.LegendsCampaign.hero.classes || {})[player.race] || [];
      specs.forEach(function (c) { if (c.id === p.classId) clsName = c.name; });
    }
    var points = document.getElementById("points");
    if (points) points.textContent = "Stat " + (p.statPoints | 0) + " · Skill " + (p.skillPoints | 0) + (clsName ? " · " + clsName : " · no class");
    var where = "";
    if (currentRegion) {
      where = currentRegion.habitat
        ? (currentRegion.place + " · " + currentRegion.planet)
        : (currentRegion.place + " · " + (currentRegion.planet || "") + " · levels " + currentRegion.min + "–" + currentRegion.max);
    }
    document.getElementById("where").textContent = where;
    document.getElementById("tokens").textContent = "◈ " + (meta().tokens | 0);
    document.getElementById("lv").textContent = "Lv " + p.level;
    document.querySelector("#hp > span").style.width = clamp(player.hp / maxHp() * 100, 0, 100) + "%";
    document.querySelector("#xp > span").style.width = clamp((p.xp || 0) / xpNeed(p.level) * 100, 0, 100) + "%";
    document.getElementById("quest").textContent = fieldLine();
    var b = document.getElementById("bandage");
    b.textContent = "Bandage " + (p.bag.bandage | 0);
    var sign = document.getElementById("sign");
    var spec = signSpec();
    if (sign) {
      if (!spec) sign.textContent = "Ability";
      else if ((player.signCd | 0) > 0) sign.textContent = spec.name + " " + Math.ceil(player.signCd);
      else sign.textContent = spec.name;
      sign.setAttribute("data-cool", (player.signCd | 0) > 0 ? "1" : "0");
    }
    var battle = document.getElementById("battle");
    var mission = currentFieldMission();
    battle.textContent = mission ? mission.id : "Quests";
    battle._id = mission ? mission.id : "";
    paintGuide();
    if (!(shop && (shop.kind === "cutscene" || shop.kind === "result"))) {
      var bag = ensureField();
      if (bag.id && !bag.pre) {
        bag.pre = 1;
        saveSoon();
        var next = currentFieldMission();
        if (next) playScript(next, "pre");
      }
    }
  }
  function updateNear(active) {
    var el = document.getElementById("near");
    var best = null;
    var bestD = 2.7;
    collect(active.ids).forEach(function (e) {
      if (e.kind === "monster") return;
      var d = Math.hypot(e.x - player.x, e.z - player.z);
      if (d < bestD) { best = e; bestD = d; }
    });
    if (!best || shop) { el.hidden = true; el._hit = null; return; }
    el.hidden = false;
    el._hit = best;
    el.textContent = best.kind === "fire" ? "Rest at the fire" : best.kind === "chest" ? "Open " + best.name : "Talk · " + best.name;
  }
  function toast(text) {
    var el = document.getElementById("toast");
    el.hidden = false;
    el.textContent = text;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }
  function toastGate(text) { document.getElementById("gateNote").textContent = text; }

  function monstersNear(radius, cone, arc) {
    var face = player.mesh ? player.mesh.rotation.y : 0;
    var out = [];
    regions.forEach(function (r) {
      if (!r.built) return;
      (r.monsters || []).forEach(function (m) {
        if (!m.alive) return;
        var dx = m.x - player.x;
        var dz = m.z - player.z;
        var d = Math.hypot(dx, dz);
        if (d > radius) return;
        if (cone) {
          var ang = Math.atan2(dx, dz);
          var diff = Math.atan2(Math.sin(ang - face), Math.cos(ang - face));
          if (Math.abs(diff) > arc) return;
        }
        out.push(m);
      });
    });
    return out;
  }
  function storyVoice(kind) {
    if (!window.LegendsVoices || !player.heroId) return;
    if (!player._voiceUnit) {
      player._voiceUnit = { id: player.heroId, type: "hero", owner: { race: player.race, isPlayer: true }, _lastVoiceIdx: -1 };
    }
    player._voiceUnit.campaignHeroId = player.heroId;
    player._voiceUnit.owner.race = player.race;
    player._voiceUnit.id = player.heroId;
    window.LegendsVoices.noteGesture();
    window.LegendsVoices.play(player._voiceUnit, kind || "select");
  }
  function castSign() {
    var spec = signSpec();
    if (!spec || !window.LegendsHeroAbilities) return;
    if (player.signCd > 0) { toast(spec.name + " in " + Math.ceil(player.signCd) + "s"); return; }
    var ok = window.LegendsHeroAbilities.castWorld(spec, {
      level: heroProg().level,
      heal: function (frac) { player.hp = Math.min(maxHp(), player.hp + Math.round(maxHp() * frac)); },
      buff: function (mult, secs) { player.signAtk = mult; player.signAtkUntil = clock + secs; },
      haste: function (secs) { player.signHaste = 1; player.signHasteUntil = clock + secs; },
      thorns: function (secs, taken) { player.signThorns = 1; player.signTaken = taken; player.signThornsUntil = clock + secs; },
      nextHit: function (mult) { player.signNext = mult; },
      blink: function (dist) {
        var yaw = player.mesh ? player.mesh.rotation.y : 0;
        player.x += Math.sin(yaw) * dist;
        player.z += Math.cos(yaw) * dist;
        player.tx = player.x;
        player.tz = player.z;
        if (player.mesh) player.mesh.position.set(player.x, 0, player.z);
      },
      eachIn: function (radius, fn) { monstersNear(radius, false, 0).forEach(fn); },
      eachCone: function (radius, arc, fn) { monstersNear(radius, true, arc).forEach(fn); },
      slow: function (m, secs) { m.slow = Math.max(m.slow || 0, secs); },
      halt: function (m, secs) { m.halt = Math.max(m.halt || 0, secs); },
      fear: function (m, secs) { m.fear = Math.max(m.fear || 0, secs || 1.6); },
      deaggro: function () { monstersNear(10, false, 0).forEach(function (m) { m.halt = Math.max(m.halt || 0, 2); }); },
      float: function (m, text) { floatAt(m.x, m.z, String(text).replace("-", ""), "#ffcc80"); },
      kill: function (m) { killMonster(m); },
      toast: function (text) { toast(text); }
    });
    if (!ok) return;
    player.signCd = spec.cd;
    storyVoice("command");
    pulseSign();
    paintHud();
  }
  function pulseSign() {
    if (!THREE || !scene) return;
    var ring = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.62, 22),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(player.x, 0.18, player.z);
    scene.add(ring);
    var life = 0.42;
    function step() {
      life -= 0.016;
      var grow = 1 + (0.42 - Math.max(life, 0)) * 9;
      ring.scale.set(grow, grow, grow);
      ring.material.opacity = Math.max(0, life * 2);
      if (life <= 0) {
        scene.remove(ring);
        ring.geometry.dispose();
        ring.material.dispose();
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function tick(dt) {
    clock += dt;
    if (player.hurt > 0) player.hurt -= dt;
    if (player.signCd > 0) player.signCd -= dt;
    movePlayer(dt);
    var active = activeSet();
    if (!currentRegion || active.here.id !== currentRegion.id) onEnter(active.here);
    regions.forEach(function (r) {
      var on = !!active.ids[r.id];
      if (on && !r.built) buildRegion(r);
      if (r.group) r.group.visible = on;
      if (on) tickRegion(r, dt);
    });
    updateCamera();
    tickTags(active);
    tickFloats(dt);
    updateNear(active);
    hudT += dt;
    if (hudT > 0.2) { hudT = 0; paintHud(); drawMini(); }
    else {
      document.querySelector("#hp > span").style.width = clamp(player.hp / maxHp() * 100, 0, 100) + "%";
    }
  }
  function loop(now) {
    requestAnimationFrame(loop);
    var t = now || performance.now();
    var dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    if (!document.getElementById("world").hidden && scene && camera) {
      tick(dt);
      renderer.render(scene, camera);
    }
  }
  function resize() {
    var canvas = renderer.domElement;
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  function begin(hero) {
    player.heroId = hero.id;
    player.race = hero.race;
    player.signCd = 0;
    player.signAtk = 0;
    player.signAtkUntil = 0;
    player.signNext = 0;
    player.signThorns = 0;
    player.signThornsUntil = 0;
    player.signHaste = 0;
    player.signHasteUntil = 0;
    if (window.LegendsHeroes) window.LegendsHeroes.selectHero(hero.race, hero.id);
    storyVoice("select");
    applyWornFromLoadout(hero.id);
    var prog = heroProg();
    if (hero.race === "brugholi" && prog.level < WAKE) prog.level = WAKE;
    var home = regionById["habitat." + hero.race] || regionById[hero.id];
    if (typeof prog.x === "number") {
      player.x = prog.x;
      player.z = prog.z;
    } else {
      player.x = home.x + 2;
      player.z = home.z + 1;
    }
    player.tx = player.x;
    player.tz = player.z;
    player.restX = typeof prog.restX === "number" ? prog.restX : home.x;
    player.restZ = typeof prog.restZ === "number" ? prog.restZ : home.z;
    player.chase = null;
    player.pending = null;
    player.hp = maxHp();
    makePlayerMesh();
    document.getElementById("gate").hidden = true;
    document.getElementById("world").hidden = false;
    shop = null;
    document.getElementById("sheet").hidden = true;
    resize();
    camera.position.set(player.x + 12, 16, player.z + 12);
    onEnter(nearestRegion(player.x, player.z));
    syncBuild();
    paintHud();
    fieldIntro();
    window.__legendWorldReady = true;
  }
  function drawGate() {
    var root = document.getElementById("roster");
    var html = "";
    var groups = grouped();
    var labels = {
      humans: "Humans · Earth destroyed · origin ship · Landfall",
      creators: "Creators · the Cradle",
      kami: "Kami · the Unfinished",
      brugholi: bruKnown() ? "Brugholi · under Landfall · the Hold" : "Brugholi · under Landfall · not found yet"
    };
    RACE_ORDER.forEach(function (race) {
      html += "<h2>" + labels[race] + "</h2><div class='row'>";
      groups[race].forEach(function (h) {
        var buried = h.race === "brugholi" && !bruKnown();
        var open = !buried && (!h.unlock || (window.LegendsHeroes ? window.LegendsHeroes.isHeroUnlocked(h.id) : cleared(h.unlock)));
        var saved = loadState().byHero[h.id];
        var lv = (saved && saved.level) || 1;
        var hab = regionById["habitat." + h.race];
        var spec = window.LegendsHeroes && window.LegendsHeroes.abilityOf(h.id);
        var sub = buried
          ? ("Under the sleepers · level " + WAKE)
          : open
            ? ("Lv " + lv + (spec ? " · " + spec.name : "") + " · " + (hab ? hab.place : "habitat"))
            : ("Clear " + h.unlock);
        html += "<button type='button' data-hero='" + esc(h.id) + "' class='" + race + (open ? "" : " locked") + "'><b>" + esc(h.name) + "</b><small>" + esc(sub) + "</small></button>";
      });
      html += "</div>";
    });
    root.innerHTML = html;
    root.querySelectorAll("[data-hero]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var hero = heroById(btn.getAttribute("data-hero"));
        if (!hero) return;
        if (hero.race === "brugholi" && !bruKnown()) {
          toastGate("The Brugholi are under Landfall. Ten thousand humans slept through the landing and do not know. Reach level " + WAKE + " as a human. Then the ground opens.");
          return;
        }
        var known = window.LegendsHeroes ? window.LegendsHeroes.isHeroUnlocked(hero.id) : cleared(hero.unlock);
        if (hero.unlock && !known) {
          toastGate(hero.name + " is already out there. Clear " + hero.unlock + " to walk as them. Their camp is on " + (ORIGIN[hero.race] ? ORIGIN[hero.race].planet : "their world") + ", and only one of their own people starts in that habitat.");
          return;
        }
        begin(hero);
      });
    });
  }

  function wire() {
    document.getElementById("backMenu").onclick = function () { window.location.href = "index.html"; };
    document.getElementById("heroes").onclick = function () {
      save();
      shop = null;
      document.getElementById("sheet").hidden = true;
      document.getElementById("world").hidden = true;
      document.getElementById("gate").hidden = false;
      drawGate();
    };
    var lore = document.getElementById("lore");
    if (lore) lore.onclick = function () {
      shop = { kind: "codex", name: "Lore Codex", title: "What the road remembers", raceFilter: "all", statusFilter: "all", entry: "" };
      renderShop();
    };
    var pack = document.getElementById("pack");
    if (pack) pack.onclick = function () {
      shop = { kind: "pack", name: "Pack", title: "Worn, bag, setups" };
      renderShop();
    };
    var guideBtn = document.getElementById("guide");
    if (guideBtn) guideBtn.onclick = function () {
      shop = { kind: "guide", name: "Guide", title: "Where to go next" };
      renderShop();
    };
    document.getElementById("bandage").onclick = useBandage;
    if (window.LegendsCampaignInventory && !window.__legendGearHook) {
      window.__legendGearHook = 1;
      window.LegendsCampaignInventory.onInventoryChanged(function (evt) {
        if (evt && evt.type === "grant") placeEarned(evt.itemId);
      });
    }
    var signBtn = document.getElementById("sign");
    if (signBtn) signBtn.onclick = castSign;
    document.getElementById("battle").onclick = function () {
      shop = { kind: "missions", name: "Quests", title: "Campaign on the ground", raceFilter: player.race || "all", focus: "" };
      renderShop();
    };
    document.getElementById("near").onclick = function () {
      var hit = document.getElementById("near")._hit;
      if (hit) interact(hit);
    };
    var canvas = renderer.domElement;
    canvas.addEventListener("pointerdown", function (e) {
      down = { x: e.clientX, y: e.clientY, yaw: cameraYaw };
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (Math.abs(dx) > 8) cameraYaw = down.yaw - dx * 0.006;
    });
    window.addEventListener("pointerup", function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      var dy = e.clientY - down.y;
      var tap = Math.hypot(dx, dy) < 14;
      down = null;
      if (tap && !document.getElementById("world").hidden) onTap(e.clientX, e.clientY);
    });
    window.addEventListener("keydown", function (e) {
      keys[e.key.toLowerCase()] = true;
      if (e.key === "Escape" && shop) {
        if (shop.kind === "cutscene") finishCut();
        else {
          shop = null;
          var sheet = document.getElementById("sheet");
          if (sheet) sheet.hidden = true;
        }
      }
      if (shop && shop.kind === "cutscene" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        advanceCut();
      }
    });
    window.addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
    window.addEventListener("resize", resize);
  }

  function snapshot() {
    var here = nearestRegion(player.x, player.z);
    return {
      hero: player.heroId,
      place: here.place,
      race: here.race,
      min: here.min,
      max: here.max,
      x: player.x,
      z: player.z,
      regions: regions.length,
      links: here.links.length,
      monsters: (here.monsters || []).map(function (m) { return { name: m.name, level: m.level, elite: !!m.elite }; }),
      chests: (here.chests || []).length,
      grands: (here.chests || []).filter(function (c) { return c.grand; }).length,
      quest: here.quest,
      story: here.story,
      depth: here.depth || 0,
      npcs: (here.npcs || []).map(function (n) { return n.kind; })
    };
  }
  function audit() {
    var road = 0;
    var camp = 0;
    var chests = 0;
    var passes = 0;
    var seen = {};
    regions.forEach(function (r) {
      (r.monsters || []).forEach(function (m) { if (m.road) road += 1; else camp += 1; });
      chests += (r.chests || []).length;
      r.links.forEach(function (id) {
        var o = regionById[id];
        if (!o || r.race === "meridian" || o.race === "meridian" || r.race === o.race) return;
        var key = r.id < o.id ? r.id + o.id : o.id + r.id;
        if (seen[key]) return;
        seen[key] = 1;
        passes += 1;
      });
    });
    function grand(id) {
      var r = regionById[id];
      if (!r) return 0;
      var c = (r.chests || []).filter(function (ch) { return ch.grand && !ch.world; })[0];
      return c ? c.tokens : 0;
    }
    var sample = [];
    regions.forEach(function (r) {
      (r.monsters || []).forEach(function (m) {
        if (!m.road) return;
        var id = String(m.id);
        if (id.indexOf("hero.hum.mara") >= 0 && id.indexOf("hero.cre.chorus") >= 0) sample.push(m.level);
      });
    });
    var hab = regionById["habitat.humans"];
    var cre = regionById["habitat.creators"];
    var inside = 0;
    var kinds = {};
    (hab.npcs || []).forEach(function (n) { kinds[n.kind] = 1; });
    (hab.monsters || []).forEach(function (m) {
      if (Math.hypot(m.x - hab.x, m.z - hab.z) < hab.safe) inside += 1;
    });
    return {
      regions: regions.length,
      habitats: regions.filter(function (r) { return r.habitat; }).length,
      road: road,
      camp: camp,
      chests: chests,
      passes: passes,
      tales: Object.keys(TALE).length,
      elena: grand("hero.hum.elena"),
      oren: grand("hero.hum.oren"),
      hale: grand("hero.bru.hale"),
      vault: ((hab.chests || []).filter(function (c) { return c.world; })[0] || {}).tokens || 0,
      apart: Math.round(Math.hypot(hab.x - cre.x, hab.z - cre.z)),
      inside: inside,
      stations: Object.keys(kinds).sort().join(","),
      passSample: sample,
      bruPlanet: (regionById["habitat.brugholi"] || {}).planet || "",
      bruZ: (regionById["habitat.brugholi"] || {}).z || 0,
      bruMin: (regions.filter(function (r) { return r.id === "hero.bru.kruul"; })[0] || {}).min || 0,
      known: bruKnown(),
      linked: holdLinked(),
      lore: roadText("humans")
    };
  }
  function debugWake() {
    heroProg().level = WAKE;
    openWarren(true);
    var home = regionById["habitat.humans"];
    return {
      known: bruKnown(),
      linked: holdLinked(),
      envoy: !!((home.npcs || []).filter(function (n) { return n.kind === "envoy"; })[0]),
      level: heroProg().level
    };
  }
  function debugPulse(i) {
    var problems = [];
    try {
      var p = heroProg();
      if (!p.classId) {
        var list = (window.LegendsCampaign.hero.classes[player.race] || []);
        if (list.length) setClass(list[i % list.length].id);
      }
      if ((p.statPoints | 0) > 0) spendStat(["might", "guard", "focus"][i % 3]);
      if ((p.skillPoints | 0) > 0) {
        var tree = window.LegendsCampaign.hero.trees[player.race];
        var node = tree.might[0];
        if (i % 2 === 1 && p.classId && window.LegendsCampaign.hero.classNodes) {
          var nodes = window.LegendsCampaign.hero.classNodes(player.race).filter(function (n) { return n.classId === p.classId; });
          node = nodes[0];
          if ((p.skills[nodes[0].id] | 0) >= 1) node = nodes[1];
          if ((p.skills[nodes[1].id] | 0) >= 1) node = nodes[2];
        } else if ((p.skills[tree.might[0].id] | 0) >= 1) {
          node = tree.might[1];
          if ((p.skills[tree.might[1].id] | 0) >= 1) node = tree.might[2];
        }
        if (node && (kit().skills[node.id] | 0) < 3 && nodeOpen(node)) buySkill(node);
      }
      if (i === 10) {
        kit().equipment.push({ id: "pulse-edge", name: "Pulse Edge", rarity: "uncommon", set: "Pulse" });
        kit().equipment.push({ id: "pulse-plate", name: "Pulse Plate", rarity: "uncommon", set: "Pulse" });
        saveSetup("field");
        while (kit().equipment.length) heroProg().bagGear.push(kit().equipment.pop());
        wearSetup("field");
        if (!kit().equipment.some(function (e) { return e.id === "pulse-edge"; })) problems.push("setup lost");
      }
      debugKillNearest();
      player.tx = player.x + (i % 2 ? 6 : -6);
      player.tz = player.z + ((i % 5) - 2);
      movePlayer(0.05);
      poseFigure(player.mesh, true, 0.05);
      var g = guideNow();
      if (!g || !g.text) problems.push("guide " + i);
      if (!isFinite(player.hp) || player.hp < 0) problems.push("hp " + i);
      if ((p.statPoints | 0) < 0 || (p.skillPoints | 0) < 0) problems.push("neg points " + i);
      if (kit().equipment.length > 6) problems.push("worn " + i);
      if (p.bagGear.length > 12) problems.push("bag " + i);
      if (p.storage.length > 24) problems.push("locker " + i);
      Object.keys(p.skills).forEach(function (id) {
        if ((p.skills[id] | 0) > 3 || (p.skills[id] | 0) < 0) problems.push("rank " + id);
      });
      var pow = power();
      if (!isFinite(pow.atk) || !isFinite(pow.hp)) problems.push("pow " + i);
      if (!player.mesh || !player.mesh.userData.parts || !player.mesh.userData.parts.legL) problems.push("rig " + i);
    } catch (err) {
      problems.push(String(err && err.message || err));
    }
    return problems;
  }
  function debugOpen(kind) {
    shop = { kind: kind, name: kind === "barracks" ? "Sergeant Dunn" : kind, title: kind };
    renderShop();
    var el = document.getElementById("sheet");
    return el ? el.innerText.slice(0, 500) : "";
  }
  function debugSouth() {
    player.x = 0;
    player.z = SEAL_Z + 80;
    player.tx = 0;
    player.tz = player.z;
    if (player.mesh) player.mesh.position.set(player.x, 0, player.z);
    return { z: player.z, known: bruKnown() };
  }
  function debugKillNearest() {
    var active = activeSet();
    var best = null;
    var bestD = Infinity;
    regions.forEach(function (r) {
      if (!active.ids[r.id]) return;
      r.monsters.forEach(function (m) {
        if (!m.alive) return;
        var d = Math.hypot(m.x - player.x, m.z - player.z);
        if (d < bestD) { bestD = d; best = m; }
      });
    });
    if (!best) return null;
    var before = meta().tokens | 0;
    killMonster(best);
    return { name: best.name, level: best.level, tokens: (meta().tokens | 0) - before, xpLevel: heroProg().level, quest: questState(regionById[best.regionId]) };
  }

  function debugTalk(kind) {
    bumpField("talk", kind || "barracks");
    var took = fieldCheck(true);
    return { took: took, quest: fieldLine(), sheet: document.getElementById("sheet").innerText.slice(0, 180) };
  }
  function start(three) {
    THREE = three;
    if (!window.LegendsCampaign || window.LegendsCampaign.data.disabled) {
      document.getElementById("boot").style.display = "flex";
      document.getElementById("bootLabel").textContent = "Campaign data failed to load.";
      return;
    }
    loadState();
    buildRegions();
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101018);
    scene.fog = new THREE.Fog(0x1a1a24, 16, 92);
    camera = new THREE.PerspectiveCamera(48, 1, 0.1, 240);
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("view"), antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    scene.add(new THREE.HemisphereLight(0xb7c4d6, 0x23180f, 0.95));
    RACE_ORDER.forEach(function (race) {
      if (race === "brugholi") return;
      var origin = ORIGIN[race];
      var radius = race === "humans" ? 1100 : 980;
      var disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 28), lambert(BIOME[race].ground));
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(origin.x, -0.05, origin.z);
      scene.add(disc);
    });
    var sun = new THREE.DirectionalLight(0xfff3dd, 1.05);
    sun.position.set(40, 70, 20);
    scene.add(sun);
    raycaster = new THREE.Raycaster();
    groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    pointer = new THREE.Vector2();
    clock = 0;
    wire();
    drawGate();
    document.getElementById("gate").hidden = false;
    if (!looping) {
      looping = true;
      last = performance.now();
      requestAnimationFrame(loop);
    }
    window.__legendWorldReady = "gate";
  }

  window.LEGEND_WORLD = { start: start, snapshot: snapshot, debugKillNearest: debugKillNearest, audit: audit, debugWake: debugWake, debugSouth: debugSouth, debugPulse: debugPulse, debugOpen: debugOpen, debugTalk: debugTalk };
})();
