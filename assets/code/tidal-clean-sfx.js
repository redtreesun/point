/* ============================================================================
 *  TidalCleanSFX — 타이달 클린: 파도 서핑 레이싱 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용 · 외부 음원 0건.
 *  BGM: 서프 록 일렉 기타 × 열대 스틸드럼 (G major, 142 BPM) — 해역별 4변주
 *  SFX: 다이브 · 점프/론치 · 백플립 · SPLASH BOOST · SLAM · 분쇄 · 체크포인트 ·
 *       구조 · TURBO · 보스 포효/각성/격파 · 승리/패배 팡파레 · UI
 * ========================================================================== */
window.TidalCleanSFX = (function () {
  'use strict';
  var AC = null, master = null, musicGain = null, enabled = true, ready = false;
  var bgmTimer = null, bgmCh = 0, bgmStep = 0;
  var STEP_MS = 106; // 16분음표 @ 142 BPM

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

  // ---------- 서프 록 일렉 기타 (디스토션 파워코드) ----------
  function gtr(freq, dur, vol, when, mute) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var len = Math.floor(AC.sampleRate * dur);
      var curve = new Float32Array(1024);
      for (var i = 0; i < 1024; i++) { var x = i * 2 / 1024 - 1; curve[i] = Math.tanh(x * 4.2); }
      var shaper = AC.createWaveShaper(); shaper.curve = curve; shaper.oversample = '2x';
      var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = mute ? 1450 : 2600; lp.Q.value = 0.9;
      var g = AC.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.11, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      shaper.connect(lp); lp.connect(g); g.connect(musicGain);
      var ratios = mute ? [1, 1.4983] : [1, 1.4983, 2];
      for (var r = 0; r < ratios.length; r++) {
        var o = AC.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq * ratios[r], t0);
        o.detune.value = (r - 1) * 6;
        var og = AC.createGain(); og.gain.value = r === 0 ? 0.6 : 0.38;
        o.connect(og); og.connect(shaper); o.start(t0); o.stop(t0 + dur + 0.03);
      }
    } catch (e) {}
  }
  // ---------- 열대 스틸드럼 (비음조 배음 — 통통 튀는 금속 음색) ----------
  function steel(freq, dur, vol, when) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var parts = [[1, 1.0, 1.0], [2.0, 0.42, 0.7], [3.01, 0.2, 0.45], [4.12, 0.1, 0.3]];
      for (var p = 0; p < parts.length; p++) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq * parts[p][0] * 1.025, t0);
        o.frequency.exponentialRampToValueAtTime(freq * parts[p][0], t0 + 0.03);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime((vol || 0.1) * parts[p][1], t0 + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * parts[p][2]);
        o.connect(g); g.connect(musicGain); o.start(t0); o.stop(t0 + dur * parts[p][2] + 0.04);
      }
    } catch (e) {}
  }

  // ---------- 악보 데이터 (G major · 16분음표 32스텝 = 2마디 루프) ----------
  var NOTE = { G2: 98.0, A2: 110.0, B2: 123.47, C3: 130.81, D3: 146.83, E3: 164.81, Fs3: 185.0,
    G3: 196.0, A3: 220.0, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99,
    G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77, D6: 1174.66 };
  var CHORDS = [
    [NOTE.G2, NOTE.G2, NOTE.C3, NOTE.D3],
    [NOTE.E3 / 2, NOTE.C3, NOTE.G2, NOTE.D3],
    [NOTE.G2, NOTE.D3, NOTE.E3 / 2, NOTE.C3],
    [NOTE.E3 / 2, NOTE.C3, NOTE.D3, NOTE.G2]
  ];
  var STEEL = [
    [NOTE.B4, 0, NOTE.D5, 0, NOTE.G5, 0, NOTE.Fs5, NOTE.E5, 0, NOTE.D5, 0, NOTE.B4, NOTE.D5, 0, NOTE.B4, 0,
     0, NOTE.G4, NOTE.B4, 0, NOTE.D5, 0, NOTE.E5, 0, NOTE.D5, NOTE.B4, NOTE.G4, 0, NOTE.A4, 0, NOTE.B4, 0],
    [NOTE.E5, 0, NOTE.G5, 0, NOTE.B5, 0, NOTE.G5, NOTE.E5, 0, NOTE.D5, 0, NOTE.E5, NOTE.G5, 0, NOTE.E5, 0,
     0, NOTE.C5, NOTE.E5, 0, NOTE.G5, 0, NOTE.A5, 0, NOTE.G5, NOTE.E5, NOTE.D5, 0, NOTE.E5, 0, NOTE.G5, 0],
    [NOTE.G5, 0, NOTE.E5, NOTE.D5, 0, NOTE.B4, NOTE.D5, 0, NOTE.G5, 0, NOTE.A5, 0, NOTE.G5, NOTE.E5, 0, NOTE.D5,
     NOTE.E5, 0, NOTE.G5, 0, NOTE.B5, 0, NOTE.A5, NOTE.G5, 0, NOTE.E5, NOTE.D5, 0, NOTE.B4, 0, NOTE.A4, 0],
    [NOTE.B5, NOTE.G5, 0, NOTE.E5, NOTE.G5, 0, NOTE.B5, 0, NOTE.A5, NOTE.G5, 0, NOTE.E5, 0, NOTE.D5, NOTE.E5, 0,
     NOTE.G5, 0, NOTE.A5, NOTE.B5, 0, NOTE.D6, 0, NOTE.B5, NOTE.A5, NOTE.G5, NOTE.E5, 0, NOTE.G5, 0, 0, NOTE.B4]
  ];
  var RIFF = [
    [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1]
  ];

  function playBgmStep() {
    if (!ready || !enabled) return;
    var s = bgmStep % 32, bar = Math.floor(bgmStep / 16) % 4, ch = bgmCh % 4, t0 = now() + 0.02;
    var root = CHORDS[ch][bar];
    // 드럼: 스네어 2·4박, 킥, 하이햇 8분
    if (s % 8 === 0 || s === 6 || s === 11 || s === 22) tone(128, 0.13, 'sine', 0.24, 44, t0, musicGain);
    if (s === 4 || s === 12 || s === 20 || s === 28) noise(0.11, 0.13, 2100, 0.7, t0, 'highpass', musicGain);
    if (s % 2 === 0) noise(0.028, s % 4 === 0 ? 0.05 : 0.032, 7600, 1.2, t0, 'highpass', musicGain);
    // 서프 록 기타 리프
    if (RIFF[ch][s]) {
      var accent = (s % 4 === 0 || s === 6 || s === 11 || s === 14 || s === 22 || s === 27 || s === 30);
      gtr(root * 2, accent ? 0.2 : 0.085, accent ? 0.105 : 0.07, t0, !accent);
    }
    // 베이스 (루트 8분)
    if (s % 4 === 0 || s === 7 || s === 14 || s === 22) {
      tone(root, 0.2, 'triangle', 0.15, null, t0, musicGain);
      tone(root * 2, 0.12, 'sawtooth', 0.035, null, t0, musicGain);
    }
    // 스틸드럼 멜로디 (칼립소 오프비트)
    var nt = STEEL[ch][s];
    if (nt) {
      steel(nt, 0.42, 0.1, t0);
      if (s % 8 === 0) steel(nt * 2, 0.2, 0.03, t0 + 0.02);
    }
    // 파도 스와시 (아주 옅은 백색 잡음)
    if (s === 0 && bar % 2 === 0) noise(1.1, 0.028, 420, 0.4, t0, 'lowpass', musicGain);
    bgmStep++;
  }
  function startBgm(ch) {
    bgmCh = ch || 0;
    if (!ready) init();
    resume();
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    bgmStep = 0;
    if (!ready) return;
    bgmTimer = setInterval(playBgmStep, STEP_MS);
  }
  function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
  function setCh(ch) { bgmCh = ch || 0; }

  var sfx = {
    click: function () { tone(760, 0.07, 'triangle', 0.1, 1020); },
    back: function () { tone(540, 0.09, 'triangle', 0.09, 340); },
    deny: function () { tone(180, 0.16, 'square', 0.06, 128); },
    buy: function () { chord([523, 659, 784, 1046], 0.2, 'triangle', 0.11, 0.05); steel(1046, 0.3, 0.06, now() + 0.2); },
    unlock: function () { chord([392, 494, 587, 784, 988, 1175], 0.4, 'triangle', 0.12, 0.07); steel(1175, 0.5, 0.08, now() + 0.1); },
    story: function () { tone(620 + Math.random() * 90, 0.035, 'triangle', 0.05, 680); },
    dive: function () { tone(520, 0.22, 'sawtooth', 0.08, 150); noise(0.16, 0.07, 900, 0.5); },
    launch: function () { tone(300, 0.22, 'triangle', 0.12, 900); noise(0.2, 0.1, 1800, 0.5); tone(660, 0.12, 'sine', 0.06, 1320, now() + 0.05); },
    flip: function () { tone(700, 0.09, 'sine', 0.07, 1100); },
    flipDone: function () { steel(1046, 0.3, 0.09); tone(1568, 0.1, 'sine', 0.06, 1568, now() + 0.03); },
    splashBoost: function () { noise(0.34, 0.2, 1300, 0.45); noise(0.22, 0.12, 3200, 0.6, now() + 0.04, 'highpass'); chord([523, 659, 784, 1046], 0.24, 'triangle', 0.12, 0.035); steel(1046, 0.4, 0.09, now() + 0.08); tone(140, 0.2, 'sine', 0.16, 70); },
    wipeout: function () { noise(0.4, 0.22, 520, 0.35); tone(330, 0.34, 'sawtooth', 0.11, 70); tone(180, 0.3, 'square', 0.06, 60, now() + 0.05); },
    slam: function () { noise(0.26, 0.2, 300, 0.4); tone(170, 0.26, 'sawtooth', 0.14, 46); tone(90, 0.3, 'sine', 0.16, 40); },
    smashTrash: function () { noise(0.09, 0.14, 1500, 0.6); tone(440, 0.08, 'square', 0.08, 880); tone(880, 0.08, 'triangle', 0.06, 1320, now() + 0.04); },
    smashMonster: function () { noise(0.16, 0.16, 700, 0.5); tone(320, 0.16, 'sawtooth', 0.1, 120); tone(720, 0.1, 'square', 0.06, 1200, now() + 0.05); },
    coin: function () { tone(1318, 0.07, 'square', 0.06, 1318); tone(1760, 0.12, 'square', 0.06, 1760, now() + 0.06); },
    hurt: function () { tone(280, 0.22, 'sawtooth', 0.15, 86); noise(0.16, 0.11, 520, 0.5); },
    gatePass: function () { chord([784, 988, 1175, 1568], 0.26, 'triangle', 0.12, 0.05); steel(1175, 0.4, 0.08, now() + 0.1); noise(0.2, 0.08, 2600, 0.6, now(), 'highpass'); },
    rescue: function () { chord([659, 784, 988, 1175, 1568], 0.3, 'triangle', 0.11, 0.075); steel(1568, 0.5, 0.08, now() + 0.18); },
    turbo: function () { noise(0.55, 0.18, 2400, 0.35); tone(220, 0.5, 'sawtooth', 0.12, 1760); chord([392, 494, 587, 784], 0.5, 'sawtooth', 0.06, 0.04); steel(1175, 0.5, 0.08, now() + 0.12); },
    bossRoar: function () { tone(82, 0.9, 'sawtooth', 0.18, 46); noise(0.75, 0.15, 170, 0.4); tone(124, 0.62, 'triangle', 0.1, 60, now() + 0.15); },
    bossHit: function () { noise(0.1, 0.15, 460, 0.5); tone(200, 0.1, 'square', 0.09, 110); tone(660, 0.07, 'triangle', 0.06, 440, now() + 0.03); },
    bossPhase: function () { tone(96, 1.0, 'sawtooth', 0.18, 200); tone(415, 0.6, 'triangle', 0.12, 830, now() + 0.2); noise(0.6, 0.15, 1100, 0.5); chord([311, 415, 523, 622], 0.6, 'triangle', 0.1, 0.1); },
    bossShot: function () { tone(620, 0.14, 'sawtooth', 0.09, 220); noise(0.08, 0.07, 1200, 0.6); },
    bossDie: function () { noise(0.9, 0.26, 240, 0.35); tone(110, 0.85, 'sawtooth', 0.18, 30); noise(0.4, 0.12, 1900, 0.5, now() + 0.1); chord([523, 659, 784, 1046, 1318], 0.7, 'triangle', 0.13, 0.09); },
    victory: function () { chord([392, 523, 659, 784, 988, 1175, 1568], 0.5, 'triangle', 0.14, 0.085); steel(1175, 0.8, 0.1, now() + 0.3); steel(1568, 0.8, 0.09, now() + 0.5); chord([494, 587, 740, 988], 1.0, 'sawtooth', 0.05, 0.0); },
    defeat: function () { chord([415, 349, 294, 247, 208], 0.9, 'triangle', 0.12, 0.16); noise(0.5, 0.1, 500, 0.4); },
    warn: function () { tone(880, 0.1, 'square', 0.07, 660); tone(660, 0.1, 'square', 0.07, 880, now() + 0.13); },
    endless: function () { chord([392, 523, 659, 784, 1046, 1318], 0.5, 'triangle', 0.12, 0.07); noise(0.6, 0.12, 1500, 0.4); }
  };

  return {
    init: init, resume: resume, setEnabled: setEnabled, sfx: sfx,
    startBgm: startBgm, stopBgm: stopBgm, setCh: setCh,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; }
  };
})();
