/* ============================================================================
 *  StainedVolleySFX — 색빛 발리: 스테인드글라스 컵 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용 · 외부 음원 0건.
 *  BGM: 보사노바 어쿠스틱 기타 × 국악 장구 퓨전 (C major, 118 BPM)
 *       — Cmaj7 / Am7 / Dm7 / G7 8마디 보사노바 컴핑 + 장구(쿵·덕·딱) 16분 패턴
 *  SFX: 서브 · 색빛 필살 서브 · 스파이크 · 메테오 스파이크 · 디그 · 네트 ·
 *       성벽 파손/격파(유리 쨍그랑) · 득점/실점 · 관중 함성 · 승리/패배 · UI
 * ========================================================================== */
window.StainedVolleySFX = (function () {
  'use strict';
  var AC = null, master = null, musicGain = null, enabled = true, ready = false;
  var bgmTimer = null, bgmTier = 0, bgmStep = 0;
  var STEP_MS = 60000 / 118 / 4; // 16분음표 @ 118 BPM ≈ 127.1ms

  function init() {
    if (AC) { resume(); return true; }
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      AC = new Ctx();
      master = AC.createGain(); master.gain.value = enabled ? 0.55 : 0; master.connect(AC.destination);
      musicGain = AC.createGain(); musicGain.gain.value = enabled ? 0.24 : 0; musicGain.connect(master);
      ready = true;
      return true;
    } catch (e) { ready = false; return false; }
  }
  function resume() { if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} } }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.setTargetAtTime(enabled ? 0.55 : 0, AC.currentTime, 0.03);
    if (musicGain) musicGain.gain.setTargetAtTime(enabled ? 0.24 : 0, AC.currentTime, 0.03);
  }
  function now() { return AC ? AC.currentTime : 0; }
  function tone(freq, dur, type, vol, slideTo, when, dest) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(dest || master);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) {}
  }
  function noise(dur, vol, freq, q, when, type, dest) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var len = Math.max(1, Math.floor(AC.sampleRate * dur));
      var buf = AC.createBuffer(1, len, AC.sampleRate), data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = AC.createBufferSource(); src.buffer = buf;
      var f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
      var g = AC.createGain(); g.gain.setValueAtTime(vol || 0.15, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(dest || master); src.start(t0);
    } catch (e) {}
  }
  function chord(notes, dur, type, vol, gap) {
    for (var i = 0; i < notes.length; i++) tone(notes[i], dur, type || 'triangle', vol || 0.12, null, now() + i * (gap || 0.06));
  }
  // 나일론 기타 플럭 — 삼각파 + 옥타브 사인, 로우패스가 빠르게 닫힌다
  function pluck(freq, dur, vol, when, dest) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), g2 = AC.createGain(), f = AC.createBiquadFilter();
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, t0);
      o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2.003, t0);
      f.type = 'lowpass'; f.frequency.setValueAtTime(Math.min(5200, freq * 6 + 700), t0);
      f.frequency.exponentialRampToValueAtTime(Math.max(280, freq * 1.8), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      g2.gain.value = 0.32;
      o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(dest || musicGain);
      o.start(t0); o2.start(t0); o.stop(t0 + dur + 0.05); o2.stop(t0 + dur + 0.05);
    } catch (e) {}
  }

  // ---------------------------------------------------------------------------
  //  BGM — 보사노바 어쿠스틱 기타 × 장구 (C major, 118 BPM)
  // ---------------------------------------------------------------------------
  // 8마디: Cmaj7 · Am7 · Dm7 · G7 × 2
  var CHORDS = [
    { bass: 130.81, comp: [329.63, 392.00, 493.88, 523.25] },  // Cmaj7
    { bass: 110.00, comp: [261.63, 329.63, 392.00, 440.00] },  // Am7
    { bass: 146.83, comp: [349.23, 440.00, 523.25, 587.33] },  // Dm7
    { bass: 98.00, comp: [349.23, 392.00, 493.88, 587.33] },   // G7
    { bass: 130.81, comp: [329.63, 392.00, 493.88, 523.25] },  // Cmaj7
    { bass: 110.00, comp: [261.63, 329.63, 392.00, 440.00] },  // Am7
    { bass: 146.83, comp: [349.23, 440.00, 523.25, 659.25] },  // Dm7
    { bass: 98.00, comp: [349.23, 392.00, 493.88, 587.33] }    // G7
  ];
  // 멜로디 [bar, step(0..15), freq, dur]
  var MELODY = [
    [0, 0, 659.25, 0.55], [0, 4, 587.33, 0.24], [0, 6, 523.25, 0.24], [0, 10, 440.00, 0.3], [0, 12, 523.25, 0.45],
    [1, 0, 659.25, 0.5], [1, 6, 783.99, 0.28], [1, 8, 659.25, 0.3], [1, 12, 587.33, 0.4],
    [2, 0, 698.46, 0.4], [2, 3, 659.25, 0.22], [2, 6, 587.33, 0.26], [2, 10, 523.25, 0.24], [2, 12, 587.33, 0.4],
    [3, 0, 493.88, 0.42], [3, 4, 587.33, 0.28], [3, 8, 392.00, 0.32], [3, 12, 493.88, 0.4],
    [4, 0, 523.25, 0.4], [4, 4, 659.25, 0.3], [4, 8, 783.99, 0.36], [4, 12, 659.25, 0.36],
    [5, 0, 880.00, 0.5], [5, 4, 783.99, 0.26], [5, 8, 659.25, 0.3], [5, 12, 523.25, 0.4],
    [6, 0, 587.33, 0.36], [6, 4, 698.46, 0.3], [6, 8, 880.00, 0.36], [6, 12, 783.99, 0.36],
    [7, 0, 659.25, 0.36], [7, 4, 587.33, 0.3], [7, 8, 493.88, 0.32], [7, 12, 392.00, 0.3], [7, 14, 587.33, 0.3]
  ];
  // 장구 16분 패턴: [종류, step, 세기] — 쿵(북) · 덕(합) · 딱(채)
  var JANGGU_A = [['kung', 0, 1], ['tak', 2, 0.6], ['deok', 4, 0.85], ['tak', 5, 0.45], ['kung', 8, 0.9], ['tak', 10, 0.6], ['deok', 12, 0.85], ['tak', 14, 0.55], ['tak', 15, 0.4]];
  var JANGGU_B = [['deok', 0, 0.9], ['tak', 3, 0.55], ['kung', 4, 0.8], ['tak', 6, 0.5], ['deok', 8, 0.9], ['tak', 10, 0.55], ['kung', 11, 0.6], ['deok', 12, 0.8], ['tak', 14, 0.6], ['tak', 15, 0.45]];
  // 보사노바 베이스: [step, 음정배수]
  var BASS_PAT = [[0, 1], [6, 1.5], [8, 1], [14, 1.5]];
  var COMP_PAT = [2, 5, 7, 10, 13];

  function janggu(kind, when, vol) {
    if (!ready || !enabled) return;
    var v = vol == null ? 1 : vol;
    if (kind === 'kung' || kind === 'deok') {
      tone(118, 0.24, 'sine', 0.2 * v, 58, when, musicGain);
      noise(0.07, 0.07 * v, 240, 0.8, when, 'lowpass', musicGain);
    }
    if (kind === 'tak' || kind === 'deok') {
      noise(0.05, 0.085 * v, 2300, 1.5, when, 'bandpass', musicGain);
      tone(740, 0.05, 'triangle', 0.055 * v, 520, when, musicGain);
    }
  }

  function playBgmStep() {
    if (!ready || !enabled) return;
    var s = bgmStep % 16, bar = Math.floor(bgmStep / 16) % 8, t0 = now() + 0.02;
    var ch = CHORDS[bar];
    // 베이스 (엄지)
    for (var i = 0; i < BASS_PAT.length; i++) {
      if (BASS_PAT[i][0] === s) {
        var bf = ch.bass * BASS_PAT[i][1];
        pluck(bf, 0.42, 0.11, t0, musicGain);
        tone(bf, 0.3, 'sine', 0.07, null, t0, musicGain);
      }
    }
    // 기타 컴핑 (싱코페이션 스트럼)
    for (var k = 0; k < COMP_PAT.length; k++) {
      if (COMP_PAT[k] === s) {
        var acc = (k === 0 || k === 3) ? 1.0 : 0.72;
        for (var n = 0; n < ch.comp.length; n++) pluck(ch.comp[n], 0.24, 0.042 * acc, t0 + n * 0.011, musicGain);
      }
    }
    // 장구
    var jp = (bgmTier % 2 === 0) ? JANGGU_A : JANGGU_B;
    for (var j = 0; j < jp.length; j++) {
      if (jp[j][1] === s) janggu(jp[j][0], t0, jp[j][2]);
    }
    // 셰이커
    if (s % 2 === 1) noise(0.028, 0.028, 7200, 1.2, t0, 'highpass', musicGain);
    if (s === 4 || s === 12) noise(0.05, 0.04, 5200, 1.0, t0, 'highpass', musicGain);
    // 멜로디 (기타 싱글노트 + 수금 같은 사인 배음)
    for (var m = 0; m < MELODY.length; m++) {
      if (MELODY[m][0] === bar && MELODY[m][1] === s) {
        var f = MELODY[m][2], d = MELODY[m][3];
        pluck(f, d + 0.25, 0.075, t0, musicGain);
        tone(f * 2, d * 0.7, 'sine', 0.018, null, t0, musicGain);
        if (bgmTier >= 2) tone(f, d * 0.8, 'sine', 0.022, null, t0 + 0.01, musicGain);
      }
    }
    bgmStep++;
  }
  function startBgm(tier) {
    bgmTier = tier || 0;
    if (!ready) init();
    resume();
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    bgmStep = 0;
    if (!ready) return;
    bgmTimer = setInterval(playBgmStep, STEP_MS);
  }
  function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
  function setTier(t) { bgmTier = t || 0; }

  // ---------------------------------------------------------------------------
  //  SFX
  // ---------------------------------------------------------------------------
  var sfx = {
    click: function () { tone(760, 0.06, 'triangle', 0.09, 980); },
    back: function () { tone(520, 0.09, 'triangle', 0.08, 340); },
    deny: function () { tone(180, 0.15, 'square', 0.05, 130); },
    buy: function () { chord([523.25, 659.25, 783.99], 0.2, 'triangle', 0.1, 0.05); noise(0.06, 0.04, 3200, 1.1); },
    upgrade: function () { chord([523.25, 659.25, 783.99, 1046.5], 0.3, 'triangle', 0.11, 0.06); noise(0.08, 0.05, 4200, 1.2); },
    unlock: function () { chord([440, 554.37, 659.25, 880, 1108.7], 0.4, 'triangle', 0.11, 0.08); },
    jump: function () { tone(320, 0.12, 'sine', 0.07, 640); },
    bump: function () { tone(230, 0.08, 'triangle', 0.12, 150); noise(0.05, 0.07, 950, 0.9); },
    spike: function () { noise(0.09, 0.14, 1500, 0.7); tone(185, 0.12, 'square', 0.1, 90); },
    meteor: function () { noise(0.2, 0.18, 700, 0.5); tone(140, 0.25, 'sawtooth', 0.14, 46); chord([523.25, 783.99, 1046.5], 0.3, 'triangle', 0.1, 0.03); noise(0.3, 0.1, 3600, 0.9, now() + 0.04); },
    dive: function () { noise(0.2, 0.1, 1800, 0.6); tone(260, 0.18, 'sine', 0.07, 520); },
    dig: function () { chord([392, 523.25, 659.25], 0.16, 'triangle', 0.1, 0.04); tone(240, 0.1, 'sine', 0.1, 480); },
    serve: function () { tone(523.25, 0.1, 'triangle', 0.1, 784); noise(0.05, 0.06, 2600, 1); },
    rainbow: function () { chord([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.5, 'sine', 0.11, 0.055); noise(0.25, 0.07, 5200, 0.9); },
    net: function () { noise(0.12, 0.1, 500, 1.5); tone(150, 0.1, 'triangle', 0.08, 90); },
    bounce: function () { tone(190, 0.07, 'sine', 0.09, 120); noise(0.04, 0.05, 800, 0.8); },
    wallCrack: function () { noise(0.12, 0.13, 3200, 1.2); tone(1200, 0.06, 'triangle', 0.06, 600); },
    wallBreak: function () { noise(0.7, 0.24, 3400, 0.8); noise(0.4, 0.14, 1200, 0.5, now() + 0.05); chord([1567.98, 1318.5, 1046.5, 783.99, 659.25], 0.55, 'triangle', 0.1, 0.05); tone(110, 0.5, 'sawtooth', 0.13, 40); },
    shatter: function () { noise(0.3, 0.14, 4200, 1.0); },
    point: function () { chord([523.25, 659.25, 783.99], 0.22, 'triangle', 0.12, 0.05); noise(0.2, 0.06, 3600, 0.9, now() + 0.02); },
    pointLost: function () { chord([392, 329.63, 261.63], 0.3, 'triangle', 0.1, 0.08); },
    ace: function () { chord([659.25, 783.99, 1046.5, 1318.5], 0.42, 'triangle', 0.12, 0.06); },
    gaugeFull: function () { chord([783.99, 1046.5, 1318.5], 0.3, 'sine', 0.09, 0.05); noise(0.12, 0.05, 5200, 1); },
    whistle: function () { tone(1850, 0.16, 'square', 0.05, 1950); tone(1950, 0.22, 'square', 0.05, 1750, now() + 0.18); },
    crowd: function () { noise(0.8, 0.1, 1100, 0.5); noise(0.5, 0.06, 2400, 0.8, now() + 0.1); },
    victory: function () { chord([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.7, 'triangle', 0.13, 0.11); chord([392, 523.25, 659.25], 0.95, 'sine', 0.08, 0.01); },
    defeat: function () { chord([415.3, 349.23, 277.18, 207.65], 0.85, 'triangle', 0.11, 0.17); }
  };

  return {
    init: init, resume: resume, setEnabled: setEnabled, sfx: sfx,
    startBgm: startBgm, stopBgm: stopBgm, setTier: setTier,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; }
  };
})();
