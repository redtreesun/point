/* ============================================================================
 *  ArcaneBreadSprites — 아르카나 브레드 파이터 ULTRA 벡터 아트 모듈
 *  (#004 마법 빵집 → 횡스크롤 2D 액션 격투 × 마법 빵 콤보 RPG)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트:
 *   · 주인공 크로아 — 관절 리그(망토·제빵사 모자·황금 바게트 검) + 14종 포즈
 *   · 빵 무기 12종 — 견습생 바게트 … 황금 불꽃 바게트 (도감/장착 아이콘)
 *   · 몬스터 8종 — 밀가루 임프 / 반죽 슬라임 / 불꽃 쿠키 병사 / 화덕 마법사 /
 *     설탕 기사 / 사탕 박쥐 / 흑효모 사제 / 흑빵 기사
 *   · 보스 4종 — 밀가루 골렘 / 오븐 간수장 이그니스 / 설탕 마녀 슈가렌 /
 *     다크 사워도우 (2페이즈 각성)
 *   · 스테이지 배경 4종 — 밀가루 탑 / 오븐 지하감옥 / 설탕 성채 / 검은 화덕 제단
 *   · 대화 초상화 8종 · 빵 선반 플랫폼
 *
 *  POINT STUDIO 공용 에셋 — assets/code/arcane-bread-sprites.js
 *  모든 그리기 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 전역 상태 의존 없음).
 * ========================================================================== */
