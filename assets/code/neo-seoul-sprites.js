/* ============================================================================
 *  NeoSeoulSprites — 네오 서울 리클레임 ULTRA 코드 아트 모듈 (#005)
 *  (도시 재건 합성 → 탑다운 트윈스틱 슈터 액션 × 구역 재건 로그라이트)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트:
 *   · 리클레임 대원 RV-05 「하람」(방향 조준·대시·걷기 사이클·피격 플래시)
 *   · 오염 로봇 적 5종 — 크롤러 · 스팅거 · 스피더 · 브루트 · 센티널
 *   · 구역 보스 4종 — 스크랩 타이탄 · 딥레일 레비아탄 · 포지 골렘 · PSI-CORE
 *   · 거점 건물 4종 — 메디컬 포드 · 워크샵 · 발전기 · 레이더 타워
 *   · 주민 · 드론 6종 · 무기 이펙트(탄환·테슬라·냉동빔·화염·폭발·충격파·경고존·포탈)
 *   · 4개 구역 지면 타일 + 소품 14종 + 안개/비네트 + 타이틀/거점 시네마 장면
 *   · 아이템 12종 + UI 아이콘
 *
 *  POINT STUDIO 공용 에셋 — assets/code/neo-seoul-sprites.js
 *  모든 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 전역 상태 의존 없음).
 * ========================================================================== */
