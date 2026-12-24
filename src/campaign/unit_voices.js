/* Unit and hero voices. The 305 clips and who says them come from the
   voice manifest. Human soldiers are born male or female once and keep
   that voice. Kruul is only the low pulse. The old embedded VOX bank
   does not play once this script is loaded. */
(function () {
  var ALIAS = {
    combat: { humans: "marine", creators: "mechbot", kami: "guardian", brugholi: "grunt" },
    special: { humans: "gunner", creators: "transformer", kami: "oracle", brugholi: "special" }
  };
  var HUMAN = { worker: 1, marine: 1, medic: 1, gunner: 1, bomber: 1, armoredcore: 1, sciencedrone: 1, spacewing: 1, battleship: 1 };
  var CANON = {
    "hero.hum.elena": "STARTER-humans",
    "hero.cre.general": "STARTER-creators",
    "hero.kam.zarael": "STARTER-kami",
    "hero.bru.kruul": "STARTER-brugholi",
    "hero.hum.mara": "H-U1",
    "hero.hum.sol": "H-U2",
    "hero.hum.pike": "H-U3",
    "hero.hum.oren": "H-U4",
    "hero.cre.chorus": "C-U1",
    "hero.cre.sable": "C-U2",
    "hero.cre.lumen": "C-U3",
    "hero.cre.door": "C-U4",
    "hero.kam.ysolde": "K-U1",
    "hero.kam.ness": "K-U2",
    "hero.kam.ilen": "K-U3",
    "hero.kam.lattice": "K-U4",
    "hero.bru.brakk": "B-U1",
    "hero.bru.vetch": "B-U2",
    "hero.bru.grath": "B-U3",
    "hero.bru.hale": "B-U4"
  };
  var enabled = true;
  var unlocked = false;
  var lastAt = -10000;
  var ctx = null;
  var master = null;
  var current = null;
  var raw = {};
  var decoded = {};
  var elements = {};
  var buckets = {};
  var debug = { lastPlayed: null, playCount: 0 };

  function manifest() { return window.LEGENDS_VOICE_MANIFEST || null; }
  function settings() {
    try {
      if (window.SFX && window.SFX.settings) return window.SFX.settings;
    } catch (e) {}
    try { return JSON.parse(localStorage.getItem("sfxSettings") || '{"vol":0.8,"mute":false}'); }
    catch (e2) { return { vol: 0.8, mute: false }; }
  }
  function volume() {
    var s = settings();
    if (!s || s.mute) return 0;
    var v = +s.vol;
    return isNaN(v) ? 0.8 : v;
  }
  function applyGain() {
    var v = volume();
    if (master) master.gain.value = v;
    if (current && current.audio) current.audio.volume = v;
  }
  function ensure() {
    if (!unlocked) return null;
    if (location.protocol === "file:") return null;
    if (ctx) return ctx;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { return null; }
    master = ctx.createGain();
    master.connect(ctx.destination);
    applyGain();
    return ctx;
  }
  function arm() {
    unlocked = true;
    try { if (ctx && ctx.state === "suspended") ctx.resume(); } catch (e) {}
  }
  ["pointerdown", "keydown", "touchstart", "click"].forEach(function (ev) {
    window.addEventListener(ev, arm, { passive: true, capture: true });
  });

  function index() {
    var m = manifest();
    if (!m || buckets.ready) return;
    buckets.ready = 1;
    buckets.hero = {};
    buckets.unit = {};
    (m.clips || []).forEach(function (c) {
      var rec = {
        clipId: c.clipId,
        file: c.file,
        index: c.index,
        gender: c.gender || null,
        characterId: c.characterId
      };
      if (c.campaignHeroId) {
        if (!buckets.hero[c.campaignHeroId]) buckets.hero[c.campaignHeroId] = [];
        buckets.hero[c.campaignHeroId].push(rec);
      } else {
        var g = c.gender || "";
        var key = c.gameRace + "|" + c.gameUnitKey + "|" + g;
        if (!buckets.unit[key]) buckets.unit[key] = [];
        buckets.unit[key].push(rec);
      }
    });
    Object.keys(buckets.hero).forEach(function (k) {
      buckets.hero[k].sort(function (a, b) { return a.index - b.index; });
    });
    Object.keys(buckets.unit).forEach(function (k) {
      buckets.unit[k].sort(function (a, b) { return a.index - b.index; });
    });
  }
  function raceOf(unit) { return unit && unit.owner && unit.owner.race; }
  function typeKey(unit) {
    var race = raceOf(unit);
    var t = unit && unit.type;
    if (ALIAS[t] && ALIAS[t][race]) return ALIAS[t][race];
    return t;
  }
  function heroId(unit) {
    if (!unit || unit.type !== "hero") return null;
    var id = unit.campaignHeroId || ("STARTER-" + raceOf(unit));
    return CANON[id] || id;
  }
  function resolveClips(unit) {
    index();
    if (!unit || unit.btype) return [];
    var hid = heroId(unit);
    if (hid && buckets.hero && buckets.hero[hid]) return buckets.hero[hid].slice();
    var race = raceOf(unit);
    var key = typeKey(unit);
    var gender = "";
    if (race === "humans" && HUMAN[key]) gender = unit.voiceGender || "";
    var list = buckets.unit && buckets.unit[race + "|" + key + "|" + gender];
    if (!list && gender) list = buckets.unit[race + "|" + key + "|"];
    return list ? list.slice() : [];
  }
  function assignGender(unit) {
    if (!unit || !unit.owner || unit.owner.race !== "humans" || unit.type === "hero") return unit;
    var key = typeKey(unit);
    if (!HUMAN[key]) return unit;
    if (unit.voiceGender === "female" || unit.voiceGender === "male") return unit;
    var synced = false;
    try { synced = !!(window.NET && window.NET.active); } catch (e) {}
    if (synced && unit.id) {
      var h = 0;
      var s = String(unit.id);
      for (var i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
      unit.voiceGender = (h & 1) ? "female" : "male";
    } else unit.voiceGender = Math.random() < 0.5 ? "female" : "male";
    return unit;
  }
  function urlOf(file) {
    try { return new URL(file, location.href).href; }
    catch (e) { return file; }
  }
  function preload(list) {
    list.forEach(function (c) {
      if (!c || !c.file || raw[c.clipId] || elements[c.clipId]) return;
      var url = urlOf(c.file);
      if (location.protocol === "file:" || !window.fetch) {
        try {
          var audio = new Audio();
          audio.preload = "auto";
          audio.src = url;
          elements[c.clipId] = audio;
        } catch (e) {}
        return;
      }
      raw[c.clipId] = "loading";
      fetch(url).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (buf) {
        if (!buf) { delete raw[c.clipId]; return; }
        raw[c.clipId] = buf;
      }).catch(function () { delete raw[c.clipId]; });
    });
  }
  function stopCurrent() {
    var prev = current;
    current = null;
    if (!prev) return;
    if (prev.src && ctx) {
      try {
        var now = ctx.currentTime;
        prev.gain.gain.cancelScheduledValues(now);
        prev.gain.gain.setValueAtTime(prev.gain.gain.value || 0.0001, now);
        prev.gain.gain.linearRampToValueAtTime(0.0001, now + 0.06);
        var src = prev.src;
        setTimeout(function () { try { src.stop(); } catch (e) {} }, 70);
      } catch (e2) { try { prev.src.stop(); } catch (e3) {} }
    } else if (prev.audio) {
      var audio = prev.audio;
      var v = audio.volume || 0;
      var step = 0;
      var timer = setInterval(function () {
        step += 1;
        try { audio.volume = Math.max(0, v * (1 - step / 3)); } catch (e) {}
        if (step >= 3) {
          clearInterval(timer);
          try { audio.pause(); } catch (e4) {}
        }
      }, 20);
    }
  }
  function playBuffer(c, buf) {
    var ac = ensure();
    if (!ac || !buf) return false;
    try {
      var src = ac.createBufferSource();
      var gain = ac.createGain();
      src.buffer = buf;
      gain.gain.value = volume();
      src.connect(gain);
      gain.connect(master);
      stopCurrent();
      current = { src: src, gain: gain };
      src.start();
      src.onended = function () { if (current && current.src === src) current = null; };
      return true;
    } catch (e) { return false; }
  }
  function playElement(c) {
    var url = urlOf(c.file);
    var audio = elements[c.clipId];
    if (!audio) {
      try { audio = new Audio(url); elements[c.clipId] = audio; }
      catch (e) { return; }
    }
    try {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = volume();
      stopCurrent();
      current = { audio: audio };
      var started = audio.play();
      if (started && started.catch) started.catch(function () {});
    } catch (e2) {}
  }
  function startClip(c) {
    if (location.protocol !== "file:" && raw[c.clipId] && raw[c.clipId] !== "loading" && ensure()) {
      var ac = ctx;
      if (decoded[c.clipId]) { playBuffer(c, decoded[c.clipId]); return; }
      ac.decodeAudioData(raw[c.clipId].slice(0)).then(function (buf) {
        decoded[c.clipId] = buf;
        playBuffer(c, buf);
      }).catch(function () { playElement(c); });
      return;
    }
    playElement(c);
  }
  function play(unit, kind) {
    try {
      if (!enabled || !unlocked || !unit || !unit.owner || !unit.owner.isPlayer || unit.btype) return;
      if (!volume()) return;
      var now = (window.performance && performance.now) ? performance.now() : Date.now();
      if (now - lastAt < 400) return;
      var list = resolveClips(unit);
      if (!list.length) return;
      preload(list);
      var idx = Math.floor(Math.random() * list.length);
      if (list.length > 1 && idx === unit._lastVoiceIdx) idx = (idx + 1) % list.length;
      unit._lastVoiceIdx = idx;
      var clip = list[idx];
      lastAt = now;
      debug.playCount += 1;
      debug.lastPlayed = { clipId: clip.clipId, file: clip.file, unitId: unit.id, kind: kind || "select", at: now };
      startClip(clip);
    } catch (e) {}
  }
  function setEnabled(b) { enabled = !!b; }
  var uiTries = 0;
  function bindUi() {
    var mute = document.getElementById("sfxm");
    var slider = document.getElementById("sfxv");
    if (!mute || !slider) {
      uiTries += 1;
      if (uiTries < 30) setTimeout(bindUi, 400);
      return;
    }
    mute.addEventListener("click", function () { setTimeout(applyGain, 0); });
    slider.addEventListener("input", applyGain);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindUi);
  else setTimeout(bindUi, 0);

  window.LegendsVoices = {
    play: play,
    resolveClips: resolveClips,
    setEnabled: setEnabled,
    assignGender: assignGender,
    noteGesture: arm,
    debug: debug
  };
})();
