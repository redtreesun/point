/* ============================================================================
 *  ShutterDriftSprites — 셔터 드리프트: 노을의 랠리 ULTRA 벡터 아트 모듈
 *  (#003 빈티지 카메라 가게 → 아케이드 드리프트 레이싱 × 스냅샷 액션)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트:
 *   · 플레이어 빈티지 쿠페(드리프트 기울기·브레이크등·니트로 배기 불꽃·루프 카메라)
 *   · 라이벌 3종 — 민혁 스포츠카 / 세아 클래식 바이크 / 유진 랠리 머신
 *   · 도로 소품 12종 — 야자수·가로등·네온 가로등·바위·소나무·단풍나무·빌딩·표지판·
 *     터널 아치·가드레일·눈사람·체커 깃발·스타트/피니시 게이트
 *   · 촬영 피사체 8종 — 등대(노을/설원)·갈매기 편대·열차(4테마)·불꽃놀이·네온 아치·
 *     유성·단풍 아치·오로라
 *   · 황금 뷰파인더 리티클 · 폴라로이드 프레임(사진첩/컷인) · 아이콘 15종
 *   · 4개 지역 배경(노을 해안 / 네온 야경 / 단풍 고개 / 눈보라 설원) + 패럴랙스
 *
 *  POINT STUDIO 공용 에셋 — assets/code/shutter-drift-sprites.js
 *  모든 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 전역 상태 의존 없음).
 * ========================================================================== */
