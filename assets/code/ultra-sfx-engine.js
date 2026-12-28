/*!
 * UltraSFX Engine v1.0 — POINT STUDIO 공용 Web Audio 프로시저럴 사운드 모듈
 * 외부 리소스 0건. 모든 소리는 OscillatorNode / 노이즈 버퍼로 실시간 합성합니다.
 *
 * 사용 예:
 *   UltraSFX.init(); UltraSFX.resume(); UltraSFX.setEnabled(true);
 *   UltraSFX.sfx.coin(); UltraSFX.sfx.perfect(3);
 *   UltraSFX.setSizzle(0.5);           // 굽는 개수에 비례한 지글지글 앰비언트 (0~1)
 *   UltraSFX.setMusic(true);           // 매 프레임 UltraSFX.musicTick(fever) 호출
 *
 * 수록 사운드: pour(반죽 붓기) pop(토핑 톡) flip(철컥 뒤집기) perfect(콤보 상승 종소리)
 *   good(부드러운 딩) under(덜 익음 퍽) burn(탄 푸쉬이익) coin(짤랑) cheer(손님 환호)
 *   tip(팁 캐스케이드) bell(마감 딸랑) trash(쓰레기통) deny(거절) select(선택)
 *   buy(구매) arrive(손님 등장 차임) fever(피버 팡파르) tick(카운트다운 틱)
 *   + 8분음표 32스텝 겨울 멜로디 BGM (피버 시 템포 104→140 BPM)
 */
