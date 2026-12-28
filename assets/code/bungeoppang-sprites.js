/*!
 * BungeoppangSprites v1.0 — POINT STUDIO 공용 Canvas 2D 코드 드로잉 에셋
 * #001 붕어빵 노점 키우기 ULTRA 의 실제 드로잉 코드(Canvas 2D)를 게임 상태에서 분리해
 * 독립 재사용 스프라이트 모듈로 추출했습니다. 외부 리소스 0건 · 의존성 0건.
 *
 * 사용 예:
 *   <script src="https://redtreesun.github.io/point/assets/code/bungeoppang-sprites.js"></script>
 *   var S = window.BungeoppangSprites;
 *   S.drawFish(ctx, 195, 360, { stage: 'golden', topping: 'custard', rx: 64, ry: 36, t: t });
 *   S.drawCustomer(ctx, 195, 520, 'student', { mood: 'happy', t: t, phase: 0.4, scale: 1.4 });
 *   S.drawKettle(ctx, 195, 420, { gold: true, t: t, scale: 1.5 });
 *
 * ── 수록 스프라이트 ───────────────────────────────────────────────
 * 붕어빵  drawFish(stage: dough|raw|cooking|done|golden|burnt, topping: redbean|custard|cheese|sweetpotato|null,
 *          side, progress, gauge, quality, t) · drawFishBody · fishPath · fishColor · drawGauge · drawMoldCavity
 * 손님 5종 drawCustomer('student'|'office'|'grandma'|'couple'|'youtuber', { mood, t, phase, scale, blink })
 *          + drawStudent / drawOffice / drawGrandma / drawCouple / drawYoutuber / coupleA / coupleB
 *          + drawFace(6표정: idle|smile|happy|worried|angry|sleepy) · drawTorso · drawArm · drawHead
 *          + drawOrderBubble(주문 말풍선: 토핑·수량·인내심 게이지·감사 하트)
 * 소품     drawKettle(반죽/황금 주전자 · 기울여 붓기 · 반죽 줄기) · drawBag(종이봉투: perfect/good/burnt + 토핑)
 *          · drawLantern(홍등, WinterAlley.drawLantern 동일 코드 내장) · drawNeonSign(노점 네온 간판)
 *          · drawToppingBins(토핑 통 4종: 선택/잠김) · drawFlame(불꽃)
 * 메타     TOP_ORDER · TOPPINGS · CUSTOMERS · MOODS · STAGES · PROPS
 */
