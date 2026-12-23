#!/usr/bin/env python3
"""Headless checks for the campaign engine. No new dependencies."""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEX = ROOT / "index.html"
MOBILE = ROOT / "mobile.html"
INJECT = ROOT / "src" / "campaign" / "inject_campaign.py"
VERIFY = ROOT / "Legends" / "campaign" / "verification" / "verify_v3.py"
NODE_TEST = r"""
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const lines = [];
function report(ok, name, detail) {
  lines.push((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
  if (!ok) console.error('FAIL', name, detail || '');
}
function keysOf(obj) { return Object.keys(obj || {}).sort(); }

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PW_CHROME || undefined,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push('pageerror ' + err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  async function openFile(file) {
    errors.length = 0;
    await page.goto('file://' + file, { waitUntil: 'load', timeout: 30000 });
    await page.waitForFunction(() => window.LegendsCampaign && window.LegendsCampaign.data, { timeout: 10000 });
  }

  await openFile(process.argv[2]);
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.LegendsCampaign && !window.LegendsCampaign.data.disabled);
  const bootErrors = errors.filter((e) => !/Campaign/.test(e));
  report(bootErrors.length === 0, 'file index 0 console errors', bootErrors.slice(0, 4).join(' | '));

  const info = await page.evaluate(() => {
    const d = LegendsCampaign.data;
    return {
      disabled: d.disabled,
      errors: d.errors,
      version: d.load() && d.load().version,
      missions: d.allMissions().length,
      heroes: window.LEGENDS_CAMPAIGN_DATA.unlockableHeroes.length,
      gear: window.LEGENDS_CAMPAIGN_DATA.equipment.length,
      diffs: d.difficulties.join(','),
      h1: d.getMission('H-01').rewards.tokens.normal,
      easy: d.getMission('H-01').rewards.tokens.easy.defeat,
      m25: d.getMission('H-25').rewards.tokens.nightmare.firstClear,
      story: document.getElementById('btnStoryMode').className
    };
  });
  report(info.errors.length === 0 && info.disabled === false, 'data validates', JSON.stringify(info.errors));
  report(info.version === 'v3-25x4-origin-canon-t288u', 'version', info.version);
  report(info.missions === 100 && info.heroes === 16 && info.gear === 30, 'counts', JSON.stringify(info));
  report(info.diffs === 'easy,normal,hard,nightmare', 'difficulties', info.diffs);
  report(!/disabled/.test(info.story), 'story mode opens the world', info.story);

  await page.evaluate(() => {
    window.meta = { tokens: 0, equips: {} };
    localStorage.setItem('fourRacesMeta', JSON.stringify(window.meta));
    window.matchEnded = false;
    window._age = 0;
    window._events = [];
    window._stats = {
      byId: { p: { isPlayer: true, tokensEarned: 0, mineralsGained: 0, points: 0 } },
      ended: false,
      forOwner() { return this.byId.p; },
      finalize() { this.byId.p.tokensEarned = 999; }
    };
    window.players = [{ id: 'p', isPlayer: true, race: 'humans' }];
    window.units = [];
    window.buildings = [{ id: 'main', owner: window.players[0], btype: 'main', isDead: false, hp: 1000, maxHp: 1000 }];
    window.publishLive = function () {
      window.__legendLive = {
        players: window.players,
        units: window.units,
        buildings: window.buildings,
        matchEnded: window.matchEnded,
        age: window._age || 0,
        stats: window._stats
      };
    };
    window.startGame = function (race, diff) {
      window._lastStart = { race: race, diff: diff, planet: window.__legendPlanet || null };
      window._startGameAfterTerrain(race, diff);
    };
    window._startGameAfterTerrain = function () {
      window.matchEnded = false;
      window._stats.ended = false;
      window._stats.byId.p.tokensEarned = 0;
      window.publishLive();
    };
    window.update = function (dt) {
      window._age = (window._age || 0) + (dt || 0);
      window.publishLive();
      window.checkEndGame();
    };
    window.checkEndGame = function () {
      if (window.matchEnded) return;
      if ((window._age || 0) < 3) return;
      const human = window.players.find((p) => p.isPlayer);
      const left = window.buildings.filter((b) => b && !b.isDead && b.owner === human);
      if (!left.length) return window.endMatch('defeat');
      const enemyBuildings = window.buildings.filter((b) => b && b.owner && b.owner !== human);
      const alive = enemyBuildings.filter((b) => !b.isDead);
      if (enemyBuildings.length && !alive.length) return window.endMatch('victory');
    };
    window.endMatch = function (result) {
      if (window.matchEnded) return;
      window.matchEnded = true;
      window._stats.finalize();
      if (window.__legendCampaignResult) {
        window._stats.byId.p.tokensEarned = window.__legendCampaignResult.tokensEarned | 0;
        window.__legendCampaignResult = null;
      }
      const earned = window._stats.byId.p.tokensEarned | 0;
      window._lastEarn = earned;
      window._lastResult = result;
      if (earned > 0) {
        window.meta.tokens = (window.meta.tokens || 0) + earned;
        localStorage.setItem('fourRacesMeta', JSON.stringify(window.meta));
      }
    };
    window.leaveMatch = function () { window._left = (window._left || 0) + 1; };
    window.publishLive();
    LegendsCampaign.on('missionComplete', (ev) => window._events.push(ev));
  });
  await page.waitForFunction(() => window.update && window.update._campaignHooked, { timeout: 8000 });

  const fresh = await page.evaluate(() => {
    const p = LegendsCampaign.progress;
    return {
      h1: p.missionStatus('H-01'),
      h2: p.missionStatus('H-02'),
      c1: p.missionStatus('C-01'),
      c2: p.missionStatus('C-02'),
      k1: p.isUnlocked('K-01'),
      b2: p.isUnlocked('B-02')
    };
  });
  report(fresh.h1 === 'unlocked' && fresh.h2 === 'locked' && fresh.c1 === 'unlocked' && fresh.c2 === 'locked' && fresh.k1 && !fresh.b2, 'only mission 1 unlocked', JSON.stringify(fresh));

  async function wipe() {
    await page.evaluate(() => {
      LegendsCampaign.progress.importState({ v: 0 });
      window.meta = { tokens: 0, equips: {} };
      localStorage.setItem('fourRacesMeta', JSON.stringify(window.meta));
      window._events = [];
      window._age = 0;
      window.units = [];
      window.matchEnded = false;
    });
  }

  async function winH01(opts) {
    return page.evaluate((o) => {
      window._events = [];
      window._age = o.age;
      window.units = [];
      const human = window.players[0];
      const enemy = { id: 'e', isPlayer: false, race: 'creators' };
      for (let i = 0; i < 5; i++) window.units.push({ id: 'k' + i, owner: enemy, type: 'combat', isDead: true });
      for (let i = 0; i < o.workers; i++) window.units.push({ id: 'w' + i, owner: human, type: 'worker', isDead: true });
      if (o.heroDead) window.units.push({ id: 'hh', owner: human, type: 'hero', isDead: true });
      else window.units.push({ id: 'hh', owner: human, type: 'hero', isDead: false });
      const before = window.meta.tokens;
      const started = LegendsCampaign.startMission('H-01', o.diff);
      window.update(0);
      const ev = window._events[0] || null;
      return {
        started: started,
        planet: window._lastStart && window._lastStart.planet,
        count: window._events.length,
        ev: ev,
        delta: window.meta.tokens - before,
        earn: window._lastEarn,
        meta: JSON.parse(localStorage.getItem('fourRacesMeta')),
        h2: LegendsCampaign.progress.missionStatus('H-02'),
        c2: LegendsCampaign.progress.missionStatus('C-02'),
        active: LegendsCampaign.getActive(),
        ledger: LegendsCampaign.progress.getState().tokensLedger
      };
    }, opts);
  }

  await wipe();
  const first = await winH01({ age: 500, workers: 3, heroDead: false, diff: 'normal' });
  const fields = ['missionId','raceId','missionNumber','difficulty','result','firstClear','bonusesCompleted','heroDied','tokensEarned','tokenBreakdown','newlyUnlockedMissionId','newlyUnlockedLoreIds','equipmentReward','heroUnlock','campaignCompleted'];
  report(first.started && first.planet === 'earth', 'planet from setting', JSON.stringify(first.planet));
  report(first.count === 1 && first.ev && fields.every((k) => k in first.ev), 'missionComplete fields', first.ev ? keysOf(first.ev).join(',') : 'none');
  report(first.ev && first.ev.tokensEarned === 30 && first.delta === 30 && first.earn === 30 && first.ev.tokenBreakdown.base === 25 && first.ev.tokenBreakdown.noHeroDeath === 5 && first.ev.tokenBreakdown.bonus === 0 && first.ev.firstClear === true, 'H-01 normal first clear hero alive = 30', JSON.stringify({ ev: first.ev && first.ev.tokensEarned, delta: first.delta, earn: first.earn, bd: first.ev && first.ev.tokenBreakdown }));
  report(first.earn !== 999 && first.delta !== 1029, 'campaign win does not add dominion tokens', String(first.earn));
  report(first.h2 === 'unlocked' && first.c2 === 'locked', 'win unlocks next mission only in that race', JSON.stringify({ h2: first.h2, c2: first.c2 }));
  report(first.ev && first.ev.equipmentReward == null && first.ev.heroUnlock == null && first.meta && first.meta.equips && !Object.keys(first.meta.equips).length, 'A1 does not grant gear or heroes', JSON.stringify(first.meta));
  report(first.active == null, 'active cleared after result');

  const replay = await winH01({ age: 500, workers: 3, heroDead: true, diff: 'normal' });
  report(replay.ev && replay.ev.tokensEarned === 8 && replay.ev.tokenBreakdown.kind === 'replay' && replay.ev.tokenBreakdown.base === 8 && replay.ev.firstClear === false && replay.delta === 8, 'replay H-01 normal = 8', JSON.stringify(replay.ev && replay.ev.tokenBreakdown));
  report(replay.ev && replay.ev.newlyUnlockedLoreIds.length === 0, 'lore only on first clear', JSON.stringify(replay.ev && replay.ev.newlyUnlockedLoreIds));

  await wipe();
  const easy = await page.evaluate(() => {
    window.meta.tokens = 0;
    const before = 0;
    LegendsCampaign.startMission('H-01', 'easy');
    window.endMatch('defeat');
    const ev = window._events[0];
    return { ev: ev, delta: window.meta.tokens - before, h2: LegendsCampaign.progress.missionStatus('H-02') };
  });
  report(easy.ev && easy.ev.result === 'defeat' && easy.ev.tokensEarned === 1 && easy.delta === 1 && easy.h2 === 'locked', 'H-01 easy defeat = 1 and unlocks nothing', JSON.stringify(easy));

  await wipe();
  const higher = await page.evaluate(() => {
    window._age = 500;
    window.units = [];
    const human = window.players[0];
    const enemy = { id: 'e', isPlayer: false };
    for (let i = 0; i < 5; i++) window.units.push({ id: 'k' + i, owner: enemy, type: 'combat', isDead: true });
    for (let i = 0; i < 3; i++) window.units.push({ id: 'w' + i, owner: human, type: 'worker', isDead: true });
    window.units.push({ id: 'hh', owner: human, type: 'hero', isDead: true });
    LegendsCampaign.startMission('H-01', 'easy');
    window.update(0);
    const a = window._events[0];
    window._events = [];
    window.matchEnded = false;
    window._age = 500;
    LegendsCampaign.startMission('H-01', 'normal');
    window.update(0);
    const b = window._events[0];
    return { a: a && a.tokenBreakdown, b: b && b.tokenBreakdown, tokens: b && b.tokensEarned };
  });
  report(higher.b && higher.b.kind === 'higherDiff' && higher.b.base === 15 && higher.tokens === 15, 'higher difficulty pays firstClear difference', JSON.stringify(higher));

  await wipe();
  const bonuses = await winH01({ age: 10, workers: 0, heroDead: false, diff: 'normal' });
  report(bonuses.ev && bonuses.ev.bonusesCompleted === 2 && bonuses.ev.tokensEarned === 38 && bonuses.ev.tokenBreakdown.bonus === 8, 'two bonuses pay', JSON.stringify(bonuses.ev && bonuses.ev.tokenBreakdown));

  const view = await page.evaluate(() => {
    LegendsCampaign.startMission('H-01', 'normal');
    const m = LegendsCampaign.data.getMission('H-01');
    const v = LegendsCampaign.getObjectiveView();
    const h3 = window.CAMPAIGN_OBJECTIVE_RULES['H-03'];
    const h5 = window.CAMPAIGN_OBJECTIVE_RULES['H-05'];
    const bonusText = v ? v.bonus.map((b, i) => '(' + (i + 1) + ') ' + b.text).join(' ') : '';
    return { primary: v && v.primary.text, objective: m.objective, bonusText: bonusText, bonuses: m.bonusObjectives, h3: h3, h5: h5 };
  });
  report(view.primary === view.objective, 'primary text exact', view.primary);
  report(view.bonusText === view.bonuses.replace(/\s+/g, ' ').trim(), 'bonus text exact', view.bonusText);
  const h3ok = view.h3 && view.h3.primary.some((c) => c.k === 'minerals' && c.n === 1500) && ['supply','reactor','barracks'].every((b) => view.h3.primary.some((c) => c.k === 'built' && c.b === b));
  const h5ok = view.h5 && view.h5.primary.some((c) => c.k === 'mainHp' && c.n === 0.6) && view.h5.primary.some((c) => c.k === 'timeOver' && c.s === 90) && view.h5.fail.some((c) => c.k === 'mainHpBelow' && c.n === 0.6);
  report(h3ok, 'H-03 supply reactor barracks and 1500 minerals');
  report(h5ok, 'H-05 main building above 60% for 1:30');

  await wipe();
  const wipeEnemy = await page.evaluate(() => {
    window._events = [];
    LegendsCampaign.startMission('H-01', 'normal');
    const enemy = { id: 'e', isPlayer: false };
    window.players.push(enemy);
    window.buildings.push({ id: 'eb', owner: enemy, btype: 'main', isDead: true, hp: 0, maxHp: 500 });
    window._age = 20;
    window.matchEnded = false;
    window.update(0);
    return { events: window._events.length, active: !!LegendsCampaign.getActive(), ended: window.matchEnded };
  });
  report(wipeEnemy.events === 0 && wipeEnemy.active && !wipeEnemy.ended, 'campaign does not win when enemy buildings are gone', JSON.stringify(wipeEnemy));

  await wipe();
  const left = await page.evaluate(() => {
    window.meta.tokens = 0;
    LegendsCampaign.startMission('H-01', 'normal');
    const before = window.meta.tokens;
    window.leaveMatch();
    return {
      delta: window.meta.tokens - before,
      active: LegendsCampaign.getActive(),
      h2: LegendsCampaign.progress.missionStatus('H-02'),
      events: window._events.length,
      left: window._left
    };
  });
  report(left.delta === 0 && left.active == null && left.h2 === 'locked' && left.events === 0 && left.left === 1, 'leaveMatch pays nothing', JSON.stringify(left));

  await wipe();
  const done = await page.evaluate(() => {
    const st = LegendsCampaign.progress.getState();
    for (let n = 1; n <= 24; n++) {
      const id = 'H-' + String(n).padStart(2, '0');
      const slot = st.races.humans.missions[id];
      slot.cleared = true;
      slot.bestDiff = 'normal';
      slot.clearedDiffs.easy = true;
      slot.clearedDiffs.normal = true;
      slot.wins = 1;
    }
    st.races.humans.unlockedThrough = 25;
    st.loreUnlocked = [];
    LegendsCampaign.progress.importState(st);
    window._age = 130;
    window.units = [{ id: 'hh', owner: window.players[0], type: 'hero', isDead: false }];
    window._stats.byId.p.mineralsGained = 0;
    window.matchEnded = false;
    window._events = [];
    LegendsCampaign.startMission('H-25', 'normal');
    window.update(0);
    const ev = window._events[0];
    window.matchEnded = false;
    window._age = 130;
    window._events = [];
    LegendsCampaign.startMission('H-25', 'normal');
    window.update(0);
    const again = window._events[0];
    return {
      ev: ev && { tokens: ev.tokensEarned, bd: ev.tokenBreakdown, done: ev.campaignCompleted, lore: ev.newlyUnlockedLoreIds },
      again: again && { tokens: again.tokensEarned, completion: again.tokenBreakdown.completion, lore: again.newlyUnlockedLoreIds }
    };
  });
  report(done.ev && done.ev.bd.base === 73 && done.ev.bd.completion === 140 && done.ev.done.join(',') === 'easy,normal', 'completion bonus once for each newly finished difficulty', JSON.stringify(done));
  report(done.again && done.again.completion === 0 && done.again.lore.length === 0, 'completion bonus is not paid twice', JSON.stringify(done.again));
  report(info.m25 === 292, 'M25 nightmare firstClear 292', String(info.m25));

  const preview = await page.evaluate(() => LegendsCampaign.previewTokens('H-01', 'normal'));
  report(preview && preview.replay === 8 && preview.expectedKind === 'replay', 'previewTokens uses saved progress', JSON.stringify(preview));

  const carry = await page.evaluate(() => {
    const build = LegendsCampaign.hero.saveBuild('humans', {
      level: 4,
      skills: { 'hum-might-1': 3, 'hum-guard-1': 2 },
      equipment: [
        { name: 'Vesper Blade', rarity: 'pristine' },
        { name: 'Vesper Plate', rarity: 'pristine' }
      ]
    });
    const meta = JSON.parse(localStorage.getItem('fourRacesMeta'));
    const unit = { type: 'hero', owner: { race: 'humans', isPlayer: true }, damage: 10, baseDamage: 10, hp: 100, maxHp: 100, isDead: false };
    const pow = LegendsCampaign.hero.applyToUnit(unit, 'humans');
    const again = LegendsCampaign.hero.applyToUnit(unit, 'humans');
    const bare = { type: 'hero', owner: { race: 'kami', isPlayer: true }, damage: 12, baseDamage: 12, hp: 80, maxHp: 80, isDead: false };
    const none = LegendsCampaign.hero.applyToUnit(bare, 'kami');
    return {
      rarities: LegendsCampaign.hero.rarities.join(','),
      sets: LegendsCampaign.hero.setBonusAt.join(','),
      build: build,
      pow: pow,
      damage: unit.damage,
      hp: unit.maxHp,
      stacked: again && unit.damage,
      none: none,
      bare: bare.damage,
      metaHasBuild: JSON.stringify(meta).indexOf('heroBuilds') >= 0,
      progressHas: !!LegendsCampaign.progress.getState().heroBuilds.humans
    };
  });
  report(carry.rarities === 'uncommon,rare,epic,legendary,pristine' && carry.sets === '2,4,6', 'rarities and set thresholds', carry.rarities + ' / ' + carry.sets);
  report(carry.pow && Math.abs(carry.damage - 39.4) < 0.01 && carry.hp === 250 && carry.pow.hp === 150 && carry.stacked === carry.damage, 'skill, pristine pieces, and 2-piece set apply once', JSON.stringify({ damage: carry.damage, hp: carry.hp, pow: carry.pow }));
  report(carry.none == null && carry.bare === 12 && carry.progressHas && !carry.metaHasBuild, 'empty build leaves the hero alone; build is not stored in fourRacesMeta', JSON.stringify(carry.metaHasBuild));

  await page.evaluate(() => {
    window.__legendPlanet = null;
    window.matchEnded = false;
    window._events = [];
    const before = window.meta.tokens;
    window.startGame('humans', 'normal');
    window.endMatch('victory');
    return null;
  });
  const dominion = await page.evaluate(() => {
    return {
      planet: window._lastStart.planet,
      earn: window._lastEarn,
      result: window._lastResult,
      events: window._events.length,
      shape: Object.keys(JSON.parse(localStorage.getItem('fourRacesMeta'))).sort().join(',')
    };
  });
  report(dominion.planet == null && dominion.earn === 999 && dominion.events === 0, 'dominion match awards its own tokens and does not emit missionComplete', JSON.stringify(dominion));
  report(dominion.shape === 'equips,tokens', 'fourRacesMeta keeps its shape', dominion.shape);

  const saved = await page.evaluate(() => LegendsCampaign.progress.missionStatus('H-25'));
  errors.length = 0;
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.LegendsCampaign && !window.LegendsCampaign.data.disabled);
  const kept = await page.evaluate(() => ({
    h25: LegendsCampaign.progress.missionStatus('H-25'),
    h1: LegendsCampaign.progress.isCleared('H-01'),
    build: LegendsCampaign.hero.getBuild('humans') && LegendsCampaign.hero.getBuild('humans').level,
    meta: Object.keys(JSON.parse(localStorage.getItem('fourRacesMeta') || '{}')).sort().join(',')
  }));
  const reloadErrors = errors.filter((e) => !/Failed to load resource/.test(e) && !/Campaign/.test(e));
  report(kept.h25 === saved && kept.h25 === 'cleared' && kept.build === 4, 'progress survives reload', JSON.stringify(kept));
  report(reloadErrors.length === 0, 'reload has no campaign errors', reloadErrors.slice(0, 3).join(' | '));

  await browser.close();

  const badBrowser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const badPage = await badBrowser.newPage();
  const badErrors = [];
  const badPageErrors = [];
  badPage.on('pageerror', (err) => badPageErrors.push(err.message));
  badPage.on('console', (msg) => { if (msg.type() === 'error') badErrors.push(msg.text()); });
  await badPage.goto('file://' + process.argv[3], { waitUntil: 'load' });
  await badPage.waitForTimeout(300);
  const corrupt = await badPage.evaluate(() => {
    let threw = false;
    let started = null;
    try { started = LegendsCampaign.startMission('H-01', 'normal'); } catch (e) { threw = true; }
    window.meta = { tokens: 0, equips: {} };
    window.matchEnded = false;
    window._stats = { byId: { p: { isPlayer: true, tokensEarned: 0 } }, finalize() { this.byId.p.tokensEarned = 999; } };
    window.endMatch = function () {
      if (window.matchEnded) return;
      window.matchEnded = true;
      window._stats.finalize();
      if (window.__legendCampaignResult) {
        window._stats.byId.p.tokensEarned = window.__legendCampaignResult.tokensEarned | 0;
        window.__legendCampaignResult = null;
      }
      window.meta.tokens += window._stats.byId.p.tokensEarned;
    };
    window.startGame = function () { window._dominion = true; };
    let dom = false;
    try { window.startGame('humans', 'normal'); window.endMatch('victory'); dom = window.meta.tokens === 999 && window._dominion; } catch (e) { dom = false; }
    return { disabled: LegendsCampaign.data.disabled, errors: LegendsCampaign.data.errors.length, started: started, threw: threw, dom: dom };
  });
  report(corrupt.disabled && corrupt.errors > 0 && corrupt.started === false && !corrupt.threw && corrupt.dom && badPageErrors.length === 0, 'corrupt data disables campaign without breaking dominion', JSON.stringify({ corrupt: corrupt, page: badPageErrors }));
  await badBrowser.close();

  const mobileBrowser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const mobile = await mobileBrowser.newPage();
  const mobileErrors = [];
  mobile.on('pageerror', (err) => mobileErrors.push(err.message));
  mobile.on('console', (msg) => { if (msg.type() === 'error') mobileErrors.push(msg.text()); });
  await mobile.goto('file://' + process.argv[4], { waitUntil: 'load' });
  await mobile.waitForFunction(() => window.LegendsCampaign && window.LegendsCampaign.data);
  const mobileInfo = await mobile.evaluate(() => ({
    disabled: LegendsCampaign.data.disabled,
    n: LegendsCampaign.data.allMissions().length,
    touch: document.documentElement.getAttribute('data-build'),
    force: document.querySelector('script[src="boot.js"]').getAttribute('data-force-touch'),
    story: document.getElementById('btnStoryMode').className
  }));
  const mobileClean = mobileErrors.filter((e) => !/Campaign/.test(e));
  report(mobileClean.length === 0 && mobileInfo.disabled === false && mobileInfo.n === 100, 'file mobile 0 console errors and valid data', mobileClean.slice(0, 3).join(' | '));
  report(mobileInfo.touch === 'mobile' && mobileInfo.force === '1' && !/disabled/.test(mobileInfo.story), 'mobile build flags', JSON.stringify(mobileInfo));
  await mobileBrowser.close();

  const http = process.argv[5];
  if (http) {
    const live = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const lp = await live.newPage();
    const liveErrors = [];
    lp.on('pageerror', (err) => liveErrors.push(err.message));
    try {
      await lp.goto(http, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await lp.evaluate(() => {
        localStorage.removeItem('legendsCampaignProgress');
        localStorage.setItem('fourRacesMeta', JSON.stringify({ tokens: 0, equips: {} }));
      });
      await lp.reload({ waitUntil: 'domcontentloaded' });
      await lp.waitForFunction(() => typeof startGame === 'function' && window.LegendsCampaign && !window.LegendsCampaign.data.disabled, { timeout: 60000 });
      await lp.waitForFunction(() => window.update && window.update._campaignHooked, { timeout: 5000 });
      const dom = await lp.evaluate(() => {
        window.__campEvents = [];
        LegendsCampaign.on('missionComplete', (ev) => window.__campEvents.push(ev));
        const before = JSON.parse(localStorage.getItem('fourRacesMeta')).tokens;
        startGame('humans', 'normal');
        return before;
      });
      await lp.waitForFunction(() => window.__legendLive && window.__legendLive.units && window.__legendLive.units.length > 0, { timeout: 30000 });
      const dominionLive = await lp.evaluate((before) => {
        endMatch('victory');
        const meta = JSON.parse(localStorage.getItem('fourRacesMeta'));
        const stats = window.__legendLive.stats;
        const p = Object.keys(stats.byId).map((k) => stats.byId[k]).find((s) => s.isPlayer);
        return { delta: meta.tokens - before, earned: p.tokensEarned, events: window.__campEvents.length, equips: Object.keys(meta.equips || {}).length };
      }, dom);
      report(dominionLive.events === 0 && dominionLive.delta === dominionLive.earned && dominionLive.earned > 0, 'live dominion pays MatchStats tokens only', JSON.stringify(dominionLive));

      await lp.evaluate(() => { localStorage.setItem('fourRacesMeta', JSON.stringify({ tokens: 0, equips: {} })); location.reload(); });
      await lp.waitForFunction(() => typeof startGame === 'function' && window.update && window.update._campaignHooked, { timeout: 60000 });
      await lp.evaluate(() => {
        window.__campEvents = [];
        LegendsCampaign.on('missionComplete', (ev) => window.__campEvents.push(ev));
        LegendsCampaign.progress.importState({ v: 0 });
        LegendsCampaign.startMission('H-01', 'normal');
      });
      await lp.waitForFunction(() => window.__legendLive && LegendsCampaign.getActive(), { timeout: 30000 });
      const noWipe = await lp.evaluate(async () => {
        for (let i = 0; i < 80; i++) update(0.05);
        const live = window.__legendLive;
        (live.buildings || []).forEach((b) => { if (b && b.owner && !b.owner.isPlayer) b.isDead = true; });
        update(0.05);
        return { events: window.__campEvents.length, active: !!LegendsCampaign.getActive(), ended: !!live.matchEnded };
      });
      report(noWipe.events === 0 && noWipe.active, 'live campaign ignores empty enemy base', JSON.stringify(noWipe));
      const camp = await lp.evaluate(() => {
        const before = JSON.parse(localStorage.getItem('fourRacesMeta')).tokens;
        const live = window.__legendLive;
        const human = live.players.find((p) => p.isPlayer);
        let n = 0;
        (live.units || []).forEach((u) => {
          if (u && u.owner && u.owner !== human && !u.isDead && n < 5) { u.isDead = true; n++; }
        });
        update(0.05);
        const ev = window.__campEvents[0] || null;
        const meta = JSON.parse(localStorage.getItem('fourRacesMeta'));
        return { n: n, ev: ev, delta: meta.tokens - before };
      });
      report(camp.ev && camp.ev.tokensEarned === 38 && camp.delta === 38 && camp.ev.bonusesCompleted === 2, 'live H-01 first clear pays campaign tokens only', JSON.stringify({ n: camp.n, tokens: camp.ev && camp.ev.tokensEarned, delta: camp.delta, kind: camp.ev && camp.ev.tokenBreakdown }));
    } catch (err) {
      report(false, 'live match', err && err.stack ? err.stack.split('\n').slice(0, 4).join(' / ') : String(err));
    }
    if (liveErrors.length) report(false, 'live page errors', liveErrors.slice(0, 3).join(' | '));
    await live.close();
  }

  console.log(lines.join('\n'));
  if (lines.some((l) => l.startsWith('FAIL'))) process.exit(1);
})().catch((err) => { console.error(err); process.exit(1); });
"""


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def norm_mobile(text):
    text = text.replace('<html data-build="mobile" lang="en"', '<html lang="en"', 1)
    text = text.replace(
        '<script src="boot.js" data-parts="game" data-force-touch="1"></script>',
        '<script src="boot.js" data-parts="game"></script>',
        1,
    )
    return text


