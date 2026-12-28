/* ============================================================================
 *  ArcaneCodexSprites — 아르카나 코덱스: 잃어버린 서가 ULTRA 코드 아트 모듈 (#009)
 *  (도서관 정리 머지 → 다크 판타지 고딕 유화 + 금박 양장 장식풍 카드 덱빌더 액션 RPG)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트:
 *   · 마지막 사서 「세린」(호흡 · 시전 자세/속성 오라 · 금박 방패 · 피격)
 *   · 금서의 화신 몬스터 12종 — 종이 나방 · 잉크방울 · 활자 골렘 · 묵몰이 귀신 ·
 *     심연 거머리 · 가짜 책 상자 · 유리 별매 · 성운 구체 · 별자리 필사승 ·
 *     금서 사냥개 · 저주 인장 · 금서의 그림자
 *   · 타락한 책의 화신 보스 4종 — 타버린 서장 아그니스 · 먹빛 심연 노크티스 ·
 *     별을 삼킨 성서 루미나 · 금서의 왕 그리모아르(2페이즈)
 *   · 촛불 서가 배경 4종(양피지 탑 · 잉크 지하묘지 · 유리 천문대 · 봉인된 금서고) +
 *     타이틀 대서고 장면 + 촛불 휴게실 장면
 *   · 가죽 장정 카드 일러스트 36종(4속성 × 9모티프) · 금박 필리그리 프레임 · 아이콘 30종
 *   · 잉크 먼지 파티클 · 연쇄 폭발(CHAIN BURST) FX · 참격/탄환 FX
 *
 *  POINT STUDIO 공용 에셋 — assets/code/arcane-codex-sprites.js
 *  모든 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 전역 상태 의존 없음).
 * ========================================================================== */
