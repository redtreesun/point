/* ============================================================================
 *  CrescendoSFX — 크레센도 나이츠: 메트로놈 검극 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용 · 외부 음원 0건.
 *  BGM: 클래식 스트링 콰르텟 × 록 드럼 퓨전 (D minor, 130 BPM)
 *       — Dm→Bb→F→C→Dm→Gm→A7→Dm 8마디, 바이올린 1 독주 멜로디 · 비올라/2nd 아르페지오
 *         · 첼로 베이스 · 록 드럼(킥/스네어/하이햇/크래시) · 메트로놈 우드블록
 *  SFX: 패링(PERFECT/GOOD/OK) · 반격 베기(SLASH) · 자세 붕괴 · CRESCENDO · UI 등 24종
 * ========================================================================== */
window.CrescendoSFX = (function () {
  'use strict';
  var AC = null, master = null, musicGain = null, enabled = true, ready = false;
  var BPM = 130, STEP_S = 60 / 130 / 4, BAR = 16;
  var timer = null, bgmOn = false, bgmTier = 0, nextStepTime = 0, stepIdx = 0;

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function now() { return AC ? AC.currentTime : 0; }

  function init() {
    if (AC) { resume(); return true; }
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      AC = new Ctx();
      master = AC.createGain(); master.gain.value = enabled ? 0.62 : 0; master.connect(AC.destination);
      musicGain = AC.createGain(); musicGain.gain.value = enabled ? 0.27 : 0; musicGain.connect(master);
      ready = true;
      return true;
    } catch (e) { ready = false; return false; }
  }
  function resume() { if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} } }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.setTargetAtTime(enabled ? 0.62 : 0, AC.currentTime, 0.03);
    if (musicGain) musicGain.gain.setTargetAtTime(enabled ? 0.27 : 0, AC.currentTime, 0.03);
  }

  // ---------------------------------------------------------------------------
  //  기본 음원
  // ---------------------------------------------------------------------------
  function tone(freq, dur, type, vol, slideTo, when, dest, lp) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.2), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      if (lp) { var f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f); f.connect(g); }
      else o.connect(g);
      g.connect(dest || master);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) {}
  }
  function noise(dur, vol, freq, q, when, type, dest) {
    if (!ready || !enabled) return;
    try {
      var t0 = when || now();
      var len = Math.max(1, Math.floor(AC.sampleRate * dur));
      var buf = AC.createBuffer(1, len, AC.sampleRate), data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5);
      var src = AC.createBufferSource(); src.buffer = buf;
      var f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
      var g = AC.createGain(); g.gain.setValueAtTime(vol || 0.15, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(dest || master); src.start(t0);
    } catch (e) {}
  }
  function chord(freqs, dur, type, vol, stagger, dest) {
    var t0 = now();
    for (var i = 0; i < freqs.length; i++) tone(freqs[i], dur, type, vol, null, t0 + (stagger || 0) * i, dest);
  }

  // ---------------------------------------------------------------------------
  //  악기 (스트링 콰르텟 × 록 드럼)
  // ---------------------------------------------------------------------------
  function strNote(midi, when, dur, vol, cutoff, pan) {
    if (!ready || !enabled) return;
    try {
      var f = mtof(midi);
      var o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
      o.type = 'sawtooth'; o2.type = 'sawtooth';
      o.frequency.setValueAtTime(f, when); o2.frequency.setValueAtTime(f * 1.006, when);
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(cutoff || 2600, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(vol || 0.06, when + 0.018);
      g.gain.setValueAtTime(vol || 0.06, when + Math.max(0.03, dur * 0.65));
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.06);
      // 비브라토
      var lfo = AC.createOscillator(), lg = AC.createGain();
      lfo.frequency.value = 5.4 + (midi % 3) * 0.25; lg.gain.value = f * 0.008;
      lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      o.connect(fl); o2.connect(fl); fl.connect(g); g.connect(musicGain);
      o.start(when); o2.start(when); lfo.start(when);
      o.stop(when + dur + 0.1); o2.stop(when + dur + 0.1); lfo.stop(when + dur + 0.1);
    } catch (e) {}
  }
  function pizzBass(midi, when, dur, vol) {
    if (!ready || !enabled) return;
    try {
      var f = mtof(midi);
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(f, when);
      g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(vol || 0.12, when + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.connect(g); g.connect(musicGain); o.start(when); o.stop(when + dur + 0.05);
      // 배음 살짝
      tone(f * 2, dur * 0.5, 'sine', (vol || 0.12) * 0.3, null, when, musicGain);
    } catch (e) {}
  }
  function brassNote(midi, when, dur, vol) {
    if (!ready || !enabled) return;
    try {
      var f = mtof(midi);
      var o = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f * 0.94, when); o.frequency.exponentialRampToValueAtTime(f, when + 0.06);
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(900, when); fl.frequency.linearRampToValueAtTime(2100, when + 0.05);
      g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(vol || 0.06, when + 0.03);
      g.gain.setValueAtTime(vol || 0.06, when + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.05);
      o.connect(fl); fl.connect(g); g.connect(musicGain); o.start(when); o.stop(when + dur + 0.1);
    } catch (e) {}
  }
  function organNote(midi, when, dur, vol) {
    if (!ready || !enabled) return;
    try {
      var f = mtof(midi);
      [1, 2, 3, 4].forEach(function (h, i) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(f * h, when);
        g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime((vol || 0.05) / (i + 1.5), when + 0.04);
        g.gain.setValueAtTime((vol || 0.05) / (i + 1.5), when + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.08);
        o.connect(g); g.connect(musicGain); o.start(when); o.stop(when + dur + 0.12);
      });
    } catch (e) {}
  }
  function kick(when, vol) {
    if (!ready || !enabled) return;
    try {
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(150, when); o.frequency.exponentialRampToValueAtTime(42, when + 0.13);
      g.gain.setValueAtTime(vol || 0.34, when); g.gain.exponentialRampToValueAtTime(0.0001, when + 0.2);
      o.connect(g); g.connect(musicGain); o.start(when); o.stop(when + 0.24);
    } catch (e) {}
  }
  function snare(when, vol) {
    noise(0.16, vol || 0.16, 1900, 0.7, when, 'bandpass', musicGain);
    tone(190, 0.09, 'triangle', (vol || 0.16) * 0.55, 120, when, musicGain);
  }
  function hat(when, vol, open) {
    noise(open ? 0.16 : 0.035, vol || 0.05, 7800, 1.1, when, 'highpass', musicGain);
  }
  function crash(when, vol) { noise(0.9, vol || 0.12, 5600, 0.6, when, 'highpass', musicGain); }
  function woodClick(when, vol) {
    tone(1750, 0.028, 'square', vol || 0.028, 1500, when, musicGain, 4000);
    noise(0.02, (vol || 0.028) * 0.7, 3200, 2.0, when, 'bandpass', musicGain);
  }

  // ---------------------------------------------------------------------------
  //  BGM 패턴 (D minor, 130 BPM, 8마디)
  // ---------------------------------------------------------------------------
  var CHORDS = [
    { tri: [50, 53, 57], bass: 38, fifth: 45 },   // Dm
    { tri: [46, 50, 53], bass: 34, fifth: 41 },   // Bb
    { tri: [53, 57, 60], bass: 41, fifth: 48 },   // F
    { tri: [48, 52, 55], bass: 36, fifth: 43 },   // C
    { tri: [50, 53, 57], bass: 38, fifth: 45 },   // Dm
    { tri: [55, 58, 62], bass: 43, fifth: 50 },   // Gm
    { tri: [57, 61, 64], bass: 45, fifth: 52 },   // A7
    { tri: [50, 53, 57], bass: 38, fifth: 45 }    // Dm
  ];
  var MELODY = [
    [74, 77, 76, 74, 69, 0, 72, 74],
    [74, 77, 79, 77, 74, 0, 72, 70],
    [69, 72, 77, 76, 74, 72, 69, 0],
    [67, 72, 76, 74, 72, 0, 70, 72],
    [74, 77, 81, 79, 77, 76, 74, 0],
    [70, 74, 79, 77, 76, 74, 70, 72],
    [73, 76, 81, 79, 76, 73, 76, 0],
    [74, 69, 74, 77, 76, 74, 69, 74]
  ];

  function scheduleStep(step, t0) {
    var bar = Math.floor(step / BAR) % 8, s = step % BAR;
    var ch = CHORDS[bar], tier = bgmTier;
    // 메트로놈 (4분음표)
    if (s % 4 === 0) woodClick(t0, s === 0 ? 0.036 : 0.026);
    // 첼로 베이스
    if (s === 0) pizzBass(ch.bass, t0, STEP_S * 5, 0.13);
    else if (s === 6) pizzBass(ch.bass, t0, STEP_S * 2.5, 0.1);
    else if (s === 8) pizzBass(ch.fifth, t0, STEP_S * 4, 0.11);
    else if (s === 12) pizzBass(ch.bass + 12, t0, STEP_S * 2.5, 0.08);
    else if (tier >= 3 && s === 14) pizzBass(ch.fifth, t0, STEP_S * 2, 0.09);
    // 비올라/2nd 바이올린 아르페지오 (8분음표)
    if (s % 2 === 0) {
      var k = s / 2, arp = [ch.tri[0] + 12, ch.tri[1] + 12, ch.tri[2] + 12, ch.tri[1] + 12, ch.tri[0] + 12, ch.tri[2] + 12, ch.tri[1] + 12, ch.tri[2] + 12];
      strNote(arp[k], t0, STEP_S * 1.7, tier === 0 ? 0.026 : 0.034, 2200);
      if (tier >= 2 && s % 4 === 2) strNote(ch.tri[0] + 24, t0 + STEP_S, STEP_S * 0.9, 0.022, 3000);
    }
    // 1st 바이올린 멜로디 (8분음표)
    if (s % 2 === 0) {
      var m = MELODY[bar][s / 2];
      if (m) strNote(m, t0, STEP_S * (s % 4 === 0 ? 1.9 : 1.55), tier >= 3 ? 0.066 : 0.056, 3200);
      if (tier >= 3 && m && s % 8 === 0) strNote(m - 12, t0, STEP_S * 3.6, 0.028, 2600);
    }
    // 금관 스탭 (제2악장 이상)
    if (tier >= 1 && (s === 0 || s === 6 || s === 8 || s === 14)) {
      brassNote(ch.tri[0] + 12, t0, STEP_S * 1.6, 0.045);
      brassNote(ch.tri[2] + 12, t0, STEP_S * 1.6, 0.035);
    }
    // 파이프 오르간 (최종 악장)
    if (tier >= 3 && s === 0) { organNote(ch.tri[0], t0, STEP_S * 15, 0.045); organNote(ch.tri[2], t0, STEP_S * 15, 0.035); }
    // 록 드럼
    var kpat = tier >= 2 ? [0, 6, 8, 10, 14] : [0, 8, 10];
    if (kpat.indexOf(s) >= 0) kick(t0, tier >= 2 ? 0.36 : 0.32);
    if (s === 4 || s === 12) snare(t0, tier >= 1 ? 0.17 : 0.14);
    if (tier >= 2 && (s === 7 || s === 15)) snare(t0, 0.06);
    if (s % 2 === 0) hat(t0, s % 4 === 2 ? 0.06 : 0.04, false);
    if (s === 14 && (bar % 2 === 1)) hat(t0, 0.07, true);
    if (tier >= 1 && s % 2 === 1) hat(t0, 0.022, false);
    if ((bar === 0 || bar === 4) && s === 0) crash(t0, 0.11);
    // 제3악장 이상 — 마지막 마디 스네어 필
    if (tier >= 2 && bar === 7 && s >= 8) snare(t0, 0.05 + (s - 8) * 0.012);
  }

  function scheduler() {
    if (!ready || !bgmOn) return;
    try {
      var horizon = AC.currentTime + 0.16;
      var guard = 0;
      while (nextStepTime < horizon && guard++ < 16) {
        scheduleStep(stepIdx, nextStepTime);
        stepIdx++; nextStepTime += STEP_S;
        if (stepIdx >= BAR * 8 * 64) stepIdx = stepIdx % (BAR * 8);
      }
    } catch (e) {}
  }
  function startBgm(tier) {
    bgmTier = tier || 0;
    if (!ready) init();
    resume();
    bgmOn = true; stepIdx = 0; nextStepTime = now() + 0.08;
    if (timer) clearInterval(timer);
    timer = setInterval(scheduler, 25);
    scheduler();
  }
  function stopBgm() {
    bgmOn = false;
    if (timer) { clearInterval(timer); timer = null; }
  }
  function setTier(t) { bgmTier = t || 0; }

  // ---------------------------------------------------------------------------
  //  SFX 24종
  // ---------------------------------------------------------------------------
  var sfx = {
    click: function () { tone(760, 0.05, 'triangle', 0.09, 980); },
    back: function () { tone(520, 0.08, 'triangle', 0.08, 340); },
    deny: function () { tone(180, 0.14, 'square', 0.05, 130); },
    buy: function () { chord([587.3, 739.99, 880], 0.18, 'triangle', 0.09, 0.04); noise(0.05, 0.04, 3200, 1.1); },
    upgrade: function () { chord([587.3, 739.99, 880, 1174.7], 0.28, 'triangle', 0.1, 0.055); noise(0.08, 0.05, 4200, 1.2); },
    unlock: function () { chord([440, 587.3, 698.5, 880, 1174.7], 0.4, 'triangle', 0.1, 0.07); },
    start: function () { chord([293.66, 440, 587.3], 0.32, 'sawtooth', 0.06, 0.04); noise(0.16, 0.06, 5200, 1); tone(146.8, 0.3, 'sine', 0.12, 110); },
    beat: function () { woodClick(now(), 0.05); },
    parry: function () { noise(0.06, 0.13, 2400, 0.9); tone(880, 0.07, 'triangle', 0.11, 1320); tone(220, 0.1, 'sine', 0.1, 140); },
    perfect: function () { noise(0.09, 0.17, 3400, 0.9); tone(1174.7, 0.09, 'triangle', 0.13, 1760); tone(587.3, 0.14, 'sine', 0.1, 440); chord([1174.7, 1568], 0.22, 'sine', 0.07, 0.02); },
    good: function () { noise(0.06, 0.11, 2200, 0.9); tone(880, 0.08, 'triangle', 0.1, 1100); },
    ok: function () { noise(0.05, 0.09, 1500, 0.9); tone(660, 0.07, 'triangle', 0.08, 740); },
    whiff: function () { noise(0.12, 0.06, 900, 0.5); tone(240, 0.12, 'sine', 0.05, 170); },
    miss: function () { noise(0.2, 0.16, 600, 0.5); tone(196, 0.22, 'sawtooth', 0.11, 92); tone(98, 0.24, 'sine', 0.1, 60); },
    slash: function () { noise(0.14, 0.19, 2900, 0.7); tone(320, 0.16, 'sawtooth', 0.09, 90); noise(0.05, 0.1, 5200, 1.2, now() + 0.02); },
    slashPerfect: function () { noise(0.2, 0.22, 3100, 0.7); tone(392, 0.2, 'sawtooth', 0.11, 78); tone(1568, 0.14, 'triangle', 0.09, 2093); chord([587.3, 880], 0.3, 'triangle', 0.07, 0.03); },
    postureBreak: function () { noise(0.26, 0.2, 1800, 0.6); tone(440, 0.16, 'square', 0.08, 110); chord([293.66, 440, 587.3], 0.36, 'triangle', 0.09, 0.05); tone(1318.5, 0.18, 'sine', 0.07, 1760, now() + 0.1); },
    stagger: function () { tone(587.3, 0.1, 'triangle', 0.08, 880); },
    crescendo: function () { noise(0.42, 0.2, 1500, 0.5); tone(146.8, 0.5, 'sawtooth', 0.13, 55); chord([293.66, 440, 587.3, 698.5, 880, 1174.7], 0.6, 'sawtooth', 0.06, 0.05); noise(0.5, 0.14, 3600, 0.8, now() + 0.1); tone(1760, 0.3, 'triangle', 0.08, 2349, now() + 0.18); },
    gaugeFull: function () { chord([880, 1174.7, 1568], 0.28, 'sine', 0.08, 0.045); noise(0.12, 0.05, 5200, 1); },
    bossHurt: function () { tone(220, 0.14, 'square', 0.09, 130); noise(0.1, 0.09, 1200, 0.8); },
    phase: function () { chord([146.8, 220, 293.66, 440], 0.5, 'sawtooth', 0.07, 0.05); noise(0.4, 0.1, 800, 0.5, now() + 0.05); tone(1174.7, 0.3, 'triangle', 0.07, 880, now() + 0.2); },
    victory: function () { chord([293.66, 440, 587.3, 739.99, 880, 1174.7], 0.7, 'triangle', 0.12, 0.09); chord([146.8, 293.66, 440], 0.95, 'sine', 0.08, 0.01); noise(0.5, 0.07, 5200, 0.8, now() + 0.3); },
    defeat: function () { chord([329.63, 311.13, 277.18, 220], 0.85, 'triangle', 0.1, 0.16); tone(110, 0.6, 'sine', 0.1, 55); }
  };

  return {
    BPM: BPM, STEP_S: STEP_S, init: init, resume: resume, setEnabled: setEnabled, sfx: sfx,
    startBgm: startBgm, stopBgm: stopBgm, setTier: setTier,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; },
    isBgmOn: function () { return bgmOn; }, tier: function () { return bgmTier; }
  };
})();
