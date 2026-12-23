/* Open-world objectives for the 100 campaign missions.
   The JSON still holds titles, lore, and token law.
   These rules are what you actually do on the ground. */
(function () {
  var BEATS = {
    1: { kind: "talk", station: "barracks", need: 1, guide: "barracks", text: "Report to the barracks in your habitat." },
    2: { kind: "kills", need: 4, guide: "monster", text: "Drop 4 hostiles on your own ground." },
    3: { kind: "chests", need: 1, guide: "chest", text: "Open 1 chest that is not locked." },
    4: { kind: "kills", need: 6, guide: "monster", text: "Drop 6 hostiles." },
    5: { kind: "level", need: 3, guide: "monster", text: "Reach level 3. Fight, or pay the barracks." },
    6: { kind: "regions", need: 2, guide: "region", text: "Set foot in 2 places in this sky." },
    7: { kind: "relics", need: 2, guide: "relic", text: "Pick up 2 relics." },
    8: { kind: "road", need: 4, guide: "road", text: "Kill 4 things on the roads." },
    9: { kind: "elites", need: 1, guide: "elite", text: "Put down 1 elite." },
    10: { kind: "camps", need: 1, guide: "camp", text: "Quiet 1 camp. Finish its tale." },
    11: { kind: "talk", station: "medbay", need: 1, guide: "medbay", text: "Speak with the med bay." },
    12: { kind: "kills", need: 10, guide: "monster", text: "Drop 10 hostiles." },
    13: { kind: "level", need: 6, guide: "monster", text: "Reach level 6." },
    14: { kind: "seal", need: 1, guide: "monster", text: "Reach level 8." },
    15: { kind: "chests", need: 3, guide: "chest", text: "Open 3 chests while this quest is yours." },
    16: { kind: "camps", need: 2, guide: "camp", text: "Quiet 2 camps." },
    17: { kind: "points", need: 1, guide: "barracks", text: "Spend a stat point or a skill point at the barracks." },
    18: { kind: "kills", need: 14, guide: "monster", text: "Drop 14 hostiles." },
    19: { kind: "elites", need: 2, guide: "elite", text: "Put down 2 elites." },
    20: { kind: "level", need: 9, guide: "monster", text: "Reach level 9." },
    21: { kind: "camps", need: 3, guide: "camp", text: "Quiet 3 camps." },
    22: { kind: "road", need: 8, guide: "road", text: "Kill 8 on the roads." },
    23: { kind: "relics", need: 5, guide: "relic", text: "Pick up 5 relics." },
    24: { kind: "regions", need: 4, guide: "region", text: "Set foot in 4 places." },
    25: { kind: "camps", need: 5, guide: "camp", text: "Quiet all 5 camps. The habitat vault is the last door." }
  };

  function scale(kind, need, diff) {
    if (kind === "talk" || kind === "class" || kind === "seal" || kind === "bandage") return 1;
    if (kind === "level") {
      var add = { easy: -1, normal: 0, hard: 1, nightmare: 2 }[diff] || 0;
      return Math.max(2, Math.min(20, (need || 1) + add));
    }
    var mult = { easy: 0.75, normal: 1, hard: 1.25, nightmare: 1.5 }[diff] || 1;
    var n = Math.max(1, Math.round((need || 1) * mult));
    if (kind === "camps") return Math.min(5, n);
    if (kind === "regions") return Math.min(6, n);
    return n;
  }

  function bonusesFor(kind, n) {
    var pool = [
      { kind: "class", need: 1, guide: "barracks", text: "Choose a class at the barracks." },
      { kind: "bandage", need: 1, guide: "medbay", text: "Carry a bandage from the med bay." },
      { kind: "regions", need: 2, guide: "region", text: "Set foot in two places." },
      { kind: "points", need: 1, guide: "barracks", text: "Spend a stat or a skill point." }
    ].filter(function (b) { return b.kind !== kind; });
    var a = pool[n % pool.length];
    var b = pool[(n + 1) % pool.length];
    if (a.kind === b.kind) b = pool[(n + 2) % pool.length];
    return [a, b];
  }

  function bodyFor(mission, beat) {
    var text = beat.text;
    if (mission.number === 14) {
      var race = mission.id.charAt(0);
      if (race === "H") {
        text = "Reach level 8. The ground south of Habitat One opens. The humans do not know what is under it until then.";
      } else if (race === "B") {
        text = "Reach level 8. You are already under Landfall. Hold the yard.";
      } else {
        text = "Reach level 8 on your own sky.";
      }
    }
    return mission.title + ". " + text;
  }

  function rule(mission, difficulty) {
    if (!mission) return null;
    var beat = BEATS[mission.number] || BEATS[1];
    var diff = difficulty || "normal";
    var kind = beat.kind;
    var need = scale(kind, beat.need, diff);
    var bonus = bonusesFor(kind, mission.number).map(function (b) {
      return {
        kind: b.kind,
        need: scale(b.kind, b.need, diff),
        guide: b.guide,
        text: b.text
      };
    });
    return {
      id: mission.id,
      number: mission.number,
      title: mission.title,
      kind: kind,
      need: need,
      station: beat.station || "",
      guide: beat.guide,
      text: bodyFor(mission, beat),
      bonus: bonus,
      difficulty: diff
    };
  }

  function have(ruleObj, snap) {
    if (!ruleObj || !snap) return 0;
    var k = ruleObj.kind;
    if (k === "talk") return snap.talks && snap.talks[ruleObj.station] ? 1 : 0;
    if (k === "kills") return snap.kills | 0;
    if (k === "elites") return snap.elites | 0;
    if (k === "chests") return snap.chests | 0;
    if (k === "relics") return snap.relics | 0;
    if (k === "road") return snap.road | 0;
    if (k === "level") return snap.level | 0;
    if (k === "camps") return snap.camps | 0;
    if (k === "regions") return snap.regions | 0;
    if (k === "points") return snap.points | 0;
    if (k === "class") return snap.classId ? 1 : 0;
    if (k === "bandage") return snap.bandage | 0;
    if (k === "seal") return snap.seal ? 1 : 0;
    return 0;
  }

  function parseLine(line) {
    var s = String(line == null ? "" : line);
    if (!s) return { type: "direction", text: "" };
    if (s.charAt(0) === "[") return { type: "direction", text: s, elena: /elena/i.test(s) };
    var idx = s.indexOf(":");
    if (idx > 0 && idx < 48) {
      var speaker = s.slice(0, idx).trim();
      var text = s.slice(idx + 1).trim();
      if (/^KRUUL\b/i.test(speaker)) {
        try { console.warn("Kruul has no dialogue"); } catch (e) {}
        return { type: "direction", text: s, elena: false };
      }
      if (/^ELENA\b/i.test(speaker)) {
        return { type: "elena", speaker: "ELENA (VO)", text: text, elena: true };
      }
      return { type: "say", speaker: speaker, text: text, elena: false };
    }
    return { type: "say", speaker: "", text: s, elena: false };
  }

  function portrait() {
    return '<svg viewBox="0 0 80 96" width="72" height="86" aria-hidden="true"><rect width="80" height="96" fill="#141820"/><ellipse cx="40" cy="28" rx="14" ry="16" fill="#1c2430"/><path d="M16 92 L22 46 Q40 36 58 46 L64 92Z" fill="#243040"/><path d="M24 40 Q40 48 56 40 L52 22 Q40 16 28 22Z" fill="#10161e"/></svg>';
  }

  function cross(mission) {
    var c = mission && mission.crossover;
    if (!c) return "";
    if (typeof c === "object") return c.name || c.event || "";
    var data = window.LEGENDS_CAMPAIGN_DATA || {};
    var events = data.crossoverEvents || [];
    for (var i = 0; i < events.length; i++) if (events[i].id === c) return events[i].name || c;
    return String(c);
  }

  function all() {
    var data = window.LEGENDS_CAMPAIGN_DATA;
    if (!data) return [];
    var out = [];
    (data.campaigns || []).forEach(function (camp) {
      (camp.missions || []).forEach(function (m) { out.push(rule(m, "normal")); });
    });
    return out;
  }

  window.LegendsField = { rule: rule, have: have, parseLine: parseLine, portrait: portrait, cross: cross, all: all };
})();
