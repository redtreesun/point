/* ============================================================================
 *  ArcaneCodexSFX — 아르카나 코덱스: 잃어버린 서가 ULTRA 프로시저럴 사운드 (#009)
 *
 *  Web Audio 전용(외부 파일 0):
 *   · BGM — 고딕 파이프오르간 × 첼로 챔버 (D minor · 96 BPM · 4/4)
 *           서가별 4개 화성 진행(Dm–Bb–F–A / Dm–Gm–Dm–A / Dm–C–Bb–A / Dm–Bb–Gm–A)
 *           + 보스 모드(팀파니 · 오르간 옥타브 가산)
 *   · SFX — 페이지 넘김 · 잉크 튐 · 금박 종소리 · 왁스 인장 찍기 ·
 *           카드 시전(4속성) · CHAIN BURST · 금박 방패/완벽 방어 · 타격/피격 ·
 *           치유 · 카드 뽑기 · 보상 · 승리/패배 · 클릭
 *
 *  POINT STUDIO 공용 에셋 — assets/code/arcane-codex-sfx.js
 * ========================================================================== */
window.ArcaneCodexSFX = (function () {
  'use strict';
  var ac = null, master = null, sfxBus = null, musBus = null;
  var enabled = true, ready = false, noiseBuf = null;
  var musicOn = false, musicTheme = 0, musicBoss = false, musicStep = 0, musicNext = 0;
  var timer = null;
  var BPM = 96, STEP = 60 / BPM / 4; // 16분음표 = 0.15625s
  var THEME_CHORDS = [
    [[50, 53, 57], [46, 50, 53], [53, 57, 60], [45, 49, 52]], // Dm | Bb | F  | A
    [[50, 53, 57], [43, 46, 50], [50, 53, 57], [45, 49, 52]], // Dm | Gm | Dm | A
    [[50, 53, 57], [48, 52, 55], [46, 50, 53], [45, 49, 52]], // Dm | C  | Bb | A
    [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]  // Dm | Bb | Gm | A
  ];
  // 각 4마디(64스텝) 첼로 멜로디 — [midi, startStep, durSteps]
  var THEME_MELODY = [
    [[69, 0, 6], [67, 6, 2], [65, 8, 4], [64, 12, 2], [62, 14, 2],
     [65, 16, 6], [62, 22, 2], [65, 24, 4], [69, 28, 4],
     [72, 32, 6], [69, 38, 2], [67, 40, 4], [65, 44, 4],
     [64, 48, 4], [61, 52, 4], [64, 56, 4], [69, 60, 4]],
    [[69, 0, 6], [67, 6, 2], [65, 8, 4], [64, 12, 2], [62, 14, 2],
     [70, 16, 6], [67, 22, 2], [65, 24, 2], [62, 26, 2], [67, 28, 4],
     [69, 32, 6], [65, 38, 2], [64, 40, 4], [62, 44, 4],
     [61, 48, 4], [64, 52, 4], [69, 56, 8]],
    [[69, 0, 6], [67, 6, 2], [65, 8, 4], [64, 12, 2], [62, 14, 2],
     [72, 16, 6], [67, 22, 2], [64, 24, 4], [67, 28, 4],
     [65, 32, 6], [69, 38, 2], [70, 40, 4], [65, 44, 4],
     [64, 48, 4], [61, 52, 4], [64, 56, 4], [69, 60, 4]],
    [[69, 0, 6], [67, 6, 2], [65, 8, 4], [64, 12, 2], [62, 14, 2],
     [65, 16, 6], [62, 22, 2], [65, 24, 4], [69, 28, 4],
     [67, 32, 4], [70, 36, 4], [67, 40, 4], [62, 44, 4],
     [61, 48, 6], [64, 54, 2], [69, 56, 8]]
  ];
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function now() { return ac ? ac.currentTime : 0; }
  function ok() { return ready && enabled && ac && ac.state !== 'closed'; }

  function init() {
    if (ac) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.72; master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.85; sfxBus.connect(master);
      musBus = ac.createGain(); musBus.gain.value = 0.36; musBus.connect(master);
      var len = Math.floor(ac.sampleRate * 1.4);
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
    if (master && ac) { try { master.gain.setTargetAtTime(enabled ? 0.72 : 0, ac.currentTime, 0.03); } catch (e) { master.gain.value = enabled ? 0.72 : 0; } }
  }
  function toggle() { setEnabled(!enabled); return enabled; }

  // ---------------------------------------------------------------------------
  //  프리미티브
  // ---------------------------------------------------------------------------
  function tone(freq, t, dur, gain, type, bus, freqEnd) {
    if (!ok()) return;
    try {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + Math.min(0.012, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus || sfxBus);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }
  function noise(t, dur, gain, filtType, f0, f1, q, bus) {
    if (!ok() || !noiseBuf) return;
    try {
      var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      var f = ac.createBiquadFilter(); f.type = filtType || 'bandpass';
      f.frequency.setValueAtTime(f0, t);
      if (f1) f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
      f.Q.value = q || 1;
      var g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(bus || sfxBus);
      s.start(t); s.stop(t + dur + 0.05);
    } catch (e) {}
  }
  // 오르간 노트(가산 합성) — 파이프 오르간 화음
  function organNote(midi, t, dur, gain) {
    if (!ok()) return;
    try {
      var freq = mtof(midi);
      var bus = ac.createGain(); bus.gain.setValueAtTime(0.0001, t);
      bus.gain.linearRampToValueAtTime(gain, t + 0.03);
      bus.gain.setValueAtTime(gain * 0.92, t + Math.max(0.04, dur - 0.06));
      bus.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
      bus.connect(musBus);
      var partials = [1, 2, 3, 4, 6], amps = [1, 0.52, 0.3, 0.18, 0.09];
      for (var i = 0; i < partials.length; i++) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = freq * partials[i];
        g.gain.value = amps[i];
        o.connect(g); g.connect(bus);
        o.start(t); o.stop(t + dur + 0.12);
      }
    } catch (e) {}
  }
  // 첼로 챔버 노트 — 톱니 + 삼각, 로우패스, 비브라토
  function celloNote(midi, t, dur, gain) {
    if (!ok()) return;
    try {
      var freq = mtof(midi);
      var g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.085);
      g.gain.linearRampToValueAtTime(gain * 0.82, t + Math.min(dur * 0.6, 0.5));
      g.gain.setValueAtTime(gain * 0.82, t + Math.max(0.1, dur - 0.1));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.28);
      var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.min(1800, Math.max(380, freq * 4.2)); f.Q.value = 1.1;
      f.connect(g); g.connect(musBus);
      var o1 = ac.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = freq;
      var o2 = ac.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq; o2.detune.value = 7;
      var g2 = ac.createGain(); g2.gain.value = 0.55;
      o1.connect(f); o2.connect(g2); g2.connect(f);
      var lfo = ac.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 5.1;
      var lg = ac.createGain(); lg.gain.value = 7;
      lfo.connect(lg); lg.connect(o1.detune); lg.connect(o2.detune);
      var end = t + dur + 0.34;
      o1.start(t); o2.start(t); lfo.start(t);
      o1.stop(end); o2.stop(end); lfo.stop(end);
    } catch (e) {}
  }
  function bassNote(midi, t, dur, gain) {
    if (!ok()) return;
    try {
      var freq = mtof(midi), o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      o2.type = 'triangle'; o2.frequency.value = freq; o2.detune.value = -4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); o2.connect(g); g.connect(musBus);
      o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    } catch (e) {}
  }
  function timp(t, gain) {
    if (!ok()) return;
    try {
      tone(64, t, 0.32, gain, 'sine', musBus, 42);
      noise(t, 0.09, gain * 0.6, 'lowpass', 220, 90, 0.8, musBus);
    } catch (e) {}
  }

  // ---------------------------------------------------------------------------
  //  BGM 스케줄러 (D minor, 96 BPM, 4마디 64스텝 루프)
  // ---------------------------------------------------------------------------
  function scheduleStep(step, t) {
    var bar = Math.floor(step / 16), s = step % 16;
    var chords = THEME_CHORDS[musicTheme % THEME_CHORDS.length];
    var chord = chords[bar];
    // 오르간 코드 — 매 박(4스텝)마다
    if (s % 4 === 0) {
      var dur = STEP * 4 * 0.98;
      for (var i = 0; i < chord.length; i++) organNote(chord[i], t, dur, 0.085);
      if (musicBoss) organNote(chord[2] + 12, t, dur, 0.05);
      // 페달 베이스
      if (s === 0 || s === 8) bassNote(chord[0] - 12, t, STEP * 7.6, 0.16);
    }
    // 오르간 아르페지오 — 8분음표마다 (3번째 박부터 변주)
    if (s % 2 === 0) {
      var arp = chord[(s / 2) % 3] + 12;
      organNote(arp, t, STEP * 1.8, 0.032 + (musicBoss ? 0.02 : 0));
    }
    // 첼로 멜로디
    var mel = THEME_MELODY[musicTheme % THEME_MELODY.length];
    for (var m = 0; m < mel.length; m++) {
      if (mel[m][1] === step) {
        var md = mel[m][2];
        celloNote(mel[m][0], t, md * STEP * 0.94, 0.12 + (musicBoss ? 0.035 : 0));
        // 보스 모드: 멜로디 한 옥타브 위 오르간 겹침
        if (musicBoss) organNote(mel[m][0] + 12, t, md * STEP * 0.9, 0.045);
        break;
      }
    }
    // 보스 팀파니
    if (musicBoss && (s === 0 || s === 6 || s === 8 || s === 14)) timp(t, s === 0 ? 0.22 : 0.12);
  }
  function scheduler() {
    if (!musicOn || !ready || !ac) return;
    try {
      var t = ac.currentTime;
      if (musicNext < t) musicNext = t + 0.06;
      var guard = 0;
      while (musicNext < t + 0.28 && guard < 8) {
        scheduleStep(musicStep, musicNext);
        musicNext += STEP;
        musicStep = (musicStep + 1) % 64;
        guard++;
      }
    } catch (e) {}
  }
  function startMusic(theme, boss) {
    init();
    if (theme !== undefined && theme !== null) musicTheme = theme % 4;
    musicBoss = !!boss;
    if (musicOn && timer) return;
    musicOn = true; musicStep = 0; musicNext = 0;
    if (!timer) timer = setInterval(scheduler, 40);
    try { scheduler(); } catch (e) {}
  }
  function stopMusic() { musicOn = false; if (timer) { clearInterval(timer); timer = null; } }
  function setBoss(b) { musicBoss = !!b; }

  // ---------------------------------------------------------------------------
  //  SFX
  // ---------------------------------------------------------------------------
  var sfx = {
    click: function () { tone(660, now(), 0.05, 0.05, 'triangle'); },
    page: function () { // 페이지 넘김
      noise(now(), 0.22, 0.16, 'bandpass', 900, 3600, 1.4); noise(now() + 0.05, 0.16, 0.1, 'highpass', 2600, 5200, 0.8);
    },
    ink: function () { // 잉크 튐
      noise(now(), 0.22, 0.2, 'lowpass', 1100, 180, 1.2); tone(240, now(), 0.18, 0.12, 'sine', sfxBus, 70);
    },
    bell: function () { // 금박 종소리 (FM 벨)
      var t = now();
      try {
        var car = ac.createOscillator(), mod = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain();
        car.type = 'sine'; car.frequency.value = 1318;
        mod.type = 'sine'; mod.frequency.value = 1318 * 2.76; mg.gain.value = 900;
        mod.connect(mg); mg.connect(car.frequency);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
        car.connect(g); g.connect(sfxBus); car.start(t); mod.start(t); car.stop(t + 0.9); mod.stop(t + 0.9);
      } catch (e) { tone(1318, t, 0.6, 0.1, 'sine'); }
    },
    stamp: function () { // 왁스 인장 찍기
      var t = now();
      tone(120, t, 0.16, 0.24, 'sine', sfxBus, 46);
      noise(t, 0.08, 0.22, 'lowpass', 520, 160, 0.8);
      noise(t + 0.05, 0.16, 0.07, 'highpass', 3200, 4800, 0.7);
    },
    draw: function () { noise(now(), 0.1, 0.07, 'bandpass', 1800, 4200, 1.2); },
    cast: function (elem) {
      var t = now();
      noise(t, 0.16, 0.11, 'bandpass', 700, 2400, 1.2);
      if (elem === 'flame') { noise(t, 0.22, 0.12, 'lowpass', 600, 220, 0.9); tone(330, t, 0.18, 0.06, 'sawtooth', sfxBus, 150); }
      else if (elem === 'frost') { tone(1568, t, 0.16, 0.06, 'sine', sfxBus, 2093); tone(2093, t + 0.04, 0.14, 0.04, 'sine'); }
      else if (elem === 'radiant') { tone(1050, t, 0.22, 0.07, 'triangle', sfxBus, 1400); tone(1575, t + 0.03, 0.2, 0.04, 'sine'); }
      else { tone(300, t, 0.26, 0.09, 'sawtooth', sfxBus, 90); noise(t + 0.02, 0.2, 0.08, 'lowpass', 500, 150, 1); }
    },
    chain: function () { // CHAIN BURST
      var t = now();
      [62, 65, 69, 74, 77].forEach(function (m, i) { organNote(m, t + i * 0.045, 0.7, 0.11); });
      sfx.bell();
      noise(t, 0.35, 0.14, 'highpass', 1500, 4200, 0.7);
    },
    guard: function () { // 금박 방패 전개
      var t = now();
      tone(520, t, 0.16, 0.11, 'triangle'); tone(780, t, 0.2, 0.08, 'sine'); noise(t, 0.1, 0.08, 'bandpass', 2400, 3600, 1.5);
    },
    perfect: function () { // 완벽한 방어 — 금박 종소리 + 화음
      var t = now();
      sfx.bell();
      tone(587, t, 0.5, 0.09, 'sine'); tone(880, t + 0.03, 0.5, 0.07, 'sine'); tone(1175, t + 0.06, 0.55, 0.06, 'sine');
      noise(t, 0.12, 0.1, 'highpass', 3000, 5000, 0.8);
    },
    hit: function () { noise(now(), 0.08, 0.16, 'bandpass', 900, 300, 0.9); tone(160, now(), 0.08, 0.1, 'square', sfxBus, 70); },
    hurt: function () { var t = now(); tone(180, t, 0.26, 0.2, 'sawtooth', sfxBus, 64); noise(t, 0.2, 0.16, 'lowpass', 700, 140, 0.9); },
    heal: function () { var t = now(); [65, 69, 72].forEach(function (m, i) { tone(mtof(m + 12), t + i * 0.07, 0.32, 0.06, 'sine'); }); },
    reward: function () { var t = now(); [69, 74, 77, 81].forEach(function (m, i) { tone(mtof(m), t + i * 0.08, 0.45, 0.07, 'triangle'); }); },
    victory: function () { var t = now(); [50, 57, 62, 65, 69, 74].forEach(function (m, i) { organNote(m, t + i * 0.09, 0.9, 0.09); }); celloNote(62, t + 0.2, 0.8, 0.1); },
    defeat: function () { var t = now(); [69, 65, 62, 57].forEach(function (m, i) { celloNote(m, t + i * 0.16, 0.5, 0.11); organNote(m - 12, t + i * 0.16, 0.5, 0.06); }); },
    burst: function () { var t = now(); noise(t, 0.4, 0.18, 'lowpass', 1800, 200, 0.8); tone(70, t, 0.3, 0.2, 'sine', sfxBus, 40); }
  };

  return {
    init: init, resume: resume, setEnabled: setEnabled, toggle: toggle,
    isEnabled: function () { return enabled; }, isReady: function () { return ready; },
    startMusic: startMusic, stopMusic: stopMusic, setBoss: setBoss,
    getBpm: function () { return BPM; }, getTheme: function () { return musicTheme; },
    sfx: sfx
  };
})();
