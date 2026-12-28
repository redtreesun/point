/*!
 * winter-alley-bg.js — POINT STUDIO 공용 Canvas 2D 겨울 골목 노점 배경 렌더러 (WinterAlley v1.0)
 * 외부 리소스 0건. 정적 배경(하늘·건물·어닝·전선·가로등·눈길 + 카운터·노점·철판)을 오프스크린에
 * 미리 렌더링하고, 가로등 번짐·홍등 흔들림 같은 동적 조명을 그려 줍니다.
 *
 * 사용 예:
 *   const back = WinterAlley.renderBack(390, 800, dpr);   // 건물·하늘 (y 0~470)
 *   const front = WinterAlley.renderFront(390, 800, dpr); // 카운터·노점·철판 (투명 상단)
 *   ctx.drawImage(back, 0, 0, 390, 800);
 *   WinterAlley.drawLights(ctx, t);
 *   WinterAlley.drawLantern(ctx, 102, 100, '붕', 0.3, t);
 */
(function (global) {
  'use strict';

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawAwning(g, x, y, w, h, c1, c2) {
    var stripes = 8, sw = w / stripes;
    for (var i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 ? c2 : c1;
      g.beginPath();
      g.moveTo(x + i * sw, y);
      g.lineTo(x + (i + 1) * sw, y);
      g.lineTo(x + (i + 1) * sw + 2, y + h);
      g.quadraticCurveTo(x + (i + 0.5) * sw + 2, y + h + 8, x + i * sw + 2, y + h);
      g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(236,243,255,.92)';
    roundRect(g, x, y - 5, w, 7, 4); g.fill();
  }

  function renderBack(W, H, DPR) {
    var c = document.createElement('canvas');
    c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
    var g = c.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);

    // ---------- 밤하늘 ----------
    var sky = g.createLinearGradient(0, 0, 0, 470);
    sky.addColorStop(0, '#070b22'); sky.addColorStop(0.45, '#101940');
    sky.addColorStop(0.78, '#272a58'); sky.addColorStop(1, '#3b335f');
    g.fillStyle = sky; g.fillRect(0, 0, W, 475);

    // 별
    var R = mulberry32(20261229);
    for (var i = 0; i < 72; i++) {
      var sx = R() * W, sy = 56 + R() * 190, sr = 0.4 + R() * 0.9, sa = 0.22 + R() * 0.6;
      g.fillStyle = 'rgba(255,244,214,' + sa.toFixed(2) + ')';
      g.beginPath(); g.arc(sx, sy, sr, 0, 6.2832); g.fill();
    }

    // 달
    var mg = g.createRadialGradient(322, 100, 4, 322, 100, 62);
    mg.addColorStop(0, 'rgba(255,240,200,.4)'); mg.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = mg; g.beginPath(); g.arc(322, 100, 62, 0, 6.2832); g.fill();
    g.fillStyle = '#f7efd0'; g.beginPath(); g.arc(322, 100, 17, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(200,190,160,.35)';
    g.beginPath(); g.arc(316, 94, 4, 0, 6.2832); g.fill();
    g.beginPath(); g.arc(328, 105, 3, 0, 6.2832); g.fill();

    // ---------- 먼 스카이라인 ----------
    var R2 = mulberry32(777);
    var bx = 0;
    while (bx < W) {
      var bw = 22 + R2() * 34, bh = 40 + R2() * 78, by = 420 - bh;
      g.fillStyle = R2() < 0.5 ? '#131a3e' : '#18204a';
      g.fillRect(bx, by, bw, bh + 24);
      g.fillStyle = 'rgba(226,236,255,.82)';
      g.beginPath(); g.ellipse(bx + bw / 2, by, bw / 2, 4, 0, 0, 6.2832); g.fill();
      for (var wy = by + 10; wy < 408; wy += 13) {
        for (var wx = bx + 5; wx < bx + bw - 6; wx += 10) {
          if (R2() < 0.42) {
            g.fillStyle = R2() < 0.5 ? 'rgba(255,211,120,.85)' : 'rgba(255,175,90,.8)';
            g.fillRect(wx, wy, 5, 6);
          }
        }
      }
      bx += bw + 2 + R2() * 6;
    }

    // 골목 안쪽 따뜻한 불빛
    var sg = g.createRadialGradient(195, 345, 8, 195, 345, 155);
    sg.addColorStop(0, 'rgba(255,170,90,.34)'); sg.addColorStop(0.5, 'rgba(255,130,60,.12)'); sg.addColorStop(1, 'rgba(255,130,60,0)');
    g.fillStyle = sg; g.fillRect(0, 190, W, 270);

    // ---------- 왼쪽 상점 (동네 슈퍼) ----------
    g.fillStyle = '#231c3c'; g.fillRect(0, 236, 124, 202);
    g.fillStyle = '#2c2447'; g.fillRect(0, 236, 124, 12);
    g.fillStyle = 'rgba(228,236,255,.9)'; roundRect(g, -4, 228, 132, 14, 7); g.fill();
    var wg1 = g.createLinearGradient(0, 306, 0, 402);
    wg1.addColorStop(0, '#ffe2a0'); wg1.addColorStop(1, '#ff9b4a');
    g.fillStyle = wg1; roundRect(g, 10, 306, 96, 96, 6); g.fill();
    g.save(); roundRect(g, 10, 306, 96, 96, 6); g.clip();
    g.fillStyle = 'rgba(120,60,20,.45)';
    for (var sy = 330; sy < 400; sy += 22) {
      g.fillRect(14, sy, 88, 3);
      for (var sxx = 18; sxx < 98; sxx += 11) {
        if (R2() < 0.7) g.fillRect(sxx, sy - 9 - R2() * 4, 7, 9 + R2() * 4);
      }
    }
    g.restore();
    g.strokeStyle = '#3c2a1e'; g.lineWidth = 5; roundRect(g, 10, 306, 96, 96, 6); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(58, 306); g.lineTo(58, 402); g.stroke();
    drawAwning(g, -6, 262, 130, 34, '#d8483e', '#f8ead2');
    g.fillStyle = '#fce9c4'; roundRect(g, 16, 241, 72, 16, 4); g.fill();
    g.fillStyle = '#8c2e1f'; g.font = '700 10px "Noto Sans CJK KR",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('동네 슈퍼', 52, 249.5);

    // ---------- 오른쪽 상점 (겨울 분식) ----------
    g.fillStyle = '#1f2940'; g.fillRect(282, 240, 108, 198);
    g.fillStyle = '#28354f'; g.fillRect(282, 240, 108, 12);
    g.fillStyle = 'rgba(228,236,255,.9)'; roundRect(g, 278, 232, 116, 14, 7); g.fill();
    var wg2 = g.createLinearGradient(0, 316, 0, 404);
    wg2.addColorStop(0, '#ffe7ad'); wg2.addColorStop(1, '#ffa458');
    g.fillStyle = wg2; roundRect(g, 300, 316, 78, 88, 6); g.fill();
    g.save(); roundRect(g, 300, 316, 78, 88, 6); g.clip();
    g.fillStyle = 'rgba(110,52,18,.4)';
    for (var sy2 = 342; sy2 < 400; sy2 += 22) {
      g.fillRect(304, sy2, 70, 3);
      for (var sxx2 = 306; sxx2 < 372; sxx2 += 10) {
        if (R2() < 0.6) g.fillRect(sxx2, sy2 - 8, 6, 8);
      }
    }
    g.restore();
    g.strokeStyle = '#3a2a1c'; g.lineWidth = 5; roundRect(g, 300, 316, 78, 88, 6); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(339, 316); g.lineTo(339, 404); g.stroke();
    drawAwning(g, 284, 284, 112, 32, '#3c8d6b', '#f1e9d2');
    g.fillStyle = '#fce9c4'; roundRect(g, 310, 262, 76, 16, 4); g.fill();
    g.fillStyle = '#236b4d'; g.font = '700 10px "Noto Sans CJK KR",sans-serif';
    g.fillText('겨울 분식', 348, 270.5);

    // ---------- 눈 쌓인 길 ----------
    var gg = g.createLinearGradient(0, 394, 0, 442);
    gg.addColorStop(0, '#c9d5f1'); gg.addColorStop(1, '#a4b5dc');
    g.fillStyle = gg; g.fillRect(0, 396, W, 46);
    g.fillStyle = 'rgba(240,246,255,.78)';
    g.beginPath(); g.ellipse(28, 400, 50, 9, 0, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(362, 398, 52, 10, 0, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(88,108,160,.24)';
    for (var f = 0; f < 9; f++) {
      g.beginPath(); g.ellipse(112 + f * 21, 414 + (f % 2) * 9, 4.4, 2, 0.2, 0, 6.2832); g.fill();
    }
    var shg = g.createLinearGradient(0, 404, 0, 442);
    shg.addColorStop(0, 'rgba(90,100,160,0)'); shg.addColorStop(1, 'rgba(50,46,92,.35)');
    g.fillStyle = shg; g.fillRect(0, 404, W, 40);

    // ---------- 전선 & 전봇대 ----------
    g.fillStyle = '#131730'; g.fillRect(367, 56, 7, 374);
    g.fillRect(350, 86, 38, 5); g.fillRect(355, 99, 28, 4);
    g.strokeStyle = 'rgba(8,10,24,.92)'; g.lineWidth = 1.7;
    g.beginPath(); g.moveTo(-4, 72); g.quadraticCurveTo(190, 117, 394, 64); g.stroke();
    g.beginPath(); g.moveTo(-4, 89); g.quadraticCurveTo(200, 134, 394, 83); g.stroke();
    g.fillStyle = 'rgba(232,240,255,.85)';
    var wirePts = [[40, 88], [118, 101], [200, 104], [286, 94], [345, 79], [70, 100], [250, 106], [330, 90]];
    for (var w = 0; w < wirePts.length; w++) {
      g.beginPath(); g.ellipse(wirePts[w][0], wirePts[w][1] - 1.5, 4 + (w % 3), 1.6, 0, 0, 6.2832); g.fill();
    }

    // ---------- 왼쪽 가로등 ----------
    g.fillStyle = '#1b2038'; g.fillRect(26, 150, 7, 288);
    g.beginPath(); g.moveTo(29, 152); g.quadraticCurveTo(30, 124, 58, 122); g.lineTo(58, 128);
    g.quadraticCurveTo(37, 130, 36, 154); g.closePath(); g.fill();
    g.fillStyle = '#242a46'; roundRect(g, 48, 116, 28, 13, 6); g.fill();
    g.fillStyle = '#fff2c0'; g.beginPath(); g.ellipse(62, 130, 10, 4.2, 0, 0, 6.2832); g.fill();

    return c;
  }

  function renderFront(W, H, DPR) {
    var c = document.createElement('canvas');
    c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
    var g = c.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);

    // ---------- 카운터 상판 ----------
    var ct = g.createLinearGradient(0, 428, 0, 446);
    ct.addColorStop(0, '#8d5c34'); ct.addColorStop(1, '#5d3a1f');
    g.fillStyle = ct; g.fillRect(0, 430, W, 16);
    g.fillStyle = 'rgba(255,208,145,.55)'; g.fillRect(0, 430, W, 2);

    // 카운터 앞면
    var cf = g.createLinearGradient(0, 446, 0, 472);
    cf.addColorStop(0, '#3f2615'); cf.addColorStop(1, '#22130a');
    g.fillStyle = cf; g.fillRect(0, 446, W, 26);
    g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1;
    for (var gy = 451; gy < 470; gy += 5) {
      g.beginPath(); g.moveTo(0, gy); g.bezierCurveTo(120, gy + 2, 260, gy - 2, 390, gy + 1); g.stroke();
    }
    // 카운터 위 눈더미
    g.fillStyle = '#eef4ff'; g.beginPath(); g.ellipse(24, 431, 34, 8, 0, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(168,188,228,.5)'; g.beginPath(); g.ellipse(20, 434.5, 29, 3.6, 0, 0, 6.2832); g.fill();
    g.fillStyle = '#eef4ff'; g.beginPath(); g.ellipse(366, 431, 30, 7, 0, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(168,188,228,.5)'; g.beginPath(); g.ellipse(368, 434, 25, 3.2, 0, 0, 6.2832); g.fill();
    // 카운터 각인
    g.fillStyle = 'rgba(255,214,150,.62)'; g.font = '800 11px "Noto Sans CJK KR",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('— 붕어빵 노점  ULTRA —', 195, 459);

    // ---------- 노점 작업대 ----------
    var st = g.createLinearGradient(0, 472, 0, H);
    st.addColorStop(0, '#301d12'); st.addColorStop(0.5, '#26160e'); st.addColorStop(1, '#170d08');
    g.fillStyle = st; g.fillRect(0, 472, W, H - 472);
    // 작업대 나뭇결
    g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 1;
    for (var wy = 486; wy < H; wy += 14) {
      g.beginPath(); g.moveTo(0, wy); g.bezierCurveTo(130, wy + 2, 250, wy - 2, 390, wy + 1); g.stroke();
    }
    // 따뜻한 작업등 웅덩이
    var wp = g.createRadialGradient(195, 615, 20, 195, 615, 275);
    wp.addColorStop(0, 'rgba(255,168,78,.15)'); wp.addColorStop(1, 'rgba(255,168,78,0)');
    g.fillStyle = wp; g.fillRect(0, 472, W, H - 472);

    // ---------- 서빙 레일 패널 ----------
    g.fillStyle = 'rgba(255,220,170,.055)'; roundRect(g, 6, 478, 378, 82, 14); g.fill();
    g.strokeStyle = 'rgba(255,200,130,.17)'; g.lineWidth = 1; roundRect(g, 6, 478, 378, 82, 14); g.stroke();

    // 포장대(유산지 매트)
    g.fillStyle = '#f2e4c8'; roundRect(g, 88, 508, 208, 48, 8); g.fill();
    g.save(); roundRect(g, 88, 508, 208, 48, 8); g.clip();
    g.globalAlpha = 0.16; g.strokeStyle = '#c99b5c'; g.lineWidth = 3;
    for (var i = -40; i < 240; i += 14) {
      g.beginPath(); g.moveTo(88 + i, 508); g.lineTo(88 + i + 46, 556); g.stroke();
    }
    g.restore();
    g.strokeStyle = 'rgba(150,100,50,.4)'; g.lineWidth = 1; g.setLineDash([4, 4]);
    roundRect(g, 90, 510, 204, 44, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(255,225,175,.72)'; g.font = '800 9px "Noto Sans CJK KR",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('종이봉투 포장대', 192, 494);

    // ---------- 쓰레기통 ----------
    var tb = g.createLinearGradient(16, 0, 74, 0);
    tb.addColorStop(0, '#2c3444'); tb.addColorStop(0.5, '#4b5669'); tb.addColorStop(1, '#262d3b');
    g.fillStyle = tb; roundRect(g, 18, 502, 54, 50, 7); g.fill();
    g.fillStyle = '#5d6a80'; g.beginPath(); g.ellipse(45, 502, 29, 7, 0, 0, 6.2832); g.fill();
    g.fillStyle = '#0e1219'; g.beginPath(); g.ellipse(45, 502, 21.5, 4.5, 0, 0, 6.2832); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 2;
    for (var rbi = 0; rbi < 3; rbi++) {
      g.beginPath(); g.moveTo(31, 519 + rbi * 10); g.lineTo(59, 519 + rbi * 10); g.stroke();
    }
    g.fillStyle = 'rgba(255,225,175,.66)'; g.font = '800 9px "Noto Sans CJK KR",sans-serif';
    g.fillText('쓰레기통', 45, 493);

    // ---------- 주물 붕어빵 철판 ----------
    g.save();
    g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 12; g.shadowOffsetY = 4;
    var pg = g.createLinearGradient(0, 564, 0, 716);
    pg.addColorStop(0, '#3c3e47'); pg.addColorStop(0.5, '#292b32'); pg.addColorStop(1, '#18191e');
    g.fillStyle = pg; roundRect(g, 8, 564, 374, 152, 18); g.fill();
    g.restore();
    // 베벨
    g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = 1.5; roundRect(g, 12, 568, 366, 144, 14); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.72)'; g.lineWidth = 2; roundRect(g, 8, 564, 374, 152, 18); g.stroke();
    // 기름 광택
    var sheen = g.createLinearGradient(20, 566, 240, 690);
    sheen.addColorStop(0, 'rgba(255,255,255,.07)'); sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
    g.fillStyle = sheen; roundRect(g, 12, 568, 366, 144, 14); g.fill();
    // 리벳
    var riv = [[22, 578], [368, 578], [22, 702], [368, 702]];
    for (var rv = 0; rv < riv.length; rv++) {
      g.fillStyle = '#5b6072'; g.beginPath(); g.arc(riv[rv][0], riv[rv][1], 3, 0, 6.2832); g.fill();
      g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(riv[rv][0] - 0.8, riv[rv][1] - 0.8, 1.1, 0, 6.2832); g.fill();
    }
    // 열기 배출구
    g.fillStyle = '#0b0c10';
    for (var hv = 0; hv < 6; hv++) {
      roundRect(g, 12.5, 592 + hv * 18, 4.5, 9, 2); g.fill();
      roundRect(g, 373, 592 + hv * 18, 4.5, 9, 2); g.fill();
    }
    // 하단 열기 라인
    var hl = g.createLinearGradient(0, 706, 0, 718);
    hl.addColorStop(0, 'rgba(255,130,50,0)'); hl.addColorStop(1, 'rgba(255,130,50,.35)');
    g.fillStyle = hl; g.fillRect(26, 714, 338, 4);

    return c;
  }

  function drawLights(ctx, t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // 가로등 번짐 (미세한 일렁임)
    var fl = 0.86 + Math.sin(t * 3.1) * 0.05 + Math.sin(t * 7.7) * 0.04;
    var lg = ctx.createRadialGradient(62, 134, 4, 62, 134, 152);
    lg.addColorStop(0, 'rgba(255,222,145,' + (0.62 * fl).toFixed(3) + ')');
    lg.addColorStop(0.25, 'rgba(255,182,92,' + (0.25 * fl).toFixed(3) + ')');
    lg.addColorStop(1, 'rgba(255,160,70,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(62, 134, 152, 0, 6.2832); ctx.fill();
    // 빛 원뿔
    ctx.beginPath();
    ctx.moveTo(54, 132); ctx.lineTo(70, 132); ctx.lineTo(190, 432); ctx.lineTo(-56, 432); ctx.closePath();
    var cg = ctx.createLinearGradient(0, 132, 0, 432);
    cg.addColorStop(0, 'rgba(255,206,122,' + (0.2 * fl).toFixed(3) + ')');
    cg.addColorStop(1, 'rgba(255,206,122,0)');
    ctx.fillStyle = cg; ctx.fill();
    // 상점 창 불빛
    var wg = ctx.createRadialGradient(58, 354, 10, 58, 354, 122);
    wg.addColorStop(0, 'rgba(255,190,100,.2)'); wg.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = wg; ctx.fillRect(-20, 236, 250, 256);
    var wg2 = ctx.createRadialGradient(338, 360, 8, 338, 360, 112);
    wg2.addColorStop(0, 'rgba(255,190,100,.16)'); wg2.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = wg2; ctx.fillRect(230, 250, 170, 250);
    ctx.restore();
    // 반짝이는 별
    for (var i = 0; i < 10; i++) {
      var x = 20 + ((i * 97 + 13) % 350), y = 62 + ((i * 53 + 27) % 150);
      var a = 0.3 + 0.65 * Math.max(0, Math.sin(t * 1.4 + i * 1.7));
      ctx.fillStyle = 'rgba(255,246,220,' + a.toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(x, y, 1.1 + (i % 3) * 0.4, 0, 6.2832); ctx.fill();
    }
  }

  function drawLantern(ctx, x, y, ch, phase, t) {
    var ang = Math.sin(t * 1.25 + phase) * 0.14 + Math.sin(t * 2.7 + phase) * 0.03;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 12); ctx.stroke();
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
    ctx.fillStyle = '#ffe9a8'; ctx.font = '900 13px "Noto Sans CJK KR",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 30.5);
    // 술
    ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 49.5); ctx.lineTo(0, 61); ctx.stroke();
    ctx.restore();
  }

  global.WinterAlley = {
    mulberry32: mulberry32,
    roundRect: roundRect,
    drawAwning: drawAwning,
    renderBack: renderBack,
    renderFront: renderFront,
    drawLights: drawLights,
    drawLantern: drawLantern
  };
})(typeof window !== 'undefined' ? window : this);
