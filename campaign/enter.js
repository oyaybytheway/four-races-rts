/* Story Mode door. Also starts a campaign battle when index.html?campaign=H-01 */
(function () {
  var btn = document.getElementById("btnStoryMode");
  if (btn) {
    btn.classList.remove("disabled");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      window.location.href = "campaign.html";
    }, true);
  }
  var params;
  try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
  var id = params.get("campaign");
  if (!id) return;
  var n = 0;
  var timer = window.setInterval(function () {
    n += 1;
    if (n > 500) {
      window.clearInterval(timer);
      return;
    }
    if (!window.LegendsCampaign || window.LegendsCampaign.data.disabled) return;
    if (typeof window.startGame !== "function") return;
    window.clearInterval(timer);
    var diff = params.get("diff") || "normal";
    if (!window.LegendsCampaign.progress.isUnlocked(id)) return;
    window.LegendsCampaign.startMission(id, diff);
  }, 50);
})();