window.ShutterDriftSprites = (function () {
  'use strict';

  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var TAU = Math.PI * 2;

  // --------------------------------------------------------------------------
  //  테마 팔레트 (게임의 도로 렌더러도 이 팔레트를 그대로 사용)
  // --------------------------------------------------------------------------
  var THEMES = {
    sunset: {
      name: '해안 절벽', time: '황혼', sky: ['#150c34', '#3b1a64', '#8e2e6b', '#ee5a44', '#ff9e45', '#ffd98a'],
      sun: '#fff0b8', sunGlow: '#ff9a4a', haze: '#ff9f6c', cloud: '#ff8a6a', cloudHi: '#ffd2a0',
      road1: '#3b3149', road2: '#342b41', rumble1: '#ff5d5d', rumble2: '#fff1e0',
      ground1: '#5c3453', ground2: '#4c2c48', lane: '#ffe9c9', fog: '#ff9a66',
      side: '#2a1738', accent: '#ffb347', sea: ['#ff8b5a', '#7a2b62']
    },
    neon: {
      name: '네온 도심 터널', time: '심야', sky: ['#04010d', '#0d0530', '#280a55', '#65107e', '#c41c7c', '#ff4fa3'],
      sun: '#ffd6f2', sunGlow: '#ff3df0', haze: '#c23aa8', cloud: '#5a1a8a', cloudHi: '#ff7ade',
      road1: '#1b1832', road2: '#16132b', rumble1: '#ff3df0', rumble2: '#22e6ff',
      ground1: '#140f2b', ground2: '#0e0b21', lane: '#d9f7ff', fog: '#7a2bb0',
      side: '#090518', accent: '#22e6ff', sea: ['#3a0f6e', '#12063a']
    },
    autumn: {
      name: '단풍 고갯길', time: '석양', sky: ['#1f1226', '#5b2036', '#b23c32', '#ef773a', '#ffbd66', '#ffe2a8'],
      sun: '#fff1c4', sunGlow: '#ff8a3a', haze: '#f09060', cloud: '#c25a44', cloudHi: '#ffd09a',
      road1: '#43373b', road2: '#3c3035', rumble1: '#e8452e', rumble2: '#ffe7c2',
      ground1: '#6c3a2a', ground2: '#5a3124', lane: '#ffeacb', fog: '#e58450',
      side: '#2d1614', accent: '#ff6a3a', sea: ['#b4462e', '#4a1d1e']
    },
    snow: {
      name: '눈보라 설원', time: '극야', sky: ['#040c22', '#0a1c42', '#14305e', '#22457a', '#3a5f95', '#5c7fa8'],
      sun: '#f2fbff', sunGlow: '#7fd8ff', haze: '#bcd8f4', cloud: '#8fb2dc', cloudHi: '#ffffff',
      road1: '#303c56', road2: '#2a354d', rumble1: '#6fd0ff', rumble2: '#ffffff',
      ground1: '#dceae0', ground2: '#c6daf0', lane: '#ffffff', fog: '#cfe4fa',
      side: '#16233d', accent: '#7fe6ff', sea: ['#9cc4ea', '#3a5d8f']
    }
  };

  // --------------------------------------------------------------------------
  //  기본 헬퍼
  // --------------------------------------------------------------------------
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
  var _hexCache = {};
  function rgba(hex, a) {
    if (hex.charAt(0) !== '#') return hex;
    var v = _hexCache[hex];
    if (!v) {
      var h = hex.slice(1);
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      v = _hexCache[hex] = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')';
  }
  function mix(hexA, hexB, t) {
    var a = _hexCache[hexA] || rgba(hexA, 1), b = _hexCache[hexB] || rgba(hexB, 1);
    if (typeof a === 'string') a = _hexCache[hexA];
    if (typeof b === 'string') b = _hexCache[hexB];
    function ch(i) { return Math.round(a[i] + (b[i] - a[i]) * t); }
    return 'rgb(' + ch(0) + ',' + ch(1) + ',' + ch(2) + ')';
  }
  function ell(c, x, y, rx, ry, fill) {
    c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function txt(c, s, x, y, size, color, align, weight) {
    c.font = (weight || 800) + ' ' + size + 'px ' + FONT;
    c.textAlign = align || 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.fillText(s, x, y);
  }
  function glow(c, color, blur, fn) {
    c.save(); c.shadowColor = color; c.shadowBlur = blur; fn(); c.restore();
  }

  // ==========================================================================
  //  1) 4개 지역 배경 (하늘·태양/달·구름·산/스카이라인·바다 + 패럴랙스)
  // ==========================================================================
  function drawBackdrop(c, W, H, hz, themeKey, t, par) {
    var th = THEMES[themeKey] || THEMES.sunset;
    t = t || 0; par = par || 0;
    c.save();
    // --- 하늘 그라데이션
    var g = c.createLinearGradient(0, 0, 0, hz + 6);
    for (var i = 0; i < th.sky.length; i++) g.addColorStop(i / (th.sky.length - 1), th.sky[i]);
    c.fillStyle = g; c.fillRect(0, 0, W, hz + 6);

    // --- 별 (위쪽)
    var starSeed = themeKey === 'sunset' ? 26 : themeKey === 'snow' ? 44 : 60;
    var starA = themeKey === 'sunset' ? 0.55 : themeKey === 'autumn' ? 0.4 : 0.9;
    for (var s = 0; s < starSeed; s++) {
      var sx = (s * 97.13 + themeKey.length * 31) % W;
      var sy = (s * 53.7 + (s * s) % 41) % (hz * 0.52);
      var tw = 0.5 + 0.5 * Math.sin(t * (1.2 + (s % 5) * 0.35) + s * 1.7);
      c.globalAlpha = starA * (0.35 + 0.65 * tw) * (1 - sy / (hz * 0.6));
      c.fillStyle = '#ffffff';
      c.fillRect(sx, sy, s % 7 === 0 ? 2 : 1.3, s % 7 === 0 ? 2 : 1.3);
    }
    c.globalAlpha = 1;

    // --- 천체
    if (themeKey === 'sunset') {
      var sunX = W * 0.66 - par * 0.35, sunY = hz - 46;
      c.save();
      c.globalAlpha = 0.9;
      ell(c, sunX, sunY, 74, 74, rg(c, sunX, sunY, 8, sunX, sunY, 74, [[0, 'rgba(255,236,170,0.75)'], [0.55, 'rgba(255,150,80,0.32)'], [1, 'rgba(255,120,70,0)']]));
      c.restore();
      // 레트로 줄무늬 태양
      c.save();
      c.beginPath(); c.arc(sunX, sunY, 46, 0, TAU); c.clip();
      var sg = c.createLinearGradient(0, sunY - 46, 0, sunY + 46);
      sg.addColorStop(0, '#fff5c8'); sg.addColorStop(0.55, '#ffc85a'); sg.addColorStop(1, '#ff6a3d');
      c.fillStyle = sg; c.fillRect(sunX - 50, sunY - 50, 100, 100);
      c.fillStyle = th.sky[3];
      for (var b = 0; b < 6; b++) {
        var by = sunY + 6 + b * 8.4;
        c.globalAlpha = 0.92 - b * 0.04;
        c.fillRect(sunX - 50, by, 100, 1.8 + b * 0.75);
      }
      c.restore(); c.globalAlpha = 1;
    } else if (themeKey === 'neon') {
      var mX = W * 0.24 - par * 0.3, mY = 74;
      c.save();
      ell(c, mX, mY, 52, 52, rg(c, mX, mY, 6, mX, mY, 52, [[0, 'rgba(255,190,250,0.55)'], [0.6, 'rgba(200,60,220,0.18)'], [1, 'rgba(120,20,160,0)']]));
      c.beginPath(); c.arc(mX, mY, 30, 0, TAU); c.fillStyle = '#ffe6ff'; c.fill();
      c.beginPath(); c.arc(mX + 12, mY - 7, 26, 0, TAU); c.fillStyle = th.sky[2]; c.fill();
      c.restore();
      // 네온 스캔 라인
      c.save(); c.globalAlpha = 0.06; c.fillStyle = '#ffffff';
      for (var ln = 0; ln < hz; ln += 4) c.fillRect(0, ln, W, 1);
      c.restore();
    } else if (themeKey === 'autumn') {
      var aX = W * 0.3 - par * 0.3, aY = hz - 60;
      c.save();
      ell(c, aX, aY, 80, 80, rg(c, aX, aY, 5, aX, aY, 80, [[0, 'rgba(255,240,190,0.8)'], [0.5, 'rgba(255,150,70,0.3)'], [1, 'rgba(255,120,60,0)']]));
      ell(c, aX, aY, 34, 34, '#fff3cf');
      c.restore();
    } else if (themeKey === 'snow') {
      // 희미한 오로라 띠 (피사체 오로라와 구분되는 배경용)
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (var au = 0; au < 3; au++) {
        var baseY = 44 + au * 26, ph = t * 0.5 + au * 1.9;
        c.beginPath();
        c.moveTo(-20, baseY + 30);
        for (var ax = -20; ax <= W + 20; ax += 26) c.lineTo(ax, baseY + Math.sin(ax * 0.021 + ph) * 12);
        for (var ax2 = W + 20; ax2 >= -20; ax2 -= 26) c.lineTo(ax2, baseY - 34 + Math.sin(ax2 * 0.023 + ph * 1.3) * 10);
        c.closePath();
        c.fillStyle = lg(c, 0, baseY - 40, 0, baseY + 40, [[0, 'rgba(120,90,255,0)'], [0.5, au === 1 ? 'rgba(90,255,200,0.16)' : 'rgba(110,180,255,0.13)'], [1, 'rgba(120,90,255,0)']]);
        c.fill();
      }
      c.restore();
      var sMx = W * 0.2 - par * 0.2, sMy = 66;
      ell(c, sMx, sMy, 46, 46, rg(c, sMx, sMy, 4, sMx, sMy, 46, [[0, 'rgba(220,245,255,0.5)'], [1, 'rgba(160,220,255,0)']]));
      ell(c, sMx, sMy, 19, 19, '#eef9ff');
    }

    // --- 구름 (3~5개, 패럴랙스)
    var nCloud = themeKey === 'sunset' ? 5 : themeKey === 'neon' ? 3 : themeKey === 'autumn' ? 4 : 3;
    for (var k = 0; k < nCloud; k++) {
      var cw = 110 + (k * 47) % 90;
      var cx = ((k * 131 + 40) % (W + 160)) - 80 - ((par * (0.25 + k * 0.08)) % (W + 200));
      if (cx < -160) cx += W + 200;
      var cy = 34 + ((k * 37) % 120);
      c.save();
      c.globalAlpha = themeKey === 'neon' ? 0.42 : 0.66;
      c.fillStyle = lg(c, 0, cy - 14, 0, cy + 14, [[0, th.cloudHi], [0.5, th.cloud], [1, rgba(themeKey === 'neon' ? '#2a0a55' : '#3a1a55', 0.85)]]);
      rr(c, cx, cy - 5, cw, 12, 6); c.fill();
      rr(c, cx + cw * 0.16, cy - 13, cw * 0.42, 14, 7); c.fill();
      rr(c, cx + cw * 0.48, cy - 10, cw * 0.34, 12, 6); c.fill();
      c.restore();
    }

    // --- 원경 실루엣 (테마별)
    if (themeKey === 'sunset') {
      // 바다 + 수평선 반짝임
      var seaY = hz - 26;
      c.fillStyle = lg(c, 0, seaY, 0, hz + 10, [[0, th.sea[0]], [1, th.sea[1]]]);
      c.fillRect(0, seaY, W, hz + 10 - seaY);
      // 태양 반사 기둥
      var sunX2 = W * 0.66 - par * 0.35;
      for (var rf = 0; rf < 9; rf++) {
        var rw = 54 - rf * 5 + Math.sin(t * 3 + rf) * 3;
        c.globalAlpha = 0.34 - rf * 0.035;
        c.fillStyle = '#fff0b8';
        c.fillRect(sunX2 - rw / 2 + Math.sin(t * 2 + rf * 1.3) * 3, seaY + 2 + rf * 2.5, rw, 1.6);
      }
      c.globalAlpha = 1;
      // 좌우 절벽 실루엣
      c.fillStyle = th.side;
      c.beginPath(); c.moveTo(-10, hz + 4); c.lineTo(-10, hz - 56);
      c.quadraticCurveTo(40 - par * 0.2, hz - 66, 92 - par * 0.2, hz - 26);
      c.quadraticCurveTo(118 - par * 0.2, hz - 8, 138 - par * 0.2, hz + 4); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(W + 10, hz + 4); c.lineTo(W + 10, hz - 44);
      c.quadraticCurveTo(W - 46 - par * 0.2, hz - 58, W - 92 - par * 0.2, hz - 24);
      c.quadraticCurveTo(W - 116 - par * 0.2, hz - 10, W - 140 - par * 0.2, hz + 4); c.closePath(); c.fill();
    } else if (themeKey === 'neon') {
      // 2겹 스카이라인
      for (var lay = 0; lay < 2; lay++) {
        var off = -par * (0.18 + lay * 0.22);
        var col = lay === 0 ? 'rgba(58,18,104,0.85)' : '#0a0518';
        var bw = lay === 0 ? 30 : 24;
        for (var bi = 0; bi < 18; bi++) {
          var bx = ((bi * 47 + lay * 23 + off) % (W + 120)) - 60;
          var bh = 26 + ((bi * 53 + lay * 31) % (lay === 0 ? 58 : 44));
          c.fillStyle = col;
          c.fillRect(bx, hz + 4 - bh, bw, bh);
          if (lay === 1) {
            // 불 켜진 창문
            var cols = ['#22e6ff', '#ff4fd8', '#ffd24a', '#9d7bff'];
            for (var wy = 0; wy < Math.floor(bh / 9); wy++) {
              for (var wx = 0; wx < 3; wx++) {
                if (((bi * 7 + wy * 3 + wx * 5 + Math.floor(t * 0.6 + bi)) % 5) === 0) continue;
                c.fillStyle = rgba(cols[(bi + wy + wx) % 4], 0.75);
                c.fillRect(bx + 4 + wx * 7, hz + 4 - bh + 5 + wy * 9, 4, 4);
              }
            }
          }
        }
      }
      // 네온 수평선 글로우
      var ng = c.createLinearGradient(0, hz - 40, 0, hz + 4);
      ng.addColorStop(0, 'rgba(255,79,210,0)'); ng.addColorStop(1, 'rgba(255,79,210,0.4)');
      c.fillStyle = ng; c.fillRect(0, hz - 40, W, 44);
    } else if (themeKey === 'autumn') {
      // 겹겹 산등성이
      for (var mL = 0; mL < 3; mL++) {
        var y0 = hz - 12 - mL * 26;
        var col2 = ['#7a3436', '#5b2630', '#36161f'][mL];
        c.fillStyle = col2;
        c.beginPath(); c.moveTo(-10, hz + 6);
        c.lineTo(-10, y0 - 10);
        for (var mx = 0; mx <= W + 20; mx += 30) {
          c.lineTo(mx - par * (0.12 + mL * 0.1), y0 - 22 - Math.sin((mx + mL * 90) * 0.018) * 20 - Math.sin((mx + mL * 40) * 0.045) * 9);
        }
        c.lineTo(W + 10, hz + 6); c.closePath(); c.fill();
      }
      // 안개 띠
      c.fillStyle = 'rgba(255,190,130,0.16)'; c.fillRect(0, hz - 30, W, 12);
      c.fillStyle = 'rgba(255,190,130,0.1)'; c.fillRect(0, hz - 54, W, 8);
    } else if (themeKey === 'snow') {
      for (var sL = 0; sL < 2; sL++) {
        var sy0 = hz - 16 - sL * 34;
        c.fillStyle = sL === 0 ? '#8fb2dc' : '#cfe2f7';
        c.beginPath(); c.moveTo(-10, hz + 6); c.lineTo(-10, sy0 - 6);
        for (var smx = 0; smx <= W + 20; smx += 24) {
          var peak = Math.sin((smx + sL * 60) * 0.02) * 22 + Math.sin((smx + sL * 20) * 0.05) * 10;
          c.lineTo(smx - par * (0.1 + sL * 0.08), sy0 - 26 - Math.abs(peak) - (sL === 0 ? 14 : 0));
        }
        c.lineTo(W + 10, hz + 6); c.closePath(); c.fill();
        // 눈 덮인 능선 하이라이트
        if (sL === 1) {
          c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2; c.beginPath();
          for (var hx = -10; hx <= W + 10; hx += 8) {
            var hy = sy0 - 26 - Math.abs(Math.sin((hx + 60) * 0.02) * 22 + Math.sin((hx + 20) * 0.05) * 10) - 14;
            if (hx === -10) c.moveTo(hx, hy + 2); else c.lineTo(hx - par * 0.18, hy + 2);
          }
          c.stroke();
        }
      }
    }
    // 안개(수평선 보정)
    var fg = c.createLinearGradient(0, hz - 44, 0, hz + 8);
    fg.addColorStop(0, rgba(th.fog, 0)); fg.addColorStop(1, rgba(th.fog, 0.55));
    c.fillStyle = fg; c.fillRect(0, hz - 44, W, 52);
    c.restore();
  }

  // ==========================================================================
  //  2) 플레이어 빈티지 쿠페 (후면 뷰 · 드리프트 기울기 · 브레이크등 · 니트로 불꽃)
  // ==========================================================================
  function drawPlayerCoupe(c, x, y, w, opt) {
    opt = opt || {};
    var t = opt.t || 0;
    var hw = w / 2, hh = w * 0.36;
    var steer = opt.steer || 0;          // -1..1
    var drift = opt.drift || 0;          // 0..1
    var brake = opt.brake || 0;          // 0..1
    var nitro = opt.nitro || 0;          // 0..1
    var bounce = Math.sin(t * 21) * 0.5 + Math.sin(t * 13.3) * 0.5;

    c.save();
    c.translate(x, y + bounce * w * 0.004);

    // 바닥 그림자
    ell(c, 0, hh * 0.92, hw * 1.02, hh * 0.2, 'rgba(0,0,0,0.5)');

    // 몸체 회전(드리프트 기울기)
    c.save();
    c.rotate(steer * (0.045 + 0.16 * drift));
    c.translate(steer * hw * 0.05, 0);

    // ---- 바퀴 (좌우)
    for (var wi = -1; wi <= 1; wi += 2) {
      var wx = wi * hw * 0.74 - hw * 0.02;
      rr(c, wx - hw * 0.14, hh * 0.42, hw * 0.28, hh * 0.56, hw * 0.06);
      c.fillStyle = '#121018'; c.fill();
      rr(c, wx - hw * 0.075, hh * 0.55, hw * 0.15, hh * 0.3, hw * 0.04);
      c.fillStyle = '#3a3440'; c.fill();
      c.fillStyle = 'rgba(255,220,170,0.28)';
      c.fillRect(wx - hw * 0.02, hh * 0.56, hw * 0.04, hh * 0.28);
    }

    // ---- 배기 불꽃 (니트로)
    if (nitro > 0.02) {
      for (var fi = -1; fi <= 1; fi += 2) {
        var fx = fi * hw * 0.34, fy = hh * 0.78;
        var fl = (0.5 + 0.5 * Math.sin(t * 42 + fi)) * nitro;
        var len = hh * (0.5 + 0.75 * fl) * (0.6 + nitro * 0.8);
        var fg2 = c.createLinearGradient(fx, fy, fx, fy + len);
        fg2.addColorStop(0, 'rgba(255,255,255,0.95)'); fg2.addColorStop(0.3, 'rgba(255,214,90,0.9)');
        fg2.addColorStop(0.7, 'rgba(255,110,40,0.6)'); fg2.addColorStop(1, 'rgba(255,60,20,0)');
        c.fillStyle = fg2;
        c.beginPath();
        c.moveTo(fx - hw * 0.09, fy); c.quadraticCurveTo(fx - hw * 0.13, fy + len * 0.6, fx, fy + len);
        c.quadraticCurveTo(fx + hw * 0.13, fy + len * 0.6, fx + hw * 0.09, fy); c.closePath(); c.fill();
        ell(c, fx, fy + len * 0.16, hw * 0.07, hh * 0.09, 'rgba(120,200,255,0.85)');
      }
    }

    // ---- 차체 실루엣 (클래식 쿠페 후면)
    c.beginPath();
    c.moveTo(-hw * 0.66, -hh * 0.8);                       // 루프 좌상
    c.quadraticCurveTo(-hw * 0.82, -hh * 0.74, -hw * 0.86, -hh * 0.2); // C필러
    c.quadraticCurveTo(-hw * 0.98, hh * 0.1, -hw * 0.96, hh * 0.56);   // 펜더
    c.quadraticCurveTo(-hw * 0.96, hh * 0.72, -hw * 0.8, hh * 0.74);
    c.lineTo(hw * 0.8, hh * 0.74);
    c.quadraticCurveTo(hw * 0.96, hh * 0.72, hw * 0.96, hh * 0.56);
    c.quadraticCurveTo(hw * 0.98, hh * 0.1, hw * 0.86, -hh * 0.2);
    c.quadraticCurveTo(hw * 0.82, -hh * 0.74, hw * 0.66, -hh * 0.8);
    c.closePath();
    c.fillStyle = lg(c, 0, -hh * 0.8, 0, hh * 0.74, [[0, '#fff6e2'], [0.42, '#f4dcb4'], [0.78, '#d8ad7c'], [1, '#a97a52']]);
    c.fill();
    c.strokeStyle = 'rgba(70,40,20,0.55)'; c.lineWidth = Math.max(1, w * 0.008); c.stroke();

    // ---- 루프 하이라이트 & 사이드 미러
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = Math.max(1, w * 0.012);
    c.beginPath(); c.moveTo(-hw * 0.56, -hh * 0.72); c.quadraticCurveTo(0, -hh * 0.8, hw * 0.56, -hh * 0.72); c.stroke();
    for (var mi = -1; mi <= 1; mi += 2) {
      rr(c, mi * hw * 0.98 - hw * 0.09, -hh * 0.24, hw * 0.18, hh * 0.14, hw * 0.03);
      c.fillStyle = '#e8cfa8'; c.fill();
    }

    // ---- 레이싱 스트라이프 (오렌지)
    c.save();
    c.beginPath();
    c.moveTo(-hw * 0.66, -hh * 0.8); c.lineTo(hw * 0.66, -hh * 0.8);
    c.lineTo(hw * 0.86, -hh * 0.2); c.lineTo(hw * 0.96, hh * 0.56); c.lineTo(hw * 0.8, hh * 0.74);
    c.lineTo(-hw * 0.8, hh * 0.74); c.lineTo(-hw * 0.96, hh * 0.56); c.lineTo(-hw * 0.86, -hh * 0.2);
    c.closePath(); c.clip();
    c.fillStyle = '#ff7a2f';
    c.fillRect(-hw * 0.11, -hh, hw * 0.22, hh * 2);
    c.fillStyle = 'rgba(255,220,150,0.85)';
    c.fillRect(-hw * 0.135, -hh, hw * 0.03, hh * 2);
    c.fillRect(hw * 0.105, -hh, hw * 0.03, hh * 2);
    c.restore();

    // ---- 뒷유리
    rr(c, -hw * 0.5, -hh * 0.68, hw, hh * 0.44, hw * 0.08);
    c.fillStyle = lg(c, 0, -hh * 0.68, 0, -hh * 0.24, [[0, '#2a6a78'], [0.5, '#164450'], [1, '#0c2a33']]);
    c.fill();
    c.save(); c.beginPath(); c.rect(-hw * 0.5, -hh * 0.68, hw, hh * 0.44); c.clip();
    c.globalAlpha = 0.5; c.fillStyle = '#bfeaf2';
    c.beginPath(); c.moveTo(-hw * 0.42, -hh * 0.24); c.lineTo(-hw * 0.12, -hh * 0.7); c.lineTo(hw * 0.02, -hh * 0.7); c.lineTo(-hw * 0.28, -hh * 0.24); c.closePath(); c.fill();
    c.globalAlpha = 0.28;
    c.beginPath(); c.moveTo(hw * 0.08, -hh * 0.24); c.lineTo(hw * 0.34, -hh * 0.7); c.lineTo(hw * 0.42, -hh * 0.7); c.lineTo(hw * 0.16, -hh * 0.24); c.closePath(); c.fill();
    c.restore();
    // 유리 프레임
    rr(c, -hw * 0.5, -hh * 0.68, hw, hh * 0.44, hw * 0.08);
    c.strokeStyle = 'rgba(90,60,35,0.8)'; c.lineWidth = Math.max(1, w * 0.01); c.stroke();

    // ---- 루프 카메라 (주인공의 빈티지 레인지파인더!)
    if (w > 44) {
      var camY = -hh * 0.9;
      rr(c, -hw * 0.36, camY - hh * 0.1, hw * 0.72, hh * 0.13, hw * 0.03);
      c.fillStyle = '#2c2a33'; c.fill();      // 루프랙 바
      rr(c, -hw * 0.16, camY - hh * 0.3, hw * 0.32, hh * 0.24, hw * 0.035);
      c.fillStyle = '#15131b'; c.fill();      // 카메라 바디
      c.fillStyle = '#c9c4d4'; c.fillRect(-hw * 0.16, camY - hh * 0.3, hw * 0.32, hh * 0.05);
      ell(c, 0, camY - hh * 0.17, hw * 0.075, hw * 0.075, '#3a3a48');
      ell(c, 0, camY - hh * 0.17, hw * 0.045, hw * 0.045, '#7fd8ff');
      ell(c, -hw * 0.02, camY - hh * 0.19, hw * 0.018, hw * 0.018, 'rgba(255,255,255,0.9)');
      if (opt.flash > 0) ell(c, hw * 0.1, camY - hh * 0.27, hw * 0.12 * opt.flash, hw * 0.12 * opt.flash, 'rgba(255,255,255,0.9)');
    }

    // ---- 트렁크 라인 · 번호판
    c.strokeStyle = 'rgba(110,70,40,0.5)'; c.lineWidth = Math.max(1, w * 0.008);
    c.beginPath(); c.moveTo(-hw * 0.78, hh * 0.1); c.lineTo(hw * 0.78, hh * 0.1); c.stroke();
    rr(c, -hw * 0.24, hh * 0.14, hw * 0.48, hh * 0.17, hw * 0.025);
    c.fillStyle = '#fffdf4'; c.fill();
    c.strokeStyle = '#6a5a4a'; c.lineWidth = Math.max(1, w * 0.006); c.stroke();
    if (w > 60) txt(c, '달빛 1986', 0, hh * 0.23, hh * 0.115, '#2b2b33', 'center', 900);

    // ---- 테일램프 (브레이크/드리프트 시 발광)
    var glowK = Math.max(brake, drift * 0.85);
    for (var ti = -1; ti <= 1; ti += 2) {
      c.save();
      if (glowK > 0.05) { c.shadowColor = '#ff3a2a'; c.shadowBlur = hw * 0.5 * glowK; }
      rr(c, ti * hw * 0.7 - hw * 0.14, hh * 0.02, hw * 0.28, hh * 0.2, hw * 0.04);
      c.fillStyle = glowK > 0.05 ? mix('#c8171f', '#ff4a34', glowK) : '#a0141c';
      c.fill();
      c.restore();
      // 앰버 방향등
      rr(c, ti * hw * 0.7 - hw * 0.09, hh * 0.055, hw * 0.08, hh * 0.05, hw * 0.02);
      c.fillStyle = '#ffb03a'; c.fill();
      rr(c, ti * hw * 0.7 + hw * 0.01, hh * 0.055, hw * 0.08, hh * 0.05, hw * 0.02);
      c.fillStyle = glowK > 0.05 ? rgba('#ff8a5a', 0.55 + glowK * 0.45) : 'rgba(160,30,30,0.8)'; c.fill();
    }

    // ---- 크롬 범퍼
    rr(c, -hw * 0.94, hh * 0.42, hw * 1.88, hh * 0.15, hh * 0.075);
    c.fillStyle = lg(c, 0, hh * 0.42, 0, hh * 0.57, [[0, '#f6f2ea'], [0.45, '#b8b2ac'], [1, '#6c6660']]);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-hw * 0.86, hh * 0.445, hw * 1.72, hh * 0.03);

    // ---- 배기 파이프
    for (var ei = -1; ei <= 1; ei += 2) {
      ell(c, ei * hw * 0.34, hh * 0.7, hw * 0.065, hh * 0.065, '#1b1a22');
      ell(c, ei * hw * 0.34, hh * 0.7, hw * 0.04, hh * 0.04, '#5a5666');
    }
    c.restore(); // rotate
    c.restore();
  }

  // ==========================================================================
  //  3) 라이벌 차량 3종 (민혁 스포츠카 · 세아 클래식 바이크 · 유진 랠리 머신)
  // ==========================================================================
  var RIVALS = {
    sport: { w: 560, aspect: 0.62, h: 174, name: '블레이즈 GT' },
    bike: { w: 330, aspect: 1.0, h: 165, name: '미드나이트 캣' },
    rally: { w: 540, aspect: 0.7, h: 189, name: '그랑프리 랠리 #7' }
  };

  function drawSportCar(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var hw = w / 2, hh = w * 0.31;
    c.save(); c.translate(x, y);
    ell(c, 0, hh * 0.9, hw * 1.02, hh * 0.18, 'rgba(0,0,0,0.5)');
    // 타이어
    for (var wi = -1; wi <= 1; wi += 2) { rr(c, wi * hw * 0.76 - hw * 0.13, hh * 0.36, hw * 0.26, hh * 0.6, hw * 0.05); c.fillStyle = '#0d0d12'; c.fill(); }
    // 차체 (낮고 넓은 스포츠카)
    c.beginPath();
    c.moveTo(-hw * 0.52, -hh * 0.62); c.quadraticCurveTo(-hw * 0.7, -hh * 0.56, -hw * 0.74, -hh * 0.06);
    c.quadraticCurveTo(-hw * 0.99, hh * 0.12, -hw * 0.98, hh * 0.56);
    c.quadraticCurveTo(-hw * 0.96, hh * 0.7, -hw * 0.82, hh * 0.7); c.lineTo(hw * 0.82, hh * 0.7);
    c.quadraticCurveTo(hw * 0.96, hh * 0.7, hw * 0.98, hh * 0.56);
    c.quadraticCurveTo(hw * 0.99, hh * 0.12, hw * 0.74, -hh * 0.06);
    c.quadraticCurveTo(hw * 0.7, -hh * 0.56, hw * 0.52, -hh * 0.62); c.closePath();
    c.fillStyle = lg(c, 0, -hh * 0.62, 0, hh * 0.7, [[0, '#ff5a60'], [0.45, '#e11f34'], [1, '#7d0c1c']]); c.fill();
    c.strokeStyle = 'rgba(40,0,8,0.6)'; c.lineWidth = Math.max(1, w * 0.008); c.stroke();
    // 흰 센터 스트라이프
    c.fillStyle = '#fff4ec'; c.fillRect(-hw * 0.075, -hh * 0.62, hw * 0.05, hh * 1.3); c.fillRect(hw * 0.025, -hh * 0.62, hw * 0.05, hh * 1.3);
    // 리어 윙
    rr(c, -hw * 0.78, -hh * 0.85, hw * 1.56, hh * 0.14, hw * 0.03); c.fillStyle = '#16161c'; c.fill();
    for (var st = -1; st <= 1; st += 2) { c.fillStyle = '#16161c'; c.fillRect(st * hw * 0.5 - hw * 0.045, -hh * 0.75, hw * 0.09, hh * 0.3); }
    // 뒷유리
    rr(c, -hw * 0.42, -hh * 0.5, hw * 0.84, hh * 0.34, hw * 0.07);
    c.fillStyle = lg(c, 0, -hh * 0.5, 0, -hh * 0.16, [[0, '#3a4a66'], [1, '#0f1726']]); c.fill();
    c.save(); c.beginPath(); c.rect(-hw * 0.42, -hh * 0.5, hw * 0.84, hh * 0.34); c.clip();
    c.globalAlpha = 0.4; c.fillStyle = '#cfe2ff'; c.beginPath(); c.moveTo(-hw * 0.36, -hh * 0.16); c.lineTo(-hw * 0.1, -hh * 0.5); c.lineTo(hw * 0.02, -hh * 0.5); c.lineTo(-hw * 0.24, -hh * 0.16); c.closePath(); c.fill(); c.restore();
    // 머플러 디퓨저
    rr(c, -hw * 0.9, hh * 0.56, hw * 1.8, hh * 0.16, hh * 0.07); c.fillStyle = '#14141a'; c.fill();
    for (var ex = -1; ex <= 1; ex += 2) { rr(c, ex * hw * 0.2 - hw * 0.07, hh * 0.56, hw * 0.14, hh * 0.12, hw * 0.03); c.fillStyle = '#4a4a55'; c.fill(); }
    // 쿼드 라운드 테일램프
    var lit = opt.brake ? 1 : 0.72;
    for (var side = -1; side <= 1; side += 2) for (var k = 0; k < 2; k++) {
      var lx = side * (hw * 0.62 + k * hw * 0.15);
      c.save(); c.shadowColor = '#ff2a2a'; c.shadowBlur = hw * 0.18 * lit;
      ell(c, lx, hh * 0.13, hw * 0.055, hh * 0.075, opt.brake ? '#ff5a48' : '#ff2d2d'); c.restore();
      ell(c, lx - hw * 0.012, hh * 0.11, hw * 0.018, hh * 0.025, 'rgba(255,235,220,0.9)');
    }
    // 번호판
    rr(c, -hw * 0.13, hh * 0.34, hw * 0.26, hh * 0.14, hw * 0.02); c.fillStyle = '#101014'; c.fill();
    if (w > 60) txt(c, 'MIN 01', 0, hh * 0.41, hh * 0.1, '#ffd24a', 'center', 900);
    c.restore();
  }

  function drawBike(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var hw = w / 2, hh = w * 0.5;
    c.save(); c.translate(x, y);
    ell(c, 0, hh * 0.92, hw * 0.72, hh * 0.14, 'rgba(0,0,0,0.5)');
    // 뒷바퀴
    ell(c, 0, hh * 0.5, hw * 0.42, hh * 0.42, '#111116');
    ell(c, 0, hh * 0.5, hw * 0.28, hh * 0.28, '#2c2c36');
    ell(c, 0, hh * 0.5, hw * 0.12, hh * 0.12, '#8a8a98');
    // 듀얼 쇼크 · 스윙암
    for (var sd = -1; sd <= 1; sd += 2) { c.strokeStyle = '#b8b8c4'; c.lineWidth = Math.max(1.5, w * 0.03); c.beginPath(); c.moveTo(sd * hw * 0.42, hh * 0.46); c.lineTo(sd * hw * 0.28, -hh * 0.06); c.stroke(); }
    // 리어 펜더 · 시트
    rr(c, -hw * 0.44, hh * 0.16, hw * 0.88, hh * 0.16, hw * 0.08); c.fillStyle = '#7a1424'; c.fill();
    rr(c, -hw * 0.3, -hh * 0.2, hw * 0.6, hh * 0.14, hw * 0.05); c.fillStyle = '#1c1c24'; c.fill();
    // 테일램프
    c.save(); c.shadowColor = '#ff3050'; c.shadowBlur = hw * 0.4;
    ell(c, 0, hh * 0.22, hw * 0.14, hh * 0.09, '#ff3854'); c.restore();
    ell(c, 0, hh * 0.22, hw * 0.05, hh * 0.035, '#fff0f0');
    // 배기관
    c.strokeStyle = '#c9c9d4'; c.lineWidth = Math.max(2, w * 0.055); c.lineCap = 'round';
    c.beginPath(); c.moveTo(hw * 0.3, hh * 0.36); c.lineTo(hw * 0.56, hh * 0.3); c.stroke();
    // 라이더 (등)
    c.beginPath();
    c.moveTo(-hw * 0.36, hh * 0.06); c.quadraticCurveTo(-hw * 0.46, -hh * 0.42, -hw * 0.26, -hh * 0.54);
    c.lineTo(hw * 0.26, -hh * 0.54); c.quadraticCurveTo(hw * 0.46, -hh * 0.42, hw * 0.36, hh * 0.06); c.closePath();
    c.fillStyle = lg(c, 0, -hh * 0.54, 0, hh * 0.06, [[0, '#2a2a38'], [1, '#16161e']]); c.fill();
    // 재킷 네온 스트라이프
    c.strokeStyle = '#ff4fd8'; c.lineWidth = Math.max(1.5, w * 0.03);
    c.beginPath(); c.moveTo(-hw * 0.26, -hh * 0.3); c.lineTo(hw * 0.26, -hh * 0.3); c.stroke();
    // 목 스카프 (흩날림)
    var sc = Math.sin(t * 9) * hw * 0.06;
    c.fillStyle = '#ff4fd8';
    c.beginPath(); c.moveTo(-hw * 0.2, -hh * 0.52); c.quadraticCurveTo(-hw * 0.75 + sc, -hh * 0.5 + sc, -hw * 0.92 + sc, -hh * 0.3);
    c.quadraticCurveTo(-hw * 0.62, -hh * 0.42, -hw * 0.08, -hh * 0.44); c.closePath(); c.fill();
    // 헬멧
    ell(c, 0, -hh * 0.68, hw * 0.3, hh * 0.26, '#fff2f8');
    ell(c, 0, -hh * 0.72, hw * 0.3, hh * 0.2, '#ff4fd8');
    rr(c, -hw * 0.22, -hh * 0.74, hw * 0.44, hh * 0.1, hw * 0.04); c.fillStyle = '#16161e'; c.fill();  // 헬멧 뒷면 스트라이프
    c.restore();
  }

  function drawRallyCar(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var hw = w / 2, hh = w * 0.35;
    c.save(); c.translate(x, y);
    ell(c, 0, hh * 0.92, hw * 1.0, hh * 0.18, 'rgba(0,0,0,0.5)');
    for (var wi = -1; wi <= 1; wi += 2) { rr(c, wi * hw * 0.76 - hw * 0.14, hh * 0.36, hw * 0.28, hh * 0.6, hw * 0.05); c.fillStyle = '#0d0d12'; c.fill(); }
    // 박스형 해치백
    c.beginPath();
    c.moveTo(-hw * 0.7, -hh * 0.66); c.lineTo(hw * 0.7, -hh * 0.66);
    c.quadraticCurveTo(hw * 0.82, -hh * 0.6, hw * 0.86, -hh * 0.1);
    c.quadraticCurveTo(hw * 0.98, hh * 0.2, hw * 0.95, hh * 0.62); c.lineTo(-hw * 0.95, hh * 0.62);
    c.quadraticCurveTo(-hw * 0.98, hh * 0.2, -hw * 0.86, -hh * 0.1);
    c.quadraticCurveTo(-hw * 0.82, -hh * 0.6, -hw * 0.7, -hh * 0.66); c.closePath();
    c.fillStyle = lg(c, 0, -hh * 0.66, 0, hh * 0.62, [[0, '#4d8ef0'], [0.5, '#1e56c8'], [1, '#103a8f']]); c.fill();
    c.strokeStyle = 'rgba(5,20,60,0.7)'; c.lineWidth = Math.max(1, w * 0.008); c.stroke();
    // 옐로 하단 밴드
    c.save(); c.beginPath(); c.rect(-hw, hh * 0.24, w, hh * 0.4); c.clip();
    c.fillStyle = '#ffd23a'; c.fillRect(-hw, hh * 0.24, w, hh * 0.4);
    c.fillStyle = '#1e56c8'; for (var ch = -3; ch <= 3; ch++) { c.beginPath(); c.moveTo(ch * hw * 0.3 - hw * 0.08, hh * 0.24); c.lineTo(ch * hw * 0.3 + hw * 0.08, hh * 0.24); c.lineTo(ch * hw * 0.3 + hw * 0.2, hh * 0.64); c.lineTo(ch * hw * 0.3 + hw * 0.04, hh * 0.64); c.closePath(); c.fill(); }
    c.restore();
    // 리어 윙 (큰 스포일러)
    rr(c, -hw * 0.8, -hh * 0.92, hw * 1.6, hh * 0.15, hw * 0.03); c.fillStyle = '#f4f6ff'; c.fill();
    c.fillStyle = '#ffd23a'; c.fillRect(-hw * 0.3, -hh * 0.92, hw * 0.6, hh * 0.15);
    for (var sp = -1; sp <= 1; sp += 2) { c.fillStyle = '#101018'; c.fillRect(sp * hw * 0.56 - hw * 0.04, -hh * 0.8, hw * 0.08, hh * 0.24); }
    // 루프 스쿱
    rr(c, -hw * 0.12, -hh * 0.8, hw * 0.24, hh * 0.16, hw * 0.03); c.fillStyle = '#101018'; c.fill();
    // 뒷유리
    rr(c, -hw * 0.56, -hh * 0.58, hw * 1.12, hh * 0.38, hw * 0.05);
    c.fillStyle = lg(c, 0, -hh * 0.58, 0, -hh * 0.2, [[0, '#5a7aa6'], [1, '#0e1a2e']]); c.fill();
    c.save(); c.beginPath(); c.rect(-hw * 0.56, -hh * 0.58, hw * 1.12, hh * 0.38); c.clip();
    c.globalAlpha = 0.35; c.fillStyle = '#e6f0ff'; c.beginPath(); c.moveTo(-hw * 0.5, -hh * 0.2); c.lineTo(-hw * 0.16, -hh * 0.58); c.lineTo(0, -hh * 0.58); c.lineTo(-hw * 0.34, -hh * 0.2); c.closePath(); c.fill(); c.restore();
    // 머드플랩
    for (var mf = -1; mf <= 1; mf += 2) { rr(c, mf * hw * 0.74 - hw * 0.1, hh * 0.6, hw * 0.2, hh * 0.26, hw * 0.03); c.fillStyle = '#14141c'; c.fill(); }
    // 테일램프 (2클러스터)
    c.save(); c.shadowColor = '#ff3030'; c.shadowBlur = hw * 0.2;
    for (var tl = -1; tl <= 1; tl += 2) { rr(c, tl * hw * 0.74 - hw * 0.11, hh * 0.0, hw * 0.22, hh * 0.17, hw * 0.04); c.fillStyle = '#ff3a34'; c.fill(); }
    c.restore();
    // 번호판 + "7"
    rr(c, -hw * 0.16, hh * 0.14, hw * 0.32, hh * 0.2, hw * 0.03); c.fillStyle = '#ffd23a'; c.fill();
    if (w > 60) txt(c, '07', 0, hh * 0.245, hh * 0.17, '#0b1c4a', 'center', 900);
    c.restore();
  }

  function drawRivalCar(c, type, cx, cy, size, opt) {
    if (type === 'bike') drawBike(c, cx, cy, size, opt);
    else if (type === 'rally') drawRallyCar(c, cx, cy, size, opt);
    else drawSportCar(c, cx, cy, size, opt);
  }

  // ==========================================================================
  //  4) 도로 소품 12종
  // ==========================================================================
  function drawPalm(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 1.35; c.save(); c.translate(x, y);
    var lean = Math.sin(t * 1.1 + (opt.seed || 0)) * 0.03;
    c.save(); c.rotate(lean);
    // 줄기
    c.beginPath(); c.moveTo(-w * 0.06, h * 0.5); c.quadraticCurveTo(w * 0.04, h * 0.1, w * 0.02, -h * 0.14);
    c.lineTo(w * 0.1, -h * 0.13); c.quadraticCurveTo(w * 0.12, h * 0.12, w * 0.045, h * 0.5); c.closePath();
    c.fillStyle = lg(c, -w * 0.06, 0, w * 0.12, 0, [[0, '#5a3824'], [0.6, '#8a5a34'], [1, '#3f2414']]); c.fill();
    // 잎 (7장)
    for (var i = 0; i < 7; i++) {
      var a = -Math.PI * 0.94 + i * (Math.PI * 0.88 / 6) + Math.sin(t * 1.6 + i) * 0.05;
      var len = w * (0.42 + (i % 2) * 0.08);
      var tx = w * 0.06 + Math.cos(a) * len, ty = -h * 0.14 + Math.sin(a) * len * 0.62;
      c.beginPath(); c.moveTo(w * 0.06, -h * 0.14);
      c.quadraticCurveTo(w * 0.06 + Math.cos(a) * len * 0.5 - Math.sin(a) * w * 0.1, -h * 0.14 + Math.sin(a) * len * 0.3, tx, ty);
      c.quadraticCurveTo(w * 0.06 + Math.cos(a) * len * 0.5 + Math.sin(a) * w * 0.1, -h * 0.14 + Math.sin(a) * len * 0.42, w * 0.06, -h * 0.14);
      c.closePath(); c.fillStyle = i % 2 ? '#1f5a3a' : '#2d7346'; c.fill();
    }
    ell(c, w * 0.06, -h * 0.14, w * 0.07, w * 0.05, '#4a2e1a');
    c.restore(); c.restore();
  }

  function drawLamp(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, neon = opt.theme === 'neon' || opt.neon;
    var h = w * 2.6; c.save(); c.translate(x, y);
    c.fillStyle = '#2a2a36'; c.fillRect(-w * 0.05, -h * 0.3, w * 0.1, h * 0.8);
    c.fillStyle = '#3a3a48'; c.fillRect(-w * 0.16, h * 0.46, w * 0.32, h * 0.05);
    c.beginPath(); c.moveTo(0, -h * 0.3); c.quadraticCurveTo(w * 0.02, -h * 0.42, w * 0.3, -h * 0.42); c.lineTo(w * 0.3, -h * 0.38); c.quadraticCurveTo(w * 0.05, -h * 0.38, w * 0.03, -h * 0.3); c.closePath(); c.fillStyle = '#2a2a36'; c.fill();
    var col = neon ? (opt.alt ? '#22e6ff' : '#ff4fd8') : (opt.theme === 'snow' ? '#cfe9ff' : '#ffe2a0');
    c.save(); c.shadowColor = col; c.shadowBlur = w * 0.55;
    rr(c, w * 0.2, -h * 0.41, w * 0.22, h * 0.045, w * 0.03); c.fillStyle = col; c.fill();
    c.restore();
    ell(c, w * 0.31, -h * 0.38, w * 0.42, w * 0.32, rg(c, w * 0.31, -h * 0.38, 0, w * 0.31, -h * 0.38, w * 0.42, [[0, rgba(col, 0.35)], [1, rgba(col, 0)]]));
    c.restore();
  }

  function drawRock(c, x, y, w, opt) {
    opt = opt || {}; var th = opt.theme || 'sunset';
    var col = th === 'snow' ? ['#e8f4ff', '#a9c8e8', '#6d92bd'] : th === 'neon' ? ['#3a3355', '#221d36', '#12101e'] : ['#8a6a5a', '#5a4438', '#3a2a22'];
    c.save(); c.translate(x, y);
    c.beginPath(); c.moveTo(-w * 0.5, w * 0.28); c.lineTo(-w * 0.36, -w * 0.14); c.lineTo(-w * 0.08, -w * 0.3); c.lineTo(w * 0.24, -w * 0.2); c.lineTo(w * 0.5, w * 0.1); c.lineTo(w * 0.42, w * 0.3); c.closePath();
    c.fillStyle = lg(c, -w * 0.4, -w * 0.3, w * 0.4, w * 0.3, [[0, col[0]], [0.5, col[1]], [1, col[2]]]); c.fill();
    c.fillStyle = rgba(col[0], 0.55); c.beginPath(); c.moveTo(-w * 0.36, -w * 0.14); c.lineTo(-w * 0.08, -w * 0.3); c.lineTo(w * 0.06, -w * 0.16); c.lineTo(-w * 0.22, 0); c.closePath(); c.fill();
    c.restore();
  }

  function drawPine(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 1.5; c.save(); c.translate(x, y);
    c.fillStyle = '#4a3324'; c.fillRect(-w * 0.06, h * 0.26, w * 0.12, h * 0.24);
    for (var i = 0; i < 4; i++) {
      var yy = h * 0.3 - i * h * 0.2, ww = w * (0.5 - i * 0.1);
      c.beginPath(); c.moveTo(0, yy - h * 0.28); c.lineTo(ww, yy); c.lineTo(-ww, yy); c.closePath();
      c.fillStyle = i % 2 ? '#1f4a46' : '#2a5e58'; c.fill();
      // 눈 덮임
      c.beginPath(); c.moveTo(0, yy - h * 0.28); c.lineTo(ww * 0.62, yy - h * 0.08); c.quadraticCurveTo(ww * 0.2, yy - h * 0.12, 0, yy - h * 0.16); c.quadraticCurveTo(-ww * 0.3, yy - h * 0.1, -ww * 0.62, yy - h * 0.08); c.closePath();
      c.fillStyle = 'rgba(240,250,255,0.92)'; c.fill();
    }
    c.restore();
  }

  function drawMaple(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, seed = opt.seed || 0;
    var h = w * 1.32; c.save(); c.translate(x, y);
    c.fillStyle = '#4a2a1c'; c.fillRect(-w * 0.06, h * 0.1, w * 0.12, h * 0.4);
    c.strokeStyle = '#4a2a1c'; c.lineWidth = w * 0.05; c.beginPath(); c.moveTo(0, h * 0.12); c.lineTo(-w * 0.16, -h * 0.06); c.moveTo(0, h * 0.12); c.lineTo(w * 0.18, -h * 0.02); c.stroke();
    var cols = ['#d9382a', '#f0602e', '#ff8a34', '#ffb347', '#b8241f'];
    var blobs = [[0, -h * 0.2, 0.42], [-0.28, -h * 0.08, 0.3], [0.3, -h * 0.1, 0.32], [-0.12, -h * 0.32, 0.28], [0.16, -h * 0.3, 0.26], [0.02, 0.0, 0.34]];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i], sway = Math.sin(t * 1.4 + i + seed) * w * 0.01;
      ell(c, b[0] * w + sway, b[1], w * b[2], w * b[2] * 0.86, cols[i % cols.length]);
    }
    for (var k = 0; k < 5; k++) { ell(c, (k - 2) * w * 0.16 + Math.sin(t * 2 + k + seed) * w * 0.03, -h * 0.24 + (k % 2) * w * 0.18, w * 0.035, w * 0.025, '#ffd27a'); }
    c.restore();
  }

  function drawBuilding(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, seed = opt.seed || 1;
    var h = w * (1.4 + (seed % 3) * 0.3); c.save(); c.translate(x, y);
    var pal = seed % 3 === 0 ? '#120a26' : seed % 3 === 1 ? '#1a0f34' : '#0d0820';
    c.fillStyle = pal; c.fillRect(-w * 0.5, -h * 0.5, w, h);
    c.fillStyle = rgba('#ff4fd8', 0.55); c.fillRect(-w * 0.5, -h * 0.5, w, Math.max(1.5, h * 0.02));
    if (seed % 2) { // 네온 간판
      c.save(); c.shadowColor = '#22e6ff'; c.shadowBlur = w * 0.25;
      rr(c, -w * 0.34, -h * 0.4, w * 0.68, h * 0.12, w * 0.03); c.fillStyle = '#22e6ff'; c.fill(); c.restore();
    }
    var cols = ['#ffd24a', '#22e6ff', '#ff4fd8', '#9d7bff', '#ffe9b8'];
    var rows = Math.floor(h * 0.8 / (w * 0.14));
    for (var r = 0; r < rows; r++) for (var cc = 0; cc < 4; cc++) {
      if (((seed * 13 + r * 7 + cc * 5) % 6) === 0) continue;
      var on = ((seed + r * 3 + cc * 2 + Math.floor(t * 0.4)) % 9) !== 0;
      if (!on) continue;
      c.fillStyle = rgba(cols[(seed + r + cc) % 5], 0.82);
      c.fillRect(-w * 0.4 + cc * w * 0.21, -h * 0.24 + r * w * 0.14, w * 0.13, w * 0.08);
    }
    c.restore();
  }

  function drawSign(c, x, y, w, opt) {
    opt = opt || {}; var th = THEMES[opt.theme] || THEMES.sunset;
    var h = w * 1.15; c.save(); c.translate(x, y);
    c.fillStyle = '#4a4a58'; c.fillRect(-w * 0.04, -h * 0.1, w * 0.08, h * 0.6);
    rr(c, -w * 0.5, -h * 0.48, w, h * 0.5, w * 0.07); c.fillStyle = '#1c2438'; c.fill();
    c.strokeStyle = th.accent; c.lineWidth = Math.max(1.5, w * 0.05); c.stroke();
    // 카메라 아이콘
    rr(c, -w * 0.24, -h * 0.36, w * 0.36, h * 0.22, w * 0.04); c.fillStyle = th.accent; c.fill();
    ell(c, -w * 0.06, -h * 0.25, w * 0.085, w * 0.085, '#1c2438');
    ell(c, -w * 0.06, -h * 0.25, w * 0.045, w * 0.045, th.accent);
    rr(c, -w * 0.14, -h * 0.4, w * 0.12, h * 0.05, w * 0.02); c.fillStyle = th.accent; c.fill();
    if (w > 46) txt(c, 'SNAP', w * 0.2, -h * 0.26, h * 0.085, '#ffffff', 'center', 900);
    c.restore();
  }

  function drawArch(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, neon = opt.theme === 'neon';
    var h = w * 0.62; c.save(); c.translate(x, y);
    var col = neon ? '#ff4fd8' : (opt.theme === 'snow' ? '#7fe6ff' : '#ffb347');
    var col2 = neon ? '#22e6ff' : '#ffffff';
    // 좌우 기둥
    for (var s = -1; s <= 1; s += 2) {
      var px = s * w * 0.44;
      rr(c, px - w * 0.045, -h * 0.5, w * 0.09, h, w * 0.02); c.fillStyle = '#1b1a26'; c.fill();
      c.save(); c.shadowColor = col; c.shadowBlur = w * 0.04;
      rr(c, px - w * 0.016, -h * 0.46, w * 0.032, h * 0.92, w * 0.01); c.fillStyle = col; c.fill(); c.restore();
    }
    // 상단 빔 (아치)
    c.beginPath(); c.moveTo(-w * 0.5, -h * 0.2); c.quadraticCurveTo(0, -h * 0.74, w * 0.5, -h * 0.2); c.lineTo(w * 0.5, -h * 0.02); c.quadraticCurveTo(0, -h * 0.56, -w * 0.5, -h * 0.02); c.closePath();
    c.fillStyle = '#1b1a26'; c.fill();
    c.save(); c.shadowColor = col2; c.shadowBlur = w * 0.035;
    c.strokeStyle = col2; c.lineWidth = Math.max(2, w * 0.016); c.beginPath(); c.moveTo(-w * 0.46, -h * 0.24); c.quadraticCurveTo(0, -h * 0.66, w * 0.46, -h * 0.24); c.stroke(); c.restore();
    // 중앙 램프
    c.save(); c.shadowColor = col; c.shadowBlur = w * 0.09; ell(c, 0, -h * 0.5 + Math.sin(t * 3) * 1.5, w * 0.045, w * 0.045, col); c.restore();
    // 터널 안쪽 어둠 (월드 렌더에서는 도로를 가리지 않도록 생략)
    if (!opt.world) { c.fillStyle = 'rgba(4,4,10,0.55)'; c.fillRect(-w * 0.4, -h * 0.42, w * 0.8, h * 0.42); }
    c.restore();
  }

  function drawFence(c, x, y, w, opt) {
    opt = opt || {}; var th = THEMES[opt.theme] || THEMES.sunset;
    var h = w * 0.36; c.save(); c.translate(x, y);
    for (var i = -1; i <= 1; i++) { c.fillStyle = '#8a8f9c'; c.fillRect(i * w * 0.4 - w * 0.025, -h * 0.22, w * 0.05, h * 0.72); }
    rr(c, -w * 0.5, -h * 0.32, w, h * 0.2, h * 0.08);
    c.fillStyle = lg(c, 0, -h * 0.32, 0, -h * 0.12, [[0, '#eef1f7'], [0.5, '#a9b0be'], [1, '#5d6472']]); c.fill();
    rr(c, -w * 0.5, -h * 0.06, w, h * 0.13, h * 0.06); c.fillStyle = 'rgba(60,64,80,0.85)'; c.fill();
    c.fillStyle = rgba(th.accent, 0.8); c.fillRect(-w * 0.5, -h * 0.3, w * 0.14, h * 0.16);
    c.restore();
  }

  function drawSnowman(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 1.15; c.save(); c.translate(x, y);
    ell(c, 0, h * 0.26, w * 0.42, w * 0.3, '#f2f9ff');
    ell(c, 0, -h * 0.02, w * 0.31, w * 0.24, '#ffffff');
    ell(c, 0, -h * 0.26, w * 0.22, w * 0.2, '#f6fbff');
    // 눈사람 눈·코
    ell(c, -w * 0.075, -h * 0.29, w * 0.025, w * 0.025, '#1a1a24'); ell(c, w * 0.075, -h * 0.29, w * 0.025, w * 0.025, '#1a1a24');
    poly(c, [[0, -h * 0.26], [w * 0.14, -h * 0.23], [0, -h * 0.215]], '#ff8a2e');
    // 스카프
    rr(c, -w * 0.21, -h * 0.15, w * 0.42, h * 0.06, w * 0.02); c.fillStyle = '#e8452e'; c.fill();
    rr(c, w * 0.1, -h * 0.12, w * 0.09, h * 0.16, w * 0.02); c.fillStyle = '#e8452e'; c.fill();
    for (var b = 0; b < 3; b++) ell(c, 0, h * 0.14 + b * h * 0.09, w * 0.03, w * 0.03, '#1a1a24');
    // 양팔
    c.strokeStyle = '#5a3a22'; c.lineWidth = Math.max(1.5, w * 0.035); c.lineCap = 'round';
    c.beginPath(); c.moveTo(-w * 0.3, h * 0.04); c.lineTo(-w * 0.5, -h * 0.1); c.moveTo(w * 0.3, h * 0.04); c.lineTo(w * 0.5, -h * 0.1); c.stroke();
    c.restore();
  }

  function drawFlag(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 1.7; c.save(); c.translate(x, y);
    c.fillStyle = '#d8dae4'; c.fillRect(-w * 0.04, -h * 0.5, w * 0.08, h);
    var fw = w * 0.7, fh = h * 0.3, wob = Math.sin(t * 5 + (opt.seed || 0)) * fw * 0.06;
    c.beginPath(); c.moveTo(w * 0.04, -h * 0.46); c.quadraticCurveTo(w * 0.04 + fw * 0.5, -h * 0.46 + wob, w * 0.04 + fw, -h * 0.42);
    c.lineTo(w * 0.04 + fw, -h * 0.42 + fh); c.quadraticCurveTo(w * 0.04 + fw * 0.5, -h * 0.46 + fh + wob, w * 0.04, -h * 0.46 + fh); c.closePath();
    var th = opt.theme;
    c.fillStyle = th === 'snow' ? '#7fe6ff' : th === 'neon' ? '#ff4fd8' : '#ffd24a'; c.fill();
    c.fillStyle = '#1b1a26'; c.fillRect(w * 0.04 + fw * 0.3, -h * 0.44 + fh * 0.3, fw * 0.4, fh * 0.35);
    c.restore();
  }

  function drawGate(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, finish = opt.finish;
    var h = w * 0.5; c.save(); c.translate(x, y);
    // 기둥
    for (var s = -1; s <= 1; s += 2) {
      rr(c, s * w * 0.47 - w * 0.035, -h * 0.5, w * 0.07, h, w * 0.015);
      c.fillStyle = lg(c, 0, -h * 0.5, 0, h * 0.5, [[0, '#f4f6ff'], [1, '#8f96a8']]); c.fill();
    }
    // 배너
    rr(c, -w * 0.52, -h * 0.58, w * 1.04, h * 0.3, w * 0.02); c.fillStyle = finish ? '#12121a' : '#1c2a4a'; c.fill();
    if (finish) {
      var sq = w * 0.048;
      for (var r = 0; r < 3; r++) for (var cc = 0; cc < Math.floor(w * 1.0 / sq); cc++) {
        if ((r + cc) % 2 === 0) { c.fillStyle = '#ffffff'; c.fillRect(-w * 0.5 + cc * sq, -h * 0.57 + r * sq * 0.85, sq, sq * 0.85); }
      }
      rr(c, -w * 0.26, -h * 0.32, w * 0.52, h * 0.2, w * 0.015); c.fillStyle = '#e8452e'; c.fill();
      if (w > 90) txt(c, 'FINISH', 0, -h * 0.22, h * 0.14, '#ffffff', 'center', 900);
    } else {
      rr(c, -w * 0.24, -h * 0.52, w * 0.48, h * 0.18, w * 0.015); c.fillStyle = '#ffd24a'; c.fill();
      if (w > 90) txt(c, 'START', 0, -h * 0.43, h * 0.13, '#2a1a05', 'center', 900);
    }
    // 조명
    for (var l = -1; l <= 1; l += 2) { c.save(); c.shadowColor = finish ? '#7fe6ff' : '#ffd24a'; c.shadowBlur = w * 0.03; ell(c, l * w * 0.4, -h * 0.43, w * 0.02, w * 0.02, finish ? '#7fe6ff' : '#ffd24a'); c.restore(); }
    c.restore();
  }

  var PROP_DRAW = {
    palm: drawPalm, lamp: drawLamp, rock: drawRock, pine: drawPine, maple: drawMaple, building: drawBuilding,
    sign: drawSign, arch: drawArch, fence: drawFence, snowman: drawSnowman, flag: drawFlag, gate: drawGate,
    neonArch: drawArch
  };
  var PROP_META = {
    palm: { w: 520, aspect: 1.35 }, lamp: { w: 240, aspect: 2.6 }, rock: { w: 380, aspect: 0.75 },
    pine: { w: 460, aspect: 1.5 }, maple: { w: 520, aspect: 1.32 }, building: { w: 620, aspect: 1.9 },
    sign: { w: 320, aspect: 1.15 }, arch: { w: 3300, aspect: 0.62 }, fence: { w: 560, aspect: 0.36 },
    snowman: { w: 300, aspect: 1.15 }, flag: { w: 300, aspect: 1.7 }, gate: { w: 3600, aspect: 0.5 }
  };

  // ==========================================================================
  //  5) 촬영 피사체 8종 (등대·갈매기·열차·불꽃놀이·네온 아치·유성·단풍 아치·오로라)
  // ==========================================================================
  function drawLighthouse(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, snow = opt.theme === 'snow';
    var h = w * 2.3; c.save(); c.translate(x, y);
    var A = snow ? '#e9f4ff' : '#fff4e4', B = snow ? '#4aa8f0' : '#e8452e', C = snow ? '#2f6fb8' : '#b8241f';
    // 받침 바위
    ell(c, 0, h * 0.47, w * 0.46, h * 0.06, snow ? '#cfe2f5' : '#3a2437');
    // 탑신 (위로 갈수록 좁아짐)
    var topHalf = w * 0.17, botHalf = w * 0.33, topY = -h * 0.3, botY = h * 0.46;
    c.save();
    c.beginPath(); c.moveTo(-topHalf, topY); c.lineTo(topHalf, topY); c.lineTo(botHalf, botY); c.lineTo(-botHalf, botY); c.closePath(); c.clip();
    c.fillStyle = A; c.fillRect(-w * 0.5, topY, w, botY - topY);
    var bands = 5, bh = (botY - topY) / bands;
    for (var i = 0; i < bands; i += 2) {
      c.fillStyle = i % 4 === 0 ? B : C;
      c.fillRect(-w * 0.5, topY + i * bh, w, bh);
    }
    // 세로 음영
    c.fillStyle = lg(c, -botHalf, 0, botHalf, 0, [[0, 'rgba(40,20,40,0.38)'], [0.45, 'rgba(255,255,255,0.14)'], [1, 'rgba(30,15,30,0.42)']]);
    c.fillRect(-w * 0.5, topY, w, botY - topY);
    c.restore();
    // 창문
    for (var wd = 0; wd < 3; wd++) { rr(c, -w * 0.035, -h * 0.12 + wd * h * 0.19, w * 0.07, h * 0.07, w * 0.03); c.fillStyle = 'rgba(20,16,32,0.75)'; c.fill(); }
    // 발코니
    rr(c, -w * 0.27, -h * 0.34, w * 0.54, h * 0.035, w * 0.015); c.fillStyle = snow ? '#2f6fb8' : '#5a3a2a'; c.fill();
    rr(c, -w * 0.2, -h * 0.42, w * 0.4, h * 0.09, w * 0.02); c.fillStyle = 'rgba(25,20,40,0.85)'; c.fill();
    // 램프실 (발광)
    c.save(); c.shadowColor = '#ffe27a'; c.shadowBlur = w * 0.55;
    rr(c, -w * 0.15, -h * 0.41, w * 0.3, h * 0.08, w * 0.02); c.fillStyle = '#fff3b8'; c.fill();
    c.restore();
    // 회전 불빛 빔
    var ang = t * 1.4, bx = Math.cos(ang) * w * 0.9;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.35 + 0.25 * Math.abs(Math.cos(ang));
    c.beginPath(); c.moveTo(0, -h * 0.375); c.lineTo(bx, -h * 0.375 + Math.sin(ang) * h * 0.05 - h * 0.045); c.lineTo(bx, -h * 0.375 + Math.sin(ang) * h * 0.05 + h * 0.045); c.closePath();
    c.fillStyle = 'rgba(255,238,160,0.55)'; c.fill(); c.restore();
    // 지붕 돔
    c.beginPath(); c.moveTo(-w * 0.19, -h * 0.42); c.quadraticCurveTo(0, -h * 0.56, w * 0.19, -h * 0.42); c.closePath(); c.fillStyle = snow ? '#2f6fb8' : '#b8241f'; c.fill();
    c.fillStyle = snow ? '#2f6fb8' : '#b8241f'; c.fillRect(-w * 0.02, -h * 0.56, w * 0.04, h * 0.1);
    ell(c, 0, -h * 0.475, w * 0.26, w * 0.3, rg(c, 0, -h * 0.475, 0, 0, -h * 0.475, w * 0.26, [[0, 'rgba(255,240,170,0.45)'], [1, 'rgba(255,240,170,0)']]));
    c.restore();
  }

  function drawGulls(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 0.55; c.save(); c.translate(x, y);
    var birds = [[0, -h * 0.2, 1.0], [-0.27, 0.02, 0.86], [0.28, -0.02, 0.9], [-0.46, 0.2, 0.7], [0.47, 0.16, 0.74], [0.05, 0.24, 0.66]];
    for (var i = 0; i < birds.length; i++) {
      var b = birds[i], bx = b[0] * w, by = b[1] * h + Math.sin(t * 1.7 + i) * h * 0.06, s = b[2] * w * 0.42;
      var flap = Math.sin(t * 7 + i * 1.3) * 0.42 * s;
      c.save(); c.translate(bx, by);
      // 날개 (두 곡선)
      c.fillStyle = i < 3 ? '#fff8ea' : '#f0e2cc';
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-s * 0.5, -flap - s * 0.22, -s, -flap * 0.2 + s * 0.05);
      c.quadraticCurveTo(-s * 0.5, -flap * 0.3 + s * 0.12, 0, s * 0.13); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.5, -flap - s * 0.22, s, -flap * 0.2 + s * 0.05);
      c.quadraticCurveTo(s * 0.5, -flap * 0.3 + s * 0.12, 0, s * 0.13); c.closePath(); c.fill();
      // 날개 끝 회색
      c.fillStyle = 'rgba(90,90,110,0.75)';
      c.beginPath(); c.moveTo(-s * 0.72, -flap * 0.5 - s * 0.06); c.lineTo(-s, -flap * 0.2 + s * 0.05); c.lineTo(-s * 0.78, -flap * 0.3 + s * 0.08); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(s * 0.72, -flap * 0.5 - s * 0.06); c.lineTo(s, -flap * 0.2 + s * 0.05); c.lineTo(s * 0.78, -flap * 0.3 + s * 0.08); c.closePath(); c.fill();
      ell(c, 0, s * 0.06, s * 0.11, s * 0.17, '#fff8ea');
      poly(c, [[s * 0.08, s * 0.04], [s * 0.22, s * 0.08], [s * 0.08, s * 0.12]], '#ff9a3a');
      c.restore();
    }
    c.restore();
  }

  function drawTrain(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0, th = opt.theme || 'sunset';
    var h = w * 0.42; c.save(); c.translate(x, y);
    var pal = th === 'neon' ? { body: '#2a1050', top: '#ff4fd8', stripe: '#22e6ff', win: '#bff4ff', smoke: '#ff4fd8' }
      : th === 'snow' ? { body: '#274a80', top: '#eaf6ff', stripe: '#7fe6ff', win: '#fff2b8', smoke: '#eaf6ff' }
      : th === 'autumn' ? { body: '#2f5a3c', top: '#f2e6c2', stripe: '#e8452e', win: '#ffe9a8', smoke: '#f2e6c2' }
      : { body: '#7a1c24', top: '#f2e2c4', stripe: '#ffd24a', win: '#ffe9a8', smoke: '#f2e2c4' };
    var yb = h * 0.26; // 바닥(레일) 높이
    // 철길
    c.fillStyle = 'rgba(40,30,40,0.85)'; c.fillRect(-w * 0.54, yb + h * 0.08, w * 1.08, h * 0.045);
    c.fillStyle = 'rgba(255,255,255,0.22)'; for (var s = 0; s < 22; s++) c.fillRect(-w * 0.52 + s * w * 0.05, yb + h * 0.085, w * 0.018, h * 0.035);
    // 기관차 + 객차 2량
    var cy = yb - h * 0.38, ch = h * 0.38;
    function car(cx, cw, isLoco) {
      rr(c, cx, cy, cw, ch, h * 0.06); c.fillStyle = pal.body; c.fill();
      rr(c, cx, cy, cw, ch * 0.26, h * 0.06); c.fillStyle = pal.top; c.fill();
      c.fillStyle = pal.stripe; c.fillRect(cx, cy + ch * 0.62, cw, ch * 0.12);
      var n = Math.max(2, Math.floor(cw / (h * 0.26)));
      for (var i = 0; i < n; i++) {
        rr(c, cx + cw * 0.08 + i * (cw * 0.84 / n), cy + ch * 0.34, cw * 0.84 / n * 0.72, ch * 0.24, h * 0.03);
        c.fillStyle = pal.win; c.fill();
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(cx + cw * 0.08 + i * (cw * 0.84 / n) + 1, cy + ch * 0.36, cw * 0.84 / n * 0.3, ch * 0.06);
      }
      // 바퀴
      c.fillStyle = '#14121a';
      ell(c, cx + cw * 0.18, yb + h * 0.03, h * 0.07, h * 0.07, '#14121a'); ell(c, cx + cw * 0.82, yb + h * 0.03, h * 0.07, h * 0.07, '#14121a');
      ell(c, cx + cw * 0.18, yb + h * 0.03, h * 0.03, h * 0.03, '#8a8a9a'); ell(c, cx + cw * 0.82, yb + h * 0.03, h * 0.03, h * 0.03, '#8a8a9a');
      if (isLoco) {
        rr(c, cx + cw * 0.76, cy - ch * 0.24, cw * 0.12, ch * 0.3, h * 0.03); c.fillStyle = '#1a1620'; c.fill();
        rr(c, cx + cw * 0.02, cy - ch * 0.1, cw * 0.2, ch * 0.14, h * 0.03); c.fillStyle = pal.top; c.fill();
      }
    }
    car(-w * 0.5, w * 0.3, true);
    car(-w * 0.17, w * 0.32, false);
    car(w * 0.18, w * 0.32, false);
    // 연기 퍼프 (기관차 굴뚝)
    for (var k = 0; k < 4; k++) {
      var ph = ((t * 0.55 + k * 0.25) % 1);
      ell(c, -w * 0.5 + w * 0.25 + ph * w * 0.12, cy - h * 0.3 - ph * h * 0.32, h * 0.07 + ph * h * 0.09, h * 0.07 + ph * h * 0.09, rgba(pal.smoke, 0.5 * (1 - ph)));
    }
    // 전조등
    c.save(); c.shadowColor = pal.win; c.shadowBlur = h * 0.3;
    ell(c, w * 0.5, cy + ch * 0.5, h * 0.05, h * 0.05, pal.win); c.restore();
    c.restore();
  }

  function drawFireworks(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 0.95; c.save(); c.translate(x, y);
    var bursts = [[-0.22, -0.1, '#ff5ab8', 0.0, 0.34], [0.24, -0.22, '#6fe8ff', 0.45, 0.3], [0.02, 0.16, '#ffd24a', 0.75, 0.26], [-0.34, 0.24, '#b88cff', 0.3, 0.2]];
    c.globalCompositeOperation = 'lighter';
    for (var b = 0; b < bursts.length; b++) {
      var B = bursts[b], cx = B[0] * w, cy = B[1] * h;
      var ph = ((t * 0.55 + B[3]) % 1);
      var rad = w * B[4] * (0.35 + ph * 0.9), al = Math.max(0, 1 - ph * 1.05);
      var rays = 18;
      c.save(); c.globalAlpha = al;
      c.strokeStyle = B[2]; c.shadowColor = B[2]; c.shadowBlur = w * 0.05; c.lineWidth = Math.max(1.6, w * 0.011); c.lineCap = 'round';
      for (var i = 0; i < rays; i++) {
        var a = i / rays * TAU + b * 0.4 + ph * 0.3;
        var r0 = rad * 0.25, r1 = rad * (i % 2 ? 0.82 : 1.0);
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
        ell(c, cx + Math.cos(a) * (r1 + w * 0.015), cy + Math.sin(a) * (r1 + w * 0.015), w * 0.014, w * 0.014, '#ffffff');
      }
      ell(c, cx, cy, rad * 0.16, rad * 0.16, 'rgba(255,255,255,' + (0.7 * al) + ')');
      c.restore();
    }
    // 반짝이는 잔별
    for (var sp = 0; sp < 16; sp++) {
      var aa = sp * 2.4 + b, rr2 = w * (0.1 + ((sp * 37) % 40) / 100) * (0.7 + 0.3 * Math.sin(t * 4 + sp));
      ell(c, Math.cos(aa) * rr2 * 1.1, Math.sin(aa) * rr2 * 0.8, w * 0.008, w * 0.008, 'rgba(255,240,200,' + (0.4 + 0.4 * Math.sin(t * 6 + sp * 1.7)) + ')');
    }
    c.restore();
  }

  function drawNeonArch(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 1.15; c.save(); c.translate(x, y);
    var pulse = 0.75 + 0.25 * Math.sin(t * 4);
    // 네온 토리 문 형태
    for (var s = -1; s <= 1; s += 2) {
      var px = s * w * 0.3;
      rr(c, px - w * 0.07, -h * 0.42, w * 0.14, h * 0.84, w * 0.03); c.fillStyle = '#1a0d33'; c.fill();
      c.save(); c.shadowColor = '#ff4fd8'; c.shadowBlur = w * 0.12 * pulse;
      rr(c, px - w * 0.028, -h * 0.4, w * 0.056, h * 0.8, w * 0.02); c.fillStyle = '#ff5fe0'; c.fill(); c.restore();
    }
    // 상단 크로스바 2겹
    rr(c, -w * 0.52, -h * 0.52, w * 1.04, h * 0.1, w * 0.03); c.fillStyle = '#1a0d33'; c.fill();
    c.save(); c.shadowColor = '#22e6ff'; c.shadowBlur = w * 0.12 * pulse;
    rr(c, -w * 0.46, -h * 0.5, w * 0.92, h * 0.05, w * 0.02); c.fillStyle = '#3df0ff'; c.fill(); c.restore();
    // 카메라 셔터 심볼
    c.save(); c.shadowColor = '#ffd24a'; c.shadowBlur = w * 0.1 * pulse;
    ell(c, 0, -h * 0.26, w * 0.16, w * 0.16, '#2a1444'); c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = Math.max(1.5, w * 0.016);
    for (var i = 0; i < 6; i++) { var a = i / 6 * TAU + t * 0.8; c.beginPath(); c.moveTo(Math.cos(a) * w * 0.05, -h * 0.26 + Math.sin(a) * w * 0.05); c.lineTo(Math.cos(a) * w * 0.14, -h * 0.26 + Math.sin(a) * w * 0.14); c.stroke(); }
    ell(c, 0, -h * 0.26, w * 0.035, w * 0.035, '#ffd24a');
    // 네온 사인
    rr(c, -w * 0.28, h * 0.02, w * 0.56, h * 0.14, w * 0.03); c.fillStyle = '#12082a'; c.fill();
    c.save(); c.shadowColor = '#ff4fd8'; c.shadowBlur = w * 0.08;
    if (w > 50) txt(c, 'NEON', 0, h * 0.09, h * 0.085, '#ffd6f6', 'center', 900);
    c.restore();
    c.restore();
  }

  function drawMeteor(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 0.75; c.save(); c.translate(x, y);
    var sh = Math.sin(t * 8) * 0.5 + 0.5;
    c.globalCompositeOperation = 'lighter';
    // 꼬리 (오른쪽 위 → 왼쪽 아래)
    var g = c.createLinearGradient(w * 0.26, -h * 0.34, -w * 0.5, h * 0.3);
    g.addColorStop(0, 'rgba(255,250,220,0.95)'); g.addColorStop(0.25, 'rgba(255,210,90,0.75)');
    g.addColorStop(0.6, 'rgba(255,120,60,0.35)'); g.addColorStop(1, 'rgba(255,80,60,0)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(w * 0.2, -h * 0.3); c.lineTo(w * 0.32, -h * 0.14);
    c.lineTo(-w * 0.5, h * 0.32); c.lineTo(-w * 0.34, h * 0.12); c.closePath(); c.fill();
    // 별똥별 머리
    c.save(); c.shadowColor = '#ffe9a0'; c.shadowBlur = w * 0.18;
    ell(c, w * 0.25, -h * 0.22, w * 0.075 * (0.85 + 0.15 * sh), w * 0.075 * (0.85 + 0.15 * sh), '#fffbe6'); c.restore();
    // 잔불꽃
    for (var i = 0; i < 9; i++) {
      var p = ((i * 0.11 + t * 0.35) % 1);
      var px = w * (0.25 - 0.72 * p), py = -h * 0.22 + h * 0.5 * p;
      ell(c, px + Math.sin(t * 9 + i) * w * 0.02, py + Math.cos(t * 7 + i) * h * 0.02, w * 0.013 * (1 - p * 0.5), w * 0.013 * (1 - p * 0.5), 'rgba(255,225,150,' + (0.9 * (1 - p)) + ')');
    }
    // 십자 반짝임
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = Math.max(1.2, w * 0.012); c.lineCap = 'round';
    var fl = w * (0.02 + 0.02 * sh);
    c.beginPath(); c.moveTo(w * 0.25 - fl, -h * 0.22); c.lineTo(w * 0.25 + fl, -h * 0.22); c.moveTo(w * 0.25, -h * 0.22 - fl); c.lineTo(w * 0.25, -h * 0.22 + fl); c.stroke();
    c.restore();
  }

  function drawMapleArch(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 0.95; c.save(); c.translate(x, y);
    // 좌우 단풍나무가 안쪽으로 휘어 아치를 이룸
    var colsA = ['#d9382a', '#f0602e', '#ff8a34', '#ffb347', '#b8241f', '#ffcf5a'];
    for (var s = -1; s <= 1; s += 2) {
      // 줄기
      c.strokeStyle = '#4a2a1c'; c.lineWidth = w * 0.075; c.lineCap = 'round';
      c.beginPath(); c.moveTo(s * w * 0.36, h * 0.44); c.quadraticCurveTo(s * w * 0.36, -h * 0.02, s * w * 0.04, -h * 0.26); c.stroke();
      // 잎 덩어리
      var blobs = [[0.34, 0.2, 0.2], [0.3, -0.02, 0.22], [0.2, -0.18, 0.22], [0.06, -0.28, 0.2], [0.38, 0.38, 0.16]];
      for (var i = 0; i < blobs.length; i++) {
        var B = blobs[i], sway = Math.sin(t * 1.6 + i + s) * w * 0.012;
        ell(c, s * B[0] * w + sway, B[1] * h, w * B[2], w * B[2] * 0.86, colsA[(i + (s > 0 ? 1 : 0)) % colsA.length]);
      }
      // 밝은 포인트
      for (var k = 0; k < 4; k++) ell(c, s * (0.12 + k * 0.09) * w, (-0.26 + k * 0.09) * h, w * 0.025, w * 0.02, '#ffd27a');
    }
    // 흩날리는 단풍잎
    for (var l = 0; l < 10; l++) {
      var ph = ((t * 0.22 + l * 0.13) % 1);
      var lx = Math.sin(l * 2.1) * w * 0.3 + Math.sin(t * 2 + l) * w * 0.05, ly = -h * 0.3 + ph * h * 0.85;
      c.save(); c.translate(lx, ly); c.rotate(t * 2 + l); ell(c, 0, 0, w * 0.014, w * 0.02, rgba(colsA[l % colsA.length], 0.9)); c.restore();
    }
    c.restore();
  }

  function drawAurora(c, x, y, w, opt) {
    opt = opt || {}; var t = opt.t || 0;
    var h = w * 0.62; c.save(); c.translate(x, y);
    var cols = [['#5cffb0', '#3fd8e8'], ['#49e6ff', '#7f8cff'], ['#9b7cff', '#ff7de0'], ['#5cffb0', '#49e6ff'], ['#8a7cff', '#5cffb0']];
    for (var r = 0; r < 5; r++) {
      var ph = t * 0.7 + r * 1.25, rx = (r - 2) * w * 0.19;
      var g = c.createLinearGradient(0, -h * 0.48, 0, h * 0.26);
      g.addColorStop(0, cols[r][0] + '00');
      g.addColorStop(0.2, cols[r][0] + 'e6');
      g.addColorStop(0.6, cols[r][1] + 'b8');
      g.addColorStop(1, cols[r][1] + '00');
      c.fillStyle = g;
      c.beginPath();
      var top = [], bot = [], i, p, px, wy;
      for (i = 0; i <= 10; i++) {
        p = i / 10; px = rx + (p - 0.5) * w * 0.26; wy = Math.sin(p * 5 + ph) * h * 0.07;
        top.push([px + wy, -h * 0.42 + Math.sin(p * 4 + ph * 1.4) * h * 0.05]);
        bot.push([px + Math.sin(p * 3.4 + ph) * w * 0.04, h * 0.22 + Math.cos(p * 4 + ph) * h * 0.04]);
      }
      c.moveTo(top[0][0], top[0][1]);
      for (i = 1; i < top.length; i++) c.lineTo(top[i][0], top[i][1]);
      for (i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]);
      c.closePath(); c.fill();
    }
    for (var s2 = 0; s2 < 12; s2++) {
      var sx = ((s2 * 61.7) % w) - w * 0.5, sy = -h * 0.36 + ((s2 * 29.3) % (h * 0.4));
      ell(c, sx, sy, w * 0.005, w * 0.005, 'rgba(255,255,255,' + (0.5 + 0.4 * Math.sin(t * 3 + s2)).toFixed(2) + ')');
    }
    c.restore();
  }

  var SUBJECT_DRAW = {
    lighthouse: drawLighthouse, gulls: drawGulls, train: drawTrain, fireworks: drawFireworks,
    neonArch: drawNeonArch, meteor: drawMeteor, mapleArch: drawMapleArch, aurora: drawAurora
  };
  // 피사체 기본 월드 크기(폭, units) · 종횡비(h/w) · 뷰파인더 중심 높이(units, 지면 기준)
  var SUBJECT_META = {
    lighthouse: { w: 520, aspect: 2.3, h: 598 },
    gulls: { w: 760, aspect: 0.55, h: 2120 },
    train: { w: 1500, aspect: 0.42, h: 315 },
    fireworks: { w: 820, aspect: 0.95, h: 2010 },
    neonArch: { w: 720, aspect: 1.15, h: 414 },
    meteor: { w: 860, aspect: 0.75, h: 2150 },
    mapleArch: { w: 800, aspect: 0.95, h: 380 },
    aurora: { w: 1200, aspect: 0.62, h: 2050 }
  };

  // ==========================================================================
  //  6) 황금 뷰파인더 리티클
  // ==========================================================================
  function drawViewfinder(c, box, t, st) {
    st = st || {};
    var cx = box.cx, cy = box.cy, hw = box.hw, hh = box.hh;
    var mode = st.mode || 'idle';   // idle | search | outer | perfect | miss
    var pulse = 0.5 + 0.5 * Math.sin(t * 8.5);
    var col = mode === 'perfect' ? '#ffd34a' : mode === 'outer' ? '#8fe9ff' : mode === 'miss' ? '#ff6b6b' : mode === 'search' ? '#ffe9a8' : 'rgba(255,255,255,0.62)';
    c.save();
    c.translate(cx, cy);
    // 내부 틴트
    if (mode === 'perfect') {
      var g = c.createRadialGradient(0, 0, hw * 0.1, 0, 0, hw * 1.08);
      g.addColorStop(0, 'rgba(255,214,90,' + (0.14 + 0.12 * pulse) + ')'); g.addColorStop(1, 'rgba(255,214,90,0)');
      c.fillStyle = g; c.fillRect(-hw, -hh, hw * 2, hh * 2);
    } else if (mode === 'outer') {
      c.fillStyle = 'rgba(120,220,255,0.06)'; c.fillRect(-hw, -hh, hw * 2, hh * 2);
    }
    // 얇은 프레임
    c.strokeStyle = mode === 'idle' ? 'rgba(255,255,255,0.26)' : rgba2(col, 0.5);
    c.lineWidth = 1.2;
    c.strokeRect(-hw, -hh, hw * 2, hh * 2);
    // 모서리 브래킷 (L자)
    var L = Math.min(26, hw * 0.34), th = 3.2;
    c.strokeStyle = col; c.lineWidth = th; c.lineCap = 'square';
    if (mode === 'perfect' || mode === 'outer') { c.shadowColor = col; c.shadowBlur = mode === 'perfect' ? 12 + pulse * 10 : 6; }
    var bx = hw, by = hh;
    c.beginPath();
    c.moveTo(-bx, -by + L); c.lineTo(-bx, -by); c.lineTo(-bx + L, -by);
    c.moveTo(bx - L, -by); c.lineTo(bx, -by); c.lineTo(bx, -by + L);
    c.moveTo(bx, by - L); c.lineTo(bx, by); c.lineTo(bx - L, by);
    c.moveTo(-bx + L, by); c.lineTo(-bx, by); c.lineTo(-bx, by - L);
    c.stroke();
    c.shadowBlur = 0;

    // 내부 포커스 브래킷 (골든 판정 영역 = hw*0.62)
    var iw = hw * 0.62, ih = hh * 0.62, il = L * 0.55;
    c.strokeStyle = mode === 'perfect' ? '#fff2b0' : rgba2(col, mode === 'outer' ? 0.75 : 0.4);
    c.lineWidth = mode === 'perfect' ? 2.2 : 1.4;
    var io = mode === 'perfect' ? 1 + 0.08 * pulse : 1;
    c.beginPath();
    c.moveTo(-iw * io, -ih * io + il); c.lineTo(-iw * io, -ih * io); c.lineTo(-iw * io + il, -ih * io);
    c.moveTo(iw * io - il, -ih * io); c.lineTo(iw * io, -ih * io); c.lineTo(iw * io, -ih * io + il);
    c.moveTo(iw * io, ih * io - il); c.lineTo(iw * io, ih * io); c.lineTo(iw * io - il, ih * io);
    c.moveTo(-iw * io + il, ih * io); c.lineTo(-iw * io, ih * io); c.lineTo(-iw * io, ih * io - il);
    c.stroke();

    // 십자선 + 눈금
    c.strokeStyle = rgba2(col, 0.75); c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-14, 0); c.lineTo(-5, 0); c.moveTo(5, 0); c.lineTo(14, 0);
    c.moveTo(0, -14); c.lineTo(0, -5); c.moveTo(0, 5); c.lineTo(0, 14);
    c.stroke();
    ell(c, 0, 0, 4.2, 4.2, col);
    ell(c, 0, 0, 1.8, 1.8, 'rgba(0,0,0,0.55)');
    // 거리 눈금 (우측 세로)
    c.strokeStyle = rgba2(col, 0.45); c.lineWidth = 1;
    for (var k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(hw - 2, k * hh * 0.24); c.lineTo(hw - (k % 2 ? 7 : 11), k * hh * 0.24); c.stroke(); }

    // 힌트 화살표 (피사체가 프레임 밖 좌/우에 있을 때)
    if (st.hint === 'left' || st.hint === 'right') {
      var dir = st.hint === 'left' ? -1 : 1;
      var ax = dir * (hw + 20 + 4 * Math.sin(t * 10));
      c.fillStyle = '#ffd34a'; c.shadowColor = '#ffd34a'; c.shadowBlur = 8;
      c.beginPath(); c.moveTo(ax + dir * 11, 0); c.lineTo(ax - dir * 5, -10); c.lineTo(ax - dir * 5, 10); c.closePath(); c.fill();
      c.shadowBlur = 0;
    }
    c.restore();

    // 상태 라벨 (프레임 위)
    c.save();
    if (mode === 'perfect') {
      var sc = 1 + 0.07 * pulse;
      c.save();
      c.translate(cx, cy - hh - 20);
      c.scale(sc, sc);
      c.font = '900 15.5px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.shadowColor = '#ffb300'; c.shadowBlur = 12;
      c.lineWidth = 4.5; c.strokeStyle = 'rgba(46,14,14,0.92)'; c.lineJoin = 'round'; c.strokeText('● PERFECT 각! ●', 0, 0);
      c.fillStyle = '#ffe07a'; c.fillText('● PERFECT 각! ●', 0, 0);
      c.shadowBlur = 0;
      c.font = '800 10px ' + FONT; c.lineWidth = 3.5; c.strokeStyle = 'rgba(46,14,14,0.9)'; c.strokeText('지금 SNAP!', 0, 16); c.fillStyle = '#fff3c8'; c.fillText('지금 SNAP!', 0, 16);
      c.restore();
    } else if (mode === 'outer') {
      c.font = '800 11.5px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#a9efff'; c.fillText('프레임 안 — 조금만 더 가까이', cx, cy - hh - 16);
    } else if (mode === 'miss') {
      c.font = '900 14px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#ff8a8a'; c.fillText('MISS…', cx, cy - hh - 18);
    }
    // 대상 이름 라벨 (프레임 아래)
    if (st.label) {
      var ly = cy + hh + 18;
      c.font = '800 11px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      var lw = c.measureText(st.label).width + 18;
      rr(c, cx - lw / 2, ly - 10, lw, 20, 10);
      c.fillStyle = 'rgba(10,10,22,0.62)'; c.fill();
      c.strokeStyle = rgba2(col, 0.55); c.lineWidth = 1; c.stroke();
      c.fillStyle = '#fff6da'; c.fillText(st.label, cx, ly + 0.5);
    }
    c.restore();
  }
  function rgba2(col, a) {
    if (col.charAt(0) === '#') return rgba(col, a);
    return col.replace(/rgba\(([^)]+),[^,)]+\)/, 'rgba($1,' + a + ')');
  }

  // ==========================================================================
  //  7) 폴라로이드 프레임 (사진첩 도감 + PERFECT SHOT 컷인 공용)
  // ==========================================================================
  function drawPolaroid(c, x, y, w, h, d, opt) {
    d = d || {}; opt = opt || {};
    var th = THEMES[d.theme] || THEMES.sunset;
    var rot = d.rot || 0;
    c.save();
    c.translate(x + w / 2, y + h / 2);
    if (rot) c.rotate(rot);
    c.translate(-w / 2, -h / 2);
    // 그림자
    c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = w * 0.12; c.shadowOffsetY = w * 0.04;
    rr(c, 0, 0, w, h, w * 0.035); c.fillStyle = d.locked ? '#3a3d4a' : '#fbf7ee'; c.fill(); c.restore();
    rr(c, 0, 0, w, h, w * 0.035); c.fillStyle = d.locked ? '#33364a' : '#fbf7ee'; c.fill();
    if (!d.locked) { c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(w * 0.03, w * 0.03, w * 0.94, w * 0.012); }
    // 사진 영역
    var px = w * 0.065, py = w * 0.065, pw = w * 0.87, ph = h * 0.73;
    c.save();
    rr(c, px, py, pw, ph, w * 0.02); c.clip();
    if (d.locked) {
      c.fillStyle = '#1c1e2c'; c.fillRect(px, py, pw, ph);
      c.fillStyle = 'rgba(255,255,255,0.08)';
      for (var s = 0; s < 12; s++) c.fillRect(px + s * pw / 12, py, 2, ph);
      txt(c, '?', px + pw / 2, py + ph / 2 - ph * 0.02, ph * 0.4, 'rgba(255,255,255,0.3)', 'center', 900);
      if (w > 100) txt(c, '미촬영', px + pw / 2, py + ph * 0.82, ph * 0.1, 'rgba(255,255,255,0.45)', 'center', 800);
    } else {
      // 하늘 그라데이션 + 지평선 + 도로 원근
      var g = c.createLinearGradient(0, py, 0, py + ph);
      for (var i = 0; i < th.sky.length; i++) g.addColorStop(i / (th.sky.length - 1), th.sky[i]);
      c.fillStyle = g; c.fillRect(px, py, pw, ph);
      // 지면
      c.fillStyle = th.ground1; c.fillRect(px, py + ph * 0.74, pw, ph * 0.26);
      // 도로
      c.beginPath(); c.moveTo(px + pw * 0.44, py + ph * 0.74); c.lineTo(px + pw * 0.56, py + ph * 0.74); c.lineTo(px + pw * 0.86, py + ph); c.lineTo(px + pw * 0.14, py + ph); c.closePath();
      c.fillStyle = th.road1; c.fill();
      c.strokeStyle = th.lane; c.lineWidth = Math.max(1, w * 0.012); c.setLineDash([w * 0.04, w * 0.035]);
      c.beginPath(); c.moveTo(px + pw * 0.5, py + ph * 0.74); c.lineTo(px + pw * 0.5, py + ph); c.stroke(); c.setLineDash([]);
      // 해/달
      ell(c, px + pw * 0.74, py + ph * 0.2, pw * 0.12, pw * 0.12, rgba(th.sun, 0.92));
      ell(c, px + pw * 0.74, py + ph * 0.2, pw * 0.22, pw * 0.22, rgba(th.sunGlow, 0.25));
      // 피사체
      var kind = d.kind || 'lighthouse';
      var meta = SUBJECT_META[kind];
      if (kind === 'rival') {
        // 라이벌 차량 (추월의 순간) — 도로 위 라이벌
        c.fillStyle = th.road1; c.beginPath(); c.moveTo(px + pw * 0.34, py + ph * 0.72); c.lineTo(px + pw * 0.66, py + ph * 0.72); c.lineTo(px + pw * 0.95, py + ph); c.lineTo(px + pw * 0.05, py + ph); c.closePath(); c.fill();
        c.strokeStyle = th.lane; c.lineWidth = Math.max(1, w * 0.012); c.setLineDash([w * 0.04, w * 0.035]);
        c.beginPath(); c.moveTo(px + pw * 0.5, py + ph * 0.72); c.lineTo(px + pw * 0.5, py + ph); c.stroke(); c.setLineDash([]);
        var rtype = d.rivalType || 'sport';
        var rmeta = RIVALS[rtype] || RIVALS.sport;
        drawRivalCar(c, rtype, px + pw * 0.5, py + ph * 0.56, pw * 0.56, { t: opt.t || 0, brake: true });
      } else {
        if (!meta) meta = SUBJECT_META.lighthouse;
        var sz = Math.min(pw * 0.62, ph * 0.62 / meta.aspect * 1.0);
        var fn = SUBJECT_DRAW[kind] || drawLighthouse;
        fn(c, px + pw * 0.5, py + ph * 0.46, sz, { t: opt.t || 0, theme: d.theme, beam: false });
      }
      // 비네트
      var vg = c.createRadialGradient(px + pw / 2, py + ph / 2, pw * 0.3, px + pw / 2, py + ph / 2, pw * 0.78);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.42)');
      c.fillStyle = vg; c.fillRect(px, py, pw, ph);
      // 필름 그레인 라인
      c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(px, py, pw, 2); c.fillRect(px, py + ph - 2, pw, 2);
    }
    c.restore();
    // 등급 스탬프
    if (!d.locked && d.grade) {
      var gcol = d.grade === 'S' ? '#ffc928' : d.grade === 'A' ? '#27b6e6' : '#8e98ad';
      c.save();
      c.translate(px + pw - w * 0.1, py + w * 0.1); c.rotate(0.18);
      ell(c, 0, 0, w * 0.105, w * 0.105, 'rgba(10,10,20,0.72)');
      c.strokeStyle = gcol; c.lineWidth = Math.max(1.5, w * 0.018); c.beginPath(); c.arc(0, 0, w * 0.098, 0, TAU); c.stroke();
      txt(c, d.grade, 0, 1, w * 0.135, gcol, 'center', 900);
      c.restore();
      if (w > 100) txt(c, 'No.' + (d.no != null ? d.no : ''), px + w * 0.05, py + ph - w * 0.06, w * 0.062, 'rgba(255,255,255,0.85)', 'left', 800);
    }
    // 캡션
    if (w > 90) {
      txt(c, d.title || '', w / 2, h * 0.83, w * 0.092, d.locked ? 'rgba(230,235,250,0.55)' : '#26242e', 'center', 900);
      txt(c, d.sub || '', w / 2, h * 0.915, w * 0.062, d.locked ? 'rgba(200,210,235,0.4)' : '#7a6f66', 'center', 700);
    }
    c.restore();
  }

  // ==========================================================================
  //  8) 아이콘 15종 (버튼·HUD용 — 벡터)
  // ==========================================================================
  function icon(c, name, x, y, r, opt) {
    opt = opt || {};
    var col = opt.color || '#ffffff';
    c.save(); c.translate(x, y);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1.6, r * 0.16); c.lineCap = 'round'; c.lineJoin = 'round';
    if (name === 'steerL' || name === 'steerR') {
      var d = name === 'steerL' ? -1 : 1;
      c.beginPath(); c.moveTo(-d * r * 0.18, -r * 0.52); c.lineTo(d * r * 0.36, 0); c.lineTo(-d * r * 0.18, r * 0.52); c.stroke();
    } else if (name === 'drift') {
      c.beginPath(); c.moveTo(-r * 0.55, r * 0.5); c.bezierCurveTo(-r * 0.5, -r * 0.1, r * 0.1, -r * 0.15, r * 0.05, r * 0.1); c.bezierCurveTo(0, r * 0.3, r * 0.3, r * 0.3, r * 0.5, -r * 0.45); c.stroke();
      c.beginPath(); c.arc(-r * 0.3, r * 0.55, r * 0.09, 0, TAU); c.fill();
      c.beginPath(); c.arc(r * 0.34, r * 0.45, r * 0.09, 0, TAU); c.fill();
    } else if (name === 'snap') {
      c.beginPath(); c.arc(0, 0, r * 0.72, 0, TAU); c.stroke();
      if (opt.open) {
        for (var i = 0; i < 6; i++) { var a = i / 6 * TAU + (opt.rot || 0); c.beginPath(); c.moveTo(Math.cos(a) * r * 0.24, Math.sin(a) * r * 0.24); c.lineTo(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62); c.stroke(); }
        c.beginPath(); c.arc(0, 0, r * 0.16, 0, TAU); c.stroke();
      } else {
        for (var j = 0; j < 6; j++) { var a2 = j / 6 * TAU + 0.26; c.beginPath(); c.moveTo(Math.cos(a2) * r * 0.2, Math.sin(a2) * r * 0.2); c.lineTo(Math.cos(a2 + 0.9) * r * 0.62, Math.sin(a2 + 0.9) * r * 0.62); c.stroke(); }
      }
    } else if (name === 'pause') {
      rr(c, -r * 0.42, -r * 0.5, r * 0.28, r, r * 0.06); c.fill(); rr(c, r * 0.14, -r * 0.5, r * 0.28, r, r * 0.06); c.fill();
    } else if (name === 'wrench') {
      c.save(); c.rotate(-0.75);
      rr(c, -r * 0.12, -r * 0.1, r * 0.24, r * 0.72, r * 0.08); c.fill();
      c.beginPath(); c.arc(0, -r * 0.3, r * 0.3, 0.5, TAU - 0.5 + 1.2); c.lineTo(0, -r * 0.3); c.closePath(); c.fill();
      c.fillStyle = opt.bg || 'rgba(0,0,0,0)';
      c.restore();
    } else if (name === 'camera') {
      rr(c, -r * 0.62, -r * 0.32, r * 1.24, r * 0.84, r * 0.14); c.fill();
      rr(c, -r * 0.26, -r * 0.5, r * 0.52, r * 0.24, r * 0.06); c.fill();
      c.beginPath(); c.arc(0, r * 0.1, r * 0.28, 0, TAU); c.fillStyle = opt.bg || '#11131f'; c.fill();
      c.beginPath(); c.arc(0, r * 0.1, r * 0.13, 0, TAU); c.fillStyle = col; c.fill();
    } else if (name === 'film') {
      rr(c, -r * 0.6, -r * 0.5, r * 1.2, r, r * 0.08); c.stroke();
      for (var f = -1; f <= 1; f++) { c.beginPath(); c.arc(f * r * 0.34, -r * 0.34, r * 0.06, 0, TAU); c.fill(); c.beginPath(); c.arc(f * r * 0.34, r * 0.34, r * 0.06, 0, TAU); c.fill(); }
      rr(c, -r * 0.32, -r * 0.16, r * 0.64, r * 0.32, r * 0.04); c.fill();
    } else if (name === 'lens') {
      c.beginPath(); c.arc(0, 0, r * 0.6, 0, TAU); c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.3, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(r * 0.22, -r * 0.22); c.lineTo(r * 0.5, -r * 0.5); c.stroke();
    } else if (name === 'engine') {
      rr(c, -r * 0.55, -r * 0.2, r * 1.1, r * 0.62, r * 0.08); c.fill();
      rr(c, -r * 0.2, -r * 0.48, r * 0.4, r * 0.3, r * 0.06); c.fill();
      c.fillRect(-r * 0.2, -r * 0.56, r * 0.09, r * 0.1); c.fillRect(r * 0.11, -r * 0.56, r * 0.09, r * 0.1);
      c.fillStyle = opt.bg || '#11131f'; c.beginPath(); c.arc(-r * 0.18, r * 0.11, r * 0.12, 0, TAU); c.fill(); c.beginPath(); c.arc(r * 0.2, r * 0.11, r * 0.12, 0, TAU); c.fill();
    } else if (name === 'tire') {
      c.beginPath(); c.arc(0, 0, r * 0.62, 0, TAU); c.lineWidth = r * 0.3; c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.14, 0, TAU); c.fill();
      for (var t4 = 0; t4 < 4; t4++) { var a3 = t4 * Math.PI / 2 + 0.4; c.beginPath(); c.moveTo(Math.cos(a3) * r * 0.16, Math.sin(a3) * r * 0.16); c.lineTo(Math.cos(a3) * r * 0.44, Math.sin(a3) * r * 0.44); c.lineWidth = r * 0.1; c.stroke(); }
    } else if (name === 'coin') {
      c.beginPath(); c.arc(0, 0, r * 0.6, 0, TAU); c.fill();
      c.beginPath(); c.arc(0, 0, r * 0.4, 0, TAU); c.strokeStyle = opt.bg || '#8a5a10'; c.lineWidth = r * 0.1; c.stroke();
    } else if (name === 'flame') {
      c.beginPath(); c.moveTo(0, -r * 0.7); c.quadraticCurveTo(r * 0.55, -r * 0.1, r * 0.34, r * 0.34); c.quadraticCurveTo(r * 0.2, r * 0.62, 0, r * 0.62);
      c.quadraticCurveTo(-r * 0.24, r * 0.62, -r * 0.36, r * 0.32); c.quadraticCurveTo(-r * 0.52, -r * 0.06, -r * 0.1, -r * 0.3); c.quadraticCurveTo(-r * 0.06, -r * 0.1, r * 0.02, -r * 0.06); c.quadraticCurveTo(r * 0.12, -r * 0.3, 0, -r * 0.7); c.closePath(); c.fill();
    } else if (name === 'lock') {
      rr(c, -r * 0.46, -r * 0.08, r * 0.92, r * 0.66, r * 0.1); c.fill();
      c.beginPath(); c.arc(0, -r * 0.14, r * 0.3, Math.PI, 0); c.lineWidth = r * 0.16; c.stroke();
    } else if (name === 'check') {
      c.beginPath(); c.moveTo(-r * 0.5, r * 0.05); c.lineTo(-r * 0.1, r * 0.45); c.lineTo(r * 0.55, -r * 0.42); c.stroke();
    } else if (name === 'retry') {
      c.beginPath(); c.arc(0, 0, r * 0.52, -Math.PI * 0.35, Math.PI * 1.2); c.stroke();
      c.beginPath(); c.moveTo(r * 0.26, -r * 0.66); c.lineTo(r * 0.62, -r * 0.3); c.lineTo(r * 0.14, -r * 0.16); c.closePath(); c.fill();
    } else if (name === 'home') {
      c.beginPath(); c.moveTo(-r * 0.55, 0); c.lineTo(0, -r * 0.52); c.lineTo(r * 0.55, 0); c.stroke();
      rr(c, -r * 0.38, -r * 0.02, r * 0.76, r * 0.5, r * 0.06); c.fill();
    } else if (name === 'sound' || name === 'mute') {
      c.beginPath(); c.moveTo(-r * 0.5, -r * 0.2); c.lineTo(-r * 0.24, -r * 0.2); c.lineTo(r * 0.06, -r * 0.46); c.lineTo(r * 0.06, r * 0.46); c.lineTo(-r * 0.24, r * 0.2); c.lineTo(-r * 0.5, r * 0.2); c.closePath(); c.fill();
      if (name === 'sound') { c.beginPath(); c.arc(r * 0.12, 0, r * 0.3, -0.8, 0.8); c.stroke(); c.beginPath(); c.arc(r * 0.12, 0, r * 0.5, -0.8, 0.8); c.stroke(); }
      else { c.beginPath(); c.moveTo(r * 0.24, -r * 0.24); c.lineTo(r * 0.56, r * 0.24); c.moveTo(r * 0.56, -r * 0.24); c.lineTo(r * 0.24, r * 0.24); c.stroke(); }
    }
    c.restore();
  }

  // ==========================================================================
  //  9) 디스패처 · 메타
  // ==========================================================================
  function drawProp(c, key, cx, cy, size, opt) {
    var fn = PROP_DRAW[key]; if (!fn) return;
    fn(c, cx, cy, size, opt || {});
  }
  function drawSubject(c, kind, cx, cy, size, opt) {
    var fn = SUBJECT_DRAW[kind]; if (!fn) return;
    fn(c, cx, cy, size, opt || {});
  }
  function propAspect(key) { return (PROP_META[key] || { aspect: 1 }).aspect; }
  function subjectAspect(kind) { return (SUBJECT_META[kind] || { aspect: 1 }).aspect; }
  function propWidth(key) { return (PROP_META[key] || { w: 400 }).w; }
  function subjectWidth(kind) { return (SUBJECT_META[kind] || { w: 400 }).w; }
  function subjectHeight(kind) { return (SUBJECT_META[kind] || { h: 500 }).h; }

  return {
    FONT: FONT, THEMES: THEMES, RIVALS: RIVALS,
    PROP_META: PROP_META, SUBJECT_META: SUBJECT_META,
    drawBackdrop: drawBackdrop,
    drawPlayerCoupe: drawPlayerCoupe,
    drawRivalCar: drawRivalCar,
    drawProp: drawProp, drawSubject: drawSubject,
    propAspect: propAspect, subjectAspect: subjectAspect,
    propWidth: propWidth, subjectWidth: subjectWidth, subjectHeight: subjectHeight,
    drawViewfinder: drawViewfinder,
    drawPolaroid: drawPolaroid,
    icon: icon
  };
})();
