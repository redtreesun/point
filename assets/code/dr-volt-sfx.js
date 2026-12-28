/* ============================================================================
 *  DrVoltSFX — 닥터 볼트: 네온 바이러스 슬래시 ULTRA 프로시저럴 사운드 엔진
 *  Web Audio 전용(외부 음원 0)
 *  · BGM: 인더스트리얼 브레이크비트 × 글리치 칩 — E minor, 148 BPM
 *     kick/snare/ghost/hat/metal clang + 디스토션 소우 베이스 + 스퀘어 글리치 리드
 *     모드: title(타이틀) / battle(스테이지) / boss(보스 — 배속 햇·스네어롤·옥타브 리드)
 *     스테이지 4종마다 리드 아르페지오 패턴이 다르다.
 *  · SFX: 대시·백신 전환(3색)·킥(매치/미스매치)·벽 반사 클랑·연쇄 히트 상승음·
 *          CHAIN DETONATE 슬로모 폭발·바이러스 사망·피격·회복·코인·구매·해금·
 *          OVERDRIVE·보스 포효/격파·스테이지 클리어 팡파레·게임오버·경고 사이렌·랭크 스탬프
 * ========================================================================== */
window.DrVoltSFX = (function () {
  'use strict';

  var ctx = null, master = null, musGain = null, sfxGain = null, noiseBuf = null;
  var bgmOn = false, mode = 'battle', stageLead = 0, muted = false;
  var step = 0, nextStepTime = 0, schedTimer = null;
  var STEP = 60 / 148 / 4;        // 148 BPM 16분음표
  var musVol = 0.55, sfxVol = 0.85;

  function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

  // ---------------------------------------------------------------- 패턴
  var KICK = [
    'x.x..x..x.x..x..',
    'x..x..x..x..x.x.',
    'x.x..x..x.x..x..',
    'x..x..xx..x..x.x'
  ];
  var SNARE = [
    '....x.......x...',
    '....x..g....x..g',
    '....x.......x...',
    '....x..g..x.x.gg'
  ];
  var HAT = [
    'x.x.x.x.x.x.x.x.',
    'x.x.x.x.x.x.x.xx',
    'x.x.x.x.x.x.x.x.',
    'x.xxx.x.x.xxx.xx'
  ];
  var OHAT = [
    '......x.......x.',
    '....x.......x...',
    '......x.......x.',
    '....x.....x.....'
  ];
  var METAL = [
    'x.......x.......',
    '......x.......x.',
    'x.......x.......',
    'x...x...x...x.x.'
  ];
  // 베이스 오프셋(E2=40 기준, E 단조: E F# G A B C D)
  var BASS = [
    [0, 0, 3, 0, 5, 0, 2, 0, 0, 0, 3, 0, 7, 5, 3, 2],
    [0, 0, 3, 0, 5, 0, 7, 0, 8, 7, 5, 3, 2, 2, 0, 0],
    [0, 0, 3, 0, 5, 0, 2, 0, 0, 0, 3, 0, 7, 5, 3, 2],
    [0, 0, 10, 0, 8, 0, 7, 5, 3, 3, 5, 5, 7, 8, 10, 12]
  ];
  // 스테이지별 글리치 칩 리드 아르페지오(E4=64, E 단조)
  var LEAD = [
    [64, 67, 71, 67, 76, 0, 74, 71, 64, 67, 71, 74, 76, 79, 76, 74],
    [64, 76, 71, 76, 74, 0, 71, 74, 76, 79, 76, 71, 67, 71, 74, 72],
    [64, 0, 67, 64, 71, 64, 74, 71, 76, 0, 79, 76, 74, 71, 67, 64],
    [76, 74, 71, 67, 0, 64, 67, 71, 76, 79, 83, 79, 76, 74, 71, 0]
  ];

  // ---------------------------------------------------------------- 기본 합성기
  function tone(t, type, f0, f1, dur, vol, dest, att) {
    if (!ctx) return;
    var o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(Math.max(18, f0), t);
    if (f1 != null && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(18, f1), t + dur);
    var g = ctx.createGain();
    var a = (att == null ? 0.004 : att);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfxGain);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function noiseBurst(t, dur, vol, type, f0, f1, q, dest) {
    if (!ctx) return;
    var src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    var flt = ctx.createBiquadFilter(); flt.type = type || 'bandpass'; flt.Q.value = q || 1;
    flt.frequency.setValueAtTime(Math.max(30, f0), t);
    if (f1 != null && f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(dest || sfxGain);
    src.start(t, Math.random() * 1.4); src.stop(t + dur + 0.03);
  }

  // ---------------------------------------------------------------- BGM 악기
  function mKick(t, v) {
    tone(t, 'sine', 170, 42, 0.22, 0.9 * (v || 1), musGain, 0.002);
    noiseBurst(t, 0.03, 0.22 * (v || 1), 'lowpass', 500, 120, 1, musGain);
  }
  function mSnare(t, v) {
    noiseBurst(t, 0.11, 0.46 * (v || 1), 'bandpass', 1900, 1400, 0.8, musGain);
    tone(t, 'triangle', 230, 150, 0.08, 0.24 * (v || 1), musGain);
  }
  function mHat(t, v, open) {
    noiseBurst(t, open ? 0.14 : 0.035, 0.2 * (v || 1), 'highpass', 7600, 7000, 0.7, musGain);
  }
  function mMetal(t, v) {
    noiseBurst(t, 0.17, 0.3 * (v || 1), 'bandpass', 3200, 2100, 8, musGain);
    tone(t, 'square', 156, 90, 0.1, 0.1 * (v || 1), musGain);
  }
  function mBass(t, note, dur, v) {
    var f = midi(note);
    var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t);
    var o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.setValueAtTime(f * 0.5, t);
    var flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.Q.value = 5;
    flt.frequency.setValueAtTime(950, t); flt.frequency.exponentialRampToValueAtTime(220, t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.4 * (v || 1), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(flt); o2.connect(flt); flt.connect(g); g.connect(musGain);
    o.start(t); o.stop(t + dur + 0.03); o2.start(t); o2.stop(t + dur + 0.03);
  }
  function mLead(t, note, dur, v, glitch) {
    var f = midi(note);
    var o = ctx.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(f, t);
    if (glitch) o.frequency.exponentialRampToValueAtTime(f * 0.93, t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.115 * (v || 1), t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(musGain);
    o.start(t); o.stop(t + dur + 0.03);
  }

  function scheduleStep(i, t) {
    var bar = Math.floor(i / 16) % 4, s = i % 16;
    var kb = KICK[bar].charAt(s), sb = SNARE[bar].charAt(s), hb = HAT[bar].charAt(s);
    var ob = OHAT[bar].charAt(s), mb = METAL[bar].charAt(s);
    var lead = LEAD[stageLead % 4];
    if (mode === 'title') {
      if (s % 4 === 0) mKick(t, 0.55);
      if (hb === 'x' && s % 2 === 0) mHat(t, 0.45, false);
      if (ob === 'x') mHat(t, 0.6, true);
      if (mb === 'x' && s === 0) mMetal(t, 0.45);
      if (s % 4 === 0) mBass(t, 40 + BASS[bar][s], STEP * 3.6, 0.55);
      if (s % 2 === 0 && lead[s]) mLead(t, lead[s] - 12, STEP * 1.8, 0.55, false);
      return;
    }
    var boss = (mode === 'boss');
    if (kb === 'x') mKick(t, 1);
    if (boss && (s === 7 || s === 15)) mKick(t, 0.8);
    if (sb === 'x') mSnare(t, 0.95); else if (sb === 'g') mSnare(t, 0.3);
    if (boss && (s === 10 || s === 11 || s === 14)) mSnare(t, 0.32);
    if (hb === 'x') mHat(t, s % 4 === 0 ? 0.8 : 0.5, false); else if (boss) mHat(t, 0.3, false);
    if (ob === 'x') mHat(t, 0.7, true);
    if (mb === 'x') mMetal(t, boss ? 1 : 0.7);
    var bn = BASS[bar][s];
    if (bn || s % 4 === 0) mBass(t, 40 + bn, STEP * (bn > 8 ? 0.9 : 1.7), boss ? 0.5 : 0.42);
    var ld = lead[s];
    if (ld) {
      var lp = ld + (boss ? 12 : 0);
      mLead(t, lp, STEP * 1.45, boss ? 0.78 : 0.6, (s % 5 === 3));
      if (boss || s % 8 === 7) {
        mLead(t + STEP / 3, lp + 12, STEP * 0.28, 0.3, true);
        mLead(t + STEP * 2 / 3, lp + 12, STEP * 0.28, 0.26, true);
      }
    }
    if ((i % 64) === 60) {
      for (var r = 0; r < 4; r++) mSnare(t + STEP * r / 4, 0.36 + r * 0.13);
    }
  }

  function tick() {
    if (!ctx || !bgmOn) return;
    var nowT = ctx.currentTime;
    var guard = 0;
    while (nextStepTime < nowT + 0.14 && guard < 16) {
      if (nextStepTime >= nowT - 0.08) scheduleStep(step, Math.max(nextStepTime, nowT + 0.005));
      step++; nextStepTime += STEP; guard++;
    }
    if (nextStepTime < nowT - 0.5) nextStepTime = nowT + 0.05;
  }

  // ---------------------------------------------------------------- 공개 API
  function unlock() {
    try {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ctx.destination);
        musGain = ctx.createGain(); musGain.gain.value = musVol; musGain.connect(master);
        sfxGain = ctx.createGain(); sfxGain.gain.value = sfxVol; sfxGain.connect(master);
        // 화이트노이즈 버퍼 2초
        var len = Math.floor(ctx.sampleRate * 2);
        noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
      return true;
    } catch (e) { return false; }
  }

  function bgm(m) {
    if (!unlock()) return;
    if (m) mode = m;
    if (!bgmOn) {
      bgmOn = true; step = 0; nextStepTime = ctx.currentTime + 0.08;
      if (!schedTimer) schedTimer = setInterval(tick, 30);
    }
  }
  function stopBgm() { bgmOn = false; }
  function setStage(i) { stageLead = (i == null ? 0 : i); }
  function setMode(m) { if (m) mode = m; }
  function setMuted(b) { muted = !!b; if (master) master.gain.value = muted ? 0 : 0.8; }
  function setVolumes(mus, sfx) {
    if (mus != null) { musVol = Math.max(0, Math.min(1, mus)); if (musGain) musGain.gain.value = musVol; }
    if (sfx != null) { sfxVol = Math.max(0, Math.min(1, sfx)); if (sfxGain) sfxGain.gain.value = sfxVol; }
  }
  function duck(on) { if (musGain && ctx) musGain.gain.setTargetAtTime(on ? musVol * 0.35 : musVol, ctx.currentTime, 0.06); }

  function T() { return ctx ? ctx.currentTime : 0; }
  function guard() { return !!(ctx && !muted); }

  var sfx = {
    click: function () { if (!guard()) return; var t = T(); tone(t, 'square', 880, 1320, 0.05, 0.12); },
    back: function () { if (!guard()) return; var t = T(); tone(t, 'square', 660, 440, 0.07, 0.12); },
    tick: function () { if (!guard()) return; var t = T(); tone(t, 'square', 900, 900, 0.03, 0.06); },
    select: function (ci) {
      if (!guard()) return; var t = T(); var f = [392, 523.25, 659.25][ci % 3];
      tone(t, 'square', f, f * 1.5, 0.07, 0.15);
      tone(t + 0.045, 'triangle', f * 2, f * 2.5, 0.09, 0.12);
      noiseBurst(t, 0.04, 0.1, 'highpass', 5000, 5000, 1);
    },
    dash: function () {
      if (!guard()) return; var t = T();
      noiseBurst(t, 0.22, 0.3, 'bandpass', 500, 3800, 2);
      tone(t, 'sawtooth', 170, 540, 0.17, 0.1);
    },
    kick: function (ci, matched) {
      if (!guard()) return; var t = T(); var f = [330, 440, 660][(ci || 0) % 3];
      tone(t, 'sine', 190, 55, 0.16, 0.55);
      noiseBurst(t, 0.07, 0.4, 'bandpass', 1700 + (ci || 0) * 320, 900, 1);
      if (matched) {
        tone(t, 'triangle', f * 2, f * 2, 0.12, 0.22);
        tone(t + 0.04, 'triangle', f * 3, f * 3, 0.14, 0.16);
      } else {
        tone(t, 'square', 110, 66, 0.18, 0.2);
      }
    },
    bounce: function () {
      if (!guard()) return; var t = T();
      tone(t, 'square', 540, 240, 0.09, 0.15);
      tone(t, 'triangle', 1180, 900, 0.12, 0.1);
      noiseBurst(t, 0.08, 0.32, 'highpass', 3200, 2500, 1);
    },
    chainHit: function (n) {
      if (!guard()) return; var t = T(); var f = 520 * Math.pow(1.18, Math.max(0, n || 0));
      tone(t, 'triangle', f, f * 1.5, 0.12, 0.2);
      tone(t + 0.05, 'square', f * 2, f * 2, 0.08, 0.08);
    },
    mismatch: function () { if (!guard()) return; var t = T(); tone(t, 'sawtooth', 210, 88, 0.22, 0.22); },
    detonate: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sine', 115, 28, 0.95, 0.85);
      noiseBurst(t, 0.6, 0.5, 'lowpass', 5200, 120, 0.8);
      tone(t, 'sawtooth', 330, 78, 0.5, 0.18);
      tone(t + 0.02, 'square', 440, 110, 0.3, 0.1);
      for (var i = 0; i < 4; i++) noiseBurst(t + 0.07 + i * 0.07, 0.04, 0.24, 'bandpass', 2600 - i * 350, 2000, 3);
    },
    explode: function (i) {
      if (!guard()) return; var t = T(); var f = Math.max(60, 320 - (i || 0) * 18);
      tone(t, 'sine', f, 40, 0.22, 0.4);
      noiseBurst(t, 0.16, 0.34, 'bandpass', 1400 + (i || 0) * 110, 600, 1);
    },
    kill: function () { if (!guard()) return; var t = T(); tone(t, 'square', 540, 120, 0.11, 0.14); noiseBurst(t, 0.1, 0.24, 'highpass', 2200, 1800, 1); },
    hurt: function () { if (!guard()) return; var t = T(); tone(t, 'sawtooth', 240, 68, 0.28, 0.3); noiseBurst(t, 0.2, 0.3, 'lowpass', 900, 200, 1); },
    heal: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sine', 523, 523, 0.1, 0.16); tone(t + 0.07, 'sine', 659, 659, 0.1, 0.16); tone(t + 0.14, 'sine', 784, 784, 0.16, 0.18);
    },
    coin: function () { if (!guard()) return; var t = T(); tone(t, 'square', 1320, 1320, 0.05, 0.09); tone(t + 0.05, 'square', 1760, 1760, 0.08, 0.09); },
    buy: function () {
      if (!guard()) return; var t = T(); [523, 659, 784, 1047].forEach(function (f, i) { tone(t + i * 0.055, 'square', f, f, 0.09, 0.13); });
    },
    deny: function () { if (!guard()) return; var t = T(); tone(t, 'square', 220, 150, 0.09, 0.14); tone(t + 0.1, 'square', 180, 120, 0.12, 0.14); },
    unlock: function () {
      if (!guard()) return; var t = T(); [659, 784, 988, 1319].forEach(function (f, i) { tone(t + i * 0.07, 'triangle', f, f, 0.16, 0.17); });
    },
    overdrive: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sawtooth', 130, 520, 0.35, 0.26);
      noiseBurst(t, 0.5, 0.42, 'bandpass', 300, 4200, 1.2);
      tone(t + 0.08, 'square', 523, 1046, 0.4, 0.15);
      tone(t + 0.08, 'sine', 66, 32, 0.7, 0.6);
    },
    bossRoar: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sawtooth', 92, 46, 0.85, 0.32); tone(t, 'sawtooth', 97, 51, 0.85, 0.28);
      noiseBurst(t, 0.7, 0.28, 'lowpass', 600, 150, 2);
    },
    bossDown: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sine', 95, 26, 1.4, 0.85);
      noiseBurst(t, 1.0, 0.55, 'lowpass', 6000, 80, 0.8);
      for (var i = 0; i < 5; i++) noiseBurst(t + 0.1 + i * 0.12, 0.25, 0.38, 'bandpass', 1500 - i * 180, 400, 1.5);
      [64, 67, 71, 76, 79, 83].forEach(function (n, j) { tone(t + 0.5 + j * 0.08, 'square', midi(n), midi(n), 0.2, 0.14); });
    },
    stageClear: function () {
      if (!guard()) return; var t = T();
      [64, 67, 71, 76, 79, 83, 88].forEach(function (n, i) { tone(t + i * 0.09, 'square', midi(n), midi(n), 0.18, 0.17); });
      tone(t + 0.63, 'triangle', midi(88), midi(88), 0.6, 0.18);
    },
    gameOver: function () {
      if (!guard()) return; var t = T();
      [71, 67, 64, 59, 55].forEach(function (n, i) { tone(t + i * 0.16, 'sawtooth', midi(n), midi(n), 0.3, 0.17); });
    },
    warning: function () {
      if (!guard()) return; var t = T();
      for (var i = 0; i < 3; i++) { tone(t + i * 0.34, 'square', 880, 880, 0.14, 0.15); tone(t + i * 0.34 + 0.17, 'square', 660, 660, 0.14, 0.15); }
    },
    rankStamp: function () {
      if (!guard()) return; var t = T();
      tone(t, 'sine', 140, 45, 0.3, 0.6); noiseBurst(t, 0.1, 0.34, 'lowpass', 1200, 300, 1);
      tone(t + 0.02, 'triangle', 1046, 1046, 0.3, 0.13);
    }
  };

  return {
    unlock: unlock, bgm: bgm, stopBgm: stopBgm, setStage: setStage, setMode: setMode,
    setMuted: setMuted, setVolumes: setVolumes, duck: duck, sfx: sfx,
    info: function () { return { bpm: 148, key: 'E minor', step: STEP, mode: mode, stageLead: stageLead, bgmOn: bgmOn, muted: muted, hasCtx: !!ctx }; }
  };
})();
