/* Story abilities for the 16 campaign heroes, plus the 4 starters on the ground.
   Assumptions, because the canon file does not give numbers:
   - Reach on the ground is 8 paces. Dominion uses 160, the same reach as Morale.
   - A cone is 8 paces (140 in a match) and about 50 degrees.
   - A line is 10 paces (180 in a match) and narrow.
   - Heavy damage on the ground is 14 + level. In a match it is 2.2 times the hero's damage.
   - A stop is 3 seconds. A slow is 30% for 5 seconds. Fear pushes 6 paces (80 in a match).
   - A blink is 7 paces forward (90 in a match).
   - Heal amounts are the fractions named on the hero.
   - Nothing here gives Kruul a spoken line. Elena is not given a face. */
(function () {
  function hurtWorld(ctx, m, amount) {
    if (!m || !m.alive) return;
    m.hp -= amount;
    if (ctx.float) ctx.float(m, "-" + amount);
    if (m.hp <= 0 && ctx.kill) ctx.kill(m);
  }
  function castWorld(spec, ctx) {
    if (!spec || !ctx) return false;
    var kind = spec.kind;
    if (kind === "morale" || kind === "heal") {
      ctx.heal(kind === "morale" ? 0.2 : 0.25);
      ctx.buff(kind === "morale" ? 1.15 : 1.2, 8);
    } else if (kind === "cone") {
      ctx.eachCone(8, 0.55, function (m) {
        hurtWorld(ctx, m, 14 + (ctx.level || 1));
        ctx.slow(m, 5);
      });
    } else if (kind === "cadence") {
      ctx.buff(1.1, 6);
      ctx.haste(6);
      ctx.eachIn(8, function (m) { ctx.slow(m, 5); });
    } else if (kind === "ward") {
      ctx.heal(0.12);
      ctx.eachIn(6, function (m) { hurtWorld(ctx, m, 10 + (ctx.level || 1)); });
    } else if (kind === "jam" || kind === "halt") {
      ctx.eachIn(8, function (m) { ctx.halt(m, 3); });
    } else if (kind === "blink" || kind === "slip") {
      if (kind === "blink") ctx.blink(7);
      else ctx.deaggro();
      ctx.nextHit(2);
    } else if (kind === "mark") {
      ctx.buff(1.3, 8);
    } else if (kind === "shield") {
      ctx.heal(0.15);
      ctx.thorns(6, 0.7);
      ctx.eachCone(6, 0.8, function (m) { ctx.fear(m, 1.5); });
    } else if (kind === "pulse") {
      ctx.eachIn(8, function (m) {
        hurtWorld(ctx, m, 8 + (ctx.level || 1));
        ctx.slow(m, 4);
      });
      ctx.buff(1.1, 6);
    } else if (kind === "line") {
      ctx.eachCone(10, 0.28, function (m) {
        hurtWorld(ctx, m, 12 + (ctx.level || 1));
        ctx.halt(m, 2);
      });
    } else if (kind === "nova") {
      ctx.eachIn(8, function (m) { hurtWorld(ctx, m, 16 + (ctx.level || 1)); });
    } else if (kind === "thorns") {
      ctx.thorns(6, 0.7);
    } else if (kind === "fear") {
      ctx.eachIn(8, function (m) { ctx.fear(m, 1.5); });
    } else if (kind === "slam") {
      ctx.eachCone(6, 0.7, function (m) {
        hurtWorld(ctx, m, 12 + (ctx.level || 1));
        ctx.halt(m, 2);
      });
    } else if (kind === "lullaby") {
      ctx.heal(0.35);
      ctx.eachIn(8, function (m) { ctx.slow(m, 5); });
    } else if (kind === "frenzy") {
      ctx.buff(1.35, 8);
    } else return false;
    if (ctx.toast) {
      var extra = spec.line || "";
      if (spec.kind === "frenzy") extra = "";
      ctx.toast(extra ? spec.name + ". " + extra : spec.name);
    }
    return true;
  }

  function inCone(hero, u, reach, arc) {
    var dx = u.x - hero.x;
    var dy = u.y - hero.y;
    var d = Math.hypot(dx, dy);
    if (d > reach || d < 0.01) return false;
    var face = hero.target && !hero.target.isDead ? Math.atan2(hero.target.y - hero.y, hero.target.x - hero.x) : (hero.angle || 0);
    var ang = Math.atan2(dy, dx);
    var diff = Math.atan2(Math.sin(ang - face), Math.cos(ang - face));
    return Math.abs(diff) < arc;
  }
  function castMatch(hero) {
    if (!hero || !hero.campaignHeroId || !window.LegendsHeroes) return false;
    if (typeof units === "undefined" || typeof dist !== "function") return false;
    var spec = window.LegendsHeroes.abilityOf(hero.campaignHeroId);
    if (!spec) return false;
    var R = 160;
    function foes(fn) {
      units.forEach(function (u) {
        if (!u || u.isDead || u.owner === hero.owner) return;
        if (dist(u, hero) > R) return;
        fn(u);
      });
    }
    if (spec.kind === "heal" || spec.kind === "lullaby") {
      hero.hp = Math.min(hero.maxHp, hero.hp + Math.round(hero.maxHp * (spec.kind === "lullaby" ? 0.35 : 0.25)));
      units.forEach(function (u) {
        if (!u || u.isDead || u.owner !== hero.owner || dist(u, hero) > R) return;
        u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.25));
      });
    }
    if (spec.kind === "cone" || spec.kind === "line" || spec.kind === "slam" || spec.kind === "ward" || spec.kind === "nova" || spec.kind === "pulse") {
      var arc = spec.kind === "line" ? 0.3 : spec.kind === "nova" || spec.kind === "ward" || spec.kind === "pulse" ? Math.PI : 0.55;
      var reach = spec.kind === "line" ? 180 : R;
      var hit = Math.round((spec.damage || hero.damage || 30) * (spec.kind === "nova" || spec.kind === "cone" ? 2.2 : 1.4));
      units.forEach(function (u) {
        if (!u || u.isDead || u.owner === hero.owner) return;
        if (!inCone(hero, u, reach, arc) && !(spec.kind === "nova" || spec.kind === "ward" || spec.kind === "pulse")) return;
        if ((spec.kind === "nova" || spec.kind === "ward" || spec.kind === "pulse") && dist(u, hero) > R) return;
        u.hp -= hit;
        if (spec.kind === "line" || spec.kind === "slam" || spec.kind === "halt") u._malfunctioned = 2;
        if (spec.kind === "cone" || spec.kind === "pulse" || spec.kind === "lullaby") u._slowTimer = 5;
      });
    }
    if (spec.kind === "halt" || spec.kind === "jam") {
      foes(function (u) { u._malfunctioned = 3; u.target = null; });
    }
    if (spec.kind === "fear" || spec.kind === "shield") {
      foes(function (u) {
        var dx = u.x - hero.x;
        var dy = u.y - hero.y;
        var d = Math.hypot(dx, dy) || 1;
        u.x += dx / d * 80;
        u.y += dy / d * 80;
      });
    }
    if (spec.kind === "blink") {
      var face = hero.target && !hero.target.isDead ? Math.atan2(hero.target.y - hero.y, hero.target.x - hero.x) : (hero.angle || 0);
      hero.x += Math.cos(face) * 90;
      hero.y += Math.sin(face) * 90;
      hero._nextHit = 2;
    }
    if (spec.kind === "slip") {
      foes(function (u) { if (u.target === hero) u.target = null; });
      hero._nextHit = 2;
    }
    if (spec.kind === "mark" || spec.kind === "frenzy" || spec.kind === "cadence") {
      hero.damage = hero.baseDamage * (spec.kind === "frenzy" ? 1.35 : spec.kind === "mark" ? 1.3 : 1.1);
      hero._moraleTimer = 8;
    }
    if (spec.kind === "thorns" || spec.kind === "shield") {
      hero.shield = Math.round(hero.maxHp * 0.3);
      hero.abilityActive = 6;
    }
    try { if (typeof showMessage === "function") showMessage(hero.name + ": " + spec.name + "!", 2.2); } catch (e) {}
    hero._castFx = { kind: "morale", timer: 1.1, t0: (typeof gameTime === "number" ? gameTime : 0) };
    return true;
  }

  window.LegendsHeroAbilities = { castWorld: castWorld, castMatch: castMatch };
})();