window.NeoSeoulSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

  // --------------------------------------------------------------------------
  //  헬퍼
  // --------------------------------------------------------------------------
  var _hc = {};
  function hexA(hex, a) {
    var k = hex + '|' + (Math.round(a * 100) / 100);
    if (_hc[k]) return _hc[k];
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var s = 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
    _hc[k] = s; return s;
  }
  var _mc = {};
  function mixHex(ha, hb, k) {
    k = clamp01(k);
    if (k < 0.02) return ha; if (k > 0.98) return hb;
    var q = Math.round(k * 20), key = ha + '|' + hb + '|' + q;
    if (_mc[key]) return _mc[key];
    function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    var a = rgb(ha), b = rgb(hb), t = q / 20;
    var r = Math.round(a[0] + (b[0] - a[0]) * t), g = Math.round(a[1] + (b[1] - a[1]) * t), bl = Math.round(a[2] + (b[2] - a[2]) * t);
    var out = 'rgb(' + r + ',' + g + ',' + bl + ')';
    _mc[key] = out; return out;
  }
  function palAt(th, day) {
    var k = clamp01(day), np = th.night, dp = th.day;
    return {
      g1: mixHex(np.g1, dp.g1, k), g2: mixHex(np.g2, dp.g2, k), line: mixHex(np.line, dp.line, k), decal: mixHex(np.decal, dp.decal, k),
      prop: mixHex(np.prop, dp.prop, k), prop2: mixHex(np.prop2, dp.prop2, k), glow: mixHex(np.glow, dp.glow, k), glow2: mixHex(np.glow2, dp.glow2, k),
      fogA: np.fogA + (dp.fogA - np.fogA) * k
    };
  }
  function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } }
  function ring(c, x, y, r, color, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = color; c.lineWidth = lw || 1; c.stroke(); }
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
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function seg(c, x1, y1, x2, y2, color, lw, cap) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = color; c.lineWidth = lw || 1; c.lineCap = cap || 'round'; c.stroke();
  }
  // 부드러운 발광 원 (그라디언트 대신 레이어드 알파 — 모바일 성능용)
  function glow(c, x, y, r, color, a) {
    a = a === undefined ? 0.35 : a;
    c.save();
    c.globalAlpha *= a;
    circ(c, x, y, r, color);
    c.globalAlpha *= 0.55;
    circ(c, x, y, r * 0.62, color);
    c.globalAlpha *= 0.7;
    circ(c, x, y, r * 0.32, '#ffffff');
    c.restore();
  }
  function hash2(i, j) { var n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(k) { k = clamp01(k); return k * k * (3 - 2 * k); }

  // --------------------------------------------------------------------------
  //  테마 팔레트 (밤 = 오염 활성 / 낮 = 정화·재건)
  // --------------------------------------------------------------------------
  var THEMES = {
    market: {
      name: '을지로 제로', sub: '폐허 시장', accent: '#ff8a3a', neon: '#ff4d6d', fog: '#7a2f9e',
      night: { g1: '#191524', g2: '#1d1829', line: '#2c2440', decal: '#120e1c', prop: '#4a3758', prop2: '#2e223c', glow: '#ff9a4a', glow2: '#ff4d6d', fogA: 0.30 },
      day:   { g1: '#cdb896', g2: '#d2bf9f', line: '#b49d7c', decal: '#a58e6e', prop: '#a98a66', prop2: '#7a6248', glow: '#ffd27a', glow2: '#ff7a5a', fogA: 0.05 }
    },
    subway: {
      name: '한강 라인', sub: '침수 지하철', accent: '#37d6ff', neon: '#54f0ff', fog: '#1f6f9e',
      night: { g1: '#0d1926', g2: '#10202c', line: '#1d3a4c', decal: '#0a141f', prop: '#3f5a6e', prop2: '#243a4c', glow: '#4fe0ff', glow2: '#38ffd0', fogA: 0.32 },
      day:   { g1: '#9fc4cd', g2: '#a5c9d1', line: '#86aab4', decal: '#7c9ea8', prop: '#6f8b96', prop2: '#536b76', glow: '#bff4ff', glow2: '#7de8d4', fogA: 0.06 }
    },
    forge: {
      name: '구로 포지', sub: '오염 공장', accent: '#ff9a2e', neon: '#ffbe3d', fog: '#9a3a18',
      night: { g1: '#1e130e', g2: '#22160f', line: '#40281a', decal: '#160d09', prop: '#6e4a34', prop2: '#3e2a1e', glow: '#ff8a2a', glow2: '#ffd05a', fogA: 0.30 },
      day:   { g1: '#c9a47e', g2: '#cfab85', line: '#b08a64', decal: '#9c7a56', prop: '#9a7a5c', prop2: '#6e563f', glow: '#ffd28a', glow2: '#ffb060', fogA: 0.05 }
    },
    spire: {
      name: '남산 스파이어', sub: '코어 타워', accent: '#d06bff', neon: '#ff4fd8', fog: '#6a2bb8',
      night: { g1: '#120e24', g2: '#16112c', line: '#30225a', decal: '#0c081c', prop: '#4a3a78', prop2: '#2a2050', glow: '#d06bff', glow2: '#ff4fd8', fogA: 0.34 },
      day:   { g1: '#b3a5d4', g2: '#b9acda', line: '#9a8cc0', decal: '#8a7cb0', prop: '#7f74a8', prop2: '#5e5484', glow: '#f2d4ff', glow2: '#ff9ae8', fogA: 0.05 }
    }
  };

  var ENEMY_META = {
    crawler:  { name: '크롤러',   r: 13, color: '#ff5d5d' },
    stinger:  { name: '스팅거',   r: 13, color: '#ffd24a' },
    speeder:  { name: '스피더',   r: 12, color: '#ff8a2a' },
    brute:    { name: '브루트',   r: 24, color: '#ff6a3c' },
    sentinel: { name: '센티널',   r: 18, color: '#b06bff' }
  };
  var BOSS_META = {
    titan:     { name: '스크랩 타이탄', r: 48, color: '#ff7a3c' },
    leviathan: { name: '딥레일 레비아탄', r: 50, color: '#37d6ff' },
    golem:     { name: '포지 골렘',     r: 48, color: '#ff9a2e' },
    core:      { name: 'PSI-CORE',      r: 46, color: '#ff4fd8' }
  };
  var BUILDING_META = {
    medpod:    { name: '메디컬 포드',  emoji: '🏥', color: '#3ee6a8' },
    workshop:  { name: '워크샵',       emoji: '🛠️', color: '#ffb347' },
    generator: { name: '발전기',       emoji: '⚡', color: '#ffe14a' },
    radar:     { name: '레이더 타워',  emoji: '📡', color: '#4fc8ff' }
  };
  var ITEM_META = {
    pulse:      { name: '펄스 라이플', kind: 'weapon', color: '#4fe6ff' },
    tesla:      { name: '아크 테슬라', kind: 'weapon', color: '#9f7bff' },
    shotgun:    { name: '브루탈 샷건', kind: 'weapon', color: '#ffb04a' },
    missile:    { name: '호밍 미사일', kind: 'weapon', color: '#ff6b6b' },
    cryo:       { name: '크라이오 빔', kind: 'weapon', color: '#8ee9ff' },
    flame:      { name: '화염방사기',  kind: 'weapon', color: '#ff8a2a' },
    shield:     { name: '실드 드론',   kind: 'drone',  color: '#5ad8ff' },
    repair:     { name: '수리 드론',   kind: 'drone',  color: '#4be08a' },
    gun:        { name: '건 드론',     kind: 'drone',  color: '#ffd24a' },
    teslaDrone: { name: '전기장 드론', kind: 'drone',  color: '#c39bff' },
    kamikaze:   { name: '자폭 드론',   kind: 'drone',  color: '#ff5d7a' },
    magnet:     { name: '루팅 드론',   kind: 'drone',  color: '#6ab0ff' }
  };

  // --------------------------------------------------------------------------
  //  지면 타일 · 안개 · 아레나 경계
  // --------------------------------------------------------------------------
  function drawGround(c, camX, camY, W, H, themeKey, day, t) {
    var th = THEMES[themeKey] || THEMES.market;
    var pal = palAt(th, day);
    var TS = 80;
    var i0 = Math.floor((camX - 40) / TS), i1 = Math.floor((camX + W + 40) / TS);
    var j0 = Math.floor((camY - 40) / TS), j1 = Math.floor((camY + H + 40) / TS);
    c.save();
    for (var i = i0; i <= i1; i++) {
      for (var j = j0; j <= j1; j++) {
        var h = hash2(i, j);
        var x = i * TS, y = j * TS;
        c.fillStyle = ((i + j) & 1) ? pal.g1 : pal.g2;
        c.fillRect(x, y, TS + 1, TS + 1);
        // 타일 패턴
        if (themeKey === 'market') {
          if (h < 0.42) { seg(c, x + 8 + h * 40, y + 14, x + 26 + h * 50, y + 38, pal.line, 1.3); }
          if (h > 0.82) { ring(c, x + 40 + (h - 0.82) * 180, y + 44, 9, pal.decal, 2); }
          if (h > 0.6 && h < 0.68) { rr(c, x + 10, y + 50, 26, 16, 3, pal.decal); }
        } else if (themeKey === 'subway') {
          // 젖은 바닥 물결 + 스테이션 타일 줄눈
          c.strokeStyle = pal.line; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, TS, TS);
          if (h < 0.5) {
            var ph = t * 1.3 + h * 9;
            c.globalAlpha = 0.35 + 0.2 * Math.sin(ph);
            seg(c, x + 14, y + 22 + h * 20, x + 52 + Math.sin(ph) * 5, y + 30 + h * 20, pal.glow, 1.2);
            c.globalAlpha = 1;
          }
          if (h > 0.9) { circ(c, x + 40, y + 40, 4, pal.decal); }
        } else if (themeKey === 'forge') {
          if (((i + j) % 3 === 0)) {
            for (var s = 0; s < 4; s++) { seg(c, x + 6 + s * 20, y + 66, x + 20 + s * 20, y + 76, pal.line, 3); }
          }
          if (h > 0.86) {
            var gk = 0.5 + 0.5 * Math.sin(t * 2.4 + h * 20);
            circ(c, x + 30 + h * 20, y + 34, 10, hexA(pal.glow, 0.10 + 0.14 * gk));
            c.globalAlpha = 0.8; c.fillStyle = pal.decal;
            c.fillRect(x + 22 + h * 16, y + 26, 3, 16); c.fillRect(x + 31 + h * 16, y + 30, 3, 12); c.fillRect(x + 39 + h * 16, y + 24, 3, 18);
            c.globalAlpha = 1;
          }
        } else { // spire
          c.strokeStyle = pal.line; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, TS, TS);
          if (h < 0.4) {
            c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 1.6 + h * 30);
            seg(c, x + 12, y + 18, x + 44, y + 58, pal.glow, 1.2);
            c.globalAlpha = 1;
          }
          if (h > 0.78) {
            poly(c, [[x + 34, y + 28], [x + 52, y + 38], [x + 46, y + 46], [x + 28, y + 36]], hexA(pal.decal, 0.9));
          }
        }
      }
    }
    c.restore();
  }

  function drawFog(c, camX, camY, W, H, themeKey, day, t) {
    var th = THEMES[themeKey] || THEMES.market;
    var pal = day > 0.5 ? th.day : th.night;
    var a = pal.fogA * (1 - clamp01(day) * 0.85);
    if (a <= 0.01) return;
    c.save();
    for (var i = 0; i < 7; i++) {
      var h = hash2(i + 7, i * 3 + 1);
      var bx = ((h * 1400 - camX * (0.35 + h * 0.3) + t * (8 + h * 14)) % (W + 320)) - 160;
      var by = ((hash2(i * 5, 11) * 1100 - camY * (0.3 + h * 0.25) + Math.sin(t * 0.4 + i) * 24) % (H + 260)) - 130;
      if (bx < -160) bx += W + 320;
      if (by < -130) by += H + 260;
      var r = 110 + h * 90;
      var g = c.createRadialGradient(bx, by, 0, bx, by, r);
      g.addColorStop(0, hexA(pal.fog ? pal.fog : th.fog, a));
      g.addColorStop(1, hexA(pal.fog ? pal.fog : th.fog, 0));
      c.fillStyle = g;
      c.fillRect(bx - r, by - r, r * 2, r * 2);
    }
    c.restore();
  }

  function drawArenaBorder(c, camX, camY, W, H, themeKey, day, world, t) {
    var th = THEMES[themeKey] || THEMES.market;
    var pal = palAt(th, day);
    c.save();
    c.lineWidth = 6; c.strokeStyle = hexA(th.neon, 0.55);
    c.strokeRect(0, 0, world, world);
    c.lineWidth = 2; c.strokeStyle = hexA(pal.glow, 0.9);
    c.strokeRect(8, 8, world - 16, world - 16);
    // 위험 해저드 스트라이프
    var dash = 26, gap = 18, off = (t * 26) % (dash + gap);
    c.strokeStyle = hexA(th.accent, 0.45); c.lineWidth = 4; c.setLineDash([dash, gap]); c.lineDashOffset = -off;
    c.strokeRect(18, 18, world - 36, world - 36);
    c.setLineDash([]);
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  구역 소품 14종 (world 좌표)
  // --------------------------------------------------------------------------
  function drawProp(c, key, x, y, s, day, t) {
    c.save(); c.translate(x, y);
    var k = s / 64;
    if (key === 'stall') {
      // 시장 좌판 + 천막
      rr(c, -30 * k, -16 * k, 60 * k, 34 * k, 4 * k, '#3b2b22', '#110c08', 2);
      poly(c, [[-34 * k, -18 * k], [34 * k, -18 * k], [26 * k, -36 * k], [-26 * k, -30 * k]], '#b8404f', '#3a1218', 2);
      for (var i = 0; i < 4; i++) seg(c, (-26 + i * 16) * k, -30 * k, (-24 + i * 16) * k, -18 * k, '#ffd0b0', 3 * k);
      circ(c, 0, -10 * k, 3 * k, '#ffe6a0');
      circ(c, -18 * k, 6 * k, 4 * k, '#ff9a3a'); circ(c, 12 * k, 8 * k, 4 * k, '#7de08a');
    } else if (key === 'crate') {
      rr(c, -18 * k, -18 * k, 34 * k, 34 * k, 3 * k, '#5b4632', '#1a120a', 2);
      seg(c, -18 * k, -18 * k, 16 * k, 16 * k, '#2e2114', 2 * k); seg(c, 16 * k, -18 * k, -18 * k, 16 * k, '#2e2114', 2 * k);
      rr(c, 4 * k, -30 * k, 22 * k, 22 * k, 3 * k, '#6a5540', '#1a120a', 2);
    } else if (key === 'car') {
      // 폐차 (탑다운)
      rr(c, -34 * k, -18 * k, 68 * k, 36 * k, 10 * k, '#5b3a52', '#170d18', 2.5);
      rr(c, -14 * k, -14 * k, 26 * k, 28 * k, 6 * k, '#2a1d31', '#0e0812', 2);
      rr(c, 16 * k, -12 * k, 10 * k, 24 * k, 3 * k, '#3b2a44');
      circ(c, -14 * k, 8 * k, 3.5 * k, '#ffd98a'); circ(c, -14 * k, -8 * k, 3.5 * k, '#ffd98a');
    } else if (key === 'sign') {
      // 네온 세로 간판
      rr(c, -7 * k, -40 * k, 14 * k, 80 * k, 4 * k, '#14101e', '#3d2a5a', 2);
      var fl = (Math.sin(t * 5 + x * 0.02) > -0.7) ? 1 : 0.4;
      for (var j = 0; j < 4; j++) {
        c.globalAlpha = fl;
        rr(c, -4 * k, (-34 + j * 18) * k, 8 * k, 12 * k, 2 * k, j % 2 ? '#ff4d6d' : '#4fe6ff');
        c.globalAlpha = 1;
      }
      glow(c, 0, 0, 26 * k, '#ff4d6d', 0.10 * fl);
    } else if (key === 'barrel') {
      circ(c, 0, 0, 14 * k, '#3a2a22'); ring(c, 0, 0, 14 * k, '#150d08', 2.5);
      glow(c, 0, 0, 16 * k, '#ff7a2a', 0.45 + 0.15 * Math.sin(t * 7 + x));
      circ(c, 0, 0, 6 * k, '#ffd06a');
    } else if (key === 'pillar') {
      rr(c, -16 * k, -16 * k, 32 * k, 32 * k, 4 * k, '#3d5a6c', '#0e1a22', 2.5);
      rr(c, -10 * k, -10 * k, 20 * k, 20 * k, 3 * k, '#53788c');
      seg(c, -16 * k, 0, 16 * k, 0, '#1d3442', 2);
    } else if (key === 'train') {
      rr(c, -26 * k, -52 * k, 52 * k, 104 * k, 12 * k, '#2c4a58', '#0a161d', 3);
      rr(c, -18 * k, -42 * k, 36 * k, 26 * k, 5 * k, '#15313d', '#081016', 2);
      rr(c, -18 * k, 6 * k, 36 * k, 34 * k, 5 * k, '#15313d', '#081016', 2);
      seg(c, -26 * k, -4 * k, 26 * k, -4 * k, '#ffd24a', 3 * k);
      c.globalAlpha = 0.6 + 0.3 * Math.sin(t * 3 + x); circ(c, 0, -50 * k, 4 * k, '#54f0ff'); c.globalAlpha = 1;
    } else if (key === 'bench') {
      rr(c, -26 * k, -8 * k, 52 * k, 16 * k, 4 * k, '#3f6070', '#0e1a22', 2);
      seg(c, -22 * k, -2 * k, 22 * k, -2 * k, '#2a4450', 2 * k);
    } else if (key === 'tank') {
      circ(c, 0, 0, 24 * k, '#5a4030', '#1a110b', 3);
      circ(c, 0, 0, 15 * k, '#75543e');
      ring(c, 0, 0, 9 * k, '#2a1c12', 2);
      c.globalAlpha = 0.8; rr(c, -3 * k, -24 * k, 6 * k, 48 * k, 2 * k, '#ff8a2a'); c.globalAlpha = 1;
    } else if (key === 'conveyor') {
      rr(c, -40 * k, -16 * k, 80 * k, 32 * k, 6 * k, '#3a2a1e', '#150d08', 2.5);
      var o2 = (t * 40) % 16;
      for (var q = -40; q < 40; q += 16) seg(c, (q + o2) * k, -12 * k, (q + o2) * k, 12 * k, '#6a4d36', 3 * k);
    } else if (key === 'furnace') {
      rr(c, -26 * k, -26 * k, 52 * k, 52 * k, 8 * k, '#4a3020', '#180e08', 3);
      var fk = 0.6 + 0.4 * Math.sin(t * 6 + x * 0.05);
      rr(c, -14 * k, -10 * k, 28 * k, 22 * k, 6 * k, '#ff8a2a');
      rr(c, -8 * k, -4 * k, 16 * k, 12 * k, 4 * k, '#ffe08a');
      glow(c, 0, 0, 34 * k, '#ff8a2a', 0.30 * fk);
    } else if (key === 'server') {
      rr(c, -16 * k, -30 * k, 32 * k, 60 * k, 4 * k, '#2c2452', '#0c081c', 2.5);
      for (var w = 0; w < 5; w++) {
        var lk = Math.sin(t * 6 + w * 2 + x * 0.03) > 0 ? 1 : 0.25;
        c.globalAlpha = lk; rr(c, -10 * k, (-24 + w * 10) * k, 20 * k, 4 * k, 1.5 * k, w % 2 ? '#ff4fd8' : '#4fe6ff'); c.globalAlpha = 1;
      }
    } else if (key === 'pylon') {
      poly(c, [[0, -30 * k], [12 * k, 28 * k], [-12 * k, 28 * k]], 'none', '#4a3a78', 3 * k);
      seg(c, -18 * k, -14 * k, 18 * k, -14 * k, '#4a3a78', 3 * k);
      seg(c, -14 * k, 4 * k, 14 * k, 4 * k, '#4a3a78', 2.5 * k);
      glow(c, 0, -30 * k, 12 * k, '#d06bff', 0.5 + 0.3 * Math.sin(t * 4 + x));
    } else if (key === 'glass') {
      poly(c, [[-22 * k, -22 * k], [22 * k, -18 * k], [18 * k, 22 * k], [-20 * k, 18 * k]], hexA('#9fdcff', 0.22), hexA('#4fe6ff', 0.7), 2);
      seg(c, -14 * k, -12 * k, 6 * k, 6 * k, hexA('#ffffff', 0.6), 2);
      seg(c, 4 * k, -8 * k, 14 * k, 10 * k, hexA('#ffffff', 0.35), 2);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  리클레임 대원 RV-05 「하람」 (탑다운 · aim 방향으로 회전)
  // --------------------------------------------------------------------------
  function drawPlayer(c, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, aim = opt.aim === undefined ? -Math.PI / 2 : opt.aim;
    var k = size / 34;
    var walk = opt.moving ? Math.sin(t * 13) : 0;
    c.save(); c.translate(x, y);
    // 그림자
    c.globalAlpha = 0.35; c.fillStyle = '#000'; c.beginPath(); c.ellipse(2 * k, 4 * k, 15 * k, 12 * k, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    // 대시 잔상
    if (opt.dash) { glow(c, 0, 0, 26 * k, '#4fe6ff', 0.5); }
    c.rotate(aim + Math.PI / 2); // 이제 -y 가 조준 방향
    // 발 (걷기 사이클)
    c.fillStyle = '#182136';
    rr(c, -9 * k, -4 * k + walk * 7 * k, 7 * k, 13 * k, 3 * k, '#1c2842', '#0a1020', 1.5);
    rr(c, 2 * k, -4 * k - walk * 7 * k, 7 * k, 13 * k, 3 * k, '#1c2842', '#0a1020', 1.5);
    // 제트팩 + 배기 불꽃
    rr(c, -8 * k, 8 * k, 16 * k, 9 * k, 3 * k, '#2b3856', '#0c1322', 1.5);
    if (opt.dash && (opt.dashT === undefined || opt.dashT > 0)) {
      glow(c, 0, 19 * k, 10 * k, '#4fe6ff', 0.75);
      poly(c, [[-5 * k, 16 * k], [0, (26 + Math.sin(t * 40) * 4) * k], [5 * k, 16 * k]], '#9ff4ff');
    }
    // 몸통 (스틸 아머 + 오렌지 포인트)
    rr(c, -10 * k, -12 * k, 20 * k, 24 * k, 7 * k, '#d9e2ee', '#0d1526', 2);
    rr(c, -5 * k, -9 * k, 10 * k, 12 * k, 3 * k, '#9fb0c8');
    // 어깨 패드
    circ(c, -13 * k, -4 * k, 5.5 * k, '#ff8a3a'); ring(c, -13 * k, -4 * k, 5.5 * k, '#6a2a08', 1.5);
    circ(c, 13 * k, -4 * k, 5.5 * k, '#2f3d5a'); ring(c, 13 * k, -4 * k, 5.5 * k, '#0c1322', 1.5);
    // 총 (오른팔 → 전방)
    rr(c, 7 * k, -22 * k, 6 * k, 18 * k, 2 * k, '#2a3448', '#080d18', 1.5);
    rr(c, 7.5 * k, -27 * k, 5 * k, 7 * k, 1.5 * k, '#4fe6ff');
    glow(c, 10 * k, -27 * k, 6 * k, '#4fe6ff', 0.5 + 0.2 * Math.sin(t * 10));
    // 헬멧 + 바이저 (cyan)
    circ(c, 0, -6 * k, 7.5 * k, '#eef3fa'); ring(c, 0, -6 * k, 7.5 * k, '#0d1526', 1.6);
    c.beginPath(); c.arc(0, -6 * k, 5.6 * k, -Math.PI * 0.95, -Math.PI * 0.05); c.strokeStyle = '#1c9bd0'; c.lineWidth = 3.2 * k; c.stroke();
    circ(c, 0, -10.2 * k, 2 * k, '#9ff4ff');
    // 등번호 05 표식
    c.save(); c.rotate(-(aim + Math.PI / 2));
    c.fillStyle = hexA('#0b1220', 0.0);
    c.restore();
    if (opt.hurt) {
      c.globalAlpha = 0.55; circ(c, 0, 0, 16 * k, '#ff4d4d'); c.globalAlpha = 1;
    }
    c.restore();
    // 피격 무적 깜빡임 링
    if (opt.inv) {
      c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 30);
      ring(c, x, y, size * 0.72, '#9ff4ff', 2); c.restore();
    }
  }

  // 조준 리티클 (자동 조준 대상 위 / 수동 조준 방향)
  function drawReticle(c, x, y, r, t, color, locked) {
    c.save(); c.translate(x, y); c.rotate(t * 1.5);
    var s = r * (locked ? 1 : 0.85);
    c.strokeStyle = color || '#9ff4ff'; c.lineWidth = locked ? 2.4 : 1.6; c.globalAlpha = locked ? 0.95 : 0.55;
    for (var i = 0; i < 4; i++) {
      c.beginPath(); c.arc(0, 0, s, i * Math.PI / 2 + 0.25, i * Math.PI / 2 + Math.PI / 2 - 0.25); c.stroke();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  오염 로봇 적 5종
  // --------------------------------------------------------------------------
  function drawEnemy(c, kind, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, aim = opt.aim === undefined ? 0 : opt.aim;
    var k = size / 26; // 기본 지름 26 기준
    var sp = opt.spawn === undefined ? 1 : clamp01(opt.spawn);
    c.save(); c.translate(x, y);
    // 그림자
    c.globalAlpha = 0.32 * sp; c.fillStyle = '#000'; c.beginPath(); c.ellipse(1.5 * k, 3 * k, 12 * k, 9 * k, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    c.globalAlpha = sp;
    c.scale(0.55 + 0.45 * sp, 0.55 + 0.45 * sp);
    if (sp < 1) { ring(c, 0, 0, 18 * k * (1.4 - sp), '#ff5d5d', 2); }

    if (kind === 'crawler') {
      c.rotate(aim + Math.PI / 2);
      // 6족 크롤러
      c.strokeStyle = '#3a2028'; c.lineWidth = 2.4 * k; c.lineCap = 'round';
      for (var i = 0; i < 3; i++) {
        var ph = Math.sin(t * 16 + i * 2.1) * 3.5 * k;
        seg(c, -5 * k, (-4 + i * 5) * k, -15 * k, (-8 + i * 8) * k + ph, '#3a2028', 2.6 * k);
        seg(c, 5 * k, (-4 + i * 5) * k, 15 * k, (-8 + i * 8) * k - ph, '#3a2028', 2.6 * k);
      }
      // 몸체
      poly(c, [[0, -11 * k], [9 * k, -5 * k], [8 * k, 8 * k], [0, 11 * k], [-8 * k, 8 * k], [-9 * k, -5 * k]], '#4a2b36', '#170a0f', 2);
      poly(c, [[0, -6 * k], [5 * k, -1 * k], [0, 5 * k], [-5 * k, -1 * k]], '#7a3f4c');
      // 붉은 눈
      glow(c, 0, -5 * k, 7 * k, '#ff4d4d', 0.75);
      circ(c, 0, -5 * k, 2.8 * k, '#ff8a8a');
    } else if (kind === 'stinger') {
      // 부유형 사격 드론 (링 + 렌즈)
      var bob = Math.sin(t * 5 + x * 0.05) * 2 * k;
      c.translate(0, bob);
      ring(c, 0, 0, 12 * k, '#ffd24a', 2.4 * k);
      ring(c, 0, 0, 15.5 * k, hexA('#ffd24a', 0.35), 1.6 * k);
      circ(c, 0, 0, 8.5 * k, '#3b3420'); ring(c, 0, 0, 8.5 * k, '#120e06', 2);
      // 조준 렌즈
      c.save(); c.rotate(aim);
      rr(c, 0, -3 * k, 15 * k, 6 * k, 2 * k, '#575030', '#140f06', 1.5);
      glow(c, 13 * k, 0, 6 * k, '#ffd24a', 0.85);
      circ(c, 13 * k, 0, 2.6 * k, '#fff6c0');
      c.restore();
      circ(c, 0, 0, 3 * k, '#ffe08a');
    } else if (kind === 'speeder') {
      c.rotate(aim + Math.PI / 2);
      // 화살촉 돌진 봇 + 꼬리 불꽃
      var chg = opt.charge || 0;
      poly(c, [[0, -14 * k], [9 * k, 6 * k], [4 * k, 11 * k], [0, 7 * k], [-4 * k, 11 * k], [-9 * k, 6 * k]], '#5a2e1a', '#1a0c06', 2);
      poly(c, [[0, -9 * k], [4.5 * k, 2 * k], [0, 5 * k], [-4.5 * k, 2 * k]], '#ff8a2a');
      glow(c, 0, 10 * k, (8 + chg * 8) * k, '#ff5d1a', 0.7 + chg * 0.3);
      if (chg > 0.2) { glow(c, 0, -2 * k, 16 * k, '#ffb04a', 0.4 * chg); }
      circ(c, 0, -4 * k, 2.4 * k, '#fff0c0');
    } else if (kind === 'brute') {
      c.rotate(aim + Math.PI / 2);
      var stomp = Math.sin(t * 6) * 2 * k;
      // 양쪽 피스톤 주먹
      rr(c, -24 * k, -10 * k + stomp, 10 * k, 22 * k, 4 * k, '#4a2e1e', '#170c06', 2);
      rr(c, 14 * k, -10 * k - stomp, 10 * k, 22 * k, 4 * k, '#4a2e1e', '#170c06', 2);
      // 몸통 장갑
      rr(c, -16 * k, -16 * k, 32 * k, 34 * k, 8 * k, '#6a4028', '#1c0e06', 2.6);
      rr(c, -10 * k, -11 * k, 20 * k, 14 * k, 4 * k, '#8a5636');
      // 증기 벤트
      var vk = 0.5 + 0.5 * Math.sin(t * 8 + x);
      glow(c, 0, 5 * k, 10 * k, '#ff6a2a', 0.55 + 0.25 * vk);
      rr(c, -6 * k, 2 * k, 12 * k, 6 * k, 2 * k, '#ff9a4a');
      // 눈
      glow(c, 0, -11 * k, 7 * k, '#ff4d4d', 0.8);
      circ(c, 0, -11 * k, 3 * k, '#ffc0a0');
    } else if (kind === 'sentinel') {
      // 방패형 엘리트 (회전 실드 아크 + 3렌즈)
      c.save(); c.rotate(t * 1.2);
      c.beginPath(); c.arc(0, 0, 16 * k, -0.9, 0.9); c.strokeStyle = '#b06bff'; c.lineWidth = 4 * k; c.stroke();
      c.beginPath(); c.arc(0, 0, 16 * k, Math.PI - 0.9, Math.PI + 0.9); c.strokeStyle = '#7a45c8'; c.lineWidth = 3 * k; c.stroke();
      c.restore();
      circ(c, 0, 0, 11 * k, '#33224f'); ring(c, 0, 0, 11 * k, '#120a20', 2.2);
      c.save(); c.rotate(aim);
      poly(c, [[4 * k, -2.4 * k], [14 * k, -4 * k], [16 * k, 0], [14 * k, 4 * k], [4 * k, 2.4 * k]], '#b06bff', '#2a1450', 1.5);
      glow(c, 14 * k, 0, 8 * k, '#d0a0ff', 0.85);
      circ(c, 14 * k, 0, 2.8 * k, '#f3e6ff');
      c.restore();
      circ(c, 0, 0, 3.4 * k, '#ffd0ff');
      ring(c, 0, 0, 6.5 * k, hexA('#d0a0ff', 0.5), 1.4 * k);
    }
    // 피격 플래시 / 냉동
    if (opt.hit) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.75; circ(c, 0, 0, 14 * k, '#ffffff'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
    if (opt.slow) { c.globalAlpha = 0.35; circ(c, 0, 0, 15 * k, '#7fe9ff'); c.globalAlpha = 1; ring(c, 0, 0, 16 * k, '#8ee9ff', 2); }
    c.restore();
    // 체력 표시 (보스 아닌 일반 적은 피격 후 1.5초)
    if (opt.hpPct !== undefined && opt.hpPct < 1 && sp >= 1 && !opt.hideHp) {
      var w = size * 1.1, bx = x - w / 2, by = y - size * 0.75 - 5;
      c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(bx, by, w, 3.5);
      c.fillStyle = opt.slow ? '#7fe9ff' : '#ff5d5d'; c.fillRect(bx, by, w * clamp01(opt.hpPct), 3.5);
    }
  }

  // --------------------------------------------------------------------------
  //  구역 보스 4종
  // --------------------------------------------------------------------------
  function drawBoss(c, kind, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, aim = opt.aim === undefined ? Math.PI / 2 : opt.aim;
    var k = size / 96; // 기본 지름 96 기준
    var ph = opt.phase || 0;
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.38; c.fillStyle = '#000'; c.beginPath(); c.ellipse(3 * k, 7 * k, 44 * k, 34 * k, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    if (opt.spawn < 1) { c.globalAlpha = clamp01(opt.spawn); c.scale(0.5 + 0.5 * clamp01(opt.spawn), 0.5 + 0.5 * clamp01(opt.spawn)); }

    if (kind === 'titan') {
      c.rotate(aim + Math.PI / 2);
      var sw = Math.sin(t * 4) * 0.35;
      // 양쪽 크러셔 팔
      c.save(); c.translate(-34 * k, -6 * k); c.rotate(sw);
      rr(c, -13 * k, -12 * k, 26 * k, 34 * k, 8 * k, '#6a4030', '#1c0e08', 3); rr(c, -9 * k, 10 * k, 18 * k, 14 * k, 4 * k, '#8a5a3c');
      c.restore();
      c.save(); c.translate(34 * k, -6 * k); c.rotate(-sw);
      rr(c, -13 * k, -12 * k, 26 * k, 34 * k, 8 * k, '#6a4030', '#1c0e08', 3); rr(c, -9 * k, 10 * k, 18 * k, 14 * k, 4 * k, '#8a5a3c');
      c.restore();
      // 거대 스크랩 토르소
      poly(c, [[0, -40 * k], [32 * k, -24 * k], [38 * k, 14 * k], [18 * k, 36 * k], [-18 * k, 36 * k], [-38 * k, 14 * k], [-32 * k, -24 * k]], '#5c3a2c', '#190c07', 3.5);
      poly(c, [[0, -28 * k], [22 * k, -16 * k], [24 * k, 10 * k], [0, 26 * k], [-24 * k, 10 * k], [-22 * k, -16 * k]], '#7a4c34');
      // 녹슨 판때기 패치
      rr(c, -20 * k, -4 * k, 16 * k, 12 * k, 2 * k, '#9a6540'); rr(c, 6 * k, 6 * k, 14 * k, 10 * k, 2 * k, '#4a2c1e');
      // 원자로 코어 (복부)
      var ck = 0.6 + 0.4 * Math.sin(t * 7);
      glow(c, 0, 4 * k, 16 * k, '#ff7a2a', 0.55 + 0.3 * ck); circ(c, 0, 4 * k, 7 * k, '#ffd06a');
      // 머리 (모노아이)
      rr(c, -13 * k, -38 * k, 26 * k, 16 * k, 5 * k, '#4a2e22', '#150b06', 2.5);
      glow(c, 0, -30 * k, 10 * k, '#ff4d4d', 0.9); circ(c, 0, -30 * k, 4 * k, '#ffd0b0');
      // 배기 연기
      c.globalAlpha = 0.25;
      for (var i = 0; i < 3; i++) circ(c, (-12 + i * 12) * k, (-46 - ((t * 22 + i * 13) % 18)) * k, (5 + (t * 22 % 10) * 0.4) * k, '#a0a0b0');
      c.globalAlpha = 1;
    } else if (kind === 'leviathan') {
      // 기계 바다뱀: 꼬리 세그먼트 → 머리
      var dx = Math.cos(aim), dy = Math.sin(aim);
      for (var s = 7; s >= 1; s--) {
        var sd = s * 26 * k;
        var sw2 = Math.sin(t * 4 - s * 0.9) * 16 * k;
        var sx = -dx * sd - dy * sw2, sy = -dy * sd + dx * sw2;
        var sr = (22 - s * 1.9) * k;
        circ(c, sx, sy, sr, '#1c4a5c'); ring(c, sx, sy, sr, '#08181f', 2.4);
        circ(c, sx, sy, sr * 0.6, '#2c6e84');
        glow(c, sx, sy, sr * 0.5, '#37d6ff', 0.45 + 0.2 * Math.sin(t * 6 - s));
      }
      c.rotate(aim);
      // 머리 (집게 턱 + 소나 렌즈)
      poly(c, [[30 * k, 0], [14 * k, -20 * k], [-14 * k, -18 * k], [-22 * k, 0], [-14 * k, 18 * k], [14 * k, 20 * k]], '#1f5568', '#06141a', 3);
      poly(c, [[16 * k, -12 * k], [36 * k, -20 * k], [40 * k, -6 * k], [24 * k, -4 * k]], '#c0d6de', '#0a1a20', 2);
      poly(c, [[16 * k, 12 * k], [36 * k, 20 * k], [40 * k, 6 * k], [24 * k, 4 * k]], '#c0d6de', '#0a1a20', 2);
      glow(c, 14 * k, 0, 12 * k, '#37d6ff', 0.9); circ(c, 14 * k, 0, 5 * k, '#d6fbff');
      circ(c, -2 * k, -10 * k, 3.4 * k, '#9ff4ff'); circ(c, -2 * k, 10 * k, 3.4 * k, '#9ff4ff');
      if (ph >= 1) { glow(c, 0, 0, 30 * k, '#ff4fd8', 0.3 + 0.2 * Math.sin(t * 9)); }
    } else if (kind === 'golem') {
      c.rotate(aim + Math.PI / 2);
      // 거대 주먹 2개
      var gw = Math.sin(t * 3) * 3 * k;
      rr(c, -42 * k, -12 * k + gw, 22 * k, 34 * k, 8 * k, '#4a3222', '#170d07', 3); rr(c, -42 * k, 12 * k + gw, 22 * k, 12 * k, 4 * k, '#6a4830');
      rr(c, 20 * k, -12 * k - gw, 22 * k, 34 * k, 8 * k, '#4a3222', '#170d07', 3); rr(c, 20 * k, 12 * k - gw, 22 * k, 12 * k, 4 * k, '#6a4830');
      // 용광로 몸통
      rr(c, -30 * k, -32 * k, 60 * k, 68 * k, 10 * k, '#3c281c', '#140b06', 3.5);
      rr(c, -22 * k, -24 * k, 44 * k, 22 * k, 6 * k, '#5a3c28');
      // 가슴 용광로
      var gk2 = 0.55 + 0.45 * Math.sin(t * 6);
      rr(c, -16 * k, -8 * k, 32 * k, 30 * k, 7 * k, '#1a0e08', '#ff8a2a', 2.5);
      rr(c, -11 * k, -3 * k, 22 * k, 20 * k, 5 * k, '#ff8a2a');
      rr(c, -6 * k, 3 * k, 12 * k, 10 * k, 3 * k, '#ffe08a');
      glow(c, 0, 6 * k, 34 * k, '#ff8a2a', 0.35 * gk2);
      // 굴뚝 + 연기
      rr(c, -10 * k, -46 * k, 8 * k, 16 * k, 3 * k, '#2c1d14'); rr(c, 4 * k, -46 * k, 8 * k, 16 * k, 3 * k, '#2c1d14');
      c.globalAlpha = 0.22;
      for (var q = 0; q < 3; q++) circ(c, -6 * k + q * 2 * k, (-52 - ((t * 26 + q * 15) % 22)) * k, (5 + q) * k, '#b0a8a0');
      c.globalAlpha = 1;
      // 눈 (두 개의 노란 슬릿)
      glow(c, -10 * k, -22 * k, 7 * k, '#ffd05a', 0.85); circ(c, -10 * k, -22 * k, 3 * k, '#fff0c0');
      glow(c, 10 * k, -22 * k, 7 * k, '#ffd05a', 0.85); circ(c, 10 * k, -22 * k, 3 * k, '#fff0c0');
    } else { // core
      // PSI-CORE: 회전 링 3겹 + 마젠타 코어 + 궤도 조각
      var en = opt.enraged ? 1.35 : 1;
      for (var r = 0; r < 3; r++) {
        c.save(); c.rotate(t * (0.6 + r * 0.35) * (r % 2 ? -1 : 1) * en);
        c.beginPath(); c.ellipse(0, 0, (40 - r * 8) * k, (18 - r * 3) * k, 0, 0, TAU);
        c.strokeStyle = r === 0 ? '#ff4fd8' : (r === 1 ? '#d06bff' : '#4fe6ff'); c.lineWidth = 3.4 * k; c.globalAlpha = 0.85;
        c.stroke(); c.restore();
      }
      c.globalAlpha = 1;
      for (var o = 0; o < 8; o++) {
        var oa = t * 1.6 * en + o * TAU / 8, orad = 48 * k;
        glow(c, Math.cos(oa) * orad, Math.sin(oa) * orad, 9 * k, '#ff4fd8', 0.8);
        circ(c, Math.cos(oa) * orad, Math.sin(oa) * orad, 3.6 * k, '#ffd0f4');
      }
      circ(c, 0, 0, 30 * k, '#1c1030'); ring(c, 0, 0, 30 * k, '#ff4fd8', 3.5 * k);
      circ(c, 0, 0, 21 * k, '#3a1a5c');
      glow(c, 0, 0, 20 * k, '#ff4fd8', 0.85 + 0.15 * Math.sin(t * 8));
      circ(c, 0, 0, 10 * k, '#ffe0fa');
      // 코어 아이
      c.save(); c.rotate(aim);
      poly(c, [[0, -6 * k], [22 * k, 0], [0, 6 * k]], hexA('#ffd0f4', 0.85));
      c.restore();
      if (ph >= 2) { ring(c, 0, 0, 56 * k, hexA('#ff4d4d', 0.7 + 0.25 * Math.sin(t * 12)), 3 * k); }
    }
    if (opt.hit) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6; circ(c, 0, 0, 44 * k, '#ffffff'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  드론 6종 · 주민
  // --------------------------------------------------------------------------
  function drawDrone(c, kind, x, y, r, t, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.3; c.fillStyle = '#000'; c.beginPath(); c.ellipse(1.5, 3, r * 0.9, r * 0.65, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    var bob = Math.sin(t * 6 + x * 0.1) * 1.5;
    c.translate(0, bob);
    if (kind === 'shield') {
      circ(c, 0, 0, r, '#1f4a66'); ring(c, 0, 0, r, '#5ad8ff', 2.4);
      c.save(); c.rotate(t * 3); c.beginPath(); c.arc(0, 0, r + 4, -0.7, 0.7); c.strokeStyle = '#9ff4ff'; c.lineWidth = 3; c.stroke(); c.restore();
      poly(c, [[0, -r * 0.62], [r * 0.52, -r * 0.2], [r * 0.36, r * 0.5], [0, r * 0.68], [-r * 0.36, r * 0.5], [-r * 0.52, -r * 0.2]], '#7fe4ff');
      glow(c, 0, 0, r * 1.2, '#5ad8ff', 0.35);
    } else if (kind === 'repair') {
      circ(c, 0, 0, r, '#1c4a36'); ring(c, 0, 0, r, '#4be08a', 2.4);
      rr(c, -r * 0.5, -r * 0.16, r, r * 0.32, 2, '#c8ffe0'); rr(c, -r * 0.16, -r * 0.5, r * 0.32, r, 2, '#c8ffe0');
      glow(c, 0, 0, r * 1.2, '#4be08a', 0.35);
    } else if (kind === 'gun') {
      c.save(); c.rotate(opt.ang === undefined ? t * 1.3 : opt.ang);
      rr(c, -r * 0.7, -r * 0.55, r * 1.4, r * 1.1, r * 0.4, '#5a4a1e', '#1a1406', 1.6);
      rr(c, r * 0.4, -r * 0.2, r * 0.9, r * 0.4, 2, '#ffd24a'); circ(c, r * 1.2, 0, r * 0.16, '#fff6c0');
      c.restore();
      ring(c, 0, 0, r, '#ffd24a', 2.2);
    } else if (kind === 'teslaDrone') {
      for (var i = 0; i < 3; i++) {
        var a = t * 4 + i * TAU / 3;
        seg(c, 0, 0, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, '#c39bff', 2);
        circ(c, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, 2.4, '#f0e0ff');
      }
      circ(c, 0, 0, r * 0.72, '#3c2668'); ring(c, 0, 0, r * 0.72, '#c39bff', 2.2);
      glow(c, 0, 0, r * 1.2, '#c39bff', 0.45);
    } else if (kind === 'kamikaze') {
      circ(c, 0, 0, r * 0.86, '#5a1a26'); ring(c, 0, 0, r * 0.86, '#ff5d7a', 2.4);
      circ(c, 0, 0, r * 0.42, '#ffb0be');
      var fk = 0.5 + 0.5 * Math.sin(t * 16);
      glow(c, 0, -r * 0.9, r * 0.5, '#ffd05a', 0.7 * fk);
      seg(c, 0, -r * 0.8, 0, -r * 1.05, '#ffd05a', 2);
    } else { // magnet
      ring(c, 0, 0, r, '#6ab0ff', 2.2);
      c.beginPath(); c.arc(0, r * 0.1, r * 0.5, 0.1, Math.PI - 0.1); c.strokeStyle = '#c0dcff'; c.lineWidth = r * 0.3; c.stroke();
      seg(c, -r * 0.5, r * 0.1, -r * 0.5, -r * 0.4, '#c0dcff', r * 0.3, 'butt'); seg(c, r * 0.5, r * 0.1, r * 0.5, -r * 0.4, '#c0dcff', r * 0.3, 'butt');
      glow(c, 0, 0, r * 1.2, '#6ab0ff', 0.3);
    }
    c.restore();
  }

  function drawResident(c, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, color = opt.color || '#ffd27a';
    var k = size / 30;
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.3; c.fillStyle = '#000'; c.beginPath(); c.ellipse(1.5 * k, 3 * k, 11 * k, 8 * k, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    if (opt.beacon) {
      var bk = 0.5 + 0.5 * Math.sin(t * 4);
      ring(c, 0, 0, 24 * k + bk * 8 * k, hexA(color, 0.55), 2.2);
      glow(c, 0, 0, 22 * k, color, 0.25 + 0.2 * bk);
    }
    var bob = Math.sin(t * 5 + x * 0.05) * 1.5 * k;
    c.translate(0, bob);
    // 몸통 (컬러 재킷) + 머리
    rr(c, -8 * k, -8 * k, 16 * k, 20 * k, 6 * k, color, '#1a1220', 1.8);
    circ(c, 0, -8 * k, 6.5 * k, '#f0d8c0'); ring(c, 0, -8 * k, 6.5 * k, '#3a2a1a', 1.4);
    c.beginPath(); c.arc(0, -9 * k, 6.6 * k, Math.PI, TAU); c.fillStyle = '#2a1e1a'; c.fill();
    // 글자 배지
    if (opt.letter) { c.fillStyle = '#1a1220'; c.font = '900 ' + (9 * k) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(opt.letter, 0, 3 * k); }
    if (opt.rescued) { glow(c, 0, -26 * k, 8 * k, color, 0.8); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  무기 이펙트 — 탄환 · 빔 · 화염 · 폭발 · 충격파 · 경고존 · 포탈 · 픽업
  // --------------------------------------------------------------------------
  function drawBullet(c, kind, x, y, ang, t, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y);
    if (kind === 'pulse') {
      c.rotate(ang);
      glow(c, 0, 0, 7, '#4fe6ff', 0.55);
      rr(c, -7, -1.6, 14, 3.2, 1.6, '#bff8ff'); circ(c, 4, 0, 1.8, '#ffffff');
    } else if (kind === 'pellet') {
      c.rotate(ang);
      glow(c, 0, 0, 6, '#ffb04a', 0.5);
      rr(c, -4, -1.4, 9, 2.8, 1.4, '#ffe0a0');
    } else if (kind === 'missile') {
      c.rotate(ang);
      glow(c, -8, 0, 8, '#ff8a2a', 0.6);
      poly(c, [[-8, -3], [-14 - Math.sin(t * 40) * 2, 0], [-8, 3]], '#ffd06a');
      poly(c, [[-7, -3], [6, -3], [10, 0], [6, 3], [-7, 3]], '#e0e6f0', '#3a2a2a', 1);
      circ(c, 3, 0, 1.6, '#ff6b6b');
    } else if (kind === 'cryo') {
      c.rotate(ang + t * 4);
      glow(c, 0, 0, 6, '#8ee9ff', 0.55);
      poly(c, [[0, -5], [3.4, 0], [0, 5], [-3.4, 0]], '#d6fbff', '#4fb8e0', 1);
    } else if (kind === 'ebullet') {
      glow(c, 0, 0, 8, '#ff4d6d', 0.6);
      circ(c, 0, 0, 3.6, '#ff8a9a'); circ(c, 0, 0, 1.7, '#fff0f0');
    } else if (kind === 'fireball') {
      var fk = 0.7 + 0.3 * Math.sin(t * 20 + x);
      glow(c, 0, 0, 12, '#ff7a2a', 0.65 * fk);
      circ(c, 0, 0, 5.4, '#ff9a3a'); circ(c, 0, 0, 2.6, '#ffe6a0');
    } else if (kind === 'scrap') {
      c.rotate(t * 9 + x * 0.1);
      glow(c, 0, 0, 6, '#ffb347', 0.4);
      poly(c, [[-4, -3], [4, -2], [3, 4], [-3, 3]], '#c0c8d4', '#3a4250', 1);
    } else if (kind === 'bossOrb') {
      glow(c, 0, 0, 13, '#ff4fd8', 0.65);
      circ(c, 0, 0, 5.6, '#ff8ae8'); circ(c, 0, 0, 2.4, '#fff0ff');
    } else if (kind === 'railOrb') {
      glow(c, 0, 0, 12, '#37d6ff', 0.65);
      circ(c, 0, 0, 5, '#9ff4ff'); circ(c, 0, 0, 2.2, '#ffffff');
    }
    c.restore();
  }

  function drawBeam(c, x1, y1, x2, y2, kind, t, opt) {
    opt = opt || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    c.save();
    if (kind === 'tesla') {
      // 지그재그 번개 (2겹)
      var sd = Math.floor(t * 30);
      function jag(amp, step) {
        c.beginPath(); c.moveTo(x1, y1);
        var segs = Math.max(2, Math.floor(len / step));
        for (var i = 1; i < segs; i++) {
          var p = i / segs, off = (hash2(sd + i * 3, i * 7 + 1) - 0.5) * 2 * amp * Math.sin(p * Math.PI + 0.15);
          c.lineTo(x1 + dx * p + nx * off, y1 + dy * p + ny * off);
        }
        c.lineTo(x2, y2); c.stroke();
      }
      c.lineJoin = 'round';
      c.globalAlpha = 0.45; c.strokeStyle = '#7a6bff'; c.lineWidth = 7; jag(15, 22);
      c.globalAlpha = 0.95; c.strokeStyle = '#c9bfff'; c.lineWidth = 2.6; jag(13, 18);
      c.globalAlpha = 1; c.strokeStyle = '#ffffff'; c.lineWidth = 1.1; jag(11, 16);
    } else if (kind === 'cryo') {
      c.lineCap = 'round';
      c.globalAlpha = 0.35; c.strokeStyle = '#4fc8ff'; c.lineWidth = 20; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.globalAlpha = 0.85; c.strokeStyle = '#bff4ff'; c.lineWidth = 8; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.globalAlpha = 1; c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      // 얼음 결정 파편
      for (var i = 0; i < 5; i++) {
        var p2 = (i + 0.5) / 5, px = x1 + dx * p2, py = y1 + dy * p2, o2 = (hash2(i, seedOf(t)) - 0.5) * 22;
        c.save(); c.translate(px + nx * o2, py + ny * o2); c.rotate(t * 5 + i);
        poly(c, [[0, -5], [3.2, 0], [0, 5], [-3.2, 0]], '#d6fbff', '#6fc8e8', 1); c.restore();
      }
    } else if (kind === 'laser') {
      c.lineCap = 'round';
      c.globalAlpha = 0.35; c.strokeStyle = opt.color || '#ff4fd8'; c.lineWidth = (opt.w || 16) + 8; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.globalAlpha = 0.9; c.strokeStyle = opt.color || '#ff4fd8'; c.lineWidth = opt.w || 16; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.globalAlpha = 1; c.strokeStyle = '#ffffff'; c.lineWidth = (opt.w || 16) * 0.4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
    c.restore();
  }
  function seedOf(t) { return Math.floor(t * 30); }

  function drawFlame(c, x, y, ang, range, half, t, opt) {
    var k = opt && opt.k !== undefined ? opt.k : 1;
    c.save();
    // 원뿔형 화염: 여러 겹의 부채 + 불티
    for (var layer = 0; layer < 3; layer++) {
      var rr2 = range * (1 - layer * 0.26) * (0.92 + 0.08 * Math.sin(t * 24 + layer));
      var hh = half * (1 - layer * 0.2);
      c.beginPath(); c.moveTo(x, y); c.arc(x, y, rr2, ang - hh, ang + hh); c.closePath();
      c.fillStyle = layer === 0 ? hexA('#ff5d1a', 0.32 * k) : layer === 1 ? hexA('#ff9a2a', 0.42 * k) : hexA('#ffe07a', 0.55 * k);
      c.fill();
    }
    for (var i = 0; i < 7; i++) {
      var p = (i / 7 + (t * 0.9) % 1) % 1, a = ang + (hash2(i, Math.floor(t * 12)) - 0.5) * 2 * half * 0.9;
      var d = range * (0.25 + p * 0.8);
      c.globalAlpha = (1 - p) * 0.7 * k;
      circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + p * 4, i % 2 ? '#ffd06a' : '#ff8a3a');
    }
    c.restore();
  }

  function drawExplosion(c, x, y, r, k, opt) {
    opt = opt || {};
    k = clamp01(k);
    var col = opt.color || '#ffb04a';
    c.save();
    c.globalAlpha = (1 - k) * 0.85;
    circ(c, x, y, r * (0.35 + 0.65 * ease(k)), col);
    c.globalAlpha = (1 - k) * 0.95;
    circ(c, x, y, r * (0.2 + 0.45 * ease(k)), '#fff0c0');
    c.globalAlpha = (1 - k) * 0.9;
    ring(c, x, y, r * (0.5 + 0.6 * ease(k)), '#ffffff', 2.5);
    // 파편
    for (var i = 0; i < 7; i++) {
      var a = i * TAU / 7 + (opt.seed || 0), d = r * (0.4 + k * 0.9);
      c.globalAlpha = (1 - k);
      circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 2.4 * (1 - k) + 1, i % 2 ? col : '#ffffff');
    }
    c.restore();
  }

  function drawShock(c, x, y, r, k, opt) {
    opt = opt || {};
    k = clamp01(k);
    c.save();
    c.globalAlpha = (1 - k) * 0.9;
    ring(c, x, y, r, opt.color || '#9ff4ff', (opt.w || 5) * (1 - k * 0.5));
    c.globalAlpha = (1 - k) * 0.35;
    ring(c, x, y, r * 0.86, opt.color || '#9ff4ff', (opt.w || 5) * 2.2);
    c.restore();
  }

  function drawZone(c, x, y, r, k, kind) {
    k = clamp01(k);
    c.save();
    var col = kind === 'lava' ? '#ff7a2a' : kind === 'laser' ? '#ff4fd8' : '#ff4d4d';
    c.globalAlpha = 0.16 * k + 0.06;
    circ(c, x, y, r, col);
    c.globalAlpha = 0.9;
    c.setLineDash([8, 6]); ring(c, x, y, r, col, 2.4); c.setLineDash([]);
    c.globalAlpha = 0.55; ring(c, x, y, r * (1 - k), hexA(col, 0.8), 2);
    // 십자 표식
    seg(c, x - 6, y, x + 6, y, hexA('#ffffff', 0.6), 1.6); seg(c, x, y - 6, x, y + 6, hexA('#ffffff', 0.6), 1.6);
    c.restore();
  }

  function drawPortal(c, x, y, r, t, color) {
    c.save(); c.translate(x, y);
    var col = color || '#ff5d7d';
    glow(c, 0, 0, r * 1.3, col, 0.3);
    c.rotate(t * 2.4);
    for (var i = 0; i < 3; i++) {
      c.beginPath(); c.arc(0, 0, r * (1 - i * 0.24), i * 1.4, i * 1.4 + 1.8); c.strokeStyle = hexA(col, 0.9 - i * 0.2); c.lineWidth = 3 - i * 0.5; c.stroke();
    }
    c.restore();
  }

  function drawPickup(c, kind, x, y, r, t) {
    c.save(); c.translate(x, y);
    var bob = Math.sin(t * 5 + x * 0.08) * 1.6;
    if (kind === 'xp') {
      c.translate(0, bob);
      glow(c, 0, 0, r * 2, '#4fe6ff', 0.35);
      c.rotate(t * 2 + x * 0.03);
      poly(c, [[0, -r], [r * 0.8, 0], [0, r], [-r * 0.8, 0]], '#9ff4ff', '#2a9fc8', 1.2);
      poly(c, [[0, -r * 0.5], [r * 0.4, 0], [0, r * 0.5], [-r * 0.4, 0]], '#ffffff');
    } else if (kind === 'heart') {
      c.translate(0, bob);
      glow(c, 0, 0, r * 2, '#4be08a', 0.35);
      rr(c, -r * 0.8, -r * 0.8, r * 1.6, r * 1.6, 3, '#eafff2', '#2a8a52', 1.4);
      rr(c, -r * 0.5, -r * 0.16, r, r * 0.32, 1, '#2fbf6a'); rr(c, -r * 0.16, -r * 0.5, r * 0.32, r, 1, '#2fbf6a');
    } else if (kind === 'magnetPulse') {
      ring(c, 0, 0, r, '#6ab0ff', 2);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  거점 건물 4종 (탑다운 · lv 0~3 · day)
  // --------------------------------------------------------------------------
  function drawBuilding(c, id, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, lv = opt.lv === undefined ? 1 : opt.lv;
    var k = size / 64;
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.32; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 22 * k, 30 * k, 12 * k, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    if (lv <= 0) {
      // 폐허 잔해
      c.fillStyle = '#4a4658'; c.fillRect(-26 * k, -4 * k, 52 * k, 26 * k);
      poly(c, [[-22 * k, -4 * k], [-6 * k, -22 * k], [10 * k, -10 * k], [24 * k, -16 * k], [26 * k, -4 * k]], '#3a3748', '#1a1824', 2);
      seg(c, -16 * k, 4 * k, 12 * k, 12 * k, '#252230', 3);
      ring(c, 0, 14 * k, 24 * k, hexA('#ff5d5d', 0.40), 2);
      c.restore(); return;
    }
    var col = BUILDING_META[id] ? BUILDING_META[id].color : '#4fe6ff';
    if (id === 'medpod') {
      rr(c, -28 * k, -8 * k, 56 * k, 28 * k, 8 * k, '#dfe8ee', '#1a2a30', 2.6);
      // 캐노피
      c.beginPath(); c.ellipse(0, -8 * k, 24 * k, 17 * k, 0, Math.PI, TAU); c.fillStyle = '#8fe6c8'; c.fill(); c.strokeStyle = '#1a4a3a'; c.lineWidth = 2; c.stroke();
      c.globalAlpha = 0.75; c.beginPath(); c.ellipse(0, -8 * k, 16 * k, 10 * k, 0, Math.PI, TAU); c.fillStyle = '#d6fff0'; c.fill(); c.globalAlpha = 1;
      rr(c, -5 * k, 2 * k, 10 * k, 12 * k, 3, '#2fbf8a');
      glow(c, 0, -14 * k, 16 * k, '#3ee6a8', 0.35 + 0.15 * Math.sin(t * 3));
      // Lv 표시 발광 점
      for (var i = 0; i < 3; i++) circ(c, (-12 + i * 12) * k, 19 * k, 3.6 * k, i < lv ? '#3ee6a8' : '#3a4a48');
    } else if (id === 'workshop') {
      rr(c, -28 * k, -14 * k, 56 * k, 36 * k, 5 * k, '#6a5a48', '#1a1208', 2.6);
      poly(c, [[-32 * k, -14 * k], [0, -32 * k], [32 * k, -14 * k]], '#c86a3a', '#3a1a08', 2.4);
      rr(c, -16 * k, -2 * k, 14 * k, 14 * k, 2, '#2a2018'); rr(c, 4 * k, -4 * k, 18 * k, 8 * k, 2, '#3a2c20');
      rr(c, 10 * k, 6 * k, 10 * k, 8 * k, 2, '#ffb347'); // 렌치함
      // 작업등
      circ(c, -20 * k, 12 * k, 3 * k, '#ffe14a'); glow(c, -20 * k, 12 * k, 12 * k, '#ffb347', 0.4);
      for (var w = 0; w < 3; w++) circ(c, (-12 + w * 12) * k, 20 * k, 3.6 * k, w < lv ? '#ffb347' : '#4a4034');
    } else if (id === 'generator') {
      rr(c, -24 * k, -10 * k, 48 * k, 32 * k, 7 * k, '#4a4a5a', '#12121c', 2.6);
      rr(c, -16 * k, -4 * k, 14 * k, 20 * k, 3, '#2a2a3a');
      // 코일
      for (var q = 0; q < 3; q++) rr(c, (2 + q * 6) * k, -6 * k, 4 * k, 24 * k, 1.5, '#c0a040');
      var lk = 0.55 + 0.45 * Math.sin(t * 5);
      glow(c, 12 * k, -8 * k, 18 * k, '#ffe14a', 0.35 + 0.3 * lk);
      poly(c, [[12 * k, -26 * k], [4 * k, -12 * k], [12 * k, -12 * k], [8 * k, 2 * k], [20 * k, -16 * k], [12 * k, -16 * k], [18 * k, -26 * k]], '#ffe14a');
      for (var e = 0; e < 3; e++) circ(c, (-12 + e * 12) * k, 25 * k, 3.6 * k, e < lv ? '#ffe14a' : '#3a3a30');
    } else { // radar
      rr(c, -16 * k, 2 * k, 32 * k, 22 * k, 5 * k, '#3a4a66', '#0e1626', 2.6);
      // 접시 안테나
      c.save(); c.translate(0, 0); c.rotate(Math.sin(t * 1.5) * 0.35);
      c.beginPath(); c.ellipse(0, -8 * k, 26 * k, 10 * k, 0, 0, TAU); c.fillStyle = '#8fb8e0'; c.fill(); c.strokeStyle = '#1a2a44'; c.lineWidth = 2; c.stroke();
      seg(c, 0, -8 * k, 0, -26 * k, '#cfe6ff', 2.5); circ(c, 0, -26 * k, 3.4 * k, '#4fc8ff');
      c.restore();
      glow(c, 0, -26 * k, 16 * k, '#4fc8ff', 0.4 + 0.3 * Math.sin(t * 4));
      for (var r2 = 0; r2 < 3; r2++) circ(c, (-12 + r2 * 12) * k, 27 * k, 3.6 * k, r2 < lv ? '#4fc8ff' : '#3a4650');
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  아이콘 (아이템 12 · 건물 4 · UI)
  // --------------------------------------------------------------------------
  function icon(c, name, cx, cy, r, opt) {
    opt = opt || {};
    c.save(); c.translate(cx, cy);
    var col = opt.color || (ITEM_META[name] && ITEM_META[name].color) || (BUILDING_META[name] && BUILDING_META[name].color) || '#9ff4ff';
    if (name === 'medpod' || name === 'workshop' || name === 'generator' || name === 'radar') {
      drawBuilding(c, name, 0, r * 0.12, r * 1.65, { lv: 3, t: opt.t || 0 });
      c.restore(); return;
    }
    if (name === 'pulse') {
      glow(c, 0, 0, r * 0.9, col, 0.35);
      c.rotate(-0.6);
      rr(c, -r * 0.72, -r * 0.16, r * 1.3, r * 0.32, r * 0.1, '#2a3448', '#0a1020', 2);
      rr(c, r * 0.35, -r * 0.24, r * 0.42, r * 0.48, r * 0.1, col);
      rr(c, -r * 0.3, r * 0.16, r * 0.34, r * 0.5, r * 0.08, '#4a5a78');
      for (var i = 0; i < 3; i++) circ(c, (r * (0.9 + i * 0.32)), 0, r * 0.08 - i * r * 0.015, col);
    } else if (name === 'tesla') {
      glow(c, 0, 0, r, col, 0.4);
      poly(c, [[r * 0.1, -r * 0.85], [-r * 0.55, r * 0.1], [-r * 0.05, r * 0.1], [-r * 0.2, r * 0.85], [r * 0.6, -r * 0.15], [r * 0.08, -r * 0.15]], '#e6dcff', '#5a3fc0', 2);
      c.beginPath(); c.arc(0, 0, r * 0.9, -0.4, 0.9); c.strokeStyle = col; c.lineWidth = 2.4; c.stroke();
    } else if (name === 'shotgun') {
      rr(c, -r * 0.85, -r * 0.2, r * 1.45, r * 0.4, r * 0.1, '#4a3624', '#180e06', 2);
      rr(c, -r * 0.85, r * 0.2, r * 0.5, r * 0.52, r * 0.12, '#6a4c30');
      rr(c, r * 0.45, -r * 0.3, r * 0.42, r * 0.6, r * 0.1, '#2a2018');
      for (var k = 0; k < 3; k++) { var a = -0.35 + k * 0.35; seg(c, r * 0.7, 0, r * 0.7 + Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, '#ffb04a', 2.4); }
    } else if (name === 'missile') {
      c.rotate(0.7);
      glow(c, -r * 0.5, 0, r * 0.7, '#ff8a2a', 0.5);
      poly(c, [[-r * 0.7, -r * 0.34], [r * 0.3, -r * 0.34], [r * 0.85, 0], [r * 0.3, r * 0.34], [-r * 0.7, r * 0.34]], '#e6ecf4', '#2a2a36', 2);
      poly(c, [[-r * 0.7, -r * 0.34], [-r * 1.0, -r * 0.62], [-r * 0.4, -r * 0.34]], col); poly(c, [[-r * 0.7, r * 0.34], [-r * 1.0, r * 0.62], [-r * 0.4, r * 0.34]], col);
      circ(c, r * 0.2, 0, r * 0.14, '#ff6b6b');
      poly(c, [[-r * 0.7, -r * 0.2], [-r * 1.25, 0], [-r * 0.7, r * 0.2]], '#ffd06a');
    } else if (name === 'cryo') {
      glow(c, 0, 0, r * 0.9, col, 0.4);
      c.rotate(0.78);
      for (var b = 0; b < 3; b++) {
        c.save(); c.rotate(b * TAU / 6);
        poly(c, [[0, -r * 0.95], [r * 0.14, 0], [0, r * 0.95], [-r * 0.14, 0]], '#d6fbff', '#4fb8e0', 1.5);
        seg(c, 0, -r * 0.6, r * 0.3, -r * 0.82, '#e8ffff', 2); seg(c, 0, r * 0.6, r * 0.3, r * 0.82, '#e8ffff', 2);
        c.restore();
      }
      circ(c, 0, 0, r * 0.16, '#ffffff');
    } else if (name === 'flame') {
      glow(c, 0, r * 0.2, r * 0.95, '#ff7a2a', 0.45);
      poly(c, [[0, -r * 0.9], [r * 0.45, -r * 0.05], [r * 0.52, r * 0.42], [0, r * 0.78], [-r * 0.52, r * 0.42], [-r * 0.45, -r * 0.05], [-r * 0.15, -r * 0.32], [-r * 0.08, -r * 0.08]], '#ff8a2a', '#7a2a08', 2);
      poly(c, [[0, -r * 0.25], [r * 0.28, r * 0.2], [0, r * 0.62], [-r * 0.28, r * 0.2]], '#ffe07a');
    } else if (name === 'shield') {
      glow(c, 0, 0, r, col, 0.35);
      poly(c, [[0, -r * 0.85], [r * 0.68, -r * 0.48], [r * 0.58, r * 0.3], [0, r * 0.88], [-r * 0.58, r * 0.3], [-r * 0.68, -r * 0.48]], '#2a5a78', '#7fe4ff', 3);
      poly(c, [[0, -r * 0.42], [r * 0.3, -r * 0.22], [r * 0.24, r * 0.16], [0, r * 0.45], [-r * 0.24, r * 0.16], [-r * 0.3, -r * 0.22]], '#9ff4ff');
    } else if (name === 'repair') {
      glow(c, 0, 0, r, col, 0.35);
      circ(c, 0, 0, r * 0.78, '#1c4a36', '#4be08a', 3);
      rr(c, -r * 0.42, -r * 0.13, r * 0.84, r * 0.26, 3, '#c8ffe0'); rr(c, -r * 0.13, -r * 0.42, r * 0.26, r * 0.84, 3, '#c8ffe0');
    } else if (name === 'gun') {
      glow(c, 0, 0, r, col, 0.3);
      circ(c, 0, 0, r * 0.72, '#4a3e1a', '#ffd24a', 3);
      rr(c, -r * 0.6, -r * 0.16, r * 1.0, r * 0.32, r * 0.08, '#ffe08a');
      rr(c, r * 0.3, -r * 0.1, r * 0.5, r * 0.2, 2, '#ffd24a');
      circ(c, 0, 0, r * 0.16, '#1a1406');
    } else if (name === 'teslaDrone') {
      glow(c, 0, 0, r, col, 0.4);
      for (var q2 = 0; q2 < 3; q2++) { var a2 = q2 * TAU / 3 - 0.5; seg(c, 0, 0, Math.cos(a2) * r * 0.8, Math.sin(a2) * r * 0.8, '#e0d0ff', 3); circ(c, Math.cos(a2) * r * 0.8, Math.sin(a2) * r * 0.8, r * 0.12, '#f0e0ff'); }
      circ(c, 0, 0, r * 0.46, '#3c2668', '#c39bff', 3);
    } else if (name === 'kamikaze') {
      glow(c, 0, 0, r, '#ff5d7a', 0.4);
      circ(c, 0, r * 0.1, r * 0.66, '#5a1a26', '#ff5d7a', 3);
      circ(c, 0, r * 0.1, r * 0.3, '#ffb0be');
      seg(c, 0, -r * 0.5, r * 0.16, -r * 0.86, '#ffd05a', 2.6);
      glow(c, r * 0.2, -r * 0.9, r * 0.28, '#ffe07a', 0.8);
    } else if (name === 'magnet') {
      glow(c, 0, 0, r, col, 0.3);
      c.beginPath(); c.arc(0, 0.05 * r, r * 0.55, 0.05, Math.PI - 0.05); c.strokeStyle = '#c0dcff'; c.lineWidth = r * 0.28; c.lineCap = 'butt'; c.stroke();
      seg(c, -r * 0.55, r * 0.05, -r * 0.55, -r * 0.55, '#c0dcff', r * 0.28, 'butt'); seg(c, r * 0.55, r * 0.05, r * 0.55, -r * 0.55, '#c0dcff', r * 0.28, 'butt');
      seg(c, -r * 0.55, -r * 0.55, -r * 0.55, -r * 0.78, '#ff6b6b', r * 0.28, 'butt'); seg(c, r * 0.55, -r * 0.55, r * 0.55, -r * 0.78, '#ff6b6b', r * 0.28, 'butt');
    } else if (name === 'scrap') {
      glow(c, 0, 0, r * 0.8, '#ffb347', 0.25);
      // 톱니 너트
      c.beginPath();
      for (var g2 = 0; g2 < 8; g2++) { var ga = g2 * TAU / 8; var gr = g2 % 2 ? r * 0.62 : r * 0.86; c.lineTo(Math.cos(ga) * gr, Math.sin(ga) * gr); }
      c.closePath(); c.fillStyle = '#ffb347'; c.fill(); c.strokeStyle = '#6a3a08'; c.lineWidth = 2; c.stroke();
      circ(c, 0, 0, r * 0.32, '#3a2208');
    } else if (name === 'heart') {
      c.beginPath(); c.moveTo(0, r * 0.8);
      c.bezierCurveTo(-r * 1.25, -r * 0.05, -r * 0.55, -r * 1.0, 0, -r * 0.35);
      c.bezierCurveTo(r * 0.55, -r * 1.0, r * 1.25, -r * 0.05, 0, r * 0.8);
      c.fillStyle = '#ff5d7a'; c.fill(); c.strokeStyle = '#6a1024'; c.lineWidth = 2; c.stroke();
    } else if (name === 'lock') {
      rr(c, -r * 0.6, -r * 0.1, r * 1.2, r * 0.9, r * 0.14, '#8a8aa0', '#2a2a3a', 2);
      c.beginPath(); c.arc(0, -r * 0.1, r * 0.42, Math.PI, TAU); c.strokeStyle = '#c0c0d0'; c.lineWidth = r * 0.2; c.stroke();
      circ(c, 0, r * 0.3, r * 0.12, '#2a2a3a');
    } else if (name === 'star') {
      c.beginPath();
      for (var s2 = 0; s2 < 10; s2++) { var sa = -Math.PI / 2 + s2 * TAU / 10; var sr2 = s2 % 2 ? r * 0.42 : r * 0.9; c.lineTo(Math.cos(sa) * sr2, Math.sin(sa) * sr2); }
      c.closePath(); c.fillStyle = '#ffd84d'; c.fill(); c.strokeStyle = '#8a5a08'; c.lineWidth = 1.6; c.stroke();
    } else if (name === 'pause') {
      rr(c, -r * 0.45, -r * 0.6, r * 0.32, r * 1.2, 2, '#ffffff'); rr(c, r * 0.13, -r * 0.6, r * 0.32, r * 1.2, 2, '#ffffff');
    } else if (name === 'dev') {
      // 렌치 + 톱니
      c.rotate(-0.8);
      rr(c, -r * 0.14, -r * 0.2, r * 0.28, r * 1.0, r * 0.1, '#9feaff', '#16506a', 1.6);
      c.beginPath(); c.arc(0, -r * 0.42, r * 0.36, 0.5, TAU - 0.5 + Math.PI * 2); c.strokeStyle = '#9feaff'; c.lineWidth = r * 0.26; c.stroke();
    } else if (name === 'dash') {
      poly(c, [[r * 0.1, -r * 0.85], [-r * 0.6, r * 0.12], [-r * 0.05, r * 0.12], [-r * 0.22, r * 0.85], [r * 0.62, -r * 0.18], [r * 0.06, -r * 0.18]], '#9ff4ff', '#1a6a8a', 1.6);
    } else if (name === 'soundOn' || name === 'soundOff') {
      poly(c, [[-r * 0.8, -r * 0.3], [-r * 0.35, -r * 0.3], [r * 0.05, -r * 0.72], [r * 0.05, r * 0.72], [-r * 0.35, r * 0.3], [-r * 0.8, r * 0.3]], '#ffffff');
      if (name === 'soundOn') { c.beginPath(); c.arc(r * 0.1, 0, r * 0.55, -0.7, 0.7); c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.stroke(); }
      else { seg(c, r * 0.25, -r * 0.35, r * 0.85, r * 0.35, '#ff7a8a', 2.6); seg(c, r * 0.85, -r * 0.35, r * 0.25, r * 0.35, '#ff7a8a', 2.6); }
    } else if (name === 'skull') {
      circ(c, 0, -r * 0.15, r * 0.68, '#e0e0ea'); rr(c, -r * 0.32, r * 0.28, r * 0.64, r * 0.42, r * 0.12, '#e0e0ea');
      circ(c, -r * 0.26, -r * 0.16, r * 0.16, '#1a1a2a'); circ(c, r * 0.26, -r * 0.16, r * 0.16, '#1a1a2a');
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  타이틀 씬 — 네온 서울 스카이라인 + 안개 + 불티
  // --------------------------------------------------------------------------
  function drawTitleScene(c, W, H, t) {
    c.save();
    // 하늘
    var sky = c.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#050312'); sky.addColorStop(0.35, '#150a36'); sky.addColorStop(0.62, '#3d1362'); sky.addColorStop(0.8, '#7a1e64'); sky.addColorStop(1, '#120820');
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // 별
    for (var s = 0; s < 40; s++) {
      var sx = hash2(s, 3) * W, sy = hash2(s, 9) * H * 0.45;
      c.globalAlpha = 0.35 + 0.45 * Math.sin(t * 1.8 + s * 2.3);
      circ(c, sx, sy, 0.6 + hash2(s, 5) * 0.9, '#ffffff');
    }
    c.globalAlpha = 1;
    // 거대한 마젠타 홀로 문
    var mx = W * 0.72, my = H * 0.2;
    glow(c, mx, my, 78, '#ff4fd8', 0.28);
    circ(c, mx, my, 42, '#ffd6f4'); ring(c, mx, my, 46, '#ff9ae8', 3);
    ring(c, mx, my, 58, hexA('#ff4fd8', 0.45), 2);
    // 원경 스카이라인
    for (var l = 0; l < 3; l++) {
      var base = H * (0.52 + l * 0.07);
      var col = ['#160c30', '#1e1040', '#2a1552'][l];
      var step = [34, 26, 20][l];
      for (var i = 0; i * step < W + step; i++) {
        var bh = (20 + hash2(i + l * 50, l * 7) * 74) * (1 + l * 0.2);
        var bx = i * step;
        c.fillStyle = col; c.fillRect(bx, base - bh, step - 1, bh + 10);
        // 창문 불빛
        if (hash2(i, l * 13) > 0.35) {
          c.fillStyle = l === 0 ? hexA('#6fd8ff', 0.4) : l === 1 ? hexA('#ffd27a', 0.45) : hexA('#ff7ab8', 0.5);
          for (var w2 = 0; w2 < 3; w2++) {
            if (hash2(i * 3 + w2, l) > 0.5) c.fillRect(bx + 4 + (w2 % 2) * (step * 0.4), base - bh + 8 + Math.floor(w2 / 2) * 12, 4, 5);
          }
        }
      }
    }
    // 남산 스파이어 실루엣 (중앙)
    var tx = W * 0.28, tb = H * 0.56;
    c.fillStyle = '#0e0822';
    poly(c, [[tx - 20, tb], [tx - 8, tb - 104], [tx - 11, tb - 166], [tx, tb - 210], [tx + 11, tb - 166], [tx + 8, tb - 104], [tx + 20, tb]], '#0e0822', '#3a2470', 2);
    seg(c, tx, tb - 210, tx, tb - 242, '#3a2470', 3);
    var bk = 0.5 + 0.5 * Math.sin(t * 3);
    glow(c, tx, tb - 242, 13, '#ff4d6d', 0.55 + 0.4 * bk); circ(c, tx, tb - 242, 3.4, '#ffb0b8');
    // 홀로그램 링 (스파이어 주위)
    c.save(); c.translate(tx, tb - 96); c.rotate(t * 0.5);
    c.globalAlpha = 0.6; ring(c, 0, 0, 40, '#ff4fd8', 2); c.beginPath(); c.arc(0, 0, 50, 0, 1.1); c.strokeStyle = '#4fe6ff'; c.lineWidth = 3; c.stroke(); c.restore();
    c.globalAlpha = 1;
    // 전경: 탑다운 전장 힌트 (격자 지면 + 원형 엠블럼 + 대원 실루엣)
    var gy = H * 0.55;
    var gg = c.createLinearGradient(0, gy, 0, H);
    gg.addColorStop(0, hexA('#120a28', 0)); gg.addColorStop(0.18, '#100a24'); gg.addColorStop(1, '#0a0618');
    c.fillStyle = gg; c.fillRect(0, gy, W, H - gy);
    // 원근 격자
    c.strokeStyle = hexA('#4fe6ff', 0.14); c.lineWidth = 1;
    for (var q = 0; q < 6; q++) { var yy = gy + 16 + Math.pow(q / 5, 1.6) * (H * 0.42 - gy); seg(c, 0, yy, W, yy, hexA('#5a3fc0', 0.18 + q * 0.02), 1); }
    for (var v = -6; v <= 6; v++) seg(c, W / 2 + v * 10, gy + 8, W / 2 + v * 58, H * 0.56, hexA('#5a3fc0', 0.16), 1);
    // 지면 위 대원 (중앙) + 조준 리티클 + 작은 드론들
    var py = H * 0.62;
    glow(c, W / 2, py, 54, '#4fe6ff', 0.16);
    ring(c, W / 2, py, 38 + Math.sin(t * 2) * 3, hexA('#4fe6ff', 0.35), 2);
    c.setLineDash([6, 8]); ring(c, W / 2, py, 58, hexA('#ff4fd8', 0.35), 1.6); c.setLineDash([]);
    drawPlayer(c, W / 2, py, 40, { aim: -Math.PI / 2 + Math.sin(t * 0.9) * 0.45, t: t, moving: false });
    drawDrone(c, 'shield', W / 2 - 48, py + 8, 8, t, {});
    drawDrone(c, 'gun', W / 2 + 48, py - 10, 8, t, {});
    drawReticle(c, W / 2 + Math.cos(-Math.PI / 2 - 1.1) * 58, py + Math.sin(-Math.PI / 2 - 1.1) * 58, 15, t, '#9ff4ff', false);
    // 길게 깔린 안개
    for (var f = 0; f < 5; f++) {
      var fx = ((f * 97 + t * (6 + f * 4)) % (W + 160)) - 80;
      var fy = H * 0.58 + f * 28 + Math.sin(t * 0.5 + f) * 10;
      c.globalAlpha = 0.16;
      circ(c, fx, fy, 54 + f * 10, '#7a2f9e');
    }
    c.globalAlpha = 1;
    // 상승하는 불티
    for (var e = 0; e < 18; e++) {
      var ex = hash2(e, 21) * W, ep = ((t * (0.04 + hash2(e, 31) * 0.06) + hash2(e, 41)) % 1);
      var ey = H * (1 - ep * 0.85);
      c.globalAlpha = (1 - ep) * 0.7;
      circ(c, ex + Math.sin(t + e) * 8, ey, 1 + hash2(e, 51) * 1.6, e % 3 ? '#ff8a3a' : '#4fe6ff');
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  거점 캠프 씬 (작은 캔버스용: 해 뜨는 캠프 + 건물 4동 + 주민)
  // --------------------------------------------------------------------------
  function drawCampScene(c, W, H, t, opt) {
    opt = opt || {};
    var lv = opt.buildings || {};
    c.save();
    // 새벽 하늘
    var sky = c.createLinearGradient(0, 0, 0, H * 0.72);
    sky.addColorStop(0, '#1b2350'); sky.addColorStop(0.5, '#6b3a78'); sky.addColorStop(0.85, '#ff8a5a'); sky.addColorStop(1, '#ffd08a');
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // 해
    var sx = W * 0.82, sy = H * 0.36;
    glow(c, sx, sy, 34, '#ffe28a', 0.75); circ(c, sx, sy, 14, '#fff6d0');
    // 원경 스카이라인
    for (var i = 0; i * 26 < W; i++) {
      var bh = 12 + hash2(i, 4) * 34, bx = i * 26;
      c.fillStyle = '#3a2858'; c.fillRect(bx, H * 0.64 - bh, 24, bh + 4);
      if (hash2(i, 8) > 0.5) { c.fillStyle = hexA('#ffd27a', 0.5); c.fillRect(bx + 5, H * 0.64 - bh + 5, 4, 4); }
    }
    // 캠프 지면
    var gy = H * 0.64;
    c.fillStyle = '#6b5a66'; c.fillRect(0, gy, W, H - gy);
    c.fillStyle = '#7c6a72'; c.fillRect(0, gy, W, 5);
    // 원근 타일
    for (var q = 0; q < 5; q++) seg(c, 0, gy + 8 + q * q * 4 + q * 6, W, gy + 8 + q * q * 4 + q * 6, hexA('#3a2e3a', 0.35), 1);
    // 건물 4동
    var ids = ['medpod', 'workshop', 'generator', 'radar'];
    for (var b = 0; b < 4; b++) {
      var bx2 = W * (0.14 + b * 0.24), by2 = gy + (H - gy) * 0.34 + (b % 2) * 8;
      ring(c, bx2, by2 + 20, 34, hexA('#ffd9a0', 0.25), 2);
      drawBuilding(c, ids[b], bx2, by2, 60, { lv: lv[ids[b]] || 0, t: t });
    }
    // 주민 실루엣 (구출 수)
    var n = Math.min(8, opt.residentCount || 0);
    for (var r = 0; r < n; r++) {
      var rx = W * (0.08 + (r * 0.115 + 0.03 * Math.sin(t * 0.7 + r))), ry = H * 0.9 - (r % 2) * 8;
      drawResident(c, rx, ry, 20, { t: t, color: ['#ffd27a', '#ff9ad0', '#9fe6ff', '#b0ffc0'][r % 4], letter: '' });
    }
    // 따뜻한 빛 워시
    c.globalAlpha = 0.12; c.fillStyle = '#ffd9a0'; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
    c.restore();
  }

  // 비네트
  function drawVignette(c, W, H, strength) {
    var k = strength === undefined ? 0.42 : strength;
    var g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(4,2,14,' + k + ')');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  return {
    FONT: FONT, TAU: TAU, THEMES: THEMES,
    ENEMY_META: ENEMY_META, BOSS_META: BOSS_META, BUILDING_META: BUILDING_META, ITEM_META: ITEM_META,
    hexA: hexA, mixHex: mixHex, palAt: palAt, ease: ease,
    drawGround: drawGround, drawFog: drawFog, drawArenaBorder: drawArenaBorder, drawProp: drawProp,
    drawPlayer: drawPlayer, drawReticle: drawReticle,
    drawEnemy: drawEnemy, drawBoss: drawBoss, drawDrone: drawDrone, drawResident: drawResident,
    drawBullet: drawBullet, drawBeam: drawBeam, drawFlame: drawFlame, drawExplosion: drawExplosion,
    drawShock: drawShock, drawZone: drawZone, drawPortal: drawPortal, drawPickup: drawPickup,
    drawBuilding: drawBuilding, icon: icon,
    drawTitleScene: drawTitleScene, drawCampScene: drawCampScene, drawVignette: drawVignette
  };
})();
