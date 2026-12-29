/* ============================================================================
 * dr-volt-sprites.v2.js — [011] 닥터 볼트: 네온 바이러스 슬래시 ULTRA v2.0 코드 아트 모듈
 * 「4막 메디컬 SF 스릴러 × 3색 백신 연쇄 폭파 RPG」
 *   v1.0 assets/code/dr-volt-sprites.js 는 그대로 보존(덮어쓰기 금지) — 원본: games/011-dr-volt-v2.html
 * ----------------------------------------------------------------------------
 * 포함 (전부 Canvas 2D 벡터 드로잉 · 외부 이미지 0):
 *   · DrVoltSprites(v1 코드) + DrVoltSpritesV2(v2 확장) 통합
 *   · 초상화 7인 × 감정 12종 (calm·worried·scared·brave·smile·determined·tense·alert·warm·confused·tearful·error)
 *   · 주인공 닥터 볼트(drawDoctor) · 변종 바이러스 5종(drawVirus) · 변종 보스 4종(drawBoss)
 *   · 혈관 배경 4종(drawBackdropV2: 기관지/심장 판막/뇌신경/골수 코어) · 아레나 프레임·바닥·ECG·장기 홀로그램
 *   · 타이틀/스토리/엔딩 씬 v2 · 집중선·조준 가이드·탄환·나노나이트·주사기·도감 아이콘
 *   · 팔레트/필터 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/dr-volt-sprites.v2.js"></script> → window.DrVoltSpritesV2
 *   예) DrVoltSpritesV2.drawPortrait(ctx, 'volt', 'determined', t, 220, {x:85, y:180});
 *       DrVoltSpritesV2.drawBackdropV2(ctx, 'bronchus', t, 390, 800);
 *       DrVoltSpritesV2.setFilter('neon'); DrVoltSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/dr-volt-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
var DrVoltSprites = (function () {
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
/* ============================================================================
 *  DrVoltSpritesV2 — 닥터 볼트 v2.0 그래픽 확장 (코드 드로잉 최상위 퀄리티)
 *  · 다층 입체 혈관 터널 원근 배경(심박 펄스·적/백혈구 보케·X-RAY 스캔·4색 바이오 팔레트)
 *  · 가산 합성(lighter) 글로우 스프라이트 캐시 · 네온 림 라이트 · 연쇄 아크 번개
 *  · 고정밀 벡터 초상화 7종(닥터 볼트·AI 간호사 펄스·환자 4인·아비소스 제로) × 감정 표정
 *  · 실시간 ECG 심전도 파형 · 스토리 씬 v2 · 타이틀 씬 v2 · 진엔딩 씬 v2
 * ========================================================================== */
