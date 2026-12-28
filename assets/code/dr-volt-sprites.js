/* ============================================================================
 *  DrVoltSprites — 닥터 볼트: 네온 바이러스 슬래시 ULTRA 코드 그림 에셋
 *  하이퍼 액션 스틱맨(샤오샤오) × X-레이 네온 만화 스케치체
 *  · 스틱맨 닥터 1종(대시/피격/잔상/환자) · 변종 바이러스 5종(+엘리트) · 변종 보스 4종
 *  · 혈관 배경 4종(기관지/심장 판막/뇌신경/골수 코어) · 아레나 막 프레임 · 조준 가이드
 *  · 집중선(CHAIN DETONATE) · 타이틀/스토리 씬 · 백신 주사기 · 나노나이트 · 도감 아이콘
 *  전부 Canvas 2D 벡터 드로잉(외부 이미지 0). 모든 선은 boil(선 떨림)으로 살아 움직인다.
 * ========================================================================== */
window.DrVoltSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#05090d';
  var BONE = '#ecfdff';

  var COLORS = [
    { id: 'R', key: 'R', name: '진홍', en: 'CRIMSON', hex: '#ff2f55', deep: '#6e0c20', glow: '#ff93a4', glyph: '◆' },
    { id: 'G', key: 'G', name: '라임', en: 'LIME', hex: '#a8ff2d', deep: '#2c5a0b', glow: '#deffa6', glyph: '●' },
    { id: 'B', key: 'B', name: '청록', en: 'CYAN', hex: '#22e0ff', deep: '#0a4a60', glow: '#a9f1ff', glyph: '▲' }
  ];

  // 도감/데모 표시용 메타데이터 (수치는 게임 본체에서 관리)
  var VIRUS = [
    { id: 'spike', name: '크림슨 스파이크', en: 'CRIMSON SPIKE', color: 0, blurb: '가시 돋친 추적형 변종. 닥터 뒤를 졸졸 따라온다.' },
    { id: 'brute', name: '크림슨 브루터', en: 'CRIMSON BRUTER', color: 0, blurb: '철갑을 두른 돌진형. 붉게 번쩍이면 옆으로 튕겨 피하자.' },
    { id: 'spore', name: '라임 스포어', en: 'LIME SPORE', color: 1, blurb: '포자를 흩뿌리는 원거리형. 라임 탄을 부채꼴로 쏜다.' },
    { id: 'zapper', name: '시안 재퍼', en: 'CYAN ZAPPER', color: 2, blurb: '전격 촉수를 달고 다니는 저격형. 청록 볼트를 날린다.' },
    { id: 'glitch', name: '시안 글리치', en: 'CYAN GLITCH', color: 2, blurb: '순간이동하는 오류 변종. 나타난 곳에 경고가 뜬다.' }
  ];
  var VIRUS_COLOR = { spike: 0, brute: 0, spore: 1, zapper: 2, glitch: 2 };

  var BOSSES = [
    { id: 'wheeze', name: '위스프링', sub: 'WHEEZE COIL', color: 1, title: '기관지 경련 변종' },
    { id: 'pump', name: '크림슨 펌프', sub: 'CRIMSON PUMP', color: 0, title: '심장 판막 포식 변종' },
    { id: 'synapse', name: '시냅스 크라켄', sub: 'SYNAPSE KRAKEN', color: 2, title: '뇌신경 절단 변종' },
    { id: 'abyss', name: '아비소스 제로', sub: 'ABYSS-0', color: -1, title: '골수 코어의 어머니' }
  ];

  // ---------------------------------------------------------------- helpers
  function hexA(hex, a) {
    if (!hex || hex.charAt(0) !== '#') return hex;
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function pseudo(x) { var v = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rnd(seed, i) { return pseudo(seed * 1.618 + i * 3.713 + 1.7); }

  function rrectPath(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function polyPath(ctx, pts) {
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); }
    ctx.closePath();
  }
  // 손으로 그린 듯 살짝 휜 원
  function wcircle(ctx, x, y, r, boil, wob) {
    wob = wob == null ? 0.035 : wob;
    var N = 26;
    for (var i = 0; i <= N; i++) {
      var a = i / N * TAU;
      var rr = r * (1 + wob * Math.sin(a * 3 + boil * 1.7) + wob * 0.6 * Math.sin(a * 5 - boil * 2.3 + 1));
      var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }
  // 먹선 한 획(중점을 살짝 휘게)
  function sline(ctx, x1, y1, x2, y2, w, color, boil, jit, alpha) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / L, ny = dx / L;
    var o = ((pseudo(boil * 1.37 + x1 * 0.071 + y1 * 0.113 + x2 * 0.029 + y2 * 0.053) - 0.5) * 2) * (jit == null ? 1.6 : jit);
    ctx.save();
    if (alpha != null) ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 + nx * o, (y1 + y2) / 2 + ny * o, x2, y2);
    ctx.stroke(); ctx.restore();
  }
  function strokePath(ctx, fn, color, w, glow, glowW) {
    if (glow) {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.globalAlpha *= 0.32; ctx.strokeStyle = glow; ctx.lineWidth = (glowW || w + 6);
      fn(); ctx.stroke(); ctx.restore();
    }
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = color; ctx.lineWidth = w; fn(); ctx.stroke(); ctx.restore();
  }
  // 원 안쪽 사선 해칭
  function hatchCircle(ctx, x, y, r, color, boil, alpha, step, ang) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    ctx.strokeStyle = color; if (alpha != null) ctx.globalAlpha *= alpha; ctx.lineWidth = 1.1;
    var s = step || 4.5, a = ang == null ? -0.7 : ang;
    ctx.translate(x, y); ctx.rotate(a);
    for (var i = -r * 1.6; i <= r * 1.6; i += s) {
      var j = ((pseudo(boil + i * 0.37) - 0.5) * 2) * 1.1;
      ctx.beginPath(); ctx.moveTo(i + j, -r - 2); ctx.lineTo(i - j, r + 2); ctx.stroke();
    }
    ctx.restore();
  }

  // ==========================================================================
  //  닥터 볼트 — 하이퍼 액션 스틱맨 외과의
  // ==========================================================================
  function drawDoctor(ctx, x, y, o) {
    o = o || {};
    var t = o.t || 0, ci = (o.colorIdx == null ? 0 : o.colorIdx), C = COLORS[ci];
    var heading = (o.heading == null ? 0 : o.heading);
    var sc = (o.scale == null ? 1 : o.scale);
    var dashing = !!o.dashing;
    var boil = Math.floor(t * 9);
    var dir = (Math.cos(heading) >= 0) ? 1 : -1;
    if (o.dir) dir = o.dir;

    ctx.save();
    ctx.translate(x, y);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;

    // 잔상(대시 트레일)
    if (o.ghost) {
      ctx.save(); ctx.rotate(heading); ctx.scale(sc, sc);
      ctx.strokeStyle = C.hex; ctx.lineCap = 'round';
      ctx.globalAlpha *= 0.75;
      ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(10, 0); ctx.stroke();
      ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(34, 0); ctx.stroke();
      ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(12, -1, 5.5, 0, TAU); ctx.fill();
      ctx.restore(); ctx.restore(); return;
    }

    ctx.scale(sc, sc);

    if (!dashing) {
      // ---------- 스탠딩/조준 자세 (거꾸로 서 있는 하이퍼 스틱맨) ----------
      var bob = Math.sin(t * 5.2) * 1.6;
      var lean = Math.sin(t * 2.3) * 0.05;
      ctx.rotate(lean);
      // 오라
      var gr = ctx.createRadialGradient(0, -2, 2, 0, -2, 34);
      gr.addColorStop(0, hexA(C.hex, 0.22)); gr.addColorStop(1, hexA(C.hex, 0));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, -2, 34, 0, TAU); ctx.fill();
      // 그림자
      ctx.fillStyle = 'rgba(0,0,0,.42)'; ctx.beginPath(); ctx.ellipse(0, 25, 11, 3.4, 0, 0, TAU); ctx.fill();

      // 다리 (무릎 굽힘)
      var kick = Math.sin(t * 5.2) * 1.2;
      strokePath(ctx, function () {
        ctx.beginPath(); ctx.moveTo(-1.5, 7); ctx.lineTo(-7 * dir, 15 + kick); ctx.lineTo(-9 * dir, 24);
      }, INK, 3.4, C.hex, 8);
      strokePath(ctx, function () {
        ctx.beginPath(); ctx.moveTo(1.5, 7); ctx.lineTo(6 * dir, 15 - kick); ctx.lineTo(8 * dir, 24);
      }, INK, 3.4, C.hex, 8);
      // 신발(부츠)
      ctx.fillStyle = C.hex;
      ctx.beginPath(); ctx.ellipse(-10 * dir, 24.5, 4.6, 2.3, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(9 * dir, 24.5, 4.6, 2.3, 0, 0, TAU); ctx.fill();

      // 흰 가운(몸통) — 먹선 + 해칭
      ctx.save();
      polyPath(ctx, [[-7, -7], [7, -7], [9.5, 12 + bob * 0.2], [4, 10], [0, 13], [-4, 10], [-9.5, 12 + bob * 0.2]]);
      ctx.fillStyle = '#d9f6fa'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = 'rgba(5,9,13,.28)'; ctx.lineWidth = 1;
      for (var h = -14; h < 18; h += 3.2) { ctx.beginPath(); ctx.moveTo(h, -9); ctx.lineTo(h + 9, 15); ctx.stroke(); }
      ctx.restore(); ctx.restore();
      // 가운 깃(청록 형광 라인)
      sline(ctx, -3, -7, 0, 2, 1.4, C.hex, boil, 0.5);
      sline(ctx, 3, -7, 0, 2, 1.4, C.hex, boil, 0.5);
      // 청진기 목걸이
      ctx.strokeStyle = '#63f0ff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(1, -3, 5.6, 0.2, Math.PI * 0.86); ctx.stroke();
      ctx.fillStyle = '#a9f1ff'; ctx.beginPath(); ctx.arc(5.4, 2.2, 1.9, 0, TAU); ctx.fill();

      // 뒤쪽 팔 (허리)
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-4, -5 + bob); ctx.lineTo(-10 * dir, 3); ctx.lineTo(-5 * dir, 7); }, INK, 3, null, 0);

      // 목 + 머리
      sline(ctx, 0, -6, 0, -10 + bob * 0.4, 3, INK, boil, 0.3);
      ctx.save(); ctx.translate(0, -17 + bob);
      // 머리카락(삐죽)
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(-7.5, -10); ctx.moveTo(-1, -6.4); ctx.lineTo(-0.5, -12); ctx.moveTo(3.5, -5.8); ctx.lineTo(6.5, -10.2); }, INK, 2.2, null, 0);
      wcircle(ctx, 0, 0, 7, boil, 0.03); ctx.fillStyle = BONE; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      // 머리 거울(이마 반사경) + 청록 글로우
      ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(-1 * dir, -6.6, 2.5, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
      // 왕둥근 안경(두 렌즈)
      ctx.fillStyle = '#0b2733';
      ctx.beginPath(); ctx.arc(-3.2 * dir, -0.4, 2.9, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(3.0 * dir, -0.4, 2.9, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.hex; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(-3.2 * dir, -0.4, 2.9, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(3.0 * dir, -0.4, 2.9, 0, TAU); ctx.stroke();
      // 렌즈 반짝임
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-3.2 * dir - 1 * dir, -1.2, 0.9, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(3.0 * dir - 1 * dir, -1.2, 0.9, 0, TAU); ctx.fill();
      sline(ctx, -0.4 * dir, -0.4, 0.4 * dir, -0.4, 1.3, C.hex, boil, 0.1);
      // 입(자신만만한 미소)
      ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(0.4 * dir, 3.2, 2.2, 0.15, Math.PI - 0.35); ctx.stroke();
      ctx.restore();

      // 앞팔 + 거대 백신 주사기 검
      var armS = Math.sin(t * 4.1) * 1.2;
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(4, -5 + bob); ctx.lineTo(10 * dir, 0 + armS); ctx.lineTo(14 * dir, -4 + armS); }, INK, 3.2, C.hex, 7);
      drawSyringeBlade(ctx, 14 * dir, -4 + armS, dir, 22, ci, t, 1);

      // 목 뒤로 펄럭이는 스카프(색)
      ctx.save(); ctx.strokeStyle = C.hex; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-3 * dir, -8); ctx.quadraticCurveTo(-12 * dir, -12 + Math.sin(t * 6) * 2.5, -19 * dir, -7 + Math.sin(t * 6 + 1) * 3); ctx.stroke();
      ctx.strokeStyle = hexA(C.glow, 0.85); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-3 * dir, -8); ctx.quadraticCurveTo(-12 * dir, -12 + Math.sin(t * 6) * 2.5, -19 * dir, -7 + Math.sin(t * 6 + 1) * 3); ctx.stroke();
      ctx.restore();
    } else {
      // ---------- DASH KICK 비행 자세 (진행 방향으로 누운 하이퍼 스틱맨) ----------
      ctx.rotate(heading);
      var streak = 0;
      // 속도선(먹선)
      ctx.save(); ctx.lineCap = 'round';
      for (var i = 0; i < 5; i++) {
        var yy = -14 + i * 6.5 + Math.sin(t * 30 + i) * 1.5;
        var len = 22 + pseudo(boil + i) * 18;
        ctx.strokeStyle = i % 2 ? hexA(C.hex, 0.55) : 'rgba(236,253,255,.45)';
        ctx.lineWidth = i % 2 ? 2 : 1.3;
        ctx.beginPath(); ctx.moveTo(-10 - len, yy); ctx.lineTo(-8, yy); ctx.stroke();
      }
      ctx.restore();
      // 오라
      ctx.fillStyle = hexA(C.hex, 0.16); ctx.beginPath(); ctx.ellipse(2, 0, 32, 16, 0, 0, TAU); ctx.fill();
      // 가운 자락(뒤로 날림)
      ctx.save();
      polyPath(ctx, [[0, 7], [-18, 12 + Math.sin(t * 18) * 3], [-12, 3], [-20, -3 + Math.sin(t * 15) * 2.4], [-2, -7]]);
      ctx.fillStyle = '#d9f6fa'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.restore();
      // 뒤로 접힌 다리
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-4, 1); ctx.lineTo(-11, 7); ctx.lineTo(-5, 12); }, INK, 3.2, null, 0);
      ctx.fillStyle = C.hex; ctx.beginPath(); ctx.ellipse(-4.4, 12.4, 4.4, 2.2, 0.2, 0, TAU); ctx.fill();
      // 몸통(가운)
      ctx.save();
      polyPath(ctx, [[-7, -4.5], [8, -5.5], [9, 5], [-7, 5.5]]);
      ctx.fillStyle = '#d9f6fa'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(5,9,13,.26)'; ctx.lineWidth = 1;
      for (var h2 = -12; h2 < 14; h2 += 3.2) { ctx.beginPath(); ctx.moveTo(h2, -7); ctx.lineTo(h2 + 9, 7); ctx.stroke(); }
      ctx.restore(); ctx.restore();
      sline(ctx, 2, -5, 4, 3, 1.4, C.hex, boil, 0.4);
      // 앞으로 뻗은 킥 다리(부츠 발끝에 백신 광)
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(4, 3); ctx.lineTo(14, 6.5); ctx.lineTo(25, 4.5); }, INK, 3.8, C.hex, 10);
      ctx.save(); ctx.fillStyle = C.hex; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(22, 1.2); ctx.lineTo(32, 3.4); ctx.lineTo(32, 7.2); ctx.lineTo(22, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      // 머리(앞으로)
      ctx.save(); ctx.translate(13, -2.5);
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-4, -4.5); ctx.lineTo(-7, -9); ctx.moveTo(0, -6); ctx.lineTo(1, -11); ctx.moveTo(4, -4); ctx.lineTo(7, -7.5); }, INK, 2, null, 0);
      wcircle(ctx, 0, 0, 6.4, boil, 0.03); ctx.fillStyle = BONE; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.1; ctx.stroke();
      ctx.fillStyle = '#0b2733';
      ctx.beginPath(); ctx.arc(2, -0.6, 2.7, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(6, -0.2, 2.4, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.hex; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(2, -0.6, 2.7, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(6, -0.2, 2.4, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(1.2, -1.4, 0.8, 0, TAU); ctx.fill();
      ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(-1, -6.2, 2.2, 0, TAU); ctx.fill();
      ctx.restore();
      // 앞팔 + 주사기 검(앞으로 겨눔)
      strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(5, -4); ctx.lineTo(15, -7); ctx.lineTo(20, -4); }, INK, 3.2, C.hex, 8);
      drawSyringeBlade(ctx, 20, -4, 1, 26, ci, t, 1.25);
    }
    if (o.hurt) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,40,60,.42)';
      ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
  }

  // 주사기 검: 손 위치(x,y)에서 dir(+1/-1) 방향으로 뻗는 바늘. 글로우 = 백신 색
  function drawSyringeBlade(ctx, x, y, dir, len, ci, t, scale) {
    var C = COLORS[ci]; var s = scale || 1;
    var boil = Math.floor((t || 0) * 9);
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
    // 손잡이(피스톤)
    ctx.fillStyle = C.deep; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.rect(-5, -3.2, 6, 6.4); ctx.fill(); ctx.stroke();
    // 약통(백신 액체)
    ctx.fillStyle = hexA(C.hex, 0.9); ctx.beginPath(); ctx.rect(1, -2.8, len * 0.5, 5.6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hexA(C.glow, 0.9); ctx.fillRect(2.4, -2, len * 0.5 - 3, 1.4);
    // 바늘(네온 광)
    var nl = len * 0.62;
    strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(1 + len * 0.5, 0); ctx.lineTo(1 + len * 0.5 + nl, 0); }, '#f4feff', 2.2, C.hex, 9);
    ctx.strokeStyle = C.glow; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(1 + len * 0.5, 0); ctx.lineTo(1 + len * 0.5 + nl, 0); ctx.stroke();
    // 바늘 끝 번쩍임(4갈래 별)
    var tipx = 1 + len * 0.5 + nl;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.3;
    var tw = 3.6 + Math.sin((t || 0) * 14 + boil) * 1.2;
    ctx.beginPath(); ctx.moveTo(tipx - tw, 0); ctx.lineTo(tipx + tw, 0); ctx.moveTo(tipx, -tw); ctx.lineTo(tipx, tw); ctx.stroke();
    ctx.restore();
  }

  // ==========================================================================
  //  변종 바이러스 5종 (+ 엘리트)
  // ==========================================================================
  var VIRUS_DRAW = {
    spike: function (ctx, t, C, boil, elite) {
      var spin = Math.sin(t * 2.6) * 0.18;
      ctx.save(); ctx.rotate(spin);
      // 가시 8개
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * TAU;
        var tip = 16.5 + Math.sin(t * 7 + i * 1.3) * 1.3;
        ctx.save(); ctx.rotate(a);
        polyPath(ctx, [[9, -3.8], [tip, 0], [9, 3.8]]);
        ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore();
      }
      // 몸체
      wcircle(ctx, 0, 0, 10.2, boil, 0.05); ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
      wcircle(ctx, 0, 0, 8.4, boil, 0.06); ctx.strokeStyle = hexA(C.hex, 0.8); ctx.lineWidth = 1.4; ctx.stroke();
      hatchCircle(ctx, 0, 0, 8.2, hexA(C.hex, 0.5), boil, 0.7, 3.6);
      // 화난 눈
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-3.5, -2.2, 2.6, 2.1, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(3.5, -2.2, 2.6, 2.1, 0.2, 0, TAU); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-3.1, -1.9, 1.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(3.1, -1.9, 1.2, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-6.4, -5.2); ctx.lineTo(-1.4, -3.4); ctx.moveTo(6.4, -5.2); ctx.lineTo(1.4, -3.4); ctx.stroke();
      // 이빨 지그재그 입
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-3.4, 4.4); ctx.lineTo(-1.7, 6); ctx.lineTo(0, 4.4); ctx.lineTo(1.7, 6); ctx.lineTo(3.4, 4.4); ctx.stroke();
      ctx.restore();
    },
    brute: function (ctx, t, C, boil, elite) {
      var s = 1 + Math.sin(t * 3.4) * 0.03;
      ctx.scale(s, s);
      // 어깨 갑옷
      ctx.save();
      ctx.fillStyle = C.deep; ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
      polyPath(ctx, [[-21, -4], [-15, -13], [-7, -8], [-10, 3]]); ctx.fill(); ctx.stroke();
      polyPath(ctx, [[21, -4], [15, -13], [7, -8], [10, 3]]); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hexA(C.hex, 0.85);
      polyPath(ctx, [[-19, -5], [-15, -11], [-10, -7.5], [-12, -1]]); ctx.fill();
      polyPath(ctx, [[19, -5], [15, -11], [10, -7.5], [12, -1]]); ctx.fill();
      ctx.restore();
      // 몸통(육각 철갑)
      ctx.beginPath();
      var pts = [[-13, -10], [13, -10], [18, 0], [13, 12], [-13, 12], [-18, 0]];
      polyPath(ctx, pts); ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = hexA(C.hex, 0.55); ctx.lineWidth = 1.2;
      for (var i = -24; i < 24; i += 4.2) { ctx.beginPath(); ctx.moveTo(i, -14); ctx.lineTo(i + 12, 16); ctx.stroke(); }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(-4, -2); ctx.lineTo(-9, 4); ctx.moveTo(9, 8); ctx.lineTo(4, 2); ctx.stroke();
      ctx.restore();
      // 투구 + 바이저
      ctx.beginPath(); ctx.arc(0, -3, 8.4, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = INK; ctx.fillRect(-6, -5, 12, 3.2);
      ctx.fillStyle = '#ffe066'; ctx.fillRect(-5, -4.2, 3.4, 1.5); ctx.fillRect(1.2, -4.2, 3.4, 1.5);
      // 주먹 가시
      ctx.fillStyle = C.hex; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      [[-18, 8], [18, 8]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 4.6, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p[0], p[1] - 4); ctx.lineTo(p[0] + (p[0] < 0 ? -2 : 2), p[1] - 9); ctx.lineTo(p[0] + (p[0] < 0 ? 2 : -2), p[1] - 4); ctx.fill();
      });
    },
    spore: function (ctx, t, C, boil, elite) {
      // 편모 6개
      ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (var i = 0; i < 6; i++) {
        var a = i / 6 * TAU + Math.sin(t * 1.8) * 0.2;
        var bx = Math.cos(a) * 11, by = Math.sin(a) * 11;
        var mx = Math.cos(a + Math.sin(t * 5 + i) * 0.5) * 18, my = Math.sin(a + Math.sin(t * 5 + i) * 0.5) * 18;
        var ex = Math.cos(a - Math.sin(t * 4 + i * 2) * 0.4) * 25, ey = Math.sin(a - Math.sin(t * 4 + i * 2) * 0.4) * 25;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
        ctx.strokeStyle = hexA(C.hex, 0.7); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      }
      ctx.restore();
      // 포자 구체
      wcircle(ctx, 0, 0, 12.5, boil, 0.06); ctx.fillStyle = hexA(C.hex, 0.32); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
      wcircle(ctx, 0, 0, 10.4, boil, 0.07); ctx.strokeStyle = hexA(C.hex, 0.9); ctx.lineWidth = 1.4; ctx.stroke();
      // 핵 3개
      ctx.fillStyle = C.hex;
      ctx.beginPath(); ctx.arc(-4 + Math.sin(t * 3) * 1.2, -2, 2.6, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(4.2, 1.5 + Math.cos(t * 3.4) * 1.2, 2.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-1, 5, 1.7, 0, TAU); ctx.fill();
      // 동글 눈 (화남)
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-3.4, -4.6, 2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(3.4, -4.6, 2, 0, TAU); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-3.2, -4.4, 1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(3.2, -4.4, 1, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-5.6, -7.2); ctx.lineTo(-1.6, -6); ctx.moveTo(5.6, -7.2); ctx.lineTo(1.6, -6); ctx.stroke();
      // 떠도는 포자 알갱이
      for (var k = 0; k < 3; k++) {
        var pa = t * 1.6 + k * TAU / 3;
        ctx.fillStyle = hexA(C.hex, 0.9);
        ctx.beginPath(); ctx.arc(Math.cos(pa) * 18, Math.sin(pa) * 18, 2, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
      }
    },
    zapper: function (ctx, t, C, boil, elite) {
      // 촉수 3개(번개 지그재그)
      ctx.save();
      for (var i = 0; i < 3; i++) {
        var bx = -7 + i * 7, by = 6;
        var fl = (Math.floor(t * 14 + i * 3) % 3);
        ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(bx, by);
        var L = 14 + fl * 2.5;
        var jx = (pseudo(boil * 3.1 + i * 7.7) - 0.5) * 9;
        ctx.lineTo(bx + jx * 0.4, by + L * 0.4);
        ctx.lineTo(bx - jx * 0.8, by + L * 0.72);
        ctx.lineTo(bx + jx * 0.5, by + L);
        ctx.stroke();
        ctx.strokeStyle = hexA(C.hex, 0.95); ctx.lineWidth = 1.1; ctx.stroke();
      }
      ctx.restore();
      // 삼각 돔(해파리)
      ctx.beginPath();
      ctx.moveTo(-13.5, 3); ctx.quadraticCurveTo(-13.5, -14, 0, -15); ctx.quadraticCurveTo(13.5, -14, 13.5, 3);
      ctx.quadraticCurveTo(8, 8, 4, 3.5); ctx.quadraticCurveTo(0, 9, -4, 3.5); ctx.quadraticCurveTo(-8, 8, -13.5, 3); ctx.closePath();
      ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.strokeStyle = hexA(C.hex, 0.5); ctx.lineWidth = 1.2;
      for (var h = -16; h < 14; h += 3.6) { ctx.beginPath(); ctx.moveTo(h, -17); ctx.lineTo(h + 10, 11); ctx.stroke(); }
      ctx.restore();
      // 하나 눈(외눈)
      ctx.beginPath(); ctx.ellipse(0, -4, 6, 5, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(Math.sin(t * 2.2) * 1.2, -4, 2.6, 0, TAU); ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(Math.sin(t * 2.2) * 1.2, -4, 1.1, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-7.5, -10); ctx.lineTo(-1.5, -7.5); ctx.moveTo(7.5, -10); ctx.lineTo(1.5, -7.5); ctx.stroke();
      // 이마 스파크
      ctx.strokeStyle = C.glow; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-4, -16); ctx.lineTo(-1, -20); ctx.lineTo(1.5, -17); ctx.lineTo(4.5, -21); ctx.stroke();
    },
    glitch: function (ctx, t, C, boil, elite) {
      var ph = Math.floor(t * 10) % 4;
      var ox = [0, 2.2, -2.2, 0][ph], oy = [0, -1.4, 1.4, 0][ph];
      // RGB 분리 잔상 사각형
      ctx.save(); ctx.globalAlpha *= 0.55;
      rrectPath(ctx, -11 + ox, -11 + oy, 22, 22, 3); ctx.strokeStyle = '#ff2f55'; ctx.lineWidth = 2; ctx.stroke();
      rrectPath(ctx, -11 - ox, -11 - oy, 22, 22, 3); ctx.strokeStyle = '#22e0ff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      // 본체 픽셀 큐브
      rrectPath(ctx, -11, -11, 22, 22, 3); ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
      // 글리치 바
      ctx.fillStyle = hexA(C.hex, 0.85);
      var by = -8 + ((Math.floor(t * 9) * 7) % 16);
      ctx.fillRect(-11, by, 22, 2.4);
      ctx.fillRect(-11, 6 - ((Math.floor(t * 7) * 5) % 14), 9, 1.6);
      ctx.fillStyle = 'rgba(236,253,255,.65)'; ctx.fillRect(2, -9, 5, 1.4);
      // 빠진 픽셀(오류)
      ctx.fillStyle = '#04121a';
      ctx.fillRect(5 + (ph % 2) * 2, -11, 5, 5); ctx.fillRect(-11, 3 + (ph % 2) * 3, 4, 4);
      ctx.strokeStyle = hexA(C.hex, 0.9); ctx.lineWidth = 1.2; ctx.strokeRect(5 + (ph % 2) * 2, -11, 5, 5);
      // 외눈 렌즈
      ctx.fillStyle = '#fff'; ctx.fillRect(-6, -5, 12, 6);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(-6, -5, 12, 6);
      ctx.fillStyle = C.hex; ctx.fillRect(-2 + (ph === 1 ? 2 : ph === 2 ? -2 : 0), -4.2, 4, 4.4);
      ctx.fillStyle = INK; ctx.fillRect(-1 + (ph === 1 ? 2 : ph === 2 ? -2 : 0), -3.4, 2, 2.6);
      // 픽셀 파편
      ctx.fillStyle = hexA(C.hex, 0.75);
      ctx.fillRect(13 + Math.sin(t * 6) * 2, -9, 2.6, 2.6); ctx.fillRect(-16, 7 + Math.cos(t * 5) * 2, 2, 2);
      ctx.fillRect(11, 12, 1.8, 1.8);
    }
  };

  function drawVirus(ctx, x, y, kind, o) {
    o = o || {};
    var t = o.t || 0;
    var V = null; for (var i = 0; i < VIRUS.length; i++) if (VIRUS[i].id === kind) V = VIRUS[i];
    var ci = (o.colorIdx != null) ? o.colorIdx : (V ? V.color : 0);
    var C = COLORS[ci];
    var r = (o.r == null ? 15 : o.r);
    var sc = r / 15;
    var boil = Math.floor(t * 9);
    ctx.save(); ctx.translate(x, y);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    // 바닥 네온 글로우
    var gr = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.9);
    gr.addColorStop(0, hexA(C.hex, 0.26)); gr.addColorStop(1, hexA(C.hex, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * 1.9, 0, TAU); ctx.fill();
    ctx.scale(sc, sc);
    if (o.elite) {
      ctx.save(); ctx.rotate(t * 1.2);
      ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(0, 0, 23, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      // 엘리트 왕관
      ctx.save(); ctx.translate(0, -24);
      polyPath(ctx, [[-6, 0], [-6, -5], [-3, -2], [0, -6.5], [3, -2], [6, -5], [6, 0]]);
      ctx.fillStyle = '#ffe066'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.restore();
    }
    (VIRUS_DRAW[kind] || VIRUS_DRAW.spike)(ctx, t + (o.seed || 0), C, boil, !!o.elite);
    if (o.hitFlash) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,255,255,.78)';
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    if (o.spawnT != null && o.spawnT < 0.55) {
      // 주입 경고 링
      var k = o.spawnT / 0.55;
      ctx.strokeStyle = hexA(C.hex, 0.9 - k * 0.5); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 26 - k * 18, 0, TAU); ctx.stroke();
      ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(0, 0, 20 + k * 8, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    }
    if (o.slowMark) { // 슬로모 표식
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  // ==========================================================================
  //  변종 보스 4종
  // ==========================================================================
  var BOSS_DRAW = {
    wheeze: function (ctx, t, C, boil, o) {
      var ph = o.phase || 1;
      var spin = t * (0.9 + ph * 0.35);
      // 뒤틀린 기관지 나선 몸통
      ctx.save(); ctx.rotate(spin);
      var N = 64;
      var pathFn = function () {
        ctx.beginPath();
        for (var i = 0; i <= N; i++) {
          var a = i * 0.3;
          var rad = 5 + i * 0.52;
          var px = Math.cos(a) * rad, py = Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
      };
      strokePath(ctx, pathFn, INK, 13, hexA(C.hex, 0.5), 24);
      strokePath(ctx, pathFn, C.deep, 9, C.hex, 18);
      // 기관지 연골 고리
      ctx.strokeStyle = hexA(C.hex, 0.9); ctx.lineWidth = 1.6;
      for (var i = 3; i < N; i += 4) {
        var a = i * 0.3, rad = 5 + i * 0.52;
        var a2 = (i + 0.5) * 0.3, rad2 = 5 + (i + 0.5) * 0.52;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * (rad - 4), Math.sin(a) * (rad - 4)); ctx.lineTo(Math.cos(a2) * (rad2 + 4), Math.sin(a2) * (rad2 + 4)); ctx.stroke();
      }
      ctx.restore();
      // 휘저은 섬모 촉수 2개
      ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (var k = 0; k < 2; k++) {
        var base = k * Math.PI + Math.sin(t * 1.4) * 0.5;
        ctx.beginPath(); ctx.moveTo(Math.cos(base) * 14, Math.sin(base) * 14);
        var ex = Math.cos(base + 0.9) * 46, ey = Math.sin(base + 0.9) * 46 + Math.sin(t * 6 + k) * 8;
        ctx.quadraticCurveTo(Math.cos(base + 0.2) * 40 + Math.sin(t * 5 + k) * 10, Math.sin(base + 0.2) * 40, ex, ey);
        ctx.stroke();
        ctx.strokeStyle = hexA(C.hex, 0.9); ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 5;
      }
      ctx.restore();
      // 머리(외곽 끝)
      ctx.save(); ctx.translate(0, 0);
      wcircle(ctx, 0, 0, 17, boil, 0.05); ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      wcircle(ctx, 0, 0, 13, boil, 0.06); ctx.strokeStyle = C.hex; ctx.lineWidth = 1.8; ctx.stroke();
      // 둥근 입 + 이빨
      ctx.beginPath(); ctx.arc(0, 5, 6.4, 0, TAU); ctx.fillStyle = '#1a0508'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#f4feff'; ctx.lineWidth = 1.6;
      for (var d = 0; d < 5; d++) { var da = Math.PI + d * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(da) * 6.4, 5 + Math.sin(da) * 6.4); ctx.lineTo(Math.cos(da) * 3.4, 5 + Math.sin(da) * 3.4); ctx.stroke(); }
      // 사나운 눈 2개
      ctx.fillStyle = ph >= 2 ? '#ff5d73' : '#fff';
      ctx.beginPath(); ctx.ellipse(-6.4, -4, 3.4, 2.4, -0.35, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(6.4, -4, 3.4, 2.4, 0.35, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-11, -8.4); ctx.lineTo(-3, -5.8); ctx.moveTo(11, -8.4); ctx.lineTo(3, -5.8); ctx.stroke();
      ctx.restore();
    },
    pump: function (ctx, t, C, boil, o) {
      var beat = o.beat || 0; // 0..1 하트박동 펄스
      var open = (o.valveOpen == null ? 0.5 : o.valveOpen);
      var s = 1 + beat * 0.09;
      ctx.save(); ctx.scale(s, s);
      // 대동맥 관 2개
      ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.quadraticCurveTo(-26, -30, -34 + Math.sin(t * 3) * 2, -24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -14); ctx.quadraticCurveTo(26, -32, 36, -22 + Math.cos(t * 3) * 2); ctx.stroke();
      ctx.strokeStyle = C.hex; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, -14); ctx.quadraticCurveTo(-26, -30, -34 + Math.sin(t * 3) * 2, -24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -14); ctx.quadraticCurveTo(26, -32, 36, -22 + Math.cos(t * 3) * 2); ctx.stroke();
      ctx.restore();
      // 심장 로브(좌우 원 + 아래 뾰족)
      ctx.beginPath();
      ctx.moveTo(0, 30);
      ctx.bezierCurveTo(-34, 10, -34, -22, -14, -18);
      ctx.quadraticCurveTo(-3, -17, 0, -4);
      ctx.quadraticCurveTo(3, -17, 14, -18);
      ctx.bezierCurveTo(34, -22, 34, 10, 0, 30);
      ctx.closePath();
      ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = hexA(C.hex, 0.5); ctx.lineWidth = 1.4;
      for (var i = -40; i < 40; i += 4.4) { ctx.beginPath(); ctx.moveTo(i, -34); ctx.lineTo(i + 24, 34); ctx.stroke(); }
      ctx.restore();
      // 굵은 혈관(심근 섬유)
      ctx.strokeStyle = hexA(C.hex, 0.85); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, 4); ctx.quadraticCurveTo(-8, 12, -4, 22); ctx.moveTo(20, 4); ctx.quadraticCurveTo(8, 12, 4, 22); ctx.stroke();
      // 판막 입(중앙) — 여닫는 두 쪽
      var g = 3 + open * 7;
      ctx.save();
      ctx.fillStyle = '#1a0308'; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-g, -2); ctx.quadraticCurveTo(0, 4 + open * 4, g, -2); ctx.quadraticCurveTo(0, -16, -g, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.hex;
      ctx.beginPath(); ctx.moveTo(-g, -2); ctx.quadraticCurveTo(-g - 3, -12, 0, -17); ctx.quadraticCurveTo(-2, -8, -g, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(g, -2); ctx.quadraticCurveTo(g + 3, -12, 0, -17); ctx.quadraticCurveTo(2, -8, g, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      // 판막 이빨
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-g + 1, 0); ctx.lineTo(-g + 2.6, 2.6); ctx.lineTo(-g + 4.2, 0); ctx.lineTo(g - 4.2, 0); ctx.lineTo(g - 2.6, 2.6); ctx.lineTo(g - 1, 0); ctx.stroke();
      // 눈 2개
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-14, -4, 4.2, 3, -0.25, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(14, -4, 4.2, 3, 0.25, 0, TAU); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-13, -3.4, 1.9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(13, -3.4, 1.9, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, -9); ctx.lineTo(-9, -6.4); ctx.moveTo(20, -9); ctx.lineTo(9, -6.4); ctx.stroke();
      // 박동 링
      if (beat > 0.05) {
        ctx.strokeStyle = hexA(C.hex, beat * 0.8); ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(0, -2, 34 + (1 - beat) * 18, 0, TAU); ctx.stroke();
      }
      ctx.restore();
    },
    synapse: function (ctx, t, C, boil, o) {
      var ph = o.phase || 1;
      var n = 6;
      // 촉수 신경 다발
      for (var i = 0; i < n; i++) {
        var a = i / n * TAU + Math.sin(t * 0.8 + i) * 0.35;
        var len = 34 + Math.sin(t * 2.4 + i * 1.7) * 8;
        var bx = Math.cos(a) * 20, by = Math.sin(a) * 16;
        var mx = Math.cos(a + 0.5) * (len * 0.7), my = Math.sin(a + 0.5) * (len * 0.7);
        var ex = Math.cos(a - 0.2) * len, ey = Math.sin(a - 0.2) * len;
        ctx.save(); ctx.lineCap = 'round';
        ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
        ctx.strokeStyle = C.hex; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
        // 마디(시냅스 소체)
        var pulse = 0.5 + 0.5 * Math.sin(t * 6 - i * 1.3);
        ctx.fillStyle = pulse > 0.5 ? '#ffffff' : C.glow; ctx.beginPath(); ctx.arc(ex, ey, 3.2 + pulse * 1.6, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc((bx + mx) / 2, (by + my) / 2, 2.2, 0, TAU); ctx.fill();
        ctx.restore();
      }
      // 뇌 돔
      ctx.beginPath();
      ctx.moveTo(-24, 8); ctx.bezierCurveTo(-30, -22, -10, -30, 0, -28); ctx.bezierCurveTo(10, -30, 30, -22, 24, 8);
      ctx.quadraticCurveTo(10, 16, 0, 8); ctx.quadraticCurveTo(-10, 16, -24, 8); ctx.closePath();
      ctx.fillStyle = C.deep; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
      // 뇌 주름(굽이)
      ctx.save(); ctx.clip(); ctx.strokeStyle = hexA(C.hex, 0.75); ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.bezierCurveTo(-12, -10, -6, 4, 0, -6); ctx.bezierCurveTo(6, 4, 12, -10, 18, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.bezierCurveTo(-8, -20, -2, -12, 4, -18); ctx.bezierCurveTo(10, -22, 14, -14, 18, -16); ctx.stroke();
      ctx.strokeStyle = 'rgba(5,9,13,.35)'; ctx.lineWidth = 1;
      for (var h = -28; h < 22; h += 4) { ctx.beginPath(); ctx.moveTo(h, -30); ctx.lineTo(h + 14, 18); ctx.stroke(); }
      ctx.restore();
      // 중앙 핵(외눈)
      var pr = 1 + Math.sin(t * 5) * 0.1;
      ctx.fillStyle = '#04121a'; ctx.beginPath(); ctx.arc(0, -6, 9.5 * pr, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.hex; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = C.glow; ctx.beginPath(); ctx.arc(0, -6, 4.2 * pr, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(Math.sin(t * 2) * 1.5, -6, 1.8, 0, TAU); ctx.fill();
      // 이마 노드 3개
      ctx.fillStyle = ph >= 2 ? '#ff5d73' : C.glow;
      ctx.beginPath(); ctx.arc(-13, -20, 2.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(0, -24, 2.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(13, -20, 2.2, 0, TAU); ctx.fill();
    },
    abyss: function (ctx, t, C, boil, o) {
      var ph = o.phase || 1;
      // 궤도 고리 2겹
      ctx.save(); ctx.rotate(t * 0.7); ctx.strokeStyle = hexA(C.hex, 0.9); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 0, 46, 16, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, 46, 16, 0, 0, TAU); ctx.stroke();
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * TAU; var px = Math.cos(a) * 46, py = Math.sin(a) * 16;
        ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(px, py, 3.2, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.restore();
      ctx.save(); ctx.rotate(-t * 0.55); ctx.strokeStyle = hexA(C.glow, 0.75); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 44, 0, 0, TAU); ctx.stroke();
      for (var j = 0; j < 6; j++) {
        var b = j / 6 * TAU; ctx.fillStyle = '#f4feff'; ctx.beginPath(); ctx.arc(Math.cos(b) * 14, Math.sin(b) * 44, 2.2, 0, TAU); ctx.fill();
      }
      ctx.restore();
      // 결정 핵(육각 크리스털)
      var gs = 1 + Math.sin(t * 3.2) * 0.04;
      ctx.save(); ctx.scale(gs, gs);
      var hp = [];
      for (var k = 0; k < 6; k++) { var ang = k / 6 * TAU - Math.PI / 2; hp.push([Math.cos(ang) * 24, Math.sin(ang) * 24]); }
      polyPath(ctx, hp);
      var gr = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
      gr.addColorStop(0, hexA(C.hex, 0.5)); gr.addColorStop(1, hexA(C.deep, 0.92));
      ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.stroke();
      // 내부 면 분할
      ctx.strokeStyle = hexA(C.hex, 0.85); ctx.lineWidth = 1.5;
      for (var q = 0; q < 6; q++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(hp[q][0], hp[q][1]); ctx.stroke(); }
      // 안쪽 실루엣(제로 — 왕관 쓴 스틱맨)
      ctx.save(); ctx.scale(0.82, 0.82);
      ctx.strokeStyle = '#f4feff'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(0, 8); ctx.moveTo(0, 8); ctx.lineTo(-5, 18); ctx.moveTo(0, 8); ctx.lineTo(5, 18);
      ctx.moveTo(0, -1); ctx.lineTo(-8, 3); ctx.moveTo(0, -1); ctx.lineTo(8, 3); ctx.stroke();
      ctx.fillStyle = '#04121a'; ctx.beginPath(); ctx.arc(0, -10, 5.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#f4feff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(-2, -10.5, 1.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(2, -10.5, 1.5, 0, TAU); ctx.fill();
      polyPath(ctx, [[-5, -15], [-5, -20], [-2, -17], [0, -22], [2, -17], [5, -20], [5, -15]]);
      ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
      // 크리스털 가시 6개
      for (var s2 = 0; s2 < 6; s2++) {
        var sa = s2 / 6 * TAU - Math.PI / 2 + Math.PI / 6;
        ctx.save(); ctx.rotate(sa);
        polyPath(ctx, [[22, -4], [35 + Math.sin(t * 5 + s2) * 3, 0], [22, 4]]);
        ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore();
      }
      if (ph >= 2) {
        ctx.strokeStyle = hexA('#ffffff', 0.6 + 0.3 * Math.sin(t * 9)); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(-3, 2); ctx.lineTo(-9, 6); ctx.moveTo(10, 4); ctx.lineTo(4, 9); ctx.stroke();
      }
      ctx.restore();
    }
  };

  function drawBoss(ctx, x, y, id, o) {
    o = o || {};
    var t = o.t || 0;
    var B = null; for (var i = 0; i < BOSSES.length; i++) if (BOSSES[i].id === id) B = BOSSES[i];
    var ci = (o.colorIdx != null) ? o.colorIdx : (B ? (B.color < 0 ? 0 : B.color) : 0);
    if (ci < 0) ci = 0;
    var C = COLORS[ci];
    var r = (o.r == null ? 40 : o.r);
    var sc = r / 40;
    var boil = Math.floor(t * 9);
    ctx.save(); ctx.translate(x, y);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    var gr = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 1.7);
    gr.addColorStop(0, hexA(C.hex, 0.28)); gr.addColorStop(1, hexA(C.hex, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * 1.7, 0, TAU); ctx.fill();
    ctx.scale(sc, sc);
    (BOSS_DRAW[id] || BOSS_DRAW.wheeze)(ctx, t, C, boil, o);
    if (o.hitFlash) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath(); ctx.arc(0, 0, r * 1.6, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
  }

  // ==========================================================================
  //  혈관 배경 4종 + 아레나 막 프레임
  // ==========================================================================
  function drawRBC(ctx, x, y, r, rot, alpha, tint) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.globalAlpha *= alpha;
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.72, 0, 0, TAU);
    ctx.fillStyle = tint || 'rgba(150,26,44,.55)'; ctx.fill();
    ctx.strokeStyle = 'rgba(5,9,13,.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.52, r * 0.34, 0, 0, TAU);
    ctx.fillStyle = 'rgba(60,8,18,.65)'; ctx.fill();
    ctx.strokeStyle = 'rgba(236,253,255,.22)'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.8, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
    ctx.restore();
  }

  var STAGE_KEYS = ['bronchus', 'valve', 'synapse', 'marrow'];

  function drawBackdrop(ctx, stageKey, t, W, H) {
    var key = stageKey || 'bronchus';
    t = t || 0;
    var g;
    if (key === 'bronchus') {
      g = ctx.createRadialGradient(W / 2, H * 0.36, 20, W / 2, H * 0.5, H * 0.72);
      g.addColorStop(0, '#0d3333'); g.addColorStop(0.55, '#071c1d'); g.addColorStop(1, '#020a0b');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // X-레이 폐 실루엣
      ctx.save(); ctx.strokeStyle = 'rgba(150,255,190,.13)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W / 2, 60); ctx.lineTo(W / 2, 420);
      ctx.moveTo(W / 2, 170); ctx.quadraticCurveTo(W / 2 - 120, 130, W / 2 - 150, 280); ctx.quadraticCurveTo(W / 2 - 160, 430, W / 2 - 40, 500);
      ctx.moveTo(W / 2, 170); ctx.quadraticCurveTo(W / 2 + 120, 130, W / 2 + 150, 280); ctx.quadraticCurveTo(W / 2 + 160, 430, W / 2 + 40, 500); ctx.stroke();
      for (var rb = 0; rb < 5; rb++) { ctx.beginPath(); ctx.moveTo(W / 2, 190 + rb * 46); ctx.quadraticCurveTo(W / 2 - 40, 210 + rb * 46, W / 2 - 108 + rb * 12, 250 + rb * 44); ctx.moveTo(W / 2, 190 + rb * 46); ctx.quadraticCurveTo(W / 2 + 40, 210 + rb * 46, W / 2 + 108 - rb * 12, 250 + rb * 44); ctx.stroke(); }
      ctx.restore();
      // 기관지 연골 고리(아래로 흐르는 튜브)
      for (var i = 0; i < 8; i++) {
        var yy = ((i * 120 + t * 26) % (H + 120)) - 60;
        ctx.save(); ctx.strokeStyle = 'rgba(70,190,170,.13)'; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.ellipse(W / 2, yy, W * 0.72, 34, 0, 0, Math.PI); ctx.stroke();
        ctx.strokeStyle = 'rgba(150,255,220,.10)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(W / 2, yy, W * 0.72, 34, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
      }
      // 섬모(좌우 흔들)
      ctx.save(); ctx.strokeStyle = 'rgba(120,240,180,.16)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (var c = 0; c < 22; c++) {
        var cy = 20 + c * (H / 22);
        var sw = Math.sin(t * 2 + c * 0.7) * 5;
        ctx.beginPath(); ctx.moveTo(0, cy); ctx.quadraticCurveTo(10 + sw, cy + 8, 20, cy + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(W, cy + 14); ctx.quadraticCurveTo(W - 10 - sw, cy + 20, W - 20, cy + 15); ctx.stroke();
      }
      ctx.restore();
      for (var k = 0; k < 9; k++) {
        var px = pseudo(k * 3.1) * W, py = ((pseudo(k * 7.7) * H + t * (10 + k * 3)) % (H + 60)) - 30;
        drawRBC(ctx, px + Math.sin(t * 0.7 + k) * 12, py, 9 + (k % 3) * 3, t * 0.4 + k, 0.55);
      }
    } else if (key === 'valve') {
      g = ctx.createRadialGradient(W / 2, H * 0.42, 20, W / 2, H * 0.5, H * 0.72);
      g.addColorStop(0, '#3a0d1c'); g.addColorStop(0.5, '#1c0710'); g.addColorStop(1, '#080205');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // X-레이 심장 실루엣
      ctx.save(); ctx.strokeStyle = 'rgba(255,140,160,.14)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(W / 2 + 10, 470); ctx.bezierCurveTo(W / 2 - 170, 330, W / 2 - 120, 150, W / 2 - 30, 185); ctx.quadraticCurveTo(W / 2 + 5, 195, W / 2 + 20, 240);
      ctx.quadraticCurveTo(W / 2 + 40, 190, W / 2 + 90, 185); ctx.bezierCurveTo(W / 2 + 190, 170, W / 2 + 170, 350, W / 2 + 10, 470); ctx.closePath(); ctx.stroke();
      ctx.restore();
      // 박동 링
      var beatPh = (t % 0.81) / 0.81;
      for (var pr = 0; pr < 2; pr++) {
        var bp = (beatPh + pr * 0.5) % 1;
        ctx.save(); ctx.strokeStyle = hexA('#ff4b6e', (1 - bp) * 0.22); ctx.lineWidth = 3 + (1 - bp) * 6;
        ctx.beginPath(); ctx.arc(W / 2, H * 0.42, 40 + bp * 380, 0, TAU); ctx.stroke(); ctx.restore();
      }
      // 판막 엽(모서리 곡선)
      ctx.save(); ctx.strokeStyle = 'rgba(255,120,150,.12)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 120); ctx.quadraticCurveTo(120, 180, 0, 300); ctx.moveTo(W, 140); ctx.quadraticCurveTo(W - 130, 200, W, 330);
      ctx.moveTo(0, 560); ctx.quadraticCurveTo(130, 640, 0, 760); ctx.moveTo(W, 580); ctx.quadraticCurveTo(W - 130, 660, W, 790); ctx.stroke();
      ctx.restore();
      for (var k2 = 0; k2 < 12; k2++) {
        var px2 = pseudo(k2 * 5.3) * W, py2 = ((pseudo(k2 * 2.9) * H + t * (14 + k2 * 4)) % (H + 60)) - 30;
        drawRBC(ctx, px2 + Math.sin(t * 0.9 + k2) * 16, py2, 8 + (k2 % 4) * 3, t * 0.5 + k2, 0.62);
      }
      // 피 소용돌이
      ctx.save(); ctx.strokeStyle = 'rgba(255,90,120,.08)'; ctx.lineWidth = 2;
      for (var s = 0; s < 4; s++) {
        ctx.beginPath();
        for (var i2 = 0; i2 < 30; i2++) { var a2 = i2 * 0.22 + s * 1.6 + t * 0.5; var rr2 = 40 + i2 * 9 + s * 14; var xx = W / 2 + Math.cos(a2) * rr2 * 0.62, yy2 = H * 0.42 + Math.sin(a2) * rr2 * 0.72; if (i2 === 0) ctx.moveTo(xx, yy2); else ctx.lineTo(xx, yy2); }
        ctx.stroke();
      }
      ctx.restore();
    } else if (key === 'synapse') {
      g = ctx.createRadialGradient(W / 2, H * 0.4, 20, W / 2, H * 0.5, H * 0.72);
      g.addColorStop(0, '#0b2247'); g.addColorStop(0.5, '#06122a'); g.addColorStop(1, '#02060f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // X-레이 뇌 실루엣
      ctx.save(); ctx.strokeStyle = 'rgba(140,220,255,.14)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(W / 2 - 130, 300); ctx.bezierCurveTo(W / 2 - 150, 160, W / 2 - 40, 110, W / 2, 150); ctx.bezierCurveTo(W / 2 + 50, 105, W / 2 + 150, 160, W / 2 + 128, 300);
      ctx.bezierCurveTo(W / 2 + 140, 360, W / 2 + 60, 380, W / 2 + 30, 360); ctx.lineTo(W / 2 + 20, 470); ctx.lineTo(W / 2 - 20, 470); ctx.lineTo(W / 2 - 30, 360); ctx.bezierCurveTo(W / 2 - 70, 385, W / 2 - 140, 360, W / 2 - 130, 300); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = 'rgba(140,220,255,.08)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W / 2, 152); ctx.lineTo(W / 2, 360); ctx.moveTo(W / 2 - 90, 220); ctx.quadraticCurveTo(W / 2 - 50, 260, W / 2 - 80, 310); ctx.moveTo(W / 2 + 90, 220); ctx.quadraticCurveTo(W / 2 + 50, 260, W / 2 + 80, 310); ctx.stroke();
      ctx.restore();
      // 신경망 노드·연결
      var nodes = [];
      for (var n = 0; n < 16; n++) nodes.push([pseudo(n * 4.7) * W, pseudo(n * 8.3 + 2) * H]);
      ctx.save(); ctx.lineWidth = 1;
      for (var a3 = 0; a3 < nodes.length; a3++) for (var b3 = a3 + 1; b3 < nodes.length; b3++) {
        var ddx = nodes[a3][0] - nodes[b3][0], ddy = nodes[a3][1] - nodes[b3][1];
        if (ddx * ddx + ddy * ddy < 150 * 150) {
          ctx.strokeStyle = 'rgba(90,190,255,.12)';
          ctx.beginPath(); ctx.moveTo(nodes[a3][0], nodes[a3][1]); ctx.lineTo(nodes[b3][0], nodes[b3][1]); ctx.stroke();
          // 흐르는 전류 펄스
          var pu = ((t * 0.35 + (a3 * 7 + b3) * 0.13) % 1);
          ctx.fillStyle = 'rgba(150,235,255,.5)';
          ctx.beginPath(); ctx.arc(nodes[a3][0] + ddx * pu, nodes[a3][1] + ddy * pu, 1.8, 0, TAU); ctx.fill();
        }
      }
      for (var n2 = 0; n2 < nodes.length; n2++) {
        var bl = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + n2));
        ctx.fillStyle = 'rgba(120,220,255,' + (0.25 + bl * 0.4) + ')';
        ctx.beginPath(); ctx.arc(nodes[n2][0], nodes[n2][1], 2.6 + bl * 1.6, 0, TAU); ctx.fill();
      }
      ctx.restore();
      // 수평 전류 스캔
      var sy = (t * 90) % (H + 100) - 50;
      ctx.fillStyle = 'rgba(120,220,255,.07)'; ctx.fillRect(0, sy, W, 2);
    } else {
      g = ctx.createRadialGradient(W / 2, H * 0.46, 20, W / 2, H * 0.5, H * 0.72);
      g.addColorStop(0, '#241a3f'); g.addColorStop(0.5, '#120c24'); g.addColorStop(1, '#05030c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // 골소주 격자(뼈 그물)
      ctx.save();
      for (var i3 = 0; i3 < 12; i3++) {
        ctx.strokeStyle = i3 % 3 === 0 ? 'rgba(255,224,120,.15)' : 'rgba(210,190,140,.09)';
        ctx.lineWidth = i3 % 3 === 0 ? 3 : 2;
        var bx = (i3 * 97 + 30) % (W + 40) - 20;
        ctx.beginPath(); ctx.moveTo(bx, 0); ctx.bezierCurveTo(bx + 50 - (i3 % 2) * 100, H * 0.3, bx - 40 + (i3 % 2) * 90, H * 0.65, bx + 20, H); ctx.stroke();
      }
      for (var j3 = 0; j3 < 9; j3++) {
        ctx.strokeStyle = 'rgba(255,224,120,.07)'; ctx.lineWidth = 2;
        var by3 = j3 * 96 + 40;
        ctx.beginPath(); ctx.moveTo(0, by3); ctx.bezierCurveTo(W * 0.3, by3 + 24, W * 0.7, by3 - 24, W, by3 + 10); ctx.stroke();
      }
      ctx.restore();
      // X-레이 척추
      ctx.save();
      for (var v = 0; v < 7; v++) {
        var vy = 60 + v * 104;
        ctx.fillStyle = 'rgba(255,236,170,.07)'; ctx.strokeStyle = 'rgba(255,236,170,.16)'; ctx.lineWidth = 1.6;
        rrectPath(ctx, W / 2 - 26, vy, 52, 40, 9); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(W / 2 - 40, vy + 20); ctx.lineTo(W / 2 - 26, vy + 20); ctx.moveTo(W / 2 + 26, vy + 20); ctx.lineTo(W / 2 + 40, vy + 20); ctx.stroke();
      }
      ctx.restore();
      // 반짝이는 골수 입자
      for (var s3 = 0; s3 < 34; s3++) {
        var sx = pseudo(s3 * 3.3) * W, sy2 = ((pseudo(s3 * 9.1) * H - t * (8 + s3 % 5 * 3)) % H + H) % H;
        var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + s3));
        ctx.fillStyle = 'rgba(255,230,150,' + (0.25 + tw * 0.45) + ')';
        ctx.beginPath(); ctx.arc(sx, sy2, 1.2 + (s3 % 3) * 0.7, 0, TAU); ctx.fill();
      }
      // 금빛 성운
      var gg = ctx.createRadialGradient(W / 2, H * 0.52, 10, W / 2, H * 0.52, 260);
      gg.addColorStop(0, 'rgba(255,224,120,.10)'); gg.addColorStop(1, 'rgba(255,224,120,0)');
      ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
    }

    // 공통: 스캔라인 + 비그네트 + 떠도는 미립자
    ctx.save();
    var vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.05; ctx.fillStyle = '#eafcff';
    for (var ln = 0; ln < H; ln += 4) ctx.fillRect(0, ln, W, 1);
    ctx.restore();
  }

  // 아레나 막(혈관 벽) 프레임
  function drawArenaFrame(ctx, A, stageKey, t, flash, flashColor) {
    var accent = { bronchus: '#8dffb0', valve: '#ff5c7a', synapse: '#56d6ff', marrow: '#ffe066' }[stageKey || 'bronchus'] || '#56d6ff';
    var boil = Math.floor((t || 0) * 8);
    ctx.save();
    // 내부 살짝 어둡게
    rrectPath(ctx, A.x, A.y, A.w, A.h, 16);
    ctx.fillStyle = 'rgba(2,8,12,.30)'; ctx.fill();
    // 외벽 그림자
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.stroke();
    // 먹선 테두리
    ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
    // 네온 막 라인
    ctx.lineWidth = 2; ctx.strokeStyle = hexA(accent, 0.85); ctx.stroke();
    // 점선 맥박 테두리
    var off = ((t || 0) * 26) % 14;
    ctx.save(); ctx.setLineDash([7, 7]); ctx.lineDashOffset = -off;
    ctx.lineWidth = 1.2; ctx.strokeStyle = hexA(accent, 0.38);
    rrectPath(ctx, A.x + 5, A.y + 5, A.w - 10, A.h - 10, 12); ctx.stroke();
    ctx.restore();
    // 벽 안쪽 해칭 눈금
    ctx.save(); ctx.strokeStyle = hexA(accent, 0.3); ctx.lineWidth = 1.2;
    for (var i = 0; i < 26; i++) {
      var xx = A.x + 14 + i * ((A.w - 28) / 25);
      var hh = 4 + (i % 3) * 2 + Math.sin(t * 4 + i * 0.6) * 1.2;
      ctx.beginPath(); ctx.moveTo(xx, A.y); ctx.lineTo(xx, A.y + hh); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xx, A.y + A.h); ctx.lineTo(xx, A.y + A.h - hh); ctx.stroke();
    }
    for (var j = 0; j < 30; j++) {
      var yy2 = A.y + 14 + j * ((A.h - 28) / 29);
      var ww = 4 + (j % 3) * 2 + Math.cos(t * 4 + j * 0.7) * 1.2;
      ctx.beginPath(); ctx.moveTo(A.x, yy2); ctx.lineTo(A.x + ww, yy2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(A.x + A.w, yy2); ctx.lineTo(A.x + A.w - ww, yy2); ctx.stroke();
    }
    ctx.restore();
    // 모서리 브래킷(혈관 클램프)
    ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    var cs = [[A.x + 2, A.y + 2, 1, 1], [A.x + A.w - 2, A.y + 2, -1, 1], [A.x + 2, A.y + A.h - 2, 1, -1], [A.x + A.w - 2, A.y + A.h - 2, -1, -1]];
    cs.forEach(function (c) {
      ctx.beginPath(); ctx.moveTo(c[0] + 22 * c[2], c[1]); ctx.lineTo(c[0] + 4 * c[2], c[1]); ctx.lineTo(c[0], c[1] + 4 * c[3]); ctx.lineTo(c[0], c[1] + 22 * c[3]); ctx.stroke();
    });
    ctx.restore();
    if (flash && flash > 0.01) {
      ctx.save(); ctx.strokeStyle = hexA(flashColor || '#ffffff', Math.min(1, flash)); ctx.lineWidth = 8;
      rrectPath(ctx, A.x, A.y, A.w, A.h, 16); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ==========================================================================
  //  집중선 · 조준 가이드 · 탄환 · 주사기 아이콘 · 나노나이트
  // ==========================================================================
  function drawFocusBurst(ctx, cx, cy, R, colorHex, alpha, seed, density) {
    if (alpha <= 0.01) return;
    var N = density || 46;
    seed = seed || 1;
    ctx.save(); ctx.translate(cx, cy);
    // 바깥 어둠 링(가운데는 뚫어 글자가 보이게)
    var g = ctx.createRadialGradient(0, 0, R * 0.32, 0, 0, R);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, hexA(colorHex || '#ffffff', 0.16 * alpha)); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    for (var i = 0; i < N; i++) {
      var a = (pseudo(seed * 3.7 + i * 1.31) * TAU);
      var inner = R * (0.34 + 0.3 * pseudo(seed + i * 2.17));
      var wdt = (0.004 + 0.014 * pseudo(seed * 1.7 + i * 0.7));
      ctx.fillStyle = i % 3 === 0 ? hexA(colorHex || '#ffffff', 0.85 * alpha) : 'rgba(5,9,13,' + (0.75 * alpha) + ')';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a - wdt) * R * 1.2, Math.sin(a - wdt) * R * 1.2);
      ctx.lineTo(Math.cos(a + wdt) * R * 1.2, Math.sin(a + wdt) * R * 1.2);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function rayToWall(x, y, dx, dy, A) {
    var tx = dx > 0 ? (A.x + A.w - x) / dx : (dx < 0 ? (A.x - x) / dx : Infinity);
    var ty = dy > 0 ? (A.y + A.h - y) / dy : (dy < 0 ? (A.y - y) / dy : Infinity);
    var tt = Math.min(tx, ty);
    if (!isFinite(tt) || tt < 0) return null;
    var nx = 0, ny = 0;
    if (tx < ty) nx = dx > 0 ? -1 : 1; else ny = dy > 0 ? -1 : 1;
    return { t: tt, x: x + dx * tt, y: y + dy * tt, nx: nx, ny: ny };
  }

  function drawAimGuide(ctx, x, y, dx, dy, colorIdx, A, t, bounces) {
    var C = COLORS[colorIdx == null ? 0 : colorIdx];
    var L = Math.sqrt(dx * dx + dy * dy); if (L < 0.0001) return;
    dx /= L; dy /= L;
    var hit = rayToWall(x, y, dx, dy, A);
    if (!hit) return;
    var boil = Math.floor((t || 0) * 10);
    ctx.save();
    // 1구간: 굵은 점선 + 화살촉
    var dist = hit.t;
    var steps = Math.max(2, Math.floor(dist / 15));
    for (var i = 1; i < steps; i++) {
      var u = i / steps;
      var px = x + dx * dist * u, py = y + dy * dist * u;
      if (Math.hypot(px - x, py - y) < 24) continue;
      var sz = 3.4 - Math.abs(u - 0.5) * 2.2;
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(dy, dx) + Math.PI / 4);
      ctx.fillStyle = INK; ctx.fillRect(-sz - 1.2, -sz - 1.2, sz * 2 + 2.4, sz * 2 + 2.4);
      ctx.fillStyle = C.hex; ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
      ctx.restore();
    }
    // 벽 충돌점 리티클
    ctx.strokeStyle = C.hex; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(hit.x, hit.y, 9 + Math.sin(t * 9) * 1.5, 0, TAU); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(hit.x, hit.y, 12, 0, TAU); ctx.stroke();
    ctx.fillStyle = C.hex; ctx.beginPath(); ctx.arc(hit.x, hit.y, 2.6, 0, TAU); ctx.fill();
    // 반사 예고선
    var rdx = hit.nx ? -dx : dx, rdy = hit.ny ? -dy : dy;
    var hit2 = rayToWall(hit.x + rdx * 0.01, hit.y + rdy * 0.01, rdx, rdy, A);
    if (hit2) {
      ctx.save(); ctx.setLineDash([6, 6]); ctx.lineDashOffset = -(t * 40) % 12;
      ctx.strokeStyle = hexA(C.hex, 0.6); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(hit.x, hit.y); ctx.lineTo(hit2.x, hit2.y); ctx.stroke();
      ctx.restore();
      if ((bounces || 1) >= 2) {
        var rdx2 = hit2.nx ? -rdx : rdx, rdy2 = hit2.ny ? -rdy : rdy;
        var hit3 = rayToWall(hit2.x + rdx2 * 0.01, hit2.y + rdy2 * 0.01, rdx2, rdy2, A);
        if (hit3) {
          ctx.save(); ctx.setLineDash([3, 8]); ctx.strokeStyle = hexA(C.hex, 0.32); ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(hit2.x, hit2.y); ctx.lineTo(hit3.x, hit3.y); ctx.stroke(); ctx.restore();
        }
      }
    }
    // 화살촉 (닥터 옆)
    var ax = x + dx * 30, ay = y + dy * 30;
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(Math.atan2(dy, dx));
    ctx.fillStyle = C.hex; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-5, -6); ctx.lineTo(-2, 0); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawBullet(ctx, x, y, r, colorIdx, t, heavy) {
    var C = COLORS[colorIdx == null ? 0 : colorIdx];
    var boil = Math.floor((t || 0) * 12);
    ctx.save(); ctx.translate(x, y);
    var gr = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 2.6);
    gr.addColorStop(0, hexA(C.hex, 0.5)); gr.addColorStop(1, hexA(C.hex, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * 2.6, 0, TAU); ctx.fill();
    if (heavy) {
      ctx.save(); ctx.rotate(t * 5);
      for (var i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.fillStyle = C.hex; ctx.beginPath(); ctx.moveTo(r * 0.7, -2); ctx.lineTo(r * 1.9, 0); ctx.lineTo(r * 0.7, 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
    }
    wcircle(ctx, 0, 0, r, boil, 0.07); ctx.fillStyle = C.hex; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = C.glow; ctx.beginPath(); ctx.arc(-r * 0.25, -r * 0.25, r * 0.42, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.32, r * 0.2, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawNanite(ctx, x, y, r, t, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.rotate((t || 0) * 1.5);
    if (alpha != null) ctx.globalAlpha *= alpha;
    var pts = [];
    for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    polyPath(ctx, pts); ctx.fillStyle = '#ffe066'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    polyPath(ctx, [[0, -r * 0.55], [r * 0.5, 0], [0, r * 0.55], [-r * 0.5, 0]]); ctx.fillStyle = '#fff6c4'; ctx.fill();
    ctx.restore();
  }

  // 스토리·결과 화면용 주사기(독립형)
  function drawSyringe(ctx, x, y, len, colorIdx, t, alpha) {
    var C = COLORS[colorIdx == null ? 0 : colorIdx];
    ctx.save(); ctx.translate(x, y); if (alpha != null) ctx.globalAlpha *= alpha;
    var s = len / 30; ctx.scale(s, s); ctx.rotate(-0.6);
    ctx.fillStyle = BONE; ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.lineJoin = 'round';
    rrectPath(ctx, -8, -7, 24, 14, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hexA(C.hex, 0.9); rrectPath(ctx, -4, -4.6, 16, 9.2, 2); ctx.fill();
    ctx.fillStyle = BONE; ctx.fillRect(-16, -3.4, 8, 6.8); ctx.strokeRect(-16, -3.4, 8, 6.8);
    ctx.fillStyle = C.deep; ctx.fillRect(-20, -8, 4.4, 16); ctx.strokeRect(-20, -8, 4.4, 16);
    strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(32, 0); }, '#f4feff', 2.4, C.hex, 9);
    ctx.restore();
  }

  // ==========================================================================
  //  환자 · 스토리 씬 · 타이틀 씬
  // ==========================================================================
  function drawPatient(ctx, x, y, t, stageIdx) {
    var stage = stageIdx || 0;
    var accent = ['#a8ff2d', '#ff5c7a', '#56d6ff', '#ffe066'][stage] || '#56d6ff';
    var boil = Math.floor(t * 8);
    ctx.save(); ctx.translate(x, y);
    // 오라
    var gr = ctx.createRadialGradient(0, -10, 3, 0, -10, 46);
    gr.addColorStop(0, hexA(accent, 0.2)); gr.addColorStop(1, hexA(accent, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, -10, 46, 0, TAU); ctx.fill();
    // 그림자
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 24, 14, 4, 0, 0, TAU); ctx.fill();
    // 다리
    strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-2, 8); ctx.lineTo(-5, 23); ctx.moveTo(2, 8); ctx.lineTo(5, 23); }, INK, 3.4, null, 0);
    // 병원 가운(파자마)
    ctx.save(); polyPath(ctx, [[-8, -7], [8, -7], [11, 12], [-11, 12]]); ctx.fillStyle = '#cdeef7'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(5,9,13,.22)'; ctx.lineWidth = 1; for (var h = -14; h < 18; h += 3.2) { ctx.beginPath(); ctx.moveTo(h, -9); ctx.lineTo(h + 10, 14); ctx.stroke(); } ctx.restore(); ctx.restore();
    // 가슴 장기 엠블럼(맥박)
    var pul = 0.6 + 0.4 * Math.sin(t * 4 + stage);
    ctx.save(); ctx.translate(0, 1); ctx.scale(0.9 + pul * 0.1, 0.9 + pul * 0.1);
    ctx.fillStyle = hexA(accent, 0.9); ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
    if (stage === 0) { // 폐
      ctx.beginPath(); ctx.ellipse(-3.4, 0, 3, 5.4, 0.15, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(3.4, 0, 3, 5.4, -0.15, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(0, 4); ctx.stroke();
    } else if (stage === 1) { // 심장
      ctx.beginPath(); ctx.moveTo(0, 5); ctx.bezierCurveTo(-7, 0, -6, -5, -2.4, -3.4); ctx.quadraticCurveTo(0, -2.4, 0, -1); ctx.quadraticCurveTo(0, -2.4, 2.4, -3.4); ctx.bezierCurveTo(6, -5, 7, 0, 0, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (stage === 2) { // 뇌
      ctx.beginPath(); ctx.arc(0, 0, 4.6, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(0, -6.5, 4.4, -3); ctx.stroke();
    } else { // 뼈
      ctx.beginPath(); ctx.moveTo(-4.6, -4); ctx.lineTo(4.6, 4); ctx.moveTo(4.6, -4); ctx.lineTo(-4.6, 4); ctx.strokeStyle = '#fff6c4'; ctx.lineWidth = 2.6; ctx.stroke();
    }
    ctx.restore();
    // 팔
    strokePath(ctx, function () { ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(-12, 3); ctx.moveTo(6, -4); ctx.lineTo(12, 4); }, INK, 3, null, 0);
    // 머리
    ctx.save(); ctx.translate(0, -16);
    wcircle(ctx, 0, 0, 7.4, boil, 0.03); ctx.fillStyle = '#e8f8ff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 머리카락(환자별)
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (stage === 0) { ctx.beginPath(); ctx.moveTo(-6, -4); ctx.quadraticCurveTo(0, -11, 7, -3.4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(7.5, -9); ctx.stroke(); }
    else if (stage === 1) { ctx.beginPath(); ctx.moveTo(-7.4, -1); ctx.quadraticCurveTo(-8, -9, 0, -7.6); ctx.quadraticCurveTo(8, -9, 7.4, 2); ctx.stroke(); }
    else if (stage === 2) { ctx.strokeStyle = '#c7d6e4'; ctx.beginPath(); ctx.moveTo(-6.4, -3.4); ctx.quadraticCurveTo(0, -9.4, 6.4, -3.4); ctx.stroke(); ctx.strokeRect(-4.4, -1.2, 3.4, 2.8); ctx.strokeRect(1, -1.2, 3.4, 2.8); }
    else { ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(-6.5, -8); ctx.moveTo(0, -7); ctx.lineTo(0.6, -10.4); ctx.moveTo(5, -5); ctx.lineTo(7, -8); ctx.stroke(); }
    // 눈(피곤/미소)
    ctx.fillStyle = INK;
    if (stage === 3) { ctx.beginPath(); ctx.arc(-2.6, 0.4, 1.1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(2.6, 0.4, 1.1, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 2.2, 2.2, 0.2, Math.PI - 0.4); ctx.stroke(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4.4, 0.4); ctx.lineTo(-1.4, 0.4); ctx.moveTo(1.4, 0.4); ctx.lineTo(4.4, 0.4); ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  }

  // 스토리 패널(362×190 기준 좌표계로 그린 뒤 실제 크기에 맞춰 스케일)
  function drawStoryScene(ctx, W, H, stageKey, who, t, stageIdx) {
    t = t || 0;
    var key = stageKey || 'bronchus';
    ctx.save();
    rrectPath(ctx, 0, 0, W, H, 14); ctx.clip();
    ctx.save(); ctx.scale(W / 390, H / 190); // 390×190 가상 캔버스
    ctx.translate(0, 190 - 800);
    drawBackdrop(ctx, key, t, 390, 800);
    ctx.restore();
    // 집중선(오른편 인물 뒤)
    var fbCi = ({ bronchus: 1, valve: 0, synapse: 2, marrow: 1 })[key] || 2;
    drawFocusBurst(ctx, W * 0.78, H * 0.55, H * 1.05, COLORS[fbCi].hex, 0.16 + 0.05 * Math.sin(t * 3), Math.floor(t * 2) + 3, 30);
    // 바닥
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, H - 16, W, 16);
    // 닥터(왼쪽)
    drawDoctor(ctx, W * 0.2, H - 46 + Math.sin(t * 3) * 2, { t: t, colorIdx: 2, heading: 0, dir: 1, scale: 1.02 });
    if (who === 'patient') {
      var sx = stageIdx == null ? 0 : stageIdx;
      var px = W * 0.78, py = H - 42;
      drawPatient(ctx, px, py, t, sx);
    } else if (who === 'virus') {
      var vk = ['spike', 'brute', 'spore', 'zapper', 'glitch'][Math.floor(t * 0.8) % 5];
      drawVirus(ctx, W * 0.76, H * 0.52 + Math.sin(t * 3) * 4, vk, { t: t, r: 30 });
      drawVirus(ctx, W * 0.9, H * 0.28 + Math.sin(t * 2.3) * 3, 'spore', { t: t + 1, r: 13 });
      drawVirus(ctx, W * 0.6, H * 0.28 + Math.cos(t * 2.7) * 3, 'zapper', { t: t + 2, r: 13 });
    } else if (who === 'boss') {
      var bid = ['wheeze', 'pump', 'synapse', 'abyss'][stageIdx == null ? 0 : stageIdx];
      drawBoss(ctx, W * 0.76, H * 0.52, bid, { t: t, r: 32, phase: 1, beat: 0.5 + 0.5 * Math.sin(t * 6), valveOpen: 0.4 + 0.3 * Math.sin(t * 3), colorIdx: bid === 'abyss' ? (Math.floor(t * 1.5) % 3) : null });
    } else if (who === 'volt') {
      // 닥터 단독 대사 — 왼쪽 닥터가 주인공. 오른쪽에 백신 주사기 3색이 떠오른다
      for (var vv = 0; vv < 3; vv++) {
        var va = t * 0.9 + vv * TAU / 3;
        drawSyringe(ctx, W * 0.78 + Math.cos(va) * 34, H * 0.46 + Math.sin(va) * 24, 34, vv, t, 0.95);
      }
    } else {
      // 나레이션: 떠다니는 바이러스 실루엣
      drawVirus(ctx, W * 0.72, H * 0.34 + Math.sin(t * 2) * 4, 'spike', { t: t, r: 16, alpha: 0.8 });
      drawVirus(ctx, W * 0.9, H * 0.68 + Math.cos(t * 2.4) * 4, 'spore', { t: t + 2, r: 13, alpha: 0.75 });
      drawVirus(ctx, W * 0.58, H * 0.7 + Math.sin(t * 1.7) * 3, 'zapper', { t: t + 4, r: 13, alpha: 0.7 });
    }
    // 만화 패널 테두리 + 코너 해칭
    ctx.strokeStyle = 'rgba(5,9,13,.9)'; ctx.lineWidth = 3; rrectPath(ctx, 1.5, 1.5, W - 3, H - 3, 13); ctx.stroke();
    ctx.strokeStyle = 'rgba(168,255,45,.55)'; ctx.lineWidth = 1.2; rrectPath(ctx, 4, 4, W - 8, H - 8, 11); ctx.stroke();
    ctx.restore();
  }

  // 타이틀 어트랙트 씬 (390×800 전체)
  function drawTitleScene(ctx, W, H, t) {
    t = t || 0;
    drawBackdrop(ctx, 'synapse', t, W, H);
    // 집중선
    drawFocusBurst(ctx, W / 2, 470, 290, '#22e0ff', 0.22 + 0.06 * Math.sin(t * 2.4), Math.floor(t * 1.5) + 11, 40);
    // 3색 슬래시 아크
    for (var i = 0; i < 3; i++) {
      var C = COLORS[i];
      var a0 = t * 1.4 + i * TAU / 3;
      ctx.save(); ctx.strokeStyle = hexA(C.hex, 0.7); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(W / 2, 470, 122 + i * 9, a0, a0 + 1.05); ctx.stroke();
      ctx.strokeStyle = hexA(C.glow, 0.5); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(W / 2, 470, 128 + i * 9, a0, a0 + 0.7); ctx.stroke();
      ctx.restore();
    }
    // 궤도 위 바이러스 5종
    var kinds = ['spike', 'spore', 'zapper', 'brute', 'glitch'];
    for (var k = 0; k < kinds.length; k++) {
      var ang = t * (0.5 + k * 0.09) + k * TAU / 5;
      var rx = 128, ry = 52;
      var vx = W / 2 + Math.cos(ang) * rx, vy = 470 + Math.sin(ang) * ry;
      drawVirus(ctx, vx, vy, kinds[k], { t: t + k, r: kinds[k] === 'brute' ? 19 : 14, alpha: 0.9, seed: k });
    }
    // 닥터 — 원을 그리며 대시
    var hp = t * 0.9;
    var dx = W / 2 + Math.cos(hp) * 58, dy = 470 + Math.sin(hp * 1.3) * 44;
    var heading = Math.atan2(Math.cos(hp * 1.3) * 44 * 1.3, -Math.sin(hp) * 58);
    for (var g = 3; g >= 1; g--) {
      drawDoctor(ctx, dx - Math.cos(heading) * g * 18, dy - Math.sin(heading) * g * 18, { t: t, colorIdx: Math.floor(t * 1.3) % 3, dashing: true, heading: heading, ghost: true, alpha: 0.34 / g });
    }
    drawDoctor(ctx, dx, dy, { t: t, colorIdx: Math.floor(t * 1.3) % 3, dashing: true, heading: heading, scale: 1.25 });
    // 전경 떠도는 적혈구
    for (var r2 = 0; r2 < 5; r2++) {
      var px = (pseudo(r2 * 4.1) * W + t * (16 + r2 * 5)) % (W + 80) - 40;
      drawRBC(ctx, px, 360 + r2 * 54 + Math.sin(t + r2) * 10, 13 + (r2 % 3) * 4, t * 0.3 + r2, 0.5);
    }
    // 하단 어둠 그라디언트
    var gg = ctx.createLinearGradient(0, H - 260, 0, H);
    gg.addColorStop(0, 'rgba(2,6,10,0)'); gg.addColorStop(1, 'rgba(2,6,10,.94)');
    ctx.fillStyle = gg; ctx.fillRect(0, H - 260, W, 260);
  }

  // 도감 아이콘 (정사각 캔버스)
  function drawCodexIcon(ctx, entry, size, t, unlocked) {
    t = t || 0;
    var cx = size / 2, cy = size / 2;
    ctx.clearRect(0, 0, size, size);
    if (!unlocked) {
      ctx.save(); ctx.fillStyle = 'rgba(8,16,24,.9)'; ctx.beginPath(); ctx.arc(cx, cy, size * 0.36, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(140,190,220,.4)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(140,190,220,.65)'; ctx.font = '900 ' + Math.round(size * 0.36) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('?', cx, cy + 1); ctx.restore(); return;
    }
    var s = size / 96;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    if (entry.kind === 'virus') drawVirus(ctx, 0, 0, entry.id, { t: t, r: 27, elite: !!entry.elite });
    else if (entry.kind === 'boss') {
      var bid = entry.id;
      drawBoss(ctx, 0, 2, bid, { t: t, r: 33, phase: 1, beat: 0.5 + 0.5 * Math.sin(t * 5), valveOpen: 0.5, colorIdx: bid === 'abyss' ? (Math.floor(t) % 3) : null });
    } else if (entry.kind === 'vaccine') drawSyringe(ctx, -2, 2, 62, entry.colorIdx, t, 1);
    ctx.restore();
  }

  return {
    COLORS: COLORS, VIRUS: VIRUS, BOSSES: BOSSES, STAGE_KEYS: STAGE_KEYS,
    hexA: hexA,
    drawDoctor: drawDoctor, drawSyringeBlade: drawSyringeBlade,
    drawVirus: drawVirus, drawBoss: drawBoss,
    drawBackdrop: drawBackdrop, drawArenaFrame: drawArenaFrame,
    drawFocusBurst: drawFocusBurst, drawAimGuide: drawAimGuide, rayToWall: rayToWall,
    drawBullet: drawBullet, drawNanite: drawNanite, drawSyringe: drawSyringe,
    drawPatient: drawPatient, drawStoryScene: drawStoryScene, drawTitleScene: drawTitleScene,
    drawCodexIcon: drawCodexIcon, drawRBC: drawRBC
  };
})();
