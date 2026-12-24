import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "Legends/audio/voice_manifest.json"), "utf8"));

function boot(extra) {
  const listeners = {};
  const store = {};
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    clearInterval,
    setInterval,
    performance: { now: () => Date.now() },
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem(k, v) { store[k] = String(v); }
    },
    location: { protocol: "http:", href: "http://127.0.0.1:8080/legends/index.html" },
    document: { readyState: "complete", getElementById() { return null; }, addEventListener() {} },
    Audio: function Audio() { this.volume = 1; this.play = () => Promise.resolve(); this.pause = () => {}; },
    fetch: () => Promise.resolve({ ok: false })
  };
  sandbox.window = sandbox;
  sandbox.addEventListener = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); };
  sandbox.dispatch = (ev) => (listeners[ev] || []).forEach((fn) => fn());
  Object.assign(sandbox, extra || {});
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "src/campaign/voice_manifest.embed.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "src/campaign/unit_voices.js"), "utf8"), sandbox);
  sandbox.dispatch("pointerdown");
  return sandbox;
}

test("manifest is 52 characters and 305 clips, and every file is on disk", () => {
  assert.equal(manifest.characters.length, 52);
  assert.equal(manifest.clips.length, 305);
  const counts = { humans: 0, creators: 0, kami: 0, brugholi: 0 };
  manifest.clips.forEach((c) => {
    counts[c.gameRace] += 1;
    assert.equal(fs.existsSync(path.join(root, c.file)), true, c.file);
  });
  assert.deepEqual(counts, { humans: 115, creators: 60, kami: 60, brugholi: 70 });
  manifest.characters.forEach((ch) => {
    const mine = manifest.clips.filter((c) => c.characterId === ch.id);
    if (ch.randomGenderOnSpawn) {
      assert.equal(mine.filter((c) => c.gender === "female").length, 5, ch.id);
      assert.equal(mine.filter((c) => c.gender === "male").length, 5, ch.id);
    } else assert.equal(mine.length, 5, ch.id);
  });
});

test("resolve, no repeat, throttle, gender, heroes, Kruul, mute", () => {
  const s = boot();
  let t = 1000;
  s.performance.now = () => t;
  const V = s.LegendsVoices;
  const marine = { id: "m1", type: "marine", owner: { race: "humans", isPlayer: true }, voiceGender: "female", _lastVoiceIdx: -1 };
  const clips = V.resolveClips(marine);
  assert.equal(clips.length, 5);
  assert.ok(clips.every((c) => c.gender === "female"));
  V.play(marine, "select");
  const first = V.debug.lastPlayed.clipId;
  t += 100;
  V.play(marine, "command");
  assert.equal(V.debug.playCount, 1);
  t += 500;
  V.play(marine, "command");
  assert.equal(V.debug.playCount, 2);
  assert.notEqual(V.debug.lastPlayed.clipId, first);

  let female = 0;
  for (let i = 0; i < 200; i++) {
    const u = { id: "x" + i, type: "marine", owner: { race: "humans", isPlayer: true } };
    V.assignGender(u);
    assert.ok(u.voiceGender === "female" || u.voiceGender === "male");
    const kept = u.voiceGender;
    V.assignGender(u);
    assert.equal(u.voiceGender, kept);
    if (kept === "female") female += 1;
  }
  assert.ok(female >= 70 && female <= 130, "female " + female);

  const hero = { id: "h", type: "hero", owner: { race: "humans", isPlayer: true }, campaignHeroId: "H-U1" };
  assert.ok(V.resolveClips(hero).every((c) => c.clipId.startsWith("humans_mara_voss")));
  const mara = { id: "mara", type: "hero", owner: { race: "humans", isPlayer: true }, campaignHeroId: "hero.hum.mara" };
  assert.deepEqual(V.resolveClips(mara).map((c) => c.clipId), V.resolveClips(hero).map((c) => c.clipId));
  const kruul = { id: "k", type: "hero", owner: { race: "brugholi", isPlayer: true } };
  assert.ok(V.resolveClips(kruul).every((c) => c.clipId.startsWith("brugholi_kruul")));
  const enemy = { id: "e", type: "marine", owner: { race: "humans", isPlayer: false }, voiceGender: "male" };
  t += 500;
  const before = V.debug.playCount;
  V.play(enemy, "select");
  assert.equal(V.debug.playCount, before);

  const muted = boot();
  muted.localStorage.setItem("sfxSettings", JSON.stringify({ vol: 0.8, mute: true }));
  const unit = { id: "z", type: "grunt", owner: { race: "brugholi", isPlayer: true } };
  muted.LegendsVoices.play(unit, "select");
  assert.equal(muted.LegendsVoices.debug.playCount, 0);
  assert.equal(muted._lastVoice, undefined);
});
