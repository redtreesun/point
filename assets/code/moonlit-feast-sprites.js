/* ============================================================================
 *  MoonlitFeastSprites — 달밤 주막: 도깨비 잔치 ULTRA 코드 아트 모듈
 *  (#007 마을 잔치 준비 → 조선 판타지 근접 무쌍 액션 × 광장 수호 RPG)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트:
 *   · 주인공 월하 무사 — 삿갓 대신 망건·두루마기·월광도, 3연격 자세 / 구르기 / 달리기
 *   · 도깨비 4종 — 감투 도깨비(빠름) · 방망이 도깨비(강타) · 메밀 도깨비(원거리) · 불가마 도깨비(자폭)
 *   · 도깨비 왕 — 명절 4테마 팔레트 · 3페이즈 · 방망이 강타/회전/소환/돌진 자세
 *   · 소품 — 달밤 주막(한옥) · 홍등 · 장구 · 잔칫상 3종(음식·술·과일, HP 따라 음식 소실) ·
 *            등불 설치기 · 땅부적 · 소나무 · 대나무 · 화로
 *   · 이펙트 — 베기 초승달 아크 · 충격파 링 · 도깨비불 · 엽전 · 메밀떡 · 달빛 검기
 *   · 배경 — 광장 지면(팔괘 문양·명절별 눈/꽃잎/불씨) · 타이틀 밤하늘·보름달·주막 실루엣
 *   · 아이콘 — 검 · 구르기 · 부적 · 등불 · 엽전 · 일시정지 · 사운드 · 스크롤 · 왕관 등 18종
 *
 *  POINT STUDIO 공용 에셋 — assets/code/moonlit-feast-sprites.js
 *  모든 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 전역 상태 의존 없음).
 * ========================================================================== */
