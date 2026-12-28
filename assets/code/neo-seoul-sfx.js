/* ============================================================================
 *  NeoSeoulSFX — 네오 서울 리클레임 ULTRA 프로시저럴 사운드 엔진 (#005)
 *
 *  Web Audio 전용(외부 파일 0):
 *   · sfx — 펄스 라이플 사격 · 테슬라 아크 · 샷건 · 미사일 발사/폭발 · 냉동 빔 · 화염 ·
 *           적 피격/격파 · 치명타 · 플레이어 피격 · 대시 · 레벨업 · 카드 선택 · XP/자재/회복 ·
 *           주민 구출 · 건물 복구 · 보스 포효/격파 · 새벽(해 돋는 아르페지오) · 승리/전투불능
 *   · BGM — 구역별 4트랙(을지로 128 BPM · 한강 116 · 구로 132 · 남산 140) + 보스 모드 강화
 *
 *  POINT STUDIO 공용 에셋 — assets/code/neo-seoul-sfx.js
 * ========================================================================== */
window.NeoSeoulSFX = (function () {
  'use strict';
  var ac = null, master = null, sfxBus = null, musBus = null;
  var enabled = true, ready = false, noiseBuf = null;
  var musicOn = false, musicTheme = 0, musicBoss = false, musicStep = 0, musicNext = 0, musicAcc = 0;

  function now() { return ac ? ac.currentTime : 0; }
  function ok() { return ready && enabled && ac && ac.state !== 'closed'; }

  function init() {
    if (ac) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.7; master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
      musBus = ac.createGain(); musBus.gain.value = 0.42; musBus.connect(master);
      var len = Math.floor(ac.sampleRate * 1.2);
      noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      ready = true;
    } catch (e) { ready = false; }
  }
  function resume() {
    init();
    if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
  }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.value = enabled ? 0.7 : 0;
  }
  function isReady() { return ready; }
  function isEnabled() { return enabled; }

  function tone(type, f0, f1, dur, vol, t0, bus) {
    if (!ok()) return;
    try {
      var t = t0 === undefined || t0 === null ? now() : t0;
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(Math.max(20, f0), t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.15), t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus || sfxBus);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }
  function noise(dur, vol, ftype, f0, f1, q, t0, bus) {
    if (!ok()) return;
    try {
      var t = t0 === undefined || t0 === null ? now() : t0;
      var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      var fl = ac.createBiquadFilter(); fl.type = ftype || 'bandpass';
      fl.frequency.setValueAtTime(f0 || 1200, t);
      if (f1 && f1 !== f0) fl.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
      fl.Q.value = q === undefined ? 1 : q;
      var g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.2), t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(fl); fl.connect(g); g.connect(bus || sfxBus);
      s.start(t); s.stop(t + dur + 0.03);
    } catch (e) {}
  }

  // ---- SFX -----------------------------------------------------------------
  var lastShot = 0, lastHit = 0;
  function click() { tone('triangle', 880, 660, 0.06, 0.10); }
  function uiOpen() { tone('sine', 520, 780, 0.09, 0.09); tone('sine', 780, 1040, 0.1, 0.06, now() + 0.05); }
  function denied() { tone('square', 220, 160, 0.12, 0.10); tone('square', 180, 120, 0.14, 0.09, now() + 0.09); }
  function shoot() {
    var t = now();
    if (t - lastShot < 0.035) return; lastShot = t;
    tone('square', 980 + Math.random() * 80, 420, 0.07, 0.055);
    noise(0.04, 0.05, 'highpass', 3200, 1800, 0.8);
  }
  function shotgun() { noise(0.16, 0.20, 'lowpass', 2200, 300, 0.7); tone('sawtooth', 180, 60, 0.14, 0.14); }
  function tesla() {
    var t = now();
    tone('sawtooth', 1400, 300, 0.12, 0.07, t);
    noise(0.1, 0.1, 'bandpass', 4200, 2400, 2.2, t);
    tone('square', 2400, 900, 0.06, 0.035, t + 0.03);
  }
  function missile() { noise(0.3, 0.14, 'bandpass', 500, 1800, 1.6); tone('sawtooth', 160, 440, 0.26, 0.07); }
  function cryo() { tone('sine', 1800, 900, 0.2, 0.07); tone('sine', 2400, 1400, 0.18, 0.05, now() + 0.03); noise(0.2, 0.05, 'highpass', 5200, 3000, 1.2); }
  function hit() {
    var t = now();
    if (t - lastHit < 0.03) return; lastHit = t;
    noise(0.045, 0.07, 'bandpass', 1600 + Math.random() * 800, 600, 1.4);
  }
  function crit() { tone('triangle', 1320, 660, 0.09, 0.11); noise(0.05, 0.09, 'highpass', 3600, 2000, 1); }
  function enemyDie() {
    var t = now();
    noise(0.16, 0.16, 'lowpass', 1400, 200, 0.9, t);
    tone('square', 420, 90, 0.14, 0.09, t);
  }
  function explode(big) {
    var t = now(), d = big ? 0.5 : 0.3;
    noise(d, big ? 0.32 : 0.22, 'lowpass', big ? 900 : 1200, 60, 0.6, t);
    tone('sine', big ? 110 : 140, 32, d, big ? 0.28 : 0.18, t);
  }
  function hurt() {
    var t = now();
    tone('sawtooth', 300, 90, 0.22, 0.16, t); noise(0.16, 0.16, 'lowpass', 900, 300, 0.8, t);
  }
  function dash() { noise(0.16, 0.14, 'bandpass', 600, 2600, 1.1); tone('sine', 440, 880, 0.12, 0.07); }
  function levelUp() {
    var t = now(), seq = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var i = 0; i < seq.length; i++) { tone('triangle', seq[i], seq[i], 0.22, 0.11, t + i * 0.065); tone('square', seq[i] * 0.5, seq[i] * 0.5, 0.18, 0.04, t + i * 0.065); }
  }
  function pickCard() { var t = now(); tone('triangle', 660, 660, 0.08, 0.12, t); tone('triangle', 990, 990, 0.09, 0.12, t + 0.07); tone('triangle', 1320, 1320, 0.16, 0.12, t + 0.14); }
  function xp() { var t = now(); tone('sine', 1180 + Math.random() * 220, 1560, 0.05, 0.045, t); }
  function scrap() { var t = now(); tone('square', 760, 900, 0.04, 0.05, t); }
  function heal() { var t = now(); tone('sine', 520, 780, 0.16, 0.09, t); tone('sine', 780, 1040, 0.2, 0.07, t + 0.1); }
  function rescue() { var t = now(), seq = [659.25, 880, 1108.7, 1318.5]; for (var i = 0; i < seq.length; i++) tone('triangle', seq[i], seq[i], 0.2, 0.11, t + i * 0.07); noise(0.08, 0.07, 'highpass', 4000, 2000, 1, t); }
  function build() {
    var t = now();
    for (var i = 0; i < 3; i++) { noise(0.06, 0.16, 'lowpass', 700, 200, 1.2, t + i * 0.13); tone('square', 220, 160, 0.05, 0.08, t + i * 0.13); }
    var seq = [392, 523.25, 659.25, 783.99]; for (var j = 0; j < seq.length; j++) tone('triangle', seq[j], seq[j], 0.2, 0.10, t + 0.36 + j * 0.07);
  }
  function bossRoar() {
    var t = now();
    tone('sawtooth', 90, 44, 0.9, 0.24, t); tone('sawtooth', 132, 62, 0.85, 0.14, t + 0.05);
    noise(0.8, 0.20, 'lowpass', 500, 120, 1.2, t);
  }
  function bossDie() {
    var t = now();
    for (var i = 0; i < 4; i++) noise(0.3, 0.26, 'lowpass', 1100 - i * 200, 60, 0.7, t + i * 0.16);
    tone('sawtooth', 180, 34, 1.1, 0.2, t);
    var seq = [392, 523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var j = 0; j < seq.length; j++) tone('triangle', seq[j], seq[j], 0.34, 0.12, t + 0.55 + j * 0.085);
  }
  function dawn() {
    var t = now(), seq = [261.6, 329.6, 392, 523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < seq.length; i++) { tone('sine', seq[i], seq[i], 1.1, 0.09, t + i * 0.14); tone('triangle', seq[i] * 2, seq[i] * 2, 0.7, 0.035, t + i * 0.14 + 0.05); }
    noise(1.8, 0.06, 'highpass', 3000, 6000, 0.8, t);
  }
  function victory() {
    var t = now(), seq = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    var dur = [0.12, 0.12, 0.12, 0.16, 0.16, 0.24, 0.14, 0.16, 0.5], tt = t;
    for (var i = 0; i < seq.length; i++) { tone('square', seq[i], seq[i], dur[i], 0.09, tt); tone('triangle', seq[i], seq[i], dur[i], 0.11, tt); tt += dur[i] * 0.92; }
  }
  function fail() { var t = now(); tone('sawtooth', 330, 110, 0.7, 0.16, t); tone('sawtooth', 247, 82, 0.8, 0.14, t + 0.22); tone('sine', 82, 40, 1.0, 0.2, t + 0.44); }

  // ---- BGM (4구역 + 보스 모드) ------------------------------------------------
  var TRACKS = [
    { root: 110.0, bpm: 128, scale: [0, 3, 5, 7, 10, 12], bass: [0, 0, 3, 3, 5, 5, 3, 0], lead: [12, 15, 17, 19, 17, 15, 12, 10] },
    { root: 98.0,  bpm: 116, scale: [0, 2, 3, 7, 8, 10], bass: [0, 0, 2, 2, 3, 3, 2, 0], lead: [12, 14, 15, 19, 17, 15, 14, 12] },
    { root: 123.47, bpm: 132, scale: [0, 1, 5, 7, 8, 10], bass: [0, 0, 1, 1, 5, 5, 1, 0], lead: [12, 13, 17, 19, 20, 19, 17, 13] },
    { root: 146.83, bpm: 140, scale: [0, 3, 5, 6, 7, 10], bass: [0, 0, 3, 3, 5, 6, 5, 3], lead: [12, 15, 17, 18, 19, 22, 19, 17] }
  ];
  function setMusic(on, theme, boss) {
    if (on && !musicOn) { musicStep = 0; musicNext = 0; }
    musicOn = !!on; musicTheme = theme || 0; musicBoss = !!boss;
  }
  function musicTick() {
    if (!ok() || !musicOn) return;
    var tr = TRACKS[musicTheme % TRACKS.length];
    var bpm = tr.bpm + (musicBoss ? 14 : 0);
    var stepDur = 60 / bpm / 2; // 8분음표
    var t = now();
    if (musicNext < t - 0.5) musicNext = t + 0.02;
    var guard = 0;
    while (musicNext < t + 0.12 && guard < 8) {
      var t0 = musicNext, st = musicStep;
      var bar = Math.floor(st / 8) % 4;
      // 킥 (4박)
      if (st % 4 === 0) { tone('sine', 120, 42, 0.14, 0.20, t0, musBus); }
      // 스네어/햇
      if (st % 4 === 2) noise(0.06, musicBoss ? 0.10 : 0.07, 'bandpass', 1800, 1200, 1.2, t0, musBus);
      if (st % 2 === 1) noise(0.03, 0.03, 'highpass', 6000, 5000, 0.8, t0, musBus);
      // 베이스
      var bn = tr.bass[st % tr.bass.length];
      tone('sawtooth', tr.root * Math.pow(2, bn / 12) / 2, tr.root * Math.pow(2, bn / 12) / 2, stepDur * 1.5, 0.11, t0, musBus);
      // 리드 아르페지오 (한 옥타브 위)
      if (st % 1 === 0) {
        var ln = tr.lead[(st + bar * 2) % tr.lead.length];
        tone('square', tr.root * Math.pow(2, ln / 12), tr.root * Math.pow(2, ln / 12), stepDur * 0.9, musicBoss ? 0.035 : 0.028, t0, musBus);
      }
      // 패드 (4스텝마다)
      if (st % 8 === 0) tone('triangle', tr.root * Math.pow(2, (tr.scale[bar % tr.scale.length]) / 12), tr.root * Math.pow(2, (tr.scale[bar % tr.scale.length]) / 12), stepDur * 6, 0.05, t0, musBus);
      musicNext += stepDur; musicStep++;
      guard++;
    }
  }

  return {
    init: init, resume: resume, setEnabled: setEnabled, isReady: isReady, isEnabled: isEnabled,
    click: click, uiOpen: uiOpen, denied: denied,
    shoot: shoot, shotgun: shotgun, tesla: tesla, missile: missile, cryo: cryo,
    hit: hit, crit: crit, enemyDie: enemyDie, explode: explode,
    hurt: hurt, dash: dash, levelUp: levelUp, pickCard: pickCard, xp: xp, scrap: scrap,
    heal: heal, rescue: rescue, build: build, bossRoar: bossRoar, bossDie: bossDie,
    dawn: dawn, victory: victory, fail: fail,
    setMusic: setMusic, musicTick: musicTick
  };
})();
