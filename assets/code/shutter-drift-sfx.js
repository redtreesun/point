/* ============================================================================
 *  ShutterSFX — 셔터 드리프트: 노을의 랠리 ULTRA 프로시저럴 사운드 엔진
 *  (Web Audio API 전용 · 외부 오디오 파일 0개)
 *
 *   · 엔진 RPM 비례 사운드 (setEngine(rpm, load) — 톱니 2겹 + 로우패스 + LFO)
 *   · 타이어 스키드 노이즈 (setSkid(0..1) — 밴드패스 화이트노이즈 루프)
 *   · 기계식 셔터 "찰칵!" (shutter) · 플래시 충전 "삐이~" (chargeUp)
 *   · 니트로 "부우웅!" (nitro) · PERFECT 촬영 상승 아르페지오 (perfect)
 *   · 카운트다운 비프 · 완주 팬파레 · 코인 · 구매 · 해금 · 경고음
 *   · 4개 지역 신스웨이브 랠리 BGM (musicTick(dt), setMusic(on, theme))
 *
 *  POINT STUDIO 공용 에셋 — assets/code/shutter-drift-sfx.js
 * ========================================================================== */
window.ShutterSFX = (function () {
  'use strict';

  var ac = null, master = null, sfxBus = null, musBus = null, engBus = null;
  var enabled = true, ready = false, noiseBuf = null;
  var eng = { on: false, o1: null, o2: null, o3: null, g: null, f: null, lfo: null, lfoG: null };
  var skid = { on: false, src: null, g: null, f: null };
  var musicOn = false, musicTheme = 0, musicAcc = 0, musicStep = 0, musicNext = 0, musicTempo = 112;

  function now() { return ac ? ac.currentTime : 0; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function init() {
    if (ready) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.82; master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
      musBus = ac.createGain(); musBus.gain.value = 0.36; musBus.connect(master);
      engBus = ac.createGain(); engBus.gain.value = 0.5; engBus.connect(master);
      var len = Math.floor(ac.sampleRate * 2);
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
    if (master) master.gain.value = enabled ? 0.82 : 0.0001;
    if (!enabled) { setEngine(0, 0); setSkid(0); }
  }
  function isReady() { return ready; }
  function isEnabled() { return enabled; }
  function ok() { return ready && enabled && ac && ac.state !== 'closed'; }

  // --- 기본 톤
  function tone(type, f0, f1, dur, vol, t0, bus) {
    if (!ok()) return;
    t0 = t0 == null ? now() : t0;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t0);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + Math.min(0.012, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(bus || sfxBus);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function noise(dur, vol, ftype, f0, f1, q, t0, bus) {
    if (!ok()) return;
    t0 = t0 == null ? now() : t0;
    var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    var fl = ac.createBiquadFilter(); fl.type = ftype || 'bandpass';
    fl.frequency.setValueAtTime(f0 || 1200, t0);
    if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    fl.Q.value = q == null ? 1.1 : q;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl); fl.connect(g); g.connect(bus || sfxBus);
    s.start(t0, Math.random()); s.stop(t0 + dur + 0.02);
  }

  // --- 엔진 루프
  function startEngine() {
    if (!ok() || eng.on) return;
    try {
      var o1 = ac.createOscillator(), o2 = ac.createOscillator(), o3 = ac.createOscillator();
      o1.type = 'sawtooth'; o2.type = 'square'; o3.type = 'sawtooth';
      var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 3.2;
      var g = ac.createGain(); g.gain.value = 0.0001;
      var g2 = ac.createGain(); g2.gain.value = 0.42;
      var g3 = ac.createGain(); g3.gain.value = 0.22;
      var lfo = ac.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 15;
      var lfoG = ac.createGain(); lfoG.gain.value = 0.02;
      o1.connect(f); o2.connect(g2); g2.connect(f); o3.connect(g3); g3.connect(f);
      f.connect(g); g.connect(engBus);
      lfo.connect(lfoG); lfoG.connect(g.gain);
      o1.frequency.value = 46; o2.frequency.value = 23; o3.frequency.value = 92;
      o1.start(); o2.start(); o3.start(); lfo.start();
      eng = { on: true, o1: o1, o2: o2, o3: o3, g: g, f: f, lfo: lfo, lfoG: lfoG };
    } catch (e) {}
  }
  function stopEngine() {
    if (!eng.on) return;
    try {
      var t = now();
      eng.g.gain.cancelScheduledValues(t); eng.g.gain.setTargetAtTime(0.0001, t, 0.06);
      eng.o1.stop(t + 0.35); eng.o2.stop(t + 0.35); eng.o3.stop(t + 0.35); eng.lfo.stop(t + 0.35);
    } catch (e) {}
    eng.on = false;
  }
  function setEngine(rpm, load) {
    if (!eng.on || !ac) return;
    try {
      rpm = clamp01(rpm || 0); load = clamp01(load == null ? 0.5 : load);
      var t = now();
      var base = 44 + rpm * 168 + load * 14;
      eng.o1.frequency.setTargetAtTime(base, t, 0.035);
      eng.o2.frequency.setTargetAtTime(base * 0.5, t, 0.035);
      eng.o3.frequency.setTargetAtTime(base * 2.01, t, 0.05);
      eng.f.frequency.setTargetAtTime(300 + rpm * 2100 + load * 500, t, 0.05);
      eng.g.gain.setTargetAtTime(enabled ? (0.035 + rpm * 0.085 + load * 0.035) : 0.0001, t, 0.05);
      eng.lfo.frequency.setTargetAtTime(9 + rpm * 30, t, 0.05);
    } catch (e) {}
  }

  // --- 스키드 노이즈 루프
  function setSkid(k) {
    if (!ac) return;
    k = clamp01(k || 0);
    if (k > 0.01 && !skid.on && ok()) {
      try {
        var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
        var f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2100; f.Q.value = 1.6;
        var hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
        var g = ac.createGain(); g.gain.value = 0.0001;
        s.connect(f); f.connect(hp); hp.connect(g); g.connect(sfxBus); s.start();
        skid = { on: true, src: s, g: g, f: f };
      } catch (e) {}
    }
    if (skid.on) {
      try {
        var t = now();
        skid.g.gain.setTargetAtTime(enabled ? k * 0.2 : 0.0001, t, 0.04);
        skid.f.frequency.setTargetAtTime(1500 + k * 1600, t, 0.08);
        if (k <= 0.005) { var st = skid.src; var gg = skid.g; skid.on = false; skid.src = null; setTimeout(function () { try { gg.gain.value = 0.0001; st.stop(); } catch (e) {} }, 260); }
      } catch (e) {}
    }
  }

  // --- 효과음
  function click() { tone('triangle', 880, 660, 0.06, 0.12); }
  function uiOpen() { tone('sine', 520, 780, 0.09, 0.1); tone('sine', 780, 1040, 0.1, 0.07, now() + 0.05); }
  function shutter() {
    // 기계식 셔터 "찰칵!" — 금속 클릭 2단 + 미러 슬랩 노이즈
    if (!ok()) return;
    var t = now();
    noise(0.035, 0.42, 'highpass', 3600, null, 0.7, t);
    tone('square', 1900, 900, 0.035, 0.22, t);
    noise(0.04, 0.34, 'bandpass', 1400, 900, 1.6, t + 0.045);
    tone('square', 1200, 520, 0.045, 0.18, t + 0.045);
    tone('sine', 140, 70, 0.09, 0.2, t + 0.02);
  }
  function chargeUp() {
    // 플래시 충전 "삐이~" (자동초점 확인음)
    if (!ok()) return;
    var t = now();
    tone('sine', 1480, 2450, 0.16, 0.085, t);
    tone('sine', 2960, 3100, 0.12, 0.03, t + 0.05);
  }
  function perfect() {
    if (!ok()) return;
    var t = now();
    // PERFECT SHOT! 상승 아르페지오 + 반짝임
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
    for (var i = 0; i < notes.length; i++) {
      tone('triangle', notes[i], notes[i], 0.16, 0.16 - i * 0.012, t + i * 0.055);
      tone('sine', notes[i] * 2, notes[i] * 2, 0.1, 0.05, t + i * 0.055);
    }
    noise(0.35, 0.1, 'highpass', 6000, 9000, 0.6, t + 0.2);
  }
  function good() { var t = now(); tone('triangle', 523, 523, 0.1, 0.14, t); tone('triangle', 784, 784, 0.16, 0.12, t + 0.07); }
  function miss() { var t = now(); tone('sawtooth', 220, 130, 0.22, 0.12, t); noise(0.12, 0.12, 'lowpass', 500, 200, 0.8, t); }
  function nitro() {
    // 니트로 "부우웅!"
    if (!ok()) return;
    var t = now();
    noise(0.75, 0.3, 'lowpass', 260, 3400, 0.9, t);
    tone('sawtooth', 70, 240, 0.5, 0.2, t);
    tone('square', 140, 480, 0.42, 0.08, t + 0.04);
  }
  function coin() { var t = now(); tone('square', 1318, 1318, 0.06, 0.09, t); tone('square', 1760, 1760, 0.16, 0.09, t + 0.055); }
  function buy() { var t = now(); tone('triangle', 660, 660, 0.07, 0.13, t); tone('triangle', 880, 880, 0.07, 0.13, t + 0.06); tone('triangle', 1320, 1320, 0.18, 0.13, t + 0.12); noise(0.05, 0.1, 'highpass', 5000, null, 0.7, t); }
  function unlock() { var t = now(); var n = [392, 523.25, 659.25, 783.99, 1046.5]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.22, 0.14, t + i * 0.08); }
  function crash() { noise(0.18, 0.25, 'lowpass', 700, 180, 0.9, now()); tone('sawtooth', 90, 50, 0.16, 0.16); }
  function beep(hi) { tone('square', hi ? 990 : 660, hi ? 990 : 660, 0.14, 0.14, now()); }
  function go() { var t = now(); tone('square', 1320, 1320, 0.4, 0.17, t); tone('triangle', 660, 660, 0.4, 0.12, t); }
  function finish() {
    if (!ok()) return;
    var t = now();
    var seq = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    var dur = [0.12, 0.12, 0.12, 0.16, 0.16, 0.24, 0.14, 0.16, 0.5];
    var tt = t;
    for (var i = 0; i < seq.length; i++) { tone('square', seq[i], seq[i], dur[i], 0.11, tt); tone('triangle', seq[i], seq[i], dur[i], 0.11, tt); tt += dur[i] * 0.92; }
  }
  function rankStamp() { var t = now(); tone('sine', 110, 60, 0.22, 0.3, t); noise(0.12, 0.2, 'lowpass', 900, 300, 0.7, t); }

  // --- 신스웨이브 BGM (스케줄러: 8분음표 스텝)
  var SCALES = [
    { root: 32.7, notes: [0, 3, 5, 7, 10, 12, 15, 12, 10, 7, 5, 3], wave: 'sawtooth', lead: 261.6 },   // sunset Dm
    { root: 36.7, notes: [0, 1, 5, 7, 8, 12, 13, 12, 8, 7, 5, 1], wave: 'square', lead: 293.7 },      // neon Cm
    { root: 41.2, notes: [0, 4, 7, 11, 12, 14, 19, 14, 12, 11, 7, 4], wave: 'sawtooth', lead: 329.6 }, // autumn E mixo
    { root: 30.9, notes: [0, 3, 7, 10, 12, 14, 15, 14, 12, 10, 7, 3], wave: 'triangle', lead: 246.9 }  // snow Bm
  ];
  function setMusic(on, theme) {
    musicOn = !!on; if (theme != null) musicTheme = theme | 0;
    if (musicOn && ac) musicNext = Math.max(musicNext, now() + 0.05);
  }
  function musicTick(dt) {
    if (!ok() || !musicOn) return;
    var sc = SCALES[musicTheme % SCALES.length];
    var stepDur = 60 / musicTempo / 2;
    if (musicNext < now()) musicNext = now() + 0.05;
    var guard = 0;
    while (musicNext < now() + 0.28 && guard < 8) {
      var t0 = musicNext, st = musicStep;
      try {
        // 베이스
        var bn = sc.notes[st % sc.notes.length];
        var bf = sc.root * Math.pow(2, bn / 12) * (st % 16 >= 8 ? 1 : 1);
        var o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
        o.type = sc.wave; o.frequency.value = bf;
        f.type = 'lowpass'; f.frequency.value = 520 + (st % 4 === 0 ? 600 : 0); f.Q.value = 5;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + stepDur * 0.95);
        o.connect(f); f.connect(g); g.connect(musBus); o.start(t0); o.stop(t0 + stepDur);
        // 패드 (4스텝마다)
        if (st % 4 === 0) {
          var pad = ac.createOscillator(), pg = ac.createGain(), pf = ac.createBiquadFilter();
          pad.type = 'sawtooth'; pad.frequency.value = sc.lead * Math.pow(2, sc.notes[(st / 4) % sc.notes.length] / 12) * 1.0;
          pad.detune.value = (st % 8 === 0) ? 6 : -6;
          pf.type = 'lowpass'; pf.frequency.value = 1400; pf.Q.value = 1.2;
          pg.gain.setValueAtTime(0.0001, t0); pg.gain.exponentialRampToValueAtTime(0.055, t0 + stepDur * 0.7);
          pg.gain.exponentialRampToValueAtTime(0.0001, t0 + stepDur * 3.9);
          pad.connect(pf); pf.connect(pg); pg.connect(musBus); pad.start(t0); pad.stop(t0 + stepDur * 4);
        }
        // 하이햇 (홀수 스텝)
        if (st % 2 === 1) {
          var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
          var hf = ac.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 6500;
          var hg = ac.createGain(); hg.gain.setValueAtTime(0.0001, t0); hg.gain.exponentialRampToValueAtTime(0.05, t0 + 0.004); hg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
          s.connect(hf); hf.connect(hg); hg.connect(musBus); s.start(t0); s.stop(t0 + 0.06);
        }
        // 스네어 (4·12 스텝)
        if (st % 8 === 4) {
          var s2 = ac.createBufferSource(); s2.buffer = noiseBuf; s2.loop = true;
          var sf = ac.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 1900; sf.Q.value = 0.9;
          var sg = ac.createGain(); sg.gain.setValueAtTime(0.0001, t0); sg.gain.exponentialRampToValueAtTime(0.085, t0 + 0.005); sg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
          s2.connect(sf); sf.connect(sg); sg.connect(musBus); s2.start(t0); s2.stop(t0 + 0.14);
        }
        // 리드 멜로디 (16스텝 주기, 8·12 스텝에만)
        if (st % 16 === 8 || st % 16 === 12 || st % 16 === 14) {
          var ln = sc.notes[(st * 5) % sc.notes.length] + 24;
          tone('triangle', sc.lead * Math.pow(2, ln / 12), sc.lead * Math.pow(2, ln / 12), stepDur * 1.6, 0.05, t0, musBus);
        }
      } catch (e) {}
      musicStep++; musicNext = t0 + stepDur;
      guard++;
    }
  }

  return {
    init: init, resume: resume, setEnabled: setEnabled, isReady: isReady, isEnabled: isEnabled,
    startEngine: startEngine, stopEngine: stopEngine, setEngine: setEngine, setSkid: setSkid,
    setMusic: setMusic, musicTick: musicTick,
    sfx: {
      click: click, uiOpen: uiOpen, shutter: shutter, chargeUp: chargeUp, perfect: perfect, good: good, miss: miss,
      nitro: nitro, coin: coin, buy: buy, unlock: unlock, crash: crash, beep: beep, go: go, finish: finish, rankStamp: rankStamp
    },
    click: click, uiOpen: uiOpen, shutter: shutter, chargeUp: chargeUp, perfect: perfect, good: good, miss: miss, nitro: nitro,
    coin: coin, buy: buy, unlock: unlock, crash: crash, beep: beep, go: go, finish: finish, rankStamp: rankStamp
  };
})();
