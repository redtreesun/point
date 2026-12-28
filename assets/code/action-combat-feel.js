/* ============================================================================
 *  CombatFeel — 액션 손맛 범용 모듈
 *  히트스톱 · 카메라 셰이크 · 슬로모션 · 화면 플래시 · 데미지 숫자 팝업 ·
 *  충격파 링 · 스파크 · 잔상 고스트 · 궤적 트레일
 *  POINT STUDIO 공용 에셋 (assets/code/action-combat-feel.js)
 *  사용법:
 *    var cf = CombatFeel.create();
 *    CombatFeel.hitstop(cf, 55);            // ms
 *    CombatFeel.shake(cf, 9);
 *    CombatFeel.flash(cf, 0.5, '120,230,255');
 *    CombatFeel.slowmo(cf, 0.35, 0.25);
 *    CombatFeel.number(cf, x, y, '128', { crit: true, weak: true });
 *    CombatFeel.ring(cf, x, y, { r1: 90, color: '130,240,255', width: 3 });
 *    CombatFeel.spark(cf, x, y, { count: 10, color: '255,220,120' });
 *    CombatFeel.ghost(cf, x, y, { life: 0.25, size: 16 });
 *    CombatFeel.trail(cf, x, y, { life: 0.16, color: '120,230,255', r: 4 });
 *    // 매 프레임:
 *    var scale = CombatFeel.tickTime(cf, realDt);   // slowmo 적용 배율
 *    if (CombatFeel.consumeHitstop(cf, realDt)) { /* 이번 프레임 로직 정지 *\/ }
 *    CombatFeel.update(cf, realDt);
 *    var sh = CombatFeel.shakeOffset(cf);
 *    CombatFeel.drawTrails(ctx, cf);  // 엔티티 아래
 *    CombatFeel.drawGhosts(ctx, cf, fn);  // 잔상 그리기(콜백)
 *    CombatFeel.drawRings(ctx, cf);
 *    CombatFeel.drawSparks(ctx, cf);
 *    CombatFeel.drawNumbers(ctx, cf); // 맨 위
 *    CombatFeel.drawFlash(ctx, cf, W, H);
 * ========================================================================== */
