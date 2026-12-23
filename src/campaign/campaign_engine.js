/* LEGENDS campaign engine (A1). Dominion is unchanged while active is null. */
(function () {
  var DIFFS = ["easy", "normal", "hard", "nightmare"];
  var RACE_ORDER = ["humans", "creators", "kami", "brugholi"];
  var BASE = { easy: 10, normal: 25, hard: 50, nightmare: 100 };
  var STEP = { easy: 1, normal: 2, hard: 4, nightmare: 8 };
  var RARITY = { uncommon: 1, rare: 1.12, epic: 1.28, legendary: 1.5, pristine: 1.8 };
  var STORE = "legendsCampaignProgress";
  var data = null;
  var errors = [];
  var disabled = true;
  var state = null;
  var active = null;
  var tracker = null;
  var listeners = {};
  var hooked = false;
  var settled = false;
  var api = null;

  function emit(name, payload) {
    (listeners[name] || []).slice().forEach(function (fn) {
      try { fn(payload); } catch (e) { console.error("[Campaign]", e); }
    });
  }
  function on(name, fn) {
    (listeners[name] || (listeners[name] = [])).push(fn);
    return fn;
  }
  function off(name, fn) {
    var list = listeners[name] || [];
    listeners[name] = list.filter(function (f) { return f !== fn; });
  }
  function fail(msg) {
    errors.push(msg);
    console.error("[Campaign] " + msg);
  }
  function isInt(n) { return typeof n === "number" && isFinite(n) && Math.floor(n) === n; }
  function deepEqual(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

  function validate(raw) {
    errors = [];
    if (!raw || typeof raw !== "object") { fail("missing data"); return false; }
    if (raw.version !== "v3-25x4-origin-canon-t288u") fail("version " + raw.version);
    if (!deepEqual(raw.difficulties, DIFFS)) fail("difficulties");
    ["game", "version", "generatedFor", "difficulties", "tokenRules", "existingHeroEquipmentSystem", "canonLocks", "crossoverEvents", "unlockableHeroes", "equipment", "campaigns", "canonTimeline"].forEach(function (k) {
      if (!(k in raw)) fail("missing key " + k);
    });
    var tr = raw.tokenRules || {};
    ["formula", "missionPayout", "higherDifficultyReplay", "defeat", "campaignCompletionBonus"].forEach(function (k) {
      if (!(k in tr)) fail("tokenRules." + k);
    });
    DIFFS.forEach(function (d) {
      if (!tr.campaignCompletionBonus || !isInt(tr.campaignCompletionBonus[d])) fail("completion bonus " + d);
    });
    if (!Array.isArray(raw.canonLocks)) fail("canonLocks");
    if (!Array.isArray(raw.crossoverEvents)) fail("crossoverEvents");
    if (!Array.isArray(raw.unlockableHeroes) || raw.unlockableHeroes.length !== 16) fail("unlockableHeroes");
    if (!Array.isArray(raw.equipment) || raw.equipment.length !== 30) fail("equipment");
    var heroIds = {};
    (raw.unlockableHeroes || []).forEach(function (h) { if (h && h.id) heroIds[h.id] = 1; });
    var gearIds = {};
    (raw.equipment || []).forEach(function (e) { if (e && e.id) gearIds[e.id] = 1; });
    if (!Array.isArray(raw.campaigns) || raw.campaigns.length !== 4) fail("campaigns");
    var seen = {};
    (raw.campaigns || []).forEach(function (c, i) {
      if (!c || c.race !== RACE_ORDER[i]) fail("race order " + (c && c.race));
      if (!c.missions || c.missions.length !== 25) fail((c && c.race) + " mission count");
      (c.missions || []).forEach(function (m) {
        if (!m || !m.id) { fail("mission id"); return; }
        if (seen[m.id]) fail("duplicate " + m.id);
        seen[m.id] = 1;
        var mm = /^(H|C|K|B)-(\d\d)$/.exec(m.id);
        if (!mm) fail("id shape " + m.id);
        else if (+mm[2] !== m.number) fail("number " + m.id);
        ["title", "act", "actLabel", "setting", "featured", "objective", "bonusObjectives"].forEach(function (k) {
          if (m[k] == null || m[k] === "") fail(m.id + " " + k);
        });
        if (typeof m.crossover === "undefined") fail(m.id + " crossover");
        if (!m.lore_unlock || !m.lore_unlock.title || !m.lore_unlock.text) fail(m.id + " lore");
        var cs = m.cutscene_scripts || {};
        ["pre", "mid", "post"].forEach(function (k) {
          if (!Array.isArray(cs[k]) || !cs[k].length) fail(m.id + " cutscene " + k);
        });
        if (!m.rewards || !m.rewards.tokens) fail(m.id + " rewards");
        DIFFS.forEach(function (d) {
          var t = m.rewards && m.rewards.tokens && m.rewards.tokens[d];
          if (!t) { fail(m.id + " tokens " + d); return; }
          ["firstClear", "replay", "perBonusObjective", "noHeroDeath", "defeat"].forEach(function (k) {
            if (!isInt(t[k])) fail(m.id + " " + d + " " + k);
          });
          var expect = BASE[d] + STEP[d] * (m.number - 1);
          if (t.firstClear !== expect) fail(m.id + " " + d + " firstClear " + t.firstClear + "!=" + expect);
          if (t.defeat !== Math.floor(expect * 0.15)) fail(m.id + " " + d + " defeat");
        });
        if (m.rewards.equipment != null && !gearIds[m.rewards.equipment]) fail(m.id + " equipment");
        if (m.rewards.unlockHero != null && !heroIds[m.rewards.unlockHero]) fail(m.id + " hero");
      });
    });
    if (Object.keys(seen).length !== 100) fail("mission count " + Object.keys(seen).length);
    return errors.length === 0;
  }

  function load() {
    var raw = window.LEGENDS_CAMPAIGN_DATA;
    disabled = true;
    data = null;
    try {
      if (!validate(raw)) return null;
    } catch (e) {
      fail(e && e.message ? e.message : "validate threw");
      return null;
    }
    data = raw;
    disabled = false;
    if (!state) state = readStore();
    emit("dataReady", { version: data.version, missionCount: 100 });
    return data;
  }

  function blankMission() {
    return {
      cleared: false,
      bestDiff: null,
      clearedDiffs: { easy: false, normal: false, hard: false, nightmare: false },
      bestBonus: 0,
      noHeroDeathClear: false,
      attempts: 0,
      wins: 0
    };
  }
  function blankRace(list) {
    var missions = {};
    (list || []).forEach(function (m) { missions[m.id] = blankMission(); });
    return {
      unlockedThrough: 1,
      missions: missions,
      completedDiffs: { easy: false, normal: false, hard: false, nightmare: false }
    };
  }
  function freshState() {
    var races = {};
    RACE_ORDER.forEach(function (r) {
      var c = data && getCampaign(r);
      races[r] = blankRace(c ? c.missions : []);
    });
    return { v: 1, races: races, loreUnlocked: [], tokensLedger: 0, heroBuilds: {} };
  }
  function getCampaign(raceId) {
    if (!data) return null;
    for (var i = 0; i < data.campaigns.length; i++) if (data.campaigns[i].race === raceId) return data.campaigns[i];
    return null;
  }
  function missionMap() {
    var map = {};
    if (!data) return map;
    data.campaigns.forEach(function (c) { c.missions.forEach(function (m) { map[m.id] = m; }); });
    return map;
  }
  function getMission(id) { return missionMap()[id] || null; }
  function getMissionByNumber(raceId, n) {
    var c = getCampaign(raceId);
    if (!c) return null;
    for (var i = 0; i < c.missions.length; i++) if (c.missions[i].number === n) return c.missions[i];
    return null;
  }
  function allMissions() {
    var out = [];
    if (!data) return out;
    data.campaigns.forEach(function (c) { c.missions.forEach(function (m) { out.push(m); }); });
    return out;
  }
  function loreId(mission) { return mission && mission.id; }

  function importState(obj) {
    try {
      if (!obj || obj.v !== 1 || !obj.races) throw new Error("bad");
      var next = freshState();
      RACE_ORDER.forEach(function (r) {
        var src = obj.races[r];
        if (!src) return;
        var ut = src.unlockedThrough | 0;
        if (ut < 1) ut = 1;
        if (ut > 25) ut = 25;
        next.races[r].unlockedThrough = ut;
        var ms = src.missions || {};
        Object.keys(next.races[r].missions).forEach(function (id) {
          var s = ms[id];
          if (!s) return;
          var slot = next.races[r].missions[id];
          slot.cleared = !!s.cleared;
          slot.bestDiff = DIFFS.indexOf(s.bestDiff) >= 0 ? s.bestDiff : null;
          DIFFS.forEach(function (d) { slot.clearedDiffs[d] = !!(s.clearedDiffs && s.clearedDiffs[d]); });
          slot.bestBonus = s.bestBonus === 2 ? 2 : s.bestBonus === 1 ? 1 : 0;
          slot.noHeroDeathClear = !!s.noHeroDeathClear;
          slot.attempts = s.attempts | 0;
          slot.wins = s.wins | 0;
        });
        DIFFS.forEach(function (d) {
          next.races[r].completedDiffs[d] = !!(src.completedDiffs && src.completedDiffs[d]);
        });
      });
      next.loreUnlocked = Array.isArray(obj.loreUnlocked) ? obj.loreUnlocked.filter(function (id) { return !!getMission(id); }) : [];
      next.tokensLedger = obj.tokensLedger | 0;
      next.heroBuilds = obj.heroBuilds && typeof obj.heroBuilds === "object" ? obj.heroBuilds : {};
      state = next;
    } catch (e) {
      state = freshState();
    }
    persist();
    return state;
  }
  function adapter() {
    var a = window.LegendsCampaignSave;
    if (a && typeof a.load === "function" && typeof a.save === "function") return a;
    return {
      load: function () {
        try { var t = localStorage.getItem(STORE); return t ? JSON.parse(t) : null; } catch (e) { return null; }
      },
      save: function (s) {
        try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {}
      }
    };
  }
  function readStore() {
    var loaded = adapter().load();
    if (!loaded) return freshState();
    var before = state;
    var imported = importState(loaded);
    return imported || before || freshState();
  }
  function exportState() { return JSON.parse(JSON.stringify(state)); }
  function persist() {
    if (!state) return;
    adapter().save(exportState());
    emit("progressChanged", { state: exportState() });
  }
  function getState() { ensure(); return exportState(); }
  function ensure() { if (!state) state = freshState(); }

  function raceOf(id) {
    var p = id.charAt(0);
    return p === "H" ? "humans" : p === "C" ? "creators" : p === "K" ? "kami" : "brugholi";
  }
  function isUnlocked(id) {
    ensure();
    var m = getMission(id);
    if (!m) return false;
    var race = raceOf(m.id);
    return m.number <= state.races[race].unlockedThrough;
  }
  function isCleared(id) {
    ensure();
    var m = getMission(id);
    if (!m) return false;
    var slot = state.races[raceOf(id)].missions[id];
    return !!(slot && slot.cleared);
  }
  function missionStatus(id) {
    if (!getMission(id)) return "locked";
    if (isCleared(id)) return "cleared";
    return isUnlocked(id) ? "unlocked" : "locked";
  }
  function loreUnlockedIds() { ensure(); return state.loreUnlocked.slice(); }
  function isLoreUnlocked(id) { ensure(); return state.loreUnlocked.indexOf(id) >= 0; }
  function resetRace(raceId) {
    ensure();
    var c = getCampaign(raceId);
    if (!c) return;
    state.races[raceId] = blankRace(c.missions);
    persist();
  }

  function planetFor(setting) {
    var s = setting || "";
    if (/Mahala/i.test(s)) return "mahala";
    if (/Zygar/i.test(s)) return "zygar";
    if (/Qiraji/i.test(s)) return "qiraji";
    return "earth";
  }
  function rank(d) { return DIFFS.indexOf(d); }
  function publishActive() {
    if (!api) return;
    api.active = active ? {
      missionId: active.missionId,
      raceId: active.raceId,
      number: active.number,
      difficulty: active.difficulty,
      startedAt: active.startedAt
    } : null;
  }

  function previewTokens(missionId, difficulty) {
    var m = getMission(missionId);
    if (!m || DIFFS.indexOf(difficulty) < 0) return null;
    var T = m.rewards.tokens[difficulty];
    ensure();
    var slot = state.races[raceOf(missionId)].missions[missionId];
    var kind = "firstClear";
    if (slot && slot.cleared) kind = rank(difficulty) > rank(slot.bestDiff) ? "higherDiff" : "replay";
    return {
      firstClear: T.firstClear,
      replay: T.replay,
      perBonusObjective: T.perBonusObjective,
      noHeroDeath: T.noHeroDeath,
      defeat: T.defeat,
      expectedKind: kind
    };
  }

  function payout(m, difficulty, result, bonuses, heroDied) {
    var T = m.rewards.tokens[difficulty];
    var slot = state.races[raceOf(m.id)].missions[m.id];
    var breakdown = { base: 0, bonus: 0, noHeroDeath: 0, completion: 0, kind: "defeat" };
    if (result !== "victory") {
      breakdown.base = T.defeat;
      breakdown.kind = "defeat";
      return { total: T.defeat, breakdown: breakdown, firstClear: false };
    }
    var bonusPay = T.perBonusObjective * (bonuses | 0);
    var heroPay = heroDied ? 0 : T.noHeroDeath;
    var base = 0;
    var kind = "firstClear";
    var first = !slot.cleared;
    if (!slot.cleared) {
      base = T.firstClear;
      kind = "firstClear";
    } else if (slot.bestDiff && rank(difficulty) > rank(slot.bestDiff)) {
      base = T.firstClear - m.rewards.tokens[slot.bestDiff].firstClear;
      kind = "higherDiff";
    } else {
      base = T.replay;
      kind = "replay";
    }
    breakdown.base = base;
    breakdown.bonus = bonusPay;
    breakdown.noHeroDeath = heroPay;
    breakdown.kind = kind;
    return { total: base + bonusPay + heroPay, breakdown: breakdown, firstClear: first };
  }

  function higherClears(slot, d) {
    var i = rank(d);
    for (var k = i; k < DIFFS.length; k++) if (slot.clearedDiffs[DIFFS[k]]) return true;
    return false;
  }

  function applyProgress(m, difficulty, result, bonuses, heroDied) {
    var race = raceOf(m.id);
    var slot = state.races[race].missions[m.id];
    slot.attempts++;
    var pay = payout(m, difficulty, result, bonuses, heroDied);
    var newly = null;
    var lore = [];
    var completed = [];
    if (result === "victory") {
      slot.wins++;
      slot.cleared = true;
      slot.clearedDiffs[difficulty] = true;
      if (!slot.bestDiff || rank(difficulty) > rank(slot.bestDiff)) slot.bestDiff = difficulty;
      if ((bonuses | 0) > slot.bestBonus) slot.bestBonus = bonuses | 0;
      if (!heroDied) slot.noHeroDeathClear = true;
      var next = Math.min(25, m.number + 1);
      if (next > state.races[race].unlockedThrough) {
        state.races[race].unlockedThrough = next;
        if (next > m.number) {
          var nxt = getMissionByNumber(race, next);
          newly = nxt ? nxt.id : null;
        }
      }
      if (state.loreUnlocked.indexOf(m.id) < 0) {
        state.loreUnlocked.push(m.id);
        lore.push(m.id);
      }
      var camp = null;
      for (var ci = 0; ci < data.campaigns.length; ci++) if (data.campaigns[ci].race === race) camp = data.campaigns[ci];
      DIFFS.forEach(function (d) {
        if (state.races[race].completedDiffs[d]) return;
        var all = camp.missions.every(function (mm) {
          return higherClears(state.races[race].missions[mm.id], d);
        });
        if (all) {
          state.races[race].completedDiffs[d] = true;
          completed.push(d);
          var bonus = data.tokenRules.campaignCompletionBonus[d] || 0;
          pay.total += bonus;
          pay.breakdown.completion += bonus;
        }
      });
    }
    state.tokensLedger += pay.total;
    persist();
    return {
      missionId: m.id,
      raceId: race,
      missionNumber: m.number,
      difficulty: difficulty,
      result: result,
      firstClear: !!(pay.firstClear && result === "victory"),
      bonusesCompleted: result === "victory" ? (bonuses | 0) : 0,
      heroDied: !!heroDied,
      tokensEarned: pay.total,
      tokenBreakdown: pay.breakdown,
      newlyUnlockedMissionId: newly,
      newlyUnlockedLoreIds: lore,
      equipmentReward: result === "victory" ? (m.rewards.equipment || null) : null,
      heroUnlock: result === "victory" ? (m.rewards.unlockHero || null) : null,
      campaignCompleted: completed
    };
  }

  function grantTokens(n) {
    n = n | 0;
    if (!n) return;
    var metaObj = null;
    try {
      if (typeof meta !== "undefined" && meta) metaObj = meta;
    } catch (e) {}
    if (!metaObj) {
      try {
        var raw = localStorage.getItem("fourRacesMeta");
        metaObj = raw ? JSON.parse(raw) : { tokens: 0, equips: {} };
      } catch (e2) { metaObj = { tokens: 0, equips: {} }; }
      if (!metaObj || typeof metaObj !== "object") metaObj = { tokens: 0, equips: {} };
      if (typeof metaObj.tokens !== "number") metaObj.tokens = 0;
      if (!metaObj.equips) metaObj.equips = {};
      window.meta = metaObj;
    }
    metaObj.tokens = (metaObj.tokens || 0) + n;
    try {
      if (typeof saveMeta === "function" && metaObj === meta) saveMeta();
      else localStorage.setItem("fourRacesMeta", JSON.stringify(metaObj));
    } catch (e3) {}
    try { if (typeof updateTokenBadge === "function") updateTokenBadge(); } catch (e4) {}
  }

  function parseBonus(text) {
    var out = [];
    var re = /\((\d)\)\s*([^()]+)/g;
    var m;
    var src = text || "";
    while ((m = re.exec(src))) out.push(m[2].trim());
    return out;
  }
  function getObjectiveView() {
    if (!active) return null;
    var m = getMission(active.missionId);
    if (!m) return null;
    var bonusText = parseBonus(m.bonusObjectives);
    var primaryDone = tracker ? tracker.primaryDone : false;
    var bonus = bonusText.map(function (text, i) {
      var b = tracker && tracker.bonus[i] ? tracker.bonus[i] : { done: false, failed: false };
      return { text: text, done: !!b.done && !b.failed, failed: !!b.failed };
    });
    return { missionId: m.id, primary: { text: m.objective, done: !!primaryDone }, bonus: bonus };
  }

  function live() { return window.__legendLive || null; }
  function playerOf(L) {
    var list = (L && L.players) || [];
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].isPlayer) return list[i];
    return null;
  }
  function measure() {
    var L = live();
    var snap = {
      age: tracker && typeof tracker.age === "number" ? tracker.age : (L && L.age) || 0,
      minerals: 0,
      kills: tracker ? tracker.kills : 0,
      buildingsDestroyed: tracker ? tracker.buildingsDestroyed : 0,
      workersLost: tracker ? tracker.workersLost : 0,
      built: {},
      mainHp: 1,
      heroAlive: !(tracker && tracker.heroDied),
      heroDead: !!(tracker && tracker.heroDied)
    };
    var p = playerOf(L);
    if (!p || !L) return snap;
    try {
      var st = L.stats && L.stats.forOwner ? L.stats.forOwner(p) : null;
      if (st) snap.minerals = st.mineralsGained || 0;
    } catch (e) {}
    var main = null;
    (L.buildings || []).forEach(function (b) {
      if (!b || b.owner !== p) return;
      if (!b.isDead) snap.built[b.btype] = (snap.built[b.btype] || 0) + 1;
      if (b.btype === "main" && !b.isDead) main = b;
    });
    if (main && main.maxHp) snap.mainHp = main.hp / main.maxHp;
    else if ((L.buildings || []).some(function (b) { return b && b.owner === p && b.btype === "main"; })) snap.mainHp = 0;
    return snap;
  }
  function condOk(c, snap) {
    if (!c) return false;
    if (c.k === "kills") return snap.kills >= c.n;
    if (c.k === "buildingsDestroyed") return snap.buildingsDestroyed >= c.n;
    if (c.k === "timeOver") return snap.age >= c.s;
    if (c.k === "timeUnder") return snap.age < c.s;
    if (c.k === "heroAlive") return !!snap.heroAlive;
    if (c.k === "heroDead") return !!snap.heroDead;
    if (c.k === "minerals") return snap.minerals >= c.n;
    if (c.k === "built") return (snap.built[c.b] || 0) >= c.n;
    if (c.k === "mainHp") return snap.mainHp >= c.n;
    if (c.k === "mainHpBelow") return snap.mainHp < c.n && snap.age > 8;
    if (c.k === "workersLostMax") return snap.workersLost <= c.n;
    return false;
  }
  function groupOk(list, snap) {
    if (!list || !list.length) return false;
    for (var i = 0; i < list.length; i++) if (!condOk(list[i], snap)) return false;
    return true;
  }
  function rulesFor(id) {
    var table = window.CAMPAIGN_OBJECTIVE_RULES || {};
    return table[id] || { primary: [], bonus: [[], []], fail: [] };
  }
  function makeTracker(missionId) {
    return {
      missionId: missionId,
      seen: {},
      kills: 0,
      buildingsDestroyed: 0,
      workersLost: 0,
      heroDied: false,
      age: 0,
      liveAt: Date.now(),
      primaryDone: false,
      bonus: [{ done: false, failed: false }, { done: false, failed: false }]
    };
  }
  function noteDeaths() {
    if (!tracker) return;
    var L = live();
    if (!L) return;
    var p = playerOf(L);
    if (!p) return;
    function mark(ent, kind) {
      if (!ent || !ent.isDead || tracker.seen[ent.id]) return;
      tracker.seen[ent.id] = 1;
      var mine = ent.owner === p;
      if (kind === "unit") {
        if (mine && ent.type === "hero") tracker.heroDied = true;
        if (mine && (ent.type === "worker" || ent.type === "sciencedrone")) tracker.workersLost++;
        if (!mine) tracker.kills++;
      } else if (!mine) tracker.buildingsDestroyed++;
    }
    (L.units || []).forEach(function (u) { mark(u, "unit"); });
    (L.buildings || []).forEach(function (b) { mark(b, "bld"); });
  }
  function stickyBroken(group, snap) {
    for (var i = 0; i < group.length; i++) {
      var c = group[i];
      if (c.k === "workersLostMax" && snap.workersLost > c.n) return true;
      if (c.k === "timeUnder" && snap.age >= c.s) return true;
      if (c.k === "heroAlive" && snap.heroDead) return true;
    }
    return false;
  }
  function tick() {
    if (!active || !tracker || settled) return;
    var L = live();
    if (L && L.matchEnded) return;
    if (L && typeof L.age === "number") tracker.age = L.age;
    noteDeaths();
    var snap = measure();
    var rules = rulesFor(active.missionId);
    tracker.primaryDone = groupOk(rules.primary || [], snap);
    (rules.bonus || []).forEach(function (group, i) {
      if (!tracker.bonus[i]) tracker.bonus[i] = { done: false, failed: false };
      if (tracker.bonus[i].failed) return;
      if (groupOk(group, snap)) tracker.bonus[i].done = true;
      else if (stickyBroken(group, snap)) {
        tracker.bonus[i].failed = true;
        tracker.bonus[i].done = false;
      }
    });
    emit("objectiveUpdate", getObjectiveView());
    if ((rules.fail || []).some(function (c) { return condOk(c, snap); })) {
      finish("defeat");
      return;
    }
    if (tracker.primaryDone) finish("victory");
  }
  function bonusCount() {
    if (!tracker) return 0;
    var n = 0;
    tracker.bonus.forEach(function (b) { if (b && b.done && !b.failed) n++; });
    return n > 2 ? 2 : n;
  }
  function finish(result) {
    if (!active || settled) return;
    if (typeof endMatch === "function") endMatch(result);
  }
  function clearActive() {
    active = null;
    tracker = null;
    window.__legendPlanet = null;
    publishActive();
  }
  function settle(result) {
    if (!active || settled) return null;
    settled = true;
    var m = getMission(active.missionId);
    var bonuses = result === "victory" ? bonusCount() : 0;
    var heroDied = !!(tracker && tracker.heroDied);
    var evt = applyProgress(m, active.difficulty, result, bonuses, heroDied);
    window.__legendCampaignResult = { tokensEarned: evt.tokensEarned | 0 };
    return evt;
  }

  function startMission(missionId, difficulty) {
    try {
      if (disabled || !data) return false;
      var m = getMission(missionId);
      if (!m || DIFFS.indexOf(difficulty) < 0) return false;
      if (!isUnlocked(missionId)) return false;
      active = {
        missionId: m.id,
        raceId: raceOf(m.id),
        number: m.number,
        difficulty: difficulty,
        startedAt: Date.now()
      };
      settled = false;
      tracker = null;
      publishActive();
      window.__legendPlanet = planetFor(m.setting);
      if (typeof startGame === "function") startGame(active.raceId, difficulty);
      else beginActive();
      return true;
    } catch (e) {
      console.error("[Campaign]", e);
      return false;
    }
  }
  function beginActive() {
    if (!active) return;
    if (!tracker) {
      tracker = makeTracker(active.missionId);
      var L = live();
      if (L && typeof L.age === "number") tracker.age = L.age;
      emit("missionStart", {
        missionId: active.missionId,
        raceId: active.raceId,
        number: active.number,
        difficulty: active.difficulty
      });
    }
    applyCarry(active.raceId);
  }

  var TREES = {
    humans: skillTree("hum", "Vesper Aim", "Pad Guard", "Namecaller"),
    creators: skillTree("cre", "Door Logic", "Frame Plate", "Chorus"),
    kami: skillTree("kam", "Half Sentence", "Fog Veil", "Cut"),
    brugholi: skillTree("bru", "Wait", "Warren", "Lullaby")
  };
  var CLASS_SPEC = {
    humans: [
      { id: "warden", name: "Warden", stat: "hp", line: "Holds the pad." },
      { id: "marksman", name: "Marksman", stat: "atk", line: "Vesper's aim." },
      { id: "medic", name: "Field Medic", stat: "hp", line: "Keeps the woken standing." }
    ],
    creators: [
      { id: "door", name: "Doorwright", stat: "atk", line: "Refuses the reset." },
      { id: "frame", name: "Frame", stat: "hp", line: "Plate before the gun." },
      { id: "chorus", name: "Chorus", stat: "atk", line: "Counts the unarmed." }
    ],
    kami: [
      { id: "cutter", name: "Cutter", stat: "atk", line: "Cuts the sentence." },
      { id: "veil", name: "Veil", stat: "hp", line: "Stands in the fog." },
      { id: "seer", name: "Seer", stat: "atk", line: "Will not finish the mouth." }
    ],
    brugholi: [
      { id: "brood", name: "Brood", stat: "atk", line: "The mouth that stayed." },
      { id: "salt", name: "Salt", stat: "hp", line: "Keeps the count." },
      { id: "lull", name: "Lullaby", stat: "hp", line: "Sings the ground shut." }
    ]
  };
  function racePre(race) {
    return { humans: "hum", creators: "cre", kami: "kam", brugholi: "bru" }[race] || "hum";
  }
  function classNodes(race) {
    var out = [];
    (CLASS_SPEC[race] || []).forEach(function (cls) {
      [1, 2, 3].forEach(function (i) {
        out.push({
          id: racePre(race) + "-cls-" + cls.id + "-" + i,
          name: cls.name + " " + i,
          stat: cls.stat,
          classId: cls.id,
          rankMax: 3
        });
      });
    });
    return out;
  }
  function clampInt(n, a, b) {
    n = n | 0;
    if (n < a) return a;
    if (n > b) return b;
    return n;
  }
  function skillTree(pre, a, b, c) {
    function nodes(branch, stat) {
      return [1, 2, 3].map(function (i) {
        return { id: pre + "-" + ["might", "guard", "command"][branch] + "-" + i, name: [a, b, c][branch] + " " + i, stat: stat, rankMax: 3 };
      });
    }
    return { might: nodes(0, "atk"), guard: nodes(1, "hp"), command: nodes(2, "atk") };
  }
  function getBuild(race) {
    ensure();
    return state.heroBuilds[race] ? JSON.parse(JSON.stringify(state.heroBuilds[race])) : null;
  }
  function saveBuild(race, build) {
    ensure();
    if (RACE_ORDER.indexOf(race) < 0 || !build) return null;
    var clean = { level: Math.max(1, build.level | 0), skills: {}, equipment: [] };
    var tree = TREES[race];
    var known = {};
    ["might", "guard", "command"].forEach(function (br) {
      (tree[br] || []).forEach(function (n) { known[n.id] = n; });
    });
    classNodes(race).forEach(function (n) { known[n.id] = n; });
    Object.keys(build.skills || {}).forEach(function (id) {
      if (!known[id]) return;
      var rk = build.skills[id] | 0;
      if (rk < 0) rk = 0;
      if (rk > 3) rk = 3;
      if (rk) clean.skills[id] = rk;
    });
    (build.equipment || []).slice(0, 6).forEach(function (it) {
      if (!it || !it.name) return;
      var rar = RARITY[it.rarity] ? it.rarity : "uncommon";
      clean.equipment.push({ id: it.id || it.name, name: String(it.name), rarity: rar, set: it.set || String(it.name).split(" ")[0] });
    });
    var sipAtk = 0;
    var sipHp = 0;
    if (build.sips) {
      sipAtk = build.sips.atk | 0;
      sipHp = build.sips.hp | 0;
    }
    if (sipAtk < 0) sipAtk = 0;
    if (sipHp < 0) sipHp = 0;
    if (sipAtk > 24) sipAtk = 24;
    if (sipHp > 80) sipHp = 80;
    clean.sips = { atk: sipAtk, hp: sipHp };
    clean.stats = {
      might: clampInt(build.stats && build.stats.might, 0, 40),
      guard: clampInt(build.stats && build.stats.guard, 0, 40),
      focus: clampInt(build.stats && build.stats.focus, 0, 40)
    };
    clean.classId = "";
    (CLASS_SPEC[race] || []).forEach(function (cls) {
      if (build.classId === cls.id) clean.classId = cls.id;
    });
    state.heroBuilds[race] = clean;
    persist();
    return getBuild(race);
  }
  function powerOf(race, build) {
    var atk = 0, hp = 0;
    var tree = TREES[race] || {};
    var known = {};
    ["might", "guard", "command"].forEach(function (br) {
      (tree[br] || []).forEach(function (n) { known[n.id] = n; });
    });
    classNodes(race).forEach(function (n) { known[n.id] = n; });
    var chosen = (build && build.classId) || "";
    Object.keys((build && build.skills) || {}).forEach(function (id) {
      var node = known[id];
      if (!node) return;
      if (node.classId && node.classId !== chosen) return;
      var rk = build.skills[id] | 0;
      if (node.stat === "hp") hp += 18 * rk;
      else atk += 3 * rk;
    });
    var sets = {};
    ((build && build.equipment) || []).forEach(function (it) {
      var mult = RARITY[it.rarity] || 1;
      atk += 4 * mult;
      hp += 20 * mult;
      var s = it.set || "none";
      sets[s] = (sets[s] || 0) + 1;
    });
    Object.keys(sets).forEach(function (name) {
      var n = sets[name];
      if (n >= 2) hp += 6;
      if (n >= 4) atk += 8;
      if (n >= 6) { atk += 10; hp += 10; }
    });
    var lvl = Math.max(0, ((build && build.level) | 0) - 1);
    var sips = (build && build.sips) || {};
    var sipAtk = sips.atk | 0;
    var sipHp = sips.hp | 0;
    if (sipAtk < 0) sipAtk = 0;
    if (sipHp < 0) sipHp = 0;
    if (sipAtk > 24) sipAtk = 24;
    if (sipHp > 80) sipHp = 80;
    var stats = (build && build.stats) || {};
    atk += clampInt(stats.might, 0, 40) * 2 + clampInt(stats.focus, 0, 40);
    hp += clampInt(stats.guard, 0, 40) * 8 + clampInt(stats.focus, 0, 40) * 4;
    if (build && build.classId) {
      var spec = null;
      (CLASS_SPEC[race] || []).forEach(function (cls) { if (cls.id === build.classId) spec = cls; });
      if (spec) {
        if (spec.stat === "hp") hp += 10;
        else atk += 3;
      }
    }
    return { atk: atk + lvl * 2 + sipAtk, hp: hp + lvl * 12 + sipHp, level: (build && build.level) || 1 };
  }
  function applyToUnit(u, race) {
    if (!u) return null;
    var use = race || (u.owner && u.owner.race);
    var build = getBuild(use);
    if (!build) return null;
    var pow = powerOf(use, build);
    if (u._campBase == null) u._campBase = { damage: u.baseDamage || u.damage || 0, hp: u.maxHp || u.hp || 0 };
    u.damage = u._campBase.damage + pow.atk;
    u.baseDamage = u.damage;
    u.maxHp = u._campBase.hp + pow.hp;
    u.hp = u.maxHp;
    u._campaignPower = pow;
    return pow;
  }
  function applyCarry(race) {
    var build = getBuild(race);
    if (!build) return;
    var L = live();
    if (!L) return;
    var p = playerOf(L);
    if (!p) return;
    var use = race || p.race;
    (L.units || []).forEach(function (u) {
      if (u && !u.isDead && u.owner === p && u.type === "hero") applyToUnit(u, use);
    });
  }

  function installHooks() {
    if (hooked) return;
    if (typeof startGame !== "function" || typeof _startGameAfterTerrain !== "function" || typeof update !== "function" || typeof checkEndGame !== "function" || typeof endMatch !== "function") return;
    hooked = true;
    var origAfter = _startGameAfterTerrain;
    _startGameAfterTerrain = function (raceKey) {
      var ret = origAfter.apply(this, arguments);
      try {
        if (active) beginActive();
        else applyCarry(raceKey);
      } catch (e) { console.error("[Campaign]", e); }
      if (!active) window.__legendPlanet = null;
      return ret;
    };
    var origUpdate = update;
    update = function (dt) {
      var ret = origUpdate.apply(this, arguments);
      try {
        if (active && !tracker) beginActive();
        if (active && tracker && !settled) {
          var L = live();
          if (L && typeof L.age === "number") tracker.age = L.age;
          else tracker.age += dt || 0;
          if (!L || !L.matchEnded) tick();
        }
      } catch (e) { console.error("[Campaign]", e); }
      return ret;
    };
    update._campaignHooked = true;
    var origCheck = checkEndGame;
    checkEndGame = function () {
      if (!active) return origCheck();
      var L = live();
      if (!L || L.matchEnded) return;
      if ((L.age || 0) < 3) return;
      var human = playerOf(L);
      if (!human) return;
      var left = (L.buildings || []).filter(function (b) { return b && !b.isDead && b.owner === human; });
      if (!left.length) endMatch("defeat");
    };
    var origEnd = endMatch;
    endMatch = function (result) {
      if (!active || settled) return origEnd(result);
      var evt = settle(result);
      try { origEnd(result); } catch (e) { console.error("[Campaign]", e); }
      if (window.__legendCampaignResult) {
        grantTokens(evt ? evt.tokensEarned : 0);
        window.__legendCampaignResult = null;
      }
      clearActive();
      if (evt) emit("missionComplete", evt);
    };
    if (typeof leaveMatch === "function") {
      var origLeave = leaveMatch;
      leaveMatch = function () {
        if (active) {
          settled = true;
          clearActive();
          settled = false;
        }
        return origLeave.apply(this, arguments);
      };
    }
    if (active && !tracker) beginActive();
  }
  var tries = 0;
  var hookTimer = setInterval(function () {
    try { installHooks(); } catch (e) { console.error("[Campaign]", e); }
    if (hooked || ++tries > 1500) clearInterval(hookTimer);
  }, 40);

  function completeFieldMission(missionId, difficulty, bonuses, heroDied) {
    if (disabled || !data) return null;
    if (active) return null;
    var m = getMission(missionId);
    if (!m) return null;
    if (DIFFS.indexOf(difficulty) < 0) difficulty = "normal";
    if (!isUnlocked(missionId)) return null;
    if (isCleared(missionId)) return null;
    bonuses = bonuses | 0;
    if (bonuses < 0) bonuses = 0;
    if (bonuses > 2) bonuses = 2;
    var evt = applyProgress(m, difficulty, "victory", bonuses, !!heroDied);
    grantTokens(evt.tokensEarned | 0);
    emit("missionComplete", evt);
    return evt;
  }

  api = {
    data: {
      load: load,
      getCampaign: getCampaign,
      getMission: getMission,
      getMissionByNumber: getMissionByNumber,
      allMissions: allMissions,
      loreId: loreId,
      difficulties: DIFFS.slice(),
      get errors() { return errors.slice(); },
      get disabled() { return disabled; }
    },
    progress: {
      getState: getState,
      isUnlocked: isUnlocked,
      isCleared: isCleared,
      missionStatus: missionStatus,
      loreUnlockedIds: loreUnlockedIds,
      isLoreUnlocked: isLoreUnlocked,
      resetRace: resetRace,
      exportState: exportState,
      importState: importState
    },
    hero: {
      trees: TREES,
      classes: CLASS_SPEC,
      classNodes: classNodes,
      rarities: Object.keys(RARITY),
      setBonusAt: [2, 4, 6],
      getBuild: getBuild,
      saveBuild: saveBuild,
      powerOf: powerOf,
      applyToUnit: applyToUnit
    },
    on: on,
    off: off,
    startMission: startMission,
    completeFieldMission: completeFieldMission,
    getActive: function () { return active ? JSON.parse(JSON.stringify(publishActive() || api.active)) : null; },
    getObjectiveView: getObjectiveView,
    previewTokens: previewTokens,
    active: null
  };
  function publishActive() {
    api.active = active ? {
      missionId: active.missionId,
      raceId: active.raceId,
      number: active.number,
      difficulty: active.difficulty,
      startedAt: active.startedAt
    } : null;
    return api.active;
  }
  window.LegendsCampaign = api;
  try { load(); } catch (e) { fail(e && e.message ? e.message : "load threw"); disabled = true; }
  if (!state) state = freshState();
})();
