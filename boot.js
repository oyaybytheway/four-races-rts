/* LEGENDS boot loader. One file for phone and desktop. */
(function () {
  var tag = document.currentScript;
  if (tag && tag.getAttribute("data-force-touch") === "1") window.__FORCE_TOUCH = true;

  var boot = document.getElementById("bootScreen");
  var label = document.getElementById("bootLabel");
  function say(t) {
    if (label) label.textContent = t;
  }
  function hideBoot() {
    if (boot) boot.style.display = "none";
  }
  function fail(msg) {
    say(msg);
    if (boot) boot.style.display = "flex";
    var go = function () {
      location.reload();
    };
    document.addEventListener("pointerup", go, { once: true });
    document.addEventListener("click", go, { once: true });
  }

  if (location.protocol === "file:") {
    say("Open the preview to play a match");
    hideBoot();
    return;
  }

  var folder = (tag && tag.getAttribute("data-parts")) || "game";
  var parts = [];
  for (var n = 0; n < 19; n++) {
    parts.push(folder + "/part-" + (n < 10 ? "0" : "") + n + ".js");
  }
  var threeParts = ["vendor/three-00.js", "vendor/three-01.js", "vendor/three-02.js"];

  function fetchText(url, tries) {
    tries = tries || 0;
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, 25000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .catch(function () {
        clearTimeout(timer);
        if (tries < 3) {
          say("Retrying…");
          return new Promise(function (res) {
            setTimeout(res, 400 * (tries + 1));
          }).then(function () {
            return fetchText(url, tries + 1);
          });
        }
        throw new Error(url);
      });
  }

  function run(code) {
    var s = document.createElement("script");
    s.text = code;
    document.body.appendChild(s);
  }

  function pull(list, done, prefix) {
    var i = 0;
    var acc = "";
    function next() {
      if (i >= list.length) {
        done(acc);
        return;
      }
      var url = list[i++];
      say(prefix + " " + i + "/" + list.length);
      fetchText(url)
        .then(function (t) {
          acc += t;
          next();
        })
        .catch(function () {
          fail("Couldn’t load the match — tap to retry");
        });
    }
    next();
  }

  say("Loading engine…");
  pull(threeParts, function (three) {
    try {
      run(three);
    } catch (e) {
      fail("Engine failed — tap to retry");
      return;
    }
    pull(
      parts,
      function (game) {
        say("Starting…");
        try {
          run(game);
        } catch (e) {
          fail("Start failed — tap to retry");
          return;
        }
        hideBoot();
      },
      "Loading LEGENDS"
    );
  }, "Loading engine");
})();
