/* ============================================================================
 *  MoonlitFeastSFX — 달밤 주막: 도깨비 잔치 ULTRA 프로시저럴 사운드 엔진
 *  (#007 조선 판타지 근접 무쌍 액션 × 광장 수호 RPG)
 *
 *  Web Audio 전용 (외부 파일 0):
 *   · 월광도 3연격 베기 스윙(1·2타 가볍게, 3타 회오리 웅웅) · 타격 thud · 치명타 쇳소리
 *   · 회피 구르기 후우 · 부적 설치 스탬프 · 부적 폭발 쾅 · 등불 점등 청아한 종
 *   · 도깨비 피격/소멸 · 도깨비불 · 엽전 줍기 · 비급 습득 · 웨이브 클리어 팡파레
 *   · 도깨비 왕 포효/방망이 강타/돌진 · 명절 클리어·실패
 *   · 명절 4테마 국악풍 신스 BGM (대금 선율 + 장구 장단, 92 BPM)
 *
 *  POINT STUDIO 공용 에셋 — assets/code/moonlit-feast-sfx.js
 * ========================================================================== */
window.MoonlitFeastSFX = (function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master = null, comp = null, bgmGain = null, sfxGain = null;
  var enabled = true;
  var bgmTimer = null, bgmChapter = null, bgmStep = 0, bgmNext = 0, bgmOn = false;

  function ensure() {
    if (ctx) return true;
    if (!AC) return false;
    try {
      ctx = new AC();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
      master = ctx.createGain(); master.gain.value = 0.9;
      sfxGain = ctx.createGain(); sfxGain.gain.value = 0.85;
      bgmGain = ctx.createGain(); bgmGain.gain.value = 0.0;
      sfxGain.connect(master); bgmGain.connect(master); master.connect(comp); comp.connect(ctx.destination);
      return true;
    } catch (e) { ctx = null; return false; }
  }
  function resume() {
    if (!ensure()) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  }
  function setEnabled(v) {
    enabled = !!v;
    if (master) { try { master.gain.setTargetAtTime(enabled ? 0.9 : 0, ctx.currentTime, 0.03); } catch (e) {} }
    if (!enabled) stopBgm(); else if (bgmOn && bgmChapter) startBgm(bgmChapter);
  }
  function isEnabled() { return enabled; }
  function now() { return ctx ? ctx.currentTime : 0; }

  // ---- 기본 신스 --------------------------------------------------------------
  function tone(o) {
    if (!ctx || !enabled) return;
    var t0 = now() + (o.when || 0);
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f || 440, t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t0 + (o.dur || 0.15));
    var vol = (o.vol == null ? 0.2 : o.vol);
    var a = o.attack == null ? 0.005 : o.attack;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + (o.dur || 0.15));
    osc.connect(g); g.connect(o.dest || sfxGain);
    osc.start(t0); osc.stop(t0 + (o.dur || 0.15) + 0.03);
  }
  var noiseBuf = null;
  function getNoise() {
    if (noiseBuf || !ctx) return noiseBuf;
    var len = Math.floor(ctx.sampleRate * 1.5);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  function noise(o) {
    if (!ctx || !enabled) return;
    var t0 = now() + (o.when || 0);
    var src = ctx.createBufferSource(); src.buffer = getNoise(); src.loop = true;
    var flt = ctx.createBiquadFilter();
    flt.type = o.ftype || 'bandpass';
    flt.frequency.setValueAtTime(o.freq || 1200, t0);
    if (o.freq2) flt.frequency.exponentialRampToValueAtTime(Math.max(30, o.freq2), t0 + (o.dur || 0.15));
    flt.Q.value = o.q == null ? 1.1 : o.q;
    var g = ctx.createGain();
    var vol = (o.vol == null ? 0.2 : o.vol);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + (o.attack == null ? 0.004 : o.attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + (o.dur || 0.15));
    src.connect(flt); flt.connect(g); g.connect(sfxGain);
    src.start(t0); src.stop(t0 + (o.dur || 0.15) + 0.05);
  }

  // ---- SFX 정의 ---------------------------------------------------------------
  function click() { tone({ f: 880, f2: 660, type: 'triangle', dur: 0.07, vol: 0.14 }); }
  function slash(n) {
    if (n === 3) {
      noise({ freq: 500, freq2: 2600, dur: 0.34, vol: 0.3, q: 0.9 });
      tone({ f: 170, f2: 70, type: 'sawtooth', dur: 0.3, vol: 0.16 });
      tone({ f: 720, f2: 240, type: 'triangle', dur: 0.22, vol: 0.1, when: 0.03 });
    } else {
      noise({ freq: n === 2 ? 1600 : 1100, freq2: n === 2 ? 2900 : 2200, dur: n === 2 ? 0.16 : 0.13, vol: 0.2, q: 1.4 });
      tone({ f: n === 2 ? 560 : 480, f2: 240, type: 'triangle', dur: 0.1, vol: 0.07 });
    }
  }
  function hit() {
    tone({ f: 150, f2: 55, type: 'square', dur: 0.09, vol: 0.22 });
    noise({ freq: 600, dur: 0.06, vol: 0.18, ftype: 'lowpass' });
  }
  function crit() {
    hit();
    tone({ f: 1760, f2: 880, type: 'triangle', dur: 0.16, vol: 0.16, when: 0.01 });
    tone({ f: 2637, f2: 1318, type: 'sine', dur: 0.18, vol: 0.08, when: 0.02 });
  }
  function dodge() { noise({ freq: 900, freq2: 300, dur: 0.22, vol: 0.22, q: 0.7 }); tone({ f: 260, f2: 120, type: 'sine', dur: 0.14, vol: 0.08 }); }
  function talismanPlace() { tone({ f: 620, f2: 920, type: 'triangle', dur: 0.08, vol: 0.14 }); noise({ freq: 2600, dur: 0.05, vol: 0.1 }); }
  function explode() {
    noise({ freq: 900, freq2: 90, dur: 0.5, vol: 0.42, ftype: 'lowpass', q: 0.6 });
    tone({ f: 130, f2: 42, type: 'sawtooth', dur: 0.42, vol: 0.26 });
    tone({ f: 1960, f2: 980, type: 'triangle', dur: 0.22, vol: 0.08, when: 0.02 });
  }
  function lantern() {
    tone({ f: 1046, type: 'sine', dur: 0.5, vol: 0.14 });
    tone({ f: 1568, type: 'sine', dur: 0.55, vol: 0.1, when: 0.07 });
    tone({ f: 2093, type: 'sine', dur: 0.6, vol: 0.06, when: 0.14 });
  }
  function goblinHurt() { tone({ f: 420, f2: 240, type: 'sawtooth', dur: 0.08, vol: 0.1 }); }
  function goblinDie() {
    tone({ f: 520, f2: 120, type: 'sawtooth', dur: 0.2, vol: 0.13 });
    noise({ freq: 1400, freq2: 400, dur: 0.16, vol: 0.12 });
  }
  function coin() { tone({ f: 1320, type: 'triangle', dur: 0.06, vol: 0.09 }); tone({ f: 1760, type: 'triangle', dur: 0.09, vol: 0.1, when: 0.045 }); }
  function orb() { tone({ f: 340, f2: 520, type: 'sine', dur: 0.24, vol: 0.1 }); }
  function fire() { noise({ freq: 500, freq2: 180, dur: 0.4, vol: 0.2, ftype: 'lowpass' }); }
  function upgrade() {
    [523, 659, 784, 1046].forEach(function (f, i) { tone({ f: f, type: 'triangle', dur: 0.3, vol: 0.14, when: i * 0.07 }); });
  }
  function waveClear() {
    [392, 523, 659, 784].forEach(function (f, i) { tone({ f: f, type: 'triangle', dur: 0.32, vol: 0.14, when: i * 0.08 }); });
    tone({ f: 1046, type: 'sine', dur: 0.5, vol: 0.1, when: 0.34 });
  }
  function chapterClear() {
    [392, 523, 659, 784, 1046, 1318].forEach(function (f, i) { tone({ f: f, type: 'triangle', dur: 0.42, vol: 0.15, when: i * 0.11 }); });
    tone({ f: 196, type: 'sine', dur: 0.9, vol: 0.14, when: 0.0 });
  }
  function fail() { [392, 330, 262, 196].forEach(function (f, i) { tone({ f: f, type: 'sawtooth', dur: 0.4, vol: 0.12, when: i * 0.16 }); }); }
  function bossRoar() {
    tone({ f: 110, f2: 55, type: 'sawtooth', dur: 0.7, vol: 0.32 });
    tone({ f: 164, f2: 70, type: 'square', dur: 0.6, vol: 0.12, when: 0.04 });
    noise({ freq: 320, freq2: 120, dur: 0.65, vol: 0.25, ftype: 'lowpass' });
  }
  function bossSlam() {
    tone({ f: 92, f2: 34, type: 'sawtooth', dur: 0.4, vol: 0.34 });
    noise({ freq: 420, freq2: 60, dur: 0.42, vol: 0.34, ftype: 'lowpass' });
  }
  function bossWind() { tone({ f: 200, f2: 480, type: 'sawtooth', dur: 0.5, vol: 0.1, attack: 0.2 }); }
  function bossCharge() { noise({ freq: 300, freq2: 1400, dur: 0.4, vol: 0.26, q: 0.8 }); }
  function hurt() { tone({ f: 220, f2: 90, type: 'square', dur: 0.16, vol: 0.2 }); noise({ freq: 700, dur: 0.1, vol: 0.14 }); }
  function drum() { tone({ f: 120, f2: 52, type: 'sine', dur: 0.26, vol: 0.2 }); noise({ freq: 340, dur: 0.08, vol: 0.1, ftype: 'lowpass' }); }

  // ---- BGM: 명절 4테마 국악풍 신스 --------------------------------------------
  // 16분음표(8th-note step 16/bар) 장구 장단 + 대금 5음계 선율
  // 평조 계열: 계면조 느낌의 반음(미-파) 제외한 5음계
  var BGM = {
    chuseok:   { root: 0,  scale: [0, 2, 5, 7, 9, 12, 14, 17], melody: [2, -1, 4, 3, -1, 5, 4, -1, 3, 2, -1, 4, 6, 5, -1, -1, 2, 4, 5, -1, 7, 5, 4, 3, 2, -1, 0, 2, 4, -1, 3, -1], vol: 0.10 },
    seollal:   { root: -2, scale: [0, 2, 5, 7, 9, 12, 14, 17], melody: [4, 3, 2, -1, 5, 4, -1, 3, 5, 7, 5, 4, 3, -1, 2, -1, 4, -1, 3, 2, 0, 2, 3, -1, 5, 4, 3, 2, -1, -1, 0, -1], vol: 0.095 },
    dano:      { root: 1,  scale: [0, 2, 4, 7, 9, 12, 14, 16], melody: [0, 2, 4, 5, 4, 2, -1, 4, 5, 7, 5, 4, 2, -1, 0, -1, 2, 4, 5, 4, 2, 0, -1, 2, 4, 2, 0, -1, 2, 4, -1, -1], vol: 0.095 },
    daeboreum: { root: -3, scale: [0, 2, 3, 5, 7, 10, 12, 14], melody: [5, -1, 4, 3, 2, -1, 3, 4, 5, 6, 5, -1, 4, 3, 2, -1, 5, 4, 3, 2, 0, -1, 2, 3, 4, -1, 5, 4, 3, -1, 0, -1], vol: 0.105 }
  };
  var DRUM = ['gung', '', 'deok', '', 'gung', 'gung', 'deok', '', 'gung', '', 'deok', 'deok', 'gung', '', 'deok', ''];
  var stepDur = 60 / 96 / 2; // 96 BPM, 8분음표

  function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function bgmTone(freq, dur, vol, type, when) {
    if (!ctx) return;
    var t0 = when, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t0);
    // 대금 느낌 비브라토
    var lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = 5.2; lg.gain.value = freq * 0.008;
    lfo.connect(lg); lg.connect(osc.frequency);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.04);
    g.gain.setValueAtTime(vol, t0 + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(bgmGain);
    osc.start(t0); lfo.start(t0); osc.stop(t0 + dur + 0.05); lfo.stop(t0 + dur + 0.05);
  }
  function bgmDrum(kind, when) {
    if (!ctx) return;
    var osc = ctx.createOscillator(), g = ctx.createGain();
    if (kind === 'gung') { osc.type = 'sine'; osc.frequency.setValueAtTime(104, when); osc.frequency.exponentialRampToValueAtTime(48, when + 0.22); }
    else { osc.type = 'triangle'; osc.frequency.setValueAtTime(300, when); osc.frequency.exponentialRampToValueAtTime(180, when + 0.07); }
    var v = kind === 'gung' ? 0.18 : 0.09;
    g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(v, when + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, when + (kind === 'gung' ? 0.26 : 0.1));
    osc.connect(g); g.connect(bgmGain);
    osc.start(when); osc.stop(when + 0.32);
    if (kind === 'deok') {
      var n = ctx.createBufferSource(); n.buffer = getNoise(); n.loop = true;
      var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 2;
      var ng = ctx.createGain(); ng.gain.setValueAtTime(0.06, when); ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.06);
      n.connect(f); f.connect(ng); ng.connect(bgmGain); n.start(when); n.stop(when + 0.08);
    }
  }
  function bgmTick() {
    if (!ctx || !bgmOn || !enabled || !bgmChapter) return;
    var cfg = BGM[bgmChapter] || BGM.chuseok;
    var tNow = ctx.currentTime;
    while (bgmNext < tNow + 0.25) {
      var s = bgmStep % 32;
      // melody: 32 steps = 2 bars (16 steps each); rest if -1
      var m = cfg.melody[s];
      if (m >= 0) {
        var semi = cfg.scale[m % cfg.scale.length] + (m >= cfg.scale.length ? 12 : 0);
        var f = midi(62 + cfg.root + semi);
        bgmTone(f, stepDur * (s % 4 === 0 ? 2.6 : 1.7), cfg.vol, 'triangle', bgmNext);
        bgmTone(f * 2, stepDur * 1.2, cfg.vol * 0.28, 'sine', bgmNext);
      }
      // bass drone on bar starts
      if (s % 16 === 0) bgmTone(midi(50 + cfg.root), stepDur * 7, cfg.vol * 1.1, 'sine', bgmNext);
      if (s % 16 === 8) bgmTone(midi(57 + cfg.root), stepDur * 5, cfg.vol * 0.7, 'sine', bgmNext);
      var dr = DRUM[s % 16];
      if (dr) bgmDrum(dr, bgmNext);
      bgmNext += stepDur;
      bgmStep++;
    }
  }
  function startBgm(chapter) {
    bgmChapter = chapter || bgmChapter || 'chuseok';
    bgmOn = true;
    if (!ensure()) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    if (!bgmTimer) bgmTimer = setInterval(bgmTick, 40);
    bgmStep = 0; bgmNext = ctx.currentTime + 0.08;
    try { bgmGain.gain.setTargetAtTime(enabled ? 1 : 0, ctx.currentTime, 0.4); } catch (e) {}
  }
  function stopBgm() {
    bgmOn = false;
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (bgmGain && ctx) { try { bgmGain.gain.setTargetAtTime(0, ctx.currentTime, 0.15); } catch (e) {} }
  }
  function setChapter(chapter) { if (bgmChapter !== chapter) { bgmChapter = chapter; bgmStep = 0; if (bgmOn && ctx) bgmNext = ctx.currentTime + 0.05; } }

  return {
    resume: resume, setEnabled: setEnabled, isEnabled: isEnabled,
    click: click, slash: slash, hit: hit, crit: crit, dodge: dodge,
    talismanPlace: talismanPlace, explode: explode, lantern: lantern,
    goblinHurt: goblinHurt, goblinDie: goblinDie, coin: coin, orb: orb, fire: fire,
    upgrade: upgrade, waveClear: waveClear, chapterClear: chapterClear, fail: fail,
    bossRoar: bossRoar, bossSlam: bossSlam, bossWind: bossWind, bossCharge: bossCharge,
    hurt: hurt, drum: drum,
    startBgm: startBgm, stopBgm: stopBgm, setChapter: setChapter
  };
})();
