/* ============================================================================
 *  FluffySFX — 플러피 컷: 리듬 살롱 ULTRA 프로시저럴 사운드 엔진
 *  (Web Audio API 전용 · 외부 오디오 파일 0개)
 *
 *   · 4개 대회 리듬 BGM (스케줄러 — 킥·스네어·하이햇·베이스·리드·벨, BPM 104/116/128/140)
 *   · 판정음 — PERFECT(반짝 아르페지오) · GREAT · GOOD · MISS · HOLD 틱/완료
 *   · FEVER 발동/종료 · KO 팡파레 · 우승 fanfare · 패배 · 카운트다운 · 랭크 스탬프
 *   · UI — 클릭 · 열기 · 코인 · 구매 · 해금 · 스왑
 *
 *  POINT STUDIO 공용 에셋 — assets/code/fluffy-cut-sfx.js
 * ========================================================================== */
window.FluffySFX = (function () {
  'use strict';

  var ac = null, master = null, sfxBus = null, musBus = null;
  var enabled = true, ready = false, noiseBuf = null;
  var musicOn = false, musicStage = 0, musicStep = 0, musicNext = 0;

  function now() { return ac ? ac.currentTime : 0; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function init() {
    if (ready) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.82; master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.95; sfxBus.connect(master);
      musBus = ac.createGain(); musBus.gain.value = 0.42; musBus.connect(master);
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
  }
  function isReady() { return ready; }
  function isEnabled() { return enabled; }
  function ok() { return ready && enabled && ac && ac.state !== 'closed'; }

  // --- 기본 톤 / 노이즈 -------------------------------------------------------
  function tone(type, f0, f1, dur, vol, t0, bus) {
    if (!ok()) return;
    t0 = t0 == null ? now() : t0;
    try {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t0);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + Math.min(0.012, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(bus || sfxBus);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  function noise(dur, vol, ftype, f0, f1, q, t0, bus) {
    if (!ok()) return;
    t0 = t0 == null ? now() : t0;
    try {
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
    } catch (e) {}
  }

  // --- 효과음 ----------------------------------------------------------------
  function click() { tone('triangle', 880, 700, 0.055, 0.11); }
  function uiOpen() { tone('sine', 560, 820, 0.09, 0.1); tone('sine', 820, 1100, 0.1, 0.07, now() + 0.05); }
  function coin() { var t = now(); tone('square', 1318, 1318, 0.055, 0.085, t); tone('square', 1760, 1760, 0.16, 0.085, t + 0.05); }
  function buy() { var t = now(); tone('triangle', 660, 660, 0.07, 0.12, t); tone('triangle', 880, 880, 0.07, 0.12, t + 0.06); tone('triangle', 1320, 1320, 0.18, 0.12, t + 0.12); noise(0.05, 0.09, 'highpass', 5000, null, 0.7, t); }
  function unlock() { var t = now(); var n = [392, 523.25, 659.25, 783.99, 1046.5]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.22, 0.13, t + i * 0.08); }
  function swap() { var t = now(); tone('sine', 620, 980, 0.09, 0.12, t); tone('triangle', 980, 1240, 0.09, 0.08, t + 0.05); }
  function beep(hi) { tone('square', hi ? 1040 : 680, hi ? 1040 : 680, 0.13, 0.13, now()); }
  function go() { var t = now(); tone('square', 1320, 1320, 0.36, 0.16, t); tone('triangle', 660, 660, 0.36, 0.11, t); }
  function countTick() { tone('sine', 990, 990, 0.07, 0.09); }

  function tapPerfect(combo) {
    if (!ok()) return;
    var t = now();
    var base = 784 + Math.min(combo || 0, 40) * 6;
    var sc = [1, 1.25, 1.5, 2];
    for (var i = 0; i < sc.length; i++) {
      tone('triangle', base * sc[i], base * sc[i], 0.12, 0.12 - i * 0.02, t + i * 0.028);
      tone('sine', base * sc[i] * 2, base * sc[i] * 2, 0.08, 0.045, t + i * 0.028);
    }
    noise(0.09, 0.07, 'highpass', 6500, 9000, 0.6, t);
  }
  function tapGreat() { var t = now(); tone('triangle', 659.25, 659.25, 0.11, 0.11, t); tone('triangle', 880, 880, 0.11, 0.08, t + 0.03); }
  function tapGood() { var t = now(); tone('triangle', 523.25, 523.25, 0.1, 0.1, t); }
  function miss() { var t = now(); tone('sawtooth', 233, 130, 0.2, 0.1, t); noise(0.1, 0.1, 'lowpass', 480, 200, 0.8, t); }
  function holdTick() { tone('sine', 1046.5, 1240, 0.05, 0.06); }
  function holdDone() { var t = now(); tone('triangle', 880, 1320, 0.14, 0.12, t); tone('sine', 1760, 1760, 0.16, 0.07, t + 0.05); }
  function feverStart() {
    if (!ok()) return;
    var t = now();
    var n = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093];
    for (var i = 0; i < n.length; i++) { tone('square', n[i], n[i], 0.16, 0.075, t + i * 0.045); tone('sawtooth', n[i] / 2, n[i] / 2, 0.18, 0.06, t + i * 0.045); }
    noise(0.5, 0.12, 'highpass', 5000, 9500, 0.7, t);
  }
  function feverEnd() { var t = now(); tone('triangle', 1046.5, 523.25, 0.22, 0.1, t); tone('sine', 523.25, 261.6, 0.22, 0.07, t + 0.04); }
  function ko() {
    var t = now();
    noise(0.3, 0.22, 'lowpass', 900, 160, 0.8, t);
    tone('sawtooth', 120, 48, 0.4, 0.18, t);
    var n = [392, 523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var i = 0; i < n.length; i++) tone('square', n[i], n[i], 0.2, 0.085, t + 0.22 + i * 0.07);
  }
  function fanfare() {
    var t = now();
    var seq = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5, 1568];
    var dur = [0.12, 0.12, 0.12, 0.16, 0.16, 0.24, 0.14, 0.16, 0.2, 0.5];
    var tt = t;
    for (var i = 0; i < seq.length; i++) { tone('square', seq[i], seq[i], dur[i], 0.09, tt); tone('triangle', seq[i], seq[i], dur[i], 0.1, tt); tt += dur[i] * 0.9; }
  }
  function lose() { var t = now(); var seq = [440, 415.3, 392, 329.6, 261.6]; for (var i = 0; i < seq.length; i++) tone('triangle', seq[i], seq[i] * 0.97, 0.3, 0.11, t + i * 0.17); }
  function rankStamp() { var t = now(); tone('sine', 120, 62, 0.22, 0.28, t); noise(0.12, 0.18, 'lowpass', 900, 300, 0.7, t); }

  // --- 리듬 BGM 스케줄러 (스텝 = 8분음표, 4스텝 = 1마디) -----------------------
  // 마디 스타일: 0=그루브, 1=필인(4마디마다), 2=브레이크
  var STAGE_MUS = [
    { bpm: 104, root: 48, scale: [0, 2, 4, 5, 7, 9, 11], prog: [0, 5, 3, 4], lead: 72, wave: 'triangle', bell: 84 },   // C major — 봄비 골목
    { bpm: 116, root: 50, scale: [0, 2, 3, 5, 7, 8, 10], prog: [0, 3, 5, 4], lead: 71, wave: 'square', bell: 83 },      // D minor — 구청 광장
    { bpm: 128, root: 45, scale: [0, 3, 5, 7, 10, 12, 14], prog: [0, 5, 2, 6], lead: 69, wave: 'sawtooth', bell: 81 },  // A minor — 서울
    { bpm: 140, root: 43, scale: [0, 2, 4, 5, 6, 8, 10], prog: [0, 4, 5, 3], lead: 79, wave: 'square', bell: 91 }       // G mixo — 월드
  ];
  function midi(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function setMusic(on, stage) {
    if (stage != null) { if ((stage | 0) !== musicStage) { musicStage = stage | 0; musicStep = 0; musicNext = 0; } }
    musicOn = !!on;
    if (musicOn && ac) musicNext = Math.max(musicNext, now() + 0.06);
  }
  function musicBpm() { return STAGE_MUS[musicStage % STAGE_MUS.length].bpm; }

  function musicTick() {
    if (!ok() || !musicOn) return;
    var m = STAGE_MUS[musicStage % STAGE_MUS.length];
    var stepDur = 60 / m.bpm / 2;   // 8분음표
    if (musicNext < now()) musicNext = now() + 0.05;
    var guard = 0;
    while (musicNext < now() + 0.26 && guard < 8) {
      var t0 = musicNext, st = musicStep;
      var bar = Math.floor(st / 8) % 4;   // 4마디 진행
      var eighth = st % 8;
      var degree = m.prog[bar];
      try {
        // 킥 (1·3박 = step 0,4 + 살짝 스킵)
        if (eighth % 4 === 0) {
          var ko = ac.createOscillator(), kg = ac.createGain();
          ko.type = 'sine'; ko.frequency.setValueAtTime(150, t0); ko.frequency.exponentialRampToValueAtTime(46, t0 + 0.11);
          kg.gain.setValueAtTime(0.0001, t0); kg.gain.exponentialRampToValueAtTime(0.34, t0 + 0.006); kg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
          ko.connect(kg); kg.connect(musBus); ko.start(t0); ko.stop(t0 + 0.18);
        }
        // 스네어 (2·4박 = step 2,6)
        if (eighth % 4 === 2) {
          var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
          var sf = ac.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 1850; sf.Q.value = 0.8;
          var sg = ac.createGain(); sg.gain.setValueAtTime(0.0001, t0); sg.gain.exponentialRampToValueAtTime(0.16, t0 + 0.004); sg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
          s.connect(sf); sf.connect(sg); sg.connect(musBus); s.start(t0); s.stop(t0 + 0.13);
        }
        // 하이햇 (모든 8분 + 16분 강세)
        noise(0.035, eighth % 2 ? 0.045 : 0.06, 'highpass', 7000, null, 0.7, t0, musBus);
        // 베이스 — 8분마다 스케일 근음 순환
        var bassDeg = [0, 0, 4, 0, 2, 0, 4, 0][eighth];
        var bn = m.root + m.scale[(degree + bassDeg) % m.scale.length] - (degree + bassDeg >= m.scale.length ? 12 : 0);
        tone('triangle', midi(bn), midi(bn), stepDur * 0.92, 0.2, t0, musBus);
        tone('sawtooth', midi(bn), midi(bn), stepDur * 0.5, 0.05, t0, musBus);
        // 리드 멜로디 — 4마디 패턴 (8분 중 일부)
        var leadPat = [1, 0, 1, 1, 0, 1, 0, 1];
        if (leadPat[(st + bar) % 8]) {
          var li = (st * 3 + bar * 5) % m.scale.length;
          var ln = m.lead - 12 + m.scale[(degree + li) % m.scale.length];
          tone(m.wave, midi(ln), midi(ln), stepDur * 1.2, 0.055, t0, musBus);
          if (st % 16 === 0) tone('sine', midi(ln + 12), midi(ln + 12), stepDur * 1.6, 0.04, t0, musBus);
        }
        // 벨 (2마디마다 첫 박)
        if (eighth === 0 && bar % 2 === 0) {
          tone('sine', midi(m.bell + m.scale[degree % m.scale.length]), midi(m.bell + m.scale[degree % m.scale.length]), 0.5, 0.05, t0, musBus);
        }
      } catch (e) {}
      musicStep++; musicNext = t0 + stepDur; guard++;
    }
  }

  return {
    init: init, resume: resume, setEnabled: setEnabled, isReady: isReady, isEnabled: isEnabled,
    setMusic: setMusic, musicTick: musicTick, musicBpm: musicBpm,
    click: click, uiOpen: uiOpen, coin: coin, buy: buy, unlock: unlock, swap: swap,
    beep: beep, go: go, countTick: countTick, tapPerfect: tapPerfect, tapGreat: tapGreat, tapGood: tapGood,
    miss: miss, holdTick: holdTick, holdDone: holdDone, feverStart: feverStart, feverEnd: feverEnd,
    ko: ko, fanfare: fanfare, lose: lose, rankStamp: rankStamp
  };
})();