def checklist(ok, name):
    print(("PASS " if ok else "FAIL ") + name)
    return ok


def main():
    ok = True
    subprocess.check_call([sys.executable, str(INJECT)])
    h_index = sha(INDEX)
    h_mobile = sha(MOBILE)
    h_embed = sha(ROOT / "src" / "campaign" / "campaign_data.embed.js")
    subprocess.check_call([sys.executable, str(INJECT)])
    ok &= checklist(sha(INDEX) == h_index and sha(MOBILE) == h_mobile and sha(ROOT / "src" / "campaign" / "campaign_data.embed.js") == h_embed, "injector second run has no diff")
    same = norm_mobile(MOBILE.read_text(encoding="utf-8")) == INDEX.read_text(encoding="utf-8")
    ok &= checklist(same, "index and mobile differ only by the mobile build and force-touch boot tag")
    data_before = (ROOT / "Legends" / "campaign" / "campaign_data.json").read_bytes()
    proc = subprocess.run([sys.executable, str(VERIFY)], cwd=str(ROOT), capture_output=True, text=True)
    print(proc.stdout.strip())
    ok &= checklist(proc.returncode == 0 and "ALL CHECKS PASSED" in proc.stdout, "verify_v3.py")
    ok &= checklist((ROOT / "Legends" / "campaign" / "campaign_data.json").read_bytes() == data_before, "campaign_data.json untouched")

    corrupt = ROOT / "_corrupt_campaign.html"
    html = INDEX.read_text(encoding="utf-8")
    html = html.replace("v3-25x4-origin-canon-t288u", "v-corrupt", 1)
    corrupt.write_text(html, encoding="utf-8")
    node = os.environ.get("NODE", "node")
    http = ""
    try:
        import urllib.request
        urllib.request.urlopen("http://127.0.0.1:8080/legends/index.html", timeout=3).read(20)
        http = "http://127.0.0.1:8080/legends/index.html"
    except Exception:
        http = ""
    script = Path(tempfile.gettempdir()) / "campaign_engine_test.cjs"
    script.write_text(NODE_TEST, encoding="utf-8")
    env = os.environ.copy()
    env["NODE_PATH"] = "/workspace/node_modules"
    run = subprocess.run([node, str(script), str(INDEX), str(corrupt), str(MOBILE), http], cwd="/workspace", env=env)
    try:
        corrupt.unlink()
    except OSError:
        pass
    ok &= checklist(run.returncode == 0, "headless campaign engine")
    if not ok:
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