window.ArcaneCodexSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Serif KR","Nanum Myeongjo","Apple SD Gothic Neo","Malgun Gothic",Georgia,serif';
  var FONT_UI = '"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

  // --------------------------------------------------------------------------
  //  속성 · 서가 테마 팔레트
  // --------------------------------------------------------------------------
  var ELEM = {
    flame:   { key: 'flame',   ko: '화염', en: 'FLAME',   c1: '#ffb056', c2: '#ff4a2a', glow: '#ffe0a0', deep: '#5a1608', ink: '#2a0a06' },
    frost:   { key: 'frost',   ko: '서리', en: 'FROST',   c1: '#b8f0ff', c2: '#2f8fff', glow: '#ecfaff', deep: '#0b2a4a', ink: '#06121f' },
    radiant: { key: 'radiant', ko: '성광', en: 'RADIANT', c1: '#fff0a8', c2: '#e8a020', glow: '#fffbe0', deep: '#5a3a08', ink: '#2a1c04' },
    abyss:   { key: 'abyss',   ko: '심연', en: 'ABYSS',   c1: '#d0b0ff', c2: '#6a2bd8', glow: '#efe2ff', deep: '#2a1050', ink: '#120622' }
  };
  var ELEM_ORDER = ['flame', 'frost', 'radiant', 'abyss'];

  var SHELVES = [
    { id: 'parchment', no: 1, name: '양피지 탑', sub: '타버린 서장', emoji: '📜',
      bg: ['#2a1408', '#3d1e0e', '#140704'], wall: '#3a1c0c', wall2: '#1c0b04',
      accent: '#ffb050', accent2: '#ff6a2a', glow: '#ffd890',
      book: ['#7a3a1a', '#a84a1e', '#c98a3a', '#5a2a12', '#3a1a0c', '#8a5a24', '#6a2a14', '#b06a2a'],
      candle: '#ffb050', shade: '#100604', glass: ['#ffd27a', '#ff8a3a', '#a83a12', '#5a1a08'] },
    { id: 'catacomb', no: 2, name: '잉크 지하묘지', sub: '먹빛 심연', emoji: '🕯️',
      bg: ['#04141a', '#0b2a30', '#020b10'], wall: '#0c2a30', wall2: '#041218',
      accent: '#5fd0d8', accent2: '#2f8fa8', glow: '#9ff0e8',
      book: ['#123a42', '#1a4a52', '#0e2a34', '#2a5a60', '#0a2028', '#1f3a50', '#16404a', '#0c2830'],
      candle: '#7fe8e0', shade: '#020a0e', glass: ['#9ff0e8', '#3fb8c8', '#156a7a', '#062a34'] },
    { id: 'observatory', no: 3, name: '유리 천문대', sub: '별을 삼킨 성서', emoji: '🔭',
      bg: ['#0a0c2a', '#1a1c4a', '#05051a'], wall: '#141a44', wall2: '#080a24',
      accent: '#9fb8ff', accent2: '#5f7fe0', glow: '#e4ecff',
      book: ['#2a3a7a', '#3a4a9a', '#1a2a5a', '#4a5ab0', '#121a44', '#2f2a7a', '#22306a', '#1a2050'],
      candle: '#b8c8ff', shade: '#04041a', glass: ['#ffffff', '#9fb8ff', '#5f7fe0', '#1a2a6a'] },
    { id: 'forbidden', no: 4, name: '봉인된 금서고', sub: '금서의 왕', emoji: '⛓️',
      bg: ['#1a0608', '#360c10', '#0c0304'], wall: '#3a0c10', wall2: '#160406',
      accent: '#ff5a6a', accent2: '#c01e2e', glow: '#ffd0a0',
      book: ['#5a1018', '#7a1a1e', '#3a0a10', '#8a2a24', '#2a0608', '#6a1420', '#4a0e14', '#9a3a2a'],
      candle: '#ff6a5a', shade: '#0a0204', glass: ['#ffe0b0', '#ff6a5a', '#a81a2a', '#3a0808'] }
  ];

  // --------------------------------------------------------------------------
  //  헬퍼
  // --------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(k) { k = clamp01(k); return k * k * (3 - 2 * k); }

  var _hc = {};
  function hexA(hex, a) {
    var k = hex + '|' + (Math.round(a * 1000) / 1000);
    if (_hc[k]) return _hc[k];
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var s = 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
    _hc[k] = s; return s;
  }
  var _mc = {};
  function mixHex(ha, hb, k) {
    k = clamp01(k);
    if (k < 0.02) return ha; if (k > 0.98) return hb;
    var q = Math.round(k * 24), key = ha + '|' + hb + '|' + q;
    if (_mc[key]) return _mc[key];
    function rgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    var a = rgb(ha), b = rgb(hb), t = q / 24;
    var out = 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
    _mc[key] = out; return out;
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
  function rrPath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  function rr(c, x, y, w, h, r, fill, stroke, lw) {
    rrPath(c, x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } }
  function ring(c, x, y, r, color, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = color; c.lineWidth = lw || 1; c.stroke(); }
  function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hash2(a, b) { var h = (a * 374761393 + b * 668265263) >>> 0; h = (h ^ (h >>> 13)) * 1274126177 >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function star4(c, x, y, r, inner, rot, fill) {
    c.beginPath();
    for (var i = 0; i < 8; i++) {
      var rr2 = i % 2 ? inner : r, a = (rot || 0) + i * Math.PI / 4;
      var px = x + Math.cos(a) * rr2, py = y + Math.sin(a) * rr2;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
  }

  // 금박 필리그리 코너 장식 (rot: 0=좌상, 1=우상, 2=우하, 3=좌하)
  function drawFiligreeCorner(c, x, y, size, rot, color, lw) {
    c.save();
    c.translate(x, y); c.rotate(rot * Math.PI / 2); c.scale(size / 60, size / 60);
    var col = color || '#d9a94a'; c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round';
    c.lineWidth = (lw || 1.4) * 60 / size; c.beginPath();
    c.moveTo(2, 22); c.bezierCurveTo(2, 8, 8, 2, 22, 2);
    c.moveTo(2, 34); c.bezierCurveTo(2, 16, 4, 10, 10, 6);
    c.moveTo(8, 8); c.quadraticCurveTo(22, 8, 24, 22); c.quadraticCurveTo(12, 22, 8, 8);
    c.moveTo(20, 4); c.bezierCurveTo(34, 2, 42, 8, 40, 16); c.bezierCurveTo(34, 14, 28, 10, 24, 6);
    c.moveTo(4, 20); c.bezierCurveTo(2, 34, 8, 42, 16, 40); c.bezierCurveTo(14, 34, 10, 28, 6, 24);
    c.stroke();
    c.beginPath(); c.arc(8, 8, 2.4, 0, TAU); c.fill();
    c.beginPath(); c.arc(46, 46, 1.5, 0, TAU); c.fill();
    c.beginPath(); c.arc(40, 26, 1.2, 0, TAU); c.fill();
    c.beginPath(); c.arc(26, 40, 1.2, 0, TAU); c.fill();
    c.restore();
  }

  function drawGoldFrame(c, x, y, w, h, r, o) {
    o = o || {};
    var g = o.gold || '#d9a94a', g2 = o.gold2 || '#8a5a16', g3 = o.gold3 || '#ffe9a8';
    c.save();
    rrPath(c, x, y, w, h, r || 8);
    var grad = lg(c, x, y, x + w, y + h, [[0, g3], [0.35, g], [0.6, g2], [0.85, g], [1, g3]]);
    c.strokeStyle = grad; c.lineWidth = o.lw || 2.2; c.stroke();
    rrPath(c, x + 3, y + 3, w - 6, h - 6, Math.max(2, (r || 8) - 2));
    c.strokeStyle = hexA(g, 0.45); c.lineWidth = 1; c.stroke();
    if (o.corners !== false) {
      var s = Math.min(w, h) * 0.22;
      drawFiligreeCorner(c, x + 2, y + 2, s, 0, g, 1.2);
      drawFiligreeCorner(c, x + w - 2, y + 2, s, 1, g, 1.2);
      drawFiligreeCorner(c, x + w - 2, y + h - 2, s, 2, g, 1.2);
      drawFiligreeCorner(c, x + 2, y + h - 2, s, 3, g, 1.2);
    }
    c.restore();
  }

  function drawVignette(c, W, H, strength) {
    var k = strength === undefined ? 0.5 : strength;
    var g = rg(c, W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.72, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(4,2,6,' + k + ')']]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  // --------------------------------------------------------------------------
  //  촛불 서가 배경 (4종) — 정적 레이어는 오프스크린 캐시
  // --------------------------------------------------------------------------
  var _bgCache = {};

  function candlePositions(shelfIdx, W, H) {
    // W=390 기준 좌표를 비율로 변환
    var sx = W / 390, sy = H / 800;
    var base = [
      [[16, 168], [22, 262], [72, 332], [374, 150], [368, 250], [320, 340],
       [150, 46], [172, 42], [195, 41], [218, 42], [240, 46]],
      [[16, 180], [26, 280], [70, 352], [374, 170], [364, 270], [318, 356],
       [150, 46], [172, 42], [195, 41], [218, 42], [240, 46]],
      [[16, 160], [24, 250], [72, 326], [374, 140], [366, 240], [320, 330],
       [150, 46], [172, 42], [195, 41], [218, 42], [240, 46]],
      [[16, 172], [24, 268], [72, 338], [374, 156], [366, 256], [320, 344],
       [150, 46], [172, 42], [195, 41], [218, 42], [240, 46]]
    ];
    var arr = base[shelfIdx % 4];
    return arr.map(function (p) { return [p[0] * sx, p[1] * sy]; });
  }

  function paintBackgroundStatic(g, W, H, shelfIdx, th) {
    var sx = W / 390, sy = H / 800;
    g.save();
    // 1) 기본 벽면 그라데이션
    g.fillStyle = lg(g, 0, 0, 0, H, [[0, th.bg[0]], [0.45, th.bg[1]], [0.68, th.wall2], [1, th.bg[2]]]);
    g.fillRect(0, 0, W, H);

    // 2) 중앙 아치 창 / 장미창
    var cx = 195 * sx, cy = 150 * sy;
    // 창 뒤 후광
    g.fillStyle = rg(g, cx, cy, 10 * sx, cx, cy, 210 * sx, [[0, hexA(th.glow, 0.35)], [0.5, hexA(th.accent, 0.12)], [1, hexA(th.accent, 0)]]);
    g.fillRect(0, 0, W, H * 0.62);

    // 아치 창 모양
    function archPath(c, x, y, w, h) {
      c.beginPath();
      c.moveTo(x, y + h);
      c.lineTo(x, y + w * 0.5);
      c.quadraticCurveTo(x, y, x + w / 2, y - h * 0.06);
      c.quadraticCurveTo(x + w, y, x + w, y + w * 0.5);
      c.lineTo(x + w, y + h);
      c.closePath();
    }
    var wx = cx - 62 * sx, wy = cy - 86 * sy, ww = 124 * sx, wh = 176 * sy;
    // 돌 프레임
    archPath(g, wx - 8 * sx, wy - 4 * sy, ww + 16 * sx, wh + 12 * sy);
    g.fillStyle = lg(g, wx, wy, wx + ww, wy + wh, [[0, '#4a3826'], [0.5, '#2a1e12'], [1, '#120c06']]);
    g.fill();
    g.strokeStyle = hexA(th.accent, 0.55); g.lineWidth = 2 * sx; g.stroke();
    // 창 유리
    g.save();
    archPath(g, wx, wy, ww, wh); g.clip();
    g.fillStyle = rg(g, cx, cy - 10 * sy, 4 * sx, cx, cy, ww * 0.78, [[0, th.glass[0]], [0.35, th.glass[1]], [0.7, th.glass[2]], [1, th.glass[3]]]);
    g.fillRect(wx, wy - 10 * sy, ww, wh + 20 * sy);
    // 스테인드 글라스 무늬 (장미창)
    var roseY = cy - 22 * sy;
    for (var ringI = 3; ringI >= 1; ringI--) {
      var n = ringI * 6;
      for (var k = 0; k < n; k++) {
        var a0 = (k / n) * TAU + ringI * 0.21, a1 = ((k + 0.82) / n) * TAU + ringI * 0.21;
        var rr0 = 8 * sx + (ringI - 1) * 16 * sx, rr1 = 8 * sx + ringI * 16 * sx;
        g.beginPath();
        g.moveTo(cx + Math.cos(a0) * rr0, roseY + Math.sin(a0) * rr0 * 1.18);
        g.lineTo(cx + Math.cos(a0) * rr1, roseY + Math.sin(a0) * rr1 * 1.18);
        g.lineTo(cx + Math.cos(a1) * rr1, roseY + Math.sin(a1) * rr1 * 1.18);
        g.lineTo(cx + Math.cos(a1) * rr0, roseY + Math.sin(a1) * rr0 * 1.18);
        g.closePath();
        g.fillStyle = hexA((k + ringI) % 2 ? th.glass[0] : (k + ringI) % 3 ? th.glass[1] : th.glass[2], 0.5 + 0.25 * hash2(k, ringI));
        g.fill();
        g.strokeStyle = 'rgba(10,6,4,.75)'; g.lineWidth = 1.4 * sx; g.stroke();
      }
    }
    ell(g, cx, roseY, 8.5 * sx, 10 * sy, hexA(th.glow, 0.92));
    ring(g, cx, roseY, 49 * sx, 'rgba(10,6,4,.6)', 2.6 * sx);
    // 창살
    g.strokeStyle = 'rgba(8,5,4,.7)'; g.lineWidth = 2.2 * sx;
    g.beginPath(); g.moveTo(cx, wy - 8 * sy); g.lineTo(cx, wy + wh); g.moveTo(wx, roseY); g.lineTo(wx + ww, roseY); g.stroke();
    // 아래쪽 창 패널 (세로 능선)
    for (var p = 1; p < 4; p++) {
      g.strokeStyle = 'rgba(8,5,4,.55)'; g.lineWidth = 1.6 * sx;
      g.beginPath(); g.moveTo(wx + p * ww / 4, roseY + 50 * sy); g.lineTo(wx + p * ww / 4, wy + wh); g.stroke();
    }
    g.restore();
    // 창 테두리 금장
    archPath(g, wx, wy, ww, wh); g.strokeStyle = hexA('#e8c070', 0.5); g.lineWidth = 1.4 * sx; g.stroke();

    // 3) 좌우 벽면 책장
    function shelf(x0, w0) {
      var top = 84 * sy, bot = 470 * sy, rows = 5, rh = (bot - top) / rows;
      g.fillStyle = lg(g, x0, 0, x0 + w0, 0, [[0, '#150a06'], [0.5, th.wall], [1, '#0c0504']]);
      g.fillRect(x0, top - 8 * sy, w0, bot - top + 16 * sy);
      // 왕관 몰딩
      g.fillStyle = lg(g, x0, top - 12 * sy, x0, top - 4 * sy, [[0, '#8a6a34'], [1, '#3a2610']]);
      g.fillRect(x0 - 2 * sx, top - 12 * sy, w0 + 4 * sx, 8 * sy);
      for (var r = 0; r < rows; r++) {
        var y0 = top + r * rh;
        // 책
        var bx = x0 + 4 * sx, rnd = mulberry(1000 + shelfIdx * 97 + r * 13 + Math.round(x0));
        while (bx < x0 + w0 - 5 * sx) {
          var bw = (5 + rnd() * 6) * sx, bh = (rh - 8 * sy) * (0.62 + rnd() * 0.33);
          var col = th.book[Math.floor(rnd() * th.book.length)];
          var lean = rnd() < 0.12 ? (rnd() - 0.5) * 0.22 : 0;
          g.save();
          g.translate(bx + bw / 2, y0 + rh - 3 * sy);
          g.rotate(lean);
          g.fillStyle = lg(g, -bw / 2, 0, bw / 2, 0, [[0, hexA(col, 0.75)], [0.45, col], [0.55, mixHex(col, '#ffffff', 0.18)], [1, hexA(col, 0.7)]]);
          g.fillRect(-bw / 2, -bh, bw, bh);
          // 금박 띠
          g.fillStyle = hexA('#e8c070', 0.55);
          g.fillRect(-bw / 2, -bh + bh * 0.16, bw, 1.3 * sy);
          g.fillRect(-bw / 2, -bh + bh * 0.78, bw, 1.3 * sy);
          g.fillStyle = hexA('#e8c070', 0.35);
          g.fillRect(-bw / 2 + bw * 0.25, -bh * 0.5, bw * 0.5, bh * 0.14);
          g.restore();
          bx += bw + (0.5 + rnd() * 1.2) * sx;
          if (rnd() < 0.08 && bx < x0 + w0 - 16 * sx) bx += 6 * sx;
        }
        // 선반 판
        g.fillStyle = lg(g, 0, y0 + rh - 3 * sy, 0, y0 + rh + 3 * sy, [[0, '#6a4a22'], [0.5, '#2a1a0a'], [1, '#0c0602']]);
        g.fillRect(x0 - 2 * sx, y0 + rh - 3 * sy, w0 + 4 * sx, 6 * sy);
      }
      // 세로 기둥
      g.fillStyle = lg(g, 0, top, 0, bot, [[0, '#5a3e1e'], [0.5, '#2a1a0c'], [1, '#120904']]);
      g.fillRect(x0 - 6 * sx, top - 12 * sy, 6 * sx, bot - top + 16 * sy);
      g.fillRect(x0 + w0, top - 12 * sy, 6 * sx, bot - top + 16 * sy);
    }
    shelf(0, 74 * sx);
    shelf(316 * sx, 74 * sx);

    // 4) 벽 기둥 (창 양옆)
    [88, 286].forEach(function (px0) {
      var x = px0 * sx;
      g.fillStyle = lg(g, x, 0, x + 16 * sx, 0, [[0, '#1a0e08'], [0.4, th.wall], [0.65, hexA(th.accent, 0.28)], [1, '#0e0604']]);
      g.fillRect(x, 58 * sy, 16 * sx, 476 * sy);
      // 주두 장식
      g.fillStyle = lg(g, x - 3 * sx, 58 * sy, x + 19 * sx, 74 * sy, [[0, '#e0c070'], [0.5, '#8a5a1a'], [1, '#e0c070']]);
      g.fillRect(x - 3 * sx, 58 * sy, 22 * sx, 6 * sy);
      g.fillStyle = hexA('#e8c070', 0.4); g.fillRect(x - 3 * sx, 64 * sy, 22 * sx, 1.4 * sy);
      g.fillRect(x - 3 * sx, 528 * sy, 22 * sx, 6 * sy);
    });

    // 5) 샹들리에 (금박 고리 + 촛대)
    g.save();
    g.strokeStyle = hexA('#c89a44', 0.9); g.lineWidth = 2 * sx;
    g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, 28 * sy); g.stroke();
    g.beginPath(); g.ellipse(cx, 46 * sy, 62 * sx, 11 * sy, 0, 0, TAU); g.stroke();
    g.beginPath(); g.ellipse(cx, 46 * sy, 40 * sx, 7 * sy, 0, 0, TAU); g.stroke();
    for (var ci = -2; ci <= 2; ci++) {
      var chx = cx + ci * 22 * sx, chy = 46 * sy - Math.abs(ci) * 1.5 * sy;
      g.fillStyle = '#e8d8b0'; g.fillRect(chx - 2 * sx, chy - 7 * sy, 4 * sx, 8 * sy);
      g.fillStyle = hexA('#e8c070', 0.85); g.fillRect(chx - 2.6 * sx, chy, 5.2 * sx, 1.6 * sy);
    }
    g.restore();

    // 6) 진홍 벨벳 커튼 (상단 좌우)
    function drape(dir) {
      g.save();
      g.translate(dir < 0 ? 0 : W, 0); g.scale(dir < 0 ? 1 : -1, 1);
      g.fillStyle = lg(g, 0, 0, 90 * sx, 150 * sy, [[0, '#7a1424'], [0.5, '#4a0a16'], [1, '#26050c']]);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(96 * sx, 0);
      g.bezierCurveTo(78 * sx, 34 * sy, 46 * sx, 52 * sy, 34 * sx, 96 * sy);
      g.bezierCurveTo(22 * sx, 136 * sy, 14 * sx, 168 * sy, 8 * sx, 210 * sy);
      g.bezierCurveTo(16 * sx, 160 * sy, 20 * sx, 108 * sy, 10 * sx, 72 * sy);
      g.bezierCurveTo(6 * sx, 44 * sy, 2 * sx, 20 * sy, 0, 0);
      g.closePath(); g.fill();
      g.strokeStyle = hexA('#e8c070', 0.5); g.lineWidth = 1.4 * sx;
      g.beginPath(); g.moveTo(8 * sx, 4 * sy); g.bezierCurveTo(60 * sx, 18 * sy, 40 * sx, 60 * sy, 26 * sx, 108 * sy); g.stroke();
      g.strokeStyle = hexA('#26050c', 0.6); g.lineWidth = 2 * sx;
      g.beginPath(); g.moveTo(40 * sx, 4 * sy); g.bezierCurveTo(58 * sx, 30 * sy, 34 * sx, 58 * sy, 24 * sx, 104 * sy); g.stroke();
      g.restore();
    }
    drape(-1); drape(1);

    // 7) 바닥 (마호가니 마루 + 원형 마법진 카펫)
    var floorY = 470 * sy;
    g.fillStyle = lg(g, 0, floorY, 0, H, [[0, '#1c0d08'], [0.4, th.wall2], [1, th.shade]]);
    g.fillRect(0, floorY, W, H - floorY);
    // 마루 판자 원근선
    g.save();
    g.strokeStyle = hexA(th.accent, 0.13); g.lineWidth = 1;
    for (var i = 0; i <= 12; i++) {
      var fx = -W + (i / 12) * W * 3;
      g.beginPath(); g.moveTo(W / 2 + (fx - W / 2) * 0.42, floorY); g.lineTo(fx, H); g.stroke();
    }
    for (var j = 1; j <= 5; j++) {
      var yy = floorY + (H - floorY) * (j / 5) * (j / 5);
      g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke();
    }
    g.restore();
    // 바닥 벽 경계 몰딩
    g.fillStyle = lg(g, 0, floorY - 4 * sy, 0, floorY + 6 * sy, [[0, '#7a5a2a'], [0.5, '#2a1a0a'], [1, '#0a0502']]);
    g.fillRect(0, floorY - 4 * sy, W, 10 * sy);

    // 중앙 원형 카펫 + 룬 링
    var rc = { x: W / 2, y: 556 * sy, rx: 168 * sx, ry: 62 * sy };
    g.save();
    g.translate(rc.x, rc.y); g.scale(1, rc.ry / rc.rx);
    g.fillStyle = rg(g, 0, 0, 10 * sx, 0, 0, rc.rx, [[0, hexA(th.accent, 0.3)], [0.55, '#3a0e18'], [0.9, '#22070e'], [1, hexA('#000000', 0)]]);
    g.beginPath(); g.arc(0, 0, rc.rx, 0, TAU); g.fill();
    g.strokeStyle = hexA('#e8c070', 0.55); g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, rc.rx - 6, 0, TAU); g.stroke();
    g.strokeStyle = hexA('#e8c070', 0.35); g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, rc.rx - 18, 0, TAU); g.stroke();
    // 룬 문자 자국
    for (var rn = 0; rn < 24; rn++) {
      var ra = (rn / 24) * TAU;
      g.save(); g.rotate(ra); g.translate(rc.rx - 30, 0); g.rotate(Math.PI / 2);
      g.strokeStyle = hexA(th.glow, 0.5); g.lineWidth = 1.3;
      g.beginPath();
      var hs = hash2(rn, shelfIdx);
      g.moveTo(-3, -5); g.lineTo(hs > 0.5 ? 3 : -2, 0); g.lineTo(-3, 5);
      if (hs > 0.4) { g.moveTo(-3, -2); g.lineTo(4, -2); }
      g.stroke(); g.restore();
    }
    // 안쪽 별 문장
    star4(g, 0, 0, rc.rx * 0.34, rc.rx * 0.14, 0, hexA(th.accent, 0.2));
    g.strokeStyle = hexA('#e8c070', 0.4); g.lineWidth = 1.5;
    star4(g, 0, 0, rc.rx * 0.34, rc.rx * 0.14, 0); g.stroke();
    g.restore();

    // 8) 금박 장식 프레임 테두리
    g.strokeStyle = hexA('#d9a94a', 0.65); g.lineWidth = 2;
    rrPath(g, 5, 5, W - 10, H - 10, 10); g.stroke();
    g.strokeStyle = hexA('#d9a94a', 0.25); g.lineWidth = 1;
    rrPath(g, 9, 9, W - 18, H - 18, 8); g.stroke();
    drawFiligreeCorner(g, 6, 6, 58, 0, '#d9a94a', 1.3);
    drawFiligreeCorner(g, W - 6, 6, 58, 1, '#d9a94a', 1.3);
    drawFiligreeCorner(g, W - 6, H - 6, 58, 2, '#d9a94a', 1.3);
    drawFiligreeCorner(g, 6, H - 6, 58, 3, '#d9a94a', 1.3);

    // 9) 정적 비네트
    g.fillStyle = rg(g, W / 2, H * 0.45, Math.min(W, H) * 0.3, W / 2, H * 0.5, Math.max(W, H) * 0.7, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(3,1,4,' + (0.55) + ')']]);
    g.fillRect(0, 0, W, H);
    g.restore();
  }

  function paintBackgroundDynamic(c, W, H, shelfIdx, th, t, opts) {
    var sx = W / 390, sy = H / 800;
    var candles = candlePositions(shelfIdx, W, H);
    c.save();
    // 창에서 내려오는 빛줄기
    c.save();
    c.globalCompositeOperation = 'lighter';
    var rayA = 0.05 + 0.02 * Math.sin(t * 0.8 + shelfIdx);
    var grd = lg(c, 195 * sx, 70 * sy, 195 * sx, 560 * sy, [[0, hexA(th.glow, 0.22)], [1, hexA(th.glow, 0)]]);
    c.fillStyle = grd;
    c.beginPath(); c.moveTo(120 * sx, 90 * sy); c.lineTo(270 * sx, 90 * sy); c.lineTo(360 * sx, 560 * sy); c.lineTo(30 * sx, 560 * sy); c.closePath();
    c.globalAlpha = 0.55 + rayA * 4; c.fill();
    c.restore();

    // 촛불 화염 + 후광
    for (var i = 0; i < candles.length; i++) {
      var cx = candles[i][0], cy = candles[i][1];
      var fl = 0.82 + 0.18 * Math.sin(t * 9.5 + i * 1.7) + 0.08 * Math.sin(t * 23 + i * 3.1);
      var isHang = i >= candles.length - 5;
      // 촛대 몸통
      if (!isHang) {
        c.fillStyle = '#d8c8a0'; c.fillRect(cx - 2.4 * sx, cy - 10 * sy, 4.8 * sx, 11 * sy);
        c.fillStyle = hexA('#e8c070', 0.85); c.fillRect(cx - 3.2 * sx, cy - 1 * sy, 6.4 * sx, 2 * sy);
      }
      // 후광
      c.save(); c.globalCompositeOperation = 'lighter';
      var gg = rg(c, cx, cy - 10 * sy, 0, cx, cy - 10 * sy, 46 * sx * fl, [[0, hexA(th.candle, 0.55)], [0.35, hexA(th.candle, 0.18)], [1, hexA(th.candle, 0)]]);
      c.fillStyle = gg; c.beginPath(); c.arc(cx, cy - 10 * sy, 46 * sx * fl, 0, TAU); c.fill();
      c.restore();
      // 불꽃
      c.save();
      c.translate(cx, cy - 10 * sy);
      var fh = 12 * sy * fl, fw = 4.2 * sx;
      c.beginPath();
      c.moveTo(0, -fh);
      c.bezierCurveTo(fw * 1.5, -fh * 0.45, fw, fh * 0.15, 0, fh * 0.32);
      c.bezierCurveTo(-fw, fh * 0.15, -fw * 1.5, -fh * 0.45, 0, -fh);
      c.fillStyle = lg(c, 0, -fh, 0, fh * 0.3, [[0, '#fff6d8'], [0.45, th.candle], [1, hexA(th.accent2, 0.9)]]);
      c.fill();
      c.beginPath(); c.ellipse(0, 0, fw * 0.45, fh * 0.22, 0, 0, TAU); c.fillStyle = '#ffffff'; c.fill();
      c.restore();
    }

    // 잉크 먼지 · 불티 파티클 (결정적)
    c.save();
    c.globalCompositeOperation = 'lighter';
    var n = 30;
    for (var p = 0; p < n; p++) {
      var h1 = hash2(p, 11 + shelfIdx), h2 = hash2(p, 37 + shelfIdx), h3 = hash2(p, 71);
      var px = ((h1 * W + Math.sin(t * (0.3 + h3 * 0.5) + p) * 22 * sx) % W + W) % W;
      var py = ((h2 * H - t * (8 + h3 * 16) * sy) % H + H) % H;
      var pr = (1 + h3 * 2.2) * sx;
      var pa = 0.25 + 0.35 * Math.abs(Math.sin(t * (0.8 + h3) + p * 2.3));
      var pcol = p % 5 === 0 ? '#ffffff' : (p % 3 === 0 ? th.accent : th.glow);
      c.globalAlpha = pa;
      c.fillStyle = pcol;
      c.beginPath(); c.arc(px, py, pr, 0, TAU); c.fill();
      if (p % 7 === 0) { star4(c, px, py, pr * 3, pr * 0.6, t * 0.4 + p, hexA(pcol, pa)); }
    }
    c.restore();

    // 관측소(서가 3) 별반짝임
    if (shelfIdx % 4 === 2) {
      c.save();
      for (var s2 = 0; s2 < 14; s2++) {
        var stx = 100 * sx + hash2(s2, 5) * 190 * sx, sty = 30 * sy + hash2(s2, 9) * 160 * sy;
        var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + s2 * 1.3));
        c.globalAlpha = tw;
        star4(c, stx, sty, 3.6 * sx, 0.9 * sx, 0, '#e8f0ff');
      }
      c.restore();
    }
    // 지하묘지(서가 2) 잉크 방울 낙하
    if (shelfIdx % 4 === 1) {
      c.save();
      for (var d = 0; d < 8; d++) {
        var dx = 100 * sx + hash2(d, 3) * 190 * sx;
        var dy = ((t * (24 + d * 6) + d * 91) % 320) * sy + 90 * sy;
        c.strokeStyle = hexA('#3fb8c8', 0.35); c.lineWidth = 1.2 * sx;
        c.beginPath(); c.moveTo(dx, dy - 8 * sy); c.lineTo(dx, dy); c.stroke();
        circ(c, dx, dy, 1.4 * sx, hexA('#9ff0e8', 0.5));
      }
      c.restore();
    }
    // 보스 모드: 붉은 안개 펄스
    if (opts && opts.boss) {
      c.save(); c.globalCompositeOperation = 'lighter';
      var pulse = 0.1 + 0.05 * Math.sin(t * 2.4);
      c.fillStyle = rg(c, W / 2, 210 * sy, 40 * sx, W / 2, 210 * sy, 250 * sx, [[0, hexA('#ff3040', pulse)], [1, hexA('#ff3040', 0)]]);
      c.fillRect(0, 0, W, H);
      c.restore();
    }
    c.restore();
  }

  function drawBackground(c, W, H, shelfIdx, t, opts) {
    shelfIdx = ((shelfIdx % 4) + 4) % 4;
    var th = SHELVES[shelfIdx];
    var key = shelfIdx + '|' + W + '|' + H;
    var cache = _bgCache[key];
    if (!cache) {
      try {
        cache = document.createElement('canvas');
        cache.width = Math.round(W * 2); cache.height = Math.round(H * 2);
        var g = cache.getContext('2d'); g.scale(2, 2);
        paintBackgroundStatic(g, W, H, shelfIdx, th);
        _bgCache[key] = cache;
      } catch (e) { cache = null; }
    }
    if (cache) c.drawImage(cache, 0, 0, W, H);
    else paintBackgroundStatic(c, W, H, shelfIdx, th);
    paintBackgroundDynamic(c, W, H, shelfIdx, th, t || 0, opts);
  }

  // --------------------------------------------------------------------------
  //  마지막 사서 「세린」
  //  (x, y) = 발끝 기준 · s=1 이면 키 약 150
  // --------------------------------------------------------------------------
  function drawSerin(c, x, y, s, o) {
    o = o || {};
    var t = o.t || 0;
    var castT = o.castT || 0;
    var castElem = o.castElem || 'flame';
    var guard = o.guard || 0;
    var hurt = o.hurt || 0;
    var el = ELEM[castElem] || ELEM.flame;
    var bob = Math.sin(t * 2.1) * 2.0;
    c.save();
    c.translate(x, y); c.scale(s, s);

    // 바닥 그림자
    c.save(); c.globalAlpha = 0.5; c.fillStyle = '#000';
    c.beginPath(); c.ellipse(0, 0, 44, 11, 0, 0, TAU); c.fill(); c.restore();

    // 뒤쪽 오라(속성 시전 시)
    if (castT > 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp01(castT) * 0.8;
      var ag = rg(c, 0, -78, 4, 0, -78, 80, [[0, hexA(el.c1, 0.6)], [0.5, hexA(el.c2, 0.22)], [1, hexA(el.c2, 0)]]);
      c.fillStyle = ag; c.beginPath(); c.arc(0, -78, 80, 0, TAU); c.fill(); c.restore();
    }

    c.translate(0, bob);

    // 긴 머리(뒤)
    c.fillStyle = lg(c, -22, -140, 22, -40, [[0, '#d8d0ee'], [0.5, '#9a90c0'], [1, '#4a4070']]);
    c.beginPath(); c.moveTo(-14, -122);
    c.bezierCurveTo(-30, -108, -28, -60, -22, -34);
    c.bezierCurveTo(-14, -44, -8, -60, -8, -80);
    c.lineTo(8, -80);
    c.bezierCurveTo(8, -60, 14, -44, 22, -34);
    c.bezierCurveTo(28, -60, 30, -108, 14, -122);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,30,70,.5)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-20, -108); c.bezierCurveTo(-24, -80, -22, -56, -20, -40); c.moveTo(20, -108); c.bezierCurveTo(24, -80, 22, -56, 20, -40); c.stroke();

    // 망토(어깨 케이프)
    c.fillStyle = lg(c, 0, -96, 0, -58, [[0, '#7a1e2e'], [0.5, '#5a1420'], [1, '#320a12']]);
    c.beginPath(); c.moveTo(-24, -92); c.lineTo(24, -92);
    c.bezierCurveTo(34, -84, 36, -72, 30, -64);
    c.bezierCurveTo(16, -58, -16, -58, -30, -64);
    c.bezierCurveTo(-36, -72, -34, -84, -24, -92); c.closePath(); c.fill();
    c.strokeStyle = '#e0b050'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-30, -64); c.bezierCurveTo(-16, -58, 16, -58, 30, -64); c.stroke();
    c.strokeStyle = hexA('#e0b050', 0.5); c.lineWidth = 1;
    c.beginPath(); c.moveTo(-22, -88); c.bezierCurveTo(-14, -78, 14, -78, 22, -88); c.stroke();

    // 로브 (A라인, 발끝까지)
    c.fillStyle = lg(c, -38, -80, 38, -4, [[0, '#3c1c4a'], [0.4, '#2a1236'], [0.75, '#1a0a24'], [1, '#12061a']]);
    c.beginPath(); c.moveTo(-19, -90);
    c.bezierCurveTo(-28, -70, -36, -30, -40, -3);
    c.quadraticCurveTo(-16, 4, 0, 2);
    c.quadraticCurveTo(16, 4, 40, -3);
    c.bezierCurveTo(36, -30, 28, -70, 19, -90);
    c.closePath(); c.fill();
    // 로브 주름 명암
    c.strokeStyle = 'rgba(8,3,14,.55)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-8, -52); c.bezierCurveTo(-12, -36, -16, -18, -20, -2);
    c.moveTo(8, -52); c.bezierCurveTo(12, -36, 16, -18, 20, -2);
    c.moveTo(0, -48); c.bezierCurveTo(0, -30, 1, -14, 2, -1); c.stroke();
    c.strokeStyle = hexA('#c8a0f0', 0.18); c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-13, -56); c.bezierCurveTo(-20, -36, -26, -18, -30, -4);
    c.moveTo(14, -56); c.bezierCurveTo(21, -36, 27, -18, 31, -4); c.stroke();
    // 앞 여밈(진홍 속치마) + 금박 단추
    c.fillStyle = lg(c, 0, -76, 0, -8, [[0, '#8a2030'], [1, '#3a0c16']]);
    c.beginPath(); c.moveTo(-5, -82); c.lineTo(5, -82); c.lineTo(11, -6); c.lineTo(-11, -6); c.closePath(); c.fill();
    c.strokeStyle = '#e6b64e'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-5, -82); c.lineTo(-11, -6); c.moveTo(5, -82); c.lineTo(11, -6); c.stroke();
    for (var b = 0; b < 4; b++) { circ(c, 0, -70 + b * 15, 1.7, '#f0c860'); ring(c, 0, -70 + b * 15, 2.6, hexA('#8a5a16', 0.8), 0.8); }
    // 허리띠 + 책갈피 리본
    c.fillStyle = '#2a1630'; c.fillRect(-15, -54, 30, 5);
    c.strokeStyle = '#e0b050'; c.lineWidth = 1.2; c.strokeRect(-15, -54, 30, 5);
    c.fillStyle = '#b0203a';
    c.beginPath(); c.moveTo(9, -50); c.lineTo(13, -50); c.lineTo(15 + Math.sin(t * 3) * 1.5, -26); c.lineTo(11 + Math.sin(t * 3) * 1.5, -29); c.lineTo(8 + Math.sin(t * 3) * 1.5, -25); c.closePath(); c.fill();
    // 로브 금박 단(밑단)
    c.strokeStyle = lg(c, -40, 0, 40, 0, [[0, '#8a5a16'], [0.5, '#f0d078'], [1, '#8a5a16']]); c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(-39, -5); c.quadraticCurveTo(-16, 2, 0, 0); c.quadraticCurveTo(16, 2, 39, -5); c.stroke();
    c.lineWidth = 1.2; c.beginPath(); c.moveTo(-37, -10); c.quadraticCurveTo(-16, -3, 0, -5); c.quadraticCurveTo(16, -3, 37, -10); c.stroke();

    // 왼팔(책을 든 쪽) — 소매와 손
    var bookY = -70 + Math.sin(t * 1.6) * 1.6;
    c.save();
    c.fillStyle = lg(c, -40, -86, -26, -62, [[0, '#3c1c4a'], [1, '#1c0c26']]);
    c.beginPath(); c.moveTo(-19, -88); c.quadraticCurveTo(-34, -84, -38, -74); c.quadraticCurveTo(-40, -66, -34, -64); c.quadraticCurveTo(-26, -70, -20, -74); c.closePath(); c.fill();
    c.strokeStyle = '#e0b050'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-38, -74); c.quadraticCurveTo(-40, -66, -34, -64); c.stroke();
    // 떠 있는 마도서
    c.save();
    c.translate(-36, bookY); c.rotate(-0.14 + Math.sin(t * 1.3) * 0.04);
    // 책 뒤 광채
    c.save(); c.globalCompositeOperation = 'lighter';
    var bg2 = rg(c, 0, 0, 2, 0, 0, 26, [[0, hexA(el.c1, 0.55)], [1, hexA(el.c2, 0)]]);
    c.fillStyle = bg2; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill(); c.restore();
    // 양장 표지
    c.fillStyle = '#4a1220'; rr(c, -15, -11, 30, 22, 2, '#4a1220', '#e0b050', 1.4);
    // 페이지
    c.fillStyle = '#f0e4c4'; c.beginPath(); c.moveTo(-12, -8); c.lineTo(0, -6); c.lineTo(0, 8); c.lineTo(-12, 6); c.closePath(); c.fill();
    c.fillStyle = '#e4d6b0'; c.beginPath(); c.moveTo(12, -8); c.lineTo(0, -6); c.lineTo(0, 8); c.lineTo(12, 6); c.closePath(); c.fill();
    // 페이지 글자 줄
    c.strokeStyle = 'rgba(60,30,10,.55)'; c.lineWidth = 0.8;
    for (var l = 0; l < 4; l++) { c.beginPath(); c.moveTo(-10, -4 + l * 2.6); c.lineTo(-2, -3.2 + l * 2.6); c.moveTo(2, -3.2 + l * 2.6); c.lineTo(10, -4 + l * 2.6); c.stroke(); }
    // 책 위로 떠오르는 글자 불티
    for (var q = 0; q < 3; q++) {
      var qy = -14 - ((t * 16 + q * 9) % 26), qa = 1 - ((t * 16 + q * 9) % 26) / 26;
      c.globalAlpha = qa * 0.8; c.fillStyle = el.c1; c.fillRect(-4 + q * 4, qy, 2, 2);
    }
    c.globalAlpha = 1;
    c.restore();
    c.restore();

    // 오른팔(시전하는 쪽)
    c.save();
    c.translate(20, -84);
    var armAng = castT > 0 ? -0.35 - castT * 0.35 : 0.22 + Math.sin(t * 1.8) * 0.04;
    c.rotate(armAng);
    c.fillStyle = lg(c, 0, 0, 30, 8, [[0, '#3c1c4a'], [0.7, '#241030'], [1, '#170a22']]);
    c.beginPath(); c.moveTo(-3, -7); c.quadraticCurveTo(22, -10, 34, -2); c.quadraticCurveTo(36, 3, 32, 5); c.quadraticCurveTo(16, 8, -2, 6); c.closePath(); c.fill();
    c.strokeStyle = '#e0b050'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(32, 5); c.quadraticCurveTo(36, 3, 34, -2); c.stroke();
    // 손
    c.fillStyle = '#f0d8c4'; c.beginPath(); c.ellipse(36, 0, 5, 4, 0, 0, TAU); c.fill();
    // 깃펜
    c.strokeStyle = '#efe6d0'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(36, 0); c.lineTo(50, -14); c.stroke();
    c.fillStyle = '#d8c8e8'; c.beginPath(); c.moveTo(46, -12); c.quadraticCurveTo(54, -22, 58, -14); c.quadraticCurveTo(52, -12, 46, -12); c.closePath(); c.fill();
    // 시전 오브
    if (castT > 0) {
      var cr = 6 + 14 * (1 - castT);
      c.save(); c.globalCompositeOperation = 'lighter';
      var og = rg(c, 44, 0, 0, 44, 0, cr * 2.2, [[0, '#ffffff'], [0.3, el.glow], [0.6, hexA(el.c1, 0.7)], [1, hexA(el.c2, 0)]]);
      c.fillStyle = og; c.beginPath(); c.arc(44, 0, cr * 2.2, 0, TAU); c.fill();
      c.globalAlpha = clamp01(castT); star4(c, 44, 0, cr * 1.3, cr * 0.3, t * 4, el.c1);
      c.restore();
    }
    c.restore();

    // 머리 · 얼굴
    // 목
    c.fillStyle = '#e8cbb6'; c.fillRect(-4, -99, 8, 9);
    // 얼굴
    c.fillStyle = rg(c, 0, -112, 2, 0, -108, 18, [[0, '#fbe8d8'], [0.7, '#f0d2bc'], [1, '#c89a86']]);
    c.beginPath(); c.ellipse(0, -109, 12.5, 14.5, 0, 0, TAU); c.fill();
    // 볼터치
    c.fillStyle = 'rgba(220,120,130,.25)'; ell(c, -7, -104, 3, 2, 'rgba(220,120,130,.22)'); ell(c, 7, -104, 3, 2, 'rgba(220,120,130,.22)');
    // 눈 (금빛/속성빛)
    var eyeC = castT > 0 ? el.c1 : '#ffcf6a';
    c.save(); c.globalCompositeOperation = 'lighter';
    circ(c, -5, -109, 4.5, hexA(eyeC, 0.35)); circ(c, 5, -109, 4.5, hexA(eyeC, 0.35)); c.restore();
    c.fillStyle = '#2a1626'; ell(c, -5, -109, 2.6, 2.1, '#2a1626'); ell(c, 5, -109, 2.6, 2.1, '#2a1626');
    circ(c, -5, -109, 1.3, eyeC); circ(c, 5, -109, 1.3, eyeC);
    // 눈썹/입
    c.strokeStyle = 'rgba(80,50,70,.7)'; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-8, -114); c.quadraticCurveTo(-5, -115.5, -2.5, -114); c.moveTo(8, -114); c.quadraticCurveTo(5, -115.5, 2.5, -114); c.stroke();
    c.beginPath(); c.moveTo(-1.8, -101.5); c.quadraticCurveTo(0, -100.4, 1.8, -101.5); c.stroke();
    // 앞머리 · 가르마
    c.fillStyle = lg(c, -14, -126, 14, -98, [[0, '#e4dcf4'], [0.6, '#b8aed8'], [1, '#8a7fb0']]);
    c.beginPath(); c.moveTo(-13, -112); c.bezierCurveTo(-15, -124, -8, -129, 0, -129);
    c.bezierCurveTo(8, -129, 15, -124, 13, -112);
    c.bezierCurveTo(10, -120, 4, -121, 1, -116);
    c.bezierCurveTo(-2, -122, -9, -120, -13, -112); c.closePath(); c.fill();
    // 옆머리 가닥
    c.strokeStyle = '#cfc6ea'; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-12, -114); c.bezierCurveTo(-18, -102, -18, -86, -14, -72); c.stroke();
    c.beginPath(); c.moveTo(12, -114); c.bezierCurveTo(18, -102, 18, -86, 14, -72); c.stroke();

    // 사서 모자 (넓은 챙 + 금박 띠 + 초승달 장식)
    c.save();
    c.translate(0, -128); c.rotate(-0.06 + Math.sin(t * 1.1) * 0.012);
    // 챙
    c.fillStyle = lg(c, -40, 0, 40, 0, [[0, '#120818'], [0.5, '#2a1638'], [1, '#120818']]);
    c.beginPath(); c.ellipse(0, 2, 34, 8, 0, 0, TAU); c.fill();
    c.strokeStyle = hexA('#e0b050', 0.85); c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(0, 2, 34, 8, 0, 0, Math.PI); c.stroke();
    // 왕관부
    c.fillStyle = lg(c, -18, -30, 18, 0, [[0, '#3a1e50'], [0.6, '#241034'], [1, '#160a22']]);
    c.beginPath(); c.moveTo(-17, 1); c.bezierCurveTo(-15, -14, -11, -26, 0, -30);
    c.bezierCurveTo(11, -26, 15, -14, 17, 1); c.quadraticCurveTo(0, 6, -17, 1); c.closePath(); c.fill();
    // 금박 띠
    c.strokeStyle = '#f0c860'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(0, 0, 16, -4); c.stroke();
    // 초승달 장식
    c.fillStyle = '#ffe08a'; circ(c, 0, -14, 4.6, '#ffe08a'); circ(c, 1.8, -15.6, 4.0, '#241034');
    // 깃털 장식
    c.strokeStyle = '#efe6d0'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(10, -16); c.quadraticCurveTo(20, -30, 26, -32); c.stroke();
    c.fillStyle = '#e8d8f8'; c.beginPath(); c.moveTo(18, -26); c.quadraticCurveTo(28, -38, 32, -28); c.quadraticCurveTo(24, -24, 18, -26); c.closePath(); c.fill();
    c.restore();

    // 금박 방패 (책장 가드)
    if (guard > 0) {
      c.save();
      c.globalAlpha = clamp01(guard);
      c.translate(6, -66);
      // 방패 후광
      c.save(); c.globalCompositeOperation = 'lighter';
      var sg = rg(c, 0, 0, 20, 0, 0, 92, [[0, hexA('#ffe9a8', 0.5)], [0.5, hexA('#e0a840', 0.2)], [1, hexA('#e0a840', 0)]]);
      c.fillStyle = sg; c.beginPath(); c.arc(0, 0, 92, 0, TAU); c.fill(); c.restore();
      // 겹겹이 펼쳐진 금빛 책장 6장
      for (var p = -2; p <= 3; p++) {
        c.save();
        c.rotate(p * 0.24);
        c.globalAlpha = clamp01(guard) * (0.86 - Math.abs(p) * 0.07);
        var pg = lg(c, 0, -50, 0, 50, [[0, '#fff3c8'], [0.3, '#f0c860'], [0.65, '#c8902c'], [1, '#6a4010']]);
        rr(c, -13, -54, 26, 108, 4, pg, '#7a4a12', 1.4);
        c.strokeStyle = hexA('#7a4a12', 0.6); c.lineWidth = 1;
        for (var ln = 0; ln < 5; ln++) { c.beginPath(); c.moveTo(-8, -38 + ln * 18); c.lineTo(8, -38 + ln * 18); c.stroke(); }
        c.restore();
      }
      // 중앙 룬 문장
      c.globalAlpha = clamp01(guard);
      star4(c, 0, 0, 22, 8, Math.PI / 4, hexA('#fff6d8', 0.9));
      ring(c, 0, 0, 28, hexA('#fff6d8', 0.8), 2);
      c.restore();
    }

    // 피격 플래시
    if (hurt > 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp01(hurt) * 0.55;
      c.fillStyle = '#ff5a5a';
      c.beginPath(); c.moveTo(-19, -90); c.bezierCurveTo(-36, -60, -40, -20, -40, -3); c.lineTo(40, -3); c.bezierCurveTo(40, -20, 36, -60, 19, -90); c.closePath(); c.fill();
      c.restore();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  타이틀 대서고 장면 · 촛불 휴게실 장면
  // --------------------------------------------------------------------------
  var _titleCache = null;
  function paintTitleStatic(g, W, H) {
    var sx = W / 390, sy = H / 800;
    g.save();
    g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#160a14'], [0.35, '#2a1220'], [0.65, '#1a0a12'], [1, '#070308']]);
    g.fillRect(0, 0, W, H);
    // 성당식 아치 창 3개
    var winX = [48, 195, 342], winW = 80;
    for (var i = 0; i < 3; i++) {
      var cx = winX[i] * sx, w0 = winW * sx, h0 = 230 * sy, y0 = 92 * sy, x0 = cx - w0 / 2;
      g.save(); g.globalCompositeOperation = 'lighter';
      g.fillStyle = rg(g, cx, y0 + 60 * sy, 6, cx, y0 + 60 * sy, 150 * sx, [[0, hexA('#ffd88a', 0.42)], [0.5, hexA('#d88a3a', 0.14)], [1, hexA('#d88a3a', 0)]]);
      g.fillRect(cx - 150 * sx, y0 - 40 * sy, 300 * sx, h0 + 160 * sy);
      g.restore();
      g.beginPath();
      g.moveTo(x0, y0 + h0); g.lineTo(x0, y0 + w0 * 0.55);
      g.quadraticCurveTo(x0, y0, cx, y0 - 16 * sy);
      g.quadraticCurveTo(x0 + w0, y0, x0 + w0, y0 + w0 * 0.55);
      g.lineTo(x0 + w0, y0 + h0); g.closePath();
      g.fillStyle = lg(g, 0, y0, 0, y0 + h0, [[0, '#fff0c0'], [0.35, '#ffc86a'], [0.7, '#c86a3a'], [1, '#5a2418']]);
      g.fill();
      g.strokeStyle = '#3a2410'; g.lineWidth = 4 * sx; g.stroke();
      g.strokeStyle = hexA('#e8c070', 0.6); g.lineWidth = 1.4 * sx;
      g.beginPath(); g.moveTo(cx, y0 - 10 * sy); g.lineTo(cx, y0 + h0); g.moveTo(x0, y0 + 90 * sy); g.lineTo(x0 + w0, y0 + 90 * sy);
      g.moveTo(cx - w0 * 0.25, y0 + 30 * sy); g.lineTo(cx - w0 * 0.25, y0 + h0); g.moveTo(cx + w0 * 0.25, y0 + 30 * sy); g.lineTo(cx + w0 * 0.25, y0 + h0); g.stroke();
      // 창 안 십자/장미 문양
      ring(g, cx, y0 + 92 * sy, 18 * sx, hexA('#5a2a12', 0.7), 2.4 * sx);
      star4(g, cx, y0 + 92 * sy, 16 * sx, 5 * sx, 0, hexA('#7a3a18', 0.6));
    }
    // 좌우 거대 서가 (2층)
    function bigShelf(x0, w0) {
      for (var r = 0; r < 8; r++) {
        var y0 = 70 * sy + r * 54 * sy;
        g.fillStyle = 'rgba(10,5,3,.65)'; g.fillRect(x0, y0, w0, 54 * sy);
        var bx = x0 + 2 * sx, rnd = mulberry(500 + r * 31 + Math.round(x0));
        while (bx < x0 + w0 - 4 * sx) {
          var bw = (4 + rnd() * 5) * sx, bh = (44 * sy) * (0.6 + rnd() * 0.38);
          var col = ['#6a2a1a', '#8a3a1e', '#a86a2a', '#3a1a10', '#5a2a3a', '#7a5a24'][Math.floor(rnd() * 6)];
          g.fillStyle = lg(g, bx, 0, bx + bw, 0, [[0, hexA(col, 0.6)], [0.5, col], [1, hexA(col, 0.55)]]);
          g.fillRect(bx, y0 + 54 * sy - bh, bw, bh);
          g.fillStyle = hexA('#e8c070', 0.45); g.fillRect(bx, y0 + 54 * sy - bh + bh * 0.2, bw, 1.2 * sy);
          bx += bw + rnd() * 0.8 * sx;
        }
        g.fillStyle = lg(g, 0, y0 + 51 * sy, 0, y0 + 57 * sy, [[0, '#6a4a22'], [1, '#1a0e06']]);
        g.fillRect(x0 - 1, y0 + 51 * sy, w0 + 2, 6 * sy);
      }
      g.fillStyle = '#140a06'; g.fillRect(x0 - 6 * sx, 60 * sy, 6 * sx, 440 * sy); g.fillRect(x0 + w0, 60 * sy, 6 * sx, 440 * sy);
    }
    bigShelf(0, 60 * sx);
    bigShelf(330 * sx, 60 * sx);
    // 중앙 계단 · 제단
    g.fillStyle = lg(g, 0, 470 * sy, 0, H, [[0, '#1e0e10'], [0.5, '#12070a'], [1, '#050206']]);
    g.fillRect(0, 470 * sy, W, H - 470 * sy);
    // 제단 단
    for (var st = 0; st < 4; st++) {
      var sw = (250 - st * 42) * sx, syy = (640 - st * 34) * sy;
      g.fillStyle = lg(g, 0, syy, 0, syy + 30 * sy, [[0, '#3a2218'], [1, '#120806']]);
      g.fillRect(W / 2 - sw / 2, syy, sw, 30 * sy);
      g.strokeStyle = hexA('#e0b050', 0.4); g.lineWidth = 1.4; g.strokeRect(W / 2 - sw / 2, syy, sw, 30 * sy);
    }
    // 제단 위 거대한 펼쳐진 코덱스
    var bc = { x: W / 2, y: 560 * sy };
    g.save(); g.translate(bc.x, bc.y);
    g.save(); g.globalCompositeOperation = 'lighter';
    g.fillStyle = rg(g, 0, 0, 8, 0, 0, 150 * sx, [[0, hexA('#ffe6a0', 0.6)], [0.4, hexA('#e0a040', 0.22)], [1, hexA('#e0a040', 0)]]);
    g.beginPath(); g.arc(0, 0, 150 * sx, 0, TAU); g.fill(); g.restore();
    // 책 날개(펼친 페이지)
    for (var side = -1; side <= 1; side += 2) {
      g.save(); g.scale(side, 1);
      g.fillStyle = lg(g, 0, -60 * sy, 0, 20 * sy, [[0, '#fff4d4'], [0.6, '#e8d0a0'], [1, '#a88050']]);
      g.beginPath(); g.moveTo(2, -16 * sy); g.bezierCurveTo(40 * sx, -54 * sy, 86 * sx, -48 * sy, 104 * sx, -22 * sy);
      g.bezierCurveTo(80 * sx, -4 * sy, 38 * sx, 6 * sy, 2, 14 * sy); g.closePath(); g.fill();
      g.strokeStyle = hexA('#5a3410', 0.55); g.lineWidth = 1.2;
      for (var ln = 0; ln < 5; ln++) { g.beginPath(); g.moveTo(10 * sx, (-8 + ln * 4) * sy); g.bezierCurveTo(42 * sx, (-44 + ln * 7) * sy, 72 * sx, (-40 + ln * 6) * sy, 92 * sx, (-22 + ln * 5) * sy); g.stroke(); }
      // 금박 룬
      g.fillStyle = hexA('#e0a030', 0.75); star4(g, 54 * sx, -20 * sy, 10 * sx, 3 * sx, 0.4, hexA('#e0a030', 0.7));
      g.restore();
    }
    // 책등
    g.fillStyle = '#5a1622'; rr(g, -8 * sx, -18 * sy, 16 * sx, 40 * sy, 4, '#5a1622', '#e0b050', 1.6);
    g.restore();
    // 제단 촛대 4개
    var tc = [[105, 566], [140, 606], [250, 606], [285, 566]];
    tc.forEach(function (p, idx) {
      var cx2 = p[0] * sx, cy2 = p[1] * sy;
      g.fillStyle = '#d8c8a0'; g.fillRect(cx2 - 3 * sx, cy2 - 26 * sy, 6 * sx, 30 * sy);
      g.fillStyle = '#e8c070'; g.fillRect(cx2 - 8 * sx, cy2 + 2 * sy, 16 * sx, 4 * sy);
    });
    // 비네트
    g.fillStyle = rg(g, W / 2, H * 0.42, 60 * sx, W / 2, H * 0.5, Math.max(W, H) * 0.7, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(2,1,4,.72)']]);
    g.fillRect(0, 0, W, H);
    drawFiligreeCorner(g, 8, 8, 52, 0, '#d9a94a', 1.1); drawFiligreeCorner(g, W - 8, 8, 52, 1, '#d9a94a', 1.1);
    drawFiligreeCorner(g, W - 8, H - 8, 52, 2, '#d9a94a', 1.1); drawFiligreeCorner(g, 8, H - 8, 52, 3, '#d9a94a', 1.1);
    g.restore();
  }
  function drawTitleScene(c, W, H, t) {
    if (!_titleCache) {
      try {
        _titleCache = document.createElement('canvas'); _titleCache.width = Math.round(W * 2); _titleCache.height = Math.round(H * 2);
        var g = _titleCache.getContext('2d'); g.scale(2, 2); paintTitleStatic(g, W, H);
      } catch (e) { _titleCache = null; }
    }
    if (_titleCache) c.drawImage(_titleCache, 0, 0, W, H); else paintTitleStatic(c, W, H);
    var sx = W / 390, sy = H / 800;
    // 촛불 깜빡임 + 먼지
    c.save(); c.globalCompositeOperation = 'lighter';
    var tc = [[105, 566], [140, 606], [250, 606], [285, 566]];
    for (var i = 0; i < tc.length; i++) {
      var cx = tc[i][0] * sx, cy = tc[i][1] * sy - 30 * sy;
      var fl = 0.82 + 0.18 * Math.sin(t * 9 + i * 1.9);
      c.fillStyle = rg(c, cx, cy, 0, cx, cy, 44 * sx * fl, [[0, hexA('#ffc86a', 0.55)], [0.4, hexA('#ff9a4a', 0.16)], [1, hexA('#ff9a4a', 0)]]);
      c.beginPath(); c.arc(cx, cy, 44 * sx * fl, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(cx, cy - 12 * sy * fl); c.bezierCurveTo(cx + 5 * sx, cy - 4 * sy, cx + 3 * sx, cy + 2 * sy, cx, cy + 3 * sy);
      c.bezierCurveTo(cx - 3 * sx, cy + 2 * sy, cx - 5 * sx, cy - 4 * sy, cx, cy - 12 * sy * fl);
      c.fillStyle = '#fff2c8'; c.fill();
    }
    for (var p = 0; p < 26; p++) {
      var h1 = hash2(p, 5), h2 = hash2(p, 13), h3 = hash2(p, 29);
      var px = ((h1 * W + Math.sin(t * (0.3 + h3 * 0.4) + p) * 26 * sx) % W + W) % W;
      var py = ((h2 * H - t * (7 + h3 * 15) * sy) % H + H) % H;
      c.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t * (0.7 + h3) + p));
      c.fillStyle = p % 4 === 0 ? '#ffe8b0' : '#d8a860';
      c.beginPath(); c.arc(px, py, (1 + h3 * 2) * sx, 0, TAU); c.fill();
    }
    c.restore();
  }

  function drawRestScene(c, W, H, t) {
    var sx = W / 390, sy = H / 300;
    c.save();
    // 아늑한 서재 벽 + 책장
    c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a120c'], [0.6, '#3a1a10'], [1, '#140806']]);
    c.fillRect(0, 0, W, H);
    // 창
    c.fillStyle = rg(c, W * 0.78, 70 * sy, 4, W * 0.78, 70 * sy, 110 * sx, [[0, hexA('#ffd890', 0.5)], [1, hexA('#ffd890', 0)]]);
    c.fillRect(0, 0, W, H);
    c.save(); c.translate(W * 0.78, 70 * sy);
    c.beginPath(); c.ellipse(0, 0, 34 * sx, 44 * sy, 0, 0, TAU); c.fillStyle = lg(c, 0, -44 * sy, 0, 44 * sy, [[0, '#fff2c8'], [0.5, '#ffc070'], [1, '#a8502a']]); c.fill();
    c.strokeStyle = '#3a2010'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.moveTo(0, -44 * sy); c.lineTo(0, 44 * sy); c.moveTo(-34 * sx, 0); c.lineTo(34 * sx, 0); c.stroke();
    c.restore();
    // 책장 두 개
    [0, 60].forEach(function (x0, si) {
      var w0 = 46 * sx; x0 = (si ? W - w0 : 0);
      for (var r = 0; r < 4; r++) {
        var y0 = 24 * sy + r * 42 * sy, bx = x0 + 3 * sx, rnd = mulberry(77 + r * 9 + si * 31);
        while (bx < x0 + w0 - 4) {
          var bw = (4 + rnd() * 4) * sx, bh = (36 * sy) * (0.6 + rnd() * 0.36);
          g_col(c, bx, y0 + 42 * sy - bh, bw, bh, ['#8a3a1e', '#a86a2a', '#5a2a3a', '#c08a4a', '#6a2a1a'][Math.floor(rnd() * 5)]);
          bx += bw + 0.6 * sx;
        }
        c.fillStyle = '#2a180c'; c.fillRect(x0, y0 + 40 * sy, w0, 3 * sy);
      }
    });
    // 책상
    c.fillStyle = lg(c, 0, H * 0.62, 0, H, [[0, '#5a3218'], [0.2, '#3a1e0e'], [1, '#180a06']]);
    rr(c, 52 * sx, 170 * sy, 286 * sx, 26 * sy, 6, lg(c, 0, 170 * sy, 0, 196 * sy, [[0, '#6a3c1c'], [0.4, '#3a1e0e'], [1, '#1a0c06']]), hexA('#e0b050', 0.45), 1.4);
    c.fillStyle = '#1c0d08'; c.fillRect(64 * sx, 196 * sy, 14 * sx, 60 * sy); c.fillRect(312 * sx, 196 * sy, 14 * sx, 60 * sy);
    // 펼친 책 + 촛대 + 찻잔
    var px = W * 0.42, py = 162 * sy;
    c.fillStyle = '#f0e0bc'; c.beginPath(); c.moveTo(px - 52 * sx, py); c.quadraticCurveTo(px - 26 * sx, py - 8 * sy, px, py - 2 * sy); c.quadraticCurveTo(px + 26 * sx, py - 8 * sy, px + 52 * sx, py); c.quadraticCurveTo(px + 26 * sx, py + 8 * sy, px, py + 5 * sy); c.quadraticCurveTo(px - 26 * sx, py + 8 * sy, px - 52 * sx, py); c.closePath(); c.fill();
    c.strokeStyle = hexA('#5a3410', 0.6); c.lineWidth = 1;
    for (var ln = 0; ln < 3; ln++) { c.beginPath(); c.moveTo(px - 44 * sx, py - 2 * sy + ln * 3 * sy); c.quadraticCurveTo(px - 22 * sx, py - 5 * sy + ln * 3 * sy, px - 3 * sx, py - 1 * sy + ln * 3 * sy); c.moveTo(px + 3 * sx, py - 1 * sy + ln * 3 * sy); c.quadraticCurveTo(px + 22 * sx, py - 5 * sy + ln * 3 * sy, px + 44 * sx, py - 2 * sy + ln * 3 * sy); c.stroke(); }
    c.fillStyle = '#5a1622'; rr(c, px - 58 * sx, py - 6 * sy, 116 * sx, 12 * sy, 3, '#5a1622', '#e0b050', 1.2);
    c.fillStyle = '#e8c070'; c.fillRect(px - 1 * sx, py - 10 * sy, 2 * sx, 16 * sy);
    // 촛대 (왼쪽)
    var ccx = 92 * sx, ccy = 152 * sy;
    c.fillStyle = '#c8b48a'; c.fillRect(ccx - 2 * sx, ccy, 4 * sx, 22 * sy);
    c.fillStyle = '#e8c070'; c.fillRect(ccx - 9 * sx, ccy + 20 * sy, 18 * sx, 4 * sy);
    c.save(); c.globalCompositeOperation = 'lighter';
    var fl = 0.82 + 0.18 * Math.sin(t * 9);
    c.fillStyle = rg(c, ccx, ccy - 8 * sy, 0, ccx, ccy - 8 * sy, 48 * sx * fl, [[0, hexA('#ffc86a', 0.6)], [1, hexA('#ff9a4a', 0)]]);
    c.beginPath(); c.arc(ccx, ccy - 8 * sy, 48 * sx * fl, 0, TAU); c.fill();
    c.restore();
    c.beginPath(); c.moveTo(ccx, ccy - 18 * sy * fl); c.bezierCurveTo(ccx + 4 * sx, ccy - 8 * sy, ccx + 3 * sx, ccy, ccx, ccy + 1 * sy); c.bezierCurveTo(ccx - 3 * sx, ccy, ccx - 4 * sx, ccy - 8 * sy, ccx, ccy - 18 * sy * fl);
    c.fillStyle = '#fff2c8'; c.fill();
    // 찻잔 (오른쪽)
    c.fillStyle = '#e8e0d0'; rr(c, 300 * sx, 158 * sy, 22 * sx, 12 * sy, 3, '#e8e0d0'); c.strokeStyle = '#b0a890'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(300 * sx, 163 * sy); c.lineTo(322 * sx, 163 * sy); c.stroke();
    c.fillStyle = '#6a3a1a'; ell(c, 311 * sx, 160 * sy, 9 * sx, 2.5 * sy, '#6a3a1a');
    // 김
    c.strokeStyle = hexA('#ffffff', 0.3); c.lineWidth = 1.2;
    for (var st = 0; st < 3; st++) { c.beginPath(); c.moveTo((304 + st * 6) * sx, 154 * sy); c.quadraticCurveTo((306 + st * 6 + Math.sin(t * 2 + st) * 3) * sx, 144 * sy, (304 + st * 6) * sx, 134 * sy); c.stroke(); }
    // 세린 (책 읽는 자세 — 시전 없는 기본)
    c.restore();
    c.save(); c.globalAlpha = 0.96;
    drawSerin(c, W * 0.68, 172 * sy, 0.62, { t: t * 0.6 });
    c.restore();
    drawVignette(c, W, H, 0.4);
  }
  function g_col(c, x, y, w, h, col) {
    c.fillStyle = lg(c, x, 0, x + w, 0, [[0, hexA(col, 0.6)], [0.5, col], [1, hexA(col, 0.5)]]);
    c.fillRect(x, y, w, h);
  }

  // --------------------------------------------------------------------------
  //  금서의 화신 몬스터 12종 + 타락한 책의 화신 보스 4종
  //  drawEnemy(c, kind, x, y, r, o) — (x,y)=중심, r=기준 반지름(일반 26~34, 보스 78~92)
  //  o = { t, hurt, wind, frozen, phase2, seed }
  // --------------------------------------------------------------------------
  function eyeGlow(c, x, y, rx, ry, col, glow) {
    c.save(); c.globalCompositeOperation = 'lighter';
    ell(c, x, y, rx * 2.4, ry * 2.4, hexA(glow || col, 0.28));
    c.restore();
    ell(c, x, y, rx, ry, col);
    ell(c, x - rx * 0.25, y - ry * 0.25, rx * 0.4, ry * 0.4, '#ffffff');
  }
  function tearDrop(c, x, y, r, col) {
    c.beginPath(); c.moveTo(x, y - r * 1.5);
    c.bezierCurveTo(x + r * 1.1, y - r * 0.2, x + r, y + r * 0.9, x, y + r);
    c.bezierCurveTo(x - r, y + r * 0.9, x - r * 1.1, y - r * 0.2, x, y - r * 1.5);
    c.fillStyle = col; c.fill();
  }
  function flameShape(c, x, y, w, h, grad) {
    c.beginPath(); c.moveTo(x, y - h);
    c.bezierCurveTo(x + w * 0.9, y - h * 0.3, x + w * 0.75, y + h * 0.1, x + w * 0.28, y + h * 0.42);
    c.bezierCurveTo(x + w * 0.1, y + h * 0.12, x - w * 0.28, y + h * 0.32, x - w * 0.65, y + h * 0.16);
    c.bezierCurveTo(x - w * 1.05, y - h * 0.25, x - w * 0.25, y - h * 0.55, x, y - h);
    c.fillStyle = grad; c.fill();
  }

  function drawEnemy(c, kind, x, y, r, o) {
    o = o || {};
    var t = o.t || 0, hurt = o.hurt || 0, wind = o.wind || 0, frozen = o.frozen || 0;
    var seed = o.seed || 0;
    c.save();
    c.translate(x, y);
    // 그림자
    c.save(); c.globalAlpha = 0.42; c.fillStyle = '#000';
    c.beginPath(); c.ellipse(0, r * 0.98, r * 0.82, r * 0.2, 0, 0, TAU); c.fill(); c.restore();
    var bob = Math.sin(t * 2.1 + seed) * r * 0.045;
    c.translate(0, bob);
    if (wind > 0) c.scale(1 + wind * 0.1, 1 + wind * 0.1);

    switch (kind) {
      case 'moth': {
        var flap = 0.55 + 0.45 * Math.abs(Math.sin(t * 7 + seed));
        for (var sd = -1; sd <= 1; sd += 2) {
          c.save(); c.scale(sd, 1);
          var wg = lg(c, 0, 0, r * 1.7, -r * 0.7, [[0, '#f0dca8'], [0.5, '#d8b878'], [1, '#8a5a2a']]);
          c.beginPath(); c.moveTo(r * 0.1, -r * 0.1);
          c.bezierCurveTo(r * 0.6, -r * (1.2 * flap + 0.3), r * 1.7, -r * (1.0 * flap + 0.2), r * 1.85, -r * 0.15);
          c.bezierCurveTo(r * 1.5, r * 0.25, r * 0.8, r * 0.2, r * 0.1, r * 0.1); c.closePath();
          c.fillStyle = wg; c.fill();
          c.strokeStyle = 'rgba(40,20,8,.8)'; c.lineWidth = 2; c.stroke();
          // 잉크 얼룩
          c.fillStyle = 'rgba(30,12,8,.55)';
          c.beginPath(); c.ellipse(r * 1.1, -r * 0.4 * flap, r * 0.34, r * 0.2, 0.4, 0, TAU); c.fill();
          c.strokeStyle = 'rgba(80,40,16,.6)'; c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(r * 0.2, 0); c.quadraticCurveTo(r * 0.9, -r * 0.5 * flap, r * 1.7, -r * 0.18); c.stroke();
          c.restore();
        }
        // 두루마리 몸통
        rr(c, -r * 0.24, -r * 0.72, r * 0.48, r * 1.42, r * 0.16, lg(c, -r * 0.24, 0, r * 0.24, 0, [[0, '#b89058'], [0.5, '#f0dca8'], [1, '#9a7038']]), 'rgba(50,25,10,.85)', 1.6);
        c.fillStyle = '#5a1620'; c.fillRect(-r * 0.24, -r * 0.18, r * 0.48, r * 0.14);
        c.fillStyle = '#e0b050'; c.fillRect(-r * 0.24, -r * 0.2, r * 0.48, 2);
        ell(c, 0, -r * 0.72, r * 0.24, r * 0.1, '#6a4a24');
        ell(c, 0, r * 0.7, r * 0.24, r * 0.1, '#6a4a24');
        eyeGlow(c, -r * 0.1, -r * 0.42, r * 0.07, r * 0.08, '#ffb040', '#ff7a20');
        eyeGlow(c, r * 0.1, -r * 0.42, r * 0.07, r * 0.08, '#ffb040', '#ff7a20');
        // 더듬이
        c.strokeStyle = '#3a2410'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(-r * 0.08, -r * 0.74); c.quadraticCurveTo(-r * 0.3, -r * 1.1, -r * 0.42, -r * 1.02);
        c.moveTo(r * 0.08, -r * 0.74); c.quadraticCurveTo(r * 0.3, -r * 1.1, r * 0.42, -r * 1.02); c.stroke();
        break;
      }
      case 'inkling': {
        var wob = Math.sin(t * 3.2 + seed) * 0.08;
        c.save();
        var ig = rg(c, -r * 0.25, -r * 0.35, r * 0.1, 0, 0, r * 1.25, [[0, '#3f8a98'], [0.45, '#123a48'], [1, '#051018']]);
        c.beginPath();
        c.moveTo(0, -r * 1.05);
        c.bezierCurveTo(r * (0.9 + wob), -r * 0.9, r * 1.12, -r * 0.2, r * 0.95, r * 0.35);
        c.bezierCurveTo(r * 0.8, r * 0.9, -r * 0.8, r * 0.9, -r * 0.95, r * 0.35);
        c.bezierCurveTo(-r * 1.12, -r * 0.2, -r * (0.9 - wob), -r * 0.9, 0, -r * 1.05);
        c.closePath(); c.fillStyle = ig; c.fill();
        c.strokeStyle = 'rgba(140,240,240,.35)'; c.lineWidth = 1.6; c.stroke();
        // 광택
        c.fillStyle = 'rgba(200,255,255,.28)';
        c.beginPath(); c.ellipse(-r * 0.36, -r * 0.44, r * 0.22, r * 0.13, -0.6, 0, TAU); c.fill();
        // 눈
        eyeGlow(c, -r * 0.32, -r * 0.08, r * 0.12, r * 0.15, '#d8ffff', '#5fd0d8');
        eyeGlow(c, r * 0.32, -r * 0.08, r * 0.12, r * 0.15, '#d8ffff', '#5fd0d8');
        c.strokeStyle = '#02141a'; c.lineWidth = r * 0.09; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-r * 0.2, r * 0.32); c.quadraticCurveTo(0, r * 0.22, r * 0.2, r * 0.32); c.stroke();
        // 잉크 방울
        for (var d = 0; d < 3; d++) {
          var dy = r * 0.85 + ((t * 40 + d * 17) % (r * 0.7));
          c.globalAlpha = 1 - (dy - r * 0.85) / (r * 0.7);
          tearDrop(c, (-r * 0.5 + d * r * 0.5), dy, r * 0.09, '#2f8fa8');
        }
        c.globalAlpha = 1;
        // 머리 위 종이 왕관
        poly(c, [[-r * 0.28, -r * 0.92], [-r * 0.16, -r * 1.22], [0, -r * 0.98], [r * 0.16, -r * 1.24], [r * 0.3, -r * 0.9]], '#e8d4a0', 'rgba(40,20,8,.7)', 1.4);
        c.restore();
        break;
      }
      case 'golem': {
        var blocks = [
          [-r * 0.34, -r * 0.98, r * 0.68, r * 0.46, 'A'],       // 머리
          [-r * 0.52, -r * 0.5, r * 1.04, r * 0.72, '書'],      // 몸통
          [-r * 1.08, -r * 0.44, r * 0.44, r * 0.62, '文'],     // 왼팔
          [r * 0.64, -r * 0.44, r * 0.44, r * 0.62, '言'],      // 오른팔
          [-r * 0.44, r * 0.24, r * 0.38, r * 0.66, '字'],      // 왼다리
          [r * 0.06, r * 0.24, r * 0.38, r * 0.66, '印']        // 오른다리
        ];
        var sway = Math.sin(t * 1.6 + seed) * r * 0.03;
        for (var bi = 0; bi < blocks.length; bi++) {
          var b = blocks[bi], ox = (bi >= 2 && bi <= 3) ? sway * (bi === 2 ? 1 : -1) : 0;
          c.save(); c.translate(ox, 0);
          var bg = lg(c, b[0], b[1], b[0] + b[2], b[1] + b[3], [[0, '#7a6a56'], [0.45, '#4a3e30'], [1, '#1c140e']]);
          rr(c, b[0], b[1], b[2], b[3], r * 0.09, bg, '#191008', 2);
          c.strokeStyle = hexA('#ff9a3a', 0.5 + 0.2 * Math.sin(t * 4 + bi)); c.lineWidth = 1.6;
          rrPath(c, b[0] + 2, b[1] + 2, b[2] - 4, b[3] - 4, r * 0.06); c.stroke();
          c.fillStyle = hexA('#ffb86a', 0.85); c.font = '900 ' + (b[3] * 0.6 | 0) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText(b[4], b[0] + b[2] / 2, b[1] + b[3] / 2 + 1);
          c.restore();
        }
        // 심장 불씨
        c.save(); c.globalCompositeOperation = 'lighter';
        var pg = rg(c, 0, -r * 0.14, 0, 0, -r * 0.14, r * 0.4, [[0, hexA('#ffd070', 0.9)], [0.5, hexA('#ff6a2a', 0.4)], [1, hexA('#ff6a2a', 0)]]);
        c.fillStyle = pg; c.beginPath(); c.arc(0, -r * 0.14, r * 0.4, 0, TAU); c.fill(); c.restore();
        eyeGlow(c, -r * 0.13, -r * 0.76, r * 0.065, r * 0.075, '#ffd070', '#ff7a20');
        eyeGlow(c, r * 0.13, -r * 0.76, r * 0.065, r * 0.075, '#ffd070', '#ff7a20');
        break;
      }
      case 'wraith': {
        var flow = Math.sin(t * 1.8 + seed) * r * 0.08;
        // 망토
        c.beginPath(); c.moveTo(0, -r * 1.12);
        c.bezierCurveTo(r * 0.78, -r * 0.95, r * 0.95, -r * 0.2, r * 0.88, r * 0.5);
        // 너덜너덜 밑단
        c.lineTo(r * 0.7, r * (0.78 + flow * 0.4)); c.lineTo(r * 0.46, r * 0.56); c.lineTo(r * 0.22, r * (0.9 - flow * 0.4));
        c.lineTo(0, r * 0.62); c.lineTo(-r * 0.22, r * (0.86 + flow * 0.3)); c.lineTo(-r * 0.46, r * 0.58);
        c.lineTo(-r * 0.7, r * (0.8 - flow * 0.3)); c.lineTo(-r * 0.88, r * 0.5);
        c.bezierCurveTo(-r * 0.95, -r * 0.2, -r * 0.78, -r * 0.95, 0, -r * 1.12);
        c.closePath();
        c.fillStyle = lg(c, -r, -r, r, r, [[0, '#2a5a66'], [0.4, '#0c2832'], [1, '#03101a']]); c.fill();
        c.strokeStyle = hexA('#7fe8e0', 0.4); c.lineWidth = 1.6; c.stroke();
        // 얼굴 없는 후드 안쪽
        c.beginPath(); c.ellipse(0, -r * 0.52, r * 0.46, r * 0.5, 0, 0, TAU); c.fillStyle = '#010608'; c.fill();
        c.strokeStyle = hexA('#7fe8e0', 0.35); c.lineWidth = 1.4; c.stroke();
        eyeGlow(c, -r * 0.17, -r * 0.54, r * 0.085, r * 0.11, '#c8ffff', '#5fd0d8');
        eyeGlow(c, r * 0.17, -r * 0.54, r * 0.085, r * 0.11, '#c8ffff', '#5fd0d8');
        // 랜턴
        var lx = r * 0.84, ly = -r * 0.05 + Math.sin(t * 2.4) * r * 0.06;
        c.strokeStyle = '#2a3a3a'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(r * 0.58, -r * 0.25); c.quadraticCurveTo(r * 0.9, -r * 0.35, lx, ly - r * 0.28); c.stroke();
        rr(c, lx - r * 0.17, ly - r * 0.24, r * 0.34, r * 0.44, r * 0.08, '#0e2a30', '#c8a04a', 1.6);
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, lx, ly, 0, lx, ly, r * 0.9, [[0, hexA('#9ff0e8', 0.7)], [0.4, hexA('#3fb8c8', 0.28)], [1, hexA('#3fb8c8', 0)]]);
        c.beginPath(); c.arc(lx, ly, r * 0.9, 0, TAU); c.fill(); c.restore();
        tearDrop(c, lx, ly + r * 0.02, r * 0.1, '#d8ffff');
        break;
      }
      case 'leech': {
        // 잉크 웅덩이
        ell(c, 0, r * 0.82, r * 0.95, r * 0.22, '#031018');
        // S자 몸통
        var segs = 7;
        for (var s = segs - 1; s >= 0; s--) {
          var k = s / (segs - 1);
          var sx2 = Math.sin(t * 2.2 + k * 3.6 + seed) * r * 0.34 * k;
          var sy2 = r * 0.75 - k * r * 1.5;
          var sr = r * (0.52 - k * 0.26);
          c.fillStyle = lg(c, sx2 - sr, 0, sx2 + sr, 0, [[0, '#0a2a30'], [0.5, '#1a5a60'], [0.8, '#3fb8c8'], [1, '#0a2a30']]);
          c.beginPath(); c.arc(sx2, sy2, sr, 0, TAU); c.fill();
          c.strokeStyle = 'rgba(2,12,16,.8)'; c.lineWidth = 1.4; c.stroke();
          if (s === segs - 1) {
            // 입 (원형 이빨)
            c.beginPath(); c.arc(sx2, sy2, sr * 0.72, 0, TAU); c.fillStyle = '#1a0206'; c.fill();
            c.strokeStyle = '#ff6a6a'; c.lineWidth = 1.4; c.stroke();
            for (var th = 0; th < 8; th++) {
              var ta = (th / 8) * TAU + t * 0.8;
              poly(c, [[sx2 + Math.cos(ta) * sr * 0.72, sy2 + Math.sin(ta) * sr * 0.72],
                       [sx2 + Math.cos(ta + 0.32) * sr * 0.36, sy2 + Math.sin(ta + 0.32) * sr * 0.36],
                       [sx2 + Math.cos(ta + 0.64) * sr * 0.72, sy2 + Math.sin(ta + 0.64) * sr * 0.72]], '#e8e0c8');
            }
            eyeGlow(c, sx2 - sr * 0.55, sy2 - sr * 0.3, r * 0.05, r * 0.06, '#ffd070', '#ff7a20');
            eyeGlow(c, sx2 + sr * 0.55, sy2 - sr * 0.3, r * 0.05, r * 0.06, '#ffd070', '#ff7a20');
          }
        }
        // 거머리 발광 점
        for (var sp = 0; sp < 4; sp++) {
          var kk = (sp + 0.5) / 4;
          circ(c, Math.sin(t * 2.2 + kk * 3.6 + seed) * r * 0.34 * kk, r * 0.75 - kk * r * 1.5, r * 0.045, hexA('#b8ffff', 0.8));
        }
        break;
      }
      case 'mimic': {
        var open = 0.42 + 0.12 * Math.sin(t * 3 + seed);
        // 다리
        c.strokeStyle = '#2a140a'; c.lineWidth = r * 0.12; c.lineCap = 'round';
        for (var lg2 = -1; lg2 <= 1; lg2 += 2) {
          c.beginPath(); c.moveTo(lg2 * r * 0.5, r * 0.6); c.quadraticCurveTo(lg2 * r * 0.8, r * 0.85, lg2 * r * 0.68, r * 1.02); c.stroke();
          c.beginPath(); c.moveTo(lg2 * r * 0.72, r * 1.0); c.lineTo(lg2 * r * 0.86, r * 1.06); c.moveTo(lg2 * r * 0.68, r * 1.02); c.lineTo(lg2 * r * 0.62, r * 1.12); c.stroke();
        }
        // 아래 턱 (뒤 표지)
        c.save(); c.translate(0, r * 0.42); c.rotate(0.05);
        rr(c, -r * 1.0, -r * 0.42, r * 2.0, r * 0.86, r * 0.1, lg(c, 0, -r * 0.42, 0, r * 0.44, [[0, '#7a3a2a'], [1, '#38160c']]), '#e0b050', 2.2);
        // 종이 이빨
        for (var tth = 0; tth < 7; tth++) {
          var tx = -r * 0.78 + tth * r * 0.26;
          poly(c, [[tx - r * 0.1, -r * 0.42], [tx + r * 0.1, -r * 0.42], [tx, -r * 0.74]], '#f0e0bc', 'rgba(60,30,12,.7)', 1);
        }
        // 혀 (책갈피 리본)
        c.strokeStyle = '#c01e2e'; c.lineWidth = r * 0.14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, -r * 0.3); c.quadraticCurveTo(r * 0.22 + Math.sin(t * 4) * r * 0.1, -r * 0.02, r * 0.1, r * 0.14); c.stroke();
        c.restore();
        // 위 턱 (앞 표지) — 열림 각도
        c.save(); c.translate(0, -r * 0.18 - open * r * 0.5); c.rotate(-open * 0.85);
        rr(c, -r * 1.0, -r * 0.72, r * 2.0, r * 0.86, r * 0.1, lg(c, 0, -r * 0.72, 0, r * 0.14, [[0, '#8a4432'], [1, '#42190e']]), '#e0b050', 2.4);
        rr(c, -r * 0.78, -r * 0.58, r * 1.56, r * 0.56, r * 0.06, null, hexA('#e0b050', 0.55), 1.4);
        for (var tth2 = 0; tth2 < 7; tth2++) {
          var tx2 = -r * 0.78 + tth2 * r * 0.26;
          poly(c, [[tx2 - r * 0.1, r * 0.12], [tx2 + r * 0.1, r * 0.12], [tx2, r * 0.44]], '#f0e0bc', 'rgba(60,30,12,.7)', 1);
        }
        // 책등 눈
        eyeGlow(c, 0, -r * 0.34, r * 0.15, r * 0.18, '#ffd070', '#ff5a3a');
        c.fillStyle = '#1a0604'; ell(c, 0, -r * 0.34, r * 0.035, r * 0.14, '#1a0604');
        c.restore();
        break;
      }
      case 'starHawk': {
        var flap2 = 0.65 + 0.35 * Math.sin(t * 5 + seed);
        // 날개 (유리 파편)
        for (var wsd = -1; wsd <= 1; wsd += 2) {
          c.save(); c.scale(wsd, 1);
          c.beginPath(); c.moveTo(r * 0.15, -r * 0.2);
          c.lineTo(r * 1.55, -r * (0.85 * flap2 + 0.15));
          c.lineTo(r * 1.25, -r * 0.1); c.lineTo(r * 1.5, -r * 0.02 * flap2);
          c.lineTo(r * 0.85, r * 0.22); c.lineTo(r * 0.35, r * 0.12); c.closePath();
          c.fillStyle = lg(c, 0, -r, r * 1.5, r * 0.3, [[0, hexA('#e4ecff', 0.92)], [0.4, hexA('#9fb8ff', 0.75)], [1, hexA('#3a4a9a', 0.8)]]);
          c.fill();
          c.strokeStyle = hexA('#ffffff', 0.7); c.lineWidth = 1.4; c.stroke();
          c.strokeStyle = hexA('#5f7fe0', 0.6); c.lineWidth = 1;
          c.beginPath(); c.moveTo(r * 0.4, -r * 0.12); c.lineTo(r * 1.3, -r * (0.6 * flap2 + 0.1)); c.stroke();
          c.restore();
        }
        // 몸통
        c.beginPath(); c.moveTo(0, -r * 0.55);
        c.bezierCurveTo(r * 0.5, -r * 0.35, r * 0.42, r * 0.45, 0, r * 0.85);
        c.bezierCurveTo(-r * 0.42, r * 0.45, -r * 0.5, -r * 0.35, 0, -r * 0.55); c.closePath();
        c.fillStyle = lg(c, -r * 0.4, 0, r * 0.4, 0, [[0, hexA('#cfd8ff', 0.9)], [0.5, hexA('#8fa8f0', 0.85)], [1, hexA('#3a4a9a', 0.9)]]); c.fill();
        c.strokeStyle = hexA('#ffffff', 0.65); c.lineWidth = 1.4; c.stroke();
        // 가슴 별
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, 0, 0, 0, 0, r * 0.8, [[0, hexA('#ffffff', 0.8)], [0.4, hexA('#9fb8ff', 0.35)], [1, hexA('#9fb8ff', 0)]]);
        c.beginPath(); c.arc(0, 0, r * 0.8, 0, TAU); c.fill(); c.restore();
        star4(c, 0, 0, r * 0.34, r * 0.11, t * 0.6, '#ffffff');
        // 머리 + 부리
        ell(c, 0, -r * 0.62, r * 0.28, r * 0.26, hexA('#dfe8ff', 0.95));
        poly(c, [[-r * 0.1, -r * 0.58], [r * 0.1, -r * 0.58], [0, -r * 0.26]], '#ffd070', '#8a5a16', 1.2);
        eyeGlow(c, -r * 0.11, -r * 0.66, r * 0.055, r * 0.06, '#ffffff', '#9fb8ff');
        eyeGlow(c, r * 0.11, -r * 0.66, r * 0.055, r * 0.06, '#ffffff', '#9fb8ff');
        // 꼬리
        poly(c, [[-r * 0.16, r * 0.8], [0, r * 1.25], [r * 0.16, r * 0.8], [0, r * 0.92]], hexA('#9fb8ff', 0.85), hexA('#ffffff', 0.5), 1.2);
        // 별가루 고리
        ring(c, 0, 0, r * 1.15, hexA('#9fb8ff', 0.25), 1.2);
        break;
      }
      case 'orb': {
        c.save();
        var og = rg(c, -r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.05, [[0, '#c8b0ff'], [0.35, '#5f4fe0'], [0.7, '#1a1a6a'], [1, '#04041e']]);
        c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = og; c.fill();
        c.strokeStyle = hexA('#9fb8ff', 0.5); c.lineWidth = 1.6; c.stroke();
        // 성운 소용돌이
        c.save(); c.beginPath(); c.arc(0, 0, r * 0.94, 0, TAU); c.clip();
        for (var sw = 0; sw < 3; sw++) {
          c.beginPath();
          for (var a = 0; a < 40; a++) {
            var ang = a / 40 * TAU + t * 0.3 + sw * 2.1;
            var rad = r * (0.15 + a / 40 * 0.8);
            var px2 = Math.cos(ang) * rad, py2 = Math.sin(ang) * rad * 0.75;
            if (a === 0) c.moveTo(px2, py2); else c.lineTo(px2, py2);
          }
          c.strokeStyle = hexA(sw === 0 ? '#ffffff' : (sw === 1 ? '#9fb8ff' : '#ff9ae2'), 0.35); c.lineWidth = r * 0.16; c.stroke();
        }
        c.restore();
        // 별 반짝임
        for (var st = 0; st < 6; st++) {
          var sa = st * 1.1 + t * 0.4, sr2 = r * (0.2 + hash2(st, 3) * 0.62);
          c.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(t * 2 + st));
          star4(c, Math.cos(sa) * sr2, Math.sin(sa) * sr2, r * 0.09, r * 0.025, 0, '#ffffff');
        }
        c.globalAlpha = 1;
        // 고리
        c.save(); c.rotate(-0.4);
        c.beginPath(); c.ellipse(0, 0, r * 1.42, r * 0.34, 0, 0, TAU);
        c.strokeStyle = hexA('#9fb8ff', 0.75); c.lineWidth = r * 0.09; c.stroke();
        c.strokeStyle = hexA('#ffffff', 0.6); c.lineWidth = r * 0.03; c.stroke();
        c.restore();
        // 눈
        ell(c, 0, 0, r * 0.3, r * 0.2, '#040418');
        eyeGlow(c, 0, 0, r * 0.12, r * 0.14, '#c8f0ff', '#5f7fe0');
        c.restore();
        break;
      }
      case 'scribe': {
        var sh = Math.sin(t * 1.7 + seed) * r * 0.04;
        // 별자리 후광
        c.save(); c.translate(0, -r * 0.55);
        var pts = [[-r * 0.85, -r * 0.2], [-r * 0.55, -r * 0.62], [-r * 0.1, -r * 0.8], [r * 0.35, -r * 0.66], [r * 0.8, -r * 0.28], [r * 0.6, r * 0.2], [0, r * 0.32], [-r * 0.62, r * 0.16]];
        c.strokeStyle = hexA('#9fb8ff', 0.5); c.lineWidth = 1.2;
        c.beginPath(); pts.forEach(function (p, i) { if (i === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); }); c.closePath(); c.stroke();
        pts.forEach(function (p, i) { c.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 2 + i)); star4(c, p[0], p[1], r * 0.1, r * 0.03, 0, '#e8f0ff'); });
        c.globalAlpha = 1; c.restore();
        // 로브
        c.beginPath(); c.moveTo(0, -r * 1.0);
        c.bezierCurveTo(r * 0.62, -r * 0.9, r * 0.82, -r * 0.1, r * 0.9, r * 0.9);
        c.quadraticCurveTo(0, r * 1.05, -r * 0.9, r * 0.9);
        c.bezierCurveTo(-r * 0.82, -r * 0.1, -r * 0.62, -r * 0.9, 0, -r * 1.0); c.closePath();
        c.fillStyle = lg(c, -r, -r, r, r, [[0, '#3a4a9a'], [0.45, '#1a2258'], [1, '#06081e']]); c.fill();
        c.strokeStyle = hexA('#9fb8ff', 0.5); c.lineWidth = 1.6; c.stroke();
        // 가면
        c.beginPath(); c.ellipse(0, -r * 0.5, r * 0.36, r * 0.42, 0, 0, TAU); c.fillStyle = '#e8e4f0'; c.fill();
        c.strokeStyle = '#8a8ab0'; c.lineWidth = 1.2; c.stroke();
        eyeGlow(c, -r * 0.14, -r * 0.54, r * 0.07, r * 0.09, '#c8d8ff', '#5f7fe0');
        eyeGlow(c, r * 0.14, -r * 0.54, r * 0.07, r * 0.09, '#c8d8ff', '#5f7fe0');
        c.strokeStyle = hexA('#5f7fe0', 0.7); c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(-r * 0.16, -r * 0.3); c.quadraticCurveTo(0, -r * 0.24, r * 0.16, -r * 0.3); c.stroke();
        // 깃펜
        c.save(); c.translate(r * 0.7, -r * 0.1 + sh); c.rotate(-0.5);
        c.strokeStyle = '#f0e8d8'; c.lineWidth = r * 0.08; c.beginPath(); c.moveTo(0, r * 0.6); c.lineTo(0, -r * 0.6); c.stroke();
        c.fillStyle = hexA('#dfe8ff', 0.95); c.beginPath(); c.moveTo(0, -r * 0.6); c.quadraticCurveTo(r * 0.4, -r * 0.95, r * 0.1, -r * 0.2); c.quadraticCurveTo(-r * 0.2, -r * 0.6, 0, -r * 0.6); c.fill();
        c.restore();
        break;
      }
      case 'hound': {
        var run = Math.sin(t * 4 + seed) * r * 0.05;
        // 꼬리 (페이지)
        c.save(); c.translate(-r * 0.95, -r * 0.25); c.rotate(-0.5 + Math.sin(t * 3) * 0.15);
        poly(c, [[0, 0], [-r * 0.55, -r * 0.35], [-r * 0.5, 0], [-r * 0.7, r * 0.2], [0, r * 0.1]], '#d8c8a0', 'rgba(40,20,8,.7)', 1.4);
        c.restore();
        // 다리 4개
        c.strokeStyle = '#2a0c0c'; c.lineWidth = r * 0.15; c.lineCap = 'round';
        for (var l2 = 0; l2 < 4; l2++) {
          var lx2 = -r * 0.62 + l2 * r * 0.4, ph = (l2 % 2 ? 1 : -1) * run;
          c.beginPath(); c.moveTo(lx2, r * 0.42); c.lineTo(lx2 + ph, r * 0.98); c.stroke();
          c.strokeStyle = '#c8a04a'; c.lineWidth = r * 0.05;
          c.beginPath(); c.moveTo(lx2 + ph - r * 0.08, r * 1.02); c.lineTo(lx2 + ph + r * 0.08, r * 1.02); c.stroke();
          c.strokeStyle = '#2a0c0c'; c.lineWidth = r * 0.15;
        }
        // 몸통 (가로 책)
        rr(c, -r * 0.95, -r * 0.45, r * 1.7, r * 0.9, r * 0.14, lg(c, 0, -r * 0.45, 0, r * 0.45, [[0, '#7a1a1e'], [0.5, '#4a0c10'], [1, '#1c0406']]), '#e0b050', 2.2);
        c.fillStyle = hexA('#e0b050', 0.5); c.fillRect(-r * 0.8, -r * 0.05, r * 1.4, r * 0.05);
        // 목걸이 사슬 + 인장
        c.strokeStyle = '#c8b070'; c.lineWidth = r * 0.07;
        c.beginPath(); c.moveTo(r * 0.2, -r * 0.4); c.quadraticCurveTo(r * 0.5, r * 0.05, r * 0.66, -r * 0.36); c.stroke();
        circ(c, r * 0.43, r * 0.06, r * 0.14, '#b01e2e'); ring(c, r * 0.43, r * 0.06, r * 0.14, '#e0b050', 1.6);
        // 머리 (사냥개)
        c.save(); c.translate(r * 0.86, -r * 0.28); c.rotate(0.12);
        c.beginPath(); c.moveTo(-r * 0.3, -r * 0.5); c.lineTo(r * 0.28, -r * 0.32); c.lineTo(r * 0.62, -r * 0.02);
        c.lineTo(r * 0.34, r * 0.28); c.lineTo(-r * 0.18, r * 0.34); c.lineTo(-r * 0.42, r * 0.02); c.closePath();
        c.fillStyle = lg(c, -r * 0.3, -r * 0.4, r * 0.5, r * 0.3, [[0, '#f0e0bc'], [0.6, '#c8b088'], [1, '#6a5030']]); c.fill();
        c.strokeStyle = '#2a140a'; c.lineWidth = 1.6; c.stroke();
        // 귀 (뾰족)
        poly(c, [[-r * 0.26, -r * 0.46], [-r * 0.42, -r * 0.95], [-r * 0.02, -r * 0.58]], '#3a1a10', null, 0);
        poly(c, [[r * 0.02, -r * 0.5], [r * 0.16, -r * 0.98], [r * 0.34, -r * 0.44]], '#3a1a10', null, 0);
        // 이빨
        poly(c, [[r * 0.36, r * 0.1], [r * 0.46, r * 0.24], [r * 0.52, r * 0.08]], '#ffffff', null, 0);
        eyeGlow(c, r * 0.14, -r * 0.12, r * 0.075, r * 0.06, '#ff5a4a', '#ff2a2a');
        c.restore();
        break;
      }
      case 'seal': {
        var spin = Math.sin(t * 1.2 + seed) * 0.08;
        c.save(); c.rotate(spin);
        // 후광
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, 0, r * 0.3, 0, 0, r * 1.5, [[0, hexA('#ff5a6a', 0.4)], [1, hexA('#ff5a6a', 0)]]);
        c.beginPath(); c.arc(0, 0, r * 1.5, 0, TAU); c.fill(); c.restore();
        // 리본
        for (var rb = -1; rb <= 1; rb += 2) {
          c.beginPath(); c.moveTo(rb * r * 0.3, r * 0.72);
          c.quadraticCurveTo(rb * r * 0.8 + Math.sin(t * 2 + rb) * r * 0.1, r * 1.2, rb * r * 0.5, r * 1.6);
          c.lineTo(rb * r * 0.28, r * 1.45); c.lineTo(rb * r * 0.24, r * 1.62); c.quadraticCurveTo(rb * r * 0.5, r * 1.15, rb * r * 0.1, r * 0.75);
          c.closePath(); c.fillStyle = lg(c, 0, r * 0.7, 0, r * 1.6, [[0, '#c02a3a'], [1, '#6a0c16']]); c.fill();
          c.strokeStyle = hexA('#e0b050', 0.5); c.lineWidth = 1.2; c.stroke();
        }
        // 밀랍 인장 원판 (물결 테두리)
        c.beginPath();
        for (var a2 = 0; a2 < 28; a2++) {
          var an = a2 / 28 * TAU, rr3 = r * (0.9 + 0.07 * Math.sin(a2 * 2.4));
          if (a2 === 0) c.moveTo(Math.cos(an) * rr3, Math.sin(an) * rr3); else c.lineTo(Math.cos(an) * rr3, Math.sin(an) * rr3);
        }
        c.closePath(); c.fillStyle = rg(c, -r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 1.05, [[0, '#ff6a6a'], [0.4, '#b01e2e'], [1, '#4a0a12']]); c.fill();
        c.strokeStyle = '#e0b050'; c.lineWidth = 2.4; c.stroke();
        ring(c, 0, 0, r * 0.68, hexA('#e0b050', 0.6), 2);
        // 룬 눈
        c.beginPath(); c.moveTo(-r * 0.42, 0); c.quadraticCurveTo(0, -r * 0.38, r * 0.42, 0); c.quadraticCurveTo(0, r * 0.38, -r * 0.42, 0); c.closePath();
        c.fillStyle = '#1a0608'; c.fill(); c.strokeStyle = '#e0b050'; c.lineWidth = 1.8; c.stroke();
        eyeGlow(c, 0, 0, r * 0.13, r * 0.15, '#ffe08a', '#ff5a3a');
        ell(c, 0, 0, r * 0.03, r * 0.13, '#1a0608');
        // 작은 룬
        for (var rn = 0; rn < 6; rn++) { var ra = rn / 6 * TAU + t * 0.2; star4(c, Math.cos(ra) * r * 0.82, Math.sin(ra) * r * 0.82, r * 0.07, r * 0.02, 0, '#ffd070'); }
        c.restore();
        break;
      }
      case 'tome': {
        var flt = Math.sin(t * 2 + seed) * r * 0.06;
        // 그림자 손톱
        for (var cl = -1; cl <= 1; cl += 2) {
          c.save(); c.translate(cl * r * 0.78, r * 0.15 + flt); c.rotate(cl * (0.35 + Math.sin(t * 2.4 + cl) * 0.12));
          c.fillStyle = '#160a26';
          c.beginPath(); c.moveTo(0, -r * 0.25); c.bezierCurveTo(-cl * r * 0.2, r * 0.1, -cl * r * 0.1, r * 0.5, 0, r * 0.62);
          c.bezierCurveTo(cl * r * 0.2, r * 0.4, cl * r * 0.26, r * 0.05, 0, -r * 0.25); c.fill();
          c.strokeStyle = '#8a5ad8'; c.lineWidth = r * 0.06; c.lineCap = 'round';
          for (var fg = -1; fg <= 1; fg++) { c.beginPath(); c.moveTo(fg * r * 0.07, r * 0.5); c.quadraticCurveTo(fg * r * 0.2, r * 0.72, fg * r * 0.14, r * 0.86); c.stroke(); }
          c.restore();
        }
        // 떠도는 페이지
        for (var pg2 = 0; pg2 < 3; pg2++) {
          c.save(); c.translate(-r * 0.9 + pg2 * r * 0.9, -r * 0.7 + Math.sin(t * 2.6 + pg2 * 2) * r * 0.16);
          c.rotate(Math.sin(t * 1.8 + pg2) * 0.4);
          rr(c, -r * 0.14, -r * 0.1, r * 0.28, r * 0.2, 2, hexA('#e8dcc0', 0.85)); c.restore();
        }
        // 책 몸통
        c.save(); c.rotate(-0.08 + Math.sin(t * 1.4) * 0.04); c.translate(0, flt);
        rr(c, -r * 0.72, -r * 0.86, r * 1.44, r * 1.72, r * 0.1, lg(c, -r * 0.7, -r * 0.8, r * 0.7, r * 0.8, [[0, '#3a1e5a'], [0.5, '#1c0c30'], [1, '#0a0414']]), hexA('#c8a0ff', 0.55), 2.2);
        // 페이지 단면
        c.fillStyle = '#c8bca0'; c.fillRect(r * 0.62, -r * 0.76, r * 0.12, r * 1.52);
        c.strokeStyle = 'rgba(40,25,10,.5)'; c.lineWidth = 1;
        for (var pgl = 0; pgl < 8; pgl++) { c.beginPath(); c.moveTo(r * 0.62, -r * 0.72 + pgl * r * 0.2); c.lineTo(r * 0.74, -r * 0.72 + pgl * r * 0.2); c.stroke(); }
        // 금박 문장
        drawGoldFrame(c, -r * 0.62, -r * 0.76, r * 1.18, r * 1.52, r * 0.07, { lw: 1.6, corners: true });
        // 눈
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, 0, r * 0.05, 0, 0, r * 0.75, [[0, hexA('#c490ff', 0.6)], [1, hexA('#6a2bd8', 0)]]);
        c.beginPath(); c.arc(0, 0, r * 0.75, 0, TAU); c.fill(); c.restore();
        c.beginPath(); c.moveTo(-r * 0.36, 0); c.quadraticCurveTo(0, -r * 0.3, r * 0.36, 0); c.quadraticCurveTo(0, r * 0.3, -r * 0.36, 0); c.closePath();
        c.fillStyle = '#0a0414'; c.fill(); c.strokeStyle = '#c8a0ff'; c.lineWidth = 1.6; c.stroke();
        eyeGlow(c, 0, 0, r * 0.11, r * 0.14, '#e0c8ff', '#8a4ae8');
        ell(c, 0, 0, r * 0.025, r * 0.12, '#0a0414');
        c.restore();
        break;
      }

      // ===================== 보스 4종 =====================
      case 'ash': {
        var fl = 0.8 + 0.2 * Math.sin(t * 6 + seed);
        // 열기 후광
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, 0, r * 0.2, 0, 0, r * 1.7, [[0, hexA('#ffb050', 0.5)], [0.5, hexA('#ff4a2a', 0.2)], [1, hexA('#ff4a2a', 0)]]);
        c.beginPath(); c.arc(0, 0, r * 1.7, 0, TAU); c.fill(); c.restore();
        // 활활 타는 페이지 날개
        for (var wsg = -1; wsg <= 1; wsg += 2) {
          c.save(); c.scale(wsg, 1);
          for (var wp = 0; wp < 4; wp++) {
            var wa = -0.9 + wp * 0.36 + Math.sin(t * 2 + wp) * 0.06;
            c.save(); c.rotate(wa);
            c.beginPath(); c.moveTo(r * 0.22, -r * 0.1); c.lineTo(r * (1.25 - wp * 0.12), -r * 0.04);
            c.lineTo(r * (1.05 - wp * 0.1), r * 0.2); c.lineTo(r * 0.22, r * 0.16); c.closePath();
            c.fillStyle = lg(c, r * 0.2, 0, r * 1.25, 0, [[0, '#3a1a0c'], [0.55, '#8a3a14'], [1, '#ff8a2a']]); c.fill();
            c.strokeStyle = hexA('#ffcf6b', 0.7 * fl); c.lineWidth = 2; c.stroke();
            c.restore();
          }
          // 불꽃 끝
          flameShape(c, r * 1.0, -r * 0.1, r * 0.5 * fl, r * 0.45, lg(c, 0, -r * 0.6, 0, r * 0.2, [[0, '#fff0b0'], [0.5, '#ff8a2a'], [1, hexA('#ff4a2a', 0.2)]]));
          c.restore();
        }
        // 탄 책 몸통
        c.save();
        c.beginPath();
        c.moveTo(-r * 0.72, -r * 0.86); c.quadraticCurveTo(0, -r * 0.6, r * 0.72, -r * 0.86);
        c.lineTo(r * 0.86, r * 0.82); c.quadraticCurveTo(0, r * 0.66, -r * 0.86, r * 0.82); c.closePath();
        c.fillStyle = lg(c, -r * 0.8, -r * 0.8, r * 0.8, r * 0.8, [[0, '#5a3418'], [0.35, '#2a160c'], [0.7, '#1a0c06'], [1, '#0a0402']]);
        c.fill(); c.strokeStyle = '#ff9a3a'; c.lineWidth = 3; c.stroke();
        // 불타는 균열
        c.strokeStyle = hexA('#ff8a2a', 0.85); c.lineWidth = r * 0.05; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-r * 0.5, -r * 0.2); c.lineTo(-r * 0.26, -r * 0.05); c.lineTo(-r * 0.4, r * 0.2); c.lineTo(-r * 0.16, r * 0.44);
        c.moveTo(r * 0.46, -r * 0.3); c.lineTo(r * 0.22, -r * 0.04); c.lineTo(r * 0.42, r * 0.22); c.stroke();
        // 금박 테두리 (그을음)
        c.strokeStyle = hexA('#e0a040', 0.5); c.lineWidth = 1.6; c.strokeRect(-r * 0.62, -r * 0.66, r * 1.24, r * 1.36);
        // 눈 — 두 개의 불씨
        eyeGlow(c, -r * 0.26, -r * 0.12, r * 0.1, r * 0.13, '#fff0b0', '#ff8a2a');
        eyeGlow(c, r * 0.26, -r * 0.12, r * 0.1, r * 0.13, '#fff0b0', '#ff8a2a');
        // 아가리 균열
        c.beginPath(); c.moveTo(-r * 0.3, r * 0.28); c.quadraticCurveTo(0, r * 0.42, r * 0.3, r * 0.28); c.strokeStyle = '#ffb050'; c.lineWidth = r * 0.06; c.stroke();
        for (var tth3 = 0; tth3 < 5; tth3++) { poly(c, [[-r * 0.24 + tth3 * r * 0.12, r * 0.3], [-r * 0.18 + tth3 * r * 0.12, r * 0.3], [-r * 0.21 + tth3 * r * 0.12, r * 0.38]], '#ffe0a0'); }
        // 불꽃 왕관
        for (var cn = -2; cn <= 2; cn++) {
          var ch = (0.55 - Math.abs(cn) * 0.1) * r * fl;
          flameShape(c, cn * r * 0.24, -r * 0.86, r * 0.16, ch, lg(c, 0, -r * (0.86 + ch / r), 0, -r * 0.8, [[0, '#fff6d0'], [0.45, '#ffb050'], [1, hexA('#ff4a2a', 0.5)]]));
        }
        c.restore();
        // 떠도는 불티
        for (var em = 0; em < 7; em++) {
          var ea = em * 0.9 + t * 0.8, er = r * (0.7 + 0.5 * Math.sin(t * 1.4 + em));
          c.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(t * 3 + em));
          circ(c, Math.cos(ea) * er, Math.sin(ea * 1.3) * er * 0.8 - r * 0.2, r * 0.035, '#ffcf6b');
        }
        c.globalAlpha = 1;
        break;
      }
      case 'nox': {
        // 심연 잉크 웅덩이
        ell(c, 0, r * 0.92, r * 1.25, r * 0.26, '#020a10');
        // 촉수 6개
        for (var tb = 0; tb < 6; tb++) {
          var ba = -Math.PI * 0.92 + tb * (Math.PI * 0.84 / 5);
          var len = r * (1.25 + 0.25 * Math.sin(tb * 1.7));
          var sway2 = Math.sin(t * 1.8 + tb * 1.2) * r * 0.28;
          var ex = Math.cos(ba) * len + sway2 * 0.4, ey = r * 0.5 + Math.sin(ba) * len * 0.9;
          c.beginPath(); c.moveTo(-r * 0.2 + tb * r * 0.08, r * 0.5);
          c.bezierCurveTo(Math.cos(ba) * len * 0.5 + sway2, r * 0.5 + Math.sin(ba) * len * 0.5, ex + sway2, ey * 0.85, ex, ey);
          c.strokeStyle = tb % 2 ? '#1a6a78' : '#0c3a48'; c.lineWidth = r * (0.16 - Math.abs(tb - 2.5) * 0.015); c.lineCap = 'round'; c.stroke();
          c.strokeStyle = hexA('#7fe8e0', 0.45); c.lineWidth = r * 0.03; c.stroke();
          // 흡반
          circ(c, ex, ey, r * 0.06, hexA('#9ff0e8', 0.7));
        }
        // 펼친 어두운 책
        c.save();
        c.beginPath(); c.moveTo(-r * 1.05, r * 0.62); c.quadraticCurveTo(-r * 0.5, r * 0.3, 0, r * 0.52);
        c.quadraticCurveTo(r * 0.5, r * 0.3, r * 1.05, r * 0.62);
        c.lineTo(r * 0.95, r * 0.86); c.quadraticCurveTo(r * 0.4, r * 0.7, 0, r * 0.86);
        c.quadraticCurveTo(-r * 0.4, r * 0.7, -r * 0.95, r * 0.86); c.closePath();
        c.fillStyle = lg(c, 0, r * 0.3, 0, r * 0.9, [[0, '#0e3a48'], [0.5, '#07202a'], [1, '#020c12']]); c.fill();
        c.strokeStyle = '#5fd0d8'; c.lineWidth = 2.4; c.stroke();
        // 페이지 줄
        c.strokeStyle = hexA('#7fe8e0', 0.35); c.lineWidth = 1.4;
        for (var pl = 0; pl < 3; pl++) { c.beginPath(); c.moveTo(-r * 0.85 + pl * r * 0.06, r * (0.6 + pl * 0.06)); c.quadraticCurveTo(-r * 0.4, r * (0.44 + pl * 0.06), -r * 0.06, r * (0.58 + pl * 0.06)); c.moveTo(r * 0.85 - pl * r * 0.06, r * (0.6 + pl * 0.06)); c.quadraticCurveTo(r * 0.4, r * (0.44 + pl * 0.06), r * 0.06, r * (0.58 + pl * 0.06)); c.stroke(); }
        c.restore();
        // 중앙 거대 눈
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, -r * 0.05, r * 0.05, 0, -r * 0.05, r * 1.0, [[0, hexA('#9ff0e8', 0.55)], [0.5, hexA('#2f8fa8', 0.2)], [1, hexA('#2f8fa8', 0)]]);
        c.beginPath(); c.arc(0, -r * 0.05, r * 1.0, 0, TAU); c.fill(); c.restore();
        c.beginPath(); c.moveTo(-r * 0.62, -r * 0.05); c.quadraticCurveTo(0, -r * 0.62, r * 0.62, -r * 0.05); c.quadraticCurveTo(0, r * 0.5, -r * 0.62, -r * 0.05); c.closePath();
        c.fillStyle = '#e8f8f4'; c.fill(); c.strokeStyle = '#0a3440'; c.lineWidth = 3; c.stroke();
        // 홍채 (세로 동공)
        c.save(); c.beginPath(); c.arc(0, -r * 0.05, r * 0.3, 0, TAU); c.clip();
        c.fillStyle = rg(c, 0, -r * 0.05, 2, 0, -r * 0.05, r * 0.32, [[0, '#9ff0e8'], [0.55, '#2f8fa8'], [1, '#0a3440']]);
        c.fillRect(-r * 0.4, -r * 0.4, r * 0.8, r * 0.8);
        ell(c, 0, -r * 0.05, r * 0.075, r * 0.26, '#020c12');
        c.restore();
        circ(c, -r * 0.1, -r * 0.16, r * 0.05, '#ffffff');
        // 눈 밑 잉크 눈물
        c.strokeStyle = '#1a6a78'; c.lineWidth = r * 0.06; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-r * 0.3, r * 0.24 + Math.sin(t * 2) * r * 0.03); c.lineTo(-r * 0.34, r * 0.6); c.moveTo(r * 0.3, r * 0.24); c.lineTo(r * 0.32, r * 0.5 + Math.sin(t * 2 + 1) * r * 0.04); c.stroke();
        break;
      }
      case 'lux': {
        // 광채 후광
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, -r * 0.1, r * 0.2, 0, -r * 0.1, r * 1.8, [[0, hexA('#fff6d0', 0.55)], [0.4, hexA('#ffd86b', 0.22)], [1, hexA('#ffd86b', 0)]]);
        c.beginPath(); c.arc(0, -r * 0.1, r * 1.8, 0, TAU); c.fill();
        // 방사형 빛줄기
        for (var ray = 0; ray < 16; ray++) {
          var ra2 = ray / 16 * TAU + t * 0.15;
          c.strokeStyle = hexA('#fff0b0', 0.16 + 0.1 * Math.sin(t * 2 + ray)); c.lineWidth = ray % 2 ? 2 : 4;
          c.beginPath(); c.moveTo(Math.cos(ra2) * r * 0.8, -r * 0.1 + Math.sin(ra2) * r * 0.8); c.lineTo(Math.cos(ra2) * r * (1.4 + 0.2 * Math.sin(t + ray)), -r * 0.1 + Math.sin(ra2) * r * (1.4 + 0.2 * Math.sin(t + ray))); c.stroke();
        }
        c.restore();
        // 두 개의 성광 고리
        c.save(); c.translate(0, -r * 0.12);
        c.save(); c.rotate(-0.3 + Math.sin(t * 0.7) * 0.08);
        c.beginPath(); c.ellipse(0, 0, r * 1.15, r * 0.36, 0, 0, TAU); c.strokeStyle = '#ffe9a0'; c.lineWidth = 4; c.stroke();
        c.strokeStyle = hexA('#ffffff', 0.7); c.lineWidth = 1.6; c.stroke(); c.restore();
        c.save(); c.rotate(0.5 - Math.sin(t * 0.6) * 0.08);
        c.beginPath(); c.ellipse(0, 0, r * 1.0, r * 0.3, 0, 0, TAU); c.strokeStyle = hexA('#ffd86b', 0.85); c.lineWidth = 3; c.stroke(); c.restore();
        // 고리 위 별
        for (var st2 = 0; st2 < 5; st2++) { var sa2 = t * 0.5 + st2 * 1.256; star4(c, Math.cos(sa2) * r * 1.1, Math.sin(sa2) * r * 0.34, r * 0.1, r * 0.03, 0, '#ffffff'); }
        c.restore();
        // 성서 페이지 날개 4장
        for (var wg2 = -1; wg2 <= 1; wg2 += 2) {
          c.save(); c.scale(wg2, 1);
          for (var pw = 0; pw < 2; pw++) {
            c.save(); c.rotate(pw === 0 ? -0.55 : 0.12 + Math.sin(t * 1.5) * 0.06);
            c.beginPath(); c.moveTo(r * 0.3, -r * 0.35 + pw * r * 0.45);
            c.bezierCurveTo(r * 1.0, -r * 0.9 + pw * r * 0.4, r * 1.5, -r * 0.6 + pw * r * 0.5, r * 1.55, -r * 0.25 + pw * r * 0.45);
            c.bezierCurveTo(r * 1.1, -r * 0.2 + pw * r * 0.45, r * 0.7, -r * 0.1 + pw * r * 0.45, r * 0.3, r * 0.0 + pw * r * 0.45);
            c.closePath(); c.fillStyle = lg(c, r * 0.3, 0, r * 1.5, 0, [[0, '#fffbe8'], [0.5, '#ffe9a8'], [1, '#e8b040']]); c.fill();
            c.strokeStyle = hexA('#b07a20', 0.8); c.lineWidth = 1.8; c.stroke();
            c.restore();
          }
          c.restore();
        }
        // 몸통 (펼친 성서)
        c.beginPath(); c.moveTo(0, -r * 0.62);
        c.bezierCurveTo(r * 0.5, -r * 0.7, r * 0.86, -r * 0.4, r * 0.78, r * 0.5);
        c.quadraticCurveTo(r * 0.4, r * 0.74, 0, r * 0.6);
        c.quadraticCurveTo(-r * 0.4, r * 0.74, -r * 0.78, r * 0.5);
        c.bezierCurveTo(-r * 0.86, -r * 0.4, -r * 0.5, -r * 0.7, 0, -r * 0.62); c.closePath();
        c.fillStyle = lg(c, 0, -r * 0.6, 0, r * 0.7, [[0, '#fffdf0'], [0.5, '#ffeeb8'], [1, '#d89a3a']]); c.fill();
        c.strokeStyle = '#c08a2a'; c.lineWidth = 3; c.stroke();
        // 책등 금장
        c.strokeStyle = '#a8701a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -r * 0.56); c.lineTo(0, r * 0.6); c.stroke();
        // 스테인드 글라스 문양
        var cols2 = ['#ffb050', '#5f7fe0', '#c04a6a', '#3f9a8a'];
        for (var sc = 0; sc < 4; sc++) {
          for (var sdn = 0; sdn < 3; sdn++) {
            var ccx = (sc < 2 ? -1 : 1) * r * (0.2 + (sc % 2) * 0.32), ccy = -r * 0.36 + sdn * r * 0.36;
            c.beginPath(); c.moveTo(ccx, ccy - r * 0.14); c.lineTo(ccx + r * 0.13, ccy); c.lineTo(ccx, ccy + r * 0.14); c.lineTo(ccx - r * 0.13, ccy); c.closePath();
            c.fillStyle = hexA(cols2[(sc + sdn) % 4], 0.55 + 0.2 * Math.sin(t * 2 + sc + sdn)); c.fill();
            c.strokeStyle = hexA('#7a5010', 0.5); c.lineWidth = 1.2; c.stroke();
          }
        }
        // 눈 — 감은 눈 + 이마 별 (제3안)
        c.strokeStyle = '#5a3a10'; c.lineWidth = 2.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-r * 0.3, r * 0.12); c.quadraticCurveTo(-r * 0.2, r * 0.2, -r * 0.1, r * 0.12);
        c.moveTo(r * 0.1, r * 0.12); c.quadraticCurveTo(r * 0.2, r * 0.2, r * 0.3, r * 0.12); c.stroke();
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, -r * 0.16, 0, 0, -r * 0.16, r * 0.3, [[0, hexA('#ffffff', 0.95)], [0.4, hexA('#ffd86b', 0.5)], [1, hexA('#ffd86b', 0)]]);
        c.beginPath(); c.arc(0, -r * 0.16, r * 0.3, 0, TAU); c.fill(); c.restore();
        star4(c, 0, -r * 0.16, r * 0.16, r * 0.05, 0, '#ffffff');
        break;
      }
      case 'grim': {
        var p2 = !!o.phase2;
        // 왕실 후광
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, 0, r * 0.2, 0, 0, r * 1.8, p2 ? [[0, hexA('#ff3040', 0.55)], [0.5, hexA('#a00c20', 0.22)], [1, hexA('#a00c20', 0)]] : [[0, hexA('#ffd86b', 0.4)], [0.5, hexA('#c01e2e', 0.16)], [1, hexA('#c01e2e', 0)]]);
        c.beginPath(); c.arc(0, 0, r * 1.8, 0, TAU); c.fill(); c.restore();
        // 망토처럼 펼쳐진 검은 페이지들
        for (var gp = 0; gp < 5; gp++) {
          var gx = -r * 1.1 + gp * r * 0.55, ga = Math.sin(t * 1.6 + gp) * 0.12;
          c.save(); c.translate(gx, r * 0.5 + Math.abs(gp - 2) * r * 0.06); c.rotate((gp - 2) * 0.12 + ga);
          c.beginPath(); c.moveTo(-r * 0.22, 0); c.lineTo(0, r * 0.78); c.lineTo(r * 0.22, 0); c.closePath();
          c.fillStyle = lg(c, 0, 0, 0, r * 0.8, [[0, '#2a0810'], [1, '#0a0206']]); c.fill();
          c.strokeStyle = hexA('#e0a040', 0.4); c.lineWidth = 1.2; c.stroke();
          c.restore();
        }
        // 사슬 팔 2개
        for (var chs = -1; chs <= 1; chs += 2) {
          var sw3 = Math.sin(t * 1.9 + chs) * r * 0.06;
          c.strokeStyle = '#9a8a6a'; c.lineWidth = r * 0.07; c.lineCap = 'round';
          c.beginPath(); c.moveTo(chs * r * 0.86, -r * 0.2); c.quadraticCurveTo(chs * r * 1.22, r * 0.12 + sw3, chs * r * 1.08, r * 0.62 + sw3); c.stroke();
          c.strokeStyle = '#e0d0a0'; c.lineWidth = r * 0.02;
          for (var lk = 0; lk < 4; lk++) { var lkt = (lk + 0.5) / 4; c.beginPath(); c.ellipse(chs * (r * 0.86 + Math.sin(lkt * Math.PI * 0.5) * r * 0.26), -r * 0.2 + lkt * (r * 0.8 + sw3), r * 0.07, r * 0.1, chs * 0.5, 0, TAU); c.stroke(); }
        }
        // 왕서 책 몸통
        c.save();
        c.beginPath(); c.moveTo(0, -r * 0.98);
        c.bezierCurveTo(r * 0.62, -r * 0.9, r * 0.96, -r * 0.4, r * 0.9, r * 0.45);
        c.quadraticCurveTo(r * 0.45, r * 0.86, 0, r * 0.7);
        c.quadraticCurveTo(-r * 0.45, r * 0.86, -r * 0.9, r * 0.45);
        c.bezierCurveTo(-r * 0.96, -r * 0.4, -r * 0.62, -r * 0.9, 0, -r * 0.98); c.closePath();
        c.fillStyle = lg(c, -r * 0.8, -r * 0.9, r * 0.8, r * 0.8, p2 ? [[0, '#4a1018'], [0.4, '#26080c'], [0.8, '#12040a'], [1, '#060204']] : [[0, '#3a1424'], [0.4, '#1e0a14'], [0.8, '#0c0408'], [1, '#040102']]);
        c.fill(); c.strokeStyle = p2 ? '#ff5a5a' : '#e0b050'; c.lineWidth = 3.4; c.stroke();
        // 금박 장식 테두리
        c.strokeStyle = hexA('#e0b050', 0.7); c.lineWidth = 1.8; c.strokeRect(-r * 0.66, -r * 0.62, r * 1.32, r * 1.18);
        drawFiligreeCorner(c, -r * 0.7, -r * 0.66, r * 0.42, 0, '#e0b050', 1.4);
        drawFiligreeCorner(c, r * 0.7, -r * 0.66, r * 0.42, 1, '#e0b050', 1.4);
        // 봉인 심장 (진홍 밀랍 인장)
        c.save(); c.globalCompositeOperation = 'lighter';
        c.fillStyle = rg(c, 0, r * 0.12, 2, 0, r * 0.12, r * 0.62, p2 ? [[0, hexA('#ff5050', 0.85)], [1, hexA('#ff2030', 0)]] : [[0, hexA('#ffd070', 0.6)], [1, hexA('#c01e2e', 0)]]);
        c.beginPath(); c.arc(0, r * 0.12, r * 0.62, 0, TAU); c.fill(); c.restore();
        circ(c, 0, r * 0.12, r * 0.3, '#b01e2e'); ring(c, 0, r * 0.12, r * 0.3, '#e0b050', 2.6);
        star4(c, 0, r * 0.12, r * 0.2, r * 0.06, t * 0.3, p2 ? '#ffd0d0' : '#ffe9a0');
        if (p2) { c.strokeStyle = '#ff6a5a'; c.lineWidth = r * 0.04; c.beginPath(); c.moveTo(-r * 0.5, -r * 0.4); c.lineTo(-r * 0.2, -r * 0.05); c.lineTo(-r * 0.36, r * 0.3); c.lineTo(-r * 0.05, r * 0.5); c.moveTo(r * 0.5, -r * 0.3); c.lineTo(r * 0.2, -r * 0.02); c.lineTo(r * 0.4, r * 0.3); c.stroke(); }
        // 눈 2개
        eyeGlow(c, -r * 0.24, -r * 0.26, r * 0.1, r * 0.12, p2 ? '#ff7060' : '#ffe08a', p2 ? '#ff2a2a' : '#ff9a3a');
        eyeGlow(c, r * 0.24, -r * 0.26, r * 0.1, r * 0.12, p2 ? '#ff7060' : '#ffe08a', p2 ? '#ff2a2a' : '#ff9a3a');
        c.fillStyle = '#0a0204'; ell(c, -r * 0.24, -r * 0.26, r * 0.025, r * 0.1, '#0a0204'); ell(c, r * 0.24, -r * 0.26, r * 0.025, r * 0.1, '#0a0204');
        // 뿔
        for (var hn = -1; hn <= 1; hn += 2) {
          c.beginPath(); c.moveTo(hn * r * 0.5, -r * 0.86); c.bezierCurveTo(hn * r * 0.95, -r * 1.15, hn * r * 0.9, -r * 1.45, hn * r * 0.62, -r * 1.5);
          c.bezierCurveTo(hn * r * 0.76, -r * 1.24, hn * r * 0.66, -r * 1.08, hn * r * 0.36, -r * 0.98); c.closePath();
          c.fillStyle = lg(c, 0, -r * 1.5, 0, -r * 0.95, [[0, '#e0c070'], [1, '#5a3a14']]); c.fill();
          c.strokeStyle = '#2a1608'; c.lineWidth = 1.4; c.stroke();
        }
        // 왕관
        c.save(); c.translate(0, -r * 0.96);
        c.beginPath(); c.moveTo(-r * 0.42, 0); c.lineTo(-r * 0.46, -r * 0.36); c.lineTo(-r * 0.2, -r * 0.16); c.lineTo(0, -r * 0.46); c.lineTo(r * 0.2, -r * 0.16); c.lineTo(r * 0.46, -r * 0.36); c.lineTo(r * 0.42, 0); c.closePath();
        c.fillStyle = lg(c, 0, -r * 0.46, 0, 0, [[0, '#fff0b0'], [0.5, '#e0a030'], [1, '#7a4a10']]); c.fill();
        c.strokeStyle = '#3a2208'; c.lineWidth = 1.8; c.stroke();
        if (p2) { c.strokeStyle = '#3a0a0a'; c.lineWidth = r * 0.04; c.beginPath(); c.moveTo(-r * 0.06, -r * 0.4); c.lineTo(r * 0.04, -r * 0.18); c.lineTo(-r * 0.04, -r * 0.05); c.stroke(); }
        circ(c, 0, -r * 0.1, r * 0.075, p2 ? '#ff4050' : '#c01e2e'); ring(c, 0, -r * 0.1, r * 0.075, '#fff0b0', 1.4);
        c.restore();
        c.restore();
        break;
      }
      default: {
        circ(c, 0, 0, r * 0.8, '#5a2a2a'); ring(c, 0, 0, r * 0.8, '#e0b050', 2);
      }
    }

    // 얼어붙음 (서리)
    if (frozen > 0) {
      c.save();
      c.globalAlpha = 0.55;
      c.fillStyle = hexA('#9fe8ff', 0.28); c.beginPath(); c.arc(0, 0, r * 1.12, 0, TAU); c.fill();
      c.strokeStyle = hexA('#dff6ff', 0.85); c.lineWidth = 2;
      for (var fr = 0; fr < 6; fr++) {
        var fa = fr / 6 * TAU + 0.3;
        c.beginPath(); c.moveTo(Math.cos(fa) * r * 0.3, Math.sin(fa) * r * 0.3); c.lineTo(Math.cos(fa) * r * 1.08, Math.sin(fa) * r * 1.08);
        c.moveTo(Math.cos(fa) * r * 0.7, Math.sin(fa) * r * 0.7); c.lineTo(Math.cos(fa + 0.4) * r * 0.92, Math.sin(fa + 0.4) * r * 0.92);
        c.moveTo(Math.cos(fa) * r * 0.7, Math.sin(fa) * r * 0.7); c.lineTo(Math.cos(fa - 0.4) * r * 0.92, Math.sin(fa - 0.4) * r * 0.92);
        c.stroke();
      }
      c.restore();
    }
    // 피격 플래시
    if (hurt > 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp01(hurt) * 0.65;
      c.fillStyle = '#fff2d0'; c.beginPath(); c.arc(0, 0, r * 1.08, 0, TAU); c.fill(); c.restore();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  가죽 장정 카드 일러스트 36종 — drawCardArt(c, x, y, w, h, elem, seed)
  //  seed 0..8 → 속성별 9모티프
  // --------------------------------------------------------------------------
  function cardLeather(c, x, y, w, h, el, seed) {
    c.save();
    rrPath(c, x, y, w, h, Math.min(w, h) * 0.08); c.clip();
    // 가죽 바탕 (속성별 짙은 색조 + 원형 그라데이션)
    c.fillStyle = lg(c, x, y, x + w, y + h, [[0, el.deep], [0.45, el.ink], [1, '#0c0504']]);
    c.fillRect(x, y, w, h);
    c.fillStyle = rg(c, x + w * 0.5, y + h * 0.46, 1, x + w * 0.5, y + h * 0.46, Math.max(w, h) * 0.62, [[0, hexA(el.c1, 0.5)], [0.45, hexA(el.c2, 0.26)], [1, hexA(el.c2, 0)]]);
    c.fillRect(x, y, w, h);
    // 가죽 결 점박이
    var rnd = mulberry(seed * 37 + (el.key.length * 101));
    c.globalAlpha = 0.5;
    for (var i = 0; i < 26; i++) {
      c.fillStyle = i % 2 ? 'rgba(0,0,0,.25)' : hexA(el.c1, 0.12);
      c.beginPath(); c.arc(x + rnd() * w, y + rnd() * h, 0.6 + rnd() * 1.6, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
    // 고딕 아치 창문 프레임
    c.strokeStyle = hexA('#e0b050', 0.65); c.lineWidth = Math.max(1, w * 0.028);
    c.beginPath();
    c.moveTo(x + w * 0.12, y + h * 0.9); c.lineTo(x + w * 0.12, y + h * 0.42);
    c.quadraticCurveTo(x + w * 0.12, y + h * 0.16, x + w * 0.5, y + h * 0.08);
    c.quadraticCurveTo(x + w * 0.88, y + h * 0.16, x + w * 0.88, y + h * 0.42);
    c.lineTo(x + w * 0.88, y + h * 0.9); c.stroke();
    c.restore();
  }
  function drawCardArt(c, x, y, w, h, elem, seed) {
    var el = ELEM[elem] || ELEM.flame;
    var idx = ((seed % 9) + 9) % 9;
    var cx = x + w / 2, cy = y + h * 0.52, R = Math.min(w, h) * 0.36;
    cardLeather(c, x, y, w, h, el, seed);
    c.save();
    rrPath(c, x, y, w, h, Math.min(w, h) * 0.08); c.clip();
    c.translate(cx, cy);
    var t = 0;
    c.lineJoin = 'round';
    if (elem === 'flame') {
      var fg = lg(c, 0, -R * 1.4, 0, R, [[0, '#fff4c8'], [0.35, el.c1], [0.7, el.c2], [1, el.deep]]);
      if (idx === 0) { flameShape(c, 0, R * 0.75, R * 0.62, R * 1.5, fg); flameShape(c, 0, R * 0.8, R * 0.3, R * 0.85, '#fff4c8'); }
      else if (idx === 1) { // 검+불길
        c.save(); c.rotate(-0.5); c.fillStyle = '#e8e0d0'; c.beginPath(); c.moveTo(0, -R * 1.25); c.lineTo(R * 0.13, -R * 0.9); c.lineTo(R * 0.1, R * 0.45); c.lineTo(-R * 0.1, R * 0.45); c.lineTo(-R * 0.13, -R * 0.9); c.closePath(); c.fill();
        c.fillStyle = '#e0b050'; c.fillRect(-R * 0.3, R * 0.42, R * 0.6, R * 0.12); c.fillRect(-R * 0.08, R * 0.54, R * 0.16, R * 0.4); c.restore();
        flameShape(c, R * 0.5, R * 0.7, R * 0.4, R * 1.0, fg); flameShape(c, -R * 0.55, R * 0.75, R * 0.34, R * 0.8, fg);
      } else if (idx === 2) { // 폭발 활자
        star4(c, 0, 0, R * 1.15, R * 0.42, 0.2, hexA(el.c1, 0.85)); star4(c, 0, 0, R * 0.7, R * 0.25, 0.6, '#fff4c8');
        c.fillStyle = '#2a0a06'; c.font = '900 ' + (R * 0.7 | 0) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('火', 0, 2);
      } else if (idx === 3) { // 낙인 화살
        c.save(); c.rotate(0.6);
        c.strokeStyle = '#e8dcc0'; c.lineWidth = R * 0.1; c.beginPath(); c.moveTo(-R * 1.3, 0); c.lineTo(R * 0.8, 0); c.stroke();
        poly(c, [[R * 1.3, 0], [R * 0.6, -R * 0.32], [R * 0.76, 0], [R * 0.6, R * 0.32]], '#ffd070', '#8a3a12', 1.2);
        c.strokeStyle = el.c1; c.lineWidth = R * 0.08; c.beginPath(); c.moveTo(-R * 1.3, 0); c.lineTo(-R * 1.6, -R * 0.3); c.moveTo(-R * 1.3, 0); c.lineTo(-R * 1.6, R * 0.3); c.stroke();
        c.restore(); flameShape(c, 0, R * 0.1, R * 0.4, R * 0.8, fg);
      } else if (idx === 4) { // 촛불
        c.fillStyle = '#e8dcc0'; c.fillRect(-R * 0.16, -R * 0.2, R * 0.32, R * 1.0);
        c.fillStyle = '#e0b050'; c.fillRect(-R * 0.34, R * 0.72, R * 0.68, R * 0.14);
        c.fillStyle = '#d8c8a8'; c.beginPath(); c.ellipse(0, -R * 0.2, R * 0.3, R * 0.16, 0, 0, TAU); c.fill();
        flameShape(c, 0, -R * 0.25, R * 0.34, R * 0.72, fg);
      } else if (idx === 5) { // 장작불 (통나무)
        c.save(); c.rotate(-0.35); rr(c, -R * 1.0, R * 0.15, R * 2.0, R * 0.3, R * 0.14, '#5a2a12', '#2a1208', 2); c.restore();
        c.save(); c.rotate(0.35); rr(c, -R * 1.0, R * 0.15, R * 2.0, R * 0.3, R * 0.14, '#6a3218', '#2a1208', 2); c.restore();
        flameShape(c, 0, R * 0.35, R * 0.55, R * 1.3, fg); flameShape(c, 0, R * 0.4, R * 0.28, R * 0.75, '#fff4c8');
      } else if (idx === 6) { // 불꽃 책장(방패)
        drawGoldFrame(c, -R * 0.85, -R * 1.0, R * 1.7, R * 2.0, R * 0.14, { lw: 2, corners: false });
        flameShape(c, 0, R * 0.75, R * 0.46, R * 1.35, fg);
      } else if (idx === 7) { // 홍염 서사시 (드래곤 눈)
        c.beginPath(); c.moveTo(-R * 1.15, 0); c.quadraticCurveTo(0, -R * 0.9, R * 1.15, 0); c.quadraticCurveTo(0, R * 0.9, -R * 1.15, 0); c.closePath(); c.fillStyle = '#2a0804'; c.fill(); c.strokeStyle = el.c1; c.lineWidth = 2.4; c.stroke();
        ell(c, 0, 0, R * 0.3, R * 0.42, el.c1); ell(c, 0, 0, R * 0.1, R * 0.36, '#2a0804'); circ(c, -R * 0.1, -R * 0.14, R * 0.07, '#fff4c8');
        for (var ds = -2; ds <= 2; ds++) flameShape(c, ds * R * 0.42, R * 0.72, R * 0.2, R * 0.55, fg);
      } else { // 연기 필사 (두루마리 + 연기)
        rr(c, -R * 0.55, -R * 0.9, R * 1.1, R * 1.8, R * 0.1, '#e8d4a8', '#6a4a22', 2);
        c.strokeStyle = 'rgba(60,30,10,.6)'; c.lineWidth = 1.6;
        for (var sl = 0; sl < 4; sl++) { c.beginPath(); c.moveTo(-R * 0.36, -R * 0.55 + sl * R * 0.3); c.lineTo(R * 0.36, -R * 0.55 + sl * R * 0.3); c.stroke(); }
        c.strokeStyle = hexA(el.c1, 0.8); c.lineWidth = R * 0.1; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-R * 0.6, R * 0.5); c.bezierCurveTo(-R * 1.1, -R * 0.2, -R * 0.2, -R * 0.5, -R * 0.6, -R * 1.1); c.stroke();
        c.beginPath(); c.moveTo(R * 0.6, R * 0.5); c.bezierCurveTo(R * 1.1, -R * 0.2, R * 0.2, -R * 0.5, R * 0.6, -R * 1.1); c.stroke();
      }
    } else if (elem === 'frost') {
      var cg = lg(c, 0, -R * 1.3, 0, R, [[0, '#f4fcff'], [0.4, el.c1], [0.75, el.c2], [1, '#0b2a4a']]);
      if (idx === 0) { // 서리 가시
        for (var sp = -1; sp <= 1; sp++) { c.save(); c.rotate(sp * 0.35); poly(c, [[0, -R * 1.25], [R * 0.24, -R * 0.2], [0, R * 0.05], [-R * 0.24, -R * 0.2]], cg, '#dff6ff', 1.4); c.restore(); }
        poly(c, [[0, R * 0.1], [R * 0.3, R * 0.85], [-R * 0.3, R * 0.85]], cg, '#dff6ff', 1.4);
      } else if (idx === 1) { // 빙결 침
        c.save(); c.rotate(0.5);
        for (var n2 = 0; n2 < 5; n2++) { poly(c, [[R * 0.16, -R * 1.2 + n2 * R * 0.5], [R * 0.2, -R * 0.9 + n2 * R * 0.5], [-R * 0.2, -R * 0.9 + n2 * R * 0.5], [-R * 0.16, -R * 1.2 + n2 * R * 0.5]], cg, '#dff6ff', 1.2); }
        c.restore();
      } else if (idx === 2) { // 동결 봉인 (눈송이)
        snowflake(c, 0, 0, R, '#e8f8ff', el.c2);
      } else if (idx === 3) { // 빙판 책장
        rr(c, -R * 0.8, -R * 0.95, R * 1.6, R * 1.9, R * 0.14, hexA('#9fe8ff', 0.5), '#e8f8ff', 2.4);
        snowflake(c, 0, 0, R * 0.6, '#ffffff', el.c2);
      } else if (idx === 4) { // 눈보라 목차 (소용돌이)
        for (var b2 = 0; b2 < 4; b2++) { c.beginPath(); for (var a3 = 0; a3 < 24; a3++) { var an2 = a3 / 24 * TAU + b2 * 1.57, rd = R * (0.15 + a3 / 24 * 0.9); if (a3 === 0) c.moveTo(Math.cos(an2) * rd, Math.sin(an2) * rd); else c.lineTo(Math.cos(an2) * rd, Math.sin(an2) * rd); } c.strokeStyle = hexA('#dff6ff', 0.75); c.lineWidth = R * 0.09; c.stroke(); }
        for (var stc = 0; stc < 7; stc++) star4(c, Math.cos(stc * 0.9) * R * (0.4 + 0.5 * hash2(stc, 7)), Math.sin(stc * 0.9) * R * (0.4 + 0.5 * hash2(stc, 7)), R * 0.1, R * 0.03, 0, '#ffffff');
      } else if (idx === 5) { // 서리 거울
        c.beginPath(); c.ellipse(0, 0, R * 0.72, R * 1.05, 0, 0, TAU); c.fillStyle = cg; c.fill(); c.strokeStyle = '#e0b050'; c.lineWidth = 3; c.stroke();
        c.strokeStyle = hexA(el.c2, 0.55); c.lineWidth = 2; c.beginPath(); c.moveTo(-R * 0.4, -R * 0.5); c.lineTo(R * 0.4, R * 0.5); c.moveTo(R * 0.35, -R * 0.4); c.lineTo(-R * 0.3, R * 0.3); c.stroke();
      } else if (idx === 6) { // 빙하 서고 (빙산)
        poly(c, [[-R * 1.2, R * 0.8], [-R * 0.5, -R * 0.9], [-R * 0.1, -R * 0.2], [R * 0.24, -R * 1.2], [R * 1.2, R * 0.8]], cg, '#e8f8ff', 2);
        c.fillStyle = hexA('#0b2a4a', 0.45); poly(c, [[R * 0.24, -R * 1.2], [R * 0.4, R * 0.8], [R * 1.2, R * 0.8]], hexA('#0b2a4a', 0.45));
        c.fillStyle = hexA('#9fe8ff', 0.35); c.fillRect(-R * 1.2, R * 0.8, R * 2.4, R * 0.3);
      } else if (idx === 7) { // 한기의 속삭임 (입김)
        snowflake(c, 0, -R * 0.1, R * 0.75, '#e8f8ff', el.c2);
        c.strokeStyle = hexA('#dff6ff', 0.7); c.lineWidth = R * 0.08; c.lineCap = 'round';
        for (var w2 = -1; w2 <= 1; w2++) { c.beginPath(); c.moveTo(w2 * R * 0.3, R * 0.6); c.bezierCurveTo(w2 * R * 0.5, R * 0.9, w2 * R * 0.1, R * 1.0, w2 * R * 0.3, R * 1.25); c.stroke(); }
      } else { // 빙정 낙인 (다이아몬드)
        poly(c, [[0, -R * 1.2], [R * 0.82, 0], [0, R * 1.2], [-R * 0.82, 0]], cg, '#e8f8ff', 2.2);
        poly(c, [[0, -R * 1.2], [R * 0.82, 0], [0, 0]], hexA('#ffffff', 0.35));
        poly(c, [[0, 0], [R * 0.82, 0], [0, R * 1.2]], hexA('#2f8fff', 0.35));
        star4(c, 0, 0, R * 0.4, R * 0.12, 0, '#ffffff');
      }
    } else if (elem === 'radiant') {
      var rgd = lg(c, 0, -R * 1.2, 0, R, [[0, '#ffffff'], [0.4, el.c1], [0.75, '#e8a020'], [1, el.deep]]);
      if (idx === 0) { for (var ry = 0; ry < 8; ry++) { var a4 = ry / 8 * TAU; c.strokeStyle = hexA(el.c1, 0.85); c.lineWidth = R * 0.09; c.beginPath(); c.moveTo(Math.cos(a4) * R * 0.3, Math.sin(a4) * R * 0.3); c.lineTo(Math.cos(a4) * R * 1.15, Math.sin(a4) * R * 1.15); c.stroke(); } circ(c, 0, 0, R * 0.42, '#ffffff'); }
      else if (idx === 1) { // 촛불 치유 (성배)
        c.beginPath(); c.moveTo(-R * 0.55, -R * 0.2); c.quadraticCurveTo(-R * 0.4, R * 0.5, 0, R * 0.55); c.quadraticCurveTo(R * 0.4, R * 0.5, R * 0.55, -R * 0.2); c.closePath(); c.fillStyle = rgd; c.fill(); c.strokeStyle = '#e0b050'; c.lineWidth = 2.4; c.stroke();
        c.fillStyle = '#e0b050'; c.fillRect(-R * 0.1, R * 0.55, R * 0.2, R * 0.4); c.fillRect(-R * 0.4, R * 0.95, R * 0.8, R * 0.14);
        flameShape(c, 0, -R * 0.32, R * 0.3, R * 0.75, rgd);
      } else if (idx === 2) { // 축복의 각주 (열린 책 + 빛)
        rr(c, -R * 0.9, -R * 0.5, R * 0.9, R * 1.1, R * 0.06, '#fff4d0', '#a87a20', 1.6); rr(c, 0, -R * 0.5, R * 0.9, R * 1.1, R * 0.06, '#f4e4b8', '#a87a20', 1.6);
        star4(c, 0, -R * 0.9, R * 0.34, R * 0.1, 0, '#ffffff');
      } else if (idx === 3) { // 심판의 활자
        star4(c, 0, 0, R * 1.15, R * 0.4, 0, hexA(el.c1, 0.9));
        c.fillStyle = '#3a2208'; c.font = '900 ' + (R * 0.8 | 0) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('聖', 0, 2);
      } else if (idx === 4) { // 후광의 원
        ring(c, 0, -R * 0.15, R * 0.7, '#fff0a8', 5); ring(c, 0, -R * 0.15, R * 0.45, hexA('#e8a020', 0.9), 3);
        c.beginPath(); c.moveTo(-R * 0.7, R * 0.5); c.quadraticCurveTo(0, R * 0.9, R * 0.7, R * 0.5); c.strokeStyle = '#fff0a8'; c.lineWidth = 4; c.stroke();
      } else if (idx === 5) { // 여명의 서장 (해)
        c.beginPath(); c.arc(0, R * 0.2, R * 0.6, Math.PI, 0); c.closePath(); c.fillStyle = rgd; c.fill();
        for (var ry2 = 0; ry2 < 7; ry2++) { var a5 = Math.PI + (ry2 + 0.5) / 7 * Math.PI; c.strokeStyle = hexA(el.c1, 0.85); c.lineWidth = R * 0.08; c.beginPath(); c.moveTo(Math.cos(a5) * R * 0.72, R * 0.2 + Math.sin(a5) * R * 0.72); c.lineTo(Math.cos(a5) * R * 1.12, R * 0.2 + Math.sin(a5) * R * 1.12); c.stroke(); }
        c.fillStyle = hexA(el.c1, 0.5); c.fillRect(-R * 1.2, R * 0.38, R * 2.4, R * 0.09); c.fillRect(-R * 1.2, R * 0.58, R * 2.4, R * 0.07);
      } else if (idx === 6) { // 빛의 각인 (별가루)
        for (var st3 = 0; st3 < 5; st3++) { var sx3 = (st3 - 2) * R * 0.42, sy3 = Math.sin(st3 * 1.4) * R * 0.5; star4(c, sx3, sy3, R * (0.3 - Math.abs(st3 - 2) * 0.05), R * 0.09, 0.2, st3 === 2 ? '#ffffff' : el.c1); }
      } else if (idx === 7) { // 서약의 종소리 (종)
        c.beginPath(); c.moveTo(0, -R * 0.95); c.bezierCurveTo(R * 0.6, -R * 0.8, R * 0.5, -R * 0.1, R * 0.8, R * 0.5); c.lineTo(-R * 0.8, R * 0.5); c.bezierCurveTo(-R * 0.5, -R * 0.1, -R * 0.6, -R * 0.8, 0, -R * 0.95); c.closePath(); c.fillStyle = rgd; c.fill(); c.strokeStyle = '#8a5a12'; c.lineWidth = 2.2; c.stroke();
        circ(c, 0, R * 0.68, R * 0.16, '#e0b050');
        c.strokeStyle = hexA('#fff0a8', 0.8); c.lineWidth = 2.4; c.beginPath(); c.arc(R * 0.8, R * 0.1, R * 0.3, -1, 1); c.stroke(); c.beginPath(); c.arc(-R * 0.8, R * 0.1, R * 0.3, Math.PI - 1, Math.PI + 1); c.stroke();
      } else { // 세라핌의 장 (날개)
        for (var wg3 = -1; wg3 <= 1; wg3 += 2) { c.save(); c.scale(wg3, 1); c.beginPath(); c.moveTo(R * 0.1, R * 0.5); c.bezierCurveTo(R * 0.5, -R * 1.2, R * 1.4, -R * 1.0, R * 1.2, -R * 0.1); c.bezierCurveTo(R * 0.9, R * 0.1, R * 0.5, R * 0.3, R * 0.1, R * 0.5); c.closePath(); c.fillStyle = rgd; c.fill(); c.strokeStyle = '#a87a20'; c.lineWidth = 1.8; c.stroke(); c.restore(); }
        star4(c, 0, 0, R * 0.3, R * 0.1, 0, '#ffffff');
      }
    } else { // abyss
      var agd = lg(c, 0, -R * 1.2, 0, R, [[0, '#efe2ff'], [0.4, el.c1], [0.75, el.c2], [1, '#120622']]);
      if (idx === 0) { // 잉크 탄
        c.beginPath(); c.arc(-R * 0.1, R * 0.1, R * 0.6, 0, TAU); c.fillStyle = agd; c.fill(); c.strokeStyle = el.c1; c.lineWidth = 2; c.stroke();
        for (var tr = 0; tr < 3; tr++) { c.globalAlpha = 0.6 - tr * 0.18; c.beginPath(); c.arc(-R * 0.1 - (tr + 1) * R * 0.28, R * 0.1, R * (0.5 - tr * 0.12), 0, TAU); c.fillStyle = el.c2; c.fill(); }
        c.globalAlpha = 1; tearDrop(c, R * 0.6, R * 0.55, R * 0.1, el.c1);
      } else if (idx === 1) { // 먹빛 촉수
        for (var tt2 = 0; tt2 < 4; tt2++) { c.beginPath(); c.moveTo(-R * 0.7 + tt2 * R * 0.45, R * 1.1); c.bezierCurveTo(-R * 0.9 + tt2 * R * 0.5, R * 0.1, -R * 0.4 + tt2 * R * 0.35, -R * 0.7, (tt2 - 1.5) * R * 0.34, -R * 1.1); c.strokeStyle = tt2 % 2 ? el.c1 : el.c2; c.lineWidth = R * 0.2; c.lineCap = 'round'; c.stroke(); circ(c, (tt2 - 1.5) * R * 0.34, -R * 1.1, R * 0.11, '#efe2ff'); }
      } else if (idx === 2) { // 찢긴 페이지
        c.save(); c.rotate(-0.2);
        c.beginPath(); c.moveTo(-R * 0.6, -R * 1.0); c.lineTo(R * 0.5, -R * 0.8); c.lineTo(R * 0.62, -R * 0.2); c.lineTo(R * 0.3, -R * 0.35); c.lineTo(R * 0.36, R * 0.2); c.lineTo(R * 0.66, R * 0.6); c.lineTo(R * 0.1, R * 0.76); c.lineTo(-R * 0.2, R * 1.0); c.lineTo(-R * 0.5, R * 0.5); c.lineTo(-R * 0.66, 0); c.closePath();
        c.fillStyle = '#e8dcc0'; c.fill(); c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.stroke();
        c.strokeStyle = 'rgba(60,30,10,.55)'; c.lineWidth = 1.4; for (var l3 = 0; l3 < 4; l3++) { c.beginPath(); c.moveTo(-R * 0.36, -R * 0.6 + l3 * R * 0.28); c.lineTo(R * 0.3, -R * 0.55 + l3 * R * 0.28); c.stroke(); }
        c.restore();
      } else if (idx === 3) { // 금서의 저주 (뱀 문양)
        c.strokeStyle = el.c1; c.lineWidth = R * 0.16; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-R * 0.7, R * 0.8); c.bezierCurveTo(-R * 1.0, -R * 0.2, R * 0.1, -R * 0.1, R * 0.2, R * 0.3); c.bezierCurveTo(R * 0.3, R * 0.8, -R * 0.3, R * 0.8, -R * 0.1, R * 0.4); c.bezierCurveTo(R * 0.1, 0, R * 0.9, -R * 0.2, R * 0.7, -R * 0.9); c.stroke();
        eyeGlow(c, R * 0.62, -R * 0.94, R * 0.09, R * 0.1, '#ffe08a', el.c2);
        for (var dt = 0; dt < 4; dt++) tearDrop(c, -R * 0.5 + dt * R * 0.32, R * 0.9 - (dt % 2) * R * 0.16, R * 0.07, hexA(el.c1, 0.8));
      } else if (idx === 4) { // 잉크 파도
        for (var wv = 0; wv < 3; wv++) { c.beginPath(); c.moveTo(-R * 1.2, R * (0.3 + wv * 0.3)); c.bezierCurveTo(-R * 0.7, R * (-0.5 + wv * 0.3), -R * 0.2, R * (0.8 + wv * 0.2), R * 0.1, R * (0.1 + wv * 0.3)); c.bezierCurveTo(R * 0.4, R * (-0.4 + wv * 0.2), R * 0.8, R * (0.7 + wv * 0.2), R * 1.2, R * (0.2 + wv * 0.3)); c.strokeStyle = hexA(wv === 0 ? el.c1 : (wv === 1 ? el.c2 : '#efe2ff'), 0.8); c.lineWidth = R * (0.2 - wv * 0.04); c.lineCap = 'round'; c.stroke(); }
      } else if (idx === 5) { // 심연의 눈
        c.beginPath(); c.moveTo(-R * 1.15, 0); c.quadraticCurveTo(0, -R * 0.86, R * 1.15, 0); c.quadraticCurveTo(0, R * 0.86, -R * 1.15, 0); c.closePath(); c.fillStyle = '#0c0418'; c.fill(); c.strokeStyle = el.c1; c.lineWidth = 2.6; c.stroke();
        ell(c, 0, 0, R * 0.36, R * 0.5, el.c1); ell(c, 0, 0, R * 0.12, R * 0.42, '#0c0418'); circ(c, -R * 0.12, -R * 0.16, R * 0.08, '#ffffff');
        for (var ey = -1; ey <= 1; ey += 2) { c.strokeStyle = hexA(el.c1, 0.7); c.lineWidth = 2; c.beginPath(); c.moveTo(ey * R * 0.4, -R * 0.42); c.quadraticCurveTo(ey * R * 0.5, -R * 0.62, ey * R * 0.3, -R * 0.74); c.stroke(); }
      } else if (idx === 6) { // 약탈의 문장 (왕관 + 문장)
        poly(c, [[-R * 0.7, R * 0.1], [-R * 0.8, -R * 0.7], [-R * 0.36, -R * 0.36], [0, -R * 0.95], [R * 0.36, -R * 0.36], [R * 0.8, -R * 0.7], [R * 0.7, R * 0.1]], agd, '#e0b050', 2);
        c.fillStyle = el.c2; ell(c, 0, R * 0.55, R * 0.7, R * 0.3, el.c2); star4(c, 0, R * 0.55, R * 0.25, R * 0.07, 0, '#efe2ff');
      } else if (idx === 7) { // 공허 속표지 (소용돌이)
        for (var vv = 0; vv < 3; vv++) { c.beginPath(); for (var a6 = 0; a6 < 30; a6++) { var an3 = a6 / 30 * TAU * 1.6 + vv * 2.1, rd2 = R * (0.05 + a6 / 30 * 1.05); if (a6 === 0) c.moveTo(Math.cos(an3) * rd2, Math.sin(an3) * rd2); else c.lineTo(Math.cos(an3) * rd2, Math.sin(an3) * rd2); } c.strokeStyle = hexA(vv === 0 ? '#efe2ff' : (vv === 1 ? el.c1 : el.c2), 0.8); c.lineWidth = R * 0.1; c.stroke(); }
        circ(c, 0, 0, R * 0.16, '#000000'); ring(c, 0, 0, R * 0.22, el.c1, 2);
      } else { // 삼켜진 글자
        c.fillStyle = '#efe2ff'; c.font = '900 ' + (R * 0.9 | 0) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('喰', -R * 0.12, -R * 0.12);
        c.strokeStyle = el.c1; c.lineWidth = R * 0.14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-R * 0.9, R * 0.7); c.bezierCurveTo(-R * 0.4, R * 0.2, R * 0.2, R * 1.0, R * 0.9, R * 0.2); c.stroke();
      }
    }
    c.restore();
    // 금박 내부 프레임 + 비네트
    c.save();
    rrPath(c, x + 2.5, y + 2.5, w - 5, h - 5, Math.min(w, h) * 0.07);
    c.strokeStyle = hexA('#e8c070', 0.75); c.lineWidth = 1.6; c.stroke();
    var vg = rg(c, cx, cy, Math.min(w, h) * 0.3, cx, cy, Math.max(w, h) * 0.66, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(4,2,4,.6)']]);
    c.fillStyle = vg; c.fillRect(x, y, w, h);
    c.restore();
  }
  function snowflake(c, x, y, R, col, col2) {
    c.save(); c.translate(x, y);
    for (var i = 0; i < 6; i++) {
      c.save(); c.rotate(i * Math.PI / 3);
      c.strokeStyle = col; c.lineWidth = Math.max(1.2, R * 0.09); c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -R); c.stroke();
      c.strokeStyle = col2 || col; c.lineWidth = Math.max(1, R * 0.06);
      c.beginPath(); c.moveTo(0, -R * 0.45); c.lineTo(R * 0.22, -R * 0.68); c.moveTo(0, -R * 0.45); c.lineTo(-R * 0.22, -R * 0.68);
      c.moveTo(0, -R * 0.72); c.lineTo(R * 0.16, -R * 0.9); c.moveTo(0, -R * 0.72); c.lineTo(-R * 0.16, -R * 0.9); c.stroke();
      c.restore();
    }
    circ(c, 0, 0, R * 0.14, '#ffffff');
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  아이콘 — icon(c, name, size): (0,0)-(size,size) 박스에 그린다
  // --------------------------------------------------------------------------
  function icon(c, name, size) {
    var s = size || 24, u = s / 24;
    c.save();
    c.scale(u, u);
    c.lineJoin = 'round'; c.lineCap = 'round';
    switch (name) {
      case 'flame': case 'fire':
        flameShape(c, 12, 21, 8, 17, lg(c, 0, 4, 0, 22, [[0, '#fff4c8'], [0.4, '#ffb056'], [1, '#ff4a2a']]));
        flameShape(c, 12, 20, 3.6, 8, '#fff4c8');
        break;
      case 'frost': case 'ice':
        snowflake(c, 12, 12, 9, '#dff6ff', '#7fd8ff');
        break;
      case 'radiant': case 'light':
        for (var i = 0; i < 8; i++) { var a = i / 8 * TAU; c.strokeStyle = '#ffe89a'; c.lineWidth = 2; c.beginPath(); c.moveTo(12 + Math.cos(a) * 5, 12 + Math.sin(a) * 5); c.lineTo(12 + Math.cos(a) * 10.5, 12 + Math.sin(a) * 10.5); c.stroke(); }
        circ(c, 12, 12, 4.6, '#fffbe0'); ring(c, 12, 12, 4.6, '#e8a020', 1.6);
        break;
      case 'abyss':
        c.beginPath(); c.moveTo(3, 12); c.quadraticCurveTo(12, 4, 21, 12); c.quadraticCurveTo(12, 20, 3, 12); c.closePath(); c.fillStyle = '#1a0c34'; c.fill(); c.strokeStyle = '#c49aff'; c.lineWidth = 2; c.stroke();
        circ(c, 12, 12, 3.6, '#c49aff'); ell(c, 12, 12, 1.2, 3, '#120622'); circ(c, 11, 11, 0.9, '#fff');
        break;
      case 'guard': case 'shield':
        c.beginPath(); c.moveTo(12, 2.5); c.lineTo(20.5, 5.5); c.quadraticCurveTo(20.5, 15, 12, 21.5); c.quadraticCurveTo(3.5, 15, 3.5, 5.5); c.closePath();
        c.fillStyle = lg(c, 0, 3, 0, 22, [[0, '#fff4c8'], [0.4, '#f0c860'], [0.75, '#c8902c'], [1, '#6a4010']]); c.fill(); c.strokeStyle = '#5a3608'; c.lineWidth = 1.9; c.stroke();
        star4(c, 12, 11, 5, 1.8, 0, '#fffbe0');
        break;
      case 'mana': case 'candle':
        c.fillStyle = '#e8dcc0'; c.fillRect(9.5, 9, 5, 12); c.fillStyle = '#e0b050'; c.fillRect(7.5, 20, 9, 2.2);
        flameShape(c, 12, 10, 3.6, 8, lg(c, 0, 2, 0, 10, [[0, '#fff6d8'], [0.5, '#ffb056'], [1, '#ff5a2a']]));
        break;
      case 'coin': case 'gold':
        circ(c, 12, 12, 9.5, lg(c, 0, 2, 0, 22, [[0, '#fff0b0'], [0.5, '#f0c040'], [1, '#8a5a10']])); ring(c, 12, 12, 9.5, '#6a4208', 1.8); ring(c, 12, 12, 6.6, hexA('#8a5a10', 0.6), 1.1);
        c.fillStyle = '#6a4208'; c.font = '900 10px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A', 12, 12.5);
        break;
      case 'heart': case 'hp':
        c.beginPath(); c.moveTo(12, 21); c.bezierCurveTo(2, 14, 2, 6, 7.5, 5.2); c.bezierCurveTo(10, 4.8, 11.5, 6.6, 12, 8.2); c.bezierCurveTo(12.5, 6.6, 14, 4.8, 16.5, 5.2); c.bezierCurveTo(22, 6, 22, 14, 12, 21); c.closePath();
        c.fillStyle = lg(c, 0, 5, 0, 21, [[0, '#ff8a8a'], [0.5, '#d02a3e'], [1, '#6a0a16']]); c.fill(); c.strokeStyle = '#4a0810'; c.lineWidth = 1.6; c.stroke();
        break;
      case 'skull':
        c.beginPath(); c.arc(12, 10, 7.5, 0, TAU); c.fillStyle = '#e8dcc8'; c.fill(); c.strokeStyle = '#4a3a28'; c.lineWidth = 1.6; c.stroke();
        rr(c, 8.5, 14, 7, 6, 2, '#e8dcc8', '#4a3a28', 1.6);
        circ(c, 9.2, 10, 2, '#2a1a10'); circ(c, 14.8, 10, 2, '#2a1a10');
        break;
      case 'clock': case 'time':
        circ(c, 12, 12, 9, '#1c1226'); ring(c, 12, 12, 9, '#e0b050', 2);
        c.strokeStyle = '#ffe9a8'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(12, 12); c.lineTo(12, 6.5); c.moveTo(12, 12); c.lineTo(16, 14); c.stroke();
        break;
      case 'burst':
        star4(c, 12, 12, 11, 4, 0.3, lg(c, 0, 2, 0, 22, [[0, '#fffbe0'], [0.5, '#ffd050'], [1, '#e06a1a']]));
        circ(c, 12, 12, 2.4, '#ffffff');
        break;
      case 'book': case 'deck':
        rr(c, 4, 3.5, 16, 17, 2.4, '#6a1a26', '#e0b050', 1.8); c.fillStyle = '#f0e4c4'; c.fillRect(7, 6, 12, 12);
        c.strokeStyle = 'rgba(80,40,10,.5)'; c.lineWidth = 1.2; for (var bl = 0; bl < 3; bl++) { c.beginPath(); c.moveTo(8.5, 8.6 + bl * 2.7); c.lineTo(17.5, 8.6 + bl * 2.7); c.stroke(); }
        c.fillStyle = '#e0b050'; c.fillRect(4, 3.5, 3, 17);
        break;
      case 'lock':
        rr(c, 5, 11, 14, 10, 2.4, '#8a6a2a', '#e0b050', 1.6); c.beginPath(); c.arc(12, 11, 4.6, Math.PI, 0); c.strokeStyle = '#e0d0a0'; c.lineWidth = 2.4; c.stroke(); circ(c, 12, 16, 1.8, '#2a1a08');
        break;
      case 'check':
        c.strokeStyle = '#ffe9a0'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(5, 12.5); c.lineTo(10, 17.5); c.lineTo(19.5, 6.5); c.stroke();
        break;
      case 'rest': case 'camp':
        c.fillStyle = '#e8dcc0'; c.fillRect(9.5, 9, 5, 12); c.fillStyle = '#e0b050'; c.fillRect(7.5, 20, 9, 2.2);
        flameShape(c, 12, 10, 3.6, 8, lg(c, 0, 2, 0, 10, [[0, '#fff6d8'], [0.5, '#ffb056'], [1, '#ff5a2a']]));
        c.strokeStyle = hexA('#ffe9a0', 0.8); c.lineWidth = 1.4; c.beginPath(); c.arc(12, 12, 10.5, 0.3, 1.3); c.stroke(); c.beginPath(); c.arc(12, 12, 10.5, Math.PI + 0.3, Math.PI + 1.3); c.stroke();
        break;
      case 'skullking': case 'boss':
        star4(c, 12, 12, 11, 4.5, 0.2, '#ff5a6a'); circ(c, 12, 12, 3, '#2a0608');
        break;
      // ---- 유물 12종 ----
      case 'r_candle':
        c.fillStyle = '#e8dcc0'; c.fillRect(9.5, 9, 5, 12); c.fillStyle = '#e0b050'; c.fillRect(7.5, 20, 9, 2.2);
        flameShape(c, 12, 10, 4, 9, lg(c, 0, 2, 0, 10, [[0, '#fff6d8'], [0.5, '#ffb056'], [1, '#ff5a2a']]));
        c.strokeStyle = '#ffe9a0'; c.lineWidth = 1.4; c.beginPath(); c.arc(12, 14, 7, -0.6, 0.6); c.stroke();
        break;
      case 'r_bookmark':
        c.beginPath(); c.moveTo(7, 3); c.lineTo(17, 3); c.lineTo(17, 21); c.lineTo(12, 17); c.lineTo(7, 21); c.closePath();
        c.fillStyle = lg(c, 0, 3, 0, 21, [[0, '#d84050'], [1, '#6a0c18']]); c.fill(); c.strokeStyle = '#e0b050'; c.lineWidth = 1.8; c.stroke();
        c.fillStyle = '#e0b050'; c.fillRect(8.5, 3, 7, 2.2);
        break;
      case 'r_seal':
        circ(c, 12, 12, 9, '#b01e2e'); ring(c, 12, 12, 9, '#e0b050', 2); ring(c, 12, 12, 6, hexA('#e0b050', 0.55), 1.2);
        star4(c, 12, 12, 4.6, 1.5, 0, '#ffe9a0');
        break;
      case 'r_inkwell':
        c.beginPath(); c.moveTo(6, 9); c.lineTo(18, 9); c.quadraticCurveTo(19, 20, 12, 20); c.quadraticCurveTo(5, 20, 6, 9); c.closePath(); c.fillStyle = '#2a1a4a'; c.fill(); c.strokeStyle = '#c49aff'; c.lineWidth = 1.8; c.stroke();
        c.fillStyle = '#0c0618'; ell(c, 12, 9, 5.6, 1.8, '#0c0618'); c.strokeStyle = '#e0b050'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, 9); c.lineTo(18, 9); c.stroke();
        c.strokeStyle = '#e8e0d0'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(13, 8); c.lineTo(19, 2.5); c.stroke();
        break;
      case 'r_lamp':
        c.beginPath(); c.moveTo(12, 4); c.lineTo(16, 8); c.lineTo(20, 18); c.lineTo(4, 18); c.lineTo(8, 8); c.closePath();
        c.fillStyle = hexA('#ffd070', 0.85); c.fill(); c.strokeStyle = '#b07a16'; c.lineWidth = 1.8; c.stroke();
        c.strokeStyle = '#e0b050'; c.lineWidth = 1.6; c.beginPath(); c.arc(12, 4, 2.4, Math.PI, 0); c.stroke(); c.fillStyle = '#ffe9a0'; ell(c, 12, 13, 3, 4, '#fff6d8');
        break;
      case 'r_quill':
        c.strokeStyle = '#f0e8d8'; c.lineWidth = 2; c.beginPath(); c.moveTo(5, 20); c.lineTo(16, 7); c.stroke();
        c.beginPath(); c.moveTo(16, 7); c.bezierCurveTo(20, 2, 21, 5, 18, 9); c.bezierCurveTo(21, 8, 21, 12, 16, 13); c.bezierCurveTo(14, 11, 13, 9, 16, 7); c.fillStyle = '#c49aff'; c.fill(); c.strokeStyle = '#6a2bd8'; c.lineWidth = 1.2; c.stroke();
        break;
      case 'r_key':
        circ(c, 8, 8, 4.4, null); ring(c, 8, 8, 4.4, '#e0b050', 2.4);
        c.strokeStyle = '#e0b050'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(11, 11); c.lineTo(20, 20); c.moveTo(16.5, 16.5); c.lineTo(19, 14); c.moveTo(18.5, 18.5); c.lineTo(21, 16); c.stroke();
        break;
      case 'r_clasp':
        rr(c, 4, 9, 16, 8, 2, '#6a4a1a', '#e0b050', 2); circ(c, 12, 13, 2.4, '#ffe9a0'); c.strokeStyle = '#e0b050'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(9, 9); c.lineTo(9, 7); c.moveTo(15, 9); c.lineTo(15, 7); c.stroke();
        break;
      case 'r_hourglass':
        c.strokeStyle = '#e0b050'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, 3); c.lineTo(18, 3); c.moveTo(6, 21); c.lineTo(18, 21); c.stroke();
        c.beginPath(); c.moveTo(8, 3); c.lineTo(8, 8); c.lineTo(12, 12); c.lineTo(8, 16); c.lineTo(8, 21); c.lineTo(16, 21); c.lineTo(16, 16); c.lineTo(12, 12); c.lineTo(16, 8); c.lineTo(16, 3); c.closePath();
        c.fillStyle = hexA('#c49aff', 0.45); c.fill(); c.strokeStyle = '#c49aff'; c.lineWidth = 1.6; c.stroke();
        c.fillStyle = '#ffd070'; c.beginPath(); c.moveTo(9.5, 19); c.lineTo(14.5, 19); c.lineTo(12, 15.5); c.closePath(); c.fill();
        break;
      case 'r_velvet':
        rr(c, 3.5, 5, 17, 14, 2.5, lg(c, 0, 5, 0, 19, [[0, '#c0283a'], [0.5, '#7a1020'], [1, '#3a060e']]), '#e0b050', 1.8);
        c.strokeStyle = hexA('#e0b050', 0.65); c.lineWidth = 1.2; c.beginPath(); c.moveTo(6, 9); c.bezierCurveTo(10, 12, 14, 12, 18, 9); c.stroke();
        break;
      case 'r_wick':
        c.strokeStyle = '#e8dcc0'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 21); c.bezierCurveTo(8, 15, 15, 12, 12, 7); c.stroke();
        flameShape(c, 12, 8, 3.8, 8, lg(c, 0, 0, 0, 8, [[0, '#fff6d8'], [0.5, '#ffb056'], [1, '#ff5a2a']]));
        break;
      case 'r_chalice':
        c.beginPath(); c.moveTo(6, 4); c.quadraticCurveTo(6, 13, 12, 14); c.quadraticCurveTo(18, 13, 18, 4); c.closePath(); c.fillStyle = lg(c, 0, 4, 0, 14, [[0, '#fff0b0'], [1, '#c8902c']]); c.fill(); c.strokeStyle = '#6a4208'; c.lineWidth = 1.8; c.stroke();
        c.fillStyle = '#e0b050'; c.fillRect(11, 14, 2, 5); c.fillRect(7, 19, 10, 2.4); c.fillStyle = '#d02a3e'; ell(c, 12, 6, 5, 1.6, '#d02a3e');
        break;
      case 'sword':
        c.save(); c.rotate(-0.78); c.fillStyle = '#e8e0d0'; c.beginPath(); c.moveTo(12, 2); c.lineTo(14, 6); c.lineTo(14, 15); c.lineTo(10, 15); c.lineTo(10, 6); c.closePath(); c.fill(); c.fillStyle = '#e0b050'; c.fillRect(7, 15, 10, 2.2); c.fillRect(11, 17, 2, 5); c.restore();
        break;
      case 'pause':
        c.fillStyle = '#ffe9a8'; c.fillRect(7, 5, 3.5, 14); c.fillRect(13.5, 5, 3.5, 14);
        break;
      case 'gear':
        circ(c, 12, 12, 6.5, '#ffe9a8'); ring(c, 12, 12, 6.5, '#8a5a16', 1.4);
        for (var gg2 = 0; gg2 < 8; gg2++) { var ga = gg2 / 8 * TAU; c.fillStyle = '#ffe9a8'; c.fillRect(12 + Math.cos(ga) * 7.6 - 1.4, 12 + Math.sin(ga) * 7.6 - 1.4, 2.8, 2.8); }
        circ(c, 12, 12, 2.4, '#3a2208');
        break;
      default:
        circ(c, 12, 12, 8, '#8a6a2a'); ring(c, 12, 12, 8, '#e0b050', 2);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  FX — CHAIN BURST · 참격 · 탄환 · 피격 · 방패
  // --------------------------------------------------------------------------
  function drawChainBurst(c, x, y, R, elem, k) {
    var el = ELEM[elem] || ELEM.flame;
    k = clamp01(k);
    var e = 1 - Math.pow(1 - k, 2.4);
    c.save();
    c.translate(x, y);
    c.globalCompositeOperation = 'lighter';
    // 확산 고리
    for (var ri = 0; ri < 3; ri++) {
      var kr = clamp01(e - ri * 0.12);
      if (kr <= 0) continue;
      c.globalAlpha = (1 - kr) * 0.85;
      c.strokeStyle = ri === 0 ? '#ffffff' : el.c1; c.lineWidth = (7 - ri * 2) * (1 - kr * 0.6);
      c.beginPath(); c.arc(0, 0, R * (0.25 + kr * 0.9), 0, TAU); c.stroke();
    }
    // 방사 빔
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * TAU + k * 0.8;
      var r0 = R * (0.1 + e * 0.3), r1 = R * (0.35 + e * (0.85 + 0.15 * (i % 2)));
      c.globalAlpha = (1 - k) * 0.9;
      c.strokeStyle = i % 2 ? el.glow : el.c1; c.lineWidth = (i % 2 ? 3 : 5) * (1 - k * 0.5);
      c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke();
    }
    // 중심 별
    c.globalAlpha = (1 - k * 0.8);
    star4(c, 0, 0, R * (0.25 + e * 0.5), R * (0.08 + e * 0.16), k * 1.2, el.glow);
    circ(c, 0, 0, R * 0.16 * (1 - k * 0.6), '#ffffff');
    // 파편
    for (var p = 0; p < 10; p++) {
      var pa = p * 0.63 + 0.2, pr = R * (0.2 + e * (0.7 + 0.3 * hash2(p, 5)));
      c.globalAlpha = (1 - k) * 0.9;
      c.fillStyle = p % 2 ? el.c1 : '#ffffff';
      star4(c, Math.cos(pa) * pr, Math.sin(pa) * pr, R * 0.07, R * 0.02, pa, c.fillStyle);
    }
    c.restore();
  }
  function drawSlash(c, x, y, ang, len, elem, k) {
    var el = ELEM[elem] || ELEM.flame;
    k = clamp01(k);
    c.save(); c.translate(x, y); c.rotate(ang);
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = 1 - k;
    c.strokeStyle = el.c1; c.lineWidth = len * 0.14 * (1 - k * 0.5); c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, len * (0.5 + k * 0.5), -0.7 + k * 0.7, 0.7 + k * 0.7); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = len * 0.05; c.stroke();
    c.restore();
  }
  function drawProjectile(c, x0, y0, x1, y1, k, elem) {
    var el = ELEM[elem] || ELEM.flame;
    k = clamp01(k);
    var e = ease(k);
    var x = lerp(x0, x1, e), y = lerp(y0, y1, e);
    var ang = Math.atan2(y1 - y0, x1 - x0);
    var px = lerp(x0, x1, clamp01(e - 0.18)), py = lerp(y0, y1, clamp01(e - 0.18));
    c.save();
    c.globalCompositeOperation = 'lighter';
    // 궤적
    c.strokeStyle = hexA(el.c1, 0.55 * (1 - k * 0.4)); c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke();
    c.strokeStyle = hexA('#ffffff', 0.8); c.lineWidth = 2.4; c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke();
    // 오브
    c.fillStyle = rg(c, x, y, 0, x, y, 20, [[0, '#ffffff'], [0.3, el.glow], [0.65, hexA(el.c1, 0.7)], [1, hexA(el.c2, 0)]]);
    c.beginPath(); c.arc(x, y, 20, 0, TAU); c.fill();
    star4(c, x, y, 10, 3, ang, el.glow);
    c.restore();
  }
  function drawImpact(c, x, y, R, elem, k) {
    var el = ELEM[elem] || ELEM.flame;
    k = clamp01(k);
    c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - k;
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * TAU + 0.2, r0 = R * (0.1 + k * 0.5), r1 = R * (0.4 + k * 0.7);
      c.strokeStyle = i % 2 ? el.c1 : '#ffffff'; c.lineWidth = 3 * (1 - k * 0.5);
      c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke();
    }
    c.strokeStyle = el.glow; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R * (0.3 + k * 0.8), 0, TAU); c.stroke();
    c.restore();
  }
  function drawShieldFlash(c, x, y, R, k, perfect) {
    k = clamp01(k);
    c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - k;
    c.strokeStyle = perfect ? '#fffbe0' : '#e8c070'; c.lineWidth = (perfect ? 8 : 4) * (1 - k * 0.5);
    c.beginPath(); c.arc(0, 0, R * (0.5 + k * 0.7), 0, TAU); c.stroke();
    c.strokeStyle = hexA('#ffe9a0', 0.7); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, R * (0.7 + k * 0.9), 0, TAU); c.stroke();
    for (var i = 0; i < (perfect ? 10 : 6); i++) {
      var a = i / (perfect ? 10 : 6) * TAU + k;
      star4(c, Math.cos(a) * R * (0.8 + k * 0.5), Math.sin(a) * R * (0.8 + k * 0.5), R * 0.09, R * 0.025, a, '#fffbe0');
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  export
  // --------------------------------------------------------------------------
  return {
    FONT: FONT, FONT_UI: FONT_UI, TAU: TAU,
    ELEM: ELEM, ELEM_ORDER: ELEM_ORDER, SHELVES: SHELVES,
    hexA: hexA, mixHex: mixHex, clamp: clamp, ease: ease, mulberry: mulberry, hash2: hash2, star4: star4,
    drawFiligreeCorner: drawFiligreeCorner, drawGoldFrame: drawGoldFrame, drawVignette: drawVignette,
    drawBackground: drawBackground, drawTitleScene: drawTitleScene, drawRestScene: drawRestScene,
    drawSerin: drawSerin, drawEnemy: drawEnemy,
    drawCardArt: drawCardArt, snowflake: snowflake,
    icon: icon,
    drawChainBurst: drawChainBurst, drawSlash: drawSlash, drawProjectile: drawProjectile,
    drawImpact: drawImpact, drawShieldFlash: drawShieldFlash
  };
})();
