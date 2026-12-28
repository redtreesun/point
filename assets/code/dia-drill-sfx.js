/* ============================================================================
 *  DiaDrillSFX — 다이아 브레이커: 보석 채굴 드릴 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용 · 외부 음원 0건.
 *  BGM: 칩튠 헤비메탈 × 망치/드릴 타격 퍼커션 (C# minor, 152 BPM) — 심층별 4변주
 *       · 디스토션 파워코드 기타 · 펄스(스퀘어) 리드 아르페지오 · 드릴 소음 스윕 ·
 *         모루(앤빌) 타격 · 킥/스네어/하이햇
 *  SFX: 굴착 · 보석 파괴 · 광맥 연쇄(1~3단) · 산사태 · 산소 캡슐 · 광물 발견 · 점프/착지 ·
 *       낙석 경고/추락/분쇄 · MEGA DRILL · 보스 포효/피격/격노/격파 · 승리/패배 · UI
 * ========================================================================== */
window.DiaDrillSFX = (function () {
  'use strict';
  var AC = null, master = null, musicGain = null, enabled = true, ready = false;
  var bgmTimer = null, bgmCh = 0, bgmStep = 0;
  var STEP_MS = 99; // 16분음표 @ 152 BPM

  function init() {
    if (AC) { resume(); return true; }
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      AC = new Ctx();
      master = AC.createGain(); master.gain.value = enabled ? 0.56 : 0; master.connect(AC.destination);
      musicGain = AC.createGain(); musicGain.gain.value = enabled ? 0.24 : 0; musicGain.connect(master);
      ready = true;
      return true;
    } catch (e) { ready = false; return false; }
  }
  function resume() { if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} } }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.setTargetAtTime(enabled ? 0.56 : 0, AC.currentTime, 0.03);
    if (musicGain) musicGain.gain.setTargetAtTime(enabled ? 0.24 : 0, AC.currentTime, 0.03);
  }
  function now() { return AC ? AC.currentTime : 0; }

  function tone(freq, dur, type, vol, slideTo, when, dest) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.010);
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
      if (type === 'sweep') { f.type = 'bandpass'; f.frequency.setValueAtTime(freq || 1200, t0); f.frequency.exponentialRampToValueAtTime(Math.max(80, (freq || 1200) * 0.18), t0 + dur); f.Q.value = q || 4; }
      var g = AC.createGain(); g.gain.setValueAtTime(vol || 0.15, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(dest || master); src.start(t0);
    } catch (e) {}
  }
  function chord(notes, dur, type, vol, gap) {
    for (var i = 0; i < notes.length; i++) tone(notes[i], dur, type || 'triangle', vol || 0.12, null, now() + i * (gap || 0.06));
  }

  // ---------- 디스토션 헤비메탈 파워코드 기타 ----------
  function metalGtr(freq, dur, vol, when, mute) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var curve = new Float32Array(1024);
      for (var i = 0; i < 1024; i++) { var x = i * 2 / 1024 - 1; curve[i] = Math.tanh(x * 6.5); }
      var shaper = AC.createWaveShaper(); shaper.curve = curve; shaper.oversample = '2x';
      var hp = AC.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 120;
      var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = mute ? 1100 : 2400; lp.Q.value = 1.1;
      var g = AC.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.10, t0 + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      hp.connect(shaper); shaper.connect(lp); lp.connect(g); g.connect(musicGain);
      var ratios = mute ? [1, 1.5] : [1, 1.5, 2, 2.9966];
      for (var r = 0; r < ratios.length; r++) {
        var o = AC.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq * ratios[r], t0);
        o.detune.value = (r - 1) * 7;
        var og = AC.createGain(); og.gain.value = r === 0 ? 0.6 : 0.34;
        o.connect(og); og.connect(hp); o.start(t0); o.stop(t0 + dur + 0.03);
      }
    } catch (e) {}
  }
  // ---------- 칩튠 펄스(스퀘어) 리드 ----------
  function pulse(freq, dur, vol, when, duty) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = (duty || 0.25) < 0.3 ? 'square' : 'sawtooth';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.06, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(musicGain); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  // ---------- 드릴 타격 퍼커션 (하이피치 소음 스윕) ----------
  function drillPerc(vol, when, dur) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var d = dur || 0.11;
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(240, t0); o.frequency.exponentialRampToValueAtTime(110, t0 + d);
      g.gain.setValueAtTime(vol || 0.09, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g); g.connect(musicGain); o.start(t0); o.stop(t0 + d + 0.02);
      noise(d, (vol || 0.09) * 0.9, 3200, 5, t0, 'sweep', musicGain);
    } catch (e) {}
  }
  // ---------- 모루(앤빌) 타격 ----------
  function anvil(vol, when) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      tone(1880, 0.22, 'triangle', (vol || 0.08) * 0.9, 1480, t0, musicGain);
      tone(2820, 0.16, 'square', (vol || 0.08) * 0.35, 2100, t0 + 0.004, musicGain);
      noise(0.05, (vol || 0.08) * 0.9, 5200, 1.2, t0, 'highpass', musicGain);
    } catch (e) {}
  }

  // ---------- 악보 (C# minor · 16분음표 32스텝 = 2마디 루프) ----------
  var N = {
    A1: 55.0, B1: 61.74, Cs2: 69.30, Ds2: 77.78, E2: 82.41, Fs2: 92.50, Gs2: 103.83,
    A2: 110.0, B2: 123.47, Cs3: 138.59, Ds3: 155.56, E3: 164.81, Fs3: 185.0, Gs3: 207.65,
    A3: 220.0, B3: 246.94, Cs4: 277.18, Ds4: 311.13, E4: 329.63, Fs4: 369.99, Gs4: 415.30,
    A4: 440.0, B4: 493.88, Cs5: 554.37, Ds5: 622.25, E5: 659.25, Fs5: 739.99, Gs5: 830.61, Cs6: 1108.73
  };
  var ROOTS = [
    [N.Cs2, N.A1, N.E2, N.B1],
    [N.E2, N.Cs2, N.A1, N.B1],
    [N.Cs2, N.Fs2, N.A1, N.Gs2],
    [N.Cs2, N.E2, N.Fs2, N.Gs2]
  ];
  // 펄스 리드 아르페지오 (코드 톤 기준 반음 배수)
  var LEAD = [
    [1, 0, 1.5, 2, 0, 1.5, 2, 3, 1, 0, 1.5, 2, 3, 2, 1.5, 0, 1, 0, 1.5, 2, 0, 1.5, 2, 3, 4, 3, 2, 1.5, 2, 0, 1.5, 0],
    [2, 0, 1.5, 2, 3, 0, 2, 1.5, 2, 0, 1.5, 2, 3, 4, 3, 2, 1, 0, 1.5, 2, 0, 1.5, 2, 3, 2, 1.5, 0, 1, 1.5, 2, 3, 0],
    [1, 1.5, 2, 3, 0, 1.5, 2, 1, 0, 1.5, 2, 3, 4, 3, 2, 1.5, 0, 1.5, 2, 3, 2, 1.5, 1, 0, 1, 0, 1.5, 2, 3, 2, 1.5, 0],
    [1, 0, 1.5, 2, 3, 2, 1.5, 0, 1, 0, 1.5, 2, 3, 4, 3, 2, 1.5, 2, 3, 4, 3, 2, 1.5, 1, 0, 1.5, 2, 3, 4, 3, 2, 1.5]
  ];
  var RIFF = [
    [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1]
  ];

  function playBgmStep() {
    if (!ready || !enabled) return;
    var s = bgmStep % 32, bar = Math.floor(bgmStep / 16) % 4, ch = bgmCh % 4, t0 = now() + 0.02;
    var root = ROOTS[ch][bar];
    // 킥 (더블 베이스풍 16분 연타)
    if (s % 4 === 0 || s === 3 || s === 7 || s === 11 || s === 14 || s === 19 || s === 23 || s === 27 || s === 30) tone(118, 0.11, 'sine', 0.26, 42, t0, musicGain);
    // 스네어 (2·4박 + 고스트)
    if (s === 4 || s === 12 || s === 20 || s === 28) { noise(0.12, 0.14, 1900, 0.7, t0, 'highpass', musicGain); tone(210, 0.08, 'triangle', 0.08, 140, t0, musicGain); }
    if (s === 15 || s === 31) noise(0.05, 0.06, 2400, 0.7, t0, 'highpass', musicGain);
    // 하이햇
    if (s % 2 === 0) noise(0.026, s % 4 === 0 ? 0.05 : 0.032, 7800, 1.3, t0, 'highpass', musicGain);
    // 드릴 타격 (4분마다) + 모루 타격 (오프비트)
    if (s % 8 === 2 || s % 8 === 6) drillPerc(0.075, t0, 0.1);
    if (s === 7 || s === 23) anvil(0.065, t0);
    // 파워코드 기타 리프
    if (RIFF[ch][s]) {
      var accent = (s % 4 === 0 || s === 6 || s === 11 || s === 14 || s === 22 || s === 27 || s === 30);
      metalGtr(root * 2, accent ? 0.2 : 0.085, accent ? 0.10 : 0.066, t0, !accent);
    }
    // 베이스 (루트 8분 + 드라이브)
    if (s % 2 === 0 || s === 7 || s === 14 || s === 23) {
      tone(root, 0.17, 'square', 0.10, null, t0, musicGain);
      tone(root / 2, 0.2, 'triangle', 0.16, null, t0, musicGain);
    }
    // 펄스 리드 아르페지오 (C# minor 코드 톤: root*2 기준 반음 배수 → 근사)
    var lr = LEAD[ch][s];
    if (lr) {
      var semi = lr === 0 ? 0 : lr === 1 ? 0 : lr === 1.5 ? 3 : lr === 2 ? 7 : lr === 3 ? 10 : 12;
      var f = root * 4 * Math.pow(2, semi / 12);
      while (f > 1300) f /= 2;
      pulse(f, 0.085, 0.05, t0, 0.25);
      if (s % 8 === 0) pulse(f * 2, 0.05, 0.025, t0 + 0.03, 0.5);
    }
    // 심층 분위기 (용암 지글 / 빙굴 바람)
    if (s === 0 && bar % 2 === 0) noise(1.2, 0.022, ch === 1 ? 320 : 620, 0.5, t0, 'lowpass', musicGain);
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
    click: function () { tone(760, 0.07, 'square', 0.07, 980); },
    back: function () { tone(540, 0.09, 'square', 0.07, 320); },
    deny: function () { tone(170, 0.16, 'square', 0.07, 120); },
    buy: function () { chord([554, 698, 831, 1108], 0.2, 'square', 0.08, 0.05); anvil(0.07, now() + 0.18); },
    unlock: function () { chord([440, 554, 659, 880, 1108], 0.4, 'square', 0.09, 0.07); anvil(0.08, now() + 0.25); },
    story: function () { tone(600 + Math.random() * 90, 0.035, 'triangle', 0.05, 660); },
    step: function () { noise(0.04, 0.05, 460, 0.7); tone(140, 0.04, 'triangle', 0.04, 96); },
    dig: function () { noise(0.07, 0.07, 1300, 2.2); tone(220, 0.05, 'sawtooth', 0.05, 320); },
    drillHit: function () { drillPerc(0.10, now(), 0.09); },
    blockBreak: function () { noise(0.12, 0.13, 640, 0.6); tone(190, 0.1, 'square', 0.07, 90); },
    rockBreak: function () { noise(0.16, 0.14, 900, 0.7); tone(240, 0.12, 'sawtooth', 0.08, 80); anvil(0.04, now()); },
    gemBreak: function () { tone(880, 0.09, 'triangle', 0.09, 1320); tone(1320, 0.12, 'triangle', 0.07, 1760, now() + 0.05); noise(0.08, 0.06, 4200, 1.4, now(), 'highpass'); },
    chain1: function () { chord([659, 831, 988, 1320], 0.2, 'square', 0.09, 0.04); noise(0.16, 0.10, 1200, 0.5); },
    chain2: function () { chord([659, 831, 988, 1320, 1661], 0.24, 'square', 0.10, 0.04); noise(0.22, 0.13, 900, 0.5); anvil(0.07, now() + 0.1); },
    chain3: function () { chord([659, 831, 988, 1320, 1661, 1976, 2637], 0.3, 'square', 0.11, 0.035); noise(0.34, 0.16, 700, 0.45); anvil(0.09, now() + 0.12); anvil(0.07, now() + 0.24); },
    landslide: function () { noise(0.55, 0.20, 220, 0.4); tone(70, 0.6, 'sawtooth', 0.15, 34); noise(0.3, 0.1, 1800, 0.5, now() + 0.1); },
    capsule: function () { tone(700, 0.1, 'sine', 0.10, 1200); tone(1200, 0.16, 'sine', 0.09, 1600, now() + 0.08); noise(0.14, 0.05, 3000, 1.5, now(), 'highpass'); },
    ore: function () { chord([659, 988, 1320, 1661, 1976], 0.3, 'triangle', 0.11, 0.06); anvil(0.08, now() + 0.2); },
    mega: function () { noise(0.7, 0.2, 2600, 0.5); tone(120, 0.7, 'sawtooth', 0.15, 900); chord([277, 415, 554, 659], 0.6, 'sawtooth', 0.06, 0.04); anvil(0.09, now() + 0.2); },
    megaEnd: function () { tone(600, 0.3, 'sawtooth', 0.09, 120); noise(0.22, 0.09, 900, 0.6); },
    jump: function () { tone(380, 0.14, 'square', 0.09, 820); noise(0.06, 0.04, 1400, 0.8); },
    land: function () { noise(0.08, 0.1, 300, 0.7); tone(110, 0.08, 'triangle', 0.09, 70); },
    boulderFall: function () { noise(0.2, 0.09, 420, 0.9); },
    boulderWarn: function () { tone(880, 0.07, 'square', 0.06, 660); tone(660, 0.07, 'square', 0.06, 880, now() + 0.09); },
    boulderCrash: function () { noise(0.24, 0.2, 360, 0.5); tone(120, 0.22, 'square', 0.12, 46); anvil(0.05, now()); },
    hurt: function () { tone(300, 0.22, 'sawtooth', 0.15, 80); noise(0.16, 0.11, 520, 0.5); },
    coin: function () { tone(1320, 0.06, 'square', 0.05, 1320); tone(1760, 0.1, 'square', 0.05, 1760, now() + 0.055); },
    gateOpen: function () { tone(140, 0.5, 'sawtooth', 0.13, 420); noise(0.4, 0.1, 800, 0.5); chord([440, 554, 659, 880], 0.4, 'square', 0.08, 0.08); },
    bossRoar: function () { tone(78, 0.9, 'sawtooth', 0.18, 44); noise(0.7, 0.15, 160, 0.4); tone(118, 0.6, 'square', 0.09, 58, now() + 0.14); },
    bossHit: function () { noise(0.1, 0.15, 460, 0.5); tone(210, 0.1, 'square', 0.09, 110); tone(660, 0.07, 'triangle', 0.06, 440, now() + 0.03); anvil(0.05, now()); },
    bossPhase: function () { tone(92, 1.0, 'sawtooth', 0.19, 220); tone(415, 0.6, 'square', 0.11, 830, now() + 0.2); noise(0.6, 0.15, 1100, 0.5); chord([311, 415, 554, 622], 0.6, 'square', 0.09, 0.1); },
    bossShot: function () { tone(620, 0.14, 'sawtooth', 0.09, 220); noise(0.08, 0.07, 1200, 0.6); },
    bossDie: function () { noise(0.95, 0.27, 220, 0.35); tone(104, 0.9, 'sawtooth', 0.18, 28); noise(0.4, 0.12, 1900, 0.5, now() + 0.1); chord([554, 659, 831, 1108, 1320], 0.7, 'square', 0.12, 0.09); },
    victory: function () { chord([440, 554, 659, 880, 1108, 1320, 1661], 0.5, 'square', 0.12, 0.085); anvil(0.09, now() + 0.3); anvil(0.08, now() + 0.5); chord([494, 622, 740, 988], 1.0, 'sawtooth', 0.05, 0.0); },
    defeat: function () { chord([415, 370, 311, 277, 233], 0.9, 'square', 0.11, 0.16); noise(0.5, 0.1, 500, 0.4); },
    warn: function () { tone(880, 0.09, 'square', 0.06, 660); tone(660, 0.09, 'square', 0.06, 880, now() + 0.12); },
    endless: function () { chord([440, 554, 659, 880, 1108, 1320], 0.5, 'square', 0.11, 0.07); noise(0.6, 0.12, 1500, 0.4); }
  };

  return {
    init: init, resume: resume, setEnabled: setEnabled, sfx: sfx,
    startBgm: startBgm, stopBgm: stopBgm, setCh: setCh,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; }
  };
})();