(function (global) {
  'use strict';

  var ac = null, master = null, sfxG = null, musG = null, ambG = null;
  var noiseBuf = null, sizzleGain = null, sizzleSrc = null, sizzleFilt = null;
  var ready = false, enabled = true, musOn = false, musStep = 0, musNext = 0, curFever = false;
  var lastCrackle = 0;

  // 콤보가 올라갈수록 음계가 상승하는 펜타토닉 종소리
  var PENTA = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
  // 8분음표 32스텝 겨울 멜로디 (F 메이저 펜타토닉)
  var MEL = [
    523.25, 0, 440, 523.25, 587.33, 0, 523.25, 440,
    349.23, 0, 392, 440, 523.25, 0, 587.33, 0,
    698.46, 0, 587.33, 523.25, 440, 0, 523.25, 587.33,
    523.25, 440, 392, 440, 349.23, 0, 0, 0
  ];
  var BASS = [174.61, 130.81, 174.61, 130.81, 196.00, 130.81, 174.61, 174.61];

  function now() { return ac ? ac.currentTime : 0; }

  function init() {
    if (ready) return true;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return false;
      ac = new AC();
      master = ac.createGain(); master.gain.value = enabled ? 0.9 : 0; master.connect(ac.destination);
      sfxG = ac.createGain(); sfxG.gain.value = 0.9; sfxG.connect(master);
      musG = ac.createGain(); musG.gain.value = 0.55; musG.connect(master);
      ambG = ac.createGain(); ambG.gain.value = 0.9; ambG.connect(master);

      var len = Math.floor(ac.sampleRate * 1.0);
      noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

      // 연속 지글지글 앰비언트 (밴드패스 노이즈 루프)
      sizzleSrc = ac.createBufferSource(); sizzleSrc.buffer = noiseBuf; sizzleSrc.loop = true;
      sizzleFilt = ac.createBiquadFilter(); sizzleFilt.type = 'bandpass';
      sizzleFilt.frequency.value = 3400; sizzleFilt.Q.value = 0.7;
      sizzleGain = ac.createGain(); sizzleGain.gain.value = 0;
      sizzleSrc.connect(sizzleFilt); sizzleFilt.connect(sizzleGain); sizzleGain.connect(ambG);
      sizzleSrc.start();
      ready = true;
      return true;
    } catch (e) { ready = false; return false; }
  }

  function resume() { if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} } }
  function setEnabled(v) {
    enabled = !!v;
    if (master) master.gain.setTargetAtTime(enabled ? 0.9 : 0, now(), 0.02);
    if (!enabled && sizzleGain) sizzleGain.gain.setTargetAtTime(0, now(), 0.02);
  }
  function isEnabled() { return enabled; }
  function isReady() { return ready; }

  // ---------- 저수준 합성 헬퍼 ----------
  function tone(freq, dur, type, vol, opt) {
    if (!ready || !enabled) return;
    opt = opt || {};
    var t0 = now() + (opt.delay || 0);
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + (opt.attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    if (opt.lp) {
      var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opt.lp;
      o.connect(f); f.connect(g);
    } else o.connect(g);
    g.connect(sfxG);
    o.start(t0); o.stop(t0 + dur + 0.04);
  }

  function nburst(dur, opt) {
    if (!ready || !enabled) return;
    opt = opt || {};
    var t0 = now() + (opt.delay || 0);
    var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    var f = ac.createBiquadFilter(); f.type = opt.type || 'highpass';
    f.frequency.setValueAtTime(opt.freq || 1000, t0);
    if (opt.to) f.frequency.exponentialRampToValueAtTime(Math.max(30, opt.to), t0 + dur);
    f.Q.value = opt.q || 0.8;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, opt.vol || 0.2), t0 + (opt.attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(sfxG);
    s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.05);
  }

  var sfx = {
    pour: function () { // 주전자 기울임 + "치이이익~"
      nburst(0.46, { type: 'bandpass', freq: 1500, to: 5400, q: 0.8, vol: 0.26, attack: 0.04 });
      tone(170, 0.36, 'sine', 0.09, { to: 60 });
      nburst(0.55, { type: 'highpass', freq: 5200, vol: 0.09, delay: 0.12, attack: 0.05 });
    },
    pop: function () { // 토핑 쏙
      tone(560, 0.09, 'sine', 0.17, { to: 240 });
      nburst(0.035, { type: 'highpass', freq: 3200, vol: 0.08 });
    },
    flip: function () { // 철컥!
      tone(320, 0.13, 'square', 0.12, { to: 105, lp: 1500 });
      nburst(0.07, { type: 'bandpass', freq: 1900, q: 2.4, vol: 0.2 });
    },
    perfect: function (combo) { // 콤보 올라갈수록 높은 음계의 맑은 종소리
      if (!ready || !enabled) return;
      var idx = Math.abs((combo || 0)) % PENTA.length;
      var f = PENTA[idx];
      tone(f, 0.5, 'sine', 0.24);
      tone(f * 2, 0.32, 'sine', 0.09);
      tone(f * 1.5, 0.26, 'triangle', 0.06, { delay: 0.02 });
      nburst(0.26, { type: 'highpass', freq: 6200, vol: 0.055, delay: 0.02 });
    },
    good: function () {
      tone(392, 0.22, 'triangle', 0.15);
      tone(523.25, 0.2, 'sine', 0.08, { delay: 0.035 });
    },
    under: function () { // 덜 익음 퍽
      tone(150, 0.3, 'sine', 0.17, { to: 85 });
      nburst(0.13, { type: 'lowpass', freq: 480, vol: 0.11 });
    },
    burn: function () { // 탄! 푸쉬이익
      nburst(0.8, { type: 'highpass', freq: 850, to: 3200, vol: 0.3, attack: 0.02 });
      tone(95, 0.62, 'sawtooth', 0.13, { to: 55, lp: 600 });
    },
    coin: function () { // 짤랑
      tone(1318.5, 0.09, 'square', 0.06, { lp: 4000 });
      tone(1760, 0.2, 'sine', 0.11, { delay: 0.055 });
    },
    tip: function () {
      if (!ready || !enabled) return;
      [1568, 1975.5, 2637].forEach(function (f, i) {
        tone(f, 0.16, 'sine', 0.09, { delay: i * 0.055 });
      });
    },
    cheer: function () { // 손님 환호 아르페지오
      tone(587.33, 0.16, 'triangle', 0.13);
      tone(659.25, 0.16, 'triangle', 0.13, { delay: 0.085 });
      tone(783.99, 0.34, 'triangle', 0.15, { delay: 0.17 });
      tone(1046.5, 0.4, 'sine', 0.08, { delay: 0.17 });
    },
    bell: function () { // 마감 딸랑딸랑딸랑
      for (var k = 0; k < 3; k++) {
        var d = k * 0.44;
        tone(880, 1.0, 'sine', 0.24, { delay: d });
        tone(1318.5, 0.75, 'sine', 0.085, { delay: d });
        tone(1760, 0.45, 'sine', 0.05, { delay: d });
        nburst(0.05, { type: 'highpass', freq: 4200, vol: 0.09, delay: d });
      }
    },
    trash: function () {
      nburst(0.2, { type: 'bandpass', freq: 950, to: 280, q: 1.2, vol: 0.21 });
      tone(120, 0.16, 'triangle', 0.1, { to: 65 });
    },
    deny: function () {
      tone(185, 0.11, 'square', 0.08, { to: 130, lp: 900 });
      tone(140, 0.15, 'square', 0.08, { to: 95, lp: 900, delay: 0.1 });
    },
    select: function () { tone(700, 0.07, 'sine', 0.11, { to: 940 }); },
    buy: function () {
      tone(660, 0.1, 'triangle', 0.13);
      tone(990, 0.18, 'triangle', 0.13, { delay: 0.08 });
      tone(1320, 0.32, 'sine', 0.13, { delay: 0.16 });
      nburst(0.25, { type: 'highpass', freq: 6000, vol: 0.06, delay: 0.16 });
    },
    arrive: function () { // 문 여는 차임
      tone(659.25, 0.2, 'sine', 0.075);
      tone(880, 0.28, 'sine', 0.065, { delay: 0.1 });
    },
    fever: function () {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (f, i) {
        tone(f, 0.28, 'triangle', 0.14, { delay: i * 0.07 });
        tone(f * 2, 0.2, 'sine', 0.05, { delay: i * 0.07 });
      });
    },
    tick: function () { tone(1200, 0.045, 'square', 0.055, { lp: 3000 }); }
  };

  // ---------- 앰비언트 & BGM ----------
  function setSizzle(level) { // 0 ~ 1
    if (!ready || !sizzleGain) return;
    var v = enabled ? Math.min(0.115, Math.max(0, level) * 0.11) : 0;
    sizzleGain.gain.setTargetAtTime(v, now(), 0.13);
  }
  function crackle() { // 지글지글 톡톡
    if (!ready || !enabled) return;
    var t = now();
    if (t - lastCrackle < 0.065) return;
    lastCrackle = t;
    nburst(0.035, { type: 'highpass', freq: 4200 + Math.random() * 1800, vol: 0.045 });
  }

  function playNote(f, t0, dur, type, vol, target) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(target || musG);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function playShaker(t0) {
    var s = ac.createBufferSource(); s.buffer = noiseBuf;
    var f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6200;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.028, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    s.connect(f); f.connect(g); g.connect(musG);
    s.start(t0, Math.random() * 0.5); s.stop(t0 + 0.07);
  }

  function setMusic(on) {
    musOn = !!on;
    if (musOn && ac) musNext = now() + 0.08;
  }
  function musicTick(fever) { // 매 프레임 호출 — 0.18초 앞까지 스케줄
    curFever = !!fever;
    if (!ready || !enabled || !musOn || !ac) return;
    var t = now();
    if (musNext < t - 0.6) musNext = t + 0.06;
    var stepDur = 60 / (curFever ? 140 : 104) / 2;
    var guard = 0;
    while (musNext < t + 0.18 && guard++ < 8) {
      var s = musStep % 32;
      var mf = MEL[s];
      if (mf) playNote(mf, musNext, 0.27, 'triangle', 0.085);
      if (s % 4 === 0) {
        var bf = BASS[Math.floor(musStep / 4) % BASS.length];
        playNote(bf, musNext, 0.44, 'sine', 0.15);
      }
      if (curFever && s % 2 === 0) playNote(523.25 + (s % 4) * 130, musNext, 0.08, 'square', 0.022); // 피버 하이햇 멜로디
      if (s % 2 === 1) playShaker(musNext);
      musStep++;
      musNext += stepDur;
    }
  }

  global.UltraSFX = {
    init: init, resume: resume, isReady: isReady,
    setEnabled: setEnabled, isEnabled: isEnabled,
    setSizzle: setSizzle, crackle: crackle,
    setMusic: setMusic, musicTick: musicTick,
    sfx: sfx
  };
})(typeof window !== 'undefined' ? window : this);