(function () {
  'use strict';
  var S = DrVoltSprites;
  if (!S) return;
  var TAU = Math.PI * 2;
  var INK = '#05090d';
  var COLORS = S.COLORS;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hexA(hex, a) {
    if (!hex || hex.charAt(0) !== '#') return hex;
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function pseudo(x) { var v = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); }
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r == null ? 8 : r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function poly(ctx, pts) {
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); }
    ctx.closePath();
  }

  // ---------------------------------------------------------------- 가산 글로우 스프라이트 캐시
  var GLOW = {};
  function glowSprite(hex) {
    if (GLOW[hex]) return GLOW[hex];
    var c = document.createElement('canvas'); c.width = 96; c.height = 96;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
    gr.addColorStop(0, hexA(hex, 0.95)); gr.addColorStop(0.22, hexA(hex, 0.55));
    gr.addColorStop(0.55, hexA(hex, 0.17)); gr.addColorStop(1, hexA(hex, 0));
    g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
    GLOW[hex] = c; return c;
  }
  function drawGlow(ctx, x, y, r, hex, alpha) {
    if (r <= 0) return;
    var sp = glowSprite(hex || '#22e0ff');
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (alpha != null) ctx.globalAlpha *= alpha;
    ctx.drawImage(sp, x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }
  // 스캔라인 패턴 캐시
  var SCAN_PAT = null;
  function scanPattern(ctx) {
    if (!SCAN_PAT) {
      var c = document.createElement('canvas'); c.width = 4; c.height = 4;
      var g = c.getContext('2d'); g.fillStyle = 'rgba(236,253,255,.055)'; g.fillRect(0, 0, 4, 1);
      SCAN_PAT = c;
    }
    return ctx.createPattern(SCAN_PAT, 'repeat');
  }

  // ---------------------------------------------------------------- 4색 바이오 팔레트
  var PAL = {
    bronchus: { a: '#22e0ff', b: '#8dffb0', c: '#0a4f5c', bg0: '#0b3b42', bg1: '#062026', bg2: '#01090c', beat: 0.92, code: 'BRONCHUS // X-RAY 01', rbc: '#ff7a8c', rbcA: 0.42 },
    valve: { a: '#ff2f55', b: '#ff8fa3', c: '#5a0d1c', bg0: '#41101f', bg1: '#1e0711', bg2: '#070205', beat: 0.81, code: 'HEART VALVE // X-RAY 02', rbc: '#ff3d5e', rbcA: 0.58 },
    synapse: { a: '#9a6bff', b: '#56d6ff', c: '#251a5e', bg0: '#231560', bg1: '#100a33', bg2: '#04030f', beat: 1.06, code: 'NEURAL CORTEX // X-RAY 03', rbc: '#7a8cff', rbcA: 0.34 },
    marrow: { a: '#ffe066', b: '#ffb84d', c: '#4a3510', bg0: '#2c1e12', bg1: '#140d24', bg2: '#05030c', beat: 0.96, code: 'MARROW CORE // X-RAY 04', rbc: '#ffcf5c', rbcA: 0.46 }
  };
  function pal(key) { return PAL[key] || PAL.bronchus; }

  // ---------------------------------------------------------------- X-RAY 장기 실루엣 (가산)
  function drawOrganGhost(ctx, key, t, W, H, cy) {
    var P = pal(key);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = hexA(P.b, 0.16); ctx.lineWidth = 2.4;
    if (key === 'bronchus') {
      ctx.beginPath(); ctx.moveTo(W / 2, cy - 260); ctx.lineTo(W / 2, cy + 70);
      ctx.moveTo(W / 2, cy - 150); ctx.quadraticCurveTo(W / 2 - 130, cy - 190, W / 2 - 168, cy - 30); ctx.quadraticCurveTo(W / 2 - 178, cy + 130, W / 2 - 44, cy + 200);
      ctx.moveTo(W / 2, cy - 150); ctx.quadraticCurveTo(W / 2 + 130, cy - 190, W / 2 + 168, cy - 30); ctx.quadraticCurveTo(W / 2 + 178, cy + 130, W / 2 + 44, cy + 200); ctx.stroke();
      ctx.strokeStyle = hexA(P.a, 0.09); ctx.lineWidth = 1.6;
      for (var rb = 0; rb < 5; rb++) { ctx.beginPath(); ctx.moveTo(W / 2, cy - 120 + rb * 48); ctx.quadraticCurveTo(W / 2 - 44, cy - 100 + rb * 48, W / 2 - 120 + rb * 14, cy - 60 + rb * 46); ctx.moveTo(W / 2, cy - 120 + rb * 48); ctx.quadraticCurveTo(W / 2 + 44, cy - 100 + rb * 48, W / 2 + 120 - rb * 14, cy - 60 + rb * 46); ctx.stroke(); }
    } else if (key === 'valve') {
      var sc = 1 + 0.03 * Math.pow(Math.max(0, Math.sin((t / P.beat) * TAU)), 4);
      ctx.translate(W / 2 + 8, cy + 80); ctx.scale(sc, sc);
      ctx.beginPath(); ctx.moveTo(10, 60); ctx.bezierCurveTo(-178, -80, -126, -250, -36, -215); ctx.quadraticCurveTo(2, -205, 18, -160);
      ctx.quadraticCurveTo(38, -210, 88, -215); ctx.bezierCurveTo(190, -230, 172, -60, 10, 60); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = hexA(P.a, 0.1); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(6, -150); ctx.quadraticCurveTo(-70, -90, -20, 10); ctx.moveTo(14, -150); ctx.quadraticCurveTo(80, -80, 24, 20); ctx.stroke();
    } else if (key === 'synapse') {
      ctx.beginPath(); ctx.moveTo(W / 2 - 140, cy - 20); ctx.bezierCurveTo(-150, -170, -44, -230, 0, -190); ctx.bezierCurveTo(50, -235, 152, -170, 134, -20);
      ctx.bezierCurveTo(146, 30, 62, 46, 34, 26); ctx.lineTo(22, 150); ctx.lineTo(-22, 150); ctx.lineTo(-34, 26); ctx.bezierCurveTo(-72, 50, -142, 30, -140, -20); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = hexA(P.b, 0.09); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(W / 2, cy - 190); ctx.lineTo(W / 2, cy + 20); ctx.moveTo(W / 2 - 90, cy - 120); ctx.quadraticCurveTo(W / 2 - 50, cy - 80, W / 2 - 80, cy - 30);
      ctx.moveTo(W / 2 + 90, cy - 120); ctx.quadraticCurveTo(W / 2 + 50, cy - 80, W / 2 + 80, cy - 30); ctx.stroke();
    } else {
      for (var v = 0; v < 7; v++) {
        var vy = cy - 250 + v * 88;
        rr(ctx, W / 2 - 26, vy, 52, 38, 9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(W / 2 - 42, vy + 19); ctx.lineTo(W / 2 - 26, vy + 19); ctx.moveTo(W / 2 + 26, vy + 19); ctx.lineTo(W / 2 + 42, vy + 19); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- v2 배경: 입체 혈관 터널 (정적 레이어 캐시 + 동적 레이어)
  var STATIC_LAYERS = {};
  var FLOOR_GRAD = {};
  function staticLayer(key, W, H, cy, compact) {
    var id = key + '|' + W + 'x' + H + '|' + Math.round(cy) + '|' + (compact ? 1 : 0);
    if (STATIC_LAYERS[id]) return STATIC_LAYERS[id];
    var P = pal(key);
    var sc = 2;
    var c = document.createElement('canvas'); c.width = Math.ceil(W * sc); c.height = Math.ceil(H * sc);
    var g = c.getContext('2d'); g.scale(sc, sc);
    // 1) 베이스 라디얼 그라디언트
    var rg = g.createRadialGradient(W / 2, cy, 12, W / 2, cy, Math.max(W, H) * 0.78);
    rg.addColorStop(0, P.bg0); rg.addColorStop(0.5, P.bg1); rg.addColorStop(1, P.bg2);
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    // 2) X-RAY 장기 실루엣 고스트
    drawOrganGhost(g, key, 0, W, H, cy);
    // 3) 스캔라인 패턴
    g.save(); g.fillStyle = scanPattern(g); g.fillRect(0, 0, W, H); g.restore();
    // 4) 비그네트
    var vg = g.createRadialGradient(W / 2, cy, Math.min(W, H) * 0.30, W / 2, cy, Math.max(W, H) * 0.74);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.56)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    STATIC_LAYERS[id] = c; return c;
  }

  function drawBackdropV2(ctx, stageKey, t, W, H, opts) {
    opts = opts || {};
    var key = PAL[stageKey] ? stageKey : 'bronchus';
    var P = pal(key); t = t || 0;
    var cx = opts.cx == null ? W / 2 : opts.cx;
    var cy = opts.cy == null ? H * 0.44 : opts.cy;
    var compact = !!opts.compact;
    var region = opts.region || null;
    ctx.save();
    if (region) { ctx.beginPath(); ctx.rect(region.x, region.y, region.w, region.h); ctx.clip(); }
    // 정적 레이어 블릿 (그라디언트·장기 고스트·스캔라인·비그네트)
    ctx.drawImage(staticLayer(key, W, H, cy, compact), 0, 0, W, H);
    // 심박 펄스
    var beatPh = (t / P.beat) % 1;
    var beat = Math.pow(Math.max(0, Math.sin(beatPh * Math.PI)), 8);
    // 동적 레이어: 입체 혈관 터널 링 (원근) + 종주 케이블 + 혈류 펄스 — 가산 합성
    var N = compact ? 8 : 12;
    var flow = (t * 0.16) % 1;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < N; i++) {
      var z = ((i / N) + flow) % 1;
      var pz = z * z * (0.5 + z * 0.5);
      var rx = 26 + pz * (W * 1.42) * (1 + beat * 0.05);
      var ry = 18 + pz * (H * 0.78) * (1 + beat * 0.05);
      var a = (1 - z) * 0.85;
      if (a < 0.03) continue;
      ctx.strokeStyle = hexA(P.a, a * 0.28); ctx.lineWidth = 1.6 + (1 - z) * 4.4;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = hexA(P.b, a * 0.78); ctx.lineWidth = 1 + (1 - z) * 1.2;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
      // 연골 리브 눈금 (격 링마다 한 패스로)
      if (!compact && i % 2 === 0 && z < 0.72) {
        ctx.strokeStyle = hexA(P.b, a * 0.42); ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (var k = 0; k < 8; k++) {
          var ang = k / 8 * TAU + z * 0.8;
          var c0 = Math.cos(ang), s0 = Math.sin(ang);
          ctx.moveTo(cx + c0 * rx, cy + s0 * ry);
          ctx.lineTo(cx + c0 * (rx + 5 + (1 - z) * 14), cy + s0 * (ry + 4 + (1 - z) * 10));
        }
        ctx.stroke();
      }
    }
    // 종주 케이블 (한 패스)
    var cables = compact ? 7 : 12;
    ctx.strokeStyle = hexA(P.a, 0.11); ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (var c2 = 0; c2 < cables; c2++) {
      var ca = c2 / cables * TAU + Math.sin(t * 0.3 + c2) * 0.04;
      ctx.moveTo(cx + Math.cos(ca) * 26, cy + Math.sin(ca) * 18);
      ctx.lineTo(cx + Math.cos(ca) * W * 0.8, cy + Math.sin(ca) * H * 0.8);
    }
    ctx.stroke();
    // 혈류 펄스 점
    var beadN = compact ? 5 : 8;
    for (var bcnt = 0; bcnt < beadN; bcnt++) {
      var bz = ((bcnt / beadN) + (t * 0.22)) % 1;
      var ba = (bcnt * 2.399) % TAU;
      var bx = cx + Math.cos(ba) * (40 + bz * W * 0.62), by = cy + Math.sin(ba) * (28 + bz * H * 0.58);
      ctx.fillStyle = hexA(P.b, (1 - bz) * 0.9);
      ctx.beginPath(); ctx.arc(bx, by, 1.6 + bz * 4.4, 0, TAU); ctx.fill();
    }
    // 적/백혈구 보케 입자 (반투명 — 한 번의 가산 패스)
    var bokehN = compact ? 5 : 12;
    for (var p = 0; p < bokehN; p++) {
      var seed = p * 7.31 + 1.7;
      var pz2 = (pseudo(seed) + t * (0.025 + (p % 4) * 0.012)) % 1;
      var ang2 = pseudo(seed * 2.3) * TAU + t * 0.14;
      var rad = 0.12 + pz2 * 0.86;
      var px = cx + Math.cos(ang2) * rad * W * 0.72;
      var py = cy + Math.sin(ang2) * rad * H * 0.68;
      var ps = 3 + pz2 * pz2 * (compact ? 13 : 22);
      var pa = (0.30 + 0.5 * pseudo(seed * 3.1)) * (1 - pz2 * 0.45);
      if (p % 6 === 3) {
        ctx.fillStyle = 'rgba(170,225,255,' + (pa * 0.22) + ')'; ctx.beginPath(); ctx.arc(px, py, ps, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(190,240,255,' + (pa * 0.55) + ')'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(px, py, ps, 0, TAU); ctx.stroke();
        ctx.fillStyle = 'rgba(150,110,255,' + (pa * 0.45) + ')';
        ctx.beginPath(); ctx.arc(px + ps * 0.2, py - ps * 0.1, ps * 0.34, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(px - ps * 0.22, py + ps * 0.18, ps * 0.24, 0, TAU); ctx.fill();
      } else {
        ctx.fillStyle = hexA(P.rbc, pa * 0.42); ctx.beginPath(); ctx.ellipse(px, py, ps, ps * 0.66, ang2, 0, TAU); ctx.fill();
        ctx.strokeStyle = hexA('#ffd7dd', pa * 0.5); ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px, py, ps, ps * 0.66, ang2, 0, TAU); ctx.stroke();
        ctx.fillStyle = 'rgba(20,4,10,' + (pa * 0.5) + ')'; ctx.beginPath(); ctx.ellipse(px, py, ps * 0.52, ps * 0.3, ang2, 0, TAU); ctx.fill();
      }
    }
    ctx.restore(); // lighter
    // X-RAY 스캔 밴드
    var sy = compact ? (((t * 50) % (H + 60)) - 30) : (((t * 86) % (H + 140)) - 70);
    ctx.fillStyle = hexA(P.a, 0.05); ctx.fillRect(0, sy - 26, W, 52);
    ctx.fillStyle = hexA(P.a, 0.09); ctx.fillRect(0, sy - 8, W, 16);
    ctx.fillStyle = hexA(P.b, 0.32); ctx.fillRect(0, sy, W, 1.2);
    // 스캔 리드아웃 (배틀 배경일 때만)
    if (!compact && !region) {
      ctx.save();
      ctx.font = '900 8px "Noto Sans CJK KR",system-ui,sans-serif';
      ctx.fillStyle = hexA(P.b, 0.42); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('◈ ' + P.code, 14, H - 18);
      ctx.textAlign = 'right';
      ctx.fillText('PULSE ' + (60 + Math.round(beat * 14)) + ' BPM // SYNC ' + (90 + Math.round(Math.sin(t * 2) * 6)) + '%', W - 14, H - 18);
      ctx.restore();
    }
    if (!compact && !region) drawECGLine(ctx, 12, H - 44, W - 24, 16, t, { color: hexA(P.b, 0.32), speed: 0.8, amp: 7, lw: 1.2, step: 4 });
    if (region) {
      // 배틀: 아레나 하단 미세 리드아웃
      ctx.save();
      ctx.font = '900 8px "Noto Sans CJK KR",system-ui,sans-serif';
      ctx.fillStyle = hexA(P.b, 0.42); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('◈ ' + P.code, 20, region.y + region.h - 16);
      ctx.textAlign = 'right';
      ctx.fillText('PULSE ' + (60 + Math.round(beat * 14)) + ' BPM // SYNC ' + (90 + Math.round(Math.sin(t * 2) * 6)) + '%', W - 20, region.y + region.h - 16);
      ctx.restore();
    }
    ctx.restore();
  }

  // 아레나 내부 혈관 바닥층 (클립 내부에서 월드 앞에 깔림)
  function drawVesselFloor(ctx, A, stageKey, t) {
    var P = pal(stageKey);
    var cx = A.x + A.w / 2, cy = A.y + A.h * 0.5;
    ctx.save();
    // 중심 광원 + 가장자리 어둠 (그라디언트 캐시)
    var gk = stageKey + '|' + A.w + 'x' + A.h;
    var g = FLOOR_GRAD[gk];
    if (!g) {
      g = ctx.createRadialGradient(cx, cy, 20, cx, cy, A.w * 0.62);
      g.addColorStop(0, hexA(P.a, 0.07)); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.42)');
      FLOOR_GRAD[gk] = g;
    }
    ctx.fillStyle = g; ctx.fillRect(A.x, A.y, A.w, A.h);
    // 흘러가는 혈류 스트리크
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 7; i++) {
      var a = i / 7 * TAU + t * 0.08;
      var r0 = 40 + ((t * 70 + i * 61) % 230);
      ctx.strokeStyle = hexA(P.b, 0.12 * (1 - r0 / 270)); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.9); ctx.lineTo(cx + Math.cos(a) * (r0 + 26), cy + Math.sin(a) * (r0 + 26) * 0.9); ctx.stroke();
    }
    ctx.restore();
  }

  // 슬로모 잔상 터널 (CHAIN DETONATE 순간)
  function drawSlowmoTunnel(ctx, A, t, k) {
    var cx = A.x + A.w / 2, cy = A.y + A.h * 0.46;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    var seed = Math.floor(t * 26);
    // 스트리크 2패스 (한 패스에 전부)
    for (var pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass === 0 ? 'rgba(160,230,255,' + (0.15 * k) + ')' : 'rgba(236,253,255,' + (0.22 * k) + ')';
      ctx.lineWidth = pass === 0 ? 1.4 : 2.0;
      ctx.beginPath();
      for (var i = pass; i < 18; i += 2) {
        var a = pseudo(seed + i * 1.31) * TAU;
        var r0 = 50 + pseudo(seed * 1.7 + i * 2.1) * 150;
        var r1 = r0 + 90 + pseudo(seed + i * 3.7) * 120;
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      }
      ctx.stroke();
    }
    for (var r = 0; r < 2; r++) {
      var rr2 = 60 + ((t * 220 + r * 110) % 280);
      ctx.strokeStyle = 'rgba(236,253,255,' + (0.12 * k * (1 - rr2 / 340)) + ')'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, rr2, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 아레나 프레임 v2 (네온 림 라이트)
  function drawArenaFrameV2(ctx, A, stageKey, t, flash, flashColor) {
    S.drawArenaFrame(ctx, A, stageKey, t, flash, flashColor);
    var P = pal(stageKey);
    var beat = Math.pow(Math.max(0, Math.sin(((t || 0) / P.beat) % 1 * Math.PI)), 6);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    rr(ctx, A.x, A.y, A.w, A.h, 16);
    ctx.strokeStyle = hexA(P.a, 0.20 + beat * 0.26); ctx.lineWidth = 7 + beat * 4; ctx.stroke();
    ctx.strokeStyle = hexA(P.b, 0.65 + beat * 0.3); ctx.lineWidth = 1.6; ctx.stroke();
    // 맥박이 도는 네온 점
    var seg = 22;
    var per = (A.w + A.h) * 2;
    for (var i = 0; i < 3; i++) {
      var u = (((t || 0) * 0.30 + i / 3) % 1) * per;
      var px, py;
      if (u < A.w) { px = A.x + u; py = A.y; }
      else if (u < A.w + A.h) { px = A.x + A.w; py = A.y + (u - A.w); }
      else if (u < A.w * 2 + A.h) { px = A.x + A.w - (u - A.w - A.h); py = A.y + A.h; }
      else { px = A.x; py = A.y + A.h - (u - A.w * 2 - A.h); }
      drawGlow(ctx, px, py, 16, P.b, 0.85);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 연쇄 아크 번개
  function drawArcLightning(ctx, x1, y1, x2, y2, colorHex, seed, alpha, width) {
    if (alpha <= 0.01) return;
    var dx = x2 - x1, dy = y2 - y1;
    var L = Math.sqrt(dx * dx + dy * dy); if (L < 2) return;
    var nx = -dy / L, ny = dx / L;
    var N = Math.max(5, Math.min(16, Math.floor(L / 16)));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var passes = [
      { c: colorHex, w: (width || 3) * 3.4, a: 0.30 * alpha },
      { c: colorHex, w: (width || 3), a: 0.95 * alpha },
      { c: '#ffffff', w: Math.max(1, (width || 3) * 0.42), a: 0.95 * alpha }
    ];
    for (var p = 0; p < passes.length; p++) {
      var ps = passes[p];
      ctx.strokeStyle = hexA(ps.c, ps.a); ctx.lineWidth = ps.w;
      ctx.beginPath(); ctx.moveTo(x1, y1);
      for (var i = 1; i < N; i++) {
        var u = i / N;
        var off = (pseudo(seed * 3.7 + i * 5.3 + p * 0.7) - 0.5) * 2 * Math.min(26, L * 0.16);
        var taper = Math.sin(u * Math.PI);
        ctx.lineTo(x1 + dx * u + nx * off * taper, y1 + dy * u + ny * off * taper);
      }
      ctx.lineTo(x2, y2); ctx.stroke();
    }
    // 끝점 스파크
    drawGlow(ctx, x2, y2, 16 + 12 * alpha, colorHex, 0.75 * alpha);
    ctx.restore();
  }

  // ---------------------------------------------------------------- 대시 잔상 리본
  function drawDashRibbon(ctx, p, t) {
    var tr = p.trail; if (!tr || tr.length < 2) return;
    var C = COLORS[p.color];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    var n = tr.length;
    for (var i = 1; i < n; i++) {
      var a = i / n;
      var life = clamp(tr[i].life / 0.15, 0, 1);
      ctx.strokeStyle = hexA(C.hex, 0.42 * a * life); ctx.lineWidth = 2 + a * 11 * life; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(tr[i - 1].x, tr[i - 1].y); ctx.lineTo(tr[i].x, tr[i].y); ctx.stroke();
      ctx.strokeStyle = hexA('#ffffff', 0.35 * a * life); ctx.lineWidth = 1 + a * 2.4 * life;
      ctx.beginPath(); ctx.moveTo(tr[i - 1].x, tr[i - 1].y); ctx.lineTo(tr[i].x, tr[i].y); ctx.stroke();
    }
    // 마지막 점 글로우
    var last = tr[n - 1];
    drawGlow(ctx, last.x, last.y, 24, C.hex, 0.55 * clamp(last.life / 0.15, 0, 1));
    ctx.restore();
  }

  // ---------------------------------------------------------------- 실시간 ECG
  function ecgWave(p) {
    p = ((p % 1) + 1) % 1;
    var v = 0;
    // P wave
    v += 0.13 * Math.exp(-Math.pow((p - 0.12) / 0.032, 2));
    // Q dip
    v -= 0.13 * Math.exp(-Math.pow((p - 0.225) / 0.011, 2));
    // R spike
    v += 1.0 * Math.exp(-Math.pow((p - 0.25) / 0.010, 2));
    // S dip
    v -= 0.34 * Math.exp(-Math.pow((p - 0.275) / 0.012, 2));
    // T wave
    v += 0.28 * Math.exp(-Math.pow((p - 0.44) / 0.055, 2));
    return v;
  }
  function drawECGLine(ctx, x, y, w, h, t, opts) {
    opts = opts || {};
    var color = opts.color || '#a8ff2d';
    var bpm = opts.bpm || 72;
    var amp = opts.amp == null ? h * 0.78 : opts.amp;
    var flat = opts.flat || 0, spike = opts.spike || 0;
    var mid = y + h / 2;
    var beats = opts.beats || 2;
    ctx.save();
    ctx.globalCompositeOperation = opts.additive === false ? 'source-over' : 'lighter';
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    var pts = [];
    var speed = bpm / 60;
    var step = opts.step || 2.4;
    for (var px = 0; px <= w; px += step) {
      var p = (px / w) * beats - t * speed * (opts.speed || 1) + (opts.phase || 0);
      var v = ecgWave(p);
      if (flat > 0) {
        var noise = (pseudo(Math.floor((px + t * 120) / 2.2)) - 0.5) * 0.25;
        v = v * (1 - flat) + noise * flat * 0.35;
      }
      if (spike > 0) v += (pseudo(px * 3.3 + Math.floor(t * 40) * 7.1) - 0.5) * 0.5 * spike;
      pts.push([x + px, mid - v * amp]);
    }
    // glow pass
    var passes = opts.additive === false ? [1] : [0.26, 0.9];
    for (var q = 0; q < passes.length; q++) {
      ctx.strokeStyle = hexA(color, passes[q]); ctx.lineWidth = q === 0 ? (opts.lw || 1.4) * 3.4 : (opts.lw || 1.4);
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) { if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); }
      ctx.stroke();
    }
    // 끝점 점
    var lp = pts[pts.length - 1];
    if (lp) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lp[0], lp[1], (opts.lw || 1.4) + 0.5, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function drawECG(ctx, w, h, t, opts) {
    opts = opts || {};
    var color = opts.color || '#a8ff2d';
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    // 배경 + 그리드
    ctx.fillStyle = opts.bg || '#04121a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = hexA(color, 0.12); ctx.lineWidth = 0.6;
    for (var gx = 0; gx < w; gx += 8) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (var gy = 0; gy < h; gy += 8) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
    drawECGLine(ctx, 0, 0, w, h, t, { color: color, bpm: opts.bpm || 72, amp: h * 0.40, lw: 1.2, flat: opts.flat || 0, spike: opts.spike || 0, beats: 2 });
    ctx.restore();
  }

  // ---------------------------------------------------------------- 초상화 프레임 + 캐릭터 버스트
  function faceCtl(em) {
    var T = {
      calm: { brow: 0, mouth: 'small', eye: 1, look: 0, tear: 0, blush: 0.2 },
      worried: { brow: 0.9, mouth: 'frown', eye: 0.96, look: -0.2, tear: 0, blush: 0.25 },
      scared: { brow: 1.2, mouth: 'open', eye: 1.14, look: 0, tear: 0, blush: 0.1 },
      brave: { brow: -0.35, mouth: 'grit', eye: 0.98, look: 0.25, tear: 0, blush: 0.3 },
      smile: { brow: 0.25, mouth: 'smile', eye: 0.82, look: 0, tear: 0, blush: 0.35 },
      determined: { brow: -1.0, mouth: 'flat', eye: 0.94, look: 0.2, tear: 0, blush: 0.15 },
      tense: { brow: -0.7, mouth: 'flat', eye: 0.9, look: 0.15, tear: 0, blush: 0.1 },
      alert: { brow: -0.5, mouth: 'small', eye: 1.08, look: 0.25, tear: 0, blush: 0.1 },
      warm: { brow: 0.3, mouth: 'smile', eye: 0.8, look: 0, tear: 0, blush: 0.4 },
      confused: { brow: 0.5, mouth: 'small', eye: 0.94, look: -0.35, tear: 0, blush: 0.15 },
      tearful: { brow: 0.95, mouth: 'frown', eye: 1.02, look: 0, tear: 1, blush: 0.35 },
      error: { brow: -0.3, mouth: 'flat', eye: 1.25, look: 0, tear: 0, blush: 0 }
    };
    return T[em] || T.calm;
  }
  function drawMouth(ctx, x, y, type, col, sc) {
    ctx.save(); ctx.strokeStyle = col || INK; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
    if (type === 'smile') { ctx.beginPath(); ctx.moveTo(x - 4.5, y - 0.5); ctx.quadraticCurveTo(x, y + 4.2, x + 4.5, y - 0.5); ctx.stroke(); }
    else if (type === 'frown') { ctx.beginPath(); ctx.moveTo(x - 4, y + 2); ctx.quadraticCurveTo(x, y - 2.4, x + 4, y + 2); ctx.stroke(); }
    else if (type === 'flat') { ctx.beginPath(); ctx.moveTo(x - 4, y + 1); ctx.lineTo(x + 4, y + 1); ctx.stroke(); }
    else if (type === 'small') { ctx.beginPath(); ctx.moveTo(x - 2.6, y + 1); ctx.quadraticCurveTo(x, y + 2.6, x + 2.6, y + 1); ctx.stroke(); }
    else if (type === 'open') { ctx.fillStyle = col || INK; ctx.beginPath(); ctx.ellipse(x, y + 1.6, 2.8, 3.2, 0, 0, TAU); ctx.fill(); }
    else if (type === 'grit') {
      ctx.fillStyle = '#ffffff'; rr(ctx, x - 4.4, y - 1.2, 8.8, 4.4, 1.4); ctx.fill(); ctx.strokeStyle = col || INK; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - 1); ctx.lineTo(x, y + 3); ctx.stroke();
    }
    ctx.restore();
  }
  function drawEye(ctx, x, y, rx, ry, ctl, pupilCol, lashCol, glowCol) {
    ctx.save();
    if (ctl.eye < 0.86) {
      // 웃는 눈(호선)
      ctx.strokeStyle = lashCol || INK; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - rx, y + 1); ctx.quadraticCurveTo(x, y - ry * 1.5, x + rx, y + 1); ctx.stroke();
      ctx.restore(); return;
    }
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry * ctl.eye, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = lashCol || INK; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = pupilCol || INK;
    ctx.beginPath(); ctx.arc(x + ctl.look * rx * 0.5, y, Math.min(rx, ry) * 0.58, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x - rx * 0.3 + ctl.look * rx * 0.4, y - ry * 0.35, Math.max(0.8, rx * 0.26), 0, TAU); ctx.fill();
    if (glowCol) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hexA(glowCol, 0.5); ctx.beginPath(); ctx.arc(x + ctl.look * rx * 0.5, y, rx * 0.4, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function drawBrows(ctx, x1, x2, y, ctl, col, w) {
    ctx.save(); ctx.strokeStyle = col || INK; ctx.lineWidth = w || 2; ctx.lineCap = 'round';
    var b = ctl.brow;
    ctx.beginPath(); ctx.moveTo(x1 - 3.4, y - b * 1.6); ctx.lineTo(x1 + 3.4, y + b * 1.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2 + 3.4, y - b * 1.6); ctx.lineTo(x2 - 3.4, y + b * 1.4); ctx.stroke();
    ctx.restore();
  }

  // --- 닥터 볼트 버스트
  function voltBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    // 가운 어깨
    ctx.save();
    ctx.beginPath(); ctx.moveTo(10, 104); ctx.lineTo(16, 82); ctx.quadraticCurveTo(26, 70, 40, 68); ctx.lineTo(60, 68); ctx.quadraticCurveTo(74, 70, 84, 82); ctx.lineTo(90, 104); ctx.closePath();
    ctx.fillStyle = '#dff4fa'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 가운 해칭
    ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(5,9,13,.22)'; ctx.lineWidth = 1;
    for (var h = 0; h < 110; h += 5) { ctx.beginPath(); ctx.moveTo(h, 68); ctx.lineTo(h + 18, 104); ctx.stroke(); }
    ctx.restore();
    // 안쪽 셔츠 + 깃
    poly(ctx, [[42, 68], [58, 68], [50, 88]]); ctx.fillStyle = '#0d2b38'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = acc; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(42, 68); ctx.lineTo(50, 88); ctx.lineTo(58, 68); ctx.stroke();
    // 청진기
    ctx.strokeStyle = '#63f0ff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(50, 66, 12, 0.18, Math.PI - 0.18); ctx.stroke();
    ctx.fillStyle = '#a9f1ff'; ctx.beginPath(); ctx.arc(63, 79, 2.6, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
    // 목
    ctx.fillStyle = '#e3f0f5'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8; rr(ctx, 45.5, 58, 9, 12, 2); ctx.fill(); ctx.stroke();
    // 머리
    ctx.save();
    ctx.beginPath(); ctx.ellipse(50, 44, 14.5, 16.5, 0, 0, TAU);
    ctx.fillStyle = '#eef9fd'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 머리카락 (청백 스파이크)
    poly(ctx, [[35, 42], [31, 28], [39, 31], [42, 20], [50, 27], [56, 19], [60, 29], [69, 24], [65, 42], [61, 33], [50, 29], [39, 34]]);
    ctx.fillStyle = '#d8f1ff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.stroke();
    ctx.strokeStyle = acc; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(43, 25); ctx.lineTo(48, 29); ctx.moveTo(56, 24); ctx.lineTo(59, 30); ctx.stroke();
    // 이마 반사경
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(50, 34.5, 2.4, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
    // 눈썹
    drawBrows(ctx, 42.5, 57.5, 40.4, c, '#20333e', 1.8);
    // 왕둥근 안경 렌즈 2개
    for (var k = 0; k < 2; k++) {
      var lx = k === 0 ? 42.6 : 57.4;
      ctx.fillStyle = 'rgba(8,32,44,.9)'; ctx.beginPath(); ctx.arc(lx, 46.6, 6.1, 0, TAU); ctx.fill();
      ctx.strokeStyle = acc; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(lx, 46.6, 6.1, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(236,253,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(lx, 46.6, 4.4, -2.5, -1.5); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lx - 2, 44.8, 1.1, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = acc; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(48.7, 46.4); ctx.lineTo(51.3, 46.4); ctx.stroke();
    // 입
    drawMouth(ctx, 50, 57.4, c.mouth, INK);
    ctx.restore();
  }

  // --- AI 간호사 펄스 버스트
  function pulseBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    var eyeCol = em === 'alert' ? '#ffd24a' : em === 'error' ? '#ff5d73' : em === 'warm' ? '#ffb3d0' : acc;
    // 홀로그램 어깨
    ctx.save();
    ctx.beginPath(); ctx.moveTo(13, 104); ctx.lineTo(18, 82); ctx.quadraticCurveTo(28, 71, 41, 69); ctx.lineTo(59, 69); ctx.quadraticCurveTo(72, 71, 82, 82); ctx.lineTo(87, 104); ctx.closePath();
    ctx.fillStyle = hexA(acc, 0.16); ctx.fill(); ctx.strokeStyle = hexA(acc, 0.9); ctx.lineWidth = 1.6; ctx.stroke();
    // 간호사 십자 엠블럼
    ctx.fillStyle = 'rgba(6,20,26,.8)'; ctx.beginPath(); ctx.arc(50, 86, 5.2, 0, TAU); ctx.fill(); ctx.strokeStyle = acc; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = acc; ctx.fillRect(48.9, 83.2, 2.2, 5.6); ctx.fillRect(47.2, 84.9, 5.6, 2.2);
    ctx.restore();
    // 궤도 링
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hexA(acc, 0.5); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(50, 80, 30, 7, Math.sin(t * 0.7) * 0.15, 0, TAU); ctx.stroke(); ctx.restore();
    // 목(홀로그램)
    ctx.fillStyle = hexA(acc, 0.22); rr(ctx, 46.5, 58, 7, 11, 2); ctx.fill(); ctx.strokeStyle = hexA(acc, 0.8); ctx.lineWidth = 1.2; ctx.stroke();
    // 머리
    ctx.save();
    ctx.beginPath(); ctx.ellipse(50, 44, 13, 15, 0, 0, TAU);
    ctx.fillStyle = 'rgba(8,34,42,.92)'; ctx.fill(); ctx.strokeStyle = hexA(acc, 0.95); ctx.lineWidth = 2; ctx.stroke();
    // 홀로그램 단발(반투명)
    ctx.beginPath(); ctx.moveTo(35, 42); ctx.quadraticCurveTo(29, 58, 35, 64); ctx.lineTo(37, 44);
    ctx.quadraticCurveTo(38, 28, 50, 23); ctx.quadraticCurveTo(62, 28, 63, 44); ctx.lineTo(65, 64); ctx.quadraticCurveTo(71, 58, 65, 42); ctx.closePath();
    ctx.fillStyle = hexA(acc, 0.28); ctx.fill(); ctx.strokeStyle = hexA(acc, 0.85); ctx.lineWidth = 1.2; ctx.stroke();
    // 간호사 캡 + 십자
    rr(ctx, 39, 16.5, 22, 8.5, 3); ctx.fillStyle = '#ecfdff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = acc; ctx.fillRect(49, 18.6, 2, 4.4); ctx.fillRect(47.8, 19.8, 4.4, 2);
    // 바이저 밴드 (눈 대신 스크롤 파형)
    rr(ctx, 36.5, 39.5, 27, 10, 3.4); ctx.fillStyle = '#031018'; ctx.fill(); ctx.strokeStyle = hexA(acc, 0.9); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.save(); ctx.beginPath(); rr(ctx, 37.5, 40.5, 25, 8, 3); ctx.clip();
    ctx.strokeStyle = eyeCol; ctx.lineWidth = 1.1; ctx.beginPath();
    for (var i = 0; i <= 25; i += 1.5) {
      var p = (i / 25) - t * 1.4;
      var v = ecgWave(p) * 2.6;
      var px = 37.5 + i, py = 44.6 - v;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
    // 눈 광점 (바이저 위)
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = eyeCol;
    ctx.beginPath(); ctx.arc(44, 44.8, 1.7, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(56, 44.8, 1.7, 0, TAU); ctx.fill(); ctx.restore();
    // 입
    drawMouth(ctx, 50, 56.6, c.mouth, hexA(acc, 0.95));
    // 볼 글리치 픽셀
    ctx.fillStyle = hexA(acc, 0.55); ctx.fillRect(68 + Math.sin(t * 4) * 1.5, 52, 2, 2); ctx.fillRect(30, 34 + Math.cos(t * 3) * 2, 1.8, 1.8);
    ctx.restore();
  }

  // --- 환자 공통 헬퍼: 얼굴/목/어깨
  function patientFrame(ctx, opt) {
    // opt: {skin, gown, accent, hair}
    ctx.save();
    ctx.beginPath(); ctx.moveTo(13, 104); ctx.lineTo(18, 82); ctx.quadraticCurveTo(28, 71, 41, 69); ctx.lineTo(59, 69); ctx.quadraticCurveTo(72, 71, 82, 82); ctx.lineTo(87, 104); ctx.closePath();
    ctx.fillStyle = opt.gown; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = opt.accent; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(41, 69); ctx.lineTo(50, 78); ctx.lineTo(59, 69); ctx.stroke();
    ctx.restore();
    // 목
    ctx.fillStyle = opt.skin; ctx.strokeStyle = INK; ctx.lineWidth = 1.8; rr(ctx, 46, 58, 8, 12, 2); ctx.fill(); ctx.stroke();
  }

  // --- 이도윤 (11)
  function doyoonBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    patientFrame(ctx, { skin: '#ffe4d2', gown: '#cdeef7', accent: acc });
    // 머리
    ctx.save();
    ctx.beginPath(); ctx.arc(50, 45, 17, 0, TAU); ctx.fillStyle = '#ffe4d2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 귀
    ctx.fillStyle = '#ffd6c0'; ctx.beginPath(); ctx.arc(33.4, 47, 3, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(66.6, 47, 3, 0, TAU); ctx.fill(); ctx.stroke();
    // 머리카락(검은 삐죽)
    poly(ctx, [[33, 46], [30, 33], [37, 36], [38, 25], [45, 31], [49, 21], [54, 29], [60, 23], [62, 34], [69, 30], [66, 46], [61, 36], [50, 31], [39, 37]]);
    ctx.fillStyle = '#151d29'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.stroke();
    ctx.strokeStyle = 'rgba(120,180,220,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(44, 28); ctx.lineTo(49, 26); ctx.stroke();
    // 눈썹
    drawBrows(ctx, 42, 58, 41, c, INK, 1.8);
    // 큰 눈
    drawEye(ctx, 43, 47, 3.4, 3.8, c, '#1a2433');
    drawEye(ctx, 57, 47, 3.4, 3.8, c, '#1a2433');
    // 볼 홍조
    ctx.fillStyle = hexA('#ff8fa3', c.blush); ctx.beginPath(); ctx.ellipse(39.5, 53.4, 3, 1.8, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(60.5, 53.4, 3, 1.8, 0, 0, TAU); ctx.fill();
    // 입
    drawMouth(ctx, 50, 56.6, c.mouth, INK);
    // 산소 캐뉼라 (청록 튜브 + 코줄)
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hexA('#56d6ff', 0.85); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(34.5, 48); ctx.quadraticCurveTo(40, 56.5, 47.5, 53.2); ctx.moveTo(65.5, 48); ctx.quadraticCurveTo(60, 56.5, 52.5, 53.2); ctx.stroke();
    ctx.fillStyle = hexA('#a9f1ff', 0.9); ctx.beginPath(); ctx.arc(48.4, 53.6, 1.1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(51.6, 53.6, 1.1, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // --- 박서연 (47)
  function seoyeonBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    patientFrame(ctx, { skin: '#ffe0cc', gown: '#5a1a28', accent: '#ffd7de' });
    // 흰 속옷 V
    poly(ctx, [[44, 69], [56, 69], [50, 82]]); ctx.fillStyle = '#f2e6e0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    // 병원 배지
    rr(ctx, 64, 84, 9, 6, 1.5); ctx.fillStyle = '#ecfdff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#ff2f55'; ctx.fillRect(65, 85, 7, 1.4);
    // 머리카락 뒤(어깨까지)
    ctx.save();
    ctx.beginPath(); ctx.moveTo(30, 42); ctx.quadraticCurveTo(26, 66, 32, 74); ctx.lineTo(41, 72); ctx.lineTo(38, 46);
    ctx.quadraticCurveTo(39, 28, 50, 24); ctx.quadraticCurveTo(61, 28, 62, 46); ctx.lineTo(59, 72); ctx.lineTo(68, 74); ctx.quadraticCurveTo(74, 66, 70, 42); ctx.closePath();
    ctx.fillStyle = '#2a1a22'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.stroke();
    // 얼굴 타원
    ctx.beginPath(); ctx.ellipse(50, 45, 14.5, 16.5, 0, 0, TAU); ctx.fillStyle = '#ffe0cc'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.1; ctx.stroke();
    // 앞머리 가르마
    ctx.beginPath(); ctx.moveTo(36, 42); ctx.quadraticCurveTo(38, 28, 50, 26); ctx.quadraticCurveTo(56, 30, 54, 36); ctx.quadraticCurveTo(46, 32, 40, 42); ctx.closePath();
    ctx.fillStyle = '#2a1a22'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,170,190,.35)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(44, 31); ctx.quadraticCurveTo(52, 30, 58, 40); ctx.stroke();
    // 눈썹·눈
    drawBrows(ctx, 41.6, 58.4, 40.6, c, '#3a2228', 1.7);
    drawEye(ctx, 43, 47, 3.1, 3.3, c, '#2a1a22');
    drawEye(ctx, 57, 47, 3.1, 3.3, c, '#2a1a22');
    // 피곤한 눈밑 선
    ctx.strokeStyle = 'rgba(120,80,80,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(40, 51.4); ctx.lineTo(45.6, 51.4); ctx.moveTo(54.4, 51.4); ctx.lineTo(60, 51.4); ctx.stroke();
    ctx.fillStyle = hexA('#ff8fa3', c.blush); ctx.beginPath(); ctx.ellipse(40, 54, 2.8, 1.6, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(60, 54, 2.8, 1.6, 0, 0, TAU); ctx.fill();
    drawMouth(ctx, 50, 56.6, c.mouth, '#5a1a28');
    if (c.tear) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(140,220,255,.8)'; ctx.beginPath(); ctx.ellipse(41.5, 51.5, 1.2, 2.6, 0.2, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  // --- 최민재 (63)
  function minjaeBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    patientFrame(ctx, { skin: '#f2d8c4', gown: '#34434f', accent: acc });
    // 셔츠 + 넥타이
    poly(ctx, [[44, 69], [56, 69], [53, 92], [47, 92]]); ctx.fillStyle = '#dfe9f0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    poly(ctx, [[49, 70], [51, 70], [52, 92], [50, 95], [48, 92]]); ctx.fillStyle = hexA(acc, 0.9); ctx.fill(); ctx.stroke();
    // 얼굴
    ctx.save();
    ctx.beginPath(); ctx.ellipse(50, 45, 15, 17, 0, 0, TAU); ctx.fillStyle = '#f2d8c4'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.1; ctx.stroke();
    // 회색 뒤머리
    ctx.beginPath(); ctx.moveTo(35, 42); ctx.quadraticCurveTo(33, 26, 50, 23); ctx.quadraticCurveTo(67, 26, 65, 42); ctx.quadraticCurveTo(60, 32, 50, 30); ctx.quadraticCurveTo(40, 32, 35, 42); ctx.closePath();
    ctx.fillStyle = '#cfd8e0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    // 이마 주름
    ctx.strokeStyle = 'rgba(120,90,70,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(43, 35); ctx.quadraticCurveTo(50, 33.6, 57, 35); ctx.moveTo(44.5, 38); ctx.quadraticCurveTo(50, 37, 55.5, 38); ctx.stroke();
    // 사각 안경
    for (var k = 0; k < 2; k++) {
      var lx = k === 0 ? 37.5 : 52.5;
      rr(ctx, lx, 42.4, 10, 7.4, 1.6); ctx.fillStyle = 'rgba(10,34,52,.55)'; ctx.fill(); ctx.strokeStyle = acc; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = 'rgba(236,253,255,.6)'; ctx.fillRect(lx + 1.4, 43.6, 3, 1);
    }
    ctx.strokeStyle = acc; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(47.5, 46); ctx.lineTo(52.5, 46); ctx.stroke();
    // 눈 (안경 뒤)
    ctx.fillStyle = '#1a2430';
    ctx.beginPath(); ctx.arc(42.6 + c.look * 1.2, 46.4, 1.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(57.4 + c.look * 1.2, 46.4, 1.5, 0, TAU); ctx.fill();
    // 흰 눈썹
    drawBrows(ctx, 41.6, 58.4, 39.6, c, '#aeb9c4', 2.2);
    // 입·수염 자국
    drawMouth(ctx, 50, 57.4, c.mouth, '#4a3a30');
    ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(45, 61.4); ctx.lineTo(55, 61.4); ctx.stroke();
    // 혼란 글리치 픽셀
    if (em === 'confused' || em === 'error') {
      ctx.fillStyle = hexA(acc, 0.6); var ph = Math.floor(t * 8) % 4;
      ctx.fillRect(60 + ph * 2, 30, 3, 3); ctx.fillRect(36 - ph, 52, 2.4, 2.4);
    }
    ctx.restore();
  }

  // --- 노아 (7)
  function noaBust(ctx, em, t, acc) {
    var c = faceCtl(em);
    patientFrame(ctx, { skin: '#ffe6d8', gown: '#fff0c8', accent: acc });
    // 별 무늬
    ctx.fillStyle = hexA(acc, 0.9); ctx.font = '900 6px system-ui,sans-serif';
    ctx.fillText('★', 24, 92); ctx.fillText('★', 72, 94); ctx.fillText('★', 30, 100);
    // 머리
    ctx.save();
    ctx.beginPath(); ctx.arc(50, 46, 18, 0, TAU); ctx.fillStyle = '#ffe6d8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 양갈래 번 + 리본
    ctx.fillStyle = '#2a1a2e'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(30, 33, 7, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(70, 33, 7, 0, TAU); ctx.fill(); ctx.stroke();
    // 앞머리 보브
    ctx.beginPath(); ctx.arc(50, 44, 18.4, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(56, 34, 50, 35); ctx.quadraticCurveTo(44, 34, 31.8, 44);
    ctx.fillStyle = '#2a1a2e'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.stroke();
    // 노란 리본
    ctx.fillStyle = acc; poly(ctx, [[24, 29], [19, 25], [19, 33]]); ctx.fill(); ctx.stroke(); poly(ctx, [[76, 29], [81, 25], [81, 33]]); ctx.fill(); ctx.stroke();
    // 반창고 (왼볼)
    ctx.save(); ctx.translate(37.8, 53.6); ctx.rotate(-0.4); ctx.fillStyle = '#f0dcc0'; ctx.strokeStyle = INK; ctx.lineWidth = 1; rr(ctx, -3.6, -1.6, 7.2, 3.2, 1.2); ctx.fill(); ctx.stroke(); ctx.restore();
    // 큰 눈
    drawEye(ctx, 42.6, 47.4, 3.9, 4.4, c, '#231b33');
    drawEye(ctx, 57.4, 47.4, 3.9, 4.4, c, '#231b33');
    // 반짝 별 (눈 속)
    if (c.eye >= 0.86) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(43.6, 45.6, 1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(58.4, 45.6, 1, 0, TAU); ctx.fill(); }
    drawBrows(ctx, 42, 58, 41.2, c, '#3a2430', 1.6);
    ctx.fillStyle = hexA('#ff8fa3', c.blush + 0.1); ctx.beginPath(); ctx.ellipse(39.4, 54.4, 3, 1.8, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(60.6, 54.4, 3, 1.8, 0, 0, TAU); ctx.fill();
    drawMouth(ctx, 50, 57, c.mouth, '#4a2430');
    ctx.restore();
  }

  // --- 아비소스 제로 (결정 가면)
  function abyssBust(ctx, em, t, acc) {
    var ci = Math.floor(t * 1.2) % 3, C = COLORS[ci];
    S.drawBoss(ctx, 50, 54, 'abyss', { t: t, r: 26, phase: 2, beat: 0.5, valveOpen: 0.5, colorIdx: ci });
  }

  function drawPortrait(ctx, who, emotion, t, size, opts) {
    opts = opts || {};
    t = t || 0;
    var ACC = { volt: '#22e0ff', pulse: '#7df9d0', doyoon: '#a8ff2d', seoyeon: '#ff5c7a', minjae: '#8ad6ff', noa: '#ffe066', abyss: '#b39bff' };
    var acc = opts.accent || ACC[who] || '#22e0ff';
    var em = emotion || 'calm';
    var s = size / 100;
    ctx.save();
    ctx.translate(opts.x || 0, opts.y || 0); ctx.scale(s, s);
    rr(ctx, 0, 0, 100, 100, opts.radius == null ? 15 : opts.radius);
    ctx.save(); ctx.clip();
    // 배경
    ctx.fillStyle = '#061520'; ctx.fillRect(0, 0, 100, 100);
    var g = ctx.createRadialGradient(50, 42, 4, 50, 50, 72);
    g.addColorStop(0, hexA(acc, 0.30)); g.addColorStop(0.55, hexA(acc, 0.08)); g.addColorStop(1, 'rgba(4,14,20,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100);
    // 홀로그램 그리드
    ctx.strokeStyle = hexA(acc, 0.12); ctx.lineWidth = 0.8;
    for (var gx = 8; gx < 100; gx += 14) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 100); ctx.stroke(); }
    for (var gy = 8; gy < 100; gy += 14) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(100, gy); ctx.stroke(); }
    // 펄스 링
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var pu = 0.5 + 0.5 * Math.sin(t * 3.2 + (who.length));
    ctx.fillStyle = hexA(acc, 0.10 + pu * 0.06); ctx.beginPath(); ctx.arc(50, 44, 33 + pu * 3, 0, TAU); ctx.fill();
    ctx.strokeStyle = hexA(acc, 0.30 + pu * 0.2); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(50, 44, 40 + pu * 2, 0, TAU); ctx.stroke();
    ctx.restore();
    // 버스트
    if (who === 'volt') voltBust(ctx, em, t, acc);
    else if (who === 'pulse') pulseBust(ctx, em, t, acc);
    else if (who === 'doyoon') doyoonBust(ctx, em, t, acc);
    else if (who === 'seoyeon') seoyeonBust(ctx, em, t, acc);
    else if (who === 'minjae') minjaeBust(ctx, em, t, acc);
    else if (who === 'noa') noaBust(ctx, em, t, acc);
    else if (who === 'abyss') abyssBust(ctx, em, t, acc);
    // 네온 림 라이트 (왼쪽 위)
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = hexA(acc, 0.55); ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(50, 45, 27, -Math.PI * 0.86, -Math.PI * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 80); ctx.quadraticCurveTo(28, 68, 42, 67); ctx.stroke();
    ctx.restore();
    // 스캔라인
    ctx.fillStyle = 'rgba(2,8,12,.16)';
    for (var ly = (t * 12) % 4; ly < 100; ly += 4) ctx.fillRect(0, ly, 100, 1.1);
    // 펄스/오류 글리치 슬라이스
    if (who === 'pulse' || em === 'error') {
      var ph = Math.floor(t * 9) % 5;
      ctx.fillStyle = hexA(acc, 0.22); ctx.fillRect(0, 8 + ph * 14, 100, 2.2);
      ctx.fillStyle = 'rgba(255,47,85,.25)'; ctx.fillRect(4, 30 + (ph % 2) * 10, 10, 1.6);
    }
    ctx.restore(); // clip
    // 프레임
    rr(ctx, 0.9, 0.9, 98.2, 98.2, 14.5); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    rr(ctx, 2.4, 2.4, 95.2, 95.2, 13.5); ctx.strokeStyle = hexA(acc, 0.85); ctx.lineWidth = 1.1; ctx.stroke();
    // 모서리 브래킷
    ctx.strokeStyle = acc; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    var cs = [[3, 3, 1, 1], [97, 3, -1, 1], [3, 97, 1, -1], [97, 97, -1, -1]];
    for (var k = 0; k < 4; k++) {
      var cc = cs[k];
      ctx.beginPath(); ctx.moveTo(cc[0] + 10 * cc[2], cc[1]); ctx.lineTo(cc[0], cc[1]); ctx.lineTo(cc[0], cc[1] + 10 * cc[3]); ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 장기 홀로그램 (스토리 씬 우측)
  function drawOrganHolo(ctx, stageIdx, x, y, size, t) {
    var s = size / 100;
    var cols = ['#8dffb0', '#ff7b93', '#b39bff', '#ffe066'];
    var col = cols[stageIdx] || '#56d6ff';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.globalCompositeOperation = 'lighter';
    // 회전 홀로그램 베이스 링
    ctx.strokeStyle = hexA(col, 0.55); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 28, 30, 9, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = hexA(col, 0.28); ctx.beginPath(); ctx.ellipse(0, 28, 38, 12, 0, 0, TAU); ctx.stroke();
    // 스캔 빔
    var sy = ((t * 30) % 70) - 35;
    ctx.fillStyle = hexA(col, 0.14); ctx.fillRect(-32, sy, 64, 2);
    // 장기 라인
    ctx.strokeStyle = hexA(col, 0.9); ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    var pu = 0.8 + 0.2 * Math.sin(t * 4 + stageIdx);
    ctx.save(); ctx.scale(pu, pu);
    if (stageIdx === 0) {
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 2); ctx.moveTo(0, -22); ctx.quadraticCurveTo(-14, -28, -22, -8); ctx.quadraticCurveTo(-24, 14, -8, 24);
      ctx.moveTo(0, -22); ctx.quadraticCurveTo(14, -28, 22, -8); ctx.quadraticCurveTo(24, 14, 8, 24); ctx.stroke();
      ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 1.2;
      for (var i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, -14 + i * 9); ctx.lineTo(-16 + i * 3, -4 + i * 8); ctx.moveTo(0, -14 + i * 9); ctx.lineTo(16 - i * 3, -4 + i * 8); ctx.stroke(); }
    } else if (stageIdx === 1) {
      ctx.beginPath(); ctx.moveTo(0, 28); ctx.bezierCurveTo(-30, 10, -28, -20, -10, -18); ctx.quadraticCurveTo(-1, -17, 0, -6);
      ctx.quadraticCurveTo(2, -17, 12, -18); ctx.bezierCurveTo(30, -20, 30, 10, 0, 28); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = hexA(col, 0.5); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-8, -8); ctx.quadraticCurveTo(0, 2, 4, 10); ctx.moveTo(8, -8); ctx.quadraticCurveTo(0, 2, -4, 10); ctx.stroke();
    } else if (stageIdx === 2) {
      ctx.beginPath(); ctx.arc(0, -2, 24, Math.PI, TAU); ctx.quadraticCurveTo(26, 14, 8, 12); ctx.lineTo(5, 28); ctx.moveTo(-5, 12); ctx.lineTo(-8, 28);
      ctx.moveTo(-24, -2); ctx.quadraticCurveTo(-26, 14, -8, 12); ctx.stroke();
      ctx.strokeStyle = hexA(col, 0.5); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, 8); ctx.moveTo(-14, -12); ctx.quadraticCurveTo(-6, -4, -12, 4); ctx.moveTo(14, -12); ctx.quadraticCurveTo(6, -4, 12, 4); ctx.stroke();
    } else {
      ctx.strokeStyle = hexA(col, 0.9); ctx.lineWidth = 2.2;
      for (var v = 0; v < 4; v++) { rr(ctx, -8, -30 + v * 16, 16, 12, 3); ctx.stroke(); }
    }
    ctx.restore();
    // 노드
    for (var k = 0; k < 6; k++) {
      var a = k / 6 * TAU + t * 0.8;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(Math.cos(a) * 36, 28 + Math.sin(a) * 11, 1.8, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 스토리 씬 v2 (350×190 가상좌표)
  function drawStorySceneV2(ctx, W, H, stageKey, who, t, stageIdx, opts) {
    opts = opts || {}; t = t || 0;
    var key = PAL[stageKey] ? stageKey : 'bronchus';
    var P = pal(key);
    var char = opts.char || null;
    var emotion = opts.emotion || 'calm';
    ctx.save();
    rr(ctx, 0, 0, W, H, 14); ctx.clip();
    // 1) 터널 배경 (컴팩트)
    drawBackdropV2(ctx, key, t, W, H, { compact: true, cy: H * 0.46 });
    // 2) 좌측: 초상화 홀로 패널
    if (char) {
      var pSize = Math.min(H - 26, 112);
      var px = 10, py = (H - pSize) / 2 - 8;
      // 패널 글로우
      drawGlow(ctx, px + pSize / 2, py + pSize / 2, pSize * 0.85, char === 'pulse' ? '#7df9d0' : (who === 'patient' ? '#a8ff2d' : '#22e0ff'), 0.35);
      drawPortrait(ctx, char, emotion, t, pSize, { x: px, y: py, radius: 14 });
      // 초상화 옆 스캔 리드아웃
      ctx.save();
      ctx.font = '900 7px "Noto Sans CJK KR",system-ui,sans-serif';
      ctx.fillStyle = hexA(P.b, 0.75); ctx.textAlign = 'left';
      ctx.fillText('BIO-SCAN // ' + (char === 'pulse' ? 'AI NURSE' : char === 'volt' ? 'DR. VOLT' : 'PATIENT'), px + 2, py + pSize + 9);
      ctx.fillStyle = hexA(P.a, 0.65); ctx.fillText('SYNC ' + (92 + Math.round(Math.sin(t * 2.1) * 5)) + '%', px + 2, py + pSize + 18);
      ctx.restore();
    } else {
      // 내레이션: 홀로 장기
      drawOrganHolo(ctx, stageIdx == null ? 0 : stageIdx, 62, H * 0.44, 108, t);
    }
    // 3) 우측: 장기 홀로그램 + 데이터 링 (초상화가 있을 때)
    if (char) {
      drawOrganHolo(ctx, stageIdx == null ? 0 : stageIdx, W - 62, H * 0.46, 104, t);
      // 플로팅 데이터 바
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (var b = 0; b < 5; b++) {
        var bh = 4 + (pseudo(b * 3.3 + Math.floor(t * 2)) * 14);
        ctx.fillStyle = hexA(P.a, 0.55); ctx.fillRect(W - 30 + b * 4, H - 66 - bh, 2.4, bh);
      }
      ctx.restore();
    }
    // 4) 하단 ECG 스트립
    var ey = H - 24;
    ctx.save();
    rr(ctx, 8, ey, W - 16, 19, 6); ctx.fillStyle = 'rgba(3,12,18,.82)'; ctx.fill(); ctx.strokeStyle = hexA(P.a, 0.55); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); rr(ctx, 8, ey, W - 16, 19, 6); ctx.clip();
    var bpm = opts.bpm || ({ alert: 118, fast: 108, irregular: 84, steady: 72, flat: 46, calm: 68 }[opts.ecg] || 76);
    var flatAmt = opts.ecg === 'flat' ? 0.82 : opts.ecg === 'irregular' ? 0.28 : (opts.ecg === 'alert' ? 0.06 : 0);
    var ecgCol = opts.ecg === 'irregular' ? '#ff8e9f' : opts.ecg === 'alert' ? '#ffd24a' : '#a8ff2d';
    drawECGLine(ctx, 12, ey + 2, W - 24, 15, t, { color: ecgCol, bpm: bpm, amp: 7.2, lw: 1.35, flat: flatAmt, beats: 2.2 });
    ctx.restore();
    ctx.font = '900 7px "Noto Sans CJK KR",system-ui,sans-serif';
    ctx.fillStyle = 'rgba(3,12,18,.82)'; ctx.fillRect(11, ey + 1.5, 44, 10); ctx.fillRect(W - 80, ey + 1.5, 68, 10);
    ctx.fillStyle = hexA(ecgCol, 0.95); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText((opts.ecg === 'flat' ? 'FLATLINE' : 'ECG') + ' ' + bpm, 13, ey + 6.8);
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(236,253,255,.7)';
    ctx.fillText('PULSE MONITOR', W - 13, ey + 6.8);
    ctx.restore();
    // 5) 만화 패널 테두리
    rr(ctx, 1.5, 1.5, W - 3, H - 3, 13); ctx.strokeStyle = 'rgba(5,9,13,.95)'; ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, 4, 4, W - 8, H - 8, 11); ctx.strokeStyle = hexA(P.b, 0.6); ctx.lineWidth = 1.1; ctx.stroke();
    // 코너 브래킷
    ctx.strokeStyle = P.a; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(7, 16); ctx.lineTo(7, 7); ctx.lineTo(16, 7); ctx.moveTo(W - 7, 16); ctx.lineTo(W - 7, 7); ctx.lineTo(W - 16, 7); ctx.stroke();
    ctx.restore();
  }

  // ---------------------------------------------------------------- 타이틀 씬 v2
  function drawTitleSceneV2(ctx, W, H, t) {
    t = t || 0;
    drawBackdropV2(ctx, 'synapse', t, W, H, { cy: 452 });
    // 집중선
    S.drawFocusBurst(ctx, W / 2, 452, 300, '#9a6bff', 0.22 + 0.06 * Math.sin(t * 2.4), Math.floor(t * 1.5) + 11, 42);
    // 3색 슬래시 아크 (가산 2패스)
    for (var i = 0; i < 3; i++) {
      var C = COLORS[i];
      var a0 = t * 1.4 + i * TAU / 3;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = hexA(C.hex, 0.32); ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(W / 2, 452, 118 + i * 9, a0, a0 + 1.05); ctx.stroke();
      ctx.strokeStyle = hexA(C.hex, 0.95); ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(W / 2, 452, 118 + i * 9, a0, a0 + 1.05); ctx.stroke();
      ctx.strokeStyle = hexA(C.glow, 0.8); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(W / 2, 452, 124 + i * 9, a0, a0 + 0.72); ctx.stroke();
      ctx.restore();
    }
    // 펄스 홀로 패널 (좌상단, 타이틀 아래 어트랙트)
    drawGlow(ctx, 74, 350, 64, '#7df9d0', 0.4);
    drawPortrait(ctx, 'pulse', 'alert', t, 74, { x: 34, y: 312, radius: 14 });
    drawGlow(ctx, W - 74, 600, 60, '#22e0ff', 0.35);
    drawPortrait(ctx, 'volt', 'determined', t, 74, { x: W - 108, y: 566, radius: 14 });
    // 궤도 위 바이러스 5종
    var kinds = ['spike', 'spore', 'zapper', 'brute', 'glitch'];
    for (var k = 0; k < kinds.length; k++) {
      var ang = t * (0.5 + k * 0.09) + k * TAU / 5;
      var rx = 126, ry = 50;
      var vx = W / 2 + Math.cos(ang) * rx, vy = 452 + Math.sin(ang) * ry;
      var cidx = Math.floor(k * 0.6) % 3;
      drawGlow(ctx, vx, vy, 30, COLORS[kindColor(kinds[k])].hex, 0.4);
      S.drawVirus(ctx, vx, vy, kinds[k], { t: t + k, r: kinds[k] === 'brute' ? 19 : 14, alpha: 0.95, seed: k });
    }
    // 닥터 — 원을 그리며 대시 + 트레일
    var hp = t * 0.9;
    var dx = W / 2 + Math.cos(hp) * 58, dy = 452 + Math.sin(hp * 1.3) * 44;
    var heading = Math.atan2(Math.cos(hp * 1.3) * 44 * 1.3, -Math.sin(hp) * 58);
    var colIdx = Math.floor(t * 1.3) % 3;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (var g = 8; g >= 1; g--) {
      ctx.strokeStyle = hexA(COLORS[colIdx].hex, 0.20 * (1 - g / 9)); ctx.lineWidth = 3 + (8 - g) * 0.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(dx - Math.cos(heading) * (g + 1) * 12, dy - Math.sin(heading) * (g + 1) * 12); ctx.lineTo(dx - Math.cos(heading) * g * 12, dy - Math.sin(heading) * g * 12); ctx.stroke();
    }
    ctx.restore();
    for (var g2 = 3; g2 >= 1; g2--) {
      S.drawDoctor(ctx, dx - Math.cos(heading) * g2 * 18, dy - Math.sin(heading) * g2 * 18, { t: t, colorIdx: colIdx, dashing: true, heading: heading, ghost: true, alpha: 0.34 / g2 });
    }
    drawGlow(ctx, dx, dy, 42, COLORS[colIdx].hex, 0.5);
    S.drawDoctor(ctx, dx, dy, { t: t, colorIdx: colIdx, dashing: true, heading: heading, scale: 1.25 });
    // 전경 적혈구
    for (var r2 = 0; r2 < 5; r2++) {
      var px = (pseudo(r2 * 4.1) * W + t * (16 + r2 * 5)) % (W + 80) - 40;
      S.drawRBC(ctx, px, 352 + r2 * 52 + Math.sin(t + r2) * 10, 13 + (r2 % 3) * 4, t * 0.3 + r2, 0.5);
    }
    // 하단 ECG 흐름 라인
    drawECGLine(ctx, 16, 704, W - 32, 26, t, { color: 'rgba(168,255,45,.55)', bpm: 84, amp: 12, lw: 1.5, beats: 2 });
    // 하단 어둠 그라디언트
    var gg = ctx.createLinearGradient(0, H - 260, 0, H);
    gg.addColorStop(0, 'rgba(2,6,10,0)'); gg.addColorStop(1, 'rgba(2,6,10,.95)');
    ctx.fillStyle = gg; ctx.fillRect(0, H - 260, W, 260);
  }
  function kindColor(kind) { return ({ spike: 0, brute: 0, spore: 1, zapper: 2, glitch: 2 })[kind] || 0; }

  // ---------------------------------------------------------------- 진엔딩 씬 v2 (370×150 가상좌표)
  function drawEndingSceneV2(ctx, W, H, t) {
    t = t || 0;
    ctx.save();
    rr(ctx, 0, 0, W, H, 14); ctx.clip();
    drawBackdropV2(ctx, 'marrow', t, W, H, { compact: true, cy: H * 0.5 });
    // 새벽빛 가산 그라디언트
    var dg = ctx.createLinearGradient(0, 0, 0, H);
    dg.addColorStop(0, 'rgba(255,224,102,.16)'); dg.addColorStop(0.6, 'rgba(255,150,120,.05)'); dg.addColorStop(1, 'rgba(4,14,20,.2)');
    ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
    // 궤도 점 (별)
    ctx.globalCompositeOperation = 'lighter';
    for (var s = 0; s < 22; s++) {
      var sx = pseudo(s * 3.7) * W, sy = pseudo(s * 7.1) * H * 0.72;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + s));
      ctx.fillStyle = 'rgba(255,236,170,' + (0.25 + tw * 0.6) + ')';
      ctx.beginPath(); ctx.arc(sx, sy, 1 + (s % 3) * 0.6, 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // 환자 4인 초상 + 닥터 + 펄스
    var chars = [
      { c: 'volt', em: 'determined', x: 8, s: 62 },
      { c: 'doyoon', em: 'smile', x: 78, s: 54 },
      { c: 'seoyeon', em: 'smile', x: 138, s: 54 },
      { c: 'minjae', em: 'calm', x: 198, s: 54 },
      { c: 'noa', em: 'smile', x: 258, s: 54 },
      { c: 'pulse', em: 'warm', x: 316, s: 56 }
    ];
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      var bob = Math.sin(t * 2 + i * 0.8) * 2;
      var py = H * 0.5 - ch.s / 2 - 10 + bob;
      drawGlow(ctx, ch.x + ch.s / 2, py + ch.s / 2, ch.s * 0.8, ch.c === 'noa' || ch.c === 'doyoon' ? '#ffe066' : ch.c === 'seoyeon' ? '#ff5c7a' : ch.c === 'pulse' ? '#7df9d0' : '#22e0ff', 0.34);
      drawPortrait(ctx, ch.c, ch.em, t, ch.s, { x: ch.x, y: py, radius: 12 });
    }
    // ECG 안정 파형
    rr(ctx, 8, H - 24, W - 16, 18, 6); ctx.fillStyle = 'rgba(3,12,18,.8)'; ctx.fill(); ctx.strokeStyle = 'rgba(168,255,45,.55)'; ctx.lineWidth = 1; ctx.stroke();
    drawECGLine(ctx, 12, H - 22, W - 24, 14, t, { color: '#a8ff2d', bpm: 72, amp: 6.4, lw: 1.3, beats: 3 });
    ctx.restore();
    rr(ctx, 1.5, 1.5, W - 3, H - 3, 13); ctx.strokeStyle = 'rgba(5,9,13,.95)'; ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, 4, 4, W - 8, H - 8, 11); ctx.strokeStyle = 'rgba(255,224,102,.6)'; ctx.lineWidth = 1.1; ctx.stroke();
  }

  // ---------------------------------------------------------------- 내보내기 (v2 API를 S에 추가)
  S.PAL = PAL; S.pal = pal;
  S.drawGlow = drawGlow; S.glowSprite = glowSprite;
  S.drawBackdropV2 = drawBackdropV2;
  S.drawVesselFloor = drawVesselFloor;
  S.drawSlowmoTunnel = drawSlowmoTunnel;
  S.drawArenaFrameV2 = drawArenaFrameV2;
  S.drawArcLightning = drawArcLightning;
  S.drawDashRibbon = drawDashRibbon;
  S.drawECG = drawECG; S.drawECGLine = drawECGLine; S.ecgWave = ecgWave;
  S.drawPortrait = drawPortrait;
  S.drawOrganHolo = drawOrganHolo;
  S.drawStorySceneV2 = drawStorySceneV2;
  S.drawTitleSceneV2 = drawTitleSceneV2;
  S.drawEndingSceneV2 = drawEndingSceneV2;
  S.faceCtl = faceCtl;
  S.VERSION = 'v2.0';
})();

/* ============================================================================
 *  팔레트/필터 스위처 (v2.0 공통) — none · neon · sepia · mono · ink · sunset
 *  사용: Art.setFilter('neon') → 매 프레임 마지막에 Art.applyFilter(ctx, W, H)
 *  (ctx.filter 지원 브라우저는 GPU 필터, 미지원 브라우저는 픽셀 폴백)
 * ========================================================================== */
var FILTERS = [
  { id: 'none',   name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '원본 색감 그대로' },
  { id: 'neon',   name: '네온',   en: 'NEON',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.06) hue-rotate(-14deg)', note: '채도 폭발 · 사이버 펑크 네온' },
  { id: 'sepia',  name: '세피아', en: 'SEPIA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 고문서 · 오래된 추억' },
  { id: 'mono',   name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 필름 누아르' },
  { id: 'ink',    name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 만화 잉크 인쇄' },
  { id: 'sunset', name: '선셋',   en: 'SUNSET',   glyph: '🌇', css: 'sepia(.4) saturate(1.65) hue-rotate(-22deg) contrast(1.1) brightness(1.05)', note: '노을빛 주황 · 보랏빛 그림자' }
];
var _curFilter = 'none';
var _filterSnap = null;
function setFilter(id) {
  var ok = false;
  for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) ok = true;
  _curFilter = ok ? id : 'none';
  return _curFilter;
}
function getFilter() { return _curFilter; }
function applyFilter(ctx, w, h, id) {
  id = (id == null) ? _curFilter : id;
  if (id === 'none') return;
  var def = null;
  for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) def = FILTERS[i];
  if (!def) return;
  var cv2 = ctx && ctx.canvas; if (!cv2) return;
  var pw = cv2.width, ph = cv2.height; if (!pw || !ph) return;
  if (typeof document === 'undefined') return;
  if (!_filterSnap) _filterSnap = document.createElement('canvas');
  if (_filterSnap.width !== pw || _filterSnap.height !== ph) { _filterSnap.width = pw; _filterSnap.height = ph; }
  var sx = _filterSnap.getContext('2d');
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-over'; sx.filter = 'none';
  sx.clearRect(0, 0, pw, ph);
  try { sx.drawImage(cv2, 0, 0); } catch (e) { return; }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (typeof ctx.filter === 'string') {
    ctx.clearRect(0, 0, pw, ph);
    ctx.filter = def.css;
    ctx.drawImage(_filterSnap, 0, 0);
    ctx.filter = 'none';
  } else {
    /* 픽셀 폴백 (ctx.filter 미지원 브라우저) */
    try {
      var im = sx.getImageData(0, 0, pw, ph), d = im.data, mode = def.id;
      for (var k = 0; k < d.length; k += 4) {
        var r = d[k], g = d[k + 1], b = d[k + 2], gr;
        if (mode === 'mono' || mode === 'ink') {
          gr = 0.299 * r + 0.587 * g + 0.114 * b;
          gr = mode === 'ink' ? (gr - 128) * 2.1 + 140 : (gr - 128) * 1.2 + 134;
          gr = gr < 0 ? 0 : (gr > 255 ? 255 : gr);
          d[k] = d[k + 1] = d[k + 2] = gr;
        } else if (mode === 'neon') {
          gr = 0.299 * r + 0.587 * g + 0.114 * b;
          r = (gr + (r - gr) * 1.9) * 1.08 + 6; g = (gr + (g - gr) * 1.9); b = (gr + (b - gr) * 1.9) * 1.05 + 8;
          d[k] = r < 0 ? 0 : (r > 255 ? 255 : r); d[k + 1] = g < 0 ? 0 : (g > 255 ? 255 : g); d[k + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
        } else {
          var sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
          if (mode === 'sunset') { sr *= 1.12; sg *= 1.0; sb *= 0.82; }
          d[k] = sr < 0 ? 0 : (sr > 255 ? 255 : sr); d[k + 1] = sg < 0 ? 0 : (sg > 255 ? 255 : sg); d[k + 2] = sb < 0 ? 0 : (sb > 255 ? 255 : sb);
        }
      }
      sx.putImageData(im, 0, 0);
      ctx.drawImage(_filterSnap, 0, 0);
    } catch (e2) { ctx.drawImage(_filterSnap, 0, 0); }
  }
  /* 필터별 색조 오버레이 */
  if (id === 'neon') {
    var g1 = ctx.createLinearGradient(0, 0, 0, ph);
    g1.addColorStop(0, 'rgba(0,255,255,.10)'); g1.addColorStop(.5, 'rgba(120,60,255,.06)'); g1.addColorStop(1, 'rgba(255,0,200,.12)');
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g1; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'sunset') {
    var g2 = ctx.createLinearGradient(0, 0, 0, ph);
    g2.addColorStop(0, 'rgba(255,120,60,.16)'); g2.addColorStop(.55, 'rgba(255,70,120,.10)'); g2.addColorStop(1, 'rgba(80,20,120,.18)');
    ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g2; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'sepia') {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,80,40,.10)'; ctx.fillRect(0, 0, pw, ph);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,210,150,.08)'; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'ink') {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(245,240,225,.10)'; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'mono') {
    ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(0, 0, pw, ph);
  }
  ctx.restore();
}


/* ============================================================================
 *  v2.0 독립 모듈 공개 API — window.DrVoltSpritesV2
 * ========================================================================== */
var DrVoltSpritesV2 = {};
for (var _k in DrVoltSprites) DrVoltSpritesV2[_k] = DrVoltSprites[_k];
DrVoltSpritesV2.VERSION = 'v2.0';
DrVoltSpritesV2.WHO = [
  { id: 'volt',    name: '닥터 볼트',      tag: '주인공 · 하이퍼 스틱맨 외과의' },
  { id: 'pulse',   name: 'AI 간호사 펄스', tag: '보조 AI' },
  { id: 'doyoon',  name: '이도윤',         tag: '환자 · 11세' },
  { id: 'seoyeon', name: '박서연',         tag: '환자 · 47세' },
  { id: 'minjae',  name: '최민재',         tag: '환자 · 63세' },
  { id: 'noa',     name: '노아',           tag: '환자 · 7세' },
  { id: 'abyss',   name: '아비소스 제로',  tag: '최종 보스 · 골수 코어의 어머니' }
];
DrVoltSpritesV2.WHO_IDS = ['volt', 'pulse', 'doyoon', 'seoyeon', 'minjae', 'noa', 'abyss'];
DrVoltSpritesV2.EMOTIONS = ['calm', 'worried', 'scared', 'brave', 'smile', 'determined', 'tense', 'alert', 'warm', 'confused', 'tearful', 'error'];
DrVoltSpritesV2.EMOTION_NAMES = {
  calm: '평온', worried: '걱정', scared: '겁먹음', brave: '용기', smile: '미소', determined: '결의',
  tense: '긴장', alert: '경계', warm: '다정', confused: '혼란', tearful: '눈물', error: '오류'
};
DrVoltSpritesV2.STAGES = [
  { key: 'bronchus', name: '기관지',    en: 'BRONCHUS',      no: '01', boss: 'wheeze',  bossName: '위스프링' },
  { key: 'valve',    name: '심장 판막', en: 'HEART VALVE',   no: '02', boss: 'pump',    bossName: '크림슨 펌프' },
  { key: 'synapse',  name: '뇌신경',    en: 'NEURAL CORTEX', no: '03', boss: 'synapse', bossName: '시냅스 크라켄' },
  { key: 'marrow',   name: '골수 코어', en: 'MARROW CORE',   no: '04', boss: 'abyss',   bossName: '아비소스 제로' }
];
DrVoltSpritesV2.FILTERS = FILTERS; DrVoltSpritesV2.setFilter = setFilter;
DrVoltSpritesV2.getFilter = getFilter; DrVoltSpritesV2.applyFilter = applyFilter;
global.DrVoltSpritesV2 = DrVoltSpritesV2;

})(typeof window !== 'undefined' ? window : this);
