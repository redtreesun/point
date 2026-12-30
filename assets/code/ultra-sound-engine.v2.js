/*! UltraSoundEngine v2.0.0 — POINT STUDIO 공용 프리미엄 사운드 엔진
 *  assets/code/ultra-sound-engine.v2.js
 *  v1.0(assets/code/ultra-sound-engine.v1.js)은 동결·영구 보존! 이 파일은 별도 버전이며 v1 API와 호환된다.
 *  v2.0 핵심: ① 지지직/클리핑/팝 제거(헤드룸·소프트 클리퍼·6ms 이상 엔벨로프·보이스 풀·스케줄러 안정화·경량 FDN 리버브)
 *             ② 느리고 몽환적인 프리셋 4종 추가(총 10종: dawn-mist-ambient · moonlight-musicbox · rain-lofi-pad · abyss-dream-drone)
 *  사용법·버전 규칙: docs/ultra-sound-engine-guide.md
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.UltraSoundEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var VERSION = '2.0.0';

  /* ─────────────── 튜닝 상수 (모든 수치는 실측 피크 기준으로 조정) ─────────────── */
  var TUNE = {
    master: 0.68,        // 마스터 기본 게인 (v1 0.80 → 여유 확보)
    limitMax: 0.86,      // 소프트 클리퍼 천장
    guardMax: 0.90,      // 최종 가드(오버샘플 링잉 오버슈트 포함 절대 상한) — 실측 피크 <= 0.90 보장
    limitKnee: 0.66,     // 이 지점까지는 완전 선형(음색 보존), 위로만 부드럽게 눌림
    minAttack: 0.006,    // 모든 상승 최소 시간 — 팝/클릭 원천 차단 (v1 0.001~0.003)
    minRelease: 0.02,
    floor: 0.0001,       // 0 직행 금지: 항상 이 값으로 페이드
    maxVoices: 32,       // 동시 발음 상한 (저사양 폰 크랙클 방지)
    lookahead: 0.20,     // 스케줄러 룩어헤드 (v1 0.14)
    interval: 40,        // 스케줄러 인터벌 ms (v1 25 — 모바일에서 과도)
    reverbFeedback: 0.74,
    delayFeedbackMax: 0.55,
    chordSplit: 0.9      // 화음 동시 발음 시 음별 게인 정규화 계수
  };

  var SFX_NAMES = ['hit', 'critical', 'parry', 'explosion', 'dash', 'jump', 'card', 'coin', 'levelup', 'typing', 'warning', 'clear'];

  var MOODS = {
    calm:  { bpmScale: 0.94, cutoff: 0.70, gain: 0.92, layers: { core: 1, rhythm: 0.42, lead: 0.85, heavy: 0, air: 1, amb: 1 } },
    battle:{ bpmScale: 1.00, cutoff: 1.00, gain: 1.00, layers: { core: 1, rhythm: 1, lead: 1, heavy: 1, air: 0.9, amb: 1 } },
    boss:  { bpmScale: 1.10, cutoff: 1.15, gain: 1.02, layers: { core: 1, rhythm: 1.05, lead: 1.05, heavy: 1.15, air: 0.8, amb: 0.9 }, double: true },
    story: { bpmScale: 0.86, cutoff: 0.60, gain: 0.90, layers: { core: 1, rhythm: 0.28, lead: 0.9, heavy: 0, air: 1.1, amb: 1 } },
    dream: { bpmScale: 0.97, cutoff: 0.52, gain: 0.94, layers: { core: 1.06, rhythm: 0.22, lead: 0.92, heavy: 0, air: 1.15, amb: 1.1 } }
  };

  var CHORDS = {
    m: [0, 3, 7], M: [0, 4, 7], '5': [0, 7, 12], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11],
    '7': [0, 4, 7, 10], sus4: [0, 5, 7], dim: [0, 3, 6], m9: [0, 3, 7, 10, 14], M9: [0, 4, 7, 11, 14],
    add9: [0, 4, 7, 14], m6: [0, 3, 7, 9], madd9: [0, 3, 7, 14]
  };
  var NOTE_IDX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  /* ─────────────── 유틸 ─────────────── */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function noteToMidi(n) {
    if (typeof n === 'number') return n;
    var s = String(n).trim(), v = NOTE_IDX[s.charAt(0).toUpperCase()];
    if (v === undefined) return 60;
    var i = 1, c1 = s.charAt(1);
    if (c1 === '#') { v++; i = 2; } else if (c1 === 'b') { v--; i = 2; }
    var oct = parseInt(s.substring(i), 10);
    return isNaN(oct) ? 60 : v + (oct + 1) * 12;
  }
  function stepCount(b) { return b === 3 ? 12 : 16; }
  function r3(x) { return Math.round(x * 1000) / 1000; }

  function osc(c, type, f, det) {
    var o = c.createOscillator();
    o.type = type;
    o.frequency.value = clamp(f, 12, 20000);
    if (det) o.detune.value = det;
    return o;
  }
  function gain(c, v) { var g = c.createGain(); g.gain.value = v; return g; }
  function filt(c, type, f, q) {
    var b = c.createBiquadFilter();
    b.type = type; b.frequency.value = clamp(f, 20, 20000);
    if (q != null) b.Q.value = q;
    return b;
  }
  // 파라미터 스무딩(직접 값 대입 금지)
  function smooth(p, v, t, tc) {
    try { p.setTargetAtTime(v, t, tc || 0.03); }
    catch (e) { try { p.value = v; } catch (e2) {} }
  }
  // 예약된 자동화를 지우고 새로 페이드한다 (정지 직후 재생 시 묶인 게인 풀림 방지)
  function rampTo(p, v, t, dur) {
    try {
      p.cancelScheduledValues(t);
      p.setValueAtTime(Math.max(TUNE.floor, p.value), t);
      p.linearRampToValueAtTime(Math.max(TUNE.floor, v), t + Math.max(0.01, dur || 0.05));
    } catch (e) { try { p.value = v; } catch (e2) {} }
  }
  // 타격형 엔벨로프: 0.006s 이상 어택 → 지수 감쇠 → 0.0001 (0 직행 없음)
  function hitEnv(g, t, peak, attack, decay) {
    var p = g.gain, a = Math.max(TUNE.minAttack, attack || 0.008), d = Math.max(a + 0.03, decay || 0.25);
    p.setValueAtTime(TUNE.floor, t);
    p.linearRampToValueAtTime(Math.max(TUNE.floor * 2, peak), t + a);
    p.exponentialRampToValueAtTime(TUNE.floor, t + d);
    return t + d;
  }
  // 지속형 엔벨로프: 어택 → 감쇠 → 서스테인 유지 → 지수 릴리즈 → 0.0001
  function heldEnv(g, t, peak, attack, decay, sustain, hold, release) {
    var p = g.gain;
    var a = Math.max(TUNE.minAttack, attack || 0.02);
    var d = Math.max(0.02, decay == null ? 0.12 : decay);
    var r = Math.max(TUNE.minRelease, release == null ? 0.2 : release);
    var h = Math.max(a + d, hold == null ? a + d : hold);
    var sus = Math.max(TUNE.floor * 2, peak * (sustain == null ? 0.7 : sustain));
    p.setValueAtTime(TUNE.floor, t);
    p.linearRampToValueAtTime(Math.max(TUNE.floor * 2, peak), t + a);
    p.linearRampToValueAtTime(sus, t + a + d);
    p.setValueAtTime(sus, t + h);
    p.exponentialRampToValueAtTime(TUNE.floor, t + h + r);
    return t + h + r;
  }
  // 화이트 노이즈 버퍼
  function makeNoise(ctx, sec) {
    var len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  // 핑크 노이즈 버퍼(폴 켈렛 근사) — 바람·빗소리에 사용
  function makePink(ctx, sec) {
    var len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, px = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
      px = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
      b6 = w * 0.115926;
      d[i] = clamp(px * 0.11, -1, 1);
    }
    var pk = 0;
    for (var k = 0; k < len; k++) { var a = Math.abs(d[k]); if (a > pk) pk = a; }
    if (pk > 0) { var s = 0.72 / pk; for (var j = 0; j < len; j++) d[j] *= s; }
    return buf;
  }
  // 소프트 클리퍼 곡선: 선형(<=knee) → tanh(천장 max). 입력 >1도 천장에서 멈춘다.
  function softCurve(max, knee) {
    var n = 4097, c = new Float32Array(n), i, x, a, y;
    for (i = 0; i < n; i++) {
      x = (i / (n - 1)) * 2 - 1; a = Math.abs(x);
      y = a <= knee ? a : knee + (max - knee) * Math.tanh((a - knee) / (max - knee));
      c[i] = x < 0 ? -y : y;
    }
    return c;
  }
  // 항등 곡선(리미터 OFF = 1.0 하드 클립 경로) / clamp 값이 주어지면 하드 리밋 곡선
  function identityCurve(limit) {
    var n = 4097, c = new Float32Array(n), i, x, hi = limit || 1;
    for (i = 0; i < n; i++) { x = (i / (n - 1)) * 2 - 1; c[i] = clamp(x, -hi, hi); }
    return c;
  }

  /* ─────────────── 악기 (전부 6ms 이상 어택 · 0.0001 페이드) ─────────────── */
  var INST = {
    glassPiano: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.40 * vel, 0.008, 0.30, 0.32, Math.min(dur + 0.10, 2.6), 0.80);
      var o = osc(c, 'sine', f), m = osc(c, 'sine', f * 3.01), mg = gain(c, 0);
      mg.gain.setValueAtTime(Math.max(0.001, f * 2.0 * vel), t);
      mg.gain.exponentialRampToValueAtTime(Math.max(0.001, f * 0.06), t + 0.55);
      m.connect(mg); mg.connect(o.frequency); o.connect(g); g.connect(out);
      var o2 = osc(c, 'sine', f * 4.02), g2 = gain(c, 0), e2 = hitEnv(g2, t, 0.075 * vel, 0.010, 0.45);
      o2.connect(g2); g2.connect(out);
      o.start(t); o.stop(end + 0.05); m.start(t); m.stop(end + 0.05); o2.start(t); o2.stop(e2 + 0.05);
    },
    brass: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.34 * vel, 0.030, 0.09, 0.74, dur, 0.18);
      var lp = filt(c, 'lowpass', Math.max(240, f * 1.2), 1.2); lp.connect(g); g.connect(out);
      lp.frequency.linearRampToValueAtTime(Math.min(6200, f * 6 + 800), t + 0.10);
      lp.frequency.linearRampToValueAtTime(Math.max(500, f * 2.2), t + Math.max(0.14, dur));
      var o1 = osc(c, 'sawtooth', f, -6), o2 = osc(c, 'sawtooth', f, 6), tri = osc(c, 'triangle', f, 0);
      var tg = gain(c, 0.45); tri.connect(tg); tg.connect(lp); o1.connect(lp); o2.connect(lp);
      var lfo = osc(c, 'sine', 5.4), lg = gain(c, 0);
      lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(6, t + 0.4);
      lfo.connect(lg); lg.connect(o1.detune); lg.connect(o2.detune);
      [o1, o2, tri, lfo].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    electricBass: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.46 * vel, 0.008, 0.09, 0.55, dur, 0.10);
      var lp = filt(c, 'lowpass', 780, 1.8); lp.connect(g); g.connect(out);
      lp.frequency.linearRampToValueAtTime(Math.min(3400, f * 8), t + 0.05);
      lp.frequency.exponentialRampToValueAtTime(Math.max(140, f * 2.4), t + Math.max(0.14, dur * 0.9));
      var o = osc(c, 'sawtooth', f), sq = osc(c, 'square', f), sub = osc(c, 'sine', f);
      var sqg = gain(c, 0.30), subg = gain(c, 0.75);
      o.connect(lp); sq.connect(sqg); sqg.connect(lp); sub.connect(subg); subg.connect(g);
      [o, sq, sub].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    synthLead: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.28 * vel, 0.014, 0.07, 0.70, dur, 0.14);
      var lp = filt(c, 'lowpass', 620, 1.8); lp.connect(g); g.connect(out);
      lp.frequency.linearRampToValueAtTime(Math.min(7200, f * 4.5 + 1400), t + 0.06);
      lp.frequency.linearRampToValueAtTime(Math.min(5200, f * 2.2 + 400), t + Math.max(0.12, dur));
      var s1 = osc(c, 'sawtooth', f, -8), s2 = osc(c, 'sawtooth', f, 8), sq = osc(c, 'square', f * 0.5);
      var sqg = gain(c, 0.22); s1.connect(lp); s2.connect(lp); sq.connect(sqg); sqg.connect(lp);
      var lfo = osc(c, 'sine', 5.2), lg = gain(c, 0);
      lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(5, t + 0.35);
      lfo.connect(lg); lg.connect(s1.detune); lg.connect(s2.detune);
      [s1, s2, sq, lfo].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    stringsPad: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.20 * vel, 0.32, 0.35, 0.84, dur, 0.95);
      var lp = filt(c, 'lowpass', Math.min(2900, f * 3 + 460), 0.6); lp.connect(g); g.connect(out);
      var o1 = osc(c, 'sawtooth', f, -10), o2 = osc(c, 'sawtooth', f, 0), o3 = osc(c, 'sawtooth', f, 10);
      var sub = osc(c, 'triangle', f * 0.5), sg = gain(c, 0.55);
      o1.connect(lp); o2.connect(lp); o3.connect(lp); sub.connect(sg); sg.connect(lp);
      [o1, o2, o3, sub].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    organ: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.24 * vel, 0.014, 0.04, 0.95, dur, 0.09);
      g.connect(out);
      var ratios = [0.5, 1, 1.5, 2, 3, 4], amps = [0.34, 0.9, 0.36, 0.55, 0.24, 0.16], oscs = [];
      for (var i = 0; i < ratios.length; i++) {
        var o = osc(c, 'sine', f * ratios[i]), og = gain(c, amps[i]);
        o.connect(og); og.connect(g); oscs.push(o);
      }
      var lfo = osc(c, 'sine', 6.0), lg = gain(c, 3.5); lfo.connect(lg);
      oscs.forEach(function (o) { lg.connect(o.detune); o.start(t); o.stop(end + 0.05); });
      lfo.start(t); lfo.stop(end + 0.05);
      var n = c.createBufferSource(); n.buffer = E.noise; var ng = gain(c, 0);
      hitEnv(ng, t, 0.05 * vel, 0.012, 0.06);
      var hp = filt(c, 'highpass', 2200, 1); n.connect(hp); hp.connect(ng); ng.connect(out);
      n.start(t, Math.random() * 1.5); n.stop(t + 0.10);
    },
    marimba: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = hitEnv(g, t, 0.42 * vel, 0.007, 0.45);
      g.connect(out);
      var o = osc(c, 'sine', f), m = osc(c, 'sine', f * 3.93), mg = gain(c, 0);
      mg.gain.setValueAtTime(Math.max(0.001, f * 1.4 * vel), t);
      mg.gain.exponentialRampToValueAtTime(Math.max(0.001, f * 0.04), t + 0.07);
      m.connect(mg); mg.connect(o.frequency); o.connect(g);
      var p2 = osc(c, 'sine', f * 4), g2 = gain(c, 0), e2 = hitEnv(g2, t, 0.09 * vel, 0.007, 0.06);
      p2.connect(g2); g2.connect(out);
      var n = c.createBufferSource(); n.buffer = E.noise; var ng = gain(c, 0), e3 = hitEnv(ng, t, 0.10 * vel, 0.007, 0.03);
      var bp = filt(c, 'bandpass', 1500, 1.1); n.connect(bp); bp.connect(ng); ng.connect(out);
      n.start(t, Math.random() * 1.5); n.stop(e3 + 0.03);
      [o, m].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
      p2.start(t); p2.stop(e2 + 0.03);
    },
    bell: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.24 * vel, 0.008, 0.55, 0.20, Math.min(dur + 0.2, 3.4), 1.30);
      g.connect(out);
      var o = osc(c, 'sine', f), m = osc(c, 'sine', f * 3.5), mg = gain(c, 0);
      mg.gain.setValueAtTime(Math.max(0.001, f * 1.6 * vel), t);
      mg.gain.exponentialRampToValueAtTime(Math.max(0.001, f * 0.05), t + 0.8);
      m.connect(mg); mg.connect(o.frequency); o.connect(g);
      o.start(t); o.stop(end + 0.05); m.start(t); m.stop(end + 0.05);
      var parts = [[2.76, 0.12, 0.8], [5.4, 0.05, 0.35]];
      parts.forEach(function (p) {
        var x = osc(c, 'sine', f * p[0]), xg = gain(c, 0);
        var e = hitEnv(xg, t, p[1] * vel, 0.008, p[2]);
        x.connect(xg); xg.connect(out);
        x.start(t); x.stop(e + 0.05);
      });
    },
    /* ── v2.0 신규: 몽환 계열 ── */
    softPad: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.17 * vel, 0.85, 0.55, 0.86, dur, 1.55);
      var lp = filt(c, 'lowpass', Math.min(1800, f * 4 + 380), 0.5); lp.connect(g); g.connect(out);
      var o1 = osc(c, 'sawtooth', f, -7), o2 = osc(c, 'sawtooth', f, 7), o3 = osc(c, 'triangle', f * 2, 0);
      var sub = osc(c, 'sine', f * 0.5), sg = gain(c, 0.5), t3 = gain(c, 0.22);
      o1.connect(lp); o2.connect(lp); o3.connect(t3); t3.connect(lp); sub.connect(sg); sg.connect(g);
      if (E.slowLfo) {
        var dg = gain(c, 260); E.slowLfo.connect(dg); dg.connect(lp.frequency);
      }
      [o1, o2, o3, sub].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    airChoir: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.26 * vel, 0.70, 0.5, 0.80, dur, 1.45);
      var bp1 = filt(c, 'bandpass', 820, 1.4), bp2 = filt(c, 'bandpass', 1180, 1.9);
      var b1 = gain(c, 0.9), b2 = gain(c, 0.5), mixg = gain(c, 1);
      bp1.connect(b1); b1.connect(mixg); bp2.connect(b2); b2.connect(mixg); mixg.connect(g); g.connect(out);
      var o1 = osc(c, 'triangle', f, -5), o2 = osc(c, 'sawtooth', f, 6), o3 = osc(c, 'triangle', f * 2, 3);
      var g3 = gain(c, 0.25);
      o1.connect(bp1); o2.connect(bp1); o3.connect(g3); g3.connect(bp2);
      if (E.slowLfo) { var dg = gain(c, 90); E.slowLfo.connect(dg); dg.connect(bp1.frequency); dg.connect(bp2.frequency); }
      [o1, o2, o3].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    musicBox: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.42 * vel, 0.007, 0.55, 0.16, Math.min(dur + 0.05, 1.6), 0.75);
      g.connect(out);
      var o = osc(c, 'sine', f), m = osc(c, 'sine', f * 2.01), mg = gain(c, 0);
      mg.gain.setValueAtTime(Math.max(0.001, f * 1.1 * vel), t);
      mg.gain.exponentialRampToValueAtTime(Math.max(0.001, f * 0.05), t + 0.30);
      m.connect(mg); mg.connect(o.frequency); o.connect(g);
      var p2 = osc(c, 'sine', f * 5.4), g2 = gain(c, 0), e2 = hitEnv(g2, t, 0.035 * vel, 0.008, 0.25);
      p2.connect(g2); g2.connect(out);
      o.start(t); o.stop(end + 0.05); m.start(t); m.stop(end + 0.05); p2.start(t); p2.stop(e2 + 0.05);
    },
    glassBell: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.44 * vel, 0.010, 0.6, 0.16, Math.min(dur, 2.0), 2.10);
      g.connect(out);
      var parts = [[1, 1.0, 2.4], [2.76, 0.34, 1.9], [5.4, 0.16, 1.3], [8.93, 0.07, 0.8]], oscs = [];
      parts.forEach(function (p) {
        var x = osc(c, 'sine', f * p[0]), xg = gain(c, 0);
        var e = hitEnv(xg, t, 0.30 * p[1] * vel, 0.010, p[2]);
        x.connect(xg); xg.connect(g); oscs.push([x, e]);
      });
      oscs.forEach(function (pair) { pair[0].start(t); pair[0].stop(Math.max(end, pair[1]) + 0.05); });
    },
    subDrone: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.52 * vel, 0.55, 0.7, 0.94, dur, 2.40);
      var lp = filt(c, 'lowpass', 300, 0.7); lp.connect(g); g.connect(out);
      var o = osc(c, 'sine', f), o2 = osc(c, 'sine', f * 2), o3 = osc(c, 'sawtooth', f * 3);
      var g2 = gain(c, 0.18), g3 = gain(c, 0.05);
      o.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(lp);
      [o, o2, o3].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    },
    fmPad: function (E, f, t, dur, vel, out) {
      var c = E.ctx, g = gain(c, 0), end = heldEnv(g, t, 0.20 * vel, 0.95, 0.6, 0.82, dur, 1.85);
      var lp = filt(c, 'lowpass', Math.min(2600, f * 5 + 500), 0.8); lp.connect(g); g.connect(out);
      var car = osc(c, 'sine', f), mod = osc(c, 'sine', f * 1.5), mg = gain(c, 0);
      mg.gain.setValueAtTime(Math.max(0.001, f * 0.9 * vel), t);
      mg.gain.exponentialRampToValueAtTime(Math.max(0.001, f * 0.08), t + 1.8);
      mod.connect(mg); mg.connect(car.frequency); car.connect(lp);
      var o2 = osc(c, 'triangle', f * 2), g2 = gain(c, 0.22); o2.connect(g2); g2.connect(lp);
      if (E.slowLfo) { var dg = gain(c, 120); E.slowLfo.connect(dg); dg.connect(lp.frequency); }
      [car, mod, o2].forEach(function (x) { x.start(t); x.stop(end + 0.05); });
    }
  };
  var INST_NAMES = Object.keys(INST);
  // 악기별 잔향 길이(초) — 보이스 풀 점유 시간 계산용(실제 릴리즈 + 여유)
  var INST_TAIL = {
    glassPiano: 1.2, brass: 0.6, electricBass: 0.4, synthLead: 0.5, stringsPad: 1.7, organ: 0.4,
    marimba: 0.8, bell: 2.4, softPad: 2.0, airChoir: 2.0, musicBox: 1.4, glassBell: 3.0,
    subDrone: 3.4, fmPad: 2.4
  };
  function tailOf(inst) { return INST_TAIL[inst] || 1.2; }

  /* ─────────────── 드럼 (전 타격 6ms 이상 어택) ─────────────── */
  function drum(E, kind, t, v, mk) {
    var c = E.ctx, out = E.musicBus, r = Math.random;
    function nz(type, freq, q, peak, d, atk, f2, sw) {
      var n = c.createBufferSource(); n.buffer = E.noise;
      var f = filt(c, type, freq, q), g = gain(c, 0);
      if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + (sw || d));
      var e = hitEnv(g, t, peak, atk || 0.006, d);
      n.connect(f); f.connect(g); g.connect(out);
      n.start(t, r() * 1.5); n.stop(e + 0.04);
    }
    function tone(type, f, f2, peak, d, atk, sw, to) {
      var o = osc(c, type, f), g = gain(c, 0);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + (sw || d));
      var e = hitEnv(g, t, peak, atk || 0.006, d);
      o.connect(g); g.connect(to || out);
      o.start(t); o.stop(e + 0.04);
    }
    if (kind === 'kick') {
      tone('sine', 150, 47, 0.92 * v, 0.34, 0.006, 0.10);
      nz('highpass', 1500, 1, 0.16 * v, 0.022, 0.006);
    } else if (kind === 'snare') {
      if (mk === 'o') v *= 0.42;
      nz('bandpass', 1900, 0.75, 0.44 * v, 0.18, 0.005);
      tone('triangle', 195, 110, 0.26 * v, 0.09, 0.005, 0.07);
    } else if (kind === 'hat') {
      var open = mk === 'o';
      nz('highpass', 7200, 1, (open ? 0.15 : 0.19) * v, open ? 0.20 : 0.05, 0.005);
    } else if (kind === 'clap') {
      var n = c.createBufferSource(); n.buffer = E.noise;
      var f = filt(c, 'bandpass', 1250, 1.2), g = gain(c, 0) , p = g.gain;
      p.setValueAtTime(TUNE.floor, t);
      p.linearRampToValueAtTime(0.44 * v, t + 0.006);
      p.exponentialRampToValueAtTime(0.06 * v, t + 0.022);
      p.linearRampToValueAtTime(0.38 * v, t + 0.034);
      p.exponentialRampToValueAtTime(0.06 * v, t + 0.050);
      p.linearRampToValueAtTime(0.32 * v, t + 0.062);
      p.exponentialRampToValueAtTime(TUNE.floor, t + 0.24);
      n.connect(f); f.connect(g); g.connect(out);
      n.start(t, r() * 1.5); n.stop(t + 0.28);
    } else if (kind === 'tom') {
      tone('sine', 180, 82, 0.62 * v, 0.30, 0.006, 0.16);
    } else if (kind === 'rim') {
      nz('bandpass', 2600, 3.5, 0.22 * v, 0.045, 0.006);
      tone('square', 1650, 0, 0.07 * v, 0.03, 0.006);
    } else if (kind === 'shaker') {
      nz('highpass', 6200, 1, 0.13 * v, 0.085, 0.020);
    } else if (kind === 'brush') {
      nz('bandpass', 1600, 0.8, 0.16 * v, 0.15, 0.014);
      nz('highpass', 5200, 1, 0.05 * v, 0.10, 0.018);
    }
  }

  /* ─────────────── 노이즈 베드 (바람 · 빗소리 · LP 잡음) ─────────────── */
  function bed(E, kind, t, dur, v, out) {
    var c = E.ctx, atk = Math.min(1.2, Math.max(0.25, dur * 0.22));
    function noiseLayer(buf, type, freq, q, gainV, hp) {
      var s = c.createBufferSource(); s.buffer = buf; s.loop = true;
      var f = filt(c, type, freq, q), g = gain(c, 0);
      var p = g.gain;
      p.setValueAtTime(TUNE.floor, t);
      p.linearRampToValueAtTime(gainV, t + atk);
      p.setValueAtTime(gainV, t + Math.max(atk + 0.05, dur - 0.35));
      p.exponentialRampToValueAtTime(TUNE.floor, t + dur + 0.45);
      var node = s;
      if (hp) { var h = filt(c, 'highpass', hp, 0.7); node.connect(h); node = h; }
      node.connect(f); f.connect(g); g.connect(out);
      s.start(t, Math.random() * 2); s.stop(t + dur + 0.5);
      return f;
    }
    if (kind === 'wind') {
      var wf = noiseLayer(E.pink, 'lowpass', 620, 0.6, 0.42 * v);
      noiseLayer(E.pink, 'bandpass', 1150, 0.5, 0.12 * v);
      if (wf && E.slowLfo) { var dg = gain(c, 160); E.slowLfo.connect(dg); dg.connect(wf.frequency); }
    } else if (kind === 'rain') {
      noiseLayer(E.pink, 'highpass', 1900, 0.5, 0.30 * v);
      noiseLayer(E.noise, 'bandpass', 4200, 0.4, 0.10 * v);
      noiseLayer(E.pink, 'lowpass', 700, 0.5, 0.10 * v);
    } else if (kind === 'vinyl') {
      // LP판 잡음: 아주 작은 불규칙 틱
      var count = Math.max(4, Math.round(dur * 3));
      for (var i = 0; i < count; i++) {
        var tt = t + Math.max(0.1, dur * 0.9) * Math.random();
        var n = c.createBufferSource(); n.buffer = E.noise;
        var bp = filt(c, 'bandpass', 3200 + Math.random() * 2600, 6), g = gain(c, 0);
        var e = hitEnv(g, tt, (0.04 + Math.random() * 0.05) * v, 0.006, 0.02);
        n.connect(bp); bp.connect(g); g.connect(out);
        n.start(tt, Math.random() * 2); n.stop(e + 0.02);
      }
    }
  }

  /* ─────────────── SFX 12종 ─────────────── */
  function nHit(E, t, o) {
    var c = E.ctx, s = c.createBufferSource(); s.buffer = E.noise; s.loop = true;
    var f = filt(c, o.type || 'bandpass', o.f, o.q || 1);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + (o.sw || o.d));
    var g = gain(c, 0), e = hitEnv(g, t, o.peak, Math.max(0.006, o.a || 0.006), o.d);
    s.connect(f); f.connect(g); g.connect(E.sfxBus);
    s.start(t, Math.random() * 1.5); s.stop(e + 0.05);
  }
  function tHit(E, t, o) {
    var c = E.ctx, x = osc(c, o.type || 'sine', o.f);
    if (o.f2) x.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + (o.sw || o.d));
    var g = gain(c, 0), e = hitEnv(g, t, o.peak, Math.max(0.006, o.a || 0.006), o.d);
    x.connect(g); g.connect(E.sfxBus);
    x.start(t); x.stop(e + 0.05);
  }
  function fmHit(E, t, o) {
    var c = E.ctx, cr = osc(c, 'sine', o.f), m = osc(c, 'sine', o.f * (o.ratio || 2)), mg = gain(c, 0);
    mg.gain.setValueAtTime(Math.max(0.001, o.f * (o.idx || 3)), t);
    mg.gain.exponentialRampToValueAtTime(Math.max(0.001, o.f * 0.02), t + (o.md || o.d * 0.7));
    m.connect(mg); mg.connect(cr.frequency);
    var g = gain(c, 0), e = hitEnv(g, t, o.peak, Math.max(0.006, o.a || 0.006), o.d);
    cr.connect(g); g.connect(E.sfxBus);
    cr.start(t); m.start(t); cr.stop(e + 0.05); m.stop(e + 0.05);
  }
  var SFX = {
    hit: function (E, t, g, p) {
      tHit(E, t, { f: 180 * p, f2: 52 * p, peak: 0.62 * g, d: 0.16, sw: 0.10 });
      nHit(E, t, { type: 'bandpass', f: 1900 * p, q: 1.1, peak: 0.36 * g, d: 0.07 });
      tHit(E, t, { type: 'triangle', f: 110 * p, f2: 45 * p, peak: 0.26 * g, d: 0.12 });
    },
    critical: function (E, t, g, p) {
      tHit(E, t, { f: 210 * p, f2: 55 * p, peak: 0.66 * g, d: 0.22, sw: 0.14 });
      nHit(E, t, { type: 'highpass', f: 2800, peak: 0.34 * g, d: 0.07 });
      fmHit(E, t + 0.01, { f: 1560 * p, ratio: 3.5, idx: 2.2, peak: 0.22 * g, d: 0.5, md: 0.12 });
      fmHit(E, t + 0.05, { f: 2340 * p, ratio: 1.5, idx: 1.6, peak: 0.11 * g, d: 0.35, md: 0.10 });
    },
    parry: function (E, t, g, p) {
      fmHit(E, t, { f: 2700 * p, ratio: 1.41, idx: 2.8, peak: 0.30 * g, d: 0.42, md: 0.18 });
      nHit(E, t, { type: 'bandpass', f: 6000, f2: 1800, sw: 0.14, q: 3, peak: 0.34 * g, d: 0.14 });
      tHit(E, t, { f: 320 * p, f2: 140 * p, peak: 0.28 * g, d: 0.10, type: 'triangle' });
    },
    explosion: function (E, t, g, p) {
      nHit(E, t, { type: 'lowpass', f: 3200, f2: 160, sw: 0.5, q: 0.8, peak: 0.72 * g, d: 0.75, a: 0.008 });
      tHit(E, t, { f: 95 * p, f2: 30 * p, peak: 0.62 * g, d: 0.6, sw: 0.4, a: 0.008 });
      nHit(E, t, { type: 'highpass', f: 1800, peak: 0.26 * g, d: 0.05 });
    },
    dash: function (E, t, g, p) {
      nHit(E, t, { type: 'bandpass', f: 420, f2: 3400, sw: 0.09, q: 2.2, peak: 0.36 * g, d: 0.26, a: 0.022 });
      nHit(E, t + 0.08, { type: 'bandpass', f: 3000, f2: 600, sw: 0.16, q: 2, peak: 0.22 * g, d: 0.16, a: 0.012 });
      tHit(E, t, { type: 'triangle', f: 220 * p, f2: 520 * p, peak: 0.14 * g, d: 0.14 });
    },
    jump: function (E, t, g, p) {
      tHit(E, t, { type: 'square', f: 280 * p, f2: 720 * p, sw: 0.10, peak: 0.15 * g, d: 0.18, a: 0.007 });
      tHit(E, t, { f: 280 * p, f2: 720 * p, sw: 0.10, peak: 0.24 * g, d: 0.18, a: 0.007 });
    },
    card: function (E, t, g, p) {
      nHit(E, t, { type: 'bandpass', f: 2000, f2: 6500, sw: 0.08, q: 1.4, peak: 0.22 * g, d: 0.10, a: 0.010 });
      tHit(E, t + 0.06, { f: 1320 * p, peak: 0.15 * g, d: 0.12 });
      fmHit(E, t + 0.07, { f: 1760 * p, ratio: 2, idx: 1.2, peak: 0.10 * g, d: 0.25, md: 0.08 });
    },
    coin: function (E, t, g, p) {
      tHit(E, t, { type: 'square', f: 988 * p, peak: 0.14 * g, d: 0.07, a: 0.006 });
      tHit(E, t, { f: 1976 * p, peak: 0.07 * g, d: 0.07, a: 0.006 });
      tHit(E, t + 0.06, { type: 'square', f: 1319 * p, peak: 0.14 * g, d: 0.30, a: 0.006 });
      tHit(E, t + 0.06, { f: 1319 * p, peak: 0.12 * g, d: 0.32, a: 0.006 });
    },
    levelup: function (E, t, g, p) {
      var ns = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568], i;
      for (i = 0; i < ns.length; i++) {
        var tt = t + i * 0.065;
        tHit(E, tt, { type: 'triangle', f: ns[i] * p, peak: 0.18 * g, d: 0.32, a: 0.007 });
        fmHit(E, tt, { f: ns[i] * p, ratio: 2, idx: 1.3, peak: 0.09 * g, d: 0.4, md: 0.12 });
      }
      nHit(E, t + 0.2, { type: 'highpass', f: 5000, peak: 0.08 * g, d: 0.5, a: 0.18 });
    },
    typing: function (E, t, g, p) {
      var j = (0.85 + Math.random() * 0.3) * p;
      nHit(E, t, { type: 'bandpass', f: 3300 * j, q: 2.6, peak: 0.22 * g, d: 0.025, a: 0.006 });
      tHit(E, t, { f: 820 * j, f2: 540 * j, peak: 0.11 * g, d: 0.02, a: 0.006 });
    },
    warning: function (E, t, g, p) {
      for (var i = 0; i < 4; i++) {
        var f = (i % 2 ? 587 : 784) * p, tt = t + i * 0.13;
        tHit(E, tt, { type: 'sawtooth', f: f, peak: 0.11 * g, d: 0.12, a: 0.008 });
        tHit(E, tt, { type: 'square', f: f * 1.005, peak: 0.06 * g, d: 0.12, a: 0.008 });
      }
    },
    clear: function (E, t, g, p) {
      var mel = [523.25, 659.25, 783.99, 1046.5, 1318.5], i;
      for (i = 0; i < mel.length; i++) {
        var tt = t + i * 0.1;
        tHit(E, tt, { type: 'triangle', f: mel[i] * p, peak: 0.18 * g, d: 0.42, a: 0.007 });
        fmHit(E, tt, { f: mel[i] * p, ratio: 3, idx: 1.4, peak: 0.10 * g, d: 0.5, md: 0.15 });
      }
      var ch = [1046.5, 1318.5, 1567.98, 2093];
      for (i = 0; i < ch.length; i++) tHit(E, t + 0.52, { type: 'triangle', f: ch[i] * p, peak: 0.09 * g, d: 1.0, a: 0.012 });
      nHit(E, t + 0.3, { type: 'highpass', f: 6000, peak: 0.08 * g, d: 0.9, a: 0.2 });
    }
  };
  var ALIASES_SFX = {
    attack: 'hit', crit: 'critical', guard: 'parry', block: 'parry', explode: 'explosion', boom: 'explosion',
    roll: 'dash', dodge: 'dash', select: 'card', draw: 'card', pickup: 'coin', type: 'typing', key: 'typing',
    alarm: 'warning', alert: 'warning', victory: 'clear', win: 'clear'
  };
  // SFX별 음량 보정 — 12종이 같은 체감 음량에 오도록 실측 피크 기준으로 맞춤
  var SFX_TRIM = {
    hit: 1.0, critical: 0.95, parry: 1.0, explosion: 0.95, dash: 4.0, jump: 1.5,
    card: 2.4, coin: 2.2, levelup: 1.6, typing: 2.0, warning: 3.0, clear: 1.8
  };

  /* ─────────────── 프리셋 10종 (v1 6종 계승 + 몽환 4종) ─────────────── */
  function TD(inst, pat, gainV, layer) { return { k: 'drum', inst: inst, pat: pat, gain: gainV, layer: layer || 'rhythm' }; }
  function TS(inst, seq, gainV, oct, len, layer, pat) { return { k: 'seq', inst: inst, seq: seq, gain: gainV, oct: oct || 0, len: len, layer: layer || 'core', pat: pat }; }
  function TC(inst, pat, gainV, oct, len, layer) { return { k: 'chord', inst: inst, pat: pat, gain: gainV, oct: oct || 0, len: len, layer: layer || 'core' }; }
  function TB(kind, pat, gainV, len, layer) { return { k: 'bed', bed: kind, pat: pat, gain: gainV, len: len, layer: layer || 'amb' }; }

  var PRESET_LIST = [
    /* ── 🔥 활기찬 리듬 6종 (v1.0 계승) ── */
    {
      id: 'steampunk-metal', name: '스팀펑크 메탈', emoji: '⚙️', group: 'rhythm', bpm: 128, beats: 4, key: 40, swing: 0,
      desc: '128 BPM · E minor · 4/4 증기 톱니 메탈', mix: { reverb: 0.26, delay: 0.16, delayFeedback: 0.28, cutoff: 9000 },
      chords: [[0, 'm'], [0, 'm'], [8, 'M'], [10, 'M'], [0, 'm'], [3, 'M'], [8, 'M'], [7, 'M']],
      tracks: [
        TD('kick', 'x..x..x.x..x..x.', 0.92), TD('snare', '....x.......x...', 0.70), TD('hat', 'x.x.x.x.x.x.x.xx', 0.26),
        TS('electricBass', [0, null, 0, 0, null, 0, 7, 0, 0, null, 0, 0, 7, 0, 12, 0], 0.78, 0, 1.1),
        TC('brass', 'x.....x...x.....', 0.26, 1, 1.3),
        TS('synthLead', [0, null, 0, 12, 0, null, 7, 0, 0, null, 0, 12, 7, 0, 12, 7], 0.22, 1, 0.8, 'heavy'),
        TC('stringsPad', 'x...............', 0.16, 1, 16)
      ]
    },
    {
      id: 'jazz-funk-brass', name: '재즈펑크 브라스', emoji: '🎷', group: 'rhythm', bpm: 98, beats: 4, key: 36, swing: 0.62,
      desc: '98 BPM · C jazz · 4/4 스윙 재즈펑크', mix: { reverb: 0.28, delay: 0.18, delayFeedback: 0.26, cutoff: 8500 },
      chords: [[2, 'm7'], [7, '7'], [0, 'M7'], [9, 'm7']],
      tracks: [
        TD('kick', 'x.....x...x.....', 0.88), TD('snare', '....x..o....x..o', 0.66), TD('hat', 'x.x.x.x.x.x.x.xo', 0.24),
        TS('electricBass', [0, null, 0, 7, null, 0, 12, 0, null, 0, 7, 0, 10, 0, 7, 12], 0.78, 0, 1.0),
        TC('brass', '..x...x..x...x..', 0.26, 1, 0.8),
        TS('glassPiano', [7, 10, 12, null, 10, 7, 5, null, 7, null, 12, 14, 12, 10, 7, null], 0.22, 2, 1.2, 'lead'),
        TS('bell', [null, null, null, null, 12, null, null, null, null, null, 19, null, null, null, 12, null], 0.10, 2, 2, 'lead')
      ]
    },
    {
      id: 'citypop-synthwave', name: '시티팝 신스웨이브', emoji: '🌃', group: 'rhythm', bpm: 112, beats: 4, key: 45, swing: 0,
      desc: '112 BPM · A major · 4/4 시티팝 신스', mix: { reverb: 0.36, delay: 0.30, delayFeedback: 0.32, cutoff: 10000 },
      chords: [[0, 'M7'], [9, 'm7'], [5, 'M7'], [7, '7']],
      tracks: [
        TD('kick', 'x...x...x...x...', 0.90), TD('snare', '....x.......x...', 0.66), TD('hat', 'x.x.x.x.x.x.x.x.', 0.22),
        TS('electricBass', [0, null, 0, 12, 0, null, 0, 12, 0, null, 0, 12, 0, null, 12, 7], 0.78, 0, 0.9),
        TC('stringsPad', 'x...............', 0.22, 1, 16),
        TC('glassPiano', 'x..x..x...x..x..', 0.18, 2, 1.6),
        TS('brass', [12, null, 14, 16, 14, null, 12, null, 10, null, 12, null, 7, null, 5, 7], 0.20, 2, 1.5, 'lead'),
        TS('bell', [null, null, null, null, null, null, 19, null, null, null, null, null, null, 12, null, null], 0.09, 3, 2.4, 'lead')
      ]
    },
    {
      id: 'nordic-folk-drums', name: '북유럽 포크×드럼', emoji: '🛡️', group: 'rhythm', bpm: 88, beats: 3, key: 38, swing: 0.32,
      desc: '88 BPM · D minor · 3/4 북유럽 포크', mix: { reverb: 0.36, delay: 0.12, delayFeedback: 0.24, cutoff: 9000 },
      chords: [[0, 'm'], [10, 'M'], [0, 'm'], [3, 'M']],
      tracks: [
        TD('tom', 'x..x..x..x..', 0.58), TD('kick', 'x.....x.....', 0.86), TD('shaker', 'x.x.x.x.x.x.', 0.22), TD('rim', '....x.......', 0.44),
        TS('electricBass', [0, null, 0, null, 7, 0, 0, null, 0, 5, 7, 0], 0.74, 0, 0.9),
        TS('marimba', [12, 7, 12, 7, 14, 12, 7, 12, 14, 19, 14, 12], 0.26, 2, 0.5, 'lead'),
        TC('stringsPad', 'x...........', 0.20, 1, 12),
        TS('glassPiano', [null, null, null, null, null, null, 12, null, null, 14, null, null], 0.20, 2, 1.6, 'lead')
      ]
    },
    {
      id: 'dark-noir-piano', name: '다크 누아르 피아노', emoji: '🕵️', group: 'rhythm', bpm: 72, beats: 4, key: 38, swing: 0.5,
      desc: '72 BPM · D minor · 4/4 다크 누아르', mix: { reverb: 0.50, delay: 0.26, delayFeedback: 0.30, cutoff: 5200 },
      chords: [[0, 'm9'], [5, 'm7'], [8, 'M7'], [7, '7']],
      tracks: [
        TD('kick', 'x.......x.......', 0.50), TD('rim', '....x.......x...', 0.34), TD('shaker', 'x.x.x.x.x.x.x.x.', 0.11),
        TS('electricBass', [0, null, null, 0, null, null, 7, null, 0, null, null, 0, null, 3, 0, null], 0.64, 0, 2.2),
        TC('glassPiano', 'x..x..x...x..x..', 0.22, 1, 1.5),
        TS('glassPiano', [12, null, 10, 7, null, 5, null, 3, 12, null, 14, 12, null, 10, 7, null], 0.24, 2, 1.8, 'lead'),
        TC('stringsPad', 'x...............', 0.16, 1, 16),
        TS('bell', [null, null, null, null, null, null, 19, null, null, null, null, null, null, null, null, null], 0.08, 2, 2.5, 'lead')
      ]
    },
    {
      id: 'fairy-orchestra', name: '동화 오케스트라', emoji: '🧚', group: 'rhythm', bpm: 140, beats: 4, key: 36, swing: 0,
      desc: '140 BPM · C major · 4/4 동화 오케스트라', mix: { reverb: 0.40, delay: 0.14, delayFeedback: 0.24, cutoff: 11000 },
      chords: [[0, 'M'], [7, 'M'], [9, 'm'], [5, 'M']],
      tracks: [
        TD('kick', 'x...x...x...x...', 0.70), TD('snare', '....x.......x...', 0.50), TD('hat', 'xoxoxoxoxoxoxoxo', 0.14), TD('tom', 'x.......x.......', 0.36),
        TS('electricBass', [0, null, 7, null, 12, null, 7, null, 0, null, 7, null, 12, null, 7, 12], 0.64, 0, 0.9),
        TC('stringsPad', 'x...............', 0.20, 1, 16),
        TS('glassPiano', [0, 4, 7, 12, 7, 4, 0, 4, 7, 12, 16, 12, 7, 4, 7, 12], 0.20, 2, 0.5, 'lead'),
        TS('brass', [12, null, 12, 14, null, 16, 14, 12, 7, null, 12, 14, null, 12, 7, 12], 0.22, 2, 1.2, 'lead'),
        TS('bell', [null, 19, null, null, null, null, 24, null, null, null, 19, null, null, null, null, null], 0.10, 2, 2, 'lead')
      ]
    },
    /* ── 🌙 잔잔·몽환 4종 (v2.0 신규) ── */
    {
      id: 'dawn-mist-ambient', name: '새벽 안개 앰비언트', emoji: '🌫️', group: 'dream', bpm: 56, beats: 4, key: 45, swing: 0, spanBars: 2,
      desc: '56 BPM · A 장조 · 드럼 없음 · 긴 패드 + 먼 종소리 + 숨결 같은 바람', mix: { reverb: 0.62, delay: 0.24, delayFeedback: 0.32, cutoff: 4200 },
      chords: [[0, 'M9'], [9, 'm9'], [5, 'M9'], [7, 'sus4']],
      tracks: [
        TB('wind', 'x...............', 0.50, 16, 'amb'),
        TC('softPad', 'x...............', 0.88, 1, 16),
        TC('airChoir', '....x...........', 0.50, 2, 14, 'air'),
        TS('glassBell', [12, null, null, null, null, null, null, null, 19, null, null, null, null, null, null, null], 0.30, 2, 6, 'lead', 'x.......x.......')
      ]
    },
    {
      id: 'moonlight-musicbox', name: '달빛 유리 오르골', emoji: '🌙', group: 'dream', bpm: 64, beats: 3, key: 45, swing: 0,
      desc: '64 BPM · A 단조 · 3/4 자장가 왈츠 · 유리 오르골 아르페지오 + 깊은 리버브', mix: { reverb: 0.56, delay: 0.30, delayFeedback: 0.38, cutoff: 7200 },
      chords: [[0, 'm'], [8, 'M'], [3, 'M'], [5, 'M']],
      tracks: [
        TS('musicBox', [12, null, 7, null, 12, null, 16, null, 12, null, 7, null], 0.52, 2, 1.4, 'lead', 'x.x.x.x.x.x.'),
        TC('glassPiano', 'x...x...x...', 0.26, 1, 3),
        TC('softPad', 'x...........', 0.34, 1, 12),
        TS('glassBell', [null, null, null, null, null, null, null, null, null, null, null, 24], 0.22, 2, 8, 'lead', '...........x')
      ]
    },
    {
      id: 'rain-lofi-pad', name: '빗소리 로파이 패드', emoji: '🌧️', group: 'dream', bpm: 68, beats: 4, key: 41, swing: 0.18,
      desc: '68 BPM · F 장조 · 부드러운 로우패스 코드 + 은은한 빗소리 + 얕은 브러시 림', mix: { reverb: 0.38, delay: 0.18, delayFeedback: 0.28, cutoff: 3200 },
      chords: [[0, 'M7'], [9, 'm7'], [2, 'm7'], [7, '7']],
      tracks: [
        TB('rain', 'x...............', 0.26, 16, 'amb'),
        TB('vinyl', 'x...............', 0.08, 16, 'amb'),
        TC('softPad', 'x...............', 0.50, 1, 16),
        TS('electricBass', [0, null, null, null, null, null, 7, null, null, null, 0, null, null, null, 3, null], 0.55, 0, 2.0),
        TD('brush', '....x.......x...', 0.42),
        TS('marimba', [null, null, 12, null, null, null, 16, null, null, null, 14, null, null, null, 12, null], 0.20, 2, 0.9, 'lead')
      ]
    },
    {
      id: 'abyss-dream-drone', name: '심해 드림 드론', emoji: '🌀', group: 'dream', bpm: 52, beats: 4, key: 33, swing: 0, spanBars: 2,
      desc: '52 BPM · A1 초저음 · 따뜻한 서브 드론 + 떠다니는 FM 하모닉스 + 긴 딜레이 에코', mix: { reverb: 0.68, delay: 0.42, delayFeedback: 0.48, cutoff: 2600 },
      chords: [[0, 'm'], [0, 'm'], [5, 'm'], [0, 'm']],
      tracks: [
        TS('subDrone', [0, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], 0.62, 0, 16),
        TC('fmPad', 'x.......x.......', 0.32, 2, 14, 'air'),
        TC('softPad', 'x...............', 0.22, 2, 16),
        TS('glassBell', [null, null, null, null, null, null, null, null, null, null, null, null, null, 24, null, null], 0.24, 3, 10, 'lead', '..............x.')
      ]
    }
  ];
  var ALIASES = {
    steampunk: 'steampunk-metal', metal: 'steampunk-metal', jazz: 'jazz-funk-brass', funk: 'jazz-funk-brass',
    citypop: 'citypop-synthwave', synthwave: 'citypop-synthwave', folk: 'nordic-folk-drums', nordic: 'nordic-folk-drums',
    noir: 'dark-noir-piano', piano: 'dark-noir-piano', fairy: 'fairy-orchestra', orchestra: 'fairy-orchestra',
    dawn: 'dawn-mist-ambient', ambient: 'dawn-mist-ambient', mist: 'dawn-mist-ambient',
    moon: 'moonlight-musicbox', musicbox: 'moonlight-musicbox', lullaby: 'moonlight-musicbox',
    rain: 'rain-lofi-pad', lofi: 'rain-lofi-pad', 'lo-fi': 'rain-lofi-pad',
    abyss: 'abyss-dream-drone', drone: 'abyss-dream-drone', deep: 'abyss-dream-drone'
  };
  function findPreset(id) {
    for (var i = 0; i < PRESET_LIST.length; i++) if (PRESET_LIST[i].id === id) return PRESET_LIST[i];
    return null;
  }
  function resolveScore(p) {
    if (typeof p === 'string') {
      var k = p.toLowerCase();
      return findPreset(ALIASES[k] || k);
    }
    if (p && typeof p === 'object') {
      return {
        id: p.id || 'custom', name: p.name || '커스텀', group: p.group || 'custom',
        bpm: p.bpm || 100, beats: p.beats === 3 ? 3 : 4, key: p.key == null ? 48 : p.key, swing: p.swing || 0,
        spanBars: Math.max(1, p.spanBars || 1),
        chords: p.chords && p.chords.length ? p.chords : [[0, 'M']],
        tracks: p.tracks || []
      };
    }
    return null;
  }
  function mixOf(base, o) {
    var m = {}, k;
    var lim = {
      master: [0, 1.2], music: [0, 1.2], sfx: [0, 1.2], reverb: [0, 1.2], delay: [0, 1.2],
      delayFeedback: [0, TUNE.delayFeedbackMax], cutoff: [80, 18000]
    };
    for (k in base) m[k] = base[k];
    if (o) {
      for (k in lim) if (typeof o[k] === 'number') m[k] = clamp(o[k], lim[k][0], lim[k][1]);
      if (typeof o.compressor === 'boolean') m.compressor = o.compressor;
      if (typeof o.limiter === 'boolean') m.limiter = o.limiter;
      if (typeof o.headroom === 'number') m.headroom = clamp(o.headroom, 0.2, 1);
    }
    return m;
  }

  /* ─────────────── 엔진 ─────────────── */
  function Engine(opts) {
    opts = opts || {};
    this.version = VERSION;
    this.ctx = null;
    this.ready = false;
    this.dead = false;
    this.playing = false;
    this.preset = null;
    this.mood = MOODS[opts.mood] ? opts.mood : 'battle';
    this.muted = !!opts.muted;
    this.maxVoices = clamp(opts.maxVoices || TUNE.maxVoices, 8, 64);
    this.mix = mixOf({
      master: TUNE.master, music: 0.82, sfx: 0.84, reverb: 0.34, delay: 0.20,
      delayFeedback: 0.30, cutoff: 11000, compressor: true, limiter: true, headroom: 1
    }, opts.mix);
    this.step = 0;
    this.totalSteps = 16;
    this.nextTime = 0;
    this.stepDur = 0.12;
    this.bpm = 120;
    this.timer = null;
    this._stopToken = 0;
    this._silenced = false;
    this._voiceEnds = [];
    this._stats = { droppedVoices: 0, lateSkips: 0, steps: 0, voices: 0 };
    this._meters = { peak: 0, prePeak: 0, rms: 0, clip: 0, polls: 0, live: 0 };
    this._meterTimer = null;
    if (typeof window !== 'undefined' && window.addEventListener) {
      var self = this;
      this._unlock = function () { self.unlock(); };
      ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function (ev) {
        window.addEventListener(ev, self._unlock, { passive: true, capture: true });
      });
    }
  }

  Engine.prototype.unlock = function () {
    if (this.dead) return false;
    if (!this.ctx && !this._init()) return false;
    var c = this.ctx;
    if (c.state === 'suspended' && c.resume) {
      try { var p = c.resume(); if (p && p.catch) p.catch(function () { }); } catch (e) { }
    }
    if (!this._silenced) {
      try {
        var b = c.createBuffer(1, 1, c.sampleRate), s = c.createBufferSource();
        s.buffer = b; s.connect(c.destination); s.start(0);
        this._silenced = true;
      } catch (e2) { }
    }
    return true;
  };

  Engine.prototype._init = function () {
    var AC = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
    if (!AC) { this.dead = true; return false; }
    try {
      var ctx;
      try { ctx = new AC({ latencyHint: 'balanced' }); } catch (e) { ctx = new AC(); }
      this.ctx = ctx;
      this._build();
      this.ready = true;
      if (this._wantMeter) this.startMeter(this._wantMeter);
      return true;
    } catch (err) {
      this.dead = true; this.ctx = null; this.ready = false;
      return false;
    }
  };

  Engine.prototype._build = function () {
    var ctx = this.ctx, self = this;
    function G(v) { var g = ctx.createGain(); g.gain.value = v; return g; }

    // 버스
    this.musicBus = G(this.mix.music);
    this.sfxBus = G(this.mix.sfx);
    this.sumIn = G(1);
    this.busLp = ctx.createBiquadFilter();
    this.busLp.type = 'lowpass'; this.busLp.frequency.value = this.mix.cutoff; this.busLp.Q.value = 0.5;
    this.musicBus.connect(this.busLp);
    this.sfxBus.connect(this.sumIn);
    this.busLp.connect(this.sumIn);

    // 건조음 + 젖은 소리(리버브/딜레이)가 만나는 곳 — 젖은 소리는 다시 센드로 돌아가지 않는다(되먹임 폭주 방지)
    this.outIn = G(1);
    this.sumIn.connect(this.outIn);

    // ── 리버브: 경량 FDN(4 컴브 × L/R) — v1의 2.6s 컨볼루션(모바일 CPU 크랙클 주범) 대체
    this.reverbSend = G(0.9);
    this.reverbPre = ctx.createDelay(0.2); this.reverbPre.delayTime.value = 0.021;
    this.sumIn.connect(this.reverbSend); this.reverbSend.connect(this.reverbPre);
    var combTimes = [[0.0297, 0.0371, 0.0411, 0.0437], [0.0313, 0.0359, 0.0397, 0.0463]];
    var revSum = G(0.42);
    for (var bank = 0; bank < 2; bank++) {
      var bankSum = G(0.30);
      for (var i = 0; i < 4; i++) {
        var d = ctx.createDelay(0.2); d.delayTime.value = combTimes[bank][i];
        var damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 3000; damp.Q.value = 0.4;
        var fb = G(TUNE.reverbFeedback);
        this.reverbPre.connect(d);
        d.connect(damp); damp.connect(fb); fb.connect(d);
        d.connect(bankSum);
      }
      // 확산용 올패스 2단
      var ap1 = ctx.createDelay(0.05); ap1.delayTime.value = 0.0051 + bank * 0.0007;
      var ap1g = G(0.55), ap1f = G(0.62), ap1o = G(0.72);
      var ap2 = ctx.createDelay(0.03); ap2.delayTime.value = 0.0017 + bank * 0.0004;
      var ap2g = G(0.5), ap2f = G(0.62), ap2o = G(0.75);
      bankSum.connect(ap1); ap1.connect(ap1f); ap1f.connect(ap1g); ap1g.connect(ap1);
      ap1.connect(ap1o); ap1o.connect(ap2);
      ap2.connect(ap2f); ap2f.connect(ap2g); ap2g.connect(ap2);
      ap2.connect(revSum);
    }
    this.revSum = revSum;
    this.reverbReturn = G(this.mix.reverb);
    revSum.connect(this.reverbReturn);
    this.reverbReturn.connect(this.outIn);

    // ── 핑퐁 딜레이
    this.delaySend = G(0.85);
    this.dL = ctx.createDelay(1.5); this.dR = ctx.createDelay(1.5);
    this.dL.delayTime.value = 0.28; this.dR.delayTime.value = 0.28;
    this.fbL = G(this.mix.delayFeedback); this.fbR = G(this.mix.delayFeedback);
    this.delayLp = ctx.createBiquadFilter(); this.delayLp.type = 'lowpass'; this.delayLp.frequency.value = 3600; this.delayLp.Q.value = 0.6;
    this.delayMerger = ctx.createChannelMerger(2);
    this.delayReturn = G(this.mix.delay);
    this.sumIn.connect(this.delaySend);
    this.delaySend.connect(this.dL);
    this.dL.connect(this.delayMerger, 0, 0);
    this.dL.connect(this.fbL); this.fbL.connect(this.dR);
    this.dR.connect(this.delayLp); this.delayLp.connect(this.delayMerger, 0, 1);
    this.delayLp.connect(this.fbR); this.fbR.connect(this.dL);
    this.delayMerger.connect(this.delayReturn); this.delayReturn.connect(this.outIn);

    // ── 글루 컴프레서(부드러운 레벨링) → 마스터 게인 → 소프트 클리퍼 → 분석기 → 출력
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -20; this.comp.knee.value = 24; this.comp.ratio.value = 2.4;
    this.comp.attack.value = 0.02; this.comp.release.value = 0.26;
    this.master = G(this.muted ? 0 : this.mix.master);
    this.outIn.connect(this.comp); this.comp.connect(this.master);

    // 소프트 클리퍼: 리미터 ON이면 0.86 천장(tanh), OFF면 항등 곡선(1.0에서 하드 클립 = v1식 디지털 클리핑 재현)
    this.preAnalyser = ctx.createAnalyser(); this.preAnalyser.fftSize = 2048; this.preAnalyser.smoothingTimeConstant = 0.2;
    this.clip = ctx.createWaveShaper();
    this.clip.oversample = '4x';
    this._limiterOn = this.mix.limiter !== false;
    try { this.clip.curve = this._limiterOn ? softCurve(TUNE.limitMax, TUNE.limitKnee) : identityCurve(); } catch (e) { }
    // 가드: 4x 오버샘플링의 링잉 오버슈트까지 잡는 최종 한계(하드 0.90, 오버샘플 없음)
    this.guard = ctx.createWaveShaper();
    try { this.guard.curve = identityCurve(TUNE.guardMax); } catch (e2) { }
    this.master.connect(this.preAnalyser);
    // 리미터 ON: soft → guard (천장 0.90) / OFF: 우회 경로 (1.0 하드 클립 = v1식)
    this.clipIn = G(this._limiterOn ? 1 : 0);
    this.bypassIn = G(this._limiterOn ? 0 : 1);
    this.preAnalyser.connect(this.clipIn);
    this.clipIn.connect(this.clip);
    this.clip.connect(this.guard);
    this.preAnalyser.connect(this.bypassIn);
    this.analyser = ctx.createAnalyser(); this.analyser.fftSize = 2048; this.analyser.smoothingTimeConstant = 0.8;
    this.guard.connect(this.analyser);
    this.bypassIn.connect(this.analyser);
    this.analyser.connect(ctx.destination);

    // 노이즈 버퍼 · 공용 슬로우 LFO
    this.noise = makeNoise(ctx, 2);
    this.pink = makePink(ctx, 3);
    try {
      this.slowLfo = ctx.createOscillator();
      this.slowLfo.type = 'sine'; this.slowLfo.frequency.value = 0.08;
      this.slowLfo.start(0);
    } catch (e3) { this.slowLfo = null; }

    this._applyMix(true);
  };

  Engine.prototype._applyMix = function (imm) {
    if (!this.ready) return;
    var t = this.ctx.currentTime, tc = imm ? 0.001 : 0.04, m = this.mix, md = MOODS[this.mood] || MOODS.battle;
    smooth(this.master.gain, this.muted ? 0 : m.master * (m.headroom || 1), t, 0.03);
    if (this.playing) rampTo(this.musicBus.gain, m.music * (md.gain || 1), t, 0.06);
    else smooth(this.musicBus.gain, m.music * (md.gain || 1), t, tc);
    smooth(this.sfxBus.gain, m.sfx, t, tc);
    smooth(this.reverbReturn.gain, m.reverb, t, tc);
    smooth(this.delayReturn.gain, m.delay, t, tc);
    smooth(this.fbL.gain, m.delayFeedback, t, tc);
    smooth(this.fbR.gain, m.delayFeedback, t, tc);
    smooth(this.busLp.frequency, clamp(m.cutoff * (md.cutoff || 1), 80, 18000), t, tc);
    var limOn = m.limiter !== false;
    smooth(this.clipIn.gain, limOn ? 1 : 0, t, 0.02);
    smooth(this.bypassIn.gain, limOn ? 0 : 1, t, 0.02);
    this._limiterOn = limOn;
  };

  Engine.prototype.setMix = function (o) { this.mix = mixOf(this.mix, o); this._applyMix(); return this; };
  Engine.prototype.setMute = function (m) {
    this.muted = m === undefined ? !this.muted : !!m;
    if (this.ready) smooth(this.master.gain, this.muted ? 0 : this.mix.master * (this.mix.headroom || 1), this.ctx.currentTime, 0.03);
    return this.muted;
  };
  Engine.prototype.toggleMute = function () { return this.setMute(!this.muted); };

  Engine.prototype._applyTempo = function () {
    var s = this.preset;
    if (!s) return;
    this.bpm = s.bpm * ((MOODS[this.mood] || MOODS.battle).bpmScale || 1);
    this.stepDur = 60 / this.bpm / 4;
    if (this.ready) {
      var dt = clamp(60 / s.bpm * 0.75, 0.09, 1.6), t = this.ctx.currentTime;
      smooth(this.dL.delayTime, dt, t, 0.05);
      smooth(this.dR.delayTime, dt, t, 0.05);
    }
  };

  Engine.prototype.setMood = function (mood) {
    if (!MOODS[mood]) return this;
    this.mood = mood;
    if (this.ready) {
      if (this.playing) this._applyTempo();
      this._applyMix();
    }
    return this;
  };

  Engine.prototype.playMusic = function (presetOrScore, opts) {
    var s = resolveScore(presetOrScore);
    if (!s) return this;
    opts = opts || {};
    if (!this.unlock()) return this;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    this._stopToken++;
    this.preset = s;
    this.custom = typeof presetOrScore === 'object';
    if (opts.mood && MOODS[opts.mood]) this.mood = opts.mood;
    this.totalSteps = s.chords.length * stepCount(s.beats) * (s.spanBars || 1);
    this.step = 0;
    this.playing = true;
    this._voiceEnds.length = 0;
    this._applyTempo();
    this.nextTime = this.ctx.currentTime + 0.12;
    var self = this;
    this.timer = setInterval(function () { self._tick(); }, TUNE.interval);
    rampTo(this.musicBus.gain, this.mix.music * (MOODS[this.mood].gain || 1), this.ctx.currentTime, 0.12);
    this._tick();
    return this;
  };

  Engine.prototype._tick = function () {
    if (!this.playing || !this.ctx) return;
    var now = this.ctx.currentTime, guard = 0, s = this.preset, sd = this.stepDur;
    var horizon = now + TUNE.lookahead;
    // 스케줄러가 뒤처졌으면(모바일 백그라운드 등) 몰아서 예약하지 않고 그리드로 건너뛴다 (v1의 버스트 클릭 원인 제거)
    if (this.nextTime < now - sd) {
      var skip = Math.ceil((now + 0.01 - this.nextTime) / sd);
      this.step = (this.step + skip) % this.totalSteps;
      this.nextTime += skip * sd;
      this._stats.lateSkips++;
    }
    while (this.nextTime < horizon && guard++ < 24) {
      var sw = (this.step % 2 === 1) ? sd * 0.5 * (s.swing || 0) : 0;
      var at = this.nextTime + sw;
      if (at < now) at = now + 0.005;
      try { this._scheduleStep(this.step, at); } catch (e) { }
      this.nextTime += sd;
      this.step = (this.step + 1) % this.totalSteps;
      this._stats.steps++;
    }
  };

  Engine.prototype._voiceRoom = function (endTime) {
    var now = this.ctx.currentTime, i = 0;
    while (i < this._voiceEnds.length) {
      if (this._voiceEnds[i] <= now) this._voiceEnds.splice(i, 1); else i++;
    }
    if (this._voiceEnds.length >= this.maxVoices) { this._stats.droppedVoices++; return false; }
    this._voiceEnds.push(endTime);
    return true;
  };

  Engine.prototype._scheduleStep = function (step, t) {
    var s = this.preset, spb = stepCount(s.beats), span = s.spanBars || 1;
    var bar = Math.floor(step / spb), ci = Math.floor(bar / span) % s.chords.length, ib = step % spb;
    var ch = s.chords[ci], root = s.key + ch[0], mood = MOODS[this.mood] || MOODS.battle, i, n;
    for (i = 0; i < s.tracks.length; i++) {
      var tr = s.tracks[i];
      var lay = mood.layers[tr.layer || 'core'];
      if (lay === undefined) lay = 1;
      if (!lay) continue;
      var gl = (tr.gain || 0.6) * lay;
      if (tr.k === 'drum') {
        var mk = tr.pat.charAt(ib % tr.pat.length);
        if (mk === '.') continue;
        try { drum(this, tr.inst, t, gl, mk); } catch (e1) { }
      } else if (tr.k === 'chord') {
        var cm = tr.pat.charAt(ib % tr.pat.length);
        if (cm === '.') continue;
        var notes = CHORDS[ch[1]] || CHORDS.M, oct = (tr.oct || 0) * 12, dur = this.stepDur * (tr.len || spb);
        var per = gl * TUNE.chordSplit / Math.sqrt(Math.max(1, notes.length));
        for (n = 0; n < notes.length; n++) {
          var midi = root + oct + notes[n];
          if (!this._voiceRoom(t + dur + tailOf(tr.inst))) break;
          this._voice(tr.inst, midi, t + n * 0.012, dur, per, tr);
        }
      } else if (tr.k === 'seq') {
        var sv = tr.seq[ib % tr.seq.length];
        if (sv === null || sv === undefined) continue;
        if (tr.pat && tr.pat.charAt(ib % tr.pat.length) !== 'x') continue;
        var smidi = root + (tr.oct || 0) * 12 + sv, sdur = this.stepDur * (tr.len || 1.2);
        if (!this._voiceRoom(t + sdur + tailOf(tr.inst))) continue;
        this._voice(tr.inst, smidi, t, sdur, gl, tr);
        if (mood.double && (tr.inst === 'synthLead' || tr.inst === 'brass')) this._voice(tr.inst, smidi + 12, t, sdur, gl * 0.32, tr);
      } else if (tr.k === 'bed') {
        if (tr.pat.charAt(ib % tr.pat.length) !== 'x') continue;
        var bdur = this.stepDur * (tr.len || spb);
        if (!this._voiceRoom(t + bdur + 0.6)) continue;
        try { bed(this, tr.bed || 'wind', t, bdur, gl, this.musicBus); } catch (e2) { }
      }
    }
  };

  Engine.prototype._voice = function (inst, midi, t, dur, gainV, tr) {
    if (!this.ready) return;
    var fn = INST[inst] || INST.glassPiano;
    try { fn(this, midiToFreq(midi), t, Math.max(0.05, dur), clamp(gainV, 0, 2), this.musicBus); } catch (e) { }
  };

  Engine.prototype.playNote = function (inst, note, opts) {
    opts = opts || {};
    if (!this.unlock()) return this;
    var dur = opts.dur != null ? opts.dur : (inst === 'softPad' || inst === 'airChoir' || inst === 'fmPad' ? 1.8 : inst === 'subDrone' ? 2.4 : inst === 'bell' || inst === 'glassBell' ? 1.2 : 0.6);
    var t = this.ctx.currentTime + 0.02 + (opts.when || 0), g = opts.gain == null ? 0.9 : opts.gain;
    if (!this._voiceRoom(t + dur + tailOf(inst))) return this;
    try { (INST[inst] || INST.glassPiano)(this, midiToFreq(noteToMidi(note)), t, dur, g, this.musicBus); } catch (e) { }
    return this;
  };

  Engine.prototype.stopMusic = function (fadeMs) {
    this.playing = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    var self = this, token = ++this._stopToken;
    if (this.ready) {
      var f = fadeMs === undefined ? 0.22 : Math.max(0.02, fadeMs / 1000), t = this.ctx.currentTime, p = this.musicBus.gain;
      try {
        p.cancelScheduledValues(t);
        p.setValueAtTime(Math.max(TUNE.floor, p.value), t);
        p.exponentialRampToValueAtTime(TUNE.floor, t + f);
      } catch (e) { }
      setTimeout(function () {
        if (token === self._stopToken && !self.playing) self._applyMix();
      }, f * 1000 + 120);
    }
    return this;
  };

  Engine.prototype.playSfx = function (name, opts) {
    opts = opts || {};
    var nm = String(name || '').toLowerCase(), key = SFX[nm] ? nm : ALIASES_SFX[nm], fn = SFX[key];
    if (!fn || !this.unlock()) return this;
    var t = this.ctx.currentTime + 0.01 + (opts.when || 0);
    if (!this._voiceRoom(t + 1.6)) return this;
    var g = (opts.gain == null ? 1 : clamp(opts.gain, 0, 2)) * (SFX_TRIM[key] || 1);
    try { fn(this, t, g, opts.pitch || opts.rate || 1); } catch (e) { }
    return this;
  };

  /* ── 실측 피크 미터 (Float32 타임도메인) ── */
  Engine.prototype.startMeter = function (ms) {
    if (ms) this._wantMeter = ms;
    if (this._meterTimer || !this.ready) return this;
    if (this._wantMeter) ms = this._wantMeter;
    var self = this, period = ms || 25;
    var tb = new Float32Array(this.analyser.fftSize), pb = new Float32Array(this.preAnalyser.fftSize);
    this._meterBufs = { tb: tb, pb: pb };
    this._meterTimer = setInterval(function () {
      if (!self.analyser) return;
      var m = self._meters;
      self.analyser.getFloatTimeDomainData(tb);
      var pk = 0, sq = 0, n = tb.length, i, v, a;
      for (i = 0; i < n; i++) { v = tb[i]; a = v < 0 ? -v : v; if (a > pk) pk = a; sq += v * v; }
      if (pk > m.peak) m.peak = pk;
      m.live = pk > m.live ? pk : m.live * 0.92;
      m.rms = Math.sqrt(sq / n);
      if (pk >= 0.99) m.clip++;
      self.preAnalyser.getFloatTimeDomainData(pb);
      var pp = 0;
      for (i = 0; i < pb.length; i++) { v = pb[i]; a = v < 0 ? -v : v; if (a > pp) pp = a; }
      if (pp > m.prePeak) m.prePeak = pp;
      m.polls++;
    }, period);
    return this;
  };
  Engine.prototype.stopMeter = function () { if (this._meterTimer) { clearInterval(this._meterTimer); this._meterTimer = null; } return this; };
  Engine.prototype.getMeters = function () {
    var m = this._meters;
    return { peak: r3(m.peak), prePeak: r3(m.prePeak), rms: r3(m.rms), live: r3(m.live), clip: m.clip, polls: m.polls };
  };
  Engine.prototype.resetMeters = function () {
    var m = this._meters;
    m.peak = m.prePeak = m.rms = m.live = 0; m.clip = 0; m.polls = 0;
    return this;
  };

  Engine.prototype.getAnalyser = function () { return this.ready ? this.analyser : null; };
  Engine.prototype.getState = function () {
    return {
      version: VERSION, ready: this.ready, dead: this.dead, playing: this.playing, mood: this.mood,
      preset: this.preset ? this.preset.id : null, group: this.preset ? this.preset.group : null,
      bpm: Math.round(this.bpm * 10) / 10, muted: this.muted, mix: this.mix,
      ctxState: this.ctx ? this.ctx.state : 'none', sampleRate: this.ctx ? this.ctx.sampleRate : 0,
      voices: this._voiceEnds.length, maxVoices: this.maxVoices,
      stats: { dropped: this._stats.droppedVoices, lateSkips: this._stats.lateSkips, steps: this._stats.steps },
      meters: this.getMeters()
    };
  };

  Engine.prototype.dispose = function () {
    this.stopMusic(0);
    this.stopMeter();
    if (typeof window !== 'undefined' && window.removeEventListener && this._unlock) {
      ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function (ev) {
        window.removeEventListener(ev, this._unlock, { capture: true });
      }, this);
    }
    try { if (this.slowLfo) this.slowLfo.stop(); } catch (e) { }
    try { if (this.ctx && this.ctx.close) this.ctx.close(); } catch (e2) { }
    this.ctx = null; this.ready = false; this.dead = true;
    return this;
  };

  var shared = null;
  return {
    version: VERSION,
    create: function (opts) { return new Engine(opts); },
    shared: function (opts) { if (!shared) shared = new Engine(opts); return shared; },
    Engine: Engine,
    presets: PRESET_LIST,
    preset: findPreset,
    sfxNames: SFX_NAMES,
    instruments: INST_NAMES,
    moods: Object.keys(MOODS),
    groups: { dream: '잔잔·몽환', rhythm: '활기찬 리듬' },
    tune: TUNE,
    noteToMidi: noteToMidi,
    midiToFreq: midiToFreq
  };
});