window.CombatFeel = (function () {
  'use strict';
  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOutCubic(p) { return 1 - Math.pow(1 - p, 3); }
  function easeOutQuint(p) { return 1 - Math.pow(1 - p, 5); }

  function create() {
    return {
      hitstopT: 0,
      shake: 0, shakeX: 0, shakeY: 0,
      flashA: 0, flashColor: '255,255,255',
      slowmoT: 0, slowmoScale: 0.28, slowmoMax: 0.28,
      numbers: [], rings: [], sparks: [], ghosts: [], trails: [],
      vignettePulse: 0
    };
  }

  // ---------- 요청 ----------
  function hitstop(cf, ms) { cf.hitstopT = Math.max(cf.hitstopT, (ms || 55) / 1000); }
  function shake(cf, amt) { cf.shake = Math.min(30, Math.max(cf.shake, amt || 5)); }
  function flash(cf, a, rgb) {
    if (a >= cf.flashA) { cf.flashA = Math.min(1, a); cf.flashColor = rgb || '255,255,255'; }
  }
  function slowmo(cf, sec, scale) {
    if (sec >= cf.slowmoT) { cf.slowmoT = sec; cf.slowmoScale = scale == null ? 0.28 : scale; cf.slowmoMax = sec; }
  }
  function pulseVignette(cf, a) { cf.vignettePulse = Math.max(cf.vignettePulse, a || 0.6); }

  // ---------- 생성 ----------
  function number(cf, x, y, text, opts) {
    opts = opts || {};
    cf.numbers.push({
      x: x + rnd(-8, 8), y: y - 6, text: String(text),
      crit: !!opts.crit, weak: !!opts.weak, heal: !!opts.heal, big: !!opts.big,
      color: opts.color || (opts.crit ? '#ffe25a' : (opts.weak ? '#7ff4ff' : '#ffffff')),
      size: opts.size || (opts.crit ? 24 : (opts.big ? 19 : 15)),
      life: opts.life || (opts.crit ? 0.95 : 0.78), maxLife: opts.life || (opts.crit ? 0.95 : 0.78),
      vx: opts.vx == null ? rnd(-16, 16) : opts.vx,
      vy: opts.vy == null ? -66 : opts.vy,
      t: 0, pop: 0
    });
    if (cf.numbers.length > 60) cf.numbers.splice(0, cf.numbers.length - 60);
  }

  function ring(cf, x, y, opts) {
    opts = opts || {};
    cf.rings.push({
      x: x, y: y, r0: opts.r0 == null ? 6 : opts.r0, r1: opts.r1 == null ? 60 : opts.r1,
      life: opts.life || 0.36, maxLife: opts.life || 0.36,
      color: opts.color || '130,240,255', width: opts.width || 3,
      fill: opts.fill || null, dash: opts.dash || null, glow: opts.glow !== false
    });
    if (cf.rings.length > 40) cf.rings.splice(0, cf.rings.length - 40);
  }

  function spark(cf, x, y, opts) {
    opts = opts || {};
    var n = opts.count == null ? 8 : opts.count;
    var spd = opts.speed == null ? 140 : opts.speed;
    var baseAng = opts.ang == null ? null : opts.ang;
    var spread = opts.spread == null ? Math.PI * 2 : opts.spread;
    var col = opts.color || '255,235,170';
    for (var i = 0; i < n; i++) {
      var a = baseAng == null ? Math.random() * TAU : baseAng + rnd(-spread / 2, spread / 2);
      var v = spd * (0.35 + Math.random() * 0.85);
      var life = (opts.life || 0.42) * (0.55 + Math.random() * 0.7);
      cf.sparks.push({
        x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        life: life, maxLife: life, color: col,
        size: (opts.size || 2.6) * (0.5 + Math.random()),
        drag: opts.drag == null ? 2.6 : opts.drag,
        grav: opts.grav == null ? 40 : opts.grav,
        streak: opts.streak !== false
      });
    }
    if (cf.sparks.length > 300) cf.sparks.splice(0, cf.sparks.length - 300);
  }

  function ghost(cf, x, y, opts) {
    opts = opts || {};
    cf.ghosts.push({
      x: x, y: y, life: opts.life || 0.26, maxLife: opts.life || 0.26,
      size: opts.size || 14, color: opts.color || '90,230,255', ang: opts.ang || 0,
      kind: opts.kind || 'player'
    });
  }

  function trail(cf, x, y, opts) {
    opts = opts || {};
    cf.trails.push({
      x: x, y: y, life: opts.life || 0.16, maxLife: opts.life || 0.16,
      r: opts.r || 4, color: opts.color || '140,240,255', glow: opts.glow !== false,
      shape: opts.shape || 'dot'
    });
    if (cf.trails.length > 140) cf.trails.splice(0, cf.trails.length - 140);
  }

  // ---------- 시간 ----------
  function tickTime(cf, realDt) {
    if (cf.slowmoT > 0) {
      cf.slowmoT = Math.max(0, cf.slowmoT - realDt);
      var p = cf.slowmoMax > 0 ? cf.slowmoT / cf.slowmoMax : 0;
      // 슬로모 끝부분은 부드럽게 배율 복귀
      return p > 0.85 ? cf.slowmoScale : Math.min(1, cf.slowmoScale + (1 - cf.slowmoScale) * (1 - p / 0.85));
    }
    return 1;
  }
  function consumeHitstop(cf, realDt) {
    if (cf.hitstopT > 0) {
      cf.hitstopT = Math.max(0, cf.hitstopT - realDt);
      return true;
    }
    return false;
  }

  // ---------- 업데이트 ----------
  function update(cf, realDt) {
    var i, e;
    // 셰이크 감쇠
    if (cf.shake > 0.05) {
      cf.shake = Math.max(0, cf.shake - realDt * (18 + cf.shake * 3.2));
      var a = Math.random() * TAU;
      cf.shakeX = Math.cos(a) * cf.shake;
      cf.shakeY = Math.sin(a) * cf.shake;
    } else { cf.shake = 0; cf.shakeX = 0; cf.shakeY = 0; }
    if (cf.flashA > 0) cf.flashA = Math.max(0, cf.flashA - realDt * 2.8);
    if (cf.vignettePulse > 0) cf.vignettePulse = Math.max(0, cf.vignettePulse - realDt * 1.9);

    for (i = cf.numbers.length - 1; i >= 0; i--) {
      e = cf.numbers[i]; e.t += realDt; e.life -= realDt;
      e.pop = Math.min(1, e.pop + realDt * 9);
      e.x += e.vx * realDt; e.y += e.vy * realDt; e.vy += 110 * realDt; e.vx *= Math.max(0, 1 - realDt * 2.2);
      if (e.life <= 0) cf.numbers.splice(i, 1);
    }
    for (i = cf.rings.length - 1; i >= 0; i--) {
      e = cf.rings[i]; e.life -= realDt;
      if (e.life <= 0) cf.rings.splice(i, 1);
    }
    for (i = cf.sparks.length - 1; i >= 0; i--) {
      e = cf.sparks[i]; e.life -= realDt;
      e.x += e.vx * realDt; e.y += e.vy * realDt;
      e.vx *= Math.max(0, 1 - realDt * e.drag); e.vy = e.vy * Math.max(0, 1 - realDt * e.drag) + e.grav * realDt;
      if (e.life <= 0) cf.sparks.splice(i, 1);
    }
    for (i = cf.ghosts.length - 1; i >= 0; i--) { e = cf.ghosts[i]; e.life -= realDt; if (e.life <= 0) cf.ghosts.splice(i, 1); }
    for (i = cf.trails.length - 1; i >= 0; i--) { e = cf.trails[i]; e.life -= realDt; if (e.life <= 0) cf.trails.splice(i, 1); }
  }

  function shakeOffset(cf) { return { x: cf.shakeX, y: cf.shakeY }; }

  // ---------- 그리기 ----------
  function drawTrails(g, cf) {
    if (!cf.trails.length) return;
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < cf.trails.length; i++) {
      var t = cf.trails[i];
      var p = clamp(t.life / t.maxLife, 0, 1);
      g.globalAlpha = p * 0.7;
      g.fillStyle = 'rgba(' + t.color + ',1)';
      if (t.shape === 'line') {
        g.fillRect(t.x - t.r * 0.5, t.y - t.r * 0.5, t.r, t.r * 2.4);
      } else {
        g.beginPath(); g.arc(t.x, t.y, t.r * (0.4 + p * 0.8), 0, TAU); g.fill();
      }
    }
    g.restore();
  }

  function drawGhosts(g, cf, drawFn) {
    if (!cf.ghosts.length) return;
    g.save();
    for (var i = 0; i < cf.ghosts.length; i++) {
      var gh = cf.ghosts[i];
      var p = clamp(gh.life / gh.maxLife, 0, 1);
      g.globalAlpha = p * 0.55;
      if (drawFn) drawFn(g, gh, p);
      else {
        g.fillStyle = 'rgba(' + gh.color + ',1)';
        g.beginPath(); g.arc(gh.x, gh.y, gh.size * (0.7 + 0.3 * p), 0, TAU); g.fill();
      }
    }
    g.restore();
  }

  function drawRings(g, cf) {
    if (!cf.rings.length) return;
    g.save();
    for (var i = 0; i < cf.rings.length; i++) {
      var r = cf.rings[i];
      var p = 1 - clamp(r.life / r.maxLife, 0, 1);
      var rad = r.r0 + (r.r1 - r.r0) * easeOutCubic(p);
      var alpha = (1 - p);
      g.globalAlpha = alpha;
      if (r.glow) { g.shadowColor = 'rgba(' + r.color + ',0.9)'; g.shadowBlur = 12; }
      if (r.fill) {
        g.fillStyle = 'rgba(' + (r.fill === true ? r.color : r.fill) + ',' + (0.35 * alpha).toFixed(3) + ')';
        g.beginPath(); g.arc(r.x, r.y, rad, 0, TAU); g.fill();
      }
      g.strokeStyle = 'rgba(' + r.color + ',1)';
      g.lineWidth = r.width * (1 - p * 0.55);
      g.beginPath();
      if (r.dash) g.setLineDash(r.dash); else g.setLineDash([]);
      g.arc(r.x, r.y, rad, 0, TAU);
      g.stroke();
      g.setLineDash([]);
      g.shadowBlur = 0;
    }
    g.restore();
  }

  function drawSparks(g, cf) {
    if (!cf.sparks.length) return;
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.lineCap = 'round';
    for (var i = 0; i < cf.sparks.length; i++) {
      var s = cf.sparks[i];
      var p = clamp(s.life / s.maxLife, 0, 1);
      g.globalAlpha = p;
      g.fillStyle = 'rgba(' + s.color + ',1)';
      g.strokeStyle = 'rgba(' + s.color + ',1)';
      if (s.streak) {
        g.lineWidth = s.size * p;
        g.beginPath(); g.moveTo(s.x, s.y);
        g.lineTo(s.x - s.vx * 0.035, s.y - s.vy * 0.035);
        g.stroke();
      } else {
        g.beginPath(); g.arc(s.x, s.y, s.size * p, 0, TAU); g.fill();
      }
    }
    g.restore();
  }

  function drawNumbers(g, cf) {
    if (!cf.numbers.length) return;
    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var i = 0; i < cf.numbers.length; i++) {
      var n = cf.numbers[i];
      var p = clamp(n.life / n.maxLife, 0, 1);
      var fade = p > 0.35 ? 1 : p / 0.35;
      var sc = n.pop < 1 ? 0.5 + 1.05 * easeOutQuint(n.pop) : 1;
      if (n.pop < 1) sc = Math.min(1.45, sc + (1 - n.pop) * 0.35);
      g.save();
      g.translate(n.x, n.y);
      g.scale(sc, sc);
      g.globalAlpha = fade;
      g.font = '900 ' + n.size + 'px ' + FONT;
      g.lineJoin = 'round';
      g.lineWidth = Math.max(3.5, n.size * 0.28);
      g.strokeStyle = n.crit ? 'rgba(70,30,0,0.9)' : 'rgba(2,14,24,0.9)';
      g.strokeText(n.text, 0, 0);
      if (n.crit) { g.shadowColor = '#ffcc33'; g.shadowBlur = 12; }
      g.fillStyle = n.color;
      g.fillText(n.text, 0, 0);
      g.restore();
    }
    g.restore();
  }

  function drawFlash(g, cf, W, H) {
    if (cf.flashA <= 0.01) return;
    g.save();
    g.fillStyle = 'rgba(' + cf.flashColor + ',' + (cf.flashA * 0.55).toFixed(3) + ')';
    g.fillRect(0, 0, W, H);
    g.restore();
  }

  return {
    create: create,
    hitstop: hitstop, shake: shake, flash: flash, slowmo: slowmo, pulseVignette: pulseVignette,
    number: number, ring: ring, spark: spark, ghost: ghost, trail: trail,
    tickTime: tickTime, consumeHitstop: consumeHitstop, update: update, shakeOffset: shakeOffset,
    drawTrails: drawTrails, drawGhosts: drawGhosts, drawRings: drawRings, drawSparks: drawSparks,
    drawNumbers: drawNumbers, drawFlash: drawFlash,
    easeOutCubic: easeOutCubic
  };
})();
