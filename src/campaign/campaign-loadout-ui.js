/* Dominion hero view: the five pieces this person is wearing.
   Story Pack is the same wardrobe, on the ground. */
(function () {
  var COLOR = { uncommon: "#9ccc9c", rare: "#4fc3f7", epic: "#ab47bc", legendary: "#ffd54f", pristine: "#fff8e1" };
  var LABEL = { weapon: "Edge", armor: "Guard", relic: "Band", core: "Core", crown: "Crown" };

  function selectedId(race) {
    if (window.LegendsHeroes) return window.LegendsHeroes.getSelectedHero(race);
    return null;
  }
  function skirmish(race) {
    try {
      if (typeof meta !== "undefined" && meta.equips && meta.equips[race]) return meta.equips[race];
    } catch (e) {}
    return { weapon: "basic", armor: "basic" };
  }
  function heroBase(race) {
    var id = selectedId(race);
    var rec = window.LegendsHeroes && window.LegendsHeroes.get(id);
    if (rec && rec.field) return { damage: rec.field.damage, hp: rec.field.hp, range: rec.field.range, speed: rec.field.speed };
    try {
      var h = (typeof RACES !== "undefined") && RACES[race] && RACES[race].hero;
      if (h) return { damage: h.damage, hp: h.hp, range: h.range, speed: h.speed };
    } catch (e) {}
    return { damage: 30, hp: 300, range: 70, speed: 1.2 };
  }
  function render(race) {
    var view = document.getElementById("heroView");
    var EQ = window.LegendsEquipment;
    var INV = window.LegendsCampaignInventory;
    if (!view || !EQ || !INV || !race) return;
    var host = document.getElementById("campaignLoadout");
    if (!host) {
      host = document.createElement("div");
      host.id = "campaignLoadout";
      host.style.cssText = "width:100%;max-width:520px;margin:8px 0 12px;text-align:left";
      var grid = document.getElementById("equipGrid");
      if (grid && grid.parentNode) grid.parentNode.insertBefore(host, grid.nextSibling);
      else view.appendChild(host);
    }
    var heroId = selectedId(race);
    var loadout = INV.getHeroLoadout(heroId);
    var preview = EQ.computeLoadoutStats(heroBase(race), loadout, skirmish(race));
    var html = "<div style='color:#ffe082;font-weight:800;letter-spacing:.08em;font-size:.78rem'>Story wardrobe</div>";
    html += "<p style='color:#bbb;font-size:.78rem;margin:4px 0 8px'>Earned on the road. One edge, guard, band, core, and crown. Attack " +
      Math.round(preview.atk) + " (" + (preview.atkDelta >= 0 ? "+" : "") + Math.round(preview.atkDelta) +
      ") · health " + Math.round(preview.hp) + " (" + (preview.hpDelta >= 0 ? "+" : "") + Math.round(preview.hpDelta) + ")</p>";
    EQ.SLOTS.forEach(function (slot) {
      var it = loadout[slot];
      html += "<button type='button' data-clear-slot='" + slot + "' style='display:block;width:100%;min-height:44px;text-align:left;margin:4px 0;padding:8px 10px;border-radius:10px;border:1px solid #3a3a4a;background:#161622;color:#eee'>";
      html += "<b>" + LABEL[slot] + "</b> · " + (it ? it.name + " · " + it.rarity : "empty") + "</button>";
    });
    var groups = {};
    EQ.forRace(race).forEach(function (it) {
      if (!groups[it.slot]) groups[it.slot] = [];
      groups[it.slot].push(it);
    });
    EQ.SLOTS.forEach(function (slot) {
      (groups[slot] || []).forEach(function (it) {
        var owned = INV.isEquipmentOwned(it.id);
        var on = loadout[slot] && loadout[slot].id === it.id;
        var color = COLOR[it.rarity] || "#bbb";
        html += "<button type='button' data-wear='" + it.id + "' style='display:block;width:100%;min-height:44px;text-align:left;margin:4px 0;padding:8px 10px;border-radius:10px;border:1px solid #3a3a4a;background:#12121c;color:" + color + ";opacity:" + (owned ? "1" : ".55") + "'>";
        html += (on ? "Wearing · " : "") + it.name + " · " + it.rarity + (owned ? "" : " · Clear " + it.earnedAt) + "</button>";
      });
    });
    if (preview.perks.length) {
      html += "<p style='color:#aaa;font-size:.75rem'>" + preview.perks.join(" · ") + "</p>";
    }
    host.innerHTML = html;
    host.querySelectorAll("[data-wear]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-wear");
        var res = INV.equipItem(heroId, id);
        if (!res.ok && res.reason === "unowned") {
          var item = EQ.get(id);
          var text = (item ? item.name : "That piece") + " is still on the road. Clear " + (item ? item.earnedAt : "its quest") + ".";
          try { if (typeof showMessage === "function") showMessage(text, 3); } catch (e) {}
          return;
        }
        render(race);
      };
    });
    host.querySelectorAll("[data-clear-slot]").forEach(function (btn) {
      btn.onclick = function () {
        INV.unequipItem(heroId, btn.getAttribute("data-clear-slot"));
        render(race);
      };
    });
  }

  window.LegendsLoadout = { render: render };
})();
