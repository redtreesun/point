/* ============================================================================
 *  AstraNovaSFX — 아스트라 노바: 제로-G 도그파이트 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용 · 외부 음원 0건.
 *  BGM: 스페이스 앰비언트 × 펑크 슬랩 베이스 (F minor, 122 BPM) — 시스템별 변주
 *  SFX: 추진 · 펄스/확산/레일/프리즘 사격 · 록온 삐비빅 · 미사일 슝 · 실드 반사 ·
 *       워프 · 집중선 임팩트 폭발 · 경고 사이렌 · 승리/패배 팡파레
 * ========================================================================== */
window.AstraNovaSFX = (function () {
  'use strict';
  var AC = null, master = null, musicGain = null, enabled = true, ready = false;
  var bgmTimer = null, bgmSys = 0, bgmStep = 0;
  var STEP_MS = 123; // 16분음표 @ 122 BPM

  function init() {
    if (AC) { resume(); return true; }
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      AC = new Ctx();
      master = AC.createGain(); master.gain.value = enabled ? 0.55 : 0; master.connect(AC.destination);
      musicGain = AC.createGain(); musicGain.gain.value = enabled ? 0.22 : 0; musicGain.connect(master);
      ready = true;
      return true;
    } catch (e) { ready = false; return false; }
  }
  function resume() { if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} } }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.setTargetAtTime(enabled ? 0.55 : 0, AC.currentTime, 0.03);
    if (musicGain) musicGain.gain.setTargetAtTime(enabled ? 0.22 : 0, AC.currentTime, 0.03);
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
  function noise(dur, vol, freq, q, when, type) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var len = Math.max(1, Math.floor(AC.sampleRate * dur));
      var buf = AC.createBuffer(1, len, AC.sampleRate), data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = AC.createBufferSource(); src.buffer = buf;
      var f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
      var g = AC.createGain(); g.gain.setValueAtTime(vol || 0.15, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(master); src.start(t0);
    } catch (e) {}
  }
  function chord(notes, dur, type, vol, gap) {
    for (var i = 0; i < notes.length; i++) tone(notes[i], dur, type || 'triangle', vol || 0.12, null, now() + i * (gap || 0.06));
  }

  // ---------- 펑크 슬랩 베이스 (F minor) ----------
  var BASS_LINES = [
    [87.31, 0, 87.31, 130.81, 0, 103.83, 87.31, 0, 116.54, 0, 103.83, 174.61, 0, 155.56, 116.54, 103.83],
    [87.31, 87.31, 0, 103.83, 116.54, 0, 130.81, 0, 138.59, 0, 130.81, 103.83, 87.31, 0, 77.78, 87.31],
    [116.54, 0, 116.54, 138.59, 0, 155.56, 116.54, 0, 103.83, 103.83, 0, 130.81, 155.56, 0, 174.61, 0],
    [87.31, 0, 116.54, 0, 130.81, 138.59, 0, 155.56, 174.61, 0, 155.56, 130.81, 0, 116.54, 103.83, 87.31]
  ];
  // 패드 코드 (Fm7 → Dbmaj7 → Bbm7 → C7sus4)
  var PADS = [
    [174.61, 207.65, 261.63, 311.13],
    [138.59, 174.61, 207.65, 261.63],
    [116.54, 138.59, 174.61, 207.65],
    [130.81, 174.61, 196.0, 233.08]
  ];
  var ARP = [349.23, 415.30, 523.25, 622.25, 698.46, 830.61, 1046.5];

  function playBgmStep() {
    if (!ready || !enabled) return;
    var s = bgmStep % 16, t0 = now() + 0.02, sys = bgmSys % 4;
    var line = BASS_LINES[sys];
    // 펑크 슬랩 베이스: 짧게 톡 튀는 사각파 + 옥타브 팝
    var bf = line[s];
    if (bf) {
      tone(bf, 0.13, 'square', 0.13, bf * 0.98, t0, musicGain);
      tone(bf * 2, 0.07, 'sawtooth', 0.05, bf * 2.02, t0 + 0.02, musicGain);
      tone(bf / 2, 0.2, 'sine', 0.08, null, t0, musicGain);
    }
    // 드럼: 킥(0,8) · 스네어(4,12) · 하이햇(짝수)
    if (s % 8 === 0 || s === 6 || s === 11) tone(120, 0.14, 'sine', 0.24, 42, t0, musicGain);
    if (s === 4 || s === 12) noise(0.11, 0.12, 1900, 0.7, t0, 'highpass');
    if (s % 2 === 1) noise(0.03, 0.045, 7200, 1.2, t0, 'highpass');
    // 스페이스 패드: 4마디마다 코드 교체, 매 스텝 옅게 지속
    if (s === 0) {
      var pad = PADS[Math.floor(bgmStep / 16) % 4];
      for (var i = 0; i < pad.length; i++) {
        tone(pad[i], 3.6, 'triangle', 0.05, null, t0, musicGain);
        tone(pad[i] * 2.01, 3.2, 'sine', 0.022, null, t0 + 0.1, musicGain);
      }
    }
    // 우주 벨 아르페지오
    if (s % 4 === 2 || (s === 7 && sys % 2)) {
      var note = ARP[(bgmStep * 3 + sys * 2) % ARP.length];
      tone(note, 0.7, 'sine', 0.04, note * 1.01, t0 + 0.03, musicGain);
      tone(note * 2, 0.35, 'sine', 0.018, null, t0 + 0.05, musicGain);
    }
    bgmStep++;
  }
  function startBgm(sys) {
    bgmSys = sys || 0;
    if (!ready) init();
    resume();
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    bgmStep = 0;
    if (!ready) return;
    bgmTimer = setInterval(playBgmStep, STEP_MS);
  }
  function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
  function setSys(z) { bgmSys = z || 0; }

  var sfx = {
    click: function () { tone(740, 0.07, 'triangle', 0.1, 980); },
    back: function () { tone(520, 0.09, 'triangle', 0.09, 340); },
    deny: function () { tone(180, 0.15, 'square', 0.06, 130); },
    buy: function () { chord([523, 659, 784], 0.18, 'triangle', 0.11, 0.05); noise(0.06, 0.05, 3200, 1.1); },
    unlock: function () { chord([440, 554, 659, 880, 1108], 0.36, 'triangle', 0.12, 0.07); },
    shoot: function () { tone(920, 0.05, 'square', 0.055, 420); noise(0.03, 0.04, 2400, 0.9); },
    shootSpread: function () { tone(660, 0.08, 'sawtooth', 0.07, 280); noise(0.05, 0.06, 1500, 0.7); },
    shootRail: function () { tone(1400, 0.16, 'sawtooth', 0.1, 180); noise(0.09, 0.09, 3400, 0.8); },
    shootBeam: function () { tone(1250, 0.035, 'square', 0.035, 980); },
    lockBeep: function () { tone(1180, 0.06, 'square', 0.06, 1180); },
    lockDone: function () { tone(1560, 0.07, 'square', 0.07, 1560); tone(1560, 0.07, 'square', 0.07, 1560, now() + 0.08); },
    missile: function () { noise(0.26, 0.14, 900, 0.5); tone(240, 0.3, 'sawtooth', 0.09, 880); },
    hit: function () { noise(0.05, 0.09, 900, 0.7); tone(220, 0.06, 'square', 0.05, 140); },
    enemyDie: function () { noise(0.24, 0.16, 620, 0.45); tone(420, 0.22, 'triangle', 0.11, 120); },
    explosion: function () { noise(0.4, 0.2, 320, 0.4); tone(130, 0.36, 'sawtooth', 0.13, 44); },
    explosionBig: function () { noise(0.75, 0.26, 220, 0.35); tone(96, 0.7, 'sawtooth', 0.17, 32); noise(0.35, 0.12, 1600, 0.5, now() + 0.08); },
    hurt: function () { tone(260, 0.22, 'sawtooth', 0.14, 90); noise(0.14, 0.1, 560, 0.5); },
    shieldUp: function () { tone(420, 0.2, 'triangle', 0.1, 1260); tone(840, 0.18, 'sine', 0.06, 1680, now() + 0.04); },
    shieldReflect: function () { tone(1320, 0.12, 'square', 0.08, 660); noise(0.07, 0.07, 3600, 1.0); },
    warp: function () { noise(0.24, 0.15, 2200, 0.4); tone(880, 0.24, 'sine', 0.08, 110); },
    pickup: function () { chord([784, 988, 1175], 0.16, 'sine', 0.09, 0.045); },
    pod: function () { chord([523, 659, 784, 1046, 1318], 0.5, 'triangle', 0.12, 0.085); },
    o2warn: function () { tone(880, 0.14, 'square', 0.07, 660); tone(660, 0.14, 'square', 0.07, 880, now() + 0.16); },
    bossRoar: function () { tone(78, 0.85, 'sawtooth', 0.17, 48); noise(0.7, 0.14, 160, 0.4); tone(118, 0.6, 'triangle', 0.1, 62, now() + 0.14); },
    bossHit: function () { noise(0.08, 0.13, 480, 0.5); tone(190, 0.09, 'square', 0.08, 110); },
    phase: function () { tone(98, 0.9, 'sawtooth', 0.17, 196); tone(415, 0.6, 'triangle', 0.12, 830, now() + 0.2); noise(0.55, 0.14, 1200, 0.5); chord([311, 415, 523], 0.55, 'sine', 0.1, 0.12); },
    victory: function () { chord([523, 622, 784, 1046, 1245], 0.7, 'triangle', 0.14, 0.11); chord([392, 523, 659], 0.95, 'sine', 0.09, 0.01); },
    defeat: function () { chord([415, 349, 277, 208], 0.85, 'triangle', 0.12, 0.17); },
    alarm: function () { tone(740, 0.22, 'square', 0.06, 620); }
  };

  return {
    init: init, resume: resume, setEnabled: setEnabled, sfx: sfx,
    startBgm: startBgm, stopBgm: stopBgm, setSys: setSys,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; }
  };
})();