(function (global) {
  'use strict';

  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';

  // ---------- 토핑 (게임 game1 상수 그대로) ----------
  var TOP_ORDER = ['redbean', 'custard', 'cheese', 'sweetpotato'];
  var TOPPINGS = {
    redbean:     { id: 'redbean',     name: '팥',       color: '#8a3222', color2: '#5e1f14', light: '#cf6b4e', price: 1000, unlock: null },
    custard:     { id: 'custard',     name: '슈크림',   color: '#f6c33c', color2: '#c98b12', light: '#fff0a8', price: 1500, unlock: 'custard' },
    cheese:      { id: 'cheese',      name: '피자치즈', color: '#f08a2a', color2: '#b9560f', light: '#ffd27a', price: 2000, unlock: 'cheese' },
    sweetpotato: { id: 'sweetpotato', name: '고구마',   color: '#9a57b5', color2: '#6a3284', light: '#e2b0ef', price: 2200, unlock: 'sweetpotato' }
  };

  var CUSTOMERS = [
    { id: 'student',  name: '학생',   emoji: '🎒' },
    { id: 'office',   name: '직장인', emoji: '💼' },
    { id: 'grandma',  name: '할머니', emoji: '👵' },
    { id: 'couple',   name: '커플',   emoji: '💕' },
    { id: 'youtuber', name: '유튜버', emoji: '🎥' }
  ];
  var MOODS = [
    { id: 'idle',    name: '기본' },
    { id: 'smile',   name: '미소' },
    { id: 'happy',   name: '활짝' },
    { id: 'worried', name: '걱정' },
    { id: 'angry',   name: '화남' },
    { id: 'sleepy',  name: '졸림' }
  ];
  var STAGES = [
    { id: 'dough',   name: '반죽' },
    { id: 'cooking', name: '익는 중' },
    { id: 'golden',  name: '황금' },
    { id: 'done',    name: '완성' },
    { id: 'burnt',   name: '탐' }
  ];
  var PROPS = [
    { id: 'kettle',     name: '주전자' },
    { id: 'kettleGold', name: '황금 주전자' },
    { id: 'bag',        name: '종이봉투' },
    { id: 'lantern',    name: '홍등' },
    { id: 'neon',       name: '네온 간판' },
    { id: 'bins',       name: '토핑 통' }
  ];

  // ---------- 유틸 ----------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fmtKR(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function hexToRgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixHex(a, b, t) {
    var A = hexToRgb(a), B = hexToRgb(b);
    var r = Math.round(A[0] + (B[0] - A[0]) * t);
    var g = Math.round(A[1] + (B[1] - A[1]) * t);
    var bl = Math.round(A[2] + (B[2] - A[2]) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }
  function shade(col, amt) {
    var r, g2, b;
    if (col[0] === '#') { var A = hexToRgb(col); r = A[0]; g2 = A[1]; b = A[2]; }
    else { var m = col.match(/\d+/g); r = +m[0]; g2 = +m[1]; b = +m[2]; }
    if (amt >= 0) { r = Math.round(r + (255 - r) * amt); g2 = Math.round(g2 + (255 - g2) * amt); b = Math.round(b + (255 - b) * amt); }
    else { r = Math.round(r * (1 + amt)); g2 = Math.round(g2 * (1 + amt)); b = Math.round(b * (1 + amt)); }
    return 'rgb(' + r + ',' + g2 + ',' + b + ')';
  }
  function roundRectPath(g, x, y, w, h, r) {
    if (g.roundRect) { g.beginPath(); g.roundRect(x, y, w, h, r); return; }
    var rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }
  function drawHeartPath(ctx, s) { // UltraFX.drawHeartPath 동일
    ctx.beginPath();
    ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.85, -s * 1.15, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.85, -s * 1.15, s * 1.5, -s * 0.1, 0, s * 0.9);
    ctx.closePath();
  }

  // ============================================================================
  //  붕어빵 — 굽기 색 보간 · 몸통 · 타이밍 게이지
  // ============================================================================
  function fishColor(progress, side) {
    var p = clamp(progress, 0, 1);
    var stops = side === 1
      ? [[0, '#fae9c0'], [0.35, '#f6d896'], [0.6, '#eebc6b'], [0.78, '#e79b3c'], [0.9, '#cf7526'], [0.97, '#8f4a1c'], [1, '#2c160c']]
      : [[0, '#f0bd68'], [0.35, '#e9a94e'], [0.6, '#e0922f'], [0.78, '#d67f24'], [0.9, '#b55e1c'], [0.97, '#7a3c16'], [1, '#24110a']];
    for (var i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        var a = stops[i - 1], b = stops[i];
        return mixHex(a[1], b[1], (p - a[0]) / (b[0] - a[0]));
      }
    }
    return stops[stops.length - 1][1];
  }

  function fishPath(g, cx, cy, rx, ry) {
    g.beginPath();
    g.moveTo(cx - rx, cy);
    g.bezierCurveTo(cx - rx, cy - ry * 1.08, cx - rx * 0.25, cy - ry * 1.18, cx + rx * 0.42, cy - ry * 0.68);
    g.lineTo(cx + rx, cy - ry * 0.95);
    g.quadraticCurveTo(cx + rx * 0.70, cy, cx + rx, cy + ry * 0.95);
    g.lineTo(cx + rx * 0.42, cy + ry * 0.68);
    g.bezierCurveTo(cx - rx * 0.25, cy + ry * 1.18, cx - rx, cy + ry * 1.08, cx - rx, cy);
    g.closePath();
  }

  // 게임 drawFishBody 그대로 — m: { idx, hasTopping, topping, pop }
  function drawFishBody(g, cx, cy, rx, ry, color, m, t, side, cooked, burnt) {
    m = m || {};
    t = t || 0;
    var idx = m.idx || 0;
    fishPath(g, cx, cy, rx, ry);
    var bg = g.createLinearGradient(0, cy - ry, 0, cy + ry);
    bg.addColorStop(0, shade(color, burnt ? -0.1 : 0.16));
    bg.addColorStop(0.55, color);
    bg.addColorStop(1, shade(color, -0.22));
    g.fillStyle = bg; g.fill();
    g.strokeStyle = burnt ? '#070504' : 'rgba(72,38,14,.8)';
    g.lineWidth = 1.7; g.stroke();
    g.strokeStyle = burnt ? 'rgba(60,40,30,.6)' : 'rgba(110,60,20,.45)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(cx + rx * 0.42, cy - ry * 0.62); g.lineTo(cx + rx * 0.62, cy); g.lineTo(cx + rx * 0.42, cy + ry * 0.62); g.stroke();
    g.strokeStyle = burnt ? 'rgba(80,60,46,.35)' : 'rgba(120,64,20,.28)'; g.lineWidth = 1.2;
    for (var k = 0; k < 3; k++) {
      var sx = cx - rx * 0.1 + k * rx * 0.18;
      g.beginPath(); g.arc(sx, cy - ry * 0.05, ry * 0.42, -0.9, 0.9); g.stroke();
    }
    g.beginPath(); g.arc(cx - rx * 0.42, cy, ry * 0.62, -0.8, 0.8); g.stroke();
    var ex = cx - rx * 0.65, ey = cy - ry * 0.12;
    if (!burnt) {
      g.fillStyle = '#2a1408'; g.beginPath(); g.arc(ex, ey, Math.max(2, ry * 0.11), 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(ex - ry * 0.035, ey - ry * 0.04, Math.max(0.8, ry * 0.04), 0, 6.3); g.fill();
    } else {
      g.strokeStyle = '#5a4a40'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(ex - 4, ey - 3); g.lineTo(ex + 4, ey + 3); g.moveTo(ex + 4, ey - 3); g.lineTo(ex - 4, ey + 3); g.stroke();
    }
    if (!burnt) {
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2.2; g.lineCap = 'round';
      g.beginPath(); g.ellipse(cx - rx * 0.12, cy - ry * 0.16, rx * 0.5, ry * 0.46, -0.12, Math.PI * 1.08, Math.PI * 1.55); g.stroke();
    }
    if (m.hasTopping && m.topping && !burnt) {
      var tp = TOPPINGS[m.topping];
      if (tp) {
        var tx = cx + rx * 0.06, ty = cy - ry * 0.04;
        var brx = rx * 0.26, bry = ry * 0.46;
        var tg = g.createRadialGradient(tx - brx * 0.3, ty - bry * 0.4, 1, tx, ty, brx * 1.4);
        tg.addColorStop(0, tp.light); tg.addColorStop(0.5, tp.color); tg.addColorStop(1, tp.color2);
        g.fillStyle = tg;
        g.beginPath(); g.ellipse(tx, ty, brx, bry, 0.1, 0, 6.3); g.fill();
        g.strokeStyle = 'rgba(50,24,8,.5)'; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.45)';
        g.beginPath(); g.ellipse(tx - brx * 0.32, ty - bry * 0.34, brx * 0.28, bry * 0.16, -0.4, 0, 6.3); g.fill();
      }
    } else if (burnt) {
      g.fillStyle = 'rgba(120,100,88,.5)';
      for (var j = 0; j < 5; j++) {
        var ax = cx - rx * 0.4 + ((j * 37 + idx * 13) % (rx * 0.9));
        var ay = cy - ry * 0.3 + ((j * 19) % (ry * 0.6));
        g.beginPath(); g.arc(ax, ay, 1.4 + (j % 2) * 0.9, 0, 6.3); g.fill();
      }
    }
    if (!cooked && !burnt) {
      for (var b = 0; b < 3; b++) {
        var ph = ((t * 1.6 + b * 0.37 + idx * 0.13) % 1);
        var bx2 = cx - rx * 0.35 + ((b * 53 + idx * 29) % (rx * 0.75));
        var by2 = cy + ry * 0.3 - ph * ry * 0.55;
        g.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - ph)).toFixed(2) + ')';
        g.beginPath(); g.arc(bx2, by2, 1.4 + (b % 2) * 0.8, 0, 6.3); g.fill();
      }
      if (m.pop > 0 && m.hasTopping && m.topping) {
        var kk = 1 - m.pop / 0.22;
        g.strokeStyle = 'rgba(255,240,200,' + (0.6 * (1 - kk)).toFixed(2) + ')'; g.lineWidth = 2;
        g.beginPath(); g.ellipse(cx + rx * 0.06, cy, rx * (0.2 + kk * 0.35), ry * (0.3 + kk * 0.4), 0, 0, 6.3); g.stroke();
      }
    }
  }

  function ellArc(g, cx, cy, rx, ry, f0, f1, color, lw) {
    if (f1 <= f0) return;
    g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath();
    var steps = Math.max(6, Math.ceil((f1 - f0) * 44));
    for (var k = 0; k <= steps; k++) {
      var f = f0 + (f1 - f0) * k / steps;
      var a = Math.PI + f * Math.PI * 2;
      var px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
  }

  function zones(goldenKettle) {
    return goldenKettle ? { u: 0.50, p: 0.72, l: 0.95 } : { u: 0.60, p: 0.78, l: 0.92 };
  }

  // 게임 drawGauge 그대로 — m: { t, dur } (p = t/dur)
  function drawGauge(g, m, cx, cy, rx, ry, t, z) {
    var p = clamp(m.t / m.dur, 0, 1);
    var RX = rx + 5.5, RY = ry + 5.5;
    ellArc(g, cx, cy, RX, RY, 0, z.u, 'rgba(255,232,165,.32)', 3);
    ellArc(g, cx, cy, RX, RY, z.u, z.p, 'rgba(255,162,74,.55)', 3.4);
    g.save(); g.shadowColor = '#ffd84a'; g.shadowBlur = 8;
    ellArc(g, cx, cy, RX, RY, z.p, z.l, '#ffe14d', 4.6);
    g.restore();
    ellArc(g, cx, cy, RX, RY, z.l, 1, 'rgba(185,48,28,.75)', 3.4);
    var inPerfect = p >= z.p && p < z.l;
    var cur = p < z.u ? '#ffe29a' : p < z.p ? '#ffae52' : inPerfect ? '#fff6b0' : '#ff5a3c';
    g.save();
    if (inPerfect) { g.shadowColor = '#ffe14d'; g.shadowBlur = 10; }
    ellArc(g, cx, cy, RX, RY, 0, p, cur, 4.2);
    g.restore();
    var a = Math.PI + p * Math.PI * 2;
    var mx = cx + Math.cos(a) * RX, my = cy + Math.sin(a) * RY;
    g.fillStyle = '#fff'; g.beginPath(); g.arc(mx, my, 3.7, 0, 6.3); g.fill();
    g.fillStyle = cur; g.beginPath(); g.arc(mx, my, 2.2, 0, 6.3); g.fill();
    if (inPerfect) {
      var pul = 0.5 + 0.5 * Math.sin(t * 22);
      g.save(); g.globalCompositeOperation = 'lighter';
      g.strokeStyle = 'rgba(255,226,92,' + (0.32 + 0.36 * pul).toFixed(2) + ')';
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(cx, cy, rx + 9 + pul * 3.5, ry + 9 + pul * 3.5, 0, 0, 6.3); g.stroke();
      g.restore();
    } else if (p >= z.l) {
      g.save(); g.globalCompositeOperation = 'lighter';
      g.strokeStyle = 'rgba(255,80,50,' + (0.3 + 0.3 * Math.sin(t * 18)).toFixed(2) + ')';
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(cx, cy, rx + 8, ry + 8, 0, 0, 6.3); g.stroke();
      g.restore();
    }
  }

  // 빈 주물 철판 붕어빵 홈 (게임 drawMold 'empty' 상태의 홈 부분)
  function drawMoldCavity(g, cx, cy, rx, ry) {
    g.save();
    g.fillStyle = 'rgba(0,0,0,.35)';
    g.beginPath(); g.ellipse(cx, cy + ry * 0.55, rx * 0.95, ry * 0.62, 0, 0, 6.3); g.fill();
    fishPath(g, cx, cy, rx, ry);
    g.fillStyle = '#15161b'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1.6; g.stroke();
    fishPath(g, cx, cy, rx * 0.86, ry * 0.84);
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(0,0,0,.55)';
    g.beginPath(); g.arc(cx - rx * 0.62, cy - ry * 0.1, Math.max(2, ry * 0.1), 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(cx - rx * 0.15, cy - ry * 0.2, rx * 0.5, ry * 0.42, -0.12, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
    g.restore();
  }

  // 붕어빵 한 마리 — 게임 drawMold 의 'cook1/cook2/done/burnt' 렌더 부분을 독립 호출용으로 정리
  // o: { stage:'dough'|'cooking'|'done'|'golden'|'burnt', topping, hasTopping, side:1|2, progress:0..1,
  //      quality:'perfect'|'good'|'soggy'|'notopped', gauge:bool, goldenKettle:bool, rx, ry, t, idx, badge:bool }
  function drawFish(g, cx, cy, o) {
    o = o || {};
    var rx = o.rx || 46, ry = o.ry || 26, t = o.t || 0, idx = o.idx || 0;
    var stage = o.stage || 'golden';
    var topping = o.topping || null;
    if (topping === 'none') topping = null;
    var hasTopping = o.hasTopping != null ? !!o.hasTopping : !!topping;
    var m = { idx: idx, hasTopping: hasTopping, topping: topping, pop: o.pop || 0 };

    if (stage === 'burnt') {
      drawFishBody(g, cx, cy, rx, ry, '#241b16', m, t, 2, true, true);
      var pul3 = 0.5 + 0.5 * Math.sin(t * 8 + idx);
      fishPath(g, cx, cy, rx, ry);
      g.strokeStyle = 'rgba(255,84,56,' + (0.35 + 0.5 * pul3).toFixed(2) + ')'; g.lineWidth = 2.6;
      g.stroke();
      var bx3 = cx + rx * 0.74, by3 = cy - ry * 0.86;
      if (o.badge !== false) {
        g.save();
        var br = Math.max(5, ry * 0.35);
        g.fillStyle = '#ff4a32'; g.strokeStyle = '#5a120a'; g.lineWidth = 1.6;
        g.beginPath(); g.arc(bx3, by3, br, 0, 6.3); g.fill(); g.stroke();
        g.fillStyle = '#fff'; g.font = '900 ' + Math.round(br * 1.35) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('!', bx3, by3 + 0.5);
        g.restore();
      }
      return;
    }

    if (stage === 'dough' || stage === 'raw') {
      drawFishBody(g, cx, cy, rx, ry, fishColor(o.progress == null ? 0.02 : o.progress, 1), m, t, 1, false, false);
      return;
    }

    if (stage === 'cooking') {
      var p = o.progress == null ? 0.5 : o.progress;
      var side = o.side || 1;
      drawFishBody(g, cx, cy, rx, ry, fishColor(p, side), m, t, side, false, false);
      if (o.gauge !== false) drawGauge(g, { t: p, dur: 1 }, cx, cy, rx, ry, t, o.zones || zones(o.goldenKettle));
      return;
    }

    // 완성 계열: 'golden' = PERFECT(황금) / 'done' = 보통(품질 옵션에 따라 good·soggy·notopped)
    var perfect = stage === 'golden' || o.quality === 'perfect';
    var pul2 = 0.5 + 0.5 * Math.sin(t * 4 + idx * 1.3);
    g.save(); g.globalCompositeOperation = 'lighter';
    var gg = g.createRadialGradient(cx, cy, 4, cx, cy, rx * 1.35);
    if (perfect) { gg.addColorStop(0, 'rgba(255,220,90,' + (0.42 + 0.2 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,60,0)'); }
    else if (o.quality === 'notopped' || o.quality === 'soggy') { gg.addColorStop(0, 'rgba(190,200,215,' + (0.2 + 0.08 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(190,200,215,0)'); }
    else { gg.addColorStop(0, 'rgba(255,200,100,' + (0.24 + 0.1 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,100,0)'); }
    g.fillStyle = gg; g.beginPath(); g.arc(cx, cy, rx * 1.35, 0, 6.3); g.fill();
    g.restore();

    var doneColor = perfect ? '#ffc242' : (o.quality === 'soggy' || o.quality === 'notopped') ? '#d9a55e' : '#f2ab45';
    drawFishBody(g, cx, cy, rx, ry, doneColor, m, t, 2, true, false);

    if (o.badge !== false) {
      var bxx = cx + rx * 0.74, byy = cy - ry * 0.86 + Math.sin(t * 6 + idx) * 2.4;
      var br2 = Math.max(7.5, ry * 9.5 / 26);
      g.save();
      g.fillStyle = perfect ? '#ffd84a' : '#ffe2a8';
      g.strokeStyle = '#7a3d10'; g.lineWidth = 1.8;
      g.shadowColor = 'rgba(255,210,90,.8)'; g.shadowBlur = 8;
      g.beginPath(); g.arc(bxx, byy, br2, 0, 6.3); g.fill(); g.shadowBlur = 0; g.stroke();
      g.fillStyle = '#6b3410';
      var q = br2 / 9.5; // 아래 좌표는 게임의 반지름 9.5 기준
      g.beginPath();
      g.moveTo(bxx, byy - 5.5 * q); g.lineTo(bxx + 4.5 * q, byy + 0.5 * q); g.lineTo(bxx + 1.6 * q, byy + 0.5 * q);
      g.lineTo(bxx + 1.6 * q, byy + 5 * q); g.lineTo(bxx - 1.6 * q, byy + 5 * q); g.lineTo(bxx - 1.6 * q, byy + 0.5 * q);
      g.lineTo(bxx - 4.5 * q, byy + 0.5 * q); g.closePath(); g.fill();
      g.restore();
    }
  }

  // ============================================================================
  //  손님 캐릭터 5종 + 표정 6종
  // ============================================================================
  function drawFace(g, cx, cy, r, mood, blink, opt) {
    opt = opt || {};
    var ex = r * 0.38, ey = cy - r * 0.04;
    g.save();
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (mood === 'happy') {
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx - ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      g.beginPath(); g.arc(cx + ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    } else if (mood === 'angry') {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.5, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.5, 0, 6.3); g.fill();
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(cx - ex - 5, ey - 7); g.lineTo(cx - ex + 4, ey - 4); g.stroke();
      g.beginPath(); g.moveTo(cx + ex + 5, ey - 7); g.lineTo(cx + ex - 4, ey - 4); g.stroke();
    } else if (mood === 'worried') {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.6, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.6, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)';
      g.beginPath(); g.arc(cx - ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx - ex - 5, ey - 8); g.lineTo(cx - ex + 3, ey - 6); g.stroke();
      g.beginPath(); g.moveTo(cx + ex + 5, ey - 8); g.lineTo(cx + ex - 3, ey - 6); g.stroke();
    } else if (blink || opt.sleepy) {
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(cx - ex - 3.5, ey + 1); g.lineTo(cx - ex + 3.5, ey + 1); g.stroke();
      g.beginPath(); g.moveTo(cx + ex - 3.5, ey + 1); g.lineTo(cx + ex + 3.5, ey + 1); g.stroke();
    } else {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.8, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.8, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.9)';
      g.beginPath(); g.arc(cx - ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
      if (opt.excited) {
        g.fillStyle = '#ffe14d';
        g.beginPath(); g.arc(cx - ex, ey, 1.1, 0, 6.3); g.fill();
        g.beginPath(); g.arc(cx + ex, ey, 1.1, 0, 6.3); g.fill();
      }
    }
    if (!opt.noBlush) {
      g.fillStyle = 'rgba(255,120,110,.34)';
      g.beginPath(); g.ellipse(cx - r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
      g.beginPath(); g.ellipse(cx + r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
    }
    var my = cy + r * 0.38;
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2.2;
    if (mood === 'happy') {
      g.fillStyle = '#6e2420';
      g.beginPath(); g.arc(cx, my - 2, r * 0.34, 0.12 * Math.PI, 0.88 * Math.PI); g.closePath(); g.fill();
      g.fillStyle = '#ff8f8f';
      g.beginPath(); g.ellipse(cx, my + r * 0.16, r * 0.16, r * 0.08, 0, 0, 6.3); g.fill();
    } else if (mood === 'angry') {
      g.beginPath(); g.arc(cx, my + 6, 5, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    } else if (mood === 'worried') {
      g.beginPath(); g.moveTo(cx - 5, my); g.quadraticCurveTo(cx - 2.5, my - 3, cx, my); g.quadraticCurveTo(cx + 2.5, my + 3, cx + 5, my); g.stroke();
    } else if (mood === 'smile') {
      g.beginPath(); g.arc(cx, my - 3, 5.5, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
    } else {
      g.beginPath(); g.arc(cx, my - 3, 5, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    }
    g.restore();
  }

  function drawTorso(g, color, dark, w, topY, botY) {
    var grad = g.createLinearGradient(-w, topY, w, botY);
    grad.addColorStop(0, dark); grad.addColorStop(0.42, color); grad.addColorStop(1, dark);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(-w * 0.78, topY + 9);
    g.quadraticCurveTo(-w * 1.04, topY + 2, -w * 0.46, topY - 2);
    g.quadraticCurveTo(0, topY - 7, w * 0.46, topY - 2);
    g.quadraticCurveTo(w * 1.04, topY + 2, w * 0.78, topY + 9);
    g.quadraticCurveTo(w * 1.06, botY - 22, w * 0.86, botY);
    g.lineTo(-w * 0.86, botY);
    g.quadraticCurveTo(-w * 1.06, botY - 22, -w * 0.78, topY + 9);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(20,10,14,.35)'; g.lineWidth = 1.4; g.stroke();
  }
  function drawArm(g, sx, sy, hx, hy, color, lw, handColor) {
    g.strokeStyle = color; g.lineWidth = lw || 13; g.lineCap = 'round';
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + hx) / 2 + (hx - sx) * 0.1, (sy + hy) / 2 + 4, hx, hy); g.stroke();
    g.fillStyle = handColor || '#f6cfae';
    g.beginPath(); g.arc(hx, hy, (lw || 13) * 0.46, 0, 6.3); g.fill();
  }
  function drawHead(g, cx, cy, r, skin) {
    g.fillStyle = skin;
    g.beginPath(); roundRectPath(g, cx - 7, cy + r * 0.7, 14, 16, 5); g.fill();
    g.fillStyle = skin;
    g.beginPath(); g.ellipse(cx, cy, r * 0.94, r, 0, 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(60,30,16,.35)'; g.lineWidth = 1.4; g.stroke();
  }

  // ---------- 학생 ----------
  function drawStudent(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f9d5b5';
    drawTorso(g, '#f4c443', '#c8921f', 30, -88, 8);
    g.strokeStyle = 'rgba(140,90,10,.35)'; g.lineWidth = 1.5;
    for (var y = -68; y < 0; y += 16) {
      g.beginPath(); g.moveTo(-27, y); g.quadraticCurveTo(0, y + 4, 27, y); g.stroke();
    }
    g.strokeStyle = '#5a3828'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-18, -86); g.lineTo(-22, -22); g.stroke();
    g.beginPath(); g.moveTo(18, -86); g.lineTo(22, -22); g.stroke();
    g.fillStyle = '#d9482f'; g.beginPath(); roundRectPath(g, -18, -92, 36, 11, 5); g.fill();
    g.fillStyle = '#b83722'; g.beginPath(); roundRectPath(g, 6, -86, 10, 24, 4); g.fill();
    drawArm(g, -24, -76, -26, -48, '#e7b433', 13, skin);
    g.fillStyle = '#1c2a3a'; g.beginPath(); roundRectPath(g, -36, -62, 12, 20, 3); g.fill();
    g.fillStyle = '#8fd3ff'; g.beginPath(); roundRectPath(g, -34, -59, 8, 14, 2); g.fill();
    drawArm(g, 24, -76, 25, -24, '#e7b433', 13, skin);
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#3a2620';
    g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-6, hy - 2, 0, hy - 10); g.quadraticCurveTo(8, hy - 2, 22, hy - 6); g.quadraticCurveTo(16, hy - 15, 0, hy - 15); g.quadraticCurveTo(-16, hy - 15, -22, hy - 6); g.fill();
    g.fillStyle = '#e0553c';
    g.beginPath(); g.ellipse(0, hy - 12, 24, 15, 0, Math.PI, 0); g.closePath(); g.fill();
    g.fillStyle = '#fbe9df'; g.beginPath(); roundRectPath(g, -24, hy - 18, 48, 8, 4); g.fill();
    g.fillStyle = '#fff3e6'; g.beginPath(); g.arc(0, hy - 33 + Math.sin(t * 4 + c.phase) * 1.5, 6.5, 0, 6.3); g.fill();
    drawFace(g, 0, hy + 2, 24, mood, blink);
  }

  // ---------- 직장인 ----------
  function drawOffice(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f2c9a6';
    drawTorso(g, '#31446b', '#1f2c4a', 31, -88, 8);
    g.fillStyle = '#f4f1ea';
    g.beginPath(); g.moveTo(-11, -88); g.lineTo(0, -62); g.lineTo(11, -88); g.closePath(); g.fill();
    g.fillStyle = '#d94b34';
    g.beginPath(); g.moveTo(-3, -80); g.lineTo(3, -80); g.lineTo(4, -56); g.lineTo(0, -49); g.lineTo(-4, -56); g.closePath(); g.fill();
    g.strokeStyle = '#1d2a47'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-12, -87); g.lineTo(-3, -58); g.stroke();
    g.beginPath(); g.moveTo(12, -87); g.lineTo(3, -58); g.stroke();
    g.fillStyle = '#1a2540'; g.beginPath(); g.arc(0, -40, 2.2, 0, 6.3); g.fill(); g.beginPath(); g.arc(0, -24, 2.2, 0, 6.3); g.fill();
    var sip = Math.sin(t * 0.9 + c.phase) > 0.86 ? -10 : 0;
    drawArm(g, -24, -76, -30, -44 + sip, '#27395c', 13, skin);
    g.fillStyle = '#f7f3ec'; g.beginPath(); roundRectPath(g, -40, -60 + sip, 15, 20, 3); g.fill();
    g.fillStyle = '#9a6a44'; g.beginPath(); roundRectPath(g, -40, -54 + sip, 15, 8, 1); g.fill();
    g.fillStyle = '#e8e2d8'; g.beginPath(); roundRectPath(g, -41, -63 + sip, 17, 4, 2); g.fill();
    drawArm(g, 24, -76, 26, -26, '#27395c', 13, skin);
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#241b19';
    g.beginPath(); g.moveTo(-23, hy - 4); g.quadraticCurveTo(-24, hy - 26, 0, hy - 26); g.quadraticCurveTo(24, hy - 26, 23, hy - 4); g.quadraticCurveTo(14, hy - 14, 2, hy - 12); g.quadraticCurveTo(-8, hy - 10, -23, hy - 4); g.closePath(); g.fill();
    g.strokeStyle = '#151515'; g.lineWidth = 1.8;
    roundRectPath(g, -16, hy - 5, 14, 11, 3); g.stroke();
    roundRectPath(g, 2, hy - 5, 14, 11, 3); g.stroke();
    g.beginPath(); g.moveTo(-2, hy); g.lineTo(2, hy); g.stroke();
    g.fillStyle = 'rgba(180,220,255,.16)';
    roundRectPath(g, -16, hy - 5, 14, 11, 3); g.fill();
    roundRectPath(g, 2, hy - 5, 14, 11, 3); g.fill();
    drawFace(g, 0, hy + 2, 24, mood, blink, { sleepy: mood === 'idle' });
  }

  // ---------- 할머니 ----------
  function drawGrandma(g, t, mood, blink, c) {
    var skin = '#f4cfb2';
    g.save(); g.scale(0.94, 0.94);
    drawTorso(g, '#b47bab', '#7d5078', 30, -86, 8);
    g.fillStyle = '#f6e8d2';
    g.beginPath(); g.moveTo(-10, -86); g.lineTo(0, -64); g.lineTo(10, -86); g.closePath(); g.fill();
    g.fillStyle = '#e2788f';
    var fl = [[-12, -44], [8, -36], [14, -58], [-16, -66], [0, -52]];
    for (var i = 0; i < fl.length; i++) { g.beginPath(); g.arc(fl[i][0], fl[i][1], 2.4, 0, 6.3); g.fill(); }
    g.fillStyle = '#d75b5b'; g.beginPath(); roundRectPath(g, -17, -90, 34, 10, 5); g.fill();
    g.strokeStyle = 'rgba(255,220,200,.5)'; g.lineWidth = 1.5;
    for (var x = -12; x <= 12; x += 8) { g.beginPath(); g.moveTo(x, -89); g.lineTo(x, -81); g.stroke(); }
    drawArm(g, -24, -74, -27, -42, '#b47bab', 13, skin);
    g.strokeStyle = '#6b4326'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-34, -30, -32, -24); g.stroke();
    g.fillStyle = '#7a4a2a'; g.beginPath(); roundRectPath(g, -42, -26, 20, 16, 4); g.fill();
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(-32, -20, 2.2, 0, 6.3); g.fill();
    drawArm(g, 24, -74, 25, -34, '#b47bab', 13, skin);
    var hy = -112;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#dfe2ea'; g.beginPath(); g.ellipse(0, hy - 26, 12, 11, 0, 0, 6.3); g.fill();
    g.strokeStyle = '#d94b34'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-10, hy - 26); g.lineTo(10, hy - 30); g.stroke();
    g.fillStyle = '#dfe2ea';
    g.beginPath(); g.moveTo(-24, hy - 2); g.quadraticCurveTo(-25, hy - 26, 0, hy - 25); g.quadraticCurveTo(25, hy - 26, 24, hy - 2); g.quadraticCurveTo(12, hy - 12, 0, hy - 12); g.quadraticCurveTo(-12, hy - 12, -24, hy - 2); g.fill();
    g.strokeStyle = '#c9962e'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(-9, hy + 1, 7.5, 0, 6.3); g.stroke();
    g.beginPath(); g.arc(9, hy + 1, 7.5, 0, 6.3); g.stroke();
    g.beginPath(); g.moveTo(-1.5, hy + 1); g.lineTo(1.5, hy + 1); g.stroke();
    drawFace(g, 0, hy + 2, 24, mood, blink);
    g.restore();
  }

  // ---------- 커플 ----------
  function coupleA(g, t, mood, blink, c) {
    var skin = '#f8d3b7';
    g.fillStyle = '#6b3b26';
    g.beginPath(); roundRectPath(g, -25, -128, 50, 62, 18); g.fill();
    drawTorso(g, '#d8476b', '#9c2b4b', 26, -84, 6);
    g.fillStyle = '#f5e7d8'; g.beginPath(); g.moveTo(-8, -84); g.lineTo(0, -62); g.lineTo(8, -84); g.closePath(); g.fill();
    drawArm(g, -20, -72, -24, -34, '#c23b5d', 11, skin);
    drawArm(g, 20, -72, 24, -44, '#c23b5d', 11, skin);
    var hy = -110;
    drawHead(g, 0, hy, 22, skin);
    g.fillStyle = '#7a4630';
    g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-10, hy - 22, 0, hy - 12); g.quadraticCurveTo(10, hy - 22, 22, hy - 6); g.quadraticCurveTo(0, hy - 18, -22, hy - 6); g.fill();
    g.fillStyle = '#f1e2c2';
    g.beginPath(); g.ellipse(-2, hy - 17, 22, 10, -0.18, 0, 6.3); g.fill();
    g.fillStyle = '#d9c8a2'; g.beginPath(); g.arc(-2, hy - 27, 3, 0, 6.3); g.fill();
    drawFace(g, 0, hy + 2, 22, mood, blink);
  }
  function coupleB(g, t, mood, blink, c) {
    var skin = '#f2cba8';
    drawTorso(g, '#33507a', '#1f3352', 28, -92, 6);
    g.fillStyle = '#e9e2d2'; g.beginPath(); g.ellipse(0, -88, 22, 10, 0, 0, 6.3); g.fill();
    g.fillStyle = '#cbbfa8';
    for (var x = -16; x <= 16; x += 6) { g.beginPath(); g.arc(x, -86 + Math.abs(x) * 0.15, 3.4, 0, 6.3); g.fill(); }
    g.strokeStyle = '#b9c6d8'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -78); g.lineTo(0, 2); g.stroke();
    drawArm(g, -22, -78, -24, -38, '#2a4368', 12, skin);
    drawArm(g, 22, -78, 24, -46, '#2a4368', 12, skin);
    var hy = -114;
    drawHead(g, 0, hy, 23, skin);
    g.fillStyle = '#f0c14b';
    g.beginPath(); g.ellipse(0, hy - 13, 23, 12, 0, Math.PI, 0); g.closePath(); g.fill();
    g.fillStyle = '#d9a52e'; g.beginPath(); roundRectPath(g, -23, hy - 17, 46, 6, 3); g.fill();
    drawFace(g, 0, hy + 2, 23, mood, blink);
  }
  function drawCouple(g, t, mood, blink, c) {
    g.save(); g.translate(-19, 2); g.scale(0.9, 0.9); coupleA(g, t, mood, blink, c); g.restore();
    g.save(); g.translate(19, 0); g.scale(0.95, 0.95); coupleB(g, t, mood, blink, c); g.restore();
  }

  // ---------- 미식가 유튜버 ----------
  function drawYoutuber(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f6d0ad';
    g.fillStyle = '#55702f';
    g.beginPath(); g.ellipse(0, -84, 30, 16, 0, 0, 6.3); g.fill();
    drawTorso(g, '#6e8f45', '#46602a', 30, -86, 8);
    g.strokeStyle = '#f2ead6'; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-7, -78); g.lineTo(-8, -50); g.stroke();
    g.beginPath(); g.moveTo(7, -78); g.lineTo(8, -52); g.stroke();
    drawArm(g, 24, -74, 32, -42, '#5f7d3a', 13, skin);
    g.fillStyle = skin; g.beginPath(); roundRectPath(g, 28, -56, 7, 12, 3); g.fill();
    drawArm(g, -24, -74, -36, -96, '#5f7d3a', 13, skin);
    var wave = Math.sin(t * 2 + c.phase) * 2;
    g.strokeStyle = '#20242b'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-36, -96); g.lineTo(-56, -128 + wave); g.stroke();
    g.save(); g.globalCompositeOperation = 'lighter';
    var rl = g.createRadialGradient(-58, -140 + wave, 2, -58, -140 + wave, 26);
    rl.addColorStop(0, 'rgba(255,250,235,.5)'); rl.addColorStop(1, 'rgba(255,250,235,0)');
    g.fillStyle = rl; g.beginPath(); g.arc(-58, -140 + wave, 26, 0, 6.3); g.fill();
    g.restore();
    g.strokeStyle = 'rgba(255,250,235,.95)'; g.lineWidth = 3;
    g.beginPath(); g.arc(-58, -140 + wave, 13, 0, 6.3); g.stroke();
    g.fillStyle = '#15181d'; g.beginPath(); roundRectPath(g, -67, -144 + wave, 18, 30, 4); g.fill();
    g.fillStyle = '#2f5d7a'; g.beginPath(); roundRectPath(g, -65, -141 + wave, 14, 24, 2); g.fill();
    if (Math.sin(t * 6) > 0) { g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(-61, -136 + wave, 2.4, 0, 6.3); g.fill(); }
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.strokeStyle = '#20242b'; g.lineWidth = 4;
    g.beginPath(); g.arc(0, hy - 4, 26, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    g.fillStyle = '#e0553c';
    g.beginPath(); roundRectPath(g, -30, hy - 6, 8, 16, 4); g.fill();
    g.beginPath(); roundRectPath(g, 22, hy - 6, 8, 16, 4); g.fill();
    g.fillStyle = '#3a2b3f';
    g.beginPath(); g.moveTo(-22, hy - 6); g.lineTo(-16, hy - 22); g.lineTo(-8, hy - 12); g.lineTo(-2, hy - 25); g.lineTo(5, hy - 12); g.lineTo(13, hy - 22); g.lineTo(22, hy - 6); g.quadraticCurveTo(0, hy - 14, -22, hy - 6); g.fill();
    g.strokeStyle = '#f2c14e'; g.lineWidth = 2;
    g.beginPath(); g.arc(-9, hy + 1, 7, 0, 6.3); g.stroke();
    g.beginPath(); g.arc(9, hy + 1, 7, 0, 6.3); g.stroke();
    g.beginPath(); g.moveTo(-2, hy + 1); g.lineTo(2, hy + 1); g.stroke();
    drawFace(g, 0, hy + 2, 24, mood === 'idle' ? 'smile' : mood, blink, { excited: true });
  }

  // 손님 한 명 — (x, y)는 발밑 기준점(게임의 by=436 자리). mood: idle|smile|happy|worried|angry|sleepy
  function drawCustomer(g, x, y, type, o) {
    o = o || {};
    var t = o.t || 0, phase = o.phase || 0, sc = o.scale || 1;
    var mood = o.mood || 'idle';
    var blink = o.blink != null ? !!o.blink : (((t + phase * 3.1) % 3.6) < 0.12);
    var faceMood = mood === 'sleepy' ? 'idle' : mood;
    var bob = o.bob == null ? Math.sin(t * 2.3 + phase) * 1.4 : o.bob;
    var cc = { phase: phase };
    g.save();
    g.translate(x, y - bob);
    if (o.lean) g.rotate(o.lean);
    g.scale(sc, sc);
    if (faceMood === 'happy') {
      g.save();
      g.globalCompositeOperation = 'lighter';
      var gl = g.createRadialGradient(0, -80, 10, 0, -80, 110);
      gl.addColorStop(0, 'rgba(255,205,110,.28)'); gl.addColorStop(1, 'rgba(255,205,110,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(0, -80, 110, 0, 6.2832); g.fill();
      g.restore();
    }
    if (type === 'student') drawStudent(g, t, faceMood, blink, cc);
    else if (type === 'office') drawOffice(g, t, faceMood, blink, cc);
    else if (type === 'grandma') drawGrandma(g, t, faceMood, blink, cc);
    else if (type === 'couple') drawCouple(g, t, faceMood, blink, cc);
    else if (type === 'youtuber') drawYoutuber(g, t, faceMood, blink, cc);

    // 감정 표식 — 게임 drawCustomer 의 worried 눈물방울 · angry 화남 표식
    if (faceMood === 'worried') {
      g.save();
      g.fillStyle = 'rgba(140,205,255,.92)';
      var dx = 26, dy = -122 + Math.sin(t * 5 + phase) * 2;
      g.beginPath();
      g.moveTo(dx, dy - 6); g.quadraticCurveTo(dx + 5, dy + 2, dx, dy + 6); g.quadraticCurveTo(dx - 5, dy + 2, dx, dy - 6);
      g.fill();
      g.restore();
    }
    if (faceMood === 'angry') {
      g.save();
      g.strokeStyle = '#ff4a3a'; g.lineWidth = 3; g.lineCap = 'round';
      var ax = 24, ay = -136;
      for (var k = 0; k < 4; k++) {
        var a = k * Math.PI / 2 + 0.6;
        g.beginPath(); g.moveTo(ax + Math.cos(a) * 5, ay + Math.sin(a) * 5); g.lineTo(ax + Math.cos(a) * 10, ay + Math.sin(a) * 10); g.stroke();
      }
      g.restore();
    }
    g.restore();
  }

  // 주문 말풍선 — (x, y)는 말풍선 카드의 윗변 중앙. 게임 drawBubble 그대로
  // o: { scale, topping, qty, got, patience(0..1), happy, t }
  function drawOrderBubble(g, x, y, o) {
    o = o || {};
    var t = o.t || 0, bw = 74, bh = 48;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y + bh); g.scale(sc, sc); g.translate(-x, -(y + bh));
    g.fillStyle = 'rgba(0,0,0,.35)';
    roundRectPath(g, x - bw / 2 + 2, y + 3, bw, bh, 12); g.fill();
    g.fillStyle = '#fff8ea';
    g.beginPath(); g.moveTo(x - 8, y + bh - 1); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh - 1); g.closePath(); g.fill();
    g.strokeStyle = '#5f3319'; g.lineWidth = 2; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x - 8, y + bh); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh); g.stroke();
    g.fillStyle = '#fff8ea';
    roundRectPath(g, x - bw / 2, y, bw, bh, 12); g.fill();
    g.strokeStyle = o.happy ? '#c9546e' : '#5f3319'; g.lineWidth = 2;
    roundRectPath(g, x - bw / 2, y, bw, bh, 12); g.stroke();
    g.fillStyle = '#fff8ea'; g.fillRect(x - 7, y + bh - 2.2, 14, 4.2);
    if (o.happy) {
      g.save(); g.translate(x, y + 20); g.fillStyle = '#ff5a7a';
      drawHeartPath(g, 8.5); g.fill(); g.restore();  // 원본 게임은 translate 전에 경로를 만들어 하트가 (0,0)에 찍히던 버그 — 순서만 바로잡음
      g.fillStyle = '#5a3418'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('감사!', x, y + 36);
      g.restore();
      return;
    }
    var tp = TOPPINGS[o.topping] || TOPPINGS.redbean;
    g.fillStyle = tp.color; roundRectPath(g, x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.fill();
    g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 1;
    roundRectPath(g, x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.stroke();
    g.fillStyle = '#45260f'; g.font = '800 11px ' + FONT; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(tp.name, x - bw / 2 + 22, y + 13.5);
    g.textAlign = 'right'; g.font = '900 14px ' + FONT; g.fillStyle = '#3a2110';
    var qty = o.qty == null ? 2 : o.qty, got = o.got || 0;
    g.fillText(got > 0 ? (got + '/' + qty) : ('×' + qty), x + bw / 2 - 7, y + 13);
    var pr = clamp(o.patience == null ? 0.7 : o.patience, 0, 1);
    var bxw = bw - 16;
    g.fillStyle = '#e6d4b8'; roundRectPath(g, x - bw / 2 + 8, y + 31, bxw, 7.5, 3.7); g.fill();
    var col = pr > 0.55 ? '#62c95c' : pr > 0.3 ? '#f2b233' : '#ec4b3b';
    g.fillStyle = col;
    roundRectPath(g, x - bw / 2 + 8, y + 31, Math.max(4, bxw * pr), 7.5, 3.7); g.fill();
    if (pr < 0.3) {
      g.fillStyle = 'rgba(255,80,60,' + (0.22 + 0.25 * Math.sin(t * 12)).toFixed(2) + ')';
      roundRectPath(g, x - bw / 2 + 6, y + 29, bw - 12, 11.5, 5); g.fill();
    }
    g.restore();
  }

  // ============================================================================
  //  소품 — 주전자 · 종이봉투 · 홍등 · 네온 간판 · 토핑 통 · 불꽃
  // ============================================================================

  // 반죽/황금 주전자 — 게임 drawKettle 그대로. (x, y)는 주전자 중심.
  // o: { gold, t, tilt(rad), lift(px), scale, label, pourTo:{x,y}, pourSn(0..1) }
  function drawKettle(g, x, y, o) {
    o = o || {};
    var gold = !!o.gold;
    var t = o.t || 0;
    var tilt = o.tilt || 0;
    var lift = o.lift || 0;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y);
    g.scale(sc, sc);
    g.translate(0, -lift);
    if (tilt) g.rotate(tilt);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(4, 24 + lift, 28, 7, 0, 0, 6.3); g.fill();
    g.strokeStyle = '#2a1a12'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.arc(0, -18, 17, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    var m1 = gold ? '#ffd76a' : '#cfd3dd', m2 = gold ? '#a86a12' : '#5f6776', m3 = gold ? '#fff0b0' : '#e9edf5';
    g.fillStyle = m2;
    g.beginPath(); g.moveTo(-18, -8); g.lineTo(-40, -18); g.lineTo(-38, -8); g.lineTo(-18, 4); g.closePath(); g.fill();
    g.fillStyle = m1;
    g.beginPath(); g.moveTo(-18, -9); g.lineTo(-39, -18); g.lineTo(-38, -13); g.lineTo(-18, -2); g.closePath(); g.fill();
    var bg = g.createLinearGradient(-24, -14, 22, 20);
    bg.addColorStop(0, m3); bg.addColorStop(0.45, m1); bg.addColorStop(1, m2);
    g.fillStyle = bg;
    roundRectPath(g, -23, -16, 46, 38, 13); g.fill();
    g.strokeStyle = 'rgba(30,18,8,.5)'; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-10, -6, 4, 10, -0.3, 0, 6.3); g.fill();
    g.fillStyle = m2; roundRectPath(g, -13, -22, 26, 8, 4); g.fill();
    g.fillStyle = m3; g.beginPath(); g.arc(0, -24, 4.2, 0, 6.3); g.fill();
    if (gold) {
      // 황금 주전자 반짝임
      var sp = 0.5 + 0.5 * Math.sin(t * 5);
      g.save(); g.globalCompositeOperation = 'lighter';
      var sg = g.createRadialGradient(0, 2, 2, 0, 2, 40);
      sg.addColorStop(0, 'rgba(255,225,130,' + (0.22 + 0.16 * sp).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,200,80,0)');
      g.fillStyle = sg; g.beginPath(); g.arc(0, 2, 40, 0, 6.3); g.fill();
      g.restore();
    }
    g.restore();

    if (o.pourTo) {
      var sn = o.pourSn == null ? 1 : o.pourSn;
      if (sn > 0.01) {
        var spoutX = x - 34 * sc, spoutY = y - lift - 16 - tilt * 20;
        var tx = o.pourTo.x, ty = o.pourTo.y;
        g.save();
        g.strokeStyle = '#f7e6ba'; g.lineWidth = 7 * sn; g.lineCap = 'round';
        g.shadowColor = 'rgba(255,235,180,.6)'; g.shadowBlur = 6;
        g.beginPath(); g.moveTo(spoutX, spoutY);
        g.quadraticCurveTo((spoutX + tx) / 2 - 10, (spoutY + ty) / 2 - 18, tx, ty);
        g.stroke();
        g.restore();
      }
    }
    if (o.label !== false) {
      g.fillStyle = 'rgba(255,225,175,.66)'; g.font = '800 ' + (8.5 * sc) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(gold ? '황금 주전자' : '반죽 주전자', x, y + 32 * sc);
    }
  }

  // 종이봉투 — 게임 drawBag 그대로. (x, y)는 봉투 중심, sc 배율
  // item: { quality:'perfect'|'good'|'burnt'|'soggy', hasTopping, topping }
  function drawBag(g, x, y, sc, item) {
    item = item || {};
    sc = sc || 1;
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 21, 24, 6, 0, 0, 6.3); g.fill();
    var bg = g.createLinearGradient(-22, 0, 22, 0);
    bg.addColorStop(0, '#e9d7b6'); bg.addColorStop(0.5, '#fff3dd'); bg.addColorStop(1, '#e2cda9');
    g.fillStyle = bg;
    g.beginPath();
    g.moveTo(-20, -18); g.lineTo(20, -18); g.lineTo(23, 18); g.quadraticCurveTo(0, 23, -23, 18); g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#fff3dd';
    g.beginPath(); g.moveTo(-20, -18); g.lineTo(-16, -24); g.lineTo(-10, -18); g.lineTo(-4, -24); g.lineTo(2, -18); g.lineTo(8, -24); g.lineTo(14, -18); g.lineTo(20, -24); g.lineTo(20, -18); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.2; g.stroke();
    var gold = item.quality === 'perfect' ? '#ffd15a' : item.quality === 'burnt' ? '#3a2c22' : '#e9a840';
    g.fillStyle = gold;
    g.beginPath(); g.moveTo(-6, -18); g.lineTo(6, -18); g.lineTo(8, -30); g.lineTo(0, -25); g.lineTo(-8, -30); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(110,60,20,.6)'; g.lineWidth = 1.2; g.stroke();
    if (item.hasTopping && item.topping && TOPPINGS[item.topping]) {
      var tp = TOPPINGS[item.topping];
      g.fillStyle = tp.color; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
      g.strokeStyle = '#fff3dd'; g.lineWidth = 2; g.stroke();
      g.fillStyle = tp.light; g.beginPath(); g.arc(-3, 1, 2.6, 0, 6.3); g.fill();
    } else {
      g.fillStyle = '#8a8a8a'; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
      g.fillStyle = '#fff'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('?', 0, 4.5);
    }
    if (item.quality === 'perfect') {
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,110,.35)';
      g.beginPath(); g.arc(0, 0, 28, 0, 6.3); g.fill(); g.restore();
    }
    g.restore();
  }

  // 홍등 — WinterAlley.drawLantern 과 동일 코드 (단독 사용 가능하게 내장). (x, y)는 줄 매단 지점.
  function drawLantern(ctx, x, y, ch, phase, t, scale) {
    var sc = scale || 1;
    var ang = Math.sin(t * 1.25 + phase) * 0.14 + Math.sin(t * 2.7 + phase) * 0.03;
    ctx.save();
    ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(ang);
    ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 12); ctx.stroke();
    // 붉은 빛 번짐
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var gg = ctx.createRadialGradient(0, 30, 2, 0, 30, 52);
    gg.addColorStop(0, 'rgba(255,110,60,.42)'); gg.addColorStop(1, 'rgba(255,80,40,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 30, 52, 0, 6.2832); ctx.fill();
    ctx.restore();
    // 마개
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(-8, 13, 16, 5); ctx.fillRect(-7, 45.5, 14, 4);
    // 몸통
    var bg = ctx.createLinearGradient(-13, 0, 13, 0);
    bg.addColorStop(0, '#a81f1a'); bg.addColorStop(0.45, '#ff5a3c'); bg.addColorStop(1, '#b6251c');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, 30, 13, 16, 0, 0, 6.2832); ctx.fill();
    // 골받침
    ctx.strokeStyle = 'rgba(255,200,120,.42)'; ctx.lineWidth = 1;
    for (var k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.ellipse(0, 30, 5 + Math.abs(k) * 4.5, 16, 0, 0, 6.2832); ctx.stroke();
    }
    // 글자
    ctx.fillStyle = '#ffe9a8'; ctx.font = '900 13px ' + FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 30.5);
    // 술
    ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 49.5); ctx.lineTo(0, 61); ctx.stroke();
    ctx.restore();
  }

  // 노점 네온 간판 — #001 상점 업그레이드 '노점 네온 간판'을 스프라이트로 구현한 코드 드로잉.
  // (x, y)는 간판 중심. o: { text, on, t, scale, color, color2 }
  function drawNeonSign(g, x, y, o) {
    o = o || {};
    var t = o.t || 0, sc = o.scale || 1;
    var text = o.text || '붕어빵';
    var col = o.color || '#ff4fd8';
    var col2 = o.color2 || '#4fe8ff';
    var on = o.on !== false;
    var w = 158, h = 56;
    // 켜져 있을 때 미세한 전류 떨림 + 가끔 한 번씩 깜빡
    var flick = 0;
    if (on) {
      flick = 0.86 + 0.14 * Math.sin(t * 7.5) + 0.05 * Math.sin(t * 23.0);
      var bl = (t * 0.9 + 0.3) % 3.1;
      if (bl < 0.09) flick *= 0.45;
    }
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    // 줄 걸이
    g.strokeStyle = '#1a1c2e'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-w * 0.36, -h / 2); g.lineTo(-w * 0.36, -h / 2 - 20); g.stroke();
    g.beginPath(); g.moveTo(w * 0.36, -h / 2); g.lineTo(w * 0.36, -h / 2 - 20); g.stroke();
    // 간판 판넬
    g.fillStyle = 'rgba(0,0,0,.35)'; roundRectPath(g, -w / 2 + 3, -h / 2 + 4, w, h, 13); g.fill();
    var bg = g.createLinearGradient(0, -h / 2, 0, h / 2);
    bg.addColorStop(0, '#1b1836'); bg.addColorStop(1, '#0d0c1e');
    g.fillStyle = bg; roundRectPath(g, -w / 2, -h / 2, w, h, 13); g.fill();
    g.strokeStyle = on ? 'rgba(120,90,190,.9)' : 'rgba(70,62,96,.9)'; g.lineWidth = 2;
    roundRectPath(g, -w / 2, -h / 2, w, h, 13); g.stroke();
    // 외곽 네온 테두리 (분홍)
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.shadowColor = col; g.shadowBlur = 12 * flick; g.strokeStyle = 'rgba(255,90,220,' + (0.25 + 0.75 * flick).toFixed(3) + ')';
    g.lineWidth = 2.4; roundRectPath(g, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 9); g.stroke();
    g.restore();
    // 작은 물고기 네온 (왼쪽)
    g.save();
    g.translate(-w / 2 + 25, 0); g.scale(0.26, 0.26);
    g.globalCompositeOperation = 'lighter';
    g.shadowColor = col2; g.shadowBlur = 42 * flick;
    g.strokeStyle = 'rgba(140,248,255,' + (0.35 + 0.65 * flick).toFixed(3) + ')'; g.lineWidth = 9;
    fishPath(g, 0, 0, 46, 26); g.stroke();
    g.fillStyle = 'rgba(190,252,255,' + (0.3 + 0.6 * flick).toFixed(3) + ')';
    g.beginPath(); g.arc(-30, -3, 5.5, 0, 6.3); g.fill();
    g.restore();
    // 글자 네온
    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 30px ' + FONT;
    var tx = 20;
    if (on && flick > 0.05) {
      g.globalCompositeOperation = 'lighter';
      g.shadowColor = col; g.shadowBlur = 22 * flick;
      g.strokeStyle = 'rgba(255,130,235,' + (0.55 * flick).toFixed(3) + ')'; g.lineWidth = 6;
      g.strokeText(text, tx, 1);
      g.shadowColor = '#fff3ff'; g.shadowBlur = 10 * flick;
      g.strokeStyle = 'rgba(255,225,255,' + (0.85 * flick).toFixed(3) + ')'; g.lineWidth = 2.6;
      g.strokeText(text, tx, 1);
    }
    g.globalCompositeOperation = 'source-over';
    g.shadowBlur = 0;
    g.fillStyle = on ? 'rgba(255,225,255,' + (0.35 + 0.55 * flick).toFixed(3) + ')' : 'rgba(90,80,110,.55)';
    g.fillText(text, tx, 1);
    g.restore();
    // 하단 시안 네온 언더라인
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = on ? 'rgba(110,240,255,' + (0.3 + 0.7 * flick).toFixed(3) + ')' : 'rgba(60,110,120,.4)';
    g.shadowColor = col2; g.shadowBlur = 10 * flick; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-w / 2 + 48, h / 2 - 7); g.lineTo(w / 2 - 14, h / 2 - 7); g.stroke();
    g.restore();
    g.restore();
  }

  // 토핑 통 4종 (팥·슈크림·피자치즈·고구마) — 게임 drawBins 그대로. (x, y)는 첫 통 좌상단.
  // o: { selected:'redbean'.., unlocked:{custard:true,...}, t, pulse, scale }
  function drawToppingBins(g, x, y, o) {
    o = o || {};
    var t = o.t || 0;
    var bw = 89, gap = 6, h = 70;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    for (var i = 0; i < 4; i++) {
      var id = TOP_ORDER[i], tp = TOPPINGS[id];
      var bx = i * (bw + gap);
      var unlocked = !tp.unlock || !o.unlocked || !!o.unlocked[id];
      var sel = unlocked && o.selected === id;
      var yo = sel ? -4 + Math.sin(t * 5) * 1.1 - (o.pulse ? o.pulse * 14 : 0) : 0;
      g.save();
      g.translate(0, yo);
      g.fillStyle = 'rgba(0,0,0,.4)'; roundRectPath(g, bx + 2, 5, bw, h, 14); g.fill();
      var cg = g.createLinearGradient(0, 0, 0, h);
      if (unlocked) { cg.addColorStop(0, '#4e2f1c'); cg.addColorStop(1, '#2a180e'); }
      else { cg.addColorStop(0, '#2a211d'); cg.addColorStop(1, '#191311'); }
      g.fillStyle = cg; roundRectPath(g, bx, 0, bw, h, 14); g.fill();
      g.lineWidth = sel ? 2.8 : 1;
      g.strokeStyle = sel ? '#ffd34a' : 'rgba(255,200,140,.22)';
      if (sel) { g.shadowColor = '#ffb340'; g.shadowBlur = 12; }
      roundRectPath(g, bx, 0, bw, h, 14); g.stroke();
      g.shadowBlur = 0;
      var ix = bx + 23, iy = 36;
      if (unlocked) {
        g.fillStyle = '#e8d9c0'; g.beginPath(); g.ellipse(ix, iy + 6, 16, 5.6, 0, 0, 6.3); g.fill();
        g.fillStyle = '#8f7a5f'; g.beginPath(); g.moveTo(ix - 15, iy + 6); g.quadraticCurveTo(ix, iy + 26, ix + 15, iy + 6); g.closePath(); g.fill();
        g.fillStyle = tp.color; g.beginPath(); g.ellipse(ix, iy + 2, 14, 11, 0, Math.PI, 0); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(40,20,8,.45)'; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = tp.light; g.beginPath(); g.ellipse(ix - 4, iy - 3, 5, 2.6, -0.4, 0, 6.3); g.fill();
      } else {
        g.strokeStyle = '#8a7a68'; g.lineWidth = 2.6; g.beginPath(); g.arc(ix, iy - 2, 6.5, Math.PI, 0); g.stroke();
        g.fillStyle = '#5d5044'; roundRectPath(g, ix - 9, iy - 2, 18, 13, 3.5); g.fill();
        g.fillStyle = '#2c241d'; g.beginPath(); g.arc(ix, iy + 4, 2.2, 0, 6.3); g.fill();
      }
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = unlocked ? '#ffe7c2' : '#867565';
      g.font = '800 ' + (tp.name.length >= 4 ? 10.5 : 12) + 'px ' + FONT;
      g.fillText(tp.name, bx + 42, 25);
      g.font = '700 9.5px ' + FONT;
      g.fillStyle = unlocked ? '#ffcf85' : '#6b5c4d';
      g.fillText(unlocked ? fmtKR(tp.price) + '원' : '상점 해금', bx + 42, 45);
      if (sel) {
        g.fillStyle = '#ffd34a'; roundRectPath(g, bx + bw - 33, -7, 28, 14, 7); g.fill();
        g.fillStyle = '#5a2c08'; g.font = '900 8.5px ' + FONT; g.textAlign = 'center';
        g.fillText('선택', bx + bw - 19, 0.5);
      }
      g.restore();
    }
    g.restore();
  }

  // 불꽃 (콤보/FEVER 배지) — 게임 drawFlame 그대로
  function drawFlame(g, x, y, s, fever) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = fever ? '#ffdf4a' : '#ff9a3c';
    g.beginPath();
    g.moveTo(0, -9);
    g.bezierCurveTo(5, -4, 7, 0, 5, 4);
    g.bezierCurveTo(3, 8, -3, 8, -5, 4);
    g.bezierCurveTo(-7, 0, -4, -3, -2.5, -4.5);
    g.bezierCurveTo(-2.5, -1.5, -1, -2, 0, -9);
    g.closePath(); g.fill();
    g.fillStyle = fever ? '#fff9d0' : '#ffd66b';
    g.beginPath(); g.ellipse(0, 2.5, 2.6, 4, 0, 0, 6.3); g.fill();
    g.restore();
  }

  global.BungeoppangSprites = {
    version: '1.0',
    FONT: FONT,
    // 메타
    TOP_ORDER: TOP_ORDER,
    TOPPINGS: TOPPINGS,
    CUSTOMERS: CUSTOMERS,
    MOODS: MOODS,
    STAGES: STAGES,
    PROPS: PROPS,
    // 붕어빵
    fishPath: fishPath,
    fishColor: fishColor,
    drawFishBody: drawFishBody,
    drawFish: drawFish,
    drawGauge: drawGauge,
    drawMoldCavity: drawMoldCavity,
    zones: zones,
    // 손님
    drawCustomer: drawCustomer,
    drawFace: drawFace,
    drawTorso: drawTorso,
    drawArm: drawArm,
    drawHead: drawHead,
    drawStudent: drawStudent,
    drawOffice: drawOffice,
    drawGrandma: drawGrandma,
    drawCouple: drawCouple,
    coupleA: coupleA,
    coupleB: coupleB,
    drawYoutuber: drawYoutuber,
    drawOrderBubble: drawOrderBubble,
    // 소품
    drawKettle: drawKettle,
    drawBag: drawBag,
    drawLantern: drawLantern,
    drawNeonSign: drawNeonSign,
    drawToppingBins: drawToppingBins,
    drawFlame: drawFlame,
    // 유틸
    shade: shade,
    mixHex: mixHex
  };
})(typeof window !== 'undefined' ? window : this);