window.MoonlitFeastSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

  // --------------------------------------------------------------------------
  //  광장 월드 좌표 (게임 카메라·에셋 데모 공용)
  // --------------------------------------------------------------------------
  var WORLD = { w: 780, h: 1040 };
  var LAYOUT = {
    worldW: 780, worldH: 1040,
    plaza: { x0: 56, y0: 208, x1: 724, y1: 976 },
    tavern: { x: 390, y: 196, w: 316 },
    tables: [
      { kind: 'food',  name: '음식상', x: 178, y: 616 },
      { kind: 'wine',  name: '술상',   x: 602, y: 616 },
      { kind: 'fruit', name: '과일상', x: 390, y: 474 }
    ],
    hongdeung: [
      { x: 66, y: 330, h: 98 }, { x: 714, y: 330, h: 98 },
      { x: 66, y: 800, h: 92 }, { x: 714, y: 800, h: 92 },
      { x: 246, y: 262, h: 84 }, { x: 534, y: 262, h: 84 }
    ],
    janggu: { x: 286, y: 326 },
    pines: [ { x: 92, y: 246, w: 128 }, { x: 688, y: 246, w: 128 } ],
    bamboos: [ { x: 36, y: 962, w: 104 }, { x: 744, y: 962, w: 104 } ],
    braziers: [ { x: 118, y: 884 }, { x: 662, y: 884 } ],
    spawns: [
      { x: 390, y: 1016 }, { x: 24, y: 704 }, { x: 756, y: 704 },
      { x: 128, y: 236 }, { x: 652, y: 236 }
    ],
    playerStart: { x: 390, y: 832 }
  };

  // --------------------------------------------------------------------------
  //  명절 4테마 팔레트
  // --------------------------------------------------------------------------
  var CHAPTERS = {
    chuseok: {
      key: 'chuseok', name: '추석', sub: '한가위 보름달', emoji: '🌕',
      moon: '#ffe9a8', glow: '#ffb347', aura: '#ff9a3a', aura2: '#ffd166',
      skyTop: '#0b1030', skyMid: '#2a2350', skyLow: '#8a3f4e', horizon: '#ff9a5a',
      ground1: '#1d2547', ground2: '#161c3a', stone1: '#343d6a', stone2: '#2b335c', stoneLine: '#1a2040',
      grass: '#183a3a', grassHi: '#2c5a4a',
      accent: '#ffb347', accent2: '#ff7a59', petal: '#ffd166',
      lantern: '#ff5a3c', lanternHi: '#ffd08a',
      kingSkin: '#8a3550', kingCape: '#e08a2e', kingGlow: '#ffb347', kingTrim: '#ffd166'
    },
    seollal: {
      key: 'seollal', name: '설날', sub: '설중 떡국 잔치', emoji: '❄️',
      moon: '#eaf6ff', glow: '#9fd8ff', aura: '#7fc8ff', aura2: '#e8f6ff',
      skyTop: '#070f26', skyMid: '#16264c', skyLow: '#3f5d8c', horizon: '#a8d4ff',
      ground1: '#1b2848', ground2: '#141f3a', stone1: '#3c4c78', stone2: '#324168', stoneLine: '#1d2848',
      grass: '#1a3a4e', grassHi: '#3e6a86',
      accent: '#9fd8ff', accent2: '#ff5a60', petal: '#ffffff',
      lantern: '#ff4f4f', lanternHi: '#ffe6d0',
      kingSkin: '#3f5c8c', kingCape: '#dfe9f5', kingGlow: '#9fd8ff', kingTrim: '#cfe6ff'
    },
    dano: {
      key: 'dano', name: '단오', sub: '창포 그네 잔치', emoji: '🌿',
      moon: '#e9ffd8', glow: '#7fe0a0', aura: '#57d98a', aura2: '#d8ff9a',
      skyTop: '#071a20', skyMid: '#123a38', skyLow: '#2f6b52', horizon: '#8fe0a0',
      ground1: '#1a3238', ground2: '#132a30', stone1: '#2f5458', stone2: '#284a4e', stoneLine: '#173034',
      grass: '#1c4a34', grassHi: '#3f8a5a',
      accent: '#57d98a', accent2: '#ff8fb1', petal: '#ffb3c7',
      lantern: '#ff7a8a', lanternHi: '#ffe0d8',
      kingSkin: '#4a6a3f', kingCape: '#ff8fb1', kingGlow: '#7fe0a0', kingTrim: '#ffe28a'
    },
    daeboreum: {
      key: 'daeboreum', name: '정월대보름', sub: '달집태우기 대잔치', emoji: '🔥',
      moon: '#fff2c2', glow: '#ff8a3a', aura: '#ff7a2a', aura2: '#ffd166',
      skyTop: '#10061e', skyMid: '#2c1238', skyLow: '#7a2740', horizon: '#ff7a3a',
      ground1: '#1f1a3a', ground2: '#181432', stone1: '#3a315e', stone2: '#302852', stoneLine: '#1c1636',
      grass: '#2a2340', grassHi: '#4a3a62',
      accent: '#ff9a3a', accent2: '#ff4d6d', petal: '#ff9a3a',
      lantern: '#ff5a2a', lanternHi: '#ffe2a0',
      kingSkin: '#7a2a4a', kingCape: '#b4262e', kingGlow: '#ff7a2a', kingTrim: '#ffd166'
    }
  };
  var CHAPTER_ORDER = ['chuseok', 'seollal', 'dano', 'daeboreum'];

  // --------------------------------------------------------------------------
  //  기본 헬퍼
  // --------------------------------------------------------------------------
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, TAU); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.abs(r), 0, TAU); }
  function poly(c, pts) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
  }
  function fill(c, col) { c.fillStyle = col; c.fill(); }
  function stroke(c, col, lw) { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  function lin(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function rad(c, x0, y0, r0, x1, y1, r1, stops) {
    var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function rgba(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function mix(hexA, hexB, t) {
    var a = hexA.replace('#', ''), b = hexB.replace('#', '');
    if (a.length === 3) a = a[0] + a[0] + a[1] + a[1] + a[2] + a[2];
    if (b.length === 3) b = b[0] + b[0] + b[1] + b[1] + b[2] + b[2];
    var na = parseInt(a, 16), nb = parseInt(b, 16);
    var r = Math.round(((na >> 16) & 255) * (1 - t) + ((nb >> 16) & 255) * t);
    var g = Math.round(((na >> 8) & 255) * (1 - t) + ((nb >> 8) & 255) * t);
    var bl = Math.round((na & 255) * (1 - t) + (nb & 255) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }
  function txt(c, s, x, y, size, color, align, weight) {
    c.font = (weight || 800) + ' ' + size + 'px ' + FONT;
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.fillStyle = color; c.fillText(s, x, y);
  }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function glowDo(c, color, blur, fn) {
    c.save(); c.shadowColor = color; c.shadowBlur = blur; fn(); c.restore();
  }
  function flashOver(c, flash, cx, cy, r) {
    if (!flash || flash <= 0) return;
    var a = Math.min(0.7, flash);
    c.save();
    var g = c.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,244,232,' + (a * 0.8) + ')');
    g.addColorStop(0.55, 'rgba(255,170,150,' + (a * 0.4) + ')');
    g.addColorStop(1, 'rgba(255,120,100,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill();
    c.restore();
  }

  // ==========================================================================
  //  1) 배경 — 광장 지면 (월드 절대 좌표 780×1040)
  // ==========================================================================
  function drawPlazaGround(c, t, themeKey) {
    var th = CHAPTERS[themeKey] || CHAPTERS.chuseok;
    var W = WORLD.w, H = WORLD.h;
    t = t || 0;

    // base earth
    c.fillStyle = lin(c, 0, 0, 0, H, [[0, th.ground2], [0.5, th.ground1], [1, th.ground2]]);
    c.fillRect(0, 0, W, H);

    // grass belt around plaza
    c.save();
    c.fillStyle = th.grass;
    c.fillRect(0, 0, W, H);
    // grass tufts (deterministic)
    for (var i = 0; i < 70; i++) {
      var gx = hash(i * 3.1) * W, gy = hash(i * 7.7 + 1) * H;
      if (gx > 48 && gx < 732 && gy > 200 && gy < 984) continue;
      c.strokeStyle = i % 3 === 0 ? th.grassHi : th.grass;
      c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (hash(i) - 0.5) * 8, gy - 7 - hash(i + 4) * 6); c.stroke();
    }
    c.restore();

    // plaza flagstones
    var p = LAYOUT.plaza;
    c.save();
    rr(c, p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0, 44); c.clip();
    c.fillStyle = th.stone2; c.fillRect(p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0);
    var TW = 58, TH = 44;
    for (var row = 0; row * TH < (p.y1 - p.y0) + TH; row++) {
      var yy = p.y0 + row * TH;
      var off = (row % 2) * (TW / 2);
      for (var col = -1; col * TW < (p.x1 - p.x0) + TW; col++) {
        var xx = p.x0 + col * TW + off;
        var hv = hash(row * 13.3 + col * 5.9);
        c.fillStyle = hv > 0.6 ? th.stone1 : (hv > 0.25 ? th.stone2 : mix(th.stone2, th.stone1, 0.35));
        rr(c, xx + 2, yy + 2, TW - 4, TH - 4, 7); c.fill();
        if (hv > 0.86) { // moss / crack accent
          c.fillStyle = rgba(th.grassHi, 0.22);
          rr(c, xx + 8, yy + TH - 13, 18, 7, 3); c.fill();
        }
        c.strokeStyle = rgba(th.stoneLine, 0.9); c.lineWidth = 2;
        rr(c, xx + 2, yy + 2, TW - 4, TH - 4, 7); c.stroke();
      }
    }
    // 팔괘 문양 (center of plaza)
    c.save();
    c.translate(390, 560);
    c.strokeStyle = rgba(th.accent, 0.24); c.lineWidth = 4;
    circ(c, 0, 0, 152); c.stroke();
    c.strokeStyle = rgba(th.accent2, 0.18); c.lineWidth = 2;
    circ(c, 0, 0, 132); c.stroke();
    for (var k = 0; k < 8; k++) {
      c.save(); c.rotate(k * Math.PI / 4 + Math.PI / 8);
      c.translate(0, -108);
      c.fillStyle = rgba(th.accent, 0.20);
      for (var b = 0; b < 3; b++) {
        var by = -12 + b * 11;
        if ((k + b) % 3 === 0) { rr(c, -15, by, 13, 6, 2); c.fill(); rr(c, 2, by, 13, 6, 2); c.fill(); }
        else { rr(c, -15, by, 30, 6, 2); c.fill(); }
      }
      c.restore();
    }
    c.restore();

    // south path to gate
    var path = lin(c, 0, 980, 0, H, [[0, rgba(th.stone1, 0)], [1, rgba(th.stone1, 0.9)]]);
    c.fillStyle = path; c.fillRect(354, 980, 72, H - 980);
    for (var s = 0; s < 3; s++) {
      c.fillStyle = th.stone2;
      rr(c, 352, 994 + s * 16, 76, 10, 4); c.fill();
      c.strokeStyle = th.stoneLine; c.lineWidth = 1.5; rr(c, 352, 994 + s * 16, 76, 10, 4); c.stroke();
    }
    c.restore();
    // plaza rim
    c.strokeStyle = rgba(th.stoneLine, 0.95); c.lineWidth = 6;
    rr(c, p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0, 44); c.stroke();
    c.strokeStyle = rgba(th.accent, 0.22); c.lineWidth = 2;
    rr(c, p.x0 + 6, p.y0 + 6, p.x1 - p.x0 - 12, p.y1 - p.y0 - 12, 38); c.stroke();

    // chapter ambience on ground
    if (themeKey === 'seollal') {
      // snow drifts on plaza corners + falling snow
      c.save();
      c.fillStyle = 'rgba(232,244,255,0.82)';
      for (var sn = 0; sn < 14; sn++) {
        var sx = hash(sn * 2.7) * W, sy = hash(sn * 5.1 + 3) * H;
        if (sx > 90 && sx < 690 && sy > 250 && sy < 930) continue;
        ell(c, sx, sy, 28 + hash(sn) * 30, 10 + hash(sn + 1) * 8); c.fill();
      }
      for (var f = 0; f < 46; f++) {
        var fx = (hash(f * 4.3) * W + Math.sin(t * 0.7 + f) * 22) % W;
        var fy = (hash(f * 9.1) * H + t * (18 + hash(f) * 22)) % H;
        circ(c, fx, fy, 1.2 + hash(f + 2) * 1.8); fill(c, 'rgba(240,248,255,' + (0.35 + hash(f) * 0.45) + ')');
      }
      c.restore();
    } else if (themeKey === 'dano') {
      // lotus pads near corners + pink petals floating
      for (var lp = 0; lp < 6; lp++) {
        var lx = lp < 3 ? 96 + lp * 28 : W - 96 - (lp - 3) * 28, ly = lp < 3 ? 922 : 922;
        ell(c, lx, ly, 15, 9); fill(c, 'rgba(38,110,80,0.85)');
        c.strokeStyle = 'rgba(90,180,120,0.5)'; c.lineWidth = 1.5; ell(c, lx, ly, 15, 9); c.stroke();
      }
      for (var f2 = 0; f2 < 26; f2++) {
        var px2 = (hash(f2 * 3.7) * W + t * 14 * (0.4 + hash(f2))) % W;
        var py2 = (hash(f2 * 8.3) * H + Math.sin(t * 0.9 + f2) * 16 + t * 12) % H;
        c.save(); c.translate(px2, py2); c.rotate(t * 0.6 + f2);
        ell(c, 0, 0, 3.4, 1.8); fill(c, rgba(th.petal, 0.75)); c.restore();
      }
    } else if (themeKey === 'daeboreum') {
      // embers rising + scorch ring
      for (var e2 = 0; e2 < 34; e2++) {
        var ex = hash(e2 * 3.3) * W;
        var ey = (H - ((t * (22 + hash(e2) * 30) + hash(e2 * 7.1) * H) % H));
        circ(c, ex + Math.sin(t * 2 + e2) * 10, ey, 1.3 + hash(e2 + 5) * 1.6);
        fill(c, rgba(th.petal, 0.45 + hash(e2) * 0.4));
      }
    } else {
      // chuseok: golden petals drifting
      for (var p1 = 0; p1 < 26; p1++) {
        var qx = (hash(p1 * 3.7) * W + Math.sin(t * 0.8 + p1) * 26 + t * 10) % W;
        var qy = (hash(p1 * 8.3) * H + t * (10 + hash(p1) * 10)) % H;
        c.save(); c.translate(qx, qy); c.rotate(t * 0.8 + p1);
        ell(c, 0, 0, 3.4, 1.8); fill(c, rgba(th.petal, 0.7)); c.restore();
      }
    }
  }

  // ==========================================================================
  //  2) 타이틀 배경 — 보름달 · 산 · 달밤 주막 실루엣
  // ==========================================================================
  function drawTitleBackdrop(c, W, H, t, opt) {
    opt = opt || {};
    var th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    t = t || 0;
    // sky
    c.fillStyle = lin(c, 0, 0, 0, H * 0.72, [[0, th.skyTop], [0.42, th.skyMid], [0.8, th.skyLow], [1, th.horizon]]);
    c.fillRect(0, 0, W, H);
    // stars
    for (var i = 0; i < 64; i++) {
      var sx = hash(i * 2.3) * W, sy = hash(i * 7.9) * H * 0.5;
      var tw = 0.35 + 0.45 * Math.abs(Math.sin(t * (0.6 + hash(i) * 1.6) + i));
      circ(c, sx, sy, 0.7 + hash(i + 3) * 1.1); fill(c, 'rgba(255,248,225,' + tw + ')');
    }
    // moon halo + moon
    var mx = W * 0.74, my = H * 0.185, mr = 60;
    c.fillStyle = rad(c, mx, my, mr * 0.6, mx, my, mr * 3.4, [[0, rgba(th.glow, 0.5)], [0.45, rgba(th.glow, 0.16)], [1, rgba(th.glow, 0)]]);
    circ(c, mx, my, mr * 3.4); c.fill();
    c.fillStyle = rad(c, mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr, [[0, '#fffdf2'], [0.65, th.moon], [1, mix(th.moon, th.glow, 0.55)]]);
    circ(c, mx, my, mr); c.fill();
    c.fillStyle = rgba('#b98a4a', 0.18);
    ell(c, mx - 18, my - 12, 15, 11); c.fill(); ell(c, mx + 20, my + 8, 20, 14); c.fill(); ell(c, mx - 4, my + 26, 11, 8); c.fill();
    // cloud ribbons drifting across the moon
    for (var cl = 0; cl < 4; cl++) {
      var cx = ((t * (7 + cl * 3) + cl * 130 + 40) % (W + 180)) - 90;
      var cy = H * 0.15 + cl * 26;
      c.fillStyle = 'rgba(255,235,210,0.10)';
      ell(c, cx, cy, 96 - cl * 12, 13); c.fill();
      ell(c, cx + 40, cy + 6, 70, 10); c.fill();
    }
    // distant mountains
    c.fillStyle = mix(th.skyMid, '#05061a', 0.55);
    poly(c, [[0, H * 0.60], [0, H * 0.50], [70, H * 0.42], [150, H * 0.50], [230, H * 0.38], [320, H * 0.49], [W, H * 0.43], [W, H * 0.60]]); c.fill();
    c.fillStyle = mix(th.skyTop, '#02030f', 0.5);
    poly(c, [[0, H * 0.60], [0, H * 0.55], [90, H * 0.50], [190, H * 0.56], [290, H * 0.48], [W, H * 0.55], [W, H * 0.60]]); c.fill();
    // hill + tavern silhouette (lower middle)
    var hy = H * 0.70;
    c.fillStyle = '#0a0b20';
    c.beginPath(); c.moveTo(0, H); c.lineTo(0, hy + 42);
    c.quadraticCurveTo(W * 0.5, hy - 46, W, hy + 40); c.lineTo(W, H); c.closePath(); c.fill();
    // tavern silhouette
    c.save();
    c.translate(W * 0.5, hy + 16);
    var tw0 = 250;
    // roof
    c.fillStyle = '#0c0e28';
    c.beginPath();
    c.moveTo(-tw0 * 0.56, -26);
    c.quadraticCurveTo(-tw0 * 0.30, -92, 0, -104);
    c.quadraticCurveTo(tw0 * 0.30, -92, tw0 * 0.56, -26);
    c.quadraticCurveTo(tw0 * 0.40, -34, tw0 * 0.30, -30);
    c.lineTo(-tw0 * 0.30, -30);
    c.quadraticCurveTo(-tw0 * 0.40, -34, -tw0 * 0.56, -26);
    c.closePath(); c.fill();
    // eave ridge highlight
    c.strokeStyle = rgba(th.glow, 0.4); c.lineWidth = 2;
    c.beginPath(); c.moveTo(-tw0 * 0.52, -30); c.quadraticCurveTo(-tw0 * 0.30, -88, 0, -99); c.quadraticCurveTo(tw0 * 0.30, -88, tw0 * 0.52, -30); c.stroke();
    // body
    c.fillStyle = '#12132e'; c.fillRect(-tw0 * 0.36, -26, tw0 * 0.72, 58);
    // glowing paper doors
    for (var d = 0; d < 4; d++) {
      var dx = -tw0 * 0.30 + d * (tw0 * 0.19);
      c.fillStyle = lin(c, 0, -22, 0, 24, [[0, 'rgba(255,214,130,0.92)'], [1, 'rgba(255,140,60,0.82)']]);
      rr(c, dx, -18, tw0 * 0.14, 36, 2); c.fill();
      c.strokeStyle = 'rgba(60,30,20,0.7)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(dx + tw0 * 0.07, -18); c.lineTo(dx + tw0 * 0.07, 18); c.moveTo(dx, -2); c.lineTo(dx + tw0 * 0.14, -2); c.stroke();
    }
    // pillars
    c.fillStyle = '#1c1226';
    for (var pl = 0; pl <= 4; pl++) c.fillRect(-tw0 * 0.36 + pl * tw0 * 0.18 - 4, -26, 8, 58);
    // sign
    c.fillStyle = '#2a1818'; rr(c, -34, -24, 68, 18, 4); c.fill();
    c.strokeStyle = rgba(th.accent, 0.7); c.lineWidth = 1.5; rr(c, -34, -24, 68, 18, 4); c.stroke();
    txt(c, '달밤 주막', 0, -14.5, 11, th.kingTrim, 'center', 900);
    // hanging red lanterns at eaves
    for (var hl = 0; hl < 2; hl++) {
      var hx = hl === 0 ? -tw0 * 0.44 : tw0 * 0.44;
      var sw = Math.sin(t * 1.4 + hl * 1.7) * 4;
      c.strokeStyle = '#2a1a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(hx, -30); c.lineTo(hx + sw, -12); c.stroke();
      c.fillStyle = rad(c, hx + sw, -4, 1, hx + sw, -4, 22, [[0, 'rgba(255,170,90,0.9)'], [1, 'rgba(255,120,60,0.35)']]);
      ell(c, hx + sw, -4, 18, 20); c.fill();
      ell(c, hx + sw, -4, 8, 10); fill(c, th.lantern);
      c.fillStyle = th.lanternHi; c.fillRect(hx + sw - 5, -15, 10, 3); c.fillRect(hx + sw - 5, 6, 10, 3);
    }
    c.restore();
    // lantern string across the sky (swaying)
    c.strokeStyle = 'rgba(20,16,40,0.9)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, H * 0.48); c.quadraticCurveTo(W * 0.5, H * 0.54, W, H * 0.46); c.stroke();
    for (var ls = 0; ls < 9; ls++) {
      var u = (ls + 0.5) / 9;
      var lx2 = u * W;
      var ly2 = H * 0.48 + (1 - Math.pow(2 * u - 1, 2)) * H * 0.055;
      var sw2 = Math.sin(t * 1.6 + ls) * 3;
      c.strokeStyle = '#2a1a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(lx2, ly2); c.lineTo(lx2 + sw2, ly2 + 10); c.stroke();
      c.fillStyle = rad(c, lx2 + sw2, ly2 + 16, 1, lx2 + sw2, ly2 + 16, 14, [[0, 'rgba(255,180,100,0.85)'], [1, 'rgba(255,120,60,0.12)']]);
      circ(c, lx2 + sw2, ly2 + 16, 14); c.fill();
      ell(c, lx2 + sw2, ly2 + 16, 5.5, 7.5); fill(c, th.lantern);
      c.fillStyle = th.lanternHi; c.fillRect(lx2 + sw2 - 3.5, ly2 + 8, 7, 2);
    }
    // goblin eyes peeking from bushes at very bottom
    for (var g2 = 0; g2 < 3; g2++) {
      var gx2 = W * (0.14 + g2 * 0.34) + Math.sin(t * 0.7 + g2 * 2) * 10;
      var gy2 = H - 34 - g2 * 6;
      var blink = Math.sin(t * 1.1 + g2 * 2.3) > -0.82 ? 1 : 0.12;
      c.fillStyle = 'rgba(8,10,26,0.95)';
      ell(c, gx2, gy2 + 10, 30, 20); c.fill();
      c.fillStyle = 'rgba(255,224,102,' + (0.85 * blink) + ')';
      ell(c, gx2 - 8, gy2, 3.2, 4.2 * blink); c.fill(); ell(c, gx2 + 8, gy2, 3.2, 4.2 * blink); c.fill();
    }
    // fireflies
    for (var ff = 0; ff < 22; ff++) {
      var fx3 = (hash(ff * 5.3) * W + Math.sin(t * 0.7 + ff) * 30) % W;
      var fy3 = H * 0.45 + hash(ff * 3.1) * H * 0.45 + Math.cos(t * 0.9 + ff * 1.3) * 18;
      var fa = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.7 + ff));
      c.fillStyle = rad(c, fx3, fy3, 0, fx3, fy3, 9, [[0, rgba(th.aura2, fa)], [1, rgba(th.aura2, 0)]]);
      circ(c, fx3, fy3, 9); c.fill();
      circ(c, fx3, fy3, 1.4); fill(c, rgba('#fff8dc', fa + 0.2));
    }
    // bottom dark fade
    c.fillStyle = lin(c, 0, H * 0.72, 0, H, [[0, 'rgba(6,7,22,0)'], [0.55, 'rgba(6,7,22,0.72)'], [1, 'rgba(5,6,18,0.96)']]);
    c.fillRect(0, H * 0.72, W, H * 0.28);
  }

  // ==========================================================================
  //  3) 주인공 — 월하 무사
  //     opt: { state:'idle'|'run'|'atk1'|'atk2'|'atk3'|'dodge'|'hurt'|'win', t, face:1|-1, flash, roll }
  // ==========================================================================
  function drawWarriorSword(c, len, glowCol) {
    // hand at (0,0), blade extends +x
    c.save();
    // glow
    c.shadowColor = glowCol; c.shadowBlur = 10;
    poly(c, [[4, -2.6], [len * 0.78, -3.6], [len, -1.2], [len * 0.86, 1.2], [4, 2.6]]);
    c.fillStyle = lin(c, 4, 0, len, 0, [[0, '#9fdfff'], [0.45, '#e9fbff'], [1, '#ffffff']]); c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(90,170,220,0.75)'; c.lineWidth = 1; c.stroke();
    // blade fuller line
    c.beginPath(); c.moveTo(8, 0); c.lineTo(len * 0.8, 0); c.strokeStyle = 'rgba(120,190,230,0.7)'; c.lineWidth = 0.8; c.stroke();
    // guard
    c.fillStyle = '#e8b84a'; rr(c, 0, -6, 4.5, 12, 1.5); c.fill();
    // hilt
    c.fillStyle = '#2a2040'; rr(c, -10, -2.4, 11, 4.8, 2); c.fill();
    c.fillStyle = '#d83a3a'; circ(c, -10.5, 0, 2.2); c.fill();
    c.restore();
  }

  function drawWarrior(c, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, st = opt.state || 'idle', face = opt.face >= 0 ? 1 : -1, k = size / 100;
    // ground shadow
    c.save(); c.translate(x, y); c.scale(1, 0.36); circ(c, 0, 0, size * 0.36); fill(c, 'rgba(4,5,18,0.46)'); c.restore();

    // dodge roll — tucked spin
    if (st === 'dodge') {
      c.save(); c.translate(x, y - size * 0.30); c.rotate((opt.roll || 0) * face); c.scale(face * k, k);
      // robe ball
      ell(c, 0, 0, 17, 17); fill(c, '#f2ecdd');
      ell(c, -4, -3, 11, 10); fill(c, '#cfc7b2');
      c.strokeStyle = '#2c3f78'; c.lineWidth = 2.5; circ(c, 0, 0, 17); c.stroke();
      // sash
      c.strokeStyle = '#d83a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(-15, 4); c.lineTo(15, -4); c.stroke();
      // head peeking
      circ(c, 8, -8, 8.5); fill(c, '#ffe2c4');
      c.fillStyle = '#1c1a2a'; c.beginPath(); c.arc(8, -10, 8.5, Math.PI, 0); c.fill();
      c.fillStyle = '#d83a3a'; rr(c, 1, -16, 14, 3, 1.5); c.fill();
      // sword tucked along body
      c.save(); c.translate(-14, 12); c.rotate(-0.7); drawWarriorSword(c, 34, '#8fe4ff'); c.restore();
      c.restore();
      flashOver(c, opt.flash, x, y - size * 0.3, size * 0.42);
      return;
    }

    c.save();
    c.translate(x, y);
    c.scale(k * face, k);

    var bob = st === 'run' ? Math.abs(Math.sin(t * 11)) * 2.4 : Math.sin(t * 2.6) * 1.1;
    var lean = 0, lunge = 0, swordA = -0.95, armY = -48;
    if (st === 'run') { lean = 0.14; swordA = -1.95; }
    else if (st === 'atk1') { lean = 0.26; lunge = 7; swordA = -0.06; armY = -52; }
    else if (st === 'atk2') { lean = 0.16; lunge = 5; swordA = 0.62; armY = -50; }
    else if (st === 'atk3') { lean = -0.04; lunge = 2; swordA = 0.12; armY = -56; }
    else if (st === 'hurt') { lean = -0.22; swordA = -1.4; }
    else if (st === 'win') { swordA = -2.5; armY = -58; }

    c.translate(0, -bob);

    // --- back arm (left) ---
    c.save(); c.translate(-13, -66); c.rotate(lean - 0.35 + (st === 'run' ? Math.sin(t * 11) * 0.5 : 0));
    ell(c, -2, 15, 6.5, 15); fill(c, '#dcd4bf');
    circ(c, -3, 31, 4.6); fill(c, '#ffd9b8');
    c.restore();

    // --- legs ---
    var swing = st === 'run' ? Math.sin(t * 11) * 0.55 : 0;
    drawLeg(c, -8, -32, swing, '#232a52', '#e8cfa0');
    drawLeg(c, 6, -32, -swing, '#1d2448', '#e8cfa0');

    // --- robe body ---
    c.save();
    c.rotate(lean);
    // hem/back panel
    poly(c, [[-17, -62], [17, -62], [22, -24], [-22, -24]]);
    c.fillStyle = lin(c, 0, -62, 0, -24, [[0, '#f6f1e4'], [1, '#d8d0bb']]); c.fill();
    // front panels split
    c.strokeStyle = 'rgba(120,110,90,0.55)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(2, -48); c.lineTo(6, -24); c.stroke();
    // cyan hem trim
    c.strokeStyle = '#4fd1c5'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(-22, -24); c.lineTo(22, -24); c.stroke();
    // collar (indigo V)
    poly(c, [[-9, -68], [0, -52], [9, -68], [5, -68], [0, -59], [-5, -68]]); fill(c, '#2c3f78');
    // red sash
    c.fillStyle = '#d83a3a'; rr(c, -17, -50, 34, 6, 2.5); c.fill();
    c.fillStyle = '#b02a2a'; rr(c, 8, -48, 6, 14, 2); c.fill();
    c.restore();

    // --- head ---
    c.save(); c.rotate(lean * 0.5);
    // neck
    c.fillStyle = '#ffd9b8'; rr(c, -4, -76, 8, 8, 2); c.fill();
    // face
    circ(c, 0, -84, 12.6); fill(c, '#ffe2c4');
    // ear
    circ(c, -12, -84, 3); fill(c, '#ffd2ac');
    // hair back + top
    c.fillStyle = '#1e1c2e';
    c.beginPath(); c.arc(0, -86, 13.2, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(12, -82); c.lineTo(-12, -82); c.closePath(); c.fill();
    // topknot
    circ(c, 0, -101, 5.4); fill(c, '#1e1c2e');
    c.fillStyle = '#d83a3a'; rr(c, -6, -100, 12, 3, 1.5); c.fill();
    // headband (망건)
    c.strokeStyle = '#d83a3a'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, -89, 12.6, Math.PI * 1.06, Math.PI * 1.94); c.stroke();
    // eyes
    c.fillStyle = '#1a1830';
    ell(c, -4.8, -85, 1.7, 2.2); c.fill(); ell(c, 4.8, -85, 1.7, 2.2); c.fill();
    c.strokeStyle = '#1a1830'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-8.4, -89.8); c.lineTo(-2.6, -88.2); c.stroke();
    c.beginPath(); c.moveTo(8.4, -89.8); c.lineTo(2.6, -88.2); c.stroke();
    // mouth
    c.strokeStyle = '#9a5a4a'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, -79, 3, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.restore();

    // --- front arm + sword ---
    c.save();
    c.translate(12, armY);
    // sleeve
    c.save(); c.rotate(swordA * 0.55 - 0.2);
    ell(c, 3, 8, 7, 14); fill(c, '#f6f1e4');
    c.restore();
    // hand + sword
    c.translate(9, 10);
    c.rotate(swordA);
    drawWarriorSword(c, 46, '#8fe4ff');
    c.restore();

    c.restore();
    flashOver(c, opt.flash, x, y - size * 0.5, size * 0.46);
  }

  function drawLeg(c, hx, hy, swing, col, sandal) {
    c.save(); c.translate(hx, hy); c.rotate(swing);
    rr(c, -4.2, 0, 8.4, 28, 4); fill(c, col);
    // sandal
    ell(c, 0, 30, 6.2, 3.4); fill(c, sandal);
    c.strokeStyle = '#8a6a4a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-4, 29); c.lineTo(4, 29); c.stroke();
    c.restore();
  }

  // ==========================================================================
  //  4) 도깨비 4종
  //     opt: { t, state:'run'|'windup'|'strike'|'throw'|'fuse'|'stun'|'idle', face, flash, fuse:0..1 }
  // ==========================================================================
  var GOB_PAL = {
    hat:      { skin: '#6fae7a', skinDark: '#3f7a58', belly: '#b6dfa2', cloth: '#4a3570', eye: '#ffe066', horn: '#f2e6c8' },
    club:     { skin: '#c9554a', skinDark: '#8c2f30', belly: '#f0a58a', cloth: '#e08a2e', eye: '#fff0a0', horn: '#f2e6c8' },
    buckwheat:{ skin: '#7fc9b4', skinDark: '#3f8a80', belly: '#c8f0e0', cloth: '#b08a4a', eye: '#fff6b0', horn: '#e8dcc0' },
    fire:     { skin: '#3d2c42', skinDark: '#241a2c', belly: '#ff8a3a', cloth: '#1c1622', eye: '#ff6a3a', horn: '#b0866a' }
  };

  function drawGoblin(c, kind, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, st = opt.state || 'run', face = opt.face >= 0 ? 1 : -1, k = size / 100;
    var P = GOB_PAL[kind] || GOB_PAL.hat;
    // shadow
    c.save(); c.translate(x, y); c.scale(1, 0.36); circ(c, 0, 0, size * 0.40); fill(c, 'rgba(4,5,18,0.44)'); c.restore();

    c.save();
    c.translate(x, y);
    c.scale(k * face, k);

    var run = st === 'run' || st === 'idle';
    var bob = Math.abs(Math.sin(t * 9 + x * 0.05)) * (st === 'run' ? 3.2 : 1.4);
    var tilt = st === 'stun' ? Math.sin(t * 5) * 0.22 : (st === 'windup' || st === 'fuse' ? -0.10 : (st === 'strike' ? 0.22 : (st === 'run' ? 0.08 : 0)));
    c.translate(0, -bob);
    c.rotate(tilt);

    // ----- feet -----
    var sw = st === 'run' ? Math.sin(t * 9 + x * 0.05) * 5 : 0;
    ell(c, -11 + sw, -3, 9, 5.5); fill(c, P.skinDark);
    ell(c, 11 - sw, -3, 9, 5.5); fill(c, P.skinDark);

    // ----- body -----
    var bodyR = kind === 'fire' ? 27 : (kind === 'club' ? 25 : 23);
    ell(c, 0, -34, bodyR, 27);
    c.fillStyle = lin(c, 0, -60, 0, -8, [[0, P.skin], [1, P.skinDark]]); c.fill();
    // belly
    ell(c, 2, -26, bodyR * 0.62, 16); fill(c, kind === 'fire' ? 'rgba(255,138,58,0.35)' : rgba(P.belly, 0.85));

    // ----- outfit per kind -----
    if (kind === 'hat') {
      // purple vest
      c.save();
      poly(c, [[-18, -52], [-9, -54], [-6, -18], [-17, -20]]); fill(c, P.cloth);
      poly(c, [[18, -52], [9, -54], [6, -18], [17, -20]]); fill(c, P.cloth);
      c.restore();
      // evaluate sash
      c.strokeStyle = '#ffe066'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, -24); c.lineTo(16, -22); c.stroke();
    } else if (kind === 'club') {
      // tiger-skin sash across body
      c.save();
      c.beginPath(); c.moveTo(-20, -52); c.quadraticCurveTo(0, -44, 22, -20); c.lineTo(14, -12); c.quadraticCurveTo(-4, -32, -24, -42); c.closePath();
      fill(c, '#f0a030'); c.clip();
      c.strokeStyle = '#2a1a1a'; c.lineWidth = 3.4;
      for (var s = 0; s < 5; s++) { c.beginPath(); c.moveTo(-24 + s * 12, -54); c.lineTo(-14 + s * 12, -8); c.stroke(); }
      c.restore();
    } else if (kind === 'buckwheat') {
      // buckwheat sack on back
      ell(c, -18, -42, 17, 20); fill(c, '#c8b082');
      c.strokeStyle = '#8a7248'; c.lineWidth = 2; ell(c, -18, -42, 17, 20); c.stroke();
      c.fillStyle = '#8a7248'; rr(c, -24, -62, 12, 5, 2); c.fill();
      // grain dots
      c.fillStyle = 'rgba(120,96,56,0.6)';
      for (var g = 0; g < 6; g++) { circ(c, -26 + (g % 3) * 8, -50 + Math.floor(g / 3) * 12, 1.6); c.fill(); }
      // straw raincoat collar
      c.strokeStyle = '#d9b36c'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-16, -56); c.lineTo(16, -56); c.stroke();
    } else if (kind === 'fire') {
      // ember cracks
      c.save();
      c.strokeStyle = '#ff8a3a'; c.lineWidth = 2.4; c.shadowColor = '#ff7a2a'; c.shadowBlur = 8 + (opt.fuse || 0) * 10;
      c.beginPath(); c.moveTo(-14, -48); c.lineTo(-6, -38); c.lineTo(-12, -28); c.lineTo(-4, -18); c.stroke();
      c.beginPath(); c.moveTo(10, -50); c.lineTo(16, -38); c.lineTo(10, -30); c.lineTo(18, -18); c.stroke();
      c.beginPath(); c.moveTo(-2, -56); c.lineTo(4, -46); c.lineTo(-2, -36); c.stroke();
      c.restore();
      // back cauldron
      c.save(); c.translate(-20, -54); c.rotate(-0.25);
      rr(c, -11, -8, 22, 18, 5); fill(c, '#1c1622');
      c.strokeStyle = '#5a4a5a'; c.lineWidth = 2; rr(c, -11, -8, 22, 18, 5); c.stroke();
      c.fillStyle = '#ff8a3a'; rr(c, -9, -11, 18, 5, 2.5); c.fill();
      // flames
      var fl = 1 + Math.sin(t * 16) * 0.18 + (opt.fuse || 0) * 0.5;
      poly(c, [[-7, -10], [-4, -20 * fl], [0, -14], [3, -24 * fl], [7, -10]]); fill(c, '#ffb347');
      poly(c, [[-3, -10], [0, -17 * fl], [3, -10]]); fill(c, '#fff0a0');
      c.restore();
    }

    // ----- arms -----
    var armL = -0.25 + (st === 'run' ? Math.sin(t * 9 + x) * 0.5 : 0);
    var armR = 0.25 - (st === 'run' ? Math.sin(t * 9 + x) * 0.5 : 0);
    if (st === 'throw') armR = -1.7;
    if (st === 'windup') armR = -2.1;
    if (st === 'strike') armR = 0.9;
    if (st === 'fuse' || st === 'stun') { armL = -0.9; armR = 0.9; }
    c.save(); c.translate(-bodyR * 0.86, -44); c.rotate(armL);
    ell(c, -6, 6, 7.5, 13); fill(c, P.skinDark); circ(c, -8, 18, 5); fill(c, P.skin);
    c.restore();

    // ----- head -----
    var hy = -70;
    // horns
    c.fillStyle = P.horn;
    c.beginPath(); c.moveTo(-12, hy - 14); c.quadraticCurveTo(-22, hy - 30, -14, hy - 40); c.quadraticCurveTo(-12, hy - 28, -4, hy - 18); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(12, hy - 14); c.quadraticCurveTo(22, hy - 30, 14, hy - 40); c.quadraticCurveTo(12, hy - 28, 4, hy - 18); c.closePath(); c.fill();
    if (kind === 'club') {
      c.fillStyle = '#e8dcc0';
      c.beginPath(); c.moveTo(-3, hy - 19); c.quadraticCurveTo(0, hy - 34, 5, hy - 19); c.closePath(); c.fill();
    }
    // ears
    poly(c, [[-20, hy - 2], [-33, hy - 12], [-21, hy + 6]]); fill(c, P.skinDark);
    poly(c, [[20, hy - 2], [33, hy - 12], [21, hy + 6]]); fill(c, P.skinDark);
    // head
    circ(c, 0, hy, 21);
    c.fillStyle = lin(c, 0, hy - 21, 0, hy + 21, [[0, mix(P.skin, '#ffffff', 0.12)], [1, P.skin]]); c.fill();
    // brow ridge
    c.fillStyle = rgba(P.skinDark, 0.8);
    ell(c, -9, hy - 8, 8, 3.4); c.fill(); ell(c, 9, hy - 8, 8, 3.4); c.fill();
    // eyes
    c.save(); c.shadowColor = P.eye; c.shadowBlur = 8;
    ell(c, -8.5, hy - 2, 4.2, 5); fill(c, P.eye);
    ell(c, 8.5, hy - 2, 4.2, 5); fill(c, P.eye);
    c.restore();
    c.fillStyle = '#1a1220';
    ell(c, -8.5, hy - 1.5, 1.4, 3.4); c.fill(); ell(c, 8.5, hy - 1.5, 1.4, 3.4); c.fill();
    // angry brows
    c.strokeStyle = '#1a1220'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-15, hy - 9); c.lineTo(-4, hy - 5.5); c.stroke();
    c.beginPath(); c.moveTo(15, hy - 9); c.lineTo(4, hy - 5.5); c.stroke();
    // nose
    circ(c, 0, hy + 6, 3.2); fill(c, P.skinDark);
    // mouth with fangs
    var open = st === 'strike' || st === 'fuse' ? 1 : 0.35;
    c.beginPath(); c.arc(0, hy + 9, 11, 0.08 * Math.PI, 0.92 * Math.PI); c.strokeStyle = '#2a1220'; c.lineWidth = 2.4; c.stroke();
    if (open > 0.5) { ell(c, 0, hy + 14, 8, 4); fill(c, '#4a1420'); }
    c.fillStyle = '#fff6e0';
    poly(c, [[-7, hy + 11], [-4, hy + 18], [-1, hy + 11]]); c.fill();
    poly(c, [[1, hy + 11], [4, hy + 18], [7, hy + 11]]); c.fill();

    // ----- kind-specific head gear -----
    if (kind === 'hat') {
      // 감투 (black cap)
      c.save();
      c.beginPath(); c.ellipse(0, hy - 12, 20, 7, 0, 0, TAU); fill(c, '#1c1a2e');
      c.beginPath(); c.moveTo(-15, hy - 14); c.quadraticCurveTo(-14, hy - 42, 0, hy - 42); c.quadraticCurveTo(14, hy - 42, 15, hy - 14); c.closePath();
      c.fillStyle = lin(c, 0, hy - 42, 0, hy - 12, [[0, '#3a3458'], [1, '#1c1a2e']]); c.fill();
      c.strokeStyle = '#ffd166'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-14.5, hy - 19); c.lineTo(14.5, hy - 19); c.stroke();
      c.fillStyle = '#ffd166'; circ(c, 0, hy - 30, 3.2); c.fill();
      c.fillStyle = '#d83a3a'; c.beginPath(); c.moveTo(11, hy - 40); c.lineTo(19, hy - 30); c.lineTo(12, hy - 28); c.closePath(); c.fill();
      c.restore();
    } else if (kind === 'buckwheat') {
      // 삿갓 (wide straw hat)
      c.save();
      poly(c, [[-34, hy - 12], [0, hy - 40], [34, hy - 12], [0, hy - 6]]); fill(c, '#d9b36c');
      c.strokeStyle = '#9a7440'; c.lineWidth = 1.6;
      for (var w = -2; w <= 2; w++) { c.beginPath(); c.moveTo(w * 3, hy - 38); c.lineTo(w * 11, hy - 9); c.stroke(); }
      c.beginPath(); c.moveTo(-30, hy - 12); c.lineTo(30, hy - 12); c.stroke();
      c.restore();
    } else if (kind === 'club') {
      // headband
      c.strokeStyle = '#f2e6c8'; c.lineWidth = 3; c.beginPath(); c.arc(0, hy - 6, 19, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      // gem
      circ(c, 0, hy - 18, 4); fill(c, '#ffd166');
    } else if (kind === 'fire') {
      // ash marks + top flames
      c.fillStyle = '#ffb347';
      poly(c, [[-8, hy - 20], [-4, hy - 32], [0, hy - 24], [4, hy - 34], [8, hy - 20]]); c.fill();
    }

    // ----- right arm + weapon/item -----
    c.save(); c.translate(bodyR * 0.86, -44); c.rotate(armR);
    ell(c, 6, 6, 7.5, 13); fill(c, P.skinDark); circ(c, 8, 18, 5); fill(c, P.skin);
    if (kind === 'club') {
      // 방망이
      c.save(); c.translate(8, 18); c.rotate(-0.5);
      rr(c, -3, -4, 34, 7, 3); fill(c, '#8a5a36');
      c.translate(34, 0);
      rr(c, -4, -11, 34, 22, 10); fill(c, '#9b6b3f');
      c.strokeStyle = '#4a3a2a'; c.lineWidth = 2; rr(c, -4, -11, 34, 22, 10); c.stroke();
      c.fillStyle = '#cfd3dc';
      for (var st2 = 0; st2 < 3; st2++) { circ(c, 4 + st2 * 10, -11, 2.6); c.fill(); circ(c, 4 + st2 * 10, 11, 2.6); c.fill(); }
      c.fillStyle = '#5a5a6a'; rr(c, 0, -11, 5, 22, 2); c.fill(); rr(c, 20, -11, 5, 22, 2); c.fill();
      c.restore();
    } else if (kind === 'buckwheat') {
      // 메밀떡
      c.save(); c.translate(8, 20);
      if (st === 'throw') { circ(c, 0, -6, 7.5); fill(c, '#f5f0e0'); c.strokeStyle = '#c8b890'; c.lineWidth = 1.6; circ(c, 0, -6, 7.5); c.stroke(); circ(c, 0, -6, 2.4); fill(c, '#d83a3a'); }
      c.restore();
    }
    c.restore();

    // ----- stun stars -----
    if (st === 'stun') {
      for (var s2 = 0; s2 < 3; s2++) {
        var a = t * 7 + s2 * TAU / 3;
        star5(c, Math.cos(a) * 16, hy - 30 + Math.sin(a) * 5, 4.2, '#ffe066');
      }
    }
    // fuse glow
    if (st === 'fuse') {
      var fu = opt.fuse || 0.5;
      c.fillStyle = rad(c, 0, -34, 4, 0, -34, 46, [[0, 'rgba(255,160,60,' + (0.45 + fu * 0.4) + ')'], [1, 'rgba(255,120,40,0)']]);
      circ(c, 0, -34, 46); c.fill();
    }
    c.restore();
    flashOver(c, opt.flash, x, y - size * 0.42, size * 0.44);
  }

  function star5(c, x, y, r, col) {
    c.save(); c.translate(x, y); c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r;
      if (i === 0) c.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); else c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2);
    }
    c.closePath(); fill(c, col); c.restore();
  }

  // ==========================================================================
  //  5) 도깨비 왕 — 3페이즈 보스
  //     opt: { t, state:'idle'|'walk'|'slamWind'|'slam'|'spin'|'summon'|'charge'|'roar'|'hurt', face,
  //            phase:1..3, wind:0..1, spin:angle, theme:'chuseok'.., flash }
  // ==========================================================================
  function drawGoblinKing(c, x, y, size, opt) {
    opt = opt || {};
    var t = opt.t || 0, st = opt.state || 'idle', face = opt.face >= 0 ? 1 : -1, k = size / 100;
    var th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    var phase = opt.phase || 1;
    var skin = th.kingSkin, cape = th.kingCape, trim = th.kingTrim, glowC = th.kingGlow;

    // shadow
    c.save(); c.translate(x, y); c.scale(1, 0.34); circ(c, 0, 0, size * 0.56); fill(c, 'rgba(3,4,16,0.55)'); c.restore();
    // aura
    if (phase >= 2) {
      c.save(); c.translate(x, y - size * 0.40);
      var ar = size * (0.72 + 0.05 * Math.sin(t * 5));
      c.fillStyle = rad(c, 0, 0, ar * 0.3, 0, 0, ar, [[0, rgba(glowC, 0.26 + phase * 0.06)], [1, rgba(glowC, 0)]]);
      circ(c, 0, 0, ar); c.fill();
      c.restore();
    }

    c.save();
    c.translate(x, y);
    c.scale(k * face, k);

    var bob = st === 'walk' || st === 'idle' ? Math.sin(t * 2.2) * 1.6 : 0;
    var lean = st === 'charge' ? 0.30 : (st === 'slamWind' ? -0.10 : (st === 'slam' ? 0.20 : (st === 'roar' ? -0.16 : (st === 'hurt' ? -0.2 : 0))));
    c.translate(0, -bob);

    // ===== tiger-skin cape (behind) =====
    c.save();
    c.translate(-6, -62);
    var flap = Math.sin(t * 3.1) * 4 + (st === 'charge' ? -14 : 0);
    c.beginPath();
    c.moveTo(-30, 0); c.quadraticCurveTo(-66 + flap, 24, -58 + flap, 64);
    c.lineTo(48, 64); c.quadraticCurveTo(58, 26, 32, 0); c.closePath();
    c.fillStyle = lin(c, 0, 0, 0, 64, [[0, cape], [1, mix(cape, '#1a0e18', 0.5)]]); c.fill();
    c.save(); c.clip();
    c.strokeStyle = 'rgba(20,12,20,0.8)'; c.lineWidth = 4.2;
    for (var cs = 0; cs < 7; cs++) { c.beginPath(); c.moveTo(-70 + cs * 20, -4); c.lineTo(-56 + cs * 20, 70); c.stroke(); }
    c.restore();
    c.strokeStyle = trim; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-58 + flap, 64); c.lineTo(48, 64); c.stroke();
    c.restore();

    c.rotate(lean);

    // ===== legs =====
    ell(c, -18, -4, 16, 9); fill(c, mix(skin, '#000000', 0.35));
    ell(c, 18, -4, 16, 9); fill(c, mix(skin, '#000000', 0.35));

    // ===== body =====
    ell(c, 0, -40, 36, 38);
    c.fillStyle = lin(c, 0, -78, 0, -2, [[0, mix(skin, '#ffffff', 0.16)], [1, mix(skin, '#000000', 0.30)]]); c.fill();
    // belly armor plates
    ell(c, 0, -34, 22, 22); fill(c, mix(skin, '#000000', 0.18));
    c.strokeStyle = trim; c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, -34, 15, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke();
    c.beginPath(); c.arc(0, -38, 15, 1.1 * Math.PI, 1.9 * Math.PI); c.stroke();
    // chest emblem (도깨비 문양)
    circ(c, 0, -60, 11); fill(c, mix(trim, '#000000', 0.15));
    circ(c, 0, -60, 7); fill(c, glowC);
    circ(c, 0, -60, 3); fill(c, '#2a1020');

    // ===== shoulder pauldrons =====
    for (var sp = -1; sp <= 1; sp += 2) {
      c.save(); c.translate(sp * 36, -66);
      ell(c, 0, 0, 18, 15); fill(c, '#3a3048');
      c.strokeStyle = trim; c.lineWidth = 2.4; ell(c, 0, 0, 18, 15); c.stroke();
      // spikes
      poly(c, [[sp * 8, -10], [sp * 22, -28], [sp * 14, -4]]); fill(c, trim);
      poly(c, [[sp * 16, -6], [sp * 32, -16], [sp * 20, 4]]); fill(c, trim);
      c.restore();
    }

    // ===== head =====
    var hy = -90;
    // mane (dark flame hair)
    c.fillStyle = mix(skin, '#1a1020', 0.55);
    for (var m = 0; m < 9; m++) {
      var ma = Math.PI * (1.08 + m * 0.105);
      poly(c, [[Math.cos(ma) * 26, hy + Math.sin(ma) * 26], [Math.cos(ma) * 44, hy + Math.sin(ma) * 44 - 4], [Math.cos(ma + 0.09) * 26, hy + Math.sin(ma + 0.09) * 26]]); c.fill();
    }
    // ears
    poly(c, [[-24, hy - 2], [-42, hy - 16], [-26, hy + 10]]); fill(c, mix(skin, '#000', 0.25));
    poly(c, [[24, hy - 2], [42, hy - 16], [26, hy + 10]]); fill(c, mix(skin, '#000', 0.25));
    // horns (big curved)
    c.fillStyle = '#efe2c4';
    c.beginPath(); c.moveTo(-16, hy - 18); c.quadraticCurveTo(-46, hy - 44, -30, hy - 64); c.quadraticCurveTo(-30, hy - 40, -2, hy - 20); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(16, hy - 18); c.quadraticCurveTo(46, hy - 44, 30, hy - 64); c.quadraticCurveTo(30, hy - 40, 2, hy - 20); c.closePath(); c.fill();
    c.strokeStyle = trim; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-35, hy - 37); c.lineTo(-24, hy - 34); c.stroke();
    c.beginPath(); c.moveTo(35, hy - 37); c.lineTo(24, hy - 34); c.stroke();
    // head
    circ(c, 0, hy, 25);
    c.fillStyle = lin(c, 0, hy - 25, 0, hy + 25, [[0, mix(skin, '#ffffff', 0.18)], [1, skin]]); c.fill();
    // crown
    c.save();
    c.fillStyle = trim;
    poly(c, [[-20, hy - 20], [-22, hy - 36], [-12, hy - 26], [-6, hy - 40], [0, hy - 27], [6, hy - 40], [12, hy - 26], [22, hy - 36], [20, hy - 20]]); c.fill();
    c.strokeStyle = mix(trim, '#000', 0.35); c.lineWidth = 1.6; c.stroke();
    circ(c, 0, hy - 25, 3.4); fill(c, glowC);
    circ(c, -13, hy - 24, 2.4); fill(c, glowC);
    circ(c, 13, hy - 24, 2.4); fill(c, glowC);
    c.restore();
    // brow
    c.strokeStyle = '#1a0e1c'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-19, hy - 7); c.lineTo(-5, hy - 1); c.stroke();
    c.beginPath(); c.moveTo(19, hy - 7); c.lineTo(5, hy - 1); c.stroke();
    // eyes
    c.save(); c.shadowColor = glowC; c.shadowBlur = 14;
    ell(c, -10, hy + 1, 5.4, 6.2); fill(c, glowC);
    ell(c, 10, hy + 1, 5.4, 6.2); fill(c, glowC);
    c.restore();
    c.fillStyle = '#1a0e1c';
    ell(c, -10, hy + 1.5, 1.8, 4.4); c.fill(); ell(c, 10, hy + 1.5, 1.8, 4.4); c.fill();
    // nose
    ell(c, 0, hy + 10, 4.4, 4); fill(c, mix(skin, '#000', 0.3));
    // mouth + tusks
    var mo = st === 'roar' ? 1 : (st === 'slamWind' || st === 'summon' ? 0.75 : 0.35);
    c.beginPath(); c.arc(0, hy + 13, 13, 0.06 * Math.PI, 0.94 * Math.PI); c.strokeStyle = '#1e0c18'; c.lineWidth = 3; c.stroke();
    if (mo > 0.5) { ell(c, 0, hy + 19, 9, 5); fill(c, '#4a1020'); }
    c.fillStyle = '#fff6e0';
    poly(c, [[-11, hy + 14], [-8, hy + 24], [-4, hy + 15]]); c.fill();
    poly(c, [[4, hy + 15], [8, hy + 24], [11, hy + 14]]); c.fill();
    // scar glow in phase 3
    if (phase >= 3) {
      c.strokeStyle = rgba(glowC, 0.85); c.lineWidth = 2; c.shadowColor = glowC; c.shadowBlur = 8;
      c.beginPath(); c.moveTo(-16, hy - 14); c.lineTo(-10, hy - 2); c.lineTo(-16, hy + 8); c.stroke();
      c.shadowBlur = 0;
    }

    // ===== arms + mace =====
    // left arm (free hand)
    var armL = -0.4;
    if (st === 'summon') armL = -2.3;
    if (st === 'roar') armL = -1.5;
    if (st === 'spin') armL = -1.2;
    c.save(); c.translate(-34, -58); c.rotate(armL);
    ell(c, -4, 18, 10, 22); fill(c, mix(skin, '#000', 0.25));
    circ(c, -6, 40, 8); fill(c, skin);
    // claws
    c.fillStyle = '#f2e6c8';
    poly(c, [[-13, 44], [-16, 52], [-9, 47]]); c.fill();
    poly(c, [[-5, 46], [-5, 54], [0, 47]]); c.fill();
    c.restore();

    // right arm + giant mace
    var armR = -0.4, mace = -1.15;
    if (st === 'idle' || st === 'walk') { armR = -0.45; mace = -1.15; }
    else if (st === 'slamWind') { armR = -2.05; mace = -2.5; }
    else if (st === 'slam') { armR = 0.55; mace = 0.75; }
    else if (st === 'spin') { armR = -1.5; mace = 0.0; }
    else if (st === 'summon') { armR = -2.3; mace = -2.7; }
    else if (st === 'charge') { armR = 0.2; mace = 0.18; }
    else if (st === 'roar') { armR = -1.5; mace = -2.2; }
    else if (st === 'hurt') { armR = -0.1; mace = -0.5; }
    c.save(); c.translate(34, -58); c.rotate(armR);
    ell(c, 4, 18, 10, 22); fill(c, mix(skin, '#000', 0.25));
    circ(c, 6, 40, 8.5); fill(c, skin);
    c.translate(6, 40);
    c.rotate(mace + (st === 'spin' ? (opt.spin || 0) : 0));
    // handle
    rr(c, -8, -5, 62, 10, 4); fill(c, '#6a4028');
    c.strokeStyle = '#2a1a14'; c.lineWidth = 2; rr(c, -8, -5, 62, 10, 4); c.stroke();
    // mace head (massive iron-bound club)
    c.save(); c.translate(66, 0);
    rr(c, -10, -24, 54, 48, 16);
    c.fillStyle = lin(c, 0, -24, 0, 24, [[0, '#8a5a3a'], [0.5, '#5e3a26'], [1, '#3a2218']]); c.fill();
    c.strokeStyle = '#1e120c'; c.lineWidth = 3; rr(c, -10, -24, 54, 48, 16); c.stroke();
    // iron bands
    c.fillStyle = '#4a4a5e'; rr(c, 2, -24, 9, 48, 3); c.fill(); rr(c, 24, -24, 9, 48, 3); c.fill();
    c.strokeStyle = trim; c.lineWidth = 2; c.beginPath(); c.moveTo(2, -24); c.lineTo(2, 24); c.moveTo(24, -24); c.lineTo(24, 24); c.stroke();
    // studs
    c.fillStyle = '#d8d4c8';
    for (var sd = 0; sd < 4; sd++) {
      poly(c, [[6 + sd * 12, -24], [10 + sd * 12, -36], [14 + sd * 12, -24]]); c.fill();
      poly(c, [[6 + sd * 12, 24], [10 + sd * 12, 36], [14 + sd * 12, 24]]); c.fill();
    }
    // glowing rune when winding up
    if (st === 'slamWind' || st === 'slam') {
      var wv = opt.wind == null ? 0.5 : opt.wind;
      c.save(); c.shadowColor = glowC; c.shadowBlur = 18;
      c.fillStyle = rgba(glowC, 0.5 + wv * 0.5);
      circ(c, 18, 0, 6 + wv * 4); c.fill();
      c.restore();
    }
    c.restore();
    c.restore();

    // hurt flash
    if (opt.flash) {
      c.save(); c.globalAlpha = Math.min(0.55, opt.flash); circ(c, 0, -50, 56); fill(c, '#fff1e0'); c.restore();
    }
    c.restore();
  }

  // ==========================================================================
  //  6) 소품 — 달밤 주막 · 홍등 · 장구 · 잔칫상 · 등불 · 부적 · 나무 · 화로
  // ==========================================================================
  function drawTavern(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    c.save();
    c.translate(x, y);
    var k = w / 100;
    c.scale(k, k);
    // shadow under platform
    ell(c, 0, 4, 58, 10); fill(c, 'rgba(3,4,16,0.5)');
    // stone platform (기단)
    rr(c, -58, 6, 116, 12, 3); fill(c, '#3a3f63');
    c.strokeStyle = '#232848'; c.lineWidth = 2; rr(c, -58, 6, 116, 12, 3); c.stroke();
    // walls (paper doors glow)
    c.fillStyle = '#231826'; c.fillRect(-48, -46, 96, 52);
    for (var d = 0; d < 4; d++) {
      var dx = -43 + d * 22;
      c.fillStyle = lin(c, 0, -40, 0, -2, [[0, rgba(th.lanternHi, 0.95)], [1, rgba(th.lantern, 0.86)]]);
      rr(c, dx, -40, 18, 40, 2); c.fill();
      c.strokeStyle = 'rgba(50,26,20,0.8)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(dx + 9, -40); c.lineTo(dx + 9, 0); c.moveTo(dx, -26); c.lineTo(dx + 18, -26); c.moveTo(dx, -13); c.lineTo(dx + 18, -13); c.stroke();
      // silhouettes inside (crocks / people-less warmly lit)
      c.fillStyle = 'rgba(90,40,30,0.35)';
      if (d % 2 === 0) { ell(c, dx + 9, -5, 5, 5); c.fill(); }
    }
    // pillars
    c.fillStyle = '#5a2e20';
    for (var p2 = 0; p2 <= 4; p2++) c.fillRect(-48 + p2 * 23 - 2, -46, 4, 52);
    // beams
    c.fillStyle = '#3a1e18'; c.fillRect(-50, -50, 100, 6);
    // roof (curved eaves)
    c.beginPath();
    c.moveTo(-60, -50);
    c.quadraticCurveTo(-34, -58, -30, -92);
    c.lineTo(30, -92);
    c.quadraticCurveTo(34, -58, 60, -50);
    c.quadraticCurveTo(44, -54, 36, -52);
    c.lineTo(-36, -52);
    c.quadraticCurveTo(-44, -54, -60, -50);
    c.closePath();
    c.fillStyle = lin(c, 0, -92, 0, -50, [[0, '#2a3560'], [1, '#161c3c']]); c.fill();
    c.strokeStyle = '#0d1230'; c.lineWidth = 2; c.stroke();
    // tile ridges
    c.strokeStyle = 'rgba(120,150,220,0.35)'; c.lineWidth = 1.4;
    for (var tr = -4; tr <= 4; tr++) { c.beginPath(); c.moveTo(tr * 7, -90); c.lineTo(tr * 12, -54); c.stroke(); }
    // ridge highlight
    c.strokeStyle = rgba(th.glow, 0.55); c.lineWidth = 2;
    c.beginPath(); c.moveTo(-30, -92); c.lineTo(30, -92); c.stroke();
    // roof end ornaments
    c.fillStyle = '#2a3560';
    poly(c, [[-30, -92], [-38, -102], [-26, -96]]); c.fill();
    poly(c, [[30, -92], [38, -102], [26, -96]]); c.fill();
    // signboard
    c.fillStyle = '#2c1815'; rr(c, -22, -46, 44, 16, 3); c.fill();
    c.strokeStyle = th.kingTrim; c.lineWidth = 1.6; rr(c, -22, -46, 44, 16, 3); c.stroke();
    txt(c, '달밤 주막', 0, -37.5, 9.5, th.kingTrim, 'center', 900);
    // hanging lanterns at eave tips
    for (var l = 0; l < 2; l++) {
      var lx = l === 0 ? -52 : 52, sw = Math.sin(t * 1.5 + l * 1.9) * 2.4;
      c.strokeStyle = '#2a1a1a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(lx, -51); c.lineTo(lx + sw, -42); c.stroke();
      c.fillStyle = lin(c, 0, -42, 0, -26, [[0, '#ff7a5a'], [1, th.lantern]]);
      ell(c, lx + sw, -34, 5.5, 7.5); c.fill();
      c.fillStyle = th.lanternHi; c.fillRect(lx + sw - 3.5, -42, 7, 2); c.fillRect(lx + sw - 3.5, -28, 7, 2);
    }
    // chimney smoke
    c.fillStyle = 'rgba(200,210,240,0.10)';
    for (var s = 0; s < 3; s++) {
      var sy = -100 - ((t * 14 + s * 16) % 48);
      ell(c, 24 + Math.sin(t + s) * 6, sy, 6 + s * 2.4, 5 + s * 2); c.fill();
    }
    c.restore();
  }

  function drawHongdeung(c, x, y, h, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    var sw = Math.sin(t * 1.4 + x * 0.03) * 0.06;
    c.save(); c.translate(x, y);
    // shadow
    ell(c, 0, 0, 9, 3.4); fill(c, 'rgba(3,4,16,0.45)');
    // pole
    c.strokeStyle = '#3a2a3f'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke();
    c.strokeStyle = '#5a4660'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-1, -4); c.lineTo(-1, -h + 2); c.stroke();
    // arm
    c.strokeStyle = '#3a2a3f'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(0, -h + 4); c.lineTo(20, -h + 12); c.stroke();
    // lantern string + lantern
    c.save(); c.translate(20, -h + 12); c.rotate(sw);
    c.strokeStyle = '#2a1a2a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 9); c.stroke();
    c.fillStyle = lin(c, -9, 0, 9, 0, [[0, '#ff8a6a'], [0.5, th.lantern], [1, '#a81e24']]);
    ell(c, 0, 24, 10, 13); c.fill();
    c.strokeStyle = 'rgba(60,10,10,0.5)'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-6, 14); c.quadraticCurveTo(-9, 24, -6, 34); c.moveTo(6, 14); c.quadraticCurveTo(9, 24, 6, 34); c.moveTo(0, 11); c.lineTo(0, 37); c.stroke();
    c.fillStyle = th.lanternHi; rr(c, -6, 10, 12, 4, 1.5); c.fill(); rr(c, -6, 34, 12, 4, 1.5); c.fill();
    // tassel
    c.strokeStyle = th.lanternHi; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(0, 38); c.lineTo(0, 46); c.moveTo(-2, 38); c.lineTo(-3, 45); c.moveTo(2, 38); c.lineTo(3, 45); c.stroke();
    c.restore();
    c.restore();
  }

  function drawJanggu(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    var hit = opt.hit || 0;
    c.save(); c.translate(x, y);
    var k = w / 80; c.scale(k, k);
    ell(c, 0, 0, 24, 7); fill(c, 'rgba(3,4,16,0.42)');
    // stand X
    c.strokeStyle = '#5a3222'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(10, -46); c.moveTo(16, 0); c.lineTo(-10, -46); c.stroke();
    // drum body hourglass
    c.save(); c.translate(0, -50 - hit * 3); c.scale(1 + hit * 0.06, 1 - hit * 0.05);
    c.beginPath();
    c.moveTo(-24, -16);
    c.bezierCurveTo(-10, -11, -10, -3, -5, 0);
    c.bezierCurveTo(-10, 3, -10, 11, -24, 16);
    c.ellipse(-24, 0, 4, 16, 0, Math.PI / 2, Math.PI * 1.5);
    c.bezierCurveTo(-10, 11, -10, 3, -5, 0);
    c.bezierCurveTo(-10, -3, -10, -11, -24, -16);
    c.closePath();
    c.fillStyle = lin(c, -24, 0, 24, 0, [[0, '#e0553a'], [0.28, '#8a4b2f'], [0.5, '#c98a4a'], [0.72, '#8a4b2f'], [1, '#3f7fc0']]); c.fill();
    c.strokeStyle = '#2a1610'; c.lineWidth = 2; c.stroke();
    // leather heads
    ell(c, -25, 0, 4.5, 16); fill(c, '#efe2c4'); c.strokeStyle = '#2a1610'; c.lineWidth = 1.6; c.stroke();
    ell(c, 25, 0, 4.5, 16); fill(c, '#efe2c4'); c.strokeStyle = '#2a1610'; c.lineWidth = 1.6; c.stroke();
    // studs
    c.fillStyle = th.kingTrim;
    for (var s = -1; s <= 1; s++) { circ(c, s * 4, -18, 1.4); c.fill(); circ(c, s * 4, 18, 1.4); c.fill(); }
    // ropes
    c.strokeStyle = '#ffd166'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-27, -4); c.lineTo(-34, -2); c.moveTo(27, -4); c.lineTo(34, -2); c.stroke();
    c.restore();
    c.restore();
  }

  function drawFeastTable(c, cx, cy, w, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    var kind = opt.kind || 'food';
    var hp = opt.hp == null ? 1 : Math.max(0, Math.min(1, opt.hp));
    var flash = opt.flash || 0;
    c.save(); c.translate(cx, cy);
    var k = w / 88; c.scale(k, k);
    // shadow
    ell(c, 0, 22, 46, 13); fill(c, 'rgba(3,4,16,0.5)');

    if (hp <= 0) {
      // wrecked table
      c.save(); c.translate(0, 6); c.rotate(-0.22);
      ell(c, 0, -8, 40, 15); fill(c, '#4a3328');
      c.strokeStyle = '#261812'; c.lineWidth = 2.4; ell(c, 0, -8, 40, 15); c.stroke();
      rr(c, -26, 2, 8, 16, 2); fill(c, '#3a2620'); rr(c, 18, 4, 8, 14, 2); fill(c, '#3a2620');
      c.restore();
      // scattered crumbs
      c.fillStyle = 'rgba(230,210,170,0.6)';
      for (var cr = 0; cr < 7; cr++) { circ(c, -34 + cr * 11, 20 + Math.sin(cr * 2.1) * 5, 2.2); c.fill(); }
      c.restore();
      return;
    }

    // legs
    c.fillStyle = '#4a2a20';
    rr(c, -30, 2, 8, 18, 2); c.fill(); rr(c, 22, 2, 8, 18, 2); c.fill();
    // table top (ellipse)
    ell(c, 0, -6, 43, 17); fill(c, '#6a3c2a');
    c.strokeStyle = '#3a2018'; c.lineWidth = 2.4; ell(c, 0, -6, 43, 17); c.stroke();
    ell(c, 0, -9, 40, 14.5); fill(c, '#8a5236');
    // cloth runner
    c.save(); ell(c, 0, -9, 40, 14.5); c.clip();
    c.fillStyle = rgba(th.accent, 0.85); c.fillRect(-12, -26, 24, 34);
    c.strokeStyle = rgba(th.kingTrim, 0.9); c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-12, -24); c.lineTo(-12, 8); c.moveTo(12, -24); c.lineTo(12, 8); c.stroke();
    for (var pt = 0; pt < 4; pt++) { circ(c, 0, -18 + pt * 8, 1.8); fill(c, th.kingTrim); }
    c.restore();

    // food items — count shrinks with hp
    var dishN = 3;
    var remain = Math.ceil(hp * dishN - 0.001);
    var plates = [ [-25, -9], [25, -9], [0, -13] ];
    for (var i = 0; i < dishN; i++) {
      var px = plates[i][0], py = plates[i][1];
      if (i >= remain) {
        // empty plate
        ell(c, px, py, 11, 4.4); fill(c, '#d9d4ca'); c.strokeStyle = '#8a8a9a'; c.lineWidth = 1; c.stroke();
        continue;
      }
      ell(c, px, py, 12, 4.8); fill(c, '#efeae0'); c.strokeStyle = '#9a9aaa'; c.lineWidth = 1; c.stroke();
      if (kind === 'food') {
        if (i === 0) { // 송편
          for (var s = 0; s < 3; s++) {
            var sx = px - 6 + s * 6, col = ['#f5f0e0', '#9fd08a', '#ffc2d0'][s];
            c.beginPath(); c.arc(sx, py - 1, 4.4, Math.PI, 0); c.closePath(); fill(c, col);
            c.strokeStyle = 'rgba(120,100,80,0.5)'; c.lineWidth = 0.8; c.stroke();
          }
        } else if (i === 1) { // 전
          ell(c, px, py - 2, 8.4, 3.6); fill(c, '#e8b04a'); c.strokeStyle = '#a8702a'; c.lineWidth = 1; c.stroke();
        } else { // 나물
          c.strokeStyle = '#4a9a5a'; c.lineWidth = 2; c.lineCap = 'round';
          for (var n = 0; n < 4; n++) { c.beginPath(); c.moveTo(px - 5 + n * 3, py); c.quadraticCurveTo(px - 3 + n * 3, py - 5, px + n * 3 - 5, py - 4); c.stroke(); }
        }
      } else if (kind === 'wine') {
        if (i === 0) { // 청주병
          rr(c, px - 4.5, py - 16, 9, 15, 3); fill(c, '#e8f0e2'); c.strokeStyle = '#8a9a8a'; c.lineWidth = 1; c.stroke();
          rr(c, px - 2, py - 21, 4, 6, 1.5); fill(c, '#e8f0e2');
          c.fillStyle = '#c93a3a'; rr(c, px - 4.5, py - 11, 9, 5, 1); c.fill();
          c.fillStyle = '#c9a24a'; rr(c, px - 2.4, py - 22, 4.8, 2.6, 1); c.fill();
        } else if (i === 1) { // 잔
          rr(c, px - 3.6, py - 8, 7.2, 7, 2); fill(c, '#e8f0e2'); c.strokeStyle = '#8a9a8a'; c.lineWidth = 1; c.stroke();
          rr(c, px - 2, py - 11, 4, 4, 1.5); fill(c, '#e8f0e2');
        } else { // 안주 접시
          ell(c, px, py - 1.6, 7, 2.8); fill(c, '#d98a4a');
        }
      } else { // fruit
        if (i === 0) { // 사과
          for (var a2 = 0; a2 < 2; a2++) {
            circ(c, px - 5 + a2 * 10, py - 3, 4.8); fill(c, '#e04a3a');
            circ(c, px - 6.5 + a2 * 10, py - 4.6, 1.4); fill(c, 'rgba(255,220,200,0.7)');
            c.strokeStyle = '#5a3a1a'; c.lineWidth = 1; c.beginPath(); c.moveTo(px - 5 + a2 * 10, py - 8); c.lineTo(px - 3 + a2 * 10, py - 10.5); c.stroke();
          }
        } else if (i === 1) { // 배
          ell(c, px, py - 3.4, 5.6, 6); fill(c, '#e8c85a');
          c.strokeStyle = '#8a6a1a'; c.lineWidth = 1; c.beginPath(); c.moveTo(px, py - 9); c.lineTo(px + 2, py - 11.5); c.stroke();
        } else { // 밤·대추
          circ(c, px - 4, py - 2, 3.6); fill(c, '#8a5a2a');
          circ(c, px + 3, py - 2.4, 3.2); fill(c, '#a82a2a');
          circ(c, px + 0.5, py - 0.4, 2.8); fill(c, '#6a3a1a');
        }
      }
    }
    // steam wisps
    if (hp > 0.4) {
      c.strokeStyle = 'rgba(255,240,220,0.35)'; c.lineWidth = 1.6; c.lineCap = 'round';
      for (var st = 0; st < 2; st++) {
        var sy = -18 - ((t * 12 + st * 8) % 16);
        c.beginPath(); c.moveTo(-8 + st * 18, sy); c.quadraticCurveTo(-5 + st * 18 + Math.sin(t * 3 + st) * 3, sy - 5, -8 + st * 18, sy - 10); c.stroke();
      }
    }
    if (flash > 0) {
      c.save(); c.globalAlpha = Math.min(0.6, flash);
      ell(c, 0, -8, 43, 18); fill(c, '#ffb0a0');
      c.restore();
    }
    c.restore();
  }

  function drawLanternPost(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    var life = opt.life == null ? 1 : Math.max(0, Math.min(1, opt.life));
    var fade = Math.min(1, life * 4);
    c.save(); c.translate(x, y);
    var k = w / 80; c.scale(k, k);
    ell(c, 0, 0, 16, 5); fill(c, 'rgba(3,4,16,0.45)');
    // stone base
    ell(c, 0, -2, 12, 4.4); fill(c, '#4a4a66'); c.strokeStyle = '#242440'; c.lineWidth = 1.6; c.stroke();
    // post
    c.strokeStyle = '#5a3a26'; c.lineWidth = 4.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -3); c.lineTo(0, -58); c.stroke();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-1.4, -6); c.lineTo(-1.4, -56); c.stroke();
    // arm
    c.strokeStyle = '#5a3a26'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(0, -56); c.quadraticCurveTo(10, -64, 20, -62); c.stroke();
    // lantern
    c.save(); c.translate(20, -61); c.rotate(Math.sin(t * 1.8) * 0.05);
    c.globalAlpha = fade;
    c.strokeStyle = '#2a1a2a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 6); c.stroke();
    c.fillStyle = lin(c, 0, 6, 0, 34, [[0, '#fff4c8'], [0.5, '#ffd166'], [1, '#ff9a3a']]);
    rr(c, -9, 6, 18, 28, 8); c.fill();
    c.strokeStyle = 'rgba(120,60,20,0.6)'; c.lineWidth = 1.4; rr(c, -9, 6, 18, 28, 8); c.stroke();
    c.beginPath(); c.moveTo(-9, 20); c.lineTo(9, 20); c.moveTo(0, 6); c.lineTo(0, 34); c.stroke();
    c.fillStyle = '#3a2a20'; rr(c, -7, 2, 14, 5, 2); c.fill(); rr(c, -7, 33, 14, 4, 2); c.fill();
    txt(c, '달', 0, 20, 10, 'rgba(180,40,30,0.85)', 'center', 900);
    // talisman strips
    c.fillStyle = '#ffd84a';
    poly(c, [[-12, 28], [-8, 28], [-10, 42]]); c.fill();
    poly(c, [[10, 28], [14, 28], [12, 42]]); c.fill();
    c.restore();
    // glow
    c.save(); c.globalAlpha = fade * (0.75 + 0.25 * Math.sin(t * 8));
    c.fillStyle = rad(c, 20, -44, 4, 20, -44, 60, [[0, rgba(th.glow, 0.55)], [0.5, rgba(th.glow, 0.16)], [1, rgba(th.glow, 0)]]);
    circ(c, 20, -44, 60); c.fill();
    c.restore();
    c.restore();
  }

  function drawTalisman(c, x, y, r, opt) {
    opt = opt || {};
    var t = opt.t || 0;
    c.save(); c.translate(x, y);
    if (opt.floating) c.translate(0, Math.sin(t * 4 + (opt.phase || 0)) * 3);
    c.rotate((opt.rot || 0) + Math.sin(t * 3 + (opt.phase || 0)) * 0.06);
    var w = r * 1.15, h = r * 2.3;
    c.shadowColor = '#ffd84a'; c.shadowBlur = 12 + (opt.pulse || 0) * 14;
    rr(c, -w / 2, -h / 2, w, h, 2.5); fill(c, opt.dark ? '#e0c040' : '#ffe066');
    c.shadowBlur = 0;
    c.strokeStyle = '#b8860b'; c.lineWidth = 1.4; rr(c, -w / 2, -h / 2, w, h, 2.5); c.stroke();
    // red glyph strokes
    c.strokeStyle = '#c92a2a'; c.lineWidth = Math.max(1.4, r * 0.16); c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-w * 0.24, -h * 0.34); c.lineTo(w * 0.22, -h * 0.34);
    c.moveTo(0, -h * 0.38); c.lineTo(0, h * 0.1);
    c.moveTo(-w * 0.26, -h * 0.08); c.lineTo(w * 0.24, -h * 0.08);
    c.moveTo(-w * 0.2, h * 0.16); c.lineTo(w * 0.2, h * 0.16);
    c.moveTo(-w * 0.22, h * 0.3); c.lineTo(0, h * 0.02); c.lineTo(w * 0.22, h * 0.3);
    c.stroke();
    c.restore();
  }

  function drawPine(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0;
    c.save(); c.translate(x, y);
    var k = w / 100; c.scale(k, k);
    ell(c, 0, 0, 26, 8); fill(c, 'rgba(3,4,16,0.42)');
    // trunk
    c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(-2, -36, 6, -70); c.lineTo(14, -70); c.quadraticCurveTo(6, -36, 6, 0); c.closePath();
    c.fillStyle = lin(c, -7, 0, 10, 0, [[0, '#3a2620'], [1, '#6a4434']]); c.fill();
    // branches + needle clouds
    var sway = Math.sin(t * 1.1 + x * 0.02) * 2;
    var clouds = [ [8, -84, 30, 15], [-20, -66, 26, 13], [30, -62, 24, 12], [-4, -104, 24, 12] ];
    for (var i = 0; i < clouds.length; i++) {
      var cx = clouds[i][0] + sway * (i + 1) * 0.4, cy = clouds[i][1], rx = clouds[i][2], ry = clouds[i][3];
      c.fillStyle = '#143c3a';
      ell(c, cx, cy, rx, ry); c.fill();
      ell(c, cx - rx * 0.3, cy - ry * 0.3, rx * 0.6, ry * 0.6); fill(c, '#1f5648');
      ell(c, cx - rx * 0.42, cy - ry * 0.45, rx * 0.34, ry * 0.34); fill(c, '#2f7460');
    }
    c.restore();
  }

  function drawBamboo(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0;
    c.save(); c.translate(x, y);
    var k = w / 100; c.scale(k, k);
    ell(c, 0, 0, 30, 8); fill(c, 'rgba(3,4,16,0.42)');
    for (var s = 0; s < 5; s++) {
      var bx = -26 + s * 13, bh = 84 + (s % 3) * 16, sw = Math.sin(t * 1.2 + s + x * 0.03) * 4;
      c.strokeStyle = s % 2 ? '#3f8a5a' : '#2f7048'; c.lineWidth = 5.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(bx, 0); c.quadraticCurveTo(bx + sw * 0.4, -bh * 0.5, bx + sw, -bh); c.stroke();
      c.strokeStyle = 'rgba(170,230,180,0.45)'; c.lineWidth = 1.2;
      for (var seg = 1; seg < 5; seg++) { var yy = -bh * seg / 5; c.beginPath(); c.moveTo(bx - 2.4 + sw * seg / 5, yy); c.lineTo(bx + 2.4 + sw * seg / 5, yy); c.stroke(); }
      // leaves
      c.fillStyle = '#4fa86a';
      for (var l = 0; l < 3; l++) {
        var ly = -bh + 4 + l * 9;
        poly(c, [[bx + sw, ly], [bx + sw + 15, ly - 5], [bx + sw + 4, ly + 3]]); c.fill();
        poly(c, [[bx + sw, ly + 4], [bx + sw - 14, ly - 2], [bx + sw - 4, ly + 6]]); c.fill();
      }
    }
    c.restore();
  }

  function drawBrazier(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0, th = CHAPTERS[opt.theme] || CHAPTERS.chuseok;
    c.save(); c.translate(x, y);
    var k = w / 80; c.scale(k, k);
    ell(c, 0, 0, 24, 7); fill(c, 'rgba(3,4,16,0.45)');
    // tripod
    c.strokeStyle = '#2a2636'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(-8, -30); c.moveTo(16, 0); c.lineTo(8, -30); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke();
    // bowl
    c.beginPath(); c.moveTo(-24, -40); c.quadraticCurveTo(-20, -24, 0, -24); c.quadraticCurveTo(20, -24, 24, -40); c.closePath();
    fill(c, '#34304a'); c.strokeStyle = '#161426'; c.lineWidth = 2.4; c.stroke();
    ell(c, 0, -40, 24, 6); fill(c, '#4a3a2a');
    // embers
    ell(c, 0, -40, 18, 4.2); fill(c, '#ff7a2a');
    // flames
    var fl = 1 + Math.sin(t * 13 + x) * 0.16;
    c.save(); c.shadowColor = th.aura; c.shadowBlur = 16;
    poly(c, [[-13, -40], [-9, -58 * fl], [-3, -48], [2, -70 * fl], [7, -50], [12, -60 * fl], [14, -40]]); fill(c, '#ff8a3a');
    poly(c, [[-7, -40], [-3, -54 * fl], [1, -46], [5, -58 * fl], [8, -40]]); fill(c, '#ffd166');
    poly(c, [[-2, -40], [1, -49 * fl], [4, -40]]); fill(c, '#fff6d0');
    c.restore();
    // sparks
    for (var s = 0; s < 4; s++) {
      var sy = -52 - ((t * 26 + s * 17) % 40);
      circ(c, Math.sin(t * 4 + s * 2) * 8, sy, 1.4); fill(c, rgba('#ffd166', Math.max(0, 1 - (-52 - sy) / 40)));
    }
    c.restore();
  }

  // ==========================================================================
  //  7) 이펙트 — 베기 아크 · 링 · 도깨비불 · 엽전 · 메밀떡 · 달빛 검기
  // ==========================================================================
  function drawSlash(c, x, y, r, ang, arc, opt) {
    opt = opt || {};
    var a = opt.alpha == null ? 1 : opt.alpha;
    var col = opt.color || '#e9fbff';
    var col2 = opt.color2 || '#7fd8ff';
    c.save();
    c.translate(x, y); c.rotate(ang);
    c.globalAlpha = a;
    var inner = opt.inner == null ? 0.42 : opt.inner;
    c.beginPath();
    c.arc(0, 0, r, -arc / 2, arc / 2);
    c.arc(0, 0, r * inner, arc / 2, -arc / 2, true);
    c.closePath();
    c.fillStyle = rad(c, 0, 0, r * inner, 0, 0, r, [[0, rgba(col2, 0)], [0.45, rgba(col2, 0.10)], [0.82, rgba(col2, 0.42)], [0.96, rgba(col, 0.78)], [1, rgba(col, 0.9)]]);
    c.shadowColor = col2; c.shadowBlur = 14;
    c.fill();
    c.shadowBlur = 0;
    // bright leading edge
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = Math.max(1.6, r * 0.03); c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, r * 0.97, -arc / 2 * 0.9, arc / 2 * 0.9); c.stroke();
    c.strokeStyle = rgba(col2, 0.55); c.lineWidth = Math.max(1, r * 0.02);
    c.beginPath(); c.arc(0, 0, r * (inner + 0.08), -arc / 2 * 0.8, arc / 2 * 0.8); c.stroke();
    c.restore();
  }

  function drawRing(c, x, y, r, opt) {
    opt = opt || {};
    c.save();
    c.globalAlpha = opt.alpha == null ? 1 : opt.alpha;
    c.strokeStyle = opt.color || '#ffd166';
    c.lineWidth = opt.lw || 4;
    if (opt.glow) { c.shadowColor = opt.color || '#ffd166'; c.shadowBlur = 14; }
    circ(c, x, y, Math.max(0.1, r)); c.stroke();
    c.restore();
  }

  function drawOrb(c, x, y, r, t, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y);
    var wob = Math.sin(t * 12 + (opt.phase || 0)) * 0.12;
    c.fillStyle = rad(c, 0, 0, 1, 0, 0, r * 2.6, [[0, 'rgba(190,255,160,0.75)'], [0.4, 'rgba(90,230,150,0.35)'], [1, 'rgba(60,180,140,0)']]);
    circ(c, 0, 0, r * 2.6); c.fill();
    // flame tail
    poly(c, [[-r * 0.6, 0], [0, -r * (1.9 + wob)], [r * 0.6, 0], [0, r * 0.7]]); fill(c, 'rgba(140,255,180,0.8)');
    circ(c, 0, 0, r * 0.82); fill(c, '#c8ffb0');
    circ(c, -r * 0.2, -r * 0.2, r * 0.42); fill(c, '#fffbe0');
    // eyes like little dokkaebi wisp
    c.fillStyle = '#1a3020'; ell(c, -r * 0.28, 0, r * 0.12, r * 0.2); c.fill(); ell(c, r * 0.28, 0, r * 0.12, r * 0.2); c.fill();
    c.restore();
  }

  function drawCoin(c, x, y, r, t) {
    c.save(); c.translate(x, y);
    var sc = Math.abs(Math.cos(t * 4 + x * 0.05));
    c.scale(0.55 + 0.45 * sc, 1);
    circ(c, 0, 0, r); fill(c, '#c98a2a');
    circ(c, 0, 0, r * 0.86); fill(c, lin(c, -r, -r, r, r, [[0, '#fff0a8'], [0.5, '#ffd166'], [1, '#c98a2a']]));
    c.fillStyle = '#3a2408'; rr(c, -r * 0.3, -r * 0.3, r * 0.6, r * 0.6, r * 0.08); c.fill();
    c.strokeStyle = 'rgba(120,70,10,0.8)'; c.lineWidth = r * 0.12; circ(c, 0, 0, r * 0.86); c.stroke();
    c.restore();
  }

  function drawDumpling(c, x, y, r, t) {
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(245,240,224,0.25)'; circ(c, -r * 0.2, r * 0.1, r * 1.3); c.fill();
    circ(c, 0, 0, r); fill(c, '#f5f0e0');
    c.strokeStyle = '#c8b890'; c.lineWidth = 1.4; circ(c, 0, 0, r); c.stroke();
    circ(c, 0, 0, r * 0.34); fill(c, '#d83a3a');
    c.restore();
  }

  function drawSwordWave(c, x, y, r, ang, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y); c.rotate(ang);
    c.globalAlpha = opt.alpha == null ? 1 : opt.alpha;
    c.shadowColor = '#7fd8ff'; c.shadowBlur = 18;
    c.beginPath();
    c.moveTo(r, 0);
    c.quadraticCurveTo(0, -r * 0.7, -r * 0.8, 0);
    c.quadraticCurveTo(0, r * 0.7, r, 0);
    c.closePath();
    c.fillStyle = lin(c, -r * 0.8, 0, r, 0, [[0, 'rgba(90,190,255,0)'], [0.55, 'rgba(150,230,255,0.75)'], [1, '#ffffff']]);
    c.fill();
    c.restore();
  }

  // ==========================================================================
  //  8) 아이콘 — 18종 (HUD/도감/카드 공용)
  // ==========================================================================
  function icon(c, name, x, y, r, opt) {
    opt = opt || {};
    var col = opt.color || '#fff6e8';
    c.save(); c.translate(x, y);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1.6, r * 0.16); c.lineCap = 'round'; c.lineJoin = 'round';
    if (name === 'sword') {
      c.save(); c.rotate(-Math.PI / 4);
      c.beginPath(); c.moveTo(-r * 0.62, 0); c.lineTo(r * 0.72, 0); c.lineTo(r * 0.58, -r * 0.16); c.lineTo(r * 0.58, r * 0.16); c.closePath(); c.fill();
      c.fillRect(-r * 0.5, -r * 0.3, r * 0.12, r * 0.6);
      c.fillRect(-r * 0.72, -r * 0.08, r * 0.22, r * 0.16);
      c.restore();
    } else if (name === 'dodge') {
      c.beginPath(); c.arc(0, 0, r * 0.62, -Math.PI * 0.15, Math.PI * 1.1); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.1, -r * 0.78); c.lineTo(r * 0.42, -r * 0.52); c.lineTo(-r * 0.06, -r * 0.2); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-r * 0.2, r * 0.5); c.lineTo(-r * 0.62, r * 0.34); c.stroke();
    } else if (name === 'talisman') {
      rr(c, -r * 0.36, -r * 0.66, r * 0.72, r * 1.32, r * 0.1); c.fill();
      c.strokeStyle = opt.bg || '#8a2a1a'; c.lineWidth = Math.max(1.4, r * 0.12);
      c.beginPath(); c.moveTo(-r * 0.16, -r * 0.4); c.lineTo(r * 0.16, -r * 0.4); c.moveTo(0, -r * 0.46); c.lineTo(0, r * 0.1); c.moveTo(-r * 0.18, -r * 0.1); c.lineTo(r * 0.18, -r * 0.1); c.moveTo(-r * 0.14, r * 0.22); c.lineTo(r * 0.14, r * 0.22); c.stroke();
    } else if (name === 'lantern') {
      c.beginPath(); c.moveTo(0, -r * 0.72); c.lineTo(0, -r * 0.46); c.stroke();
      rr(c, -r * 0.44, -r * 0.46, r * 0.88, r * 0.92, r * 0.3); c.fill();
      c.strokeStyle = opt.bg || '#7a4a10'; c.lineWidth = Math.max(1.2, r * 0.1);
      c.beginPath(); c.moveTo(-r * 0.42, 0); c.lineTo(r * 0.42, 0); c.moveTo(0, -r * 0.44); c.lineTo(0, r * 0.44); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.14, r * 0.48); c.lineTo(-r * 0.2, r * 0.72); c.moveTo(r * 0.14, r * 0.48); c.lineTo(r * 0.2, r * 0.72); c.stroke();
    } else if (name === 'coin') {
      circ(c, 0, 0, r * 0.68); c.fill();
      c.fillStyle = opt.bg || '#3a2408'; rr(c, -r * 0.2, -r * 0.2, r * 0.4, r * 0.4, 1); c.fill();
      c.strokeStyle = opt.bg || '#3a2408'; c.lineWidth = Math.max(1, r * 0.1); circ(c, 0, 0, r * 0.56); c.stroke();
    } else if (name === 'pause') {
      rr(c, -r * 0.44, -r * 0.56, r * 0.3, r * 1.12, r * 0.08); c.fill();
      rr(c, r * 0.14, -r * 0.56, r * 0.3, r * 1.12, r * 0.08); c.fill();
    } else if (name === 'play') {
      c.beginPath(); c.moveTo(-r * 0.38, -r * 0.56); c.lineTo(r * 0.58, 0); c.lineTo(-r * 0.38, r * 0.56); c.closePath(); c.fill();
    } else if (name === 'sound' || name === 'mute') {
      c.beginPath(); c.moveTo(-r * 0.62, -r * 0.24); c.lineTo(-r * 0.3, -r * 0.24); c.lineTo(r * 0.06, -r * 0.56); c.lineTo(r * 0.06, r * 0.56); c.lineTo(-r * 0.3, r * 0.24); c.lineTo(-r * 0.62, r * 0.24); c.closePath(); c.fill();
      if (name === 'sound') {
        c.beginPath(); c.arc(r * 0.12, 0, r * 0.34, -0.85, 0.85); c.stroke();
        c.beginPath(); c.arc(r * 0.12, 0, r * 0.6, -0.85, 0.85); c.stroke();
      } else {
        c.beginPath(); c.moveTo(r * 0.26, -r * 0.28); c.lineTo(r * 0.66, r * 0.28); c.moveTo(r * 0.66, -r * 0.28); c.lineTo(r * 0.26, r * 0.28); c.stroke();
      }
    } else if (name === 'lock') {
      rr(c, -r * 0.46, -r * 0.06, r * 0.92, r * 0.66, r * 0.1); c.fill();
      c.beginPath(); c.arc(0, -r * 0.12, r * 0.3, Math.PI, 0); c.stroke();
    } else if (name === 'check') {
      c.beginPath(); c.moveTo(-r * 0.54, r * 0.04); c.lineTo(-r * 0.12, r * 0.44); c.lineTo(r * 0.58, -r * 0.42); c.stroke();
    } else if (name === 'retry') {
      c.beginPath(); c.arc(0, 0, r * 0.54, -Math.PI * 0.3, Math.PI * 1.18); c.stroke();
      c.beginPath(); c.moveTo(r * 0.3, -r * 0.68); c.lineTo(r * 0.66, -r * 0.28); c.lineTo(r * 0.16, -r * 0.14); c.closePath(); c.fill();
    } else if (name === 'home') {
      c.beginPath(); c.moveTo(-r * 0.6, r * 0.02); c.lineTo(0, -r * 0.56); c.lineTo(r * 0.6, r * 0.02); c.stroke();
      rr(c, -r * 0.4, 0, r * 0.8, r * 0.5, r * 0.06); c.fill();
    } else if (name === 'scroll') {
      rr(c, -r * 0.5, -r * 0.6, r * 1.0, r * 1.2, r * 0.1); c.fill();
      c.strokeStyle = opt.bg || '#6a3a10'; c.lineWidth = Math.max(1.2, r * 0.1);
      for (var l = -2; l <= 2; l++) { c.beginPath(); c.moveTo(-r * 0.3, l * r * 0.2); c.lineTo(r * 0.3, l * r * 0.2); c.stroke(); }
      c.fillStyle = opt.bg || '#6a3a10'; c.fillRect(-r * 0.58, -r * 0.66, r * 1.16, r * 0.14); c.fillRect(-r * 0.58, r * 0.52, r * 1.16, r * 0.14);
    } else if (name === 'king') {
      c.beginPath(); c.moveTo(-r * 0.6, r * 0.32); c.lineTo(-r * 0.68, -r * 0.34); c.lineTo(-r * 0.3, -r * 0.06); c.lineTo(0, -r * 0.56); c.lineTo(r * 0.3, -r * 0.06); c.lineTo(r * 0.68, -r * 0.34); c.lineTo(r * 0.6, r * 0.32); c.closePath(); c.fill();
      circ(c, 0, r * 0.06, r * 0.1); c.fillStyle = opt.bg || '#6a2a10'; c.fill();
    } else if (name === 'heart') {
      c.beginPath(); c.moveTo(0, r * 0.62); c.bezierCurveTo(-r * 0.95, -r * 0.02, -r * 0.52, -r * 0.74, 0, -r * 0.26); c.bezierCurveTo(r * 0.52, -r * 0.74, r * 0.95, -r * 0.02, 0, r * 0.62); c.closePath(); c.fill();
    } else if (name === 'clock') {
      circ(c, 0, 0, r * 0.62); c.stroke();
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * 0.4); c.moveTo(0, 0); c.lineTo(r * 0.3, r * 0.14); c.stroke();
    } else if (name === 'star') {
      c.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.32 : r * 0.72; if (i === 0) c.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); else c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
      c.closePath(); c.fill();
    } else if (name === 'flame') {
      c.beginPath(); c.moveTo(0, -r * 0.72); c.bezierCurveTo(r * 0.62, -r * 0.1, r * 0.5, r * 0.3, r * 0.3, r * 0.5); c.quadraticCurveTo(0, r * 0.76, -r * 0.36, r * 0.46); c.bezierCurveTo(-r * 0.62, r * 0.16, -r * 0.4, -r * 0.1, -r * 0.1, -r * 0.3); c.quadraticCurveTo(-r * 0.06, -r * 0.06, 0, -r * 0.72); c.closePath(); c.fill();
    } else if (name === 'dev') {
      c.beginPath(); c.moveTo(-r * 0.5, -r * 0.1); c.lineTo(-r * 0.68, -r * 0.1); c.lineTo(-r * 0.68, r * 0.2); c.lineTo(-r * 0.5, r * 0.2); c.lineTo(-r * 0.5, r * 0.62); c.lineTo(r * 0.5, r * 0.62); c.lineTo(r * 0.5, r * 0.2); c.lineTo(r * 0.68, r * 0.2); c.lineTo(r * 0.68, -r * 0.1); c.lineTo(r * 0.5, -r * 0.1); c.lineTo(r * 0.5, -r * 0.3); c.lineTo(-r * 0.14, -r * 0.3); c.lineTo(-r * 0.14, -r * 0.62); c.lineTo(-r * 0.5, -r * 0.62); c.closePath(); c.fill();
    } else {
      circ(c, 0, 0, r * 0.6); c.fill();
    }
    c.restore();
  }

  // ==========================================================================
  //  9) 내보내기
  // ==========================================================================
  return {
    FONT: FONT, WORLD: WORLD, LAYOUT: LAYOUT, CHAPTERS: CHAPTERS, CHAPTER_ORDER: CHAPTER_ORDER,
    drawPlazaGround: drawPlazaGround,
    drawTitleBackdrop: drawTitleBackdrop,
    drawWarrior: drawWarrior,
    drawGoblin: drawGoblin,
    drawGoblinKing: drawGoblinKing,
    drawTavern: drawTavern,
    drawHongdeung: drawHongdeung,
    drawJanggu: drawJanggu,
    drawFeastTable: drawFeastTable,
    drawLanternPost: drawLanternPost,
    drawTalisman: drawTalisman,
    drawPine: drawPine,
    drawBamboo: drawBamboo,
    drawBrazier: drawBrazier,
    drawSlash: drawSlash,
    drawRing: drawRing,
    drawOrb: drawOrb,
    drawCoin: drawCoin,
    drawDumpling: drawDumpling,
    drawSwordWave: drawSwordWave,
    icon: icon
  };
})();