window.ArcaneBreadSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var GROUND_Y = 600;

  // --------------------------------------------------------------------------
  //  헬퍼
  // --------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function lg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function rg(c, x0, y0, r0, x1, y1, r1, stops) {
    var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
  function glow(c, x, y, r, col, a) {
    var g = rg(c, x, y, 0, x, y, r, [[0, rgba(col, a == null ? 0.6 : a)], [1, rgba(col, 0)]]);
    c.fillStyle = g; circ(c, x, y, r); c.fill();
  }
  function rgba(hex, a) {
    if (hex.charAt(0) !== '#') return hex;
    var h = hex.length === 4 ? hex.replace(/(.)/g, '$1$1') : hex.slice(1);
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function star(c, x, y, r1, r2, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = (rot || 0) + i * Math.PI / n, r = (i % 2 ? r2 : r1);
      var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath();
  }
  function sparkle(c, x, y, r, col) { star(c, x, y, r, r * 0.28, 4, 0); c.fillStyle = col; c.fill(); }

  // --------------------------------------------------------------------------
  //  빵 무기 12종 데이터
  // --------------------------------------------------------------------------
  var WEAPONS = [
    { id: 'w1', name: '견습생 바게트', rarity: 'N', tag: '기본', desc: '왕립 빵길드 견습생에게 주어지는 첫 바게트 검. 따뜻한 속살이 자랑이다.', c1: '#f6c453', c2: '#ffe9a8', c3: '#a8641f', len: 54 },
    { id: 'w2', name: '바삭 바게트', rarity: 'R', tag: '공격', desc: '겉바속촉을 극한까지 구운 바게트. 공격력이 단단히 오른다.', c1: '#e3a03a', c2: '#ffd680', c3: '#7d4314', len: 58 },
    { id: 'w3', name: '소금빵 단검', rarity: 'R', tag: '속도', desc: '소금 결정이 박힌 짧고 빠른 단검. 공격 속도와 기동력이 오른다.', c1: '#f2c168', c2: '#fff0c4', c3: '#b0702a', len: 38 },
    { id: 'w4', name: '크루아상 세이버', rarity: 'SR', tag: '저글링', desc: '초승달처럼 휜 결층 세이버. 공중에 뜬 적에게 더 아프게 꽂힌다.', c1: '#f0a63c', c2: '#ffe29a', c3: '#96521a', len: 56 },
    { id: 'w5', name: '마늘 바게트', rarity: 'SR', tag: '패리', desc: '알싸한 마늘 버터가 스며든 바게트. 패리 반격이 강해진다.', c1: '#efba4e', c2: '#fff1b0', c3: '#8a5a1c', len: 56 },
    { id: 'w6', name: '치아바타 해머', rarity: 'SR', tag: '강공격', desc: '묵직한 치아바타 덩어리를 바게트 자루에 단 해머. 강공격에 충격파가 터진다.', c1: '#d9a35c', c2: '#f6d7a4', c3: '#7a4d24', len: 50 },
    { id: 'w7', name: '프레첼 랜스', rarity: 'SR', tag: '관통', desc: '꼬인 프레첼 창. 콤보 피니셔가 적을 뚫고 지나간다.', c1: '#c47a2c', c2: '#f2bd6e', c3: '#6a3a10', len: 70 },
    { id: 'w8', name: '브리오슈 메이스', rarity: 'SR', tag: '발효', desc: '버터 향 가득한 브리오슈 메이스. 발효 게이지가 빨리 찬다.', c1: '#e8b04c', c2: '#ffe6a6', c3: '#8e5418', len: 50 },
    { id: 'w9', name: '몽블랑 레이피어', rarity: 'UR', tag: '치명타', desc: '밤 크림을 얹은 우아한 레이피어. 치명타 확률이 크게 오른다.', c1: '#e9c07a', c2: '#fff3d6', c3: '#8f5a2a', len: 62 },
    { id: 'w10', name: '슈크림 윙', rarity: 'UR', tag: '기동', desc: '하늘로 떠오르는 슈크림 날개 검. 공중 점프를 한 번 더 쓸 수 있다.', c1: '#f7d98a', c2: '#fffbe6', c3: '#b9813a', len: 50 },
    { id: 'w11', name: '용암 브리오슈', rarity: 'UR', tag: '필살', desc: '검은 껍질 틈으로 용암이 흐르는 브리오슈. 필살기 데미지가 급증한다.', c1: '#5a3420', c2: '#ff9a3c', c3: '#ff5a1e', len: 54 },
    { id: 'w12', name: '황금 불꽃 바게트', rarity: 'UR', tag: '전설', desc: '빵 왕국의 전설이 깃든 황금 바게트. 모든 능력치가 고루 치솟는다.', c1: '#ffd34a', c2: '#fff6c4', c3: '#c47a12', len: 60 }
  ];
  var WEAPON_MAP = {};
  for (var wi = 0; wi < WEAPONS.length; wi++) WEAPON_MAP[WEAPONS[wi].id] = WEAPONS[wi];

  var RARITY_COL = { N: '#9fd0e8', R: '#6fe0a0', SR: '#ffb24a', UR: '#ff6ad5' };

  // --------------------------------------------------------------------------
  //  빵 무기 드로잉 (그립 0,0 · +x 방향으로 뻗는다)
  // --------------------------------------------------------------------------
  function drawWeaponAt(c, id, len, t, held) {
    var w = WEAPON_MAP[id] || WEAPONS[0];
    var L = len || w.len || 54;
    t = t || 0;
    var gl = (id === 'w11') ? (0.75 + 0.25 * Math.sin(t * 6)) : 0;
    // handle
    c.fillStyle = '#6b4222'; rr(c, -11, -3, 14, 6, 3); c.fill();
    c.fillStyle = '#8d5c33'; rr(c, -11, -3, 14, 2.4, 1.6); c.fill();
    // guard
    c.fillStyle = w.c3; rr(c, 2, -7, 5.5, 14, 2.5); c.fill();
    c.fillStyle = '#ffe08a'; circ(c, 4.6, 0, 2); c.fill();

    if (id === 'w6') {           // 치아바타 해머
      c.fillStyle = w.c1; rr(c, 5, -5, L - 14, 10, 4); c.fill();
      var hg = lg(c, 0, -18, 0, 18, [[0, w.c2], [0.55, w.c1], [1, w.c3]]);
      c.fillStyle = hg; rr(c, L - 20, -19, 26, 38, 9); c.fill();
      c.fillStyle = rgba('#ffffff', 0.25); rr(c, L - 16, -15, 16, 5, 2.5); c.fill();
      c.strokeStyle = w.c3; c.lineWidth = 1.4;
      for (var h1 = 0; h1 < 3; h1++) { c.beginPath(); c.moveTo(L - 14 + h1 * 7, -17); c.lineTo(L - 16 + h1 * 7, 17); c.stroke(); }
      // spikes
      c.fillStyle = '#fff0c4';
      for (var s1 = -1; s1 <= 1; s1++) { c.beginPath(); c.moveTo(L - 2, s1 * 11 - 4); c.lineTo(L + 6, s1 * 11); c.lineTo(L - 2, s1 * 11 + 4); c.closePath(); c.fill(); }
      return;
    }
    if (id === 'w8') {           // 브리오슈 메이스
      c.fillStyle = '#8d5c33'; rr(c, 4, -4, L - 22, 8, 4); c.fill();
      var bg = rg(c, L - 6, -8, 2, L - 4, 0, 24, [[0, w.c2], [0.6, w.c1], [1, w.c3]]);
      c.fillStyle = bg;
      circ(c, L - 8, -10, 12); c.fill(); circ(c, L - 8, 10, 12); c.fill(); circ(c, L - 2, 0, 1 + 0.01 + 10); c.fill();
      c.fillStyle = '#fff3c4';
      for (var k = 0; k < 8; k++) { var a = k * TAU / 8; circ(c, L - 4 + Math.cos(a) * 15, Math.sin(a) * 15, 2.4); c.fill(); }
      return;
    }
    if (id === 'w9') {           // 몽블랑 레이피어
      c.strokeStyle = '#f4e6c8'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(7, 0); c.lineTo(L, 0); c.stroke();
      c.strokeStyle = '#fffaf0'; c.lineWidth = 1; c.beginPath(); c.moveTo(8, -0.8); c.lineTo(L - 2, -0.8); c.stroke();
      // cream swirl guard
      c.fillStyle = '#f7e3b8'; circ(c, 6, 0, 8); c.fill();
      c.fillStyle = '#c98a3c'; circ(c, 6, 0, 3.4); c.fill();
      c.strokeStyle = '#fff8e6'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(6, 0, 6.2, 0.4, 4.2); c.stroke();
      c.fillStyle = '#ffe9a8'; star(c, L, 0, 4.4, 1.6, 4, 0); c.fill();
      return;
    }
    if (id === 'w10') {          // 슈크림 윙
      c.fillStyle = w.c1; rr(c, 5, -5, L - 12, 10, 5); c.fill();
      c.fillStyle = w.c2; rr(c, 8, -4, L - 24, 3.4, 1.7); c.fill();
      // cream wings
      c.fillStyle = lg(c, 10, -20, 30, 0, [[0, '#fffdf0'], [0.6, '#ffe9b0'], [1, '#e6b666']]);
      c.beginPath(); c.moveTo(16, -4); c.quadraticCurveTo(22, -24, 40, -20); c.quadraticCurveTo(30, -12, 26, -3); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(16, 4); c.quadraticCurveTo(24, 20, 38, 18); c.quadraticCurveTo(30, 11, 26, 3); c.closePath(); c.fill();
      c.fillStyle = '#fff8dc'; circ(c, L, 0, 6.5); c.fill();
      c.fillStyle = '#d79a45'; circ(c, L - 1, 2, 3.1); c.fill();
      return;
    }
    if (id === 'w3') {           // 소금빵 단검
      var dg = lg(c, 0, -6, 0, 6, [[0, w.c2], [0.5, w.c1], [1, w.c3]]);
      c.fillStyle = dg;
      c.beginPath(); c.moveTo(7, -6); c.lineTo(L - 8, -5); c.lineTo(L, 0); c.lineTo(L - 8, 5); c.lineTo(7, 6); c.closePath(); c.fill();
      c.fillStyle = '#ffffff';
      for (var s2 = 0; s2 < 4; s2++) { var sx = 12 + s2 * 7; star(c, sx, (s2 % 2 ? -2 : 2), 2.4, 1, 4, 0.4); c.fill(); }
      return;
    }
    if (id === 'w4') {           // 크루아상 세이버 (곡선)
      c.fillStyle = lg(c, 6, -10, L, 6, [[0, w.c2], [0.5, w.c1], [1, w.c3]]);
      c.beginPath();
      c.moveTo(6, -7); c.quadraticCurveTo(L * 0.55, -16, L, -2);
      c.quadraticCurveTo(L * 0.6, 10, 6, 6); c.closePath(); c.fill();
      c.strokeStyle = rgba('#7d4314', 0.55); c.lineWidth = 1.3;
      for (var q = 1; q <= 3; q++) { c.beginPath(); c.moveTo(10 + q * 9, -8 + q * 1.2); c.lineTo(8 + q * 9, 4 - q * 0.5); c.stroke(); }
      return;
    }
    if (id === 'w7') {           // 프레첼 랜스 (긴 창)
      c.fillStyle = '#e0a34a'; rr(c, 5, -3.4, L - 6, 6.8, 3); c.fill();
      c.strokeStyle = '#8a4f1a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(18, -4); c.quadraticCurveTo(26, -14, 34, -4); c.quadraticCurveTo(26, 5, 18, -4); c.stroke();
      c.beginPath(); c.moveTo(34, -4); c.quadraticCurveTo(44, -15, 52, -3); c.quadraticCurveTo(44, 6, 34, -4); c.stroke();
      // tip
      c.fillStyle = '#ffe2a0'; c.beginPath(); c.moveTo(L - 8, -6); c.lineTo(L + 6, 0); c.lineTo(L - 8, 6); c.closePath(); c.fill();
      c.fillStyle = '#fff'; for (var s3 = 0; s3 < 5; s3++) { circ(c, 14 + s3 * 9, (s3 % 2 ? -5 : 5), 1.4); c.fill(); }
      return;
    }
    if (id === 'w11') {          // 용암 브리오슈
      c.fillStyle = lg(c, 6, -9, 6, 9, [[0, '#6b3d22'], [0.5, '#3a1f12'], [1, '#1f0f08']]);
      c.beginPath(); c.moveTo(6, -8); c.quadraticCurveTo(L * 0.5, -16, L, -4); c.quadraticCurveTo(L + 4, 0, L, 4); c.quadraticCurveTo(L * 0.5, 15, 6, 8); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,130,40,' + (0.65 + gl * 0.35) + ')'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(12, -2); c.lineTo(22, 3); c.lineTo(32, -4); c.lineTo(42, 2); c.lineTo(L - 4, -1); c.stroke();
      c.beginPath(); c.moveTo(18, 5); c.lineTo(28, 0); c.lineTo(38, 5); c.stroke();
      glow(c, L - 8, 0, 16, '#ff7a2a', 0.35 + gl * 0.3);
      return;
    }
    // 바게트 계열 (w1, w2, w5, w12)
    var crust = lg(c, 0, -9, 0, 9, [[0, w.c2], [0.45, w.c1], [1, w.c3]]);
    c.fillStyle = crust;
    c.beginPath();
    c.moveTo(6, -6.5);
    c.quadraticCurveTo(L * 0.45, -11.5, L - 2, -5.5);
    c.quadraticCurveTo(L + 4, 0, L - 2, 5.5);
    c.quadraticCurveTo(L * 0.45, 11.5, 6, 6.5);
    c.closePath(); c.fill();
    // score marks
    c.strokeStyle = rgba(w.c3, 0.8); c.lineWidth = 2.2; c.lineCap = 'round';
    for (var m = 0; m < 3; m++) {
      var mx = 14 + m * (L - 24) / 2.6;
      c.beginPath(); c.moveTo(mx, -7.4); c.lineTo(mx + 6, 1); c.stroke();
    }
    c.fillStyle = rgba('#ffffff', 0.3); rr(c, 10, -8, L - 18, 3, 1.5); c.fill();
    if (id === 'w2') { c.fillStyle = '#fff3d0'; for (var s4 = 0; s4 < 6; s4++) { ell(c, 12 + s4 * 7, (s4 % 2 ? -3 : 3), 1.6, 1.1, 0.5); c.fill(); } }
    if (id === 'w5') { c.fillStyle = '#fff6d8'; for (var g1 = 0; g1 < 4; g1++) { ell(c, 14 + g1 * 11, -5 + (g1 % 2) * 4, 3, 2.2, 0.3); c.fill(); } c.fillStyle = '#6fcf6a'; ell(c, L - 12, -4, 5, 2, -0.5); c.fill(); }
    if (id === 'w12') {
      glow(c, L * 0.55, 0, L * 0.75, '#ffb02a', 0.32 + 0.1 * Math.sin(t * 4));
      c.fillStyle = 'rgba(255,240,170,0.85)';
      for (var f = 0; f < 4; f++) { var fx = 16 + f * 12 + Math.sin(t * 5 + f) * 2; sparkle(c, fx, -12 - (f % 2) * 4 - Math.sin(t * 6 + f) * 2, 3.2, '#ffe98a'); }
      c.fillStyle = '#c47a12'; rr(c, L - 12, -9, 5, 18, 2); c.fill();
    }
  }

  // 도감/아이콘용: (cx, cy) 중심에 대각선으로 그린다
  function drawBreadWeapon(c, id, cx, cy, size, o) {
    o = o || {};
    var w = WEAPON_MAP[id] || WEAPONS[0];
    var sc = (size || 80) / (w.len || 54);
    c.save();
    c.translate(cx, cy);
    c.rotate(o.rot == null ? -0.62 : o.rot);
    c.scale(sc, sc);
    c.translate(-(w.len || 54) * 0.42, 0);
    drawWeaponAt(c, id, w.len, o.t || 0, true);
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  주인공 크로아 — 관절 리그
  // --------------------------------------------------------------------------
  function heroRig(pose, t, ap) {
    var r = {
      bob: Math.sin(t * 2.4) * 1.2, lean: 0, hipY: -32, headDX: 0, headDY: 0,
      ffX: 7, ffY: 0, bfX: -8, bfY: 0, fhX: 14, fhY: -52, bhX: -4, bhY: -48,
      sw: -1.02, crouch: 0, capeLift: 0, capeSwing: 0, squash: 0
    };
    var ph, w, s, cs;
    switch (pose) {
      case 'run':
        ph = t * 14; s = Math.sin(ph); cs = Math.cos(ph);
        r.ffX = s * 14 + 2; r.ffY = -Math.max(0, cs) * 9;
        r.bfX = -s * 14 - 2; r.bfY = -Math.max(0, -cs) * 8;
        r.bob = -Math.abs(cs) * 2.8; r.lean = 0.09;
        r.fhY = -52 + s * 2; r.bhY = -50 - s * 2; r.sw = -0.72; r.capeSwing = 0.5;
        break;
      case 'jump': r.ffX = 9; r.ffY = -12; r.bfX = -7; r.bfY = -5; r.fhY = -57; r.sw = -1.25; r.capeLift = 1; break;
      case 'fall': r.ffX = 8; r.ffY = -4; r.bfX = -10; r.bfY = -12; r.fhY = -56; r.bhY = -60; r.sw = -0.8; r.capeLift = 1.4; break;
      case 'att1':
        w = ease(clamp((ap - 0.12) / 0.38, 0, 1));
        r.sw = lerp(-2.25, 0.5, w); r.fhX = lerp(3, 21, w); r.fhY = lerp(-58, -50, w);
        r.lean = lerp(-0.07, 0.17, w); r.ffX = 12; r.bfX = -10; r.bhX = lerp(-8, -14, w); r.bhY = -56;
        break;
      case 'att2':
        w = ease(clamp((ap - 0.12) / 0.38, 0, 1));
        r.sw = lerp(0.85, -1.45, w); r.fhX = lerp(16, 20, w); r.fhY = lerp(-40, -62, w);
        r.lean = lerp(0.05, 0.1, w); r.ffX = 12; r.bfX = -9; r.bob = -w * 3;
        break;
      case 'att3':
        w = ease(clamp((ap - 0.15) / 0.40, 0, 1));
        r.sw = lerp(-2.7, 0.95, w); r.fhX = lerp(2, 22, w); r.fhY = lerp(-66, -40, w);
        r.lean = lerp(-0.12, 0.24, w); r.hipY = -32 + w * 6; r.ffX = 16; r.bfX = -12;
        break;
      case 'upper':
        w = ease(clamp((ap - 0.18) / 0.35, 0, 1));
        r.sw = lerp(0.7, -1.85, w); r.fhX = lerp(6, 17, w); r.fhY = lerp(-38, -66, w);
        r.hipY = -32 - w * 4; r.lean = lerp(0.1, -0.12, w);
        r.ffX = 6; r.bfX = -6; r.ffY = -w * 6; r.bfY = -w * 3;
        break;
      case 'air':
        w = ease(clamp(ap / 0.6, 0, 1));
        r.sw = lerp(-1.9, 0.35, w); r.fhX = 20; r.fhY = -54; r.lean = 0.12;
        r.ffX = 8; r.ffY = -10; r.bfX = -9; r.bfY = -4; r.capeLift = 1;
        break;
      case 'guard':
        r.sw = -Math.PI / 2 + 0.18; r.fhX = 18; r.fhY = -48; r.bhX = 9; r.bhY = -50;
        r.lean = -0.04; r.hipY = -30; r.ffX = 11; r.bfX = -11;
        break;
      case 'parry':
        r.sw = -0.12; r.fhX = 24; r.fhY = -54; r.lean = 0.15; r.ffX = 14; r.bfX = -12; r.bob = -2;
        break;
      case 'special1':
        w = clamp(ap / 0.5, 0, 1);
        r.sw = lerp(-2.4, 0.7, ease(w)); r.fhX = lerp(2, 23, w); r.fhY = -52;
        r.lean = lerp(-0.12, 0.22, w); r.ffX = 15; r.bfX = -13;
        break;
      case 'special2':
        r.sw = -Math.PI / 2 - 0.3; r.fhX = 18; r.fhY = -62; r.bhX = 14; r.bhY = -54;
        r.bob = -3; r.capeLift = 0.8; r.capeSwing = 1;
        break;
      case 'special3':
        w = clamp(ap / 0.55, 0, 1);
        r.sw = lerp(-1.6, 1.1, ease(w)); r.fhX = lerp(8, 20, w); r.fhY = lerp(-70, -34, w);
        r.lean = lerp(-0.1, 0.25, w); r.hipY = -30 + w * 7; r.ffX = 14; r.bfX = -12;
        break;
      case 'hurt': r.lean = -0.28; r.fhX = 4; r.fhY = -50; r.sw = 1.0; r.ffX = 10; r.bfX = -12; r.bob = 2; break;
      case 'victory': r.sw = -1.55; r.fhX = 14; r.fhY = -68; r.bob = -Math.abs(Math.sin(t * 3)) * 3; r.lean = 0.04; break;
    }
    r.headDX = r.lean * 26; r.headDY = r.bob * 0.6;
    return r;
  }

  function drawHero(c, x, y, o) {
    o = o || {};
    var t = o.t || 0, pose = o.pose || 'idle', ap = o.ap == null ? 0.5 : o.ap;
    var facing = o.facing == null ? 1 : (o.facing < 0 ? -1 : 1);
    var sc = o.scale || 1, weapon = o.weapon || 'w1';
    var r = heroRig(pose, t, ap);
    var rot = o.rot || 0;
    var alpha = o.alpha == null ? 1 : o.alpha;
    c.save();
    c.globalAlpha *= alpha;
    c.translate(x, y);
    c.scale(facing * sc, sc);
    if (rot) { c.translate(0, -44); c.rotate(rot); c.translate(0, 44); }

    var bob = r.bob;
    // ---- 망토 (뒤) ----
    var sway = Math.sin(t * 5.2) * 3 + (r.capeSwing || 0) * 10 + clamp(-(o.vx || 0) * 0.022, -8, 8);
    var lift = (r.capeLift || 0) * 16;
    c.fillStyle = lg(c, -8, -58, -30, -20, [[0, '#ff7358'], [0.55, '#e0453c'], [1, '#9c2429']]);
    c.beginPath();
    c.moveTo(-3, -57 + bob);
    c.quadraticCurveTo(-17 - sway, -60 - lift * 0.6 + bob, -27 - sway, -47 - lift + bob);
    c.quadraticCurveTo(-35 - sway * 1.3, -33 - lift * 0.7, -24 - sway, -20 - lift * 0.35);
    c.quadraticCurveTo(-15 - sway * 0.4, -27, -5, -35);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,190,150,0.35)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-8, -55 + bob); c.quadraticCurveTo(-20 - sway, -42 - lift * 0.4, -22 - sway, -26 - lift * 0.3); c.stroke();

    // ---- 뒷다리 ----
    var hipX = 0, hipYo = r.hipY + bob;
    c.strokeStyle = '#5f4028'; c.lineWidth = 8.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(hipX - 2, hipYo); c.lineTo(r.bfX, r.bfY - 5); c.stroke();
    c.fillStyle = '#3f2817'; rr(c, r.bfX - 6, r.bfY - 9, 14, 8, 3.5); c.fill();
    c.fillStyle = '#8a5a33'; rr(c, r.bfX - 6, r.bfY - 9, 14, 3, 1.5); c.fill();

    // ---- 뒷팔 ----
    c.strokeStyle = '#1c6b7c'; c.lineWidth = 6.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-2, -55 + bob); c.lineTo(r.bhX, r.bhY + bob); c.stroke();
    c.fillStyle = '#ffd9b8'; circ(c, r.bhX, r.bhY + bob, 3.6); c.fill();

    // ---- 몸통 (튜닉 + 앞치마) ----
    var tg = lg(c, -12, -60, 12, -28, [[0, '#3cb4c9'], [0.55, '#22879c'], [1, '#145b6d']]);
    c.fillStyle = tg;
    c.beginPath();
    c.moveTo(-10, -56 + bob);
    c.quadraticCurveTo(-13, -44 + bob, -9, hipYo + 2);
    c.lineTo(10, hipYo + 2);
    c.quadraticCurveTo(14, -44 + bob, 10, -56 + bob);
    c.quadraticCurveTo(0, -62 + bob, -10, -56 + bob);
    c.closePath(); c.fill();
    // 크림 앞치마
    c.fillStyle = lg(c, 0, -56, 0, -30, [[0, '#fff6e2'], [1, '#f3dcb4']]);
    c.beginPath();
    c.moveTo(1, -55 + bob); c.lineTo(11, -52 + bob); c.lineTo(11, hipYo + 1); c.lineTo(-1, hipYo + 1); c.lineTo(-2, -42 + bob);
    c.closePath(); c.fill();
    // 앞치마 주머니 + 밀 이삭 문장
    c.fillStyle = '#e8c88e'; rr(c, 3, -44 + bob, 7, 7, 2); c.fill();
    c.fillStyle = '#e0453c'; circ(c, 3, -51 + bob, 2); c.fill();
    // 벨트
    c.fillStyle = '#7a4a1c'; rr(c, -10, hipYo - 2, 21, 5, 2.5); c.fill();
    c.fillStyle = '#ffd45a'; rr(c, 1, hipYo - 2.5, 6, 6, 2); c.fill();

    // ---- 앞다리 ----
    c.strokeStyle = '#7a5533'; c.lineWidth = 9.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(hipX + 2, hipYo); c.lineTo(r.ffX, r.ffY - 5); c.stroke();
    c.fillStyle = '#4a2e1a'; rr(c, r.ffX - 6, r.ffY - 9.5, 15, 9, 3.5); c.fill();
    c.fillStyle = '#9a6638'; rr(c, r.ffX - 6, r.ffY - 9.5, 15, 3.2, 1.6); c.fill();

    // ---- 머리 ----
    var hx = 2 + r.headDX, hy = -69 + r.headDY + bob;
    // 머리카락 (뒤)
    c.fillStyle = '#a34a22';
    c.beginPath(); c.moveTo(hx - 9, hy - 5); c.quadraticCurveTo(hx - 19, hy + 2, hx - 12, hy + 11); c.quadraticCurveTo(hx - 8, hy + 6, hx - 5, hy + 7); c.closePath(); c.fill();
    // 얼굴
    c.fillStyle = '#ffd6ad'; circ(c, hx, hy, 11); c.fill();
    c.fillStyle = '#f2b583'; circ(c, hx - 4, hy + 2, 4.5); c.fill();
    // 앞머리
    c.fillStyle = '#c05a28';
    c.beginPath(); c.moveTo(hx - 11, hy - 2); c.quadraticCurveTo(hx - 6, hy - 15, hx + 4, hy - 12); c.quadraticCurveTo(hx + 1, hy - 8, hx + 9, hy - 5); c.quadraticCurveTo(hx + 2, hy - 5, hx - 3, hy - 1); c.closePath(); c.fill();
    // 눈 · 볼 · 입
    c.fillStyle = '#2a1a12'; ell(c, hx + 5, hy + 0.5, 1.9, 3); c.fill();
    c.fillStyle = '#fff'; circ(c, hx + 5.6, hy - 0.6, 0.8); c.fill();
    c.fillStyle = 'rgba(255,120,110,0.45)'; circ(c, hx + 7, hy + 5, 2.4); c.fill();
    c.strokeStyle = '#8a3b1e'; c.lineWidth = 1.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(hx + 4, hy + 6); c.quadraticCurveTo(hx + 6.5, hy + 8, hx + 8.5, hy + 5.6); c.stroke();
    // 제빵사 모자 (토크)
    c.fillStyle = '#fffdf6';
    rr(c, hx - 9, hy - 15, 19, 8, 3); c.fill();
    c.fillStyle = '#fffdf6';
    circ(c, hx - 5, hy - 20, 7.6); c.fill(); circ(c, hx + 3, hy - 24, 8.6); c.fill(); circ(c, hx + 9, hy - 19, 6.6); c.fill();
    c.fillStyle = 'rgba(210,190,160,0.45)'; circ(c, hx + 1, hy - 18, 3); c.fill();
    c.fillStyle = '#ffcf5a'; star(c, hx + 0.5, hy - 11, 3.4, 1.3, 4, 0); c.fill();

    // ---- 앞팔 + 바게트 검 ----
    var shX = 5, shY = -55 + bob, hX = r.fhX, hY = r.fhY + bob;
    c.strokeStyle = '#2d9db3'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(shX, shY); c.lineTo(hX, hY); c.stroke();
    c.fillStyle = '#fff1d6'; circ(c, hX, hY, 4.2); c.fill();
    // 무기
    c.save();
    c.translate(hX, hY);
    c.rotate(r.sw);
    var wlen = (WEAPON_MAP[weapon] || WEAPONS[0]).len || 54;
    if (o.glow) { glow(c, wlen * 0.6, 0, wlen * 0.9, o.glow, 0.5); }
    drawWeaponAt(c, weapon, wlen, t, true);
    c.restore();

    if (o.afterimage) { c.fillStyle = 'rgba(255,255,255,0.12)'; circ(c, hx, hy, 11); c.fill(); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  몬스터 8종 데이터 + 드로잉
  // --------------------------------------------------------------------------
  var ENEMIES = {
    flourImp: { name: '밀가루 임프', h: 46, w: 34 },
    doughSlime: { name: '반죽 슬라임', h: 42, w: 46 },
    cookieGuard: { name: '불꽃 쿠키 병사', h: 56, w: 36 },
    emberMage: { name: '화덕 마법사', h: 56, w: 36 },
    sugarKnight: { name: '설탕 기사', h: 60, w: 40 },
    candyBat: { name: '사탕 박쥐', h: 34, w: 44 },
    yeastPriest: { name: '흑효모 사제', h: 58, w: 38 },
    darkKnight: { name: '흑빵 기사', h: 66, w: 42 }
  };

  function drawEnemy(c, type, x, y, o) {
    o = o || {};
    var t = o.t || 0, facing = o.facing == null ? 1 : (o.facing < 0 ? -1 : 1);
    var sc = o.scale || 1, wind = o.windup || 0, flash = o.flash || 0, act = o.active ? 1 : 0;
    var alpha = o.alpha == null ? 1 : o.alpha;
    c.save();
    c.globalAlpha *= alpha;
    c.translate(x, y);
    c.scale(facing * sc, sc);
    if (flash > 0) c.globalAlpha *= (1 - flash * 0.25);
    var bob = Math.sin(t * 3 + (o.seed || 0)) * 1.6;
    var sk = 0;
    if (wind > 0) { sk = 1 + wind * 0.1; c.translate(0, wind * 3); c.scale(1 + wind * 0.06, 1 - wind * 0.07); }
    if (act) { c.translate(6, 0); c.scale(1.06, 0.96); }

    switch (type) {
      case 'flourImp': {
        // 그림자형 밀가루 부대 임프
        c.fillStyle = '#e9e2d0';
        c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(-19, -26, -9, -36 + bob); c.lineTo(0, -46 + bob); c.lineTo(7, -35 + bob); c.quadraticCurveTo(18, -24, 14, 0); c.closePath(); c.fill();
        c.fillStyle = '#cfc5ad'; c.beginPath(); c.moveTo(6, -34 + bob); c.quadraticCurveTo(18, -24, 14, 0); c.lineTo(6, 0); c.closePath(); c.fill();
        // 귀
        c.fillStyle = '#e9e2d0'; c.beginPath(); c.moveTo(-9, -35 + bob); c.lineTo(-20, -47 + bob); c.lineTo(-5, -41 + bob); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(3, -38 + bob); c.lineTo(2, -52 + bob); c.lineTo(10, -38 + bob); c.closePath(); c.fill();
        // 눈
        c.fillStyle = '#7a3cc8'; ell(c, -3, -27 + bob, 3.2, 4); c.fill(); ell(c, 7, -27 + bob, 3.2, 4); c.fill();
        c.fillStyle = '#fff'; circ(c, -2, -28.5 + bob, 1); c.fill(); circ(c, 8, -28.5 + bob, 1); c.fill();
        // 이빨 입
        c.fillStyle = '#3a2a30'; rr(c, -2, -17 + bob, 11, 5, 2); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -17 + bob); c.lineTo(2, -13 + bob); c.lineTo(4, -17 + bob); c.closePath(); c.fill();
        // 팔 claws
        c.strokeStyle = '#d9d0ba'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(10, -22 + bob); c.lineTo(21 + wind * 6, -28 - wind * 8 + bob); c.stroke();
        c.fillStyle = '#8a3cc8'; c.beginPath(); c.moveTo(21 + wind * 6, -30 - wind * 8 + bob); c.lineTo(27 + wind * 6, -32 - wind * 8 + bob); c.lineTo(23 + wind * 6, -24 - wind * 8 + bob); c.closePath(); c.fill();
        break;
      }
      case 'doughSlime': {
        var sq = Math.sin(t * 5 + (o.seed || 0)) * 3;
        if (wind > 0) { sq += wind * 6; }
        if (act) sq -= 6;
        c.fillStyle = rg(c, -6, -30, 2, 0, -18, 30, [[0, '#fff7e0'], [0.55, '#f4ddb0'], [1, '#d6b47a']]);
        c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(-24 + sq, -30 + sq, 0, -32); c.quadraticCurveTo(24 - sq * 0.5, -30, 22, 0); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, -9, -24, 5, 2.5, -0.5); c.fill();
        // 버터
        c.fillStyle = '#ffe27a'; rr(c, -5, -37, 11, 7, 2); c.fill();
        // 눈
        c.fillStyle = '#3a2618'; circ(c, -7, -18, 3.6); c.fill(); circ(c, 8, -18, 3.6); c.fill();
        c.fillStyle = '#fff'; circ(c, -8, -19, 1.3); c.fill(); circ(c, 7, -19, 1.3); c.fill();
        c.strokeStyle = '#7a4a2a'; c.lineWidth = 2; c.beginPath(); c.arc(1, -10, 5, 0.2, Math.PI - 0.2); c.stroke();
        if (wind > 0.4) { c.fillStyle = 'rgba(255,120,90,0.5)'; circ(c, 0, -20, 20 * wind); c.fill(); }
        break;
      }
      case 'cookieGuard': {
        // 쿠키 갑옷 병사 + 불꽃 창
        c.fillStyle = '#b06a36';
        c.beginPath(); c.moveTo(-13, 0); c.lineTo(-15, -28); c.quadraticCurveTo(-12, -44, 0, -46); c.quadraticCurveTo(13, -44, 15, -28); c.lineTo(13, 0); c.closePath(); c.fill();
        c.fillStyle = '#8c4f26'; rr(c, -16, -33, 32, 9, 3); c.fill();
        c.fillStyle = '#5d3419'; rr(c, -11, -10, 8, 10, 2); c.fill(); rr(c, 4, -10, 8, 10, 2); c.fill();
        // 초콜릿칩 점
        c.fillStyle = '#4a2812'; circ(c, -5, -40, 2.4); c.fill(); circ(c, 6, -37, 2.4); c.fill(); circ(c, -8, -22, 2.2); c.fill();
        // 눈 (분노)
        c.fillStyle = '#fff3d6'; ell(c, -4, -27, 4, 3.4); c.fill(); ell(c, 6, -27, 4, 3.4); c.fill();
        c.fillStyle = '#e8452e'; circ(c, -3, -27, 1.8); c.fill(); circ(c, 7, -27, 1.8); c.fill();
        // 창
        var sp = 18 + (wind > 0 ? -wind * 12 : 0) + act * 26;
        c.strokeStyle = '#7a4a1c'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(6, -20 + bob); c.lineTo(10 + sp, -28 + bob); c.stroke();
        c.fillStyle = '#ff9a3c'; c.beginPath(); c.moveTo(10 + sp, -34 + bob); c.lineTo(24 + sp, -28 + bob); c.lineTo(10 + sp, -22 + bob); c.closePath(); c.fill();
        glow(c, 14 + sp, -28 + bob, 10, '#ff7a2a', 0.45);
        break;
      }
      case 'emberMage': {
        var hov = Math.sin(t * 2.6 + (o.seed || 0)) * 3;
        // 로브
        c.fillStyle = lg(c, 0, -52, 0, -2, [[0, '#5a2418'], [1, '#2c120c']]);
        c.beginPath(); c.moveTo(-14, -4 + hov); c.quadraticCurveTo(-17, -34 + hov, 0, -50 + hov); c.quadraticCurveTo(17, -34 + hov, 14, -4 + hov); c.quadraticCurveTo(0, 4 + hov, -14, -4 + hov); c.closePath(); c.fill();
        // 고깔 모자
        c.fillStyle = '#7a2e1c'; c.beginPath(); c.moveTo(-12, -42 + hov); c.lineTo(-2, -68 + hov); c.lineTo(13, -42 + hov); c.closePath(); c.fill();
        c.fillStyle = '#ff9a3c'; rr(c, -12, -45 + hov, 25, 5, 2); c.fill();
        // 눈
        c.fillStyle = '#ffd45a'; circ(c, -4, -34 + hov, 2.4); c.fill(); circ(c, 6, -34 + hov, 2.4); c.fill();
        // 손의 불꽃
        var fr = 7 + wind * 6 + Math.sin(t * 9) * 1.5;
        glow(c, 15, -30 + hov, fr * 2.4, '#ff7a2a', 0.6);
        c.fillStyle = '#ffcf4a'; circ(c, 15, -30 + hov, fr * 0.62); c.fill();
        c.fillStyle = '#fff3b0'; circ(c, 15, -31 + hov, fr * 0.3); c.fill();
        break;
      }
      case 'sugarKnight': {
        // 설탕 결정 갑옷 기사
        c.fillStyle = lg(c, -14, -56, 14, 0, [[0, '#ffd7f2'], [0.5, '#ff8ecb'], [1, '#b84a9a']]);
        c.beginPath(); c.moveTo(-13, 0); c.lineTo(-16, -30); c.quadraticCurveTo(-14, -52, 0, -56); c.quadraticCurveTo(14, -52, 16, -30); c.lineTo(13, 0); c.closePath(); c.fill();
        c.fillStyle = '#7ee7ff'; rr(c, -14, -36, 28, 8, 3); c.fill();
        c.fillStyle = '#fff'; star(c, 0, -26, 6, 2.4, 4, 0); c.fill();
        // 투구
        c.fillStyle = '#ff9fd8'; rr(c, -11, -58, 22, 20, 7); c.fill();
        c.fillStyle = '#3a1438'; rr(c, -8, -51, 16, 5, 2); c.fill();
        c.fillStyle = '#7ee7ff'; circ(c, -3, -48.5, 1.6); c.fill(); circ(c, 4, -48.5, 1.6); c.fill();
        // 방패
        c.fillStyle = lg(c, 8, -44, 26, -12, [[0, '#fff'], [0.5, '#bfeeff'], [1, '#69b6e0']]);
        c.beginPath(); c.moveTo(10, -42); c.lineTo(26, -38); c.lineTo(24, -16); c.lineTo(16, -8); c.lineTo(8, -18); c.closePath(); c.fill();
        c.fillStyle = '#ff7ac8'; star(c, 17, -26, 5.5, 2.2, 4, 0); c.fill();
        // 창
        if (act) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(12, -30); c.lineTo(46, -34); c.lineTo(12, -24); c.closePath(); c.fill(); }
        break;
      }
      case 'candyBat': {
        var flap = Math.sin(t * 16 + (o.seed || 0)) * 10;
        // 날개
        c.fillStyle = '#ff8fd0';
        c.beginPath(); c.moveTo(-2, -18); c.quadraticCurveTo(-26, -34 - flap, -30, -12); c.quadraticCurveTo(-18, -16, -6, -10); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(2, -18); c.quadraticCurveTo(26, -34 - flap, 30, -12); c.quadraticCurveTo(18, -16, 6, -10); c.closePath(); c.fill();
        // 몸통 (사탕)
        c.fillStyle = rg(c, 0, -18, 1, 0, -16, 16, [[0, '#fff'], [0.6, '#ffd0ea'], [1, '#f06ab0']]);
        circ(c, 0, -17, 11); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -22); c.lineTo(8, -12); c.stroke();
        // 귀
        c.fillStyle = '#f06ab0'; c.beginPath(); c.moveTo(-8, -26); c.lineTo(-10, -36); c.lineTo(-2, -28); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(8, -26); c.lineTo(10, -36); c.lineTo(2, -28); c.closePath(); c.fill();
        // 눈 + 송곳니
        c.fillStyle = '#3a1438'; circ(c, -4, -19, 2.4); c.fill(); circ(c, 4, -19, 2.4); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-2, -13); c.lineTo(0, -9); c.lineTo(2, -13); c.closePath(); c.fill();
        break;
      }
      case 'yeastPriest': {
        var hov2 = Math.sin(t * 2.4 + (o.seed || 0)) * 2.5;
        // 어두운 로브
        c.fillStyle = lg(c, 0, -54, 0, 0, [[0, '#4a2a6e'], [1, '#1c0f30']]);
        c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(-18, -34, 0, -54 + hov2); c.quadraticCurveTo(18, -34, 15, 0); c.closePath(); c.fill();
        // 후드
        c.fillStyle = '#321a52'; c.beginPath(); c.moveTo(-13, -38 + hov2); c.quadraticCurveTo(-14, -58 + hov2, 0, -62 + hov2); c.quadraticCurveTo(15, -56 + hov2, 13, -38 + hov2); c.closePath(); c.fill();
        c.fillStyle = '#0b0614'; ell(c, 0, -44 + hov2, 9, 8); c.fill();
        c.fillStyle = '#d06aff'; circ(c, -3.5, -45 + hov2, 2.2); c.fill(); circ(c, 4.5, -45 + hov2, 2.2); c.fill();
        // 가슴 문양
        c.fillStyle = '#a24ae0'; star(c, 0, -24 + hov2, 6, 2.2, 4, 0); c.fill();
        // 흑효모 구슬
        var br = 6 + wind * 5;
        glow(c, 17, -34 + hov2, br * 2.6, '#c04aff', 0.6);
        c.fillStyle = '#2a0f44'; circ(c, 17, -34 + hov2, br * 0.7); c.fill();
        c.strokeStyle = '#e0a0ff'; c.lineWidth = 1.4; circ(c, 17, -34 + hov2, br * 0.7); c.stroke();
        break;
      }
      case 'darkKnight': {
        // 흑빵 중갑 기사
        c.fillStyle = lg(c, -16, -62, 16, 0, [[0, '#4a3242'], [0.6, '#2a1a26'], [1, '#120a12']]);
        c.beginPath(); c.moveTo(-15, 0); c.lineTo(-19, -32); c.quadraticCurveTo(-18, -56, 0, -62); c.quadraticCurveTo(18, -56, 19, -32); c.lineTo(15, 0); c.closePath(); c.fill();
        c.fillStyle = '#5c3f52'; rr(c, -18, -38, 36, 8, 3); c.fill();
        c.fillStyle = '#a44aff'; rr(c, -4, -32, 8, 12, 2); c.fill();
        // 투구 + 뿔
        c.fillStyle = '#3a2636'; rr(c, -12, -66, 24, 22, 7); c.fill();
        c.fillStyle = '#d0a0ff'; c.beginPath(); c.moveTo(-10, -64); c.lineTo(-18, -80); c.lineTo(-6, -68); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(10, -64); c.lineTo(18, -80); c.lineTo(6, -68); c.closePath(); c.fill();
        c.fillStyle = '#ff5ad0'; rr(c, -9, -58, 6, 4, 2); c.fill(); rr(c, 3, -58, 6, 4, 2); c.fill();
        // 대검 (흑빵 클리버)
        var ang = -1.1 + act * 1.7 - wind * 0.5;
        c.save(); c.translate(10, -40 + bob); c.rotate(ang);
        c.fillStyle = '#2a1820'; rr(c, 0, -5, 44, 10, 4); c.fill();
        c.fillStyle = '#6a3c58'; rr(c, 6, -6, 30, 3, 1.5); c.fill();
        c.fillStyle = '#c04aff'; rr(c, 40, -6, 4, 12, 1.5); c.fill();
        c.restore();
        break;
      }
      default: {
        c.fillStyle = '#ccc'; rr(c, -14, -40, 28, 40, 6); c.fill();
      }
    }
    // 예고 표시 (적 공격 직전 !)
    if (wind > 0.25) {
      c.save();
      c.scale(facing, 1);
      c.fillStyle = 'rgba(255,60,60,' + (0.55 + 0.45 * Math.sin(t * 30)) + ')';
      c.font = '900 26px ' + FONT; c.textAlign = 'center';
      c.fillText('!', 0, -((ENEMIES[type] && ENEMIES[type].h) || 50) - 10);
      c.restore();
    }
    // 피격 번쩍임
    if (flash > 0) {
      c.globalAlpha = flash * 0.5;
      c.fillStyle = '#fff';
      circ(c, 0, -24, 24); c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  보스 4종 데이터 + 드로잉
  // --------------------------------------------------------------------------
  var BOSSES = {
    flourGolem: { name: '밀가루 골렘', title: '제1관문 수호자', stage: 0, h: 168, w: 122 },
    ovenIgnis: { name: '오븐 간수장 이그니스', title: '지하감옥의 불꽃', stage: 1, h: 182, w: 92 },
    sugarWitch: { name: '설탕 마녀 슈가렌', title: '성채의 달콤한 재앙', stage: 2, h: 172, w: 96 },
    darkSourdough: { name: '다크 사워도우', title: '검은 효모 교단 교주', stage: 3, h: 200, w: 104 }
  };

  function drawBoss(c, id, x, y, o) {
    o = o || {};
    var t = o.t || 0, facing = o.facing == null ? 1 : (o.facing < 0 ? -1 : 1);
    var sc = o.scale || 1, flash = o.flash || 0, pose = o.pose || 'idle', wind = o.windup || 0;
    var phase = o.phase || 1, alpha = o.alpha == null ? 1 : o.alpha;
    c.save();
    c.globalAlpha *= alpha;
    c.translate(x, y);
    c.scale(facing * sc, sc);
    var bob = Math.sin(t * 1.9) * 3;

    switch (id) {
      case 'flourGolem': {
        // 거대 밀가루 부대 골렘
        var armY = 0;
        if (pose === 'slam') armY = 1; else if (pose === 'windup') armY = -1;
        // 다리
        c.fillStyle = '#b9a98a'; rr(c, -42, -54, 34, 54, 12); c.fill(); rr(c, 8, -54, 34, 54, 12); c.fill();
        c.fillStyle = '#8d7d62'; rr(c, -46, -14, 42, 14, 6); c.fill(); rr(c, 6, -14, 42, 14, 6); c.fill();
        // 몸통 (부대)
        var bg = lg(c, -40, -130, 40, -30, [[0, '#fff6de'], [0.5, '#ecd9b4'], [1, '#bfa375']]);
        c.fillStyle = bg;
        c.beginPath(); c.moveTo(-46, -42); c.quadraticCurveTo(-62, -96, -36, -128); c.quadraticCurveTo(0, -146 + bob, 38, -128); c.quadraticCurveTo(62, -96, 46, -42); c.quadraticCurveTo(0, -30, -46, -42); c.closePath(); c.fill();
        // 밀가루 자루 허리끈
        c.fillStyle = '#8a6a3c'; rr(c, -48, -76, 96, 12, 5); c.fill();
        c.fillStyle = '#ffd45a'; rr(c, -8, -78, 16, 16, 5); c.fill();
        // 밀가루 가슴 무늬 (밀 이삭)
        c.strokeStyle = '#c9a86a'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, -118); c.lineTo(0, -88); c.stroke();
        for (var gi = 0; gi < 4; gi++) { c.beginPath(); c.moveTo(0, -114 + gi * 7); c.lineTo(-14, -120 + gi * 7); c.moveTo(0, -114 + gi * 7); c.lineTo(14, -120 + gi * 7); c.stroke(); }
        // 얼굴
        c.fillStyle = '#2a1c10'; ell(c, -18, -100 + bob, 6, 9); c.fill(); ell(c, 18, -100 + bob, 6, 9); c.fill();
        c.fillStyle = '#ff8a2a'; circ(c, -16, -101 + bob, 2.6); c.fill(); circ(c, 16, -101 + bob, 2.6); c.fill();
        c.fillStyle = '#3a2414'; rr(c, -16, -84 + bob, 32, 9, 4); c.fill();
        c.fillStyle = '#fff6de'; for (var ft = 0; ft < 4; ft++) { c.beginPath(); c.moveTo(-13 + ft * 8, -84 + bob); c.lineTo(-9 + ft * 8, -78 + bob); c.lineTo(-5 + ft * 8, -84 + bob); c.closePath(); c.fill(); }
        // 팔 (밀대 주먹)
        var ay = armY * -34 + bob, ax = armY * 8;
        c.strokeStyle = '#cdb894'; c.lineWidth = 30; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-42, -108); c.lineTo(-72 + ax, -70 + ay); c.stroke();
        c.beginPath(); c.moveTo(42, -108); c.lineTo(72 + ax, -70 + ay); c.stroke();
        // 밀대
        c.fillStyle = '#8a5a2c'; rr(c, -96 + ax, -96 + ay, 48, 16, 8); c.fill();
        c.fillStyle = '#c48a4a'; rr(c, -104 + ax, -80 + ay, 64, 32, 14); c.fill();
        c.fillStyle = '#e6b97a'; rr(c, -96 + ax, -74 + ay, 48, 7, 3.5); c.fill();
        // 밀가루 먼지
        if (pose === 'slam' || wind > 0.3) { glow(c, 0, -20, 70, '#fff3d0', 0.4 + wind * 0.3); }
        break;
      }
      case 'ovenIgnis': {
        // 오븐 화덕 기사
        var fl = Math.sin(t * 11) * 3;
        // 다리
        c.fillStyle = '#3a2a26'; rr(c, -28, -70, 24, 70, 8); c.fill(); rr(c, 4, -70, 24, 70, 8); c.fill();
        c.fillStyle = '#c07a2a'; rr(c, -31, -14, 31, 14, 5); c.fill(); rr(c, 1, -14, 31, 14, 5); c.fill();
        // 화덕 몸통
        c.fillStyle = lg(c, -36, -132, 36, -56, [[0, '#5a3a2e'], [0.5, '#3a2420'], [1, '#1e1210']]);
        rr(c, -38, -134, 76, 74, 14); c.fill();
        c.strokeStyle = '#8a5a32'; c.lineWidth = 3; rr(c, -38, -134, 76, 74, 14); c.stroke();
        // 화덕 아가리 (불꽃)
        var fg = rg(c, 0, -92, 2, 0, -92, 30, [[0, '#fff6c0'], [0.35, '#ffc03a'], [0.75, '#ff5a1a'], [1, 'rgba(120,30,0,0.9)']]);
        c.fillStyle = fg; rr(c, -25, -112, 50, 34, 8); c.fill();
        c.fillStyle = '#1a0c08';
        for (var bar = 0; bar < 4; bar++) { rr(c, -20 + bar * 12, -114, 4, 38, 2); c.fill(); }
        // 불꽃 혀
        c.fillStyle = '#ffd45a';
        c.beginPath(); c.moveTo(-8, -80); c.quadraticCurveTo(-4, -104 - fl, 0, -82); c.quadraticCurveTo(5, -106 + fl, 10, -80); c.closePath(); c.fill();
        // 어깨 견갑
        c.fillStyle = '#4a3028'; rr(c, -52, -140, 28, 26, 9); c.fill(); rr(c, 24, -140, 28, 26, 9); c.fill();
        // 투구 (철제 + 불꽃 깃)
        c.fillStyle = '#2e1e1a'; rr(c, -24, -178, 48, 46, 13); c.fill();
        c.fillStyle = '#c07a2a'; rr(c, -24, -178, 48, 9, 4); c.fill();
        c.fillStyle = '#120a08'; rr(c, -17, -158, 34, 9, 3); c.fill();
        c.fillStyle = '#ffb02a'; circ(c, -8, -153.5 + bob * 0.2, 3.3); c.fill(); circ(c, 9, -153.5 + bob * 0.2, 3.3); c.fill();
        c.fillStyle = '#ff7a2a';
        c.beginPath(); c.moveTo(-10, -180); c.quadraticCurveTo(-14, -200 - fl, -2, -188); c.quadraticCurveTo(2, -206 + fl, 8, -186); c.quadraticCurveTo(14, -196, 12, -180); c.closePath(); c.fill();
        // 불꽃 미늘창
        var hang = -0.9 + (pose === 'slam' ? 1.15 : 0) - wind * 0.5 + (pose === 'charge' ? 0.15 : 0);
        c.save(); c.translate(44, -116 + bob); c.rotate(hang);
        c.fillStyle = '#6a4a2a'; rr(c, -6, -4, 118, 8, 4); c.fill();
        c.fillStyle = '#d0d4da'; c.beginPath(); c.moveTo(110, -24); c.lineTo(138, 0); c.lineTo(110, 24); c.lineTo(106, 0); c.closePath(); c.fill();
        c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(110, -24); c.lineTo(126, -18); c.lineTo(118, 0); c.closePath(); c.fill();
        glow(c, 124, 0, 26, '#ff7a2a', 0.5);
        c.restore();
        // 주먹
        c.fillStyle = '#4a3028'; circ(c, -42, -108 + bob, 15); c.fill(); circ(c, 44, -108 + bob, 15); c.fill();
        break;
      }
      case 'sugarWitch': {
        // 떠다니는 설탕 마녀
        var hov = Math.sin(t * 2.2) * 7 + (o.hover || 0);
        c.translate(0, hov - 26);
        // 드레스 (컵케이크 형상)
        var dg = lg(c, -50, -100, 50, 10, [[0, '#ffd0ee'], [0.5, '#f07ac0'], [1, '#9a3a8a']]);
        c.fillStyle = dg;
        c.beginPath(); c.moveTo(-26, -84); c.quadraticCurveTo(-56, -34, -48, 16); c.quadraticCurveTo(0, 34, 48, 16); c.quadraticCurveTo(56, -34, 26, -84); c.closePath(); c.fill();
        // 소용돌이 장식
        c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(-22, -60); c.quadraticCurveTo(-38, -20, -20, 8); c.stroke();
        c.beginPath(); c.moveTo(10, -66); c.quadraticCurveTo(32, -24, 14, 10); c.stroke();
        // 상의
        c.fillStyle = '#c04a9c'; rr(c, -22, -108, 44, 34, 12); c.fill();
        c.fillStyle = '#fff0fa'; rr(c, -10, -102, 20, 22, 6); c.fill();
        // 머리
        c.fillStyle = '#ffe0c4'; circ(c, 0, -128, 20); c.fill();
        // 머리카락 (분홍)
        c.fillStyle = '#ff9ad8';
        c.beginPath(); c.moveTo(-20, -132); c.quadraticCurveTo(-34, -100, -24, -86); c.quadraticCurveTo(-14, -104, -12, -122); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(20, -132); c.quadraticCurveTo(34, -100, 24, -86); c.quadraticCurveTo(14, -104, 12, -122); c.closePath(); c.fill();
        // 눈 (마젠타)
        c.fillStyle = '#7a1a6a'; ell(c, -7, -128, 3.2, 4.6); c.fill(); ell(c, 8, -128, 3.2, 4.6); c.fill();
        c.fillStyle = '#ff9ae8'; circ(c, -6, -129, 1.4); c.fill(); circ(c, 9, -129, 1.4); c.fill();
        // 웃는 입
        c.strokeStyle = '#b03a7a'; c.lineWidth = 2; c.beginPath(); c.arc(1, -118, 6, 0.2, Math.PI - 0.2); c.stroke();
        // 사탕 지팡이 고깔 모자
        c.fillStyle = '#e05ab0';
        c.beginPath(); c.moveTo(-24, -142); c.quadraticCurveTo(-10, -190, 26, -196); c.quadraticCurveTo(6, -166, 22, -142); c.closePath(); c.fill();
        c.fillStyle = '#fff'; rr(c, -26, -147, 52, 9, 4); c.fill();
        c.strokeStyle = '#ffd0ee'; c.lineWidth = 4; c.beginPath(); c.moveTo(18, -168); c.lineTo(26, -196); c.stroke();
        // 눈사탕? — 오비팅 캔디
        for (var cd = 0; cd < 3; cd++) {
          var ca = t * 1.4 + cd * 2.1; var cx2 = Math.cos(ca) * 52, cy2 = -70 + Math.sin(ca) * 16;
          c.fillStyle = ['#7ee7ff', '#ffe06a', '#ff8fd0'][cd]; circ(c, cx2, cy2, 9); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(cx2, cy2, 5, ca, ca + 3); c.stroke();
        }
        // 롤리팝 지팡이
        var sa = -0.3 + (pose === 'cast' ? -1.2 : 0) + (pose === 'windup' ? -0.6 : 0) + (pose === 'slam' ? 0.8 : 0);
        c.save(); c.translate(34, -96); c.rotate(sa);
        c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -84); c.stroke();
        c.fillStyle = '#ff5ac0'; circ(c, 0, -98, 22); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath();
        for (var ls = 0; ls < 34; ls++) { var la = ls * 0.42, lr = 2 + ls * 0.6; var lx = Math.cos(la) * lr, ly = -98 + Math.sin(la) * lr; if (ls) c.lineTo(lx, ly); else c.moveTo(lx, ly); }
        c.stroke();
        if (pose === 'cast' || wind > 0.4) glow(c, 0, -98, 40, '#ff7ad8', 0.55);
        c.restore();
        // 손
        c.fillStyle = '#ffe0c4'; circ(c, -34, -92, 9); c.fill(); circ(c, 34, -92, 9); c.fill();
        break;
      }
      case 'darkSourdough': {
        // 검은 빵 교단 교주 — 2페이즈 각성
        var bob2 = Math.sin(t * 1.6) * 3;
        if (phase >= 2) {
          // 검은 효모 날개 + 오라
          glow(c, 0, -110, 150, '#a02aff', 0.28 + 0.08 * Math.sin(t * 4));
          c.fillStyle = lg(c, 0, -160, 0, -40, [[0, '#5a1a8a'], [1, 'rgba(20,4,36,0.2)']]);
          for (var w2 = -1; w2 <= 1; w2 += 2) {
            c.beginPath(); c.moveTo(w2 * 22, -140);
            c.quadraticCurveTo(w2 * 92, -196 - Math.sin(t * 6) * 10, w2 * 122, -120);
            c.quadraticCurveTo(w2 * 86, -132, w2 * 98, -76);
            c.quadraticCurveTo(w2 * 66, -110, w2 * 64, -64);
            c.quadraticCurveTo(w2 * 46, -96, w2 * 24, -80);
            c.closePath(); c.fill();
          }
        }
        // 망토
        c.fillStyle = lg(c, 0, -150, 0, -10, [[0, '#3a1446'], [0.5, '#220c2e'], [1, '#0e0514']]);
        c.beginPath(); c.moveTo(-30, -140 + bob2); c.quadraticCurveTo(-70, -80, -56, -6); c.quadraticCurveTo(0, 10, 56, -6); c.quadraticCurveTo(70, -80, 30, -140 + bob2); c.closePath(); c.fill();
        // 다리
        c.fillStyle = '#1c0c22'; rr(c, -26, -62, 22, 62, 8); c.fill(); rr(c, 4, -62, 22, 62, 8); c.fill();
        c.fillStyle = '#a02aff'; rr(c, -28, -10, 26, 8, 4); c.fill(); rr(c, 2, -10, 26, 8, 4); c.fill();
        // 몸통 (검은 제빵사 코트)
        c.fillStyle = lg(c, -30, -130, 30, -50, [[0, '#3d2446'], [0.6, '#241328'], [1, '#120814']]);
        c.beginPath(); c.moveTo(-32, -62); c.lineTo(-36, -120 + bob2); c.quadraticCurveTo(0, -138 + bob2, 36, -120 + bob2); c.lineTo(32, -62); c.quadraticCurveTo(0, -52, -32, -62); c.closePath(); c.fill();
        // 앞치마 (검붉은)
        c.fillStyle = '#5a1c3a'; c.beginPath(); c.moveTo(-10, -122 + bob2); c.lineTo(12, -122 + bob2); c.lineTo(18, -56); c.lineTo(-14, -56); c.closePath(); c.fill();
        c.fillStyle = '#' + (phase >= 2 ? 'd04aff' : '8a2a6a'); star(c, 0, -88 + bob2, 11, 4.2, 4, 0); c.fill();
        // 어깨 망토깃
        c.fillStyle = '#2c1436'; rr(c, -44, -136 + bob2, 26, 22, 8); c.fill(); rr(c, 18, -136 + bob2, 26, 22, 8); c.fill();
        // 머리 (창백한 얼굴)
        c.fillStyle = '#c9b9e0'; circ(c, 0, -152 + bob2, 20); c.fill();
        // 눈 (보라 발광)
        c.fillStyle = '#ff5ae0'; ell(c, -8, -154 + bob2, 4.2, 3); c.fill(); ell(c, 8, -154 + bob2, 4.2, 3); c.fill();
        glow(c, -8, -154 + bob2, 12, '#ff5ae0', 0.5); glow(c, 8, -154 + bob2, 12, '#ff5ae0', 0.5);
        // 수염 (검은 사워도우 빵 부스러기 수염)
        c.fillStyle = '#2a1430';
        c.beginPath(); c.moveTo(-14, -142 + bob2); c.quadraticCurveTo(0, -118 + bob2, 14, -142 + bob2); c.quadraticCurveTo(8, -132 + bob2, 0, -134 + bob2); c.quadraticCurveTo(-8, -132 + bob2, -14, -142 + bob2); c.closePath(); c.fill();
        // 요리사 모자 + 왕관
        c.fillStyle = '#1e0e26';
        c.beginPath(); c.moveTo(-22, -166 + bob2); c.quadraticCurveTo(-30, -188 + bob2, -12, -186 + bob2); c.quadraticCurveTo(0, -206 + bob2, 14, -186 + bob2); c.quadraticCurveTo(30, -188 + bob2, 22, -166 + bob2); c.closePath(); c.fill();
        c.fillStyle = '#c9a23a'; rr(c, -24, -170 + bob2, 48, 8, 3); c.fill();
        c.fillStyle = '#ffd45a';
        for (var cr = -1; cr <= 1; cr++) { c.beginPath(); c.moveTo(cr * 12 - 5, -170 + bob2); c.lineTo(cr * 12, -184 + bob2); c.lineTo(cr * 12 + 5, -170 + bob2); c.closePath(); c.fill(); }
        // 손 + 거대 흑빵 클리버
        var cang = -1.0 + (pose === 'slam' ? 1.35 : 0) + (pose === 'windup' ? -0.5 : 0) + (pose === 'charge' ? 0.1 : 0);
        c.save(); c.translate(36, -108 + bob2); c.rotate(cang);
        c.fillStyle = '#4a2a1c'; rr(c, -8, -5, 46, 10, 4); c.fill();
        c.fillStyle = '#231018';
        c.beginPath(); c.moveTo(34, -12); c.quadraticCurveTo(108, -32, 128, -4); c.quadraticCurveTo(112, 30, 40, 14); c.closePath(); c.fill();
        c.fillStyle = 'rgba(208,74,255,' + (phase >= 2 ? 0.9 : 0.5) + ')';
        c.beginPath(); c.moveTo(46, -4); c.lineTo(74, 2); c.lineTo(96, -6); c.lineTo(118, 2); c.stroke && c.stroke();
        c.strokeStyle = '#d04aff'; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(46, -2); c.lineTo(72, 4); c.lineTo(94, -6); c.lineTo(120, 2); c.stroke();
        if (phase >= 2) glow(c, 84, 0, 46, '#c04aff', 0.5);
        c.restore();
        c.fillStyle = '#c9b9e0'; circ(c, 36, -108 + bob2, 9); c.fill(); circ(c, -36, -108 + bob2, 9); c.fill();
        break;
      }
    }

    if (flash > 0) {
      c.globalAlpha = flash * 0.5;
      c.fillStyle = '#fff';
      var hh = (BOSSES[id] && BOSSES[id].h) || 160;
      circ(c, 0, -hh * 0.45, hh * 0.42); c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  스테이지 배경 4종 + 바닥 + 빵 선반 플랫폼
  // --------------------------------------------------------------------------
  var STAGES = [
    { id: 'flourTower', name: '밀가루 탑', sub: '제1던전 · 바람 부는 제분소', boss: 'flourGolem', sky: ['#3a2a6e', '#a8547a', '#ffb07a', '#ffe2b0'] },
    { id: 'ovenDungeon', name: '오븐 지하감옥', sub: '제2던전 · 꺼지지 않는 화덕', boss: 'ovenIgnis', sky: ['#120a0a', '#3a1810', '#8a3a14', '#ff7a2a'] },
    { id: 'sugarCitadel', name: '설탕 성채', sub: '제3던전 · 달콤한 유리 성', boss: 'sugarWitch', sky: ['#2a1a5e', '#7a4ab0', '#ff9ad8', '#ffe0f4'] },
    { id: 'blackAltar', name: '검은 화덕 제단', sub: '최종던전 · 흑효모의 심장', boss: 'darkSourdough', sky: ['#08040f', '#1e0a30', '#4a1260', '#a02a6a'] }
  ];

  function drawStageBackground(c, stageIdx, camX, t, W, H) {
    W = W || 390; H = H || 800;
    var st = STAGES[stageIdx] || STAGES[0];
    var i, x, y;

    if (st.id === 'flourTower') {
      // 하늘 (아침 밀밭빛)
      c.fillStyle = lg(c, 0, 0, 0, GROUND_Y, [[0, '#2c2160'], [0.32, '#7a4a8e'], [0.6, '#f09a7a'], [0.82, '#ffd49a'], [1, '#fff0cc']]);
      c.fillRect(0, 0, W, GROUND_Y);
      // 해
      var sx = 300, sy = 300;
      glow(c, sx, sy, 150, '#fff0b0', 0.55);
      c.fillStyle = '#fff4cc'; circ(c, sx, sy, 46); c.fill();
      // 먼 탑 실루엣
      c.fillStyle = 'rgba(80,40,110,0.45)';
      for (i = 0; i < 5; i++) { x = ((i * 170 - camX * 0.12) % (W + 220) + W + 220) % (W + 220) - 110; var th = 170 + (i % 3) * 60; c.fillRect(x, 330 - th, 74, th + 200); c.beginPath(); c.moveTo(x - 8, 330 - th); c.lineTo(x + 37, 330 - th - 46); c.lineTo(x + 82, 330 - th); c.closePath(); c.fill(); }
      // 중경: 거대 제분 풍차 / 빵 선반 아치
      var px = (camX * 0.28) % 300;
      for (i = -1; i < 3; i++) {
        x = i * 300 - px + 150;
        // 아치 창
        c.fillStyle = 'rgba(255,236,200,0.20)'; c.beginPath(); c.moveTo(x - 60, 560); c.lineTo(x - 60, 300); c.quadraticCurveTo(x, 220, x + 60, 300); c.lineTo(x + 60, 560); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,225,180,0.4)'; c.lineWidth = 5; c.stroke();
        // 풍차 날개 (회전)
        c.save(); c.translate(x, 250); c.rotate(t * 0.35 + i);
        for (var b = 0; b < 4; b++) { c.rotate(Math.PI / 2); c.fillStyle = 'rgba(255,245,220,0.35)'; rr(c, 4, -9, 60, 18, 6); c.fill(); }
        c.fillStyle = '#c9a05a'; circ(c, 0, 0, 9); c.fill();
        c.restore();
      }
      // 원경 밀가루 자루 더미 + 빵 진열
      for (i = -1; i < 5; i++) {
        x = i * 210 - (camX * 0.5) % 210 + 90;
        c.fillStyle = 'rgba(190,160,120,0.55)';
        c.beginPath(); c.moveTo(x - 46, 600); c.quadraticCurveTo(x - 52, 500, x - 26, 470); c.quadraticCurveTo(x, 452, x + 26, 470); c.quadraticCurveTo(x + 52, 500, x + 46, 600); c.closePath(); c.fill();
        c.fillStyle = 'rgba(160,130,92,0.6)'; rr(c, x - 16, 520, 32, 8, 4); c.fill();
      }
      // 떠도는 밀가루 가루
      for (i = 0; i < 26; i++) {
        var pxx = ((i * 97 + t * (12 + i % 5 * 3) - camX * 0.4) % (W + 40) + W + 40) % (W + 40) - 20;
        var pyy = 140 + ((i * 53) % 440) + Math.sin(t + i) * 10;
        c.fillStyle = 'rgba(255,248,226,' + (0.18 + (i % 4) * 0.08) + ')'; circ(c, pxx, pyy, 1.4 + (i % 3) * 0.8); c.fill();
      }
    } else if (st.id === 'ovenDungeon') {
      // 지하감옥 벽
      c.fillStyle = lg(c, 0, 0, 0, GROUND_Y, [[0, '#0e0808'], [0.45, '#2a1410'], [0.8, '#4a2410'], [1, '#6a3414']]);
      c.fillRect(0, 0, W, GROUND_Y);
      // 벽돌 텍스처
      var off = camX * 0.25 % 64;
      for (var row = 0; row < 14; row++) {
        for (var col = -1; col < 8; col++) {
          var bx = col * 64 + (row % 2 ? 32 : 0) - off;
          var by = 60 + row * 40;
          c.fillStyle = 'rgba(0,0,0,' + (0.10 + ((row * 7 + col * 3) % 5) * 0.04) + ')';
          c.fillRect(bx + 2, by + 2, 60, 36);
          c.strokeStyle = 'rgba(255,150,60,0.05)'; c.lineWidth = 1; c.strokeRect(bx + 2, by + 2, 60, 36);
        }
      }
      // 아치 통로 (뒤쪽 오븐 불빛)
      var ox = (camX * 0.35) % 330;
      for (i = -1; i < 3; i++) {
        x = i * 330 - ox + 120;
        // 오븐 아치
        c.fillStyle = '#160b08'; c.beginPath(); c.moveTo(x - 70, 600); c.lineTo(x - 70, 360); c.quadraticCurveTo(x, 270, x + 70, 360); c.lineTo(x + 70, 600); c.closePath(); c.fill();
        var og = rg(c, x, 500, 10, x, 520, 130, [[0, 'rgba(255,230,120,0.95)'], [0.4, 'rgba(255,130,40,0.8)'], [1, 'rgba(120,30,0,0)']]);
        c.fillStyle = og; c.beginPath(); c.moveTo(x - 58, 600); c.lineTo(x - 58, 366); c.quadraticCurveTo(x, 286, x + 58, 366); c.lineTo(x + 58, 600); c.closePath(); c.fill();
        // 화덕 창살
        c.fillStyle = '#0e0705'; for (var gb = -2; gb <= 2; gb++) { c.fillRect(x + gb * 22 - 3, 360, 6, 240); }
        c.fillRect(x - 62, 470, 124, 6);
        // 아치 테두리
        c.strokeStyle = '#3a2018'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 74, 600); c.lineTo(x - 74, 360); c.quadraticCurveTo(x, 262, x + 74, 360); c.lineTo(x + 74, 600); c.stroke();
        // 매달린 사슬
        c.strokeStyle = 'rgba(120,90,70,0.7)'; c.lineWidth = 3; c.setLineDash([6, 5]);
        c.beginPath(); c.moveTo(x - 100, 0); c.lineTo(x - 100 + Math.sin(t * 1.5) * 6, 210); c.stroke();
        c.beginPath(); c.moveTo(x + 96, 0); c.lineTo(x + 96 - Math.sin(t * 1.3) * 6, 160); c.stroke();
        c.setLineDash([]);
        // 새장
        c.fillStyle = 'rgba(40,26,20,0.9)'; rr(c, x - 120 + Math.sin(t * 1.5) * 6, 200, 40, 52, 6); c.fill();
        c.strokeStyle = '#6a4a34'; c.lineWidth = 2; rr(c, x - 120 + Math.sin(t * 1.5) * 6, 200, 40, 52, 6); c.stroke();
      }
      // 불티
      for (i = 0; i < 30; i++) {
        var ex = ((i * 83 + Math.sin(t * 0.8 + i) * 24 + t * 14) % (W + 20) + W + 20) % (W + 20) - 10;
        var ey = GROUND_Y - ((t * (30 + i % 4 * 12) + i * 71) % 460);
        c.fillStyle = 'rgba(255,' + (120 + i % 5 * 20) + ',40,' + (0.35 + (i % 3) * 0.2) + ')';
        circ(c, ex, ey, 1.6 + (i % 3) * 0.7); c.fill();
      }
      // 하단 잔불 광채
      c.fillStyle = lg(c, 0, 480, 0, GROUND_Y, [[0, 'rgba(255,110,30,0)'], [1, 'rgba(255,110,30,0.22)']]);
      c.fillRect(0, 480, W, 120);
    } else if (st.id === 'sugarCitadel') {
      // 캔디 하늘
      c.fillStyle = lg(c, 0, 0, 0, GROUND_Y, [[0, '#241a66'], [0.35, '#6a44b8'], [0.65, '#f08ad8'], [0.88, '#ffd0ea'], [1, '#fff2fb']]);
      c.fillRect(0, 0, W, GROUND_Y);
      // 달
      glow(c, 80, 200, 120, '#fff0ff', 0.6); c.fillStyle = '#fff8ff'; circ(c, 80, 200, 38); c.fill();
      // 멀리 성탑 (설탕 결정)
      var c2x = (camX * 0.14) % 260;
      for (i = -1; i < 3; i++) {
        x = i * 260 - c2x + 100;
        c.fillStyle = 'rgba(150,90,190,0.55)';
        c.fillRect(x - 34, 240, 68, 360);
        c.beginPath(); c.moveTo(x - 40, 240); c.lineTo(x, 130); c.lineTo(x + 40, 240); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,210,245,0.35)'; c.beginPath(); c.moveTo(x + 34, 240); c.lineTo(x + 40, 240); c.lineTo(x, 130); c.closePath(); c.fill();
      }
      // 캔디 아치 · 마카롱 기둥
      var kx = (camX * 0.34) % 280;
      for (i = -1; i < 3; i++) {
        x = i * 280 - kx + 130;
        // 기둥
        c.fillStyle = '#ffc0e4'; rr(c, x - 60, 250, 26, 350, 8); c.fill();
        c.fillStyle = '#f291c6'; rr(c, x - 68, 250, 42, 20, 8); c.fill(); rr(c, x - 68, 580, 42, 20, 8); c.fill();
        // 마카롱
        c.fillStyle = '#ffe27a'; circ(c, x - 47, 240, 18); c.fill(); c.fillStyle = '#fff6c4'; rr(c, x - 65, 236, 36, 8, 4); c.fill();
        // 사탕 지팡이 아치
        c.strokeStyle = '#7ee7ff'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 60, 300); c.quadraticCurveTo(x, 60, x + 100, 300); c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 12]); c.beginPath(); c.moveTo(x - 60, 300); c.quadraticCurveTo(x, 60, x + 100, 300); c.stroke(); c.setLineDash([]);
        // 창문
        c.fillStyle = 'rgba(255,240,255,0.4)'; c.beginPath(); c.moveTo(x + 4, 560); c.lineTo(x + 4, 400); c.quadraticCurveTo(x + 26, 372, x + 48, 400); c.lineTo(x + 48, 560); c.closePath(); c.fill();
      }
      // 반짝이는 별가루
      for (i = 0; i < 24; i++) {
        var sxx = ((i * 113 + t * 8 - camX * 0.3) % (W + 30) + W + 30) % (W + 30) - 15;
        var syy = 100 + (i * 67) % 440;
        c.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.3 * Math.abs(Math.sin(t * 2 + i))) + ')';
        sparkle(c, sxx, syy, 3 + (i % 3), '#fff'); 
      }
    } else {
      // 검은 화덕 제단
      c.fillStyle = lg(c, 0, 0, 0, GROUND_Y, [[0, '#06030c'], [0.4, '#160826'], [0.72, '#3a0e4a'], [0.92, '#7a1a4a'], [1, '#c0325a']]);
      c.fillRect(0, 0, W, GROUND_Y);
      // 어두운 일식 달
      glow(c, 290, 220, 150, '#d04aff', 0.35);
      c.fillStyle = '#14051f'; circ(c, 290, 220, 62); c.fill();
      c.strokeStyle = '#ff5ae0'; c.lineWidth = 3; circ(c, 290, 220, 66); c.stroke();
      // 흑요석 제단 기둥
      var ax = (camX * 0.3) % 260;
      for (i = -1; i < 3; i++) {
        x = i * 260 - ax + 110;
        c.fillStyle = '#170b22';
        c.beginPath(); c.moveTo(x - 34, 600); c.lineTo(x - 26, 230); c.lineTo(x, 150); c.lineTo(x + 26, 230); c.lineTo(x + 34, 600); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(208,74,255,0.5)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(x - 10, 560); c.lineTo(x - 6, 330); c.lineTo(x, 300); c.lineTo(x + 8, 380); c.lineTo(x + 4, 540); c.stroke();
        // 제단의 룬
        c.fillStyle = 'rgba(255,90,224,' + (0.45 + 0.25 * Math.sin(t * 3 + i)) + ')';
        star(c, x, 280, 15, 5, 5, t * 0.5 + i); c.fill();
        // 검은 화염
        c.fillStyle = 'rgba(160,42,255,0.35)';
        c.beginPath(); c.moveTo(x - 22, 240); c.quadraticCurveTo(x - 10, 190 - Math.sin(t * 5 + i) * 12, x, 170); c.quadraticCurveTo(x + 12, 196 + Math.sin(t * 4 + i) * 10, x + 22, 240); c.closePath(); c.fill();
      }
      // 지면에서 피어오르는 자줏빛 연기
      for (i = 0; i < 22; i++) {
        var sx2 = ((i * 101 + Math.sin(t * 0.7 + i) * 20) % (W + 20) + W + 20) % (W + 20) - 10;
        var sy2 = GROUND_Y - ((t * (16 + i % 4 * 8) + i * 61) % 420);
        c.fillStyle = 'rgba(190,80,255,' + (0.10 + (i % 3) * 0.06) + ')';
        circ(c, sx2, sy2, 4 + (i % 4) * 2.4); c.fill();
      }
      // 핏빛 지평선
      c.fillStyle = lg(c, 0, 520, 0, GROUND_Y, [[0, 'rgba(255,60,110,0)'], [1, 'rgba(255,60,110,0.30)']]);
      c.fillRect(0, 520, W, 80);
    }
  }

  function drawGround(c, stageIdx, camX, t, W, groundY) {
    W = W || 390; groundY = groundY == null ? GROUND_Y : groundY;
    var st = STAGES[stageIdx] || STAGES[0];
    var pal;
    if (st.id === 'flourTower') pal = { top: '#ffe9be', top2: '#e8c486', body1: '#b98c5c', body2: '#8a623c', line: '#6a4828', accent: '#ffd45a' };
    else if (st.id === 'ovenDungeon') pal = { top: '#b0622c', top2: '#6a3418', body1: '#3a221a', body2: '#24140f', line: '#1a0c08', accent: '#ff9a3c' };
    else if (st.id === 'sugarCitadel') pal = { top: '#ffe6f6', top2: '#f2a8d8', body1: '#c47ac0', body2: '#8a4a9a', line: '#6a327a', accent: '#7ee7ff' };
    else pal = { top: '#6a2a6a', top2: '#34123e', body1: '#1c0c28', body2: '#0e0616', line: '#08040c', accent: '#d04aff' };
    // 본체
    c.fillStyle = lg(c, 0, groundY, 0, 800, [[0, pal.body1], [0.5, pal.body2], [1, '#080608']]);
    c.fillRect(0, groundY, W, 800 - groundY);
    // 상단 크러스트
    c.fillStyle = lg(c, 0, groundY, 0, groundY + 16, [[0, pal.top], [0.5, pal.top2], [1, pal.body1]]);
    c.fillRect(0, groundY, W, 16);
    // 타일/벽돌 음영
    var off = camX % 48;
    for (var r = 0; r < 5; r++) {
      for (var col = -1; col < 10; col++) {
        var bx = col * 48 + (r % 2 ? 24 : 0) - off;
        var by = groundY + 22 + r * 26;
        c.fillStyle = 'rgba(0,0,0,' + (0.12 + ((r * 3 + col) % 4) * 0.04) + ')';
        c.fillRect(bx + 2, by, 44, 22);
        c.fillStyle = 'rgba(255,255,255,0.045)';
        c.fillRect(bx + 2, by, 44, 2);
      }
    }
    // 달콤한 이음매 하이라이트
    c.fillStyle = rgba(pal.accent, 0.5);
    c.fillRect(0, groundY, W, 2.5);
    c.fillStyle = 'rgba(0,0,0,0.35)';
    c.fillRect(0, groundY + 16, W, 3);
    // 반짝임 점
    for (var i = 0; i < 10; i++) {
      var sx = ((i * 79 - camX * 1) % (W + 20) + W + 20) % (W + 20) - 10;
      var sy = groundY + 28 + (i * 37) % 120;
      c.fillStyle = rgba(pal.accent, 0.18 + 0.12 * Math.sin(t * 3 + i));
      circ(c, sx, sy, 1.6); c.fill();
    }
  }

  function drawPlatform(c, stageIdx, x, y, w, t) {
    // 빵 선반 플랫폼 (y = 상단 표면)
    var st = STAGES[stageIdx] || STAGES[0];
    var wood = st.id === 'ovenDungeon' ? '#5a3a2a' : (st.id === 'blackAltar' ? '#2a1a36' : (st.id === 'sugarCitadel' ? '#d88ad0' : '#a8703c'));
    var top = st.id === 'ovenDungeon' ? '#8a5a3c' : (st.id === 'blackAltar' ? '#6a3a8a' : (st.id === 'sugarCitadel' ? '#ffe0f4' : '#f2c078'));
    c.fillStyle = wood; rr(c, x, y, w, 14, 5); c.fill();
    c.fillStyle = top; rr(c, x, y, w, 6, 3); c.fill();
    // 빵 조각 장식
    c.fillStyle = 'rgba(0,0,0,0.22)';
    for (var i = 0; i < Math.floor(w / 34); i++) { rr(c, x + 12 + i * 34, y + 8, 12, 3, 1.5); c.fill(); }
    // 지지 사슬/빵
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 10, y + 14); c.lineTo(x + 10, y + 22); c.moveTo(x + w - 10, y + 14); c.lineTo(x + w - 10, y + 22); c.stroke();
  }

  // --------------------------------------------------------------------------
  //  대화 초상화 8종 (size×size 정사각 캔버스에 그린다)
  // --------------------------------------------------------------------------
  function drawPortrait(c, who, x, y, size, t) {
    t = t || 0;
    c.save();
    c.translate(x, y);
    var s = size / 96;
    c.scale(s, s);
    // 배경 원
    var bgs = {
      croa: ['#2f9bb5', '#0d3d52'], tony: ['#d08a3e', '#5a2e12'], millet: ['#9a7ad0', '#2e1a52'],
      golem: ['#e6d2a8', '#6a5230'], ignis: ['#ff8a3a', '#4a1408'], sugaren: ['#ff7ad0', '#5a1a6a'],
      sourdough: ['#8a3ad0', '#14061f'], narrator: ['#e0b04a', '#4a2a08']
    };
    var bg = bgs[who] || bgs.narrator;
    c.fillStyle = rg(c, 48, 40, 4, 48, 48, 60, [[0, bg[0]], [1, bg[1]]]);
    c.beginPath(); c.arc(48, 48, 46, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,230,160,0.7)'; c.lineWidth = 3; c.beginPath(); c.arc(48, 48, 45, 0, TAU); c.stroke();
    c.save();
    c.beginPath(); c.arc(48, 48, 43, 0, TAU); c.clip();
    var bob = Math.sin(t * 2.4) * 1.4;
    if (who === 'croa') {
      c.fillStyle = '#a34a22'; c.beginPath(); c.moveTo(26, 62); c.quadraticCurveTo(40, 46, 56, 56); c.quadraticCurveTo(70, 50, 72, 68); c.lineTo(70, 96); c.lineTo(24, 96); c.closePath(); c.fill();
      c.fillStyle = '#22879c'; rr(c, 22, 78, 52, 24, 10); c.fill();
      c.fillStyle = '#fff6e2'; c.beginPath(); c.moveTo(38, 80); c.lineTo(58, 80); c.lineTo(62, 96); c.lineTo(34, 96); c.closePath(); c.fill();
      c.fillStyle = '#ffd6ad'; c.beginPath(); c.arc(48, 56 + bob, 21, 0, TAU); c.fill();
      c.fillStyle = '#c05a28'; c.beginPath(); c.moveTo(27, 54); c.quadraticCurveTo(34, 34, 50, 38); c.quadraticCurveTo(44, 45, 62, 47); c.quadraticCurveTo(50, 50, 42, 47); c.closePath(); c.fill();
      c.fillStyle = '#2a1a12'; ell(c, 56, 58 + bob, 3.4, 4.6); c.fill(); c.fillStyle = '#fff'; circ(c, 57, 56.5 + bob, 1.2); c.fill();
      c.strokeStyle = '#8a3b1e'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(53, 67 + bob); c.quadraticCurveTo(57, 71 + bob, 62, 66 + bob); c.stroke();
      c.fillStyle = '#ff7a6a'; circ(c, 61, 62 + bob, 3.2); c.fill();
      // 토크
      c.fillStyle = '#fffdf6'; rr(c, 28, 36 + bob, 40, 12, 5); c.fill(); circ(c, 36, 28 + bob, 12); c.fill(); circ(c, 50, 22 + bob, 13); c.fill(); circ(c, 62, 29 + bob, 10); c.fill();
      c.fillStyle = '#ffcf5a'; star(c, 48, 42 + bob, 5.5, 2.2, 4, 0); c.fill();
      // 망토
      c.fillStyle = '#e0453c'; c.beginPath(); c.moveTo(20, 96); c.quadraticCurveTo(24, 78, 34, 80); c.lineTo(34, 96); c.closePath(); c.fill();
    } else if (who === 'tony') {
      c.fillStyle = '#f2d9b0'; rr(c, 20, 80, 56, 24, 10); c.fill();
      c.fillStyle = '#ffd0a0'; c.beginPath(); c.arc(48, 58 + bob, 22, 0, TAU); c.fill();
      c.fillStyle = '#e8dcc8'; c.beginPath(); c.ellipse(48, 34 + bob, 24, 12, 0, 0, Math.PI); c.fill();
      c.fillStyle = '#c04a2a'; rr(c, 22, 30 + bob, 52, 8, 4); c.fill();
      c.fillStyle = '#3a2414'; ell(c, 38, 56 + bob, 2.8, 2); c.fill(); ell(c, 58, 56 + bob, 2.8, 2); c.fill();
      // 콧수염
      c.beginPath(); c.moveTo(48, 64 + bob); c.quadraticCurveTo(38, 62 + bob, 34, 68 + bob); c.quadraticCurveTo(42, 68 + bob, 48, 67 + bob); c.quadraticCurveTo(54, 68 + bob, 62, 68 + bob); c.quadraticCurveTo(58, 62 + bob, 48, 64 + bob); c.fill();
      c.fillStyle = '#ff9a7a'; circ(c, 34, 64 + bob, 4); c.fill(); circ(c, 62, 64 + bob, 4); c.fill();
      c.strokeStyle = '#7a3a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(42, 73 + bob); c.quadraticCurveTo(48, 77 + bob, 54, 73 + bob); c.stroke();
    } else if (who === 'millet') {
      c.fillStyle = '#6a5aa0'; rr(c, 20, 82, 56, 24, 10); c.fill();
      c.fillStyle = '#ffe0c8'; c.beginPath(); c.arc(48, 58 + bob, 21, 0, TAU); c.fill();
      c.fillStyle = '#d8d0e8'; c.beginPath(); c.arc(48, 32 + bob, 16, 0, TAU); c.fill(); c.fillStyle = '#b8b0d0'; rr(c, 30, 32 + bob, 36, 6, 3); c.fill();
      c.strokeStyle = '#4a3a2a'; c.lineWidth = 2.5; c.beginPath(); c.arc(38, 58 + bob, 7, 0, TAU); c.stroke(); c.beginPath(); c.arc(58, 58 + bob, 7, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(45, 58 + bob); c.lineTo(51, 58 + bob); c.stroke();
      c.fillStyle = '#4a3a2a'; circ(c, 38, 58 + bob, 2); c.fill(); circ(c, 58, 58 + bob, 2); c.fill();
      c.strokeStyle = '#a05a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(42, 72 + bob); c.quadraticCurveTo(48, 74 + bob, 54, 72 + bob); c.stroke();
    } else if (who === 'golem') {
      c.fillStyle = '#e6d2a8'; c.beginPath(); c.moveTo(18, 96); c.quadraticCurveTo(14, 50, 30, 36); c.quadraticCurveTo(48, 18, 66, 36); c.quadraticCurveTo(82, 50, 78, 96); c.closePath(); c.fill();
      c.fillStyle = '#c8b088'; rr(c, 22, 58, 52, 8, 4); c.fill();
      c.fillStyle = '#2a1c10'; ell(c, 37, 46, 6, 8); c.fill(); ell(c, 59, 46, 6, 8); c.fill();
      c.fillStyle = '#ff8a2a'; circ(c, 38, 45, 2.4); c.fill(); circ(c, 58, 45, 2.4); c.fill();
      c.fillStyle = '#3a2414'; rr(c, 36, 62, 24, 8, 4); c.fill();
      c.fillStyle = '#fff6de'; for (var k = 0; k < 3; k++) { c.beginPath(); c.moveTo(39 + k * 7, 62); c.lineTo(42 + k * 7, 68); c.lineTo(45 + k * 7, 62); c.closePath(); c.fill(); }
      c.fillStyle = '#ffd45a'; star(c, 48, 26, 7, 2.6, 4, 0); c.fill();
    } else if (who === 'ignis') {
      c.fillStyle = '#2e1e1a'; rr(c, 24, 30 + bob, 48, 48, 12); c.fill();
      c.fillStyle = '#c07a2a'; rr(c, 24, 30 + bob, 48, 8, 4); c.fill();
      c.fillStyle = '#120a08'; rr(c, 31, 50 + bob, 34, 9, 3); c.fill();
      c.fillStyle = '#ffb02a'; circ(c, 40, 55 + bob, 3.6); c.fill(); circ(c, 57, 55 + bob, 3.6); c.fill();
      c.fillStyle = '#ff7a2a'; c.beginPath(); c.moveTo(38, 30 + bob); c.quadraticCurveTo(34, 12 + bob, 46, 20 + bob); c.quadraticCurveTo(50, 4 + bob, 56, 22 + bob); c.quadraticCurveTo(62, 12 + bob, 60, 30 + bob); c.closePath(); c.fill();
      c.fillStyle = '#5a3a2e'; rr(c, 18, 80, 60, 20, 8); c.fill();
      c.fillStyle = '#ff9a2a'; rr(c, 38, 84, 20, 12, 4); c.fill();
    } else if (who === 'sugaren') {
      c.fillStyle = '#ff9ad8'; c.beginPath(); c.moveTo(22, 96); c.quadraticCurveTo(18, 70, 32, 62); c.lineTo(64, 62); c.quadraticCurveTo(78, 70, 74, 96); c.closePath(); c.fill();
      c.fillStyle = '#ffe0c4'; c.beginPath(); c.arc(48, 54 + bob, 19, 0, TAU); c.fill();
      c.fillStyle = '#ff9ad8'; c.beginPath(); c.moveTo(29, 52); c.quadraticCurveTo(20, 74, 28, 86); c.quadraticCurveTo(34, 68, 36, 50); c.closePath(); c.fill(); c.beginPath(); c.moveTo(67, 52); c.quadraticCurveTo(76, 74, 68, 86); c.quadraticCurveTo(62, 68, 60, 50); c.closePath(); c.fill();
      c.fillStyle = '#7a1a6a'; ell(c, 41, 54 + bob, 3, 4.4); c.fill(); ell(c, 56, 54 + bob, 3, 4.4); c.fill();
      c.fillStyle = '#ff9ae8'; circ(c, 42, 53 + bob, 1.3); c.fill(); circ(c, 57, 53 + bob, 1.3); c.fill();
      c.strokeStyle = '#b03a7a'; c.lineWidth = 2; c.beginPath(); c.arc(48, 62 + bob, 5, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = '#e05ab0'; c.beginPath(); c.moveTo(26, 38 + bob); c.quadraticCurveTo(38, 8 + bob, 70, 4 + bob); c.quadraticCurveTo(52, 24 + bob, 68, 38 + bob); c.closePath(); c.fill();
      c.fillStyle = '#fff'; rr(c, 24, 34 + bob, 48, 8, 4); c.fill();
    } else if (who === 'sourdough') {
      c.fillStyle = '#2c1436'; c.beginPath(); c.moveTo(16, 96); c.quadraticCurveTo(20, 70, 48, 64); c.quadraticCurveTo(76, 70, 80, 96); c.closePath(); c.fill();
      c.fillStyle = '#c9b9e0'; c.beginPath(); c.arc(48, 52 + bob, 19, 0, TAU); c.fill();
      c.fillStyle = '#ff5ae0'; ell(c, 41, 50 + bob, 3.8, 2.8); c.fill(); ell(c, 55, 50 + bob, 3.8, 2.8); c.fill();
      glow(c, 41, 50 + bob, 12, '#ff5ae0', 0.6); glow(c, 55, 50 + bob, 12, '#ff5ae0', 0.6);
      c.fillStyle = '#2a1430'; c.beginPath(); c.moveTo(35, 60 + bob); c.quadraticCurveTo(48, 80 + bob, 61, 60 + bob); c.quadraticCurveTo(55, 68 + bob, 48, 66 + bob); c.quadraticCurveTo(41, 68 + bob, 35, 60 + bob); c.closePath(); c.fill();
      c.fillStyle = '#1e0e26'; c.beginPath(); c.moveTo(27, 34 + bob); c.quadraticCurveTo(20, 14 + bob, 36, 16 + bob); c.quadraticCurveTo(48, 2 + bob, 60, 16 + bob); c.quadraticCurveTo(76, 14 + bob, 69, 34 + bob); c.closePath(); c.fill();
      c.fillStyle = '#c9a23a'; rr(c, 26, 30 + bob, 44, 7, 3); c.fill();
      c.fillStyle = '#ffd45a'; for (var cr = -1; cr <= 1; cr++) { c.beginPath(); c.moveTo(48 + cr * 13 - 5, 30 + bob); c.lineTo(48 + cr * 13, 16 + bob); c.lineTo(48 + cr * 13 + 5, 30 + bob); c.closePath(); c.fill(); }
    } else {
      // narrator — 밀 이삭 원형 문장
      c.strokeStyle = '#ffe6a6'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(48, 76); c.lineTo(48, 28); c.stroke();
      for (var g = 0; g < 5; g++) {
        c.beginPath(); c.moveTo(48, 70 - g * 9); c.lineTo(34, 62 - g * 9); c.moveTo(48, 70 - g * 9); c.lineTo(62, 62 - g * 9); c.stroke();
      }
      c.fillStyle = '#ffe6a6'; star(c, 48, 20, 8, 3, 4, 0); c.fill();
      c.fillStyle = '#c98a2a'; rr(c, 42, 74, 12, 12, 3); c.fill();
    }
    c.restore();
    // 반짝임 테두리
    c.fillStyle = 'rgba(255,240,200,0.65)';
    sparkle(c, 86, 18, 5 + Math.sin(t * 3) * 1.2, '#fff6c4');
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기
  // --------------------------------------------------------------------------
  return {
    version: '1.0',
    GROUND_Y: GROUND_Y,
    WEAPONS: WEAPONS,
    WEAPON_MAP: WEAPON_MAP,
    RARITY_COL: RARITY_COL,
    ENEMIES: ENEMIES,
    BOSSES: BOSSES,
    STAGES: STAGES,
    drawHero: drawHero,
    drawBreadWeapon: drawBreadWeapon,
    drawWeaponAt: drawWeaponAt,
    drawEnemy: drawEnemy,
    drawBoss: drawBoss,
    drawStageBackground: drawStageBackground,
    drawGround: drawGround,
    drawPlatform: drawPlatform,
    drawPortrait: drawPortrait
  };
})();
