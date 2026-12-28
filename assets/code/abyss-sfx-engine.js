/* ============================================================================
 *  AbyssSFX — 심해 액션 RPG 프로시저럴 사운드 엔진 (Web Audio API 전용)
 *  수중 저역 앰비언트 · 작살 발사/차지 · 약점 크리티컬 · PERFECT DODGE 슬로모 워프 ·
 *  보스 포효 · 심해 폭발 · 레벨업 아르페지오 · 격노 BGM
 *  POINT STUDIO 공용 에셋 (assets/code/abyss-sfx-engine.js)
 * ========================================================================== */
window.AbyssSFX = (function () {
  'use strict';

  var ac = null, master = null, sfxBus = null, musBus = null, ambBus = null;
  var enabled = true, ready = false;
  var noiseBuf = null;
  var chargeOsc = null, chargeOsc2 = null, chargeGain = null, chargeOn = false;
  var ambNodes = null;
  var musicOn = false, musicEnrage = false, musicAcc = 0, musicStep = 0, musicNext = 0;

  function now() { return ac ? ac.currentTime : 0; }

  function init() {
    if (ready) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.85; master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
      musBus = ac.createGain(); musBus.gain.value = 0.45; musBus.connect(master);
      ambBus = ac.createGain(); ambBus.gain.value = 0.0; ambBus.connect(master);
      // 2초 화이트노이즈 버퍼
      var len = ac.sampleRate * 2;
      noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      ready = true;
      startAmbient();
    } catch (e) { ready = false; }
  }

  function resume() {
    if (!ac) init();
    if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
  }
  function setEnabled(v) {
    enabled = !!v;
    if (master && ac) master.gain.setTargetAtTime(enabled ? 0.85 : 0, ac.currentTime, 0.02);
  }
  function isReady() { return ready; }
  function isEnabled() { return enabled; }

  // ---------- 기본 합성 헬퍼 ----------
  function tone(opts) {
    if (!ready || !enabled) return;
    try {
      var t0 = now() + (opts.delay || 0);
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = opts.type || 'sine';
      o.frequency.setValueAtTime(opts.f0, t0);
      if (opts.f1 != null) {
        if (opts.exp !== false) o.frequency.exponentialRampToValueAtTime(Math.max(1, opts.f1), t0 + opts.dur);
        else o.frequency.linearRampToValueAtTime(Math.max(1, opts.f1), t0 + opts.dur);
      }
      var v = opts.vol == null ? 0.2 : opts.vol;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t0 + (opts.attack == null ? 0.008 : opts.attack));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
      if (opts.vib) {
        var lfo = ac.createOscillator(), lg = ac.createGain();
        lfo.frequency.value = opts.vib; lg.gain.value = opts.vibAmt || 6;
        lfo.connect(lg); lg.connect(o.frequency); lfo.start(t0); lfo.stop(t0 + opts.dur + 0.05);
      }
      o.connect(g);
      if (opts.lp) { var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opts.lp; g.connect(f); f.connect(sfxBus); }
      else g.connect(sfxBus);
      o.start(t0); o.stop(t0 + opts.dur + 0.05);
    } catch (e) {}
  }

  function noise(opts) {
    if (!ready || !enabled || !noiseBuf) return;
    try {
      var t0 = now() + (opts.delay || 0);
      var src = ac.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      var f = ac.createBiquadFilter();
      f.type = opts.type || 'bandpass';
      f.frequency.setValueAtTime(opts.f0, t0);
      if (opts.f1 != null) f.frequency.exponentialRampToValueAtTime(Math.max(20, opts.f1), t0 + opts.dur);
      f.Q.value = opts.q == null ? 1 : opts.q;
      var g = ac.createGain();
      var v = opts.vol == null ? 0.2 : opts.vol;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t0 + (opts.attack == null ? 0.006 : opts.attack));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
      src.connect(f); f.connect(g); g.connect(sfxBus);
      src.start(t0); src.stop(t0 + opts.dur + 0.05);
    } catch (e) {}
  }

  // ---------- 수중 앰비언트 ----------
  function startAmbient() {
    if (!ready || ambNodes) return;
    try {
      var src = ac.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 190; lp.Q.value = 0.7;
      var g = ac.createGain(); g.gain.value = 0.5;
      var lfo = ac.createOscillator(), lg = ac.createGain();
      lfo.frequency.value = 0.11; lg.gain.value = 0.16; lfo.connect(lg); lg.connect(g.gain); lfo.start();
      var sub = ac.createOscillator(), sg = ac.createGain();
      sub.type = 'sine'; sub.frequency.value = 46; sg.gain.value = 0.14;
      var subLfo = ac.createOscillator(), slg = ac.createGain();
      subLfo.frequency.value = 0.07; slg.gain.value = 0.08; subLfo.connect(slg); slg.connect(sg.gain); subLfo.start();
      src.connect(lp); lp.connect(g); g.connect(ambBus);
      sub.connect(sg); sg.connect(ambBus);
      src.start(); sub.start();
      ambBus.gain.setTargetAtTime(0.5, ac.currentTime, 1.2);
      ambNodes = { src: src, g: g, sub: sub };
    } catch (e) {}
  }

  // ---------- 효과음 ----------
  var sfx = {
    fire: function () {
      noise({ type: 'highpass', f0: 900, f1: 2600, dur: 0.13, vol: 0.16, q: 0.8 });
      tone({ type: 'sine', f0: 300, f1: 110, dur: 0.14, vol: 0.22 });
      tone({ type: 'triangle', f0: 760, f1: 240, dur: 0.08, vol: 0.08 });
    },
    chargeShot: function (lvl) {
      var k = lvl >= 2 ? 1 : 0.72;
      noise({ type: 'highpass', f0: 700, f1: 4200, dur: 0.22, vol: 0.2 * k });
      tone({ type: 'sine', f0: 520 * k, f1: 90, dur: 0.28, vol: 0.3 });
      tone({ type: 'square', f0: 1300, f1: 500, dur: 0.1, vol: 0.07 });
      if (lvl >= 2) tone({ type: 'sine', f0: 1560, f1: 780, dur: 0.25, vol: 0.08 });
    },
    chargeStart: function () {
      if (!ready || !enabled || chargeOn) return;
      try {
        chargeOsc = ac.createOscillator(); chargeOsc2 = ac.createOscillator();
        chargeGain = ac.createGain();
        chargeOsc.type = 'sawtooth'; chargeOsc2.type = 'sine';
        chargeOsc.frequency.value = 160; chargeOsc2.frequency.value = 320;
        var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200;
        chargeGain.gain.setValueAtTime(0.0001, ac.currentTime);
        chargeGain.gain.exponentialRampToValueAtTime(0.055, ac.currentTime + 0.06);
        chargeOsc.connect(f); chargeOsc2.connect(f); f.connect(chargeGain); chargeGain.connect(sfxBus);
        chargeOsc.start(); chargeOsc2.start();
        chargeOn = true;
      } catch (e) {}
    },
    chargeSet: function (p) {
      if (!chargeOn || !chargeOsc) return;
      try {
        var f = 160 + p * 620;
        chargeOsc.frequency.setTargetAtTime(f, ac.currentTime, 0.03);
        chargeOsc2.frequency.setTargetAtTime(f * 2.01, ac.currentTime, 0.03);
      } catch (e) {}
    },
    chargeStop: function () {
      if (!chargeOn) return;
      try {
        var t = ac.currentTime;
        if (chargeGain) chargeGain.gain.setTargetAtTime(0.0001, t, 0.02);
        if (chargeOsc) chargeOsc.stop(t + 0.09);
        if (chargeOsc2) chargeOsc2.stop(t + 0.09);
      } catch (e) {}
      chargeOn = false; chargeOsc = null; chargeOsc2 = null; chargeGain = null;
    },
    crit: function () {
      noise({ type: 'bandpass', f0: 2400, f1: 900, dur: 0.07, vol: 0.24, q: 2 });
      tone({ type: 'square', f0: 1900, f1: 520, dur: 0.08, vol: 0.11 });
      tone({ type: 'sine', f0: 2600, f1: 1400, dur: 0.12, vol: 0.06 });
    },
    hit: function () {
      noise({ type: 'lowpass', f0: 700, f1: 180, dur: 0.07, vol: 0.14 });
      tone({ type: 'sine', f0: 130, f1: 62, dur: 0.08, vol: 0.16 });
    },
    dash: function () {
      noise({ type: 'bandpass', f0: 420, f1: 2100, dur: 0.16, vol: 0.22, q: 1.1 });
      tone({ type: 'sine', f0: 240, f1: 520, dur: 0.12, vol: 0.07 });
    },
    perfectDodge: function () {
      // 슬로모 워프: 하강 글라이드 + 역방향 스웰 + 종소리
      tone({ type: 'sine', f0: 980, f1: 180, dur: 0.5, vol: 0.26, exp: true });
      tone({ type: 'triangle', f0: 490, f1: 90, dur: 0.55, vol: 0.14 });
      tone({ type: 'sine', f0: 220, f1: 1320, dur: 0.3, vol: 0.1 });
      tone({ type: 'sine', f0: 1760, dur: 0.5, vol: 0.09, delay: 0.16 });
      noise({ type: 'bandpass', f0: 1500, f1: 220, dur: 0.42, vol: 0.16, q: 0.9 });
    },
    bossRoar: function (id) {
      var base = id === 'leviathan' ? 58 : id === 'kraken' ? 68 : 78;
      tone({ type: 'sawtooth', f0: base * 1.25, f1: base * 0.72, dur: 0.75, vol: 0.2, lp: 320, vib: 9, vibAmt: 7 });
      tone({ type: 'sine', f0: base, f1: base * 0.6, dur: 0.85, vol: 0.18 });
      noise({ type: 'lowpass', f0: 380, f1: 140, dur: 0.8, vol: 0.18 });
    },
    bossPhase: function () {
      tone({ type: 'sawtooth', f0: 420, f1: 60, dur: 0.7, vol: 0.22, lp: 800 });
      tone({ type: 'square', f0: 880, dur: 0.09, vol: 0.1, delay: 0.05 });
      tone({ type: 'square', f0: 660, dur: 0.09, vol: 0.1, delay: 0.2 });
      tone({ type: 'square', f0: 440, dur: 0.16, vol: 0.12, delay: 0.35 });
      noise({ type: 'lowpass', f0: 900, f1: 100, dur: 0.9, vol: 0.2 });
    },
    explosion: function () {
      noise({ type: 'lowpass', f0: 620, f1: 55, dur: 1.0, vol: 0.4, q: 0.8 });
      tone({ type: 'sine', f0: 74, f1: 24, dur: 1.0, vol: 0.34 });
      tone({ type: 'sawtooth', f0: 220, f1: 40, dur: 0.45, vol: 0.12, lp: 500 });
    },
    ult: function () {
      tone({ type: 'sawtooth', f0: 90, f1: 720, dur: 0.3, vol: 0.16, lp: 900 });
      noise({ type: 'bandpass', f0: 300, f1: 3800, dur: 0.3, vol: 0.2, q: 1.4 });
      sfx.explosion();
      tone({ type: 'sine', f0: 1320, f1: 330, dur: 0.5, vol: 0.12 });
    },
    orb: function () { tone({ type: 'square', f0: 640, f1: 300, dur: 0.07, vol: 0.05, lp: 1500 }); },
    wave: function () {
      noise({ type: 'lowpass', f0: 240, f1: 70, dur: 0.55, vol: 0.26 });
      tone({ type: 'sine', f0: 96, f1: 40, dur: 0.5, vol: 0.2 });
    },
    slam: function () {
      noise({ type: 'lowpass', f0: 900, f1: 90, dur: 0.26, vol: 0.3 });
      tone({ type: 'sine', f0: 110, f1: 38, dur: 0.3, vol: 0.28 });
    },
    ink: function () {
      noise({ type: 'lowpass', f0: 420, f1: 120, dur: 0.32, vol: 0.2 });
      tone({ type: 'sine', f0: 180, f1: 70, dur: 0.24, vol: 0.1 });
    },
    hurt: function () {
      tone({ type: 'sawtooth', f0: 260, f1: 70, dur: 0.22, vol: 0.2, lp: 700 });
      noise({ type: 'lowpass', f0: 600, f1: 120, dur: 0.18, vol: 0.2 });
    },
    levelUp: function () {
      var notes = [523, 659, 784, 1047, 1319];
      for (var i = 0; i < notes.length; i++) tone({ type: 'triangle', f0: notes[i], dur: 0.3, vol: 0.16, delay: i * 0.075 });
      tone({ type: 'sine', f0: 2093, dur: 0.5, vol: 0.07, delay: 0.36 });
    },
    relicPick: function () {
      tone({ type: 'triangle', f0: 587, dur: 0.28, vol: 0.14 });
      tone({ type: 'triangle', f0: 880, dur: 0.34, vol: 0.14, delay: 0.08 });
      tone({ type: 'sine', f0: 1175, dur: 0.5, vol: 0.1, delay: 0.16 });
    },
    buy: function () {
      tone({ type: 'square', f0: 698, dur: 0.07, vol: 0.08 });
      tone({ type: 'square', f0: 1047, dur: 0.14, vol: 0.09, delay: 0.07 });
      noise({ type: 'highpass', f0: 3000, dur: 0.1, vol: 0.06 });
    },
    deny: function () { tone({ type: 'square', f0: 150, f1: 110, dur: 0.16, vol: 0.1, lp: 600 }); },
    click: function () { tone({ type: 'sine', f0: 620, f1: 480, dur: 0.05, vol: 0.07 }); },
    victory: function () {
      var seq = [392, 523, 659, 784, 1047, 784, 1047, 1319];
      for (var i = 0; i < seq.length; i++) tone({ type: 'triangle', f0: seq[i], dur: 0.34, vol: 0.15, delay: i * 0.11 });
      noise({ type: 'highpass', f0: 4000, dur: 0.6, vol: 0.05, delay: 0.5 });
    },
    defeat: function () {
      var seq = [392, 330, 262, 196];
      for (var i = 0; i < seq.length; i++) tone({ type: 'sawtooth', f0: seq[i], dur: 0.4, vol: 0.12, delay: i * 0.16, lp: 700 });
    },
    restore: function () {
      var seq = [523, 784, 1047, 1319, 1568];
      for (var i = 0; i < seq.length; i++) tone({ type: 'sine', f0: seq[i], dur: 0.6, vol: 0.1, delay: i * 0.13 });
      noise({ type: 'bandpass', f0: 2500, f1: 5000, dur: 0.9, vol: 0.05, q: 0.8, delay: 0.2 });
    },
    splash: function () { noise({ type: 'bandpass', f0: 1200, f1: 600, dur: 0.2, vol: 0.1, q: 0.8 }); }
  };

  // ---------- BGM (심해 격노 펄스) ----------
  function setMusic(on, enrage) {
    musicOn = !!on; musicEnrage = !!enrage;
    if (musicOn && !musicNext) musicNext = now() + 0.1;
  }
  function musicTick(dt) {
    if (!ready || !enabled || !musicOn || !ac) return;
    var bpm = musicEnrage ? 132 : 96;
    var stepDur = 60 / bpm / 2;
    if (now() < musicNext) return;
    if (!musicNext || musicNext < now() - 0.5) musicNext = now();
    var t0 = musicNext;
    // D 단조 베이스 라인 16스텝
    var bassN = [73.4, 73.4, 87.3, 73.4, 82.4, 73.4, 98.0, 87.3, 73.4, 73.4, 87.3, 110.0, 98.0, 87.3, 82.4, 65.4];
    var n = bassN[musicStep % 16];
    try {
      var o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = n;
      f.type = 'lowpass'; f.frequency.value = musicEnrage ? 520 : 300;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(musicEnrage ? 0.14 : 0.1, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + stepDur * 0.95);
      o.connect(f); f.connect(g); g.connect(musBus);
      o.start(t0); o.stop(t0 + stepDur);
      if (musicStep % 4 === 0) {
        var o2 = ac.createOscillator(), g2 = ac.createGain();
        o2.type = 'sine'; o2.frequency.value = n * 4;
        g2.gain.setValueAtTime(0.0001, t0);
        g2.gain.exponentialRampToValueAtTime(musicEnrage ? 0.07 : 0.045, t0 + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.0001, t0 + stepDur * 1.6);
        o2.connect(g2); g2.connect(musBus);
        o2.start(t0); o2.stop(t0 + stepDur * 1.7);
      }
      if (musicEnrage && musicStep % 2 === 1) {
        var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
        var hf = ac.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 5000;
        var hg = ac.createGain();
        hg.gain.setValueAtTime(0.0001, t0); hg.gain.exponentialRampToValueAtTime(0.045, t0 + 0.004);
        hg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
        s.connect(hf); hf.connect(hg); hg.connect(musBus);
        s.start(t0); s.stop(t0 + 0.06);
      }
    } catch (e) {}
    musicStep++;
    musicNext = t0 + stepDur;
  }

  return {
    init: init, resume: resume, setEnabled: setEnabled, isReady: isReady, isEnabled: isEnabled,
    sfx: sfx, setMusic: setMusic, musicTick: musicTick
  };
})();
