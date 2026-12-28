/*!
 * AbyssSprites v1.0 — POINT STUDIO 공용 Canvas 2D 코드 드로잉 에셋
 * #002 심해 리바이어던 사냥 ULTRA 의 실제 드로잉 코드(Canvas 2D)를 게임 상태에서 분리해
 * 독립 재사용 스프라이트 모듈로 추출했습니다. 외부 리소스 0건 · 의존성 0건.
 *
 * 사용 예:
 *   <script src="https://redtreesun.github.io/point/assets/code/abyss-sprites.js"></script>
 *   var S = window.AbyssSprites;
 *   var b = S.createAngler(); S.updateBoss(b, dt, t); S.drawBoss(ctx, b, t);
 *   S.setEnrage(b, 2);            // 1 = 1페이즈 · 2 = 2페이즈 격노 · 3 = 최종 격노(final)
 *   S.drawDiver(ctx, 195, 540, { t: t, facing: -Math.PI / 2, chargeLvl: 2, charging: true, chargeT: 0.8 });
 *   S.drawRelicCard(ctx, 12, 40, 176, 58, S.RELICS[0]);
 *
 * ── 수록 스프라이트 ───────────────────────────────────────────────
 * 잠수부 수호자  drawDiver(작살총 3단계 차지·대시 자세·무적 오라·궤도 드론) · drawPropulsionBubbles(추진 기포)
 *                · drawAimLine(조준 점선 + 레티클)
 * 보스 3종       createAngler()/createKraken()/createLeviathan() + updateBoss(b, dt, t) + drawBoss(g, b, t)
 *                · drawAngler(철갑 앵글러: 아랫턱 힌지 회전·입속 코어·전기 발광 미끼)
 *                · drawKraken + drawTentacle(크림슨 크라켄: 다관절 촉수 5~6개·whip/spin/slam 모드)
 *                · drawLeviathan + drawBeam(아비스 리바이어던: 30마디 사행 몸체·수류 브레스·최종 궤도 구체)
 *                · drawWeakMarker / drawWeakMarkers(약점 마커) · drawHitGlow(피격 글로우)
 * 전투 아이콘    drawHarpoon(작살 0/1/2단계 · 황금 관통) · drawOrbBullet(물방울 탄) · drawInkGlob(먹물 구체)
 *                · drawShockwave(심해 지진파 링) · drawVortex(소용돌이) · drawIconBtn(HUD 사운드/음소거/일시정지)
 * 유물 카드      drawRelicCard(등급 프레임 common/rare/epic + 이모지 글리프 + 이름·등급 칩·설명 줄바꿈)
 *                RELICS 10종 · FORGES 4계열 메타데이터
 * 상수           W · H · ARENA · TAU · FONT
 */
(function (global) {
  'use strict';

  var W = 390, H = 800;
  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var ARENA = { x: 8, y: 100, w: 374, h: 500 };
  ARENA.cx = ARENA.x + ARENA.w / 2;
  ARENA.cy = ARENA.y + ARENA.h / 2;
  ARENA.r = ARENA.x + ARENA.w;
  ARENA.b = ARENA.y + ARENA.h;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function angDiff(a, b) { var d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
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
  function wrapLines(g, text, x, y, maxW, lineH) { // 공백 단위 줄바꿈
    var words = String(text).split(' '), cur = '', lines = [];
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + ' ' + words[i] : words[i];
      if (g.measureText(test).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = test;
    }
    if (cur) lines.push(cur);
    for (var l = 0; l < lines.length; l++) g.fillText(lines[l], x, y + l * lineH);
    return lines.length;
  }

  // ============================================================================
  //  메타 — 유물 10종 · 대장간 4계열 (게임 RELICS / FORGES 원문)
  // ============================================================================
  var RELICS = [
    { id: 'chain',     icon: '⚡', name: '연쇄 번개 작살',   rar: 'rare',   desc: '작살 3발마다 번개가 튀어 약점에 40% 추가 피해' },
    { id: 'vamp',      icon: '🩸', name: '흡혈 산호',         rar: 'common', desc: '치명타가 터질 때마다 체력을 2 회복' },
    { id: 'twinDash',  icon: '💨', name: '2연발 추진 대시',   rar: 'epic',   desc: '대시를 연속 2회까지 사용 (충전식)' },
    { id: 'pierceTip', icon: '🪝', name: '관통 초고압 팁',    rar: 'epic',   desc: '차지 작살 피해 +25% · 적을 관통해 추가 적중' },
    { id: 'critLens',  icon: '🎯', name: '약점 치명타 렌즈', rar: 'rare',   desc: '약점 치명타 확률 +10% · 치명타 피해 +35%' },
    { id: 'drone',     icon: '🐡', name: '자동 드론 버블',    rar: 'rare',   desc: '궤도 드론이 1.1초마다 약점으로 버블 작살을 자동 발사' },
    { id: 'armor',     icon: '🛡️', name: '수압 장갑',        rar: 'common', desc: '최대 체력 +25 · 선택 즉시 25 회복' },
    { id: 'oxygen',    icon: '🫧', name: '산소 캡슐',         rar: 'common', desc: '산소(궁극기) 게이지 획득 +30%' },
    { id: 'cryo',      icon: '❄️', name: '냉각 추진기',       rar: 'rare',   desc: '대시 쿨다운 -25% · 무적 시간 +0.05초' },
    { id: 'spread',    icon: '🔱', name: '삼지창 작살',       rar: 'epic',   desc: '일반 발사가 3갈래 작살로 (각 60% 피해)' }
  ];
  var FORGES = [
    { id: 'power',    icon: '🔱', name: '작살 공격력',     desc: '작살 피해 +12%', max: 5, costs: [40, 75, 120, 180, 260] },
    { id: 'suit',     icon: '🛡️', name: '잠수복 최대 체력', desc: '최대 체력 +15 · 구매 즉시 회복', max: 5, costs: [30, 60, 100, 150, 220] },
    { id: 'thruster', icon: '🚀', name: '추진기',           desc: '대시 쿨다운 -8% · 무적 +0.02초', max: 4, costs: [45, 85, 140, 210] },
    { id: 'optic',    icon: '🔭', name: '광학 조준경',     desc: '치명타 확률 +5% · 치명타 피해 +10%', max: 5, costs: [50, 95, 150, 215, 300] }
  ];

  // ============================================================================
  //  공용 헬퍼 — 피격 글로우 · 약점 마커
  // ============================================================================
  function drawHitGlow(g, x, y, r, a) {
    g.save();
    g.globalCompositeOperation = 'lighter';
    var gr = g.createRadialGradient(x, y, 2, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,' + (0.55 * a).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.restore();
  }

  // 약점 마커 하나 — o: { t, kind:'lure'|'mouth'|'core'|'head', pulse(0..1) }
  function drawWeakMarker(g, x, y, r, o) {
    o = o || {};
    var t = o.t || 0;
    var pul = o.pulse == null ? 0.5 + 0.5 * Math.sin(t * 7) : o.pulse;
    var warm = (o.kind === 'mouth' || o.kind === 'core');
    var col = warm ? '255,190,90' : '120,245,255';
    var R = r + 5 + pul * 3;
    g.save();
    g.translate(x, y);
    g.rotate(t * 1.2);
    g.strokeStyle = 'rgba(' + col + ',' + (0.55 + 0.35 * pul).toFixed(2) + ')';
    g.lineWidth = 2;
    for (var k = 0; k < 4; k++) {
      g.beginPath();
      g.arc(0, 0, R, k * Math.PI / 2, k * Math.PI / 2 + 0.5);
      g.stroke();
    }
    g.rotate(-t * 1.2);
    g.beginPath();
    g.moveTo(-R - 5, 0); g.lineTo(-R + 1, 0); g.moveTo(R - 1, 0); g.lineTo(R + 5, 0);
    g.moveTo(0, -R - 5); g.lineTo(0, -R + 1); g.moveTo(0, R - 1); g.lineTo(0, R + 5);
    g.stroke();
    g.restore();
    if (o.flash) drawHitGlow(g, x, y, r + 10, o.flash);
  }

  function drawWeakMarkers(g, b, t) {
    for (var i = 0; i < b.weak.length; i++) {
      var w = b.weak[i];
      if (!w.active) continue;
      var pul = 0.5 + 0.5 * Math.sin(t * 7 + i);
      var warm = (w.kind === 'mouth' || w.kind === 'core');
      var col = warm ? '255,190,90' : '120,245,255';
      var R = w.r + 5 + pul * 3;
      g.save();
      g.translate(w.x, w.y);
      g.rotate(t * 1.2);
      g.strokeStyle = 'rgba(' + col + ',' + (0.55 + 0.35 * pul).toFixed(2) + ')';
      g.lineWidth = 2;
      for (var k = 0; k < 4; k++) {
        g.beginPath();
        g.arc(0, 0, R, k * Math.PI / 2, k * Math.PI / 2 + 0.5);
        g.stroke();
      }
      g.rotate(-t * 1.2);
      g.beginPath();
      g.moveTo(-R - 5, 0); g.lineTo(-R + 1, 0); g.moveTo(R - 1, 0); g.lineTo(R + 5, 0);
      g.moveTo(0, -R - 5); g.lineTo(0, -R + 1); g.moveTo(0, R - 1); g.lineTo(0, R + 5);
      g.stroke();
      g.restore();
    }
  }

  // ============================================================================
  //  보스 1 — 철갑 앵글러
  // ============================================================================
  function anglerLure(b, t) {
    t = t == null ? (b.t || 0) : t;
    var f = b.faceLerp >= 0 ? 1 : -1;
    var sway = Math.sin(t * 2.6) * 0.22 + Math.sin(t * 1.3) * 0.12;
    var lx = 10, ly = -46;
    var a = -1.72 + sway;        // 위쪽에서 앞으로 휘어짐
    var joints = [{ x: lx, y: ly }];
    for (var k = 0; k < 3; k++) {
      lx += Math.cos(a) * 15; ly += Math.sin(a) * 15;
      a += 0.62 + sway * 0.3;
      joints.push({ x: lx, y: ly });
    }
    return {
      x: b.x + lx * f, y: b.y + ly, lx: lx * f, ly: ly,
      joints: joints.map(function (j) { return { x: b.x + j.x * f, y: b.y + j.y }; }), f: f
    };
  }
  function anglerMouth(b) {
    var f = b.faceLerp >= 0 ? 1 : -1;
    return { x: b.x + f * 46, y: b.y + 16, f: f };
  }

  // drawAngler 그대로 — b: { x, y, faceLerp, jaw, phase, lure, weak, flash }
  function drawAngler(g, b, t) {
    t = t == null ? (b.t || 0) : t;
    var fs = b.faceLerp >= 0 ? 1 : -1;
    var fk = Math.abs(b.faceLerp);
    if (fk < 0.55) fk = 0.55;
    g.save();
    g.translate(b.x, b.y);
    g.scale(fs * fk, 1);
    g.translate(0, Math.sin(t * 2.2) * 1.5);

    // 꼬리 지느러미
    g.save();
    g.translate(-62, 0); g.rotate(Math.sin(t * 5.2) * 0.26);
    var tg = g.createLinearGradient(-50, 0, 0, 0);
    tg.addColorStop(0, 'rgba(40,190,180,0.06)'); tg.addColorStop(1, '#0f5560');
    g.fillStyle = tg;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-22, -34, -42, -30, -50, -20);
    g.lineTo(-36, 0); g.lineTo(-50, 20);
    g.bezierCurveTo(-42, 30, -22, 34, 0, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(110,240,225,0.4)'; g.lineWidth = 1.5; g.stroke();
    g.strokeStyle = 'rgba(120,245,230,0.25)'; g.lineWidth = 1;
    for (var i = 1; i <= 4; i++) { g.beginPath(); g.moveTo(-4, 0); g.lineTo(-44, -22 + i * 11); g.stroke(); }
    g.restore();

    // 등 가시
    for (var s = 0; s < 4; s++) {
      var sx = -34 + s * 20;
      g.fillStyle = '#0b3a47';
      g.beginPath(); g.moveTo(sx - 7, -38); g.lineTo(sx, -56 - (s === 1 ? 6 : 0)); g.lineTo(sx + 8, -36); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(100,230,215,0.35)'; g.lineWidth = 1.2; g.stroke();
    }

    // 몸통 철갑
    var bg = g.createLinearGradient(0, -50, 0, 46);
    bg.addColorStop(0, '#17697a'); bg.addColorStop(0.45, '#0b3f50'); bg.addColorStop(1, '#051f2c');
    g.fillStyle = bg;
    g.beginPath();
    g.moveTo(-64, 0);
    g.bezierCurveTo(-62, -40, -30, -50, 8, -48);
    g.bezierCurveTo(34, -46, 52, -30, 56, -6);
    g.bezierCurveTo(58, 10, 52, 34, 30, 42);
    g.bezierCurveTo(4, 50, -36, 44, -64, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,245,235,0.5)'; g.lineWidth = 2; g.stroke();

    // 철갑 판 3겹 + 리벳
    for (var p = 0; p < 3; p++) {
      var px = -44 + p * 26;
      g.strokeStyle = 'rgba(140,245,235,0.32)'; g.lineWidth = 2.4;
      g.beginPath(); g.ellipse(px, 0, 12, 44 - p * 2, 0, -1.25, 1.25); g.stroke();
      g.fillStyle = 'rgba(160,250,240,0.55)';
      for (var rv = 0; rv < 3; rv++) {
        var ra = -0.85 + rv * 0.85;
        g.beginPath(); g.arc(px + Math.cos(ra) * 12, Math.sin(ra) * (40 - p * 2), 2.1, 0, TAU); g.fill();
      }
    }

    // 몸통 발광 점
    g.fillStyle = 'rgba(120,250,235,' + (0.55 + 0.35 * Math.sin(t * 3 + 1)).toFixed(2) + ')';
    for (var d = 0; d < 5; d++) { g.beginPath(); g.arc(-48 + d * 17, 26 + Math.sin(t * 2 + d) * 2, 2.2, 0, TAU); g.fill(); }

    // 눈
    g.save();
    g.translate(20, -18);
    var eg = g.createRadialGradient(0, 0, 1, 0, 0, 10);
    eg.addColorStop(0, '#fff6c4'); eg.addColorStop(0.6, '#ffd23e'); eg.addColorStop(1, '#b46a00');
    g.fillStyle = eg; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill();
    g.fillStyle = '#0a0a12'; g.beginPath(); g.ellipse(2, 0, 3.2, 7.5, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(-3, -3, 2, 0, TAU); g.fill();
    g.strokeStyle = '#0c3644'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-11, -10); g.lineTo(10, -4); g.stroke();
    g.restore();

    // 아가미 라인
    g.strokeStyle = 'rgba(120,240,225,0.4)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(6, -2); g.quadraticCurveTo(-4, 6, 4, 22); g.stroke();

    // 입 — 아랫턱 힌지 회전
    var jaw = b.jaw || 0;
    if (jaw > 0.04) {
      g.save();
      g.beginPath();
      g.moveTo(26, -8); g.lineTo(60, -2);
      g.lineTo(60, -2 + jaw * 42); g.lineTo(26, 12);
      g.closePath();
      g.fillStyle = '#2a0812'; g.fill();
      g.restore();
      // 입속 코어 (약점)
      var coreA = Math.min(1, jaw * 2.2) * (0.72 + 0.28 * Math.sin(t * 8));
      var ccx = 45, ccy = 6 + jaw * 13;
      g.save(); g.globalCompositeOperation = 'lighter';
      var cg = g.createRadialGradient(ccx, ccy, 1, ccx, ccy, 24);
      cg.addColorStop(0, 'rgba(255,245,200,' + coreA.toFixed(2) + ')');
      cg.addColorStop(0.35, 'rgba(255,150,70,' + (coreA * 0.9).toFixed(2) + ')');
      cg.addColorStop(1, 'rgba(255,60,40,0)');
      g.fillStyle = cg; g.beginPath(); g.arc(ccx, ccy, 24, 0, TAU); g.fill();
      g.restore();
      g.fillStyle = 'rgba(255,238,180,' + coreA.toFixed(2) + ')';
      g.beginPath(); g.arc(ccx, ccy, 8, 0, TAU); g.fill();
    }
    // 윗턱
    g.fillStyle = '#0d4857';
    g.beginPath();
    g.moveTo(20, -24); g.quadraticCurveTo(46, -30, 62, -10);
    g.lineTo(60, -2); g.quadraticCurveTo(42, -12, 22, -8);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,245,235,0.5)'; g.lineWidth = 1.6; g.stroke();
    // 윗니
    g.fillStyle = '#eafffb';
    for (var tt = 0; tt < 4; tt++) {
      var tx = 34 + tt * 7;
      g.beginPath(); g.moveTo(tx, -7 - tt * 1.3); g.lineTo(tx + 3, 2 - tt * 1.3); g.lineTo(tx + 6, -6 - tt * 1.3); g.closePath(); g.fill();
    }
    // 아랫턱
    g.save();
    g.translate(18, 16); g.rotate(jaw * 0.62);
    g.fillStyle = '#0a3c4a';
    g.beginPath();
    g.moveTo(0, -6); g.lineTo(38, -4); g.quadraticCurveTo(46, 4, 40, 12); g.lineTo(4, 16);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,245,235,0.5)'; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = '#eafffb';
    for (var t2 = 0; t2 < 4; t2++) {
      var tx2 = 10 + t2 * 7;
      g.beginPath(); g.moveTo(tx2, -2); g.lineTo(tx2 + 3, 6); g.lineTo(tx2 + 6, -2); g.closePath(); g.fill();
    }
    g.restore();

    // 발광 미끼 (관절 스토킹)
    var lx = (b.lure.x - b.x) * fs, ly = b.lure.y - b.y;
    var jl = b.lure.joints.map(function (j) { return { x: (j.x - b.x) * fs, y: j.y - b.y }; });
    g.strokeStyle = '#1a7a86'; g.lineWidth = 4.5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(10, -44);
    for (var j = 0; j < jl.length; j++) g.lineTo(jl[j].x, jl[j].y);
    g.stroke();
    g.strokeStyle = 'rgba(150,250,240,0.6)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(10, -44);
    for (var j2 = 0; j2 < jl.length; j2++) g.lineTo(jl[j2].x, jl[j2].y);
    g.stroke();
    for (var j3 = 0; j3 < jl.length; j3++) {
      g.fillStyle = '#7ff0e0';
      g.beginPath(); g.arc(jl[j3].x, jl[j3].y, 2.6, 0, TAU); g.fill();
    }
    var elec = b.phase === 2;
    var pul = 0.75 + 0.25 * Math.sin(t * 6);
    var glowCol = elec ? '120,210,255' : '255,230,110';
    g.save();
    g.globalCompositeOperation = 'lighter';
    var lgr = g.createRadialGradient(lx, ly, 1, lx, ly, 30);
    lgr.addColorStop(0, 'rgba(' + glowCol + ',' + (0.95 * pul).toFixed(2) + ')');
    lgr.addColorStop(0.35, 'rgba(' + glowCol + ',' + (0.45 * pul).toFixed(2) + ')');
    lgr.addColorStop(1, 'rgba(' + glowCol + ',0)');
    g.fillStyle = lgr; g.beginPath(); g.arc(lx, ly, 30, 0, TAU); g.fill();
    g.restore();
    g.fillStyle = elec ? '#c9efff' : '#fff6c8';
    g.beginPath(); g.arc(lx, ly, 9.5, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(20,80,90,0.55)'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = elec ? '#3ea8ff' : '#ffb21e';
    g.beginPath(); g.arc(lx, ly, 5, 0, TAU); g.fill();
    if (elec) {
      g.strokeStyle = 'rgba(140,225,255,0.85)'; g.lineWidth = 1.5;
      for (var e = 0; e < 3; e++) {
        var ea = t * 9 + e * 2.1;
        g.beginPath(); g.moveTo(lx, ly);
        for (var q = 1; q <= 3; q++) {
          g.lineTo(lx + Math.cos(ea + q * 0.9) * q * 6 + rand(-5, 5), ly + Math.sin(ea + q * 0.9) * q * 6 + rand(-5, 5));
        }
        g.stroke();
      }
    }
    g.restore();

    // 약점 마커 · 피격 글로우 (월드)
    drawWeakMarkers(g, b, t);
    if (b.flash > 0) drawHitGlow(g, b.x, b.y, 74, b.flash);
  }

  // ============================================================================
  //  보스 2 — 크림슨 크라켄
  // ============================================================================
  function drawTentacle(g, tn, b, time) {
    var N = tn.N, segs = tn.segs;
    var left = [], right = [];
    var hot = tn.mode === 'whip' || tn.mode === 'spin';
    for (var k = 0; k < N; k++) {
      var p = segs[k];
      var pn = segs[Math.min(N - 1, k + 1)], pp = segs[Math.max(0, k - 1)];
      var dx = pn.x - pp.x, dy = pn.y - pp.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / d, ny = dx / d;
      var frac = k / (N - 1);
      var w = lerp(11, 2.6, Math.pow(frac, 0.85));
      if (hot) w = lerp(11, 4, frac);
      left.push({ x: p.x + nx * w, y: p.y + ny * w });
      right.push({ x: p.x - nx * w, y: p.y - ny * w });
    }
    g.save();
    g.beginPath();
    g.moveTo(left[0].x, left[0].y);
    for (var i = 1; i < N; i++) g.lineTo(left[i].x, left[i].y);
    for (var j = N - 1; j >= 0; j--) g.lineTo(right[j].x, right[j].y);
    g.closePath();
    var gr = g.createLinearGradient(segs[0].x, segs[0].y, segs[N - 1].x, segs[N - 1].y);
    gr.addColorStop(0, hot ? '#ff5e7e' : '#b1234a');
    gr.addColorStop(0.6, hot ? '#ff8fa6' : '#e23c62');
    gr.addColorStop(1, '#ff9db2');
    g.fillStyle = gr;
    if (hot) { g.shadowColor = '#ff3b64'; g.shadowBlur = 14; }
    g.fill();
    g.shadowBlur = 0;
    g.strokeStyle = 'rgba(255,180,195,0.4)'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = 'rgba(255,215,225,0.55)';
    for (var s = 2; s < N; s += 2) {
      var ps = segs[s];
      g.beginPath(); g.arc(ps.x, ps.y, Math.max(1.2, 4.6 * (1 - s / N)), 0, TAU); g.fill();
    }
    var tip = segs[N - 1];
    var tg = g.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 16);
    tg.addColorStop(0, 'rgba(255,170,190,' + (hot ? 0.9 : 0.5) + ')');
    tg.addColorStop(1, 'rgba(255,90,130,0)');
    g.fillStyle = tg; g.beginPath(); g.arc(tip.x, tip.y, 16, 0, TAU); g.fill();
    g.restore();
  }

  // drawKraken 그대로 — b: { x, y, ang, phase, tents, vulnT, spinAng, atk, atkData, atkT, weak, flash }
  function drawKraken(g, b, t) {
    var jx = 0, jy = 0;
    if (b.vulnT > 0) { jx = Math.sin(t * 46) * 1.8; jy = Math.cos(t * 38) * 1.8; }
    var ad = b.atkData || {};

    // 촉수
    for (var ti = 0; ti < b.tents.length; ti++) drawTentacle(g, b.tents[ti], b, t);

    // 몸통 (mantle)
    g.save();
    g.translate(b.x + jx, b.y + jy);
    g.rotate(b.ang);
    var finFlap = Math.sin(t * 4) * 0.25;
    g.fillStyle = 'rgba(150,20,60,0.85)';
    for (var fd = -1; fd <= 1; fd += 2) {
      g.save(); g.translate(-34, fd * 16); g.rotate(fd * (0.5 + finFlap));
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-18, fd * 10 - 16, -44, fd * 4 - 4); g.quadraticCurveTo(-20, fd * 6 + 8, 0, 10); g.closePath(); g.fill();
      g.restore();
    }
    var mg = g.createLinearGradient(-40, -36, 20, 34);
    mg.addColorStop(0, b.phase === 2 ? '#ff3b63' : '#e63a5e');
    mg.addColorStop(0.55, '#a41f45');
    mg.addColorStop(1, '#4f0f2a');
    g.fillStyle = mg;
    g.beginPath();
    g.moveTo(24, 0);
    g.bezierCurveTo(20, -30, -14, -38, -34, -22);
    g.bezierCurveTo(-50, -10, -52, 10, -34, 22);
    g.bezierCurveTo(-14, 38, 20, 30, 24, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,170,190,0.55)'; g.lineWidth = 2; g.stroke();
    for (var dd = 0; dd < 6; dd++) {
      var da = dd * 1.05 + t * 0.3;
      var dxp = -10 + Math.cos(da) * 20, dyp = Math.sin(da) * 22;
      g.fillStyle = 'rgba(255,220,140,' + (0.45 + 0.4 * Math.sin(t * 3 + dd)).toFixed(2) + ')';
      g.beginPath(); g.arc(dxp, dyp, 2.4, 0, TAU); g.fill();
    }
    for (var e = -1; e <= 1; e += 2) {
      g.save(); g.translate(14, e * 15);
      g.fillStyle = '#ffe9a8'; g.beginPath(); g.ellipse(0, 0, 7, 6, 0, 0, TAU); g.fill();
      g.fillStyle = '#16040a'; g.beginPath(); g.ellipse(2, 0, 2.2, 5, 0, 0, TAU); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(-2, -2, 1.5, 0, TAU); g.fill();
      g.strokeStyle = '#5a0d22'; g.lineWidth = 3.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-7, -e * 8); g.lineTo(6, -e * 3); g.stroke();
      g.restore();
    }
    // 황금 눈 코어
    var coreR = b.vulnT > 0 ? 11 : 7;
    var cp = 0.7 + 0.3 * Math.sin(t * 8);
    g.save(); g.globalCompositeOperation = 'lighter';
    var cg = g.createRadialGradient(30, 0, 1, 30, 0, coreR + 14);
    cg.addColorStop(0, 'rgba(255,245,190,' + cp.toFixed(2) + ')');
    cg.addColorStop(0.4, 'rgba(255,190,70,' + (0.75 * cp).toFixed(2) + ')');
    cg.addColorStop(1, 'rgba(255,150,40,0)');
    g.fillStyle = cg; g.beginPath(); g.arc(30, 0, coreR + 14, 0, TAU); g.fill();
    g.restore();
    g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(30, 0, coreR, 0, TAU); g.fill();
    g.strokeStyle = '#a35a08'; g.lineWidth = 1.5; g.stroke();
    g.restore();

    // 채찍 예고선
    if (b.atk === 'whip' && ad.tents && b.atkT < ad.tele) {
      for (var w = 0; w < ad.tents.length; w++) {
        var it = ad.tents[w];
        var bs = it.t.segs[0];
        var ex = bs.x + Math.cos(it.ang) * it.len, ey = bs.y + Math.sin(it.ang) * it.len;
        var prog = b.atkT / ad.tele;
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = 'rgba(255,70,90,' + (0.22 + 0.24 * Math.sin(t * 18)).toFixed(2) + ')';
        g.lineWidth = 16 + prog * 10;
        g.setLineDash([14, 10]); g.lineDashOffset = -t * 60;
        g.beginPath(); g.moveTo(bs.x, bs.y); g.lineTo(ex, ey); g.stroke();
        g.setLineDash([]);
        g.strokeStyle = 'rgba(255,220,220,' + (0.5 + 0.4 * prog).toFixed(2) + ')'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(bs.x, bs.y); g.lineTo(ex, ey); g.stroke();
        for (var ch = 0.22; ch < 1; ch += 0.24) {
          var cx2 = bs.x + (ex - bs.x) * ch, cy2 = bs.y + (ey - bs.y) * ch;
          g.save(); g.translate(cx2, cy2); g.rotate(it.ang);
          g.strokeStyle = 'rgba(255,120,130,' + (0.4 + 0.5 * prog).toFixed(2) + ')'; g.lineWidth = 3;
          g.beginPath(); g.moveTo(-8, -9); g.lineTo(4, 0); g.lineTo(-8, 9); g.stroke();
          g.restore();
        }
        g.restore();
      }
    }
    // 촉수 동시 슬램 예고 원
    if (b.atk === 'slamAll' && ad.tents) {
      var prog2 = clamp(b.atkT / ad.tele, 0, 1);
      for (var s = 0; s < ad.tents.length; s++) {
        var st = ad.tents[s];
        g.save();
        g.translate(st.x, st.y);
        g.beginPath(); g.arc(0, 0, 44, 0, TAU);
        g.fillStyle = 'rgba(255,60,80,' + (0.10 + 0.20 * prog2).toFixed(3) + ')'; g.fill();
        g.strokeStyle = 'rgba(255,90,110,' + (0.5 + 0.4 * Math.sin(t * 16)).toFixed(2) + ')'; g.lineWidth = 2.5;
        g.setLineDash([8, 6]); g.lineDashOffset = t * 30;
        g.stroke(); g.setLineDash([]);
        g.beginPath(); g.arc(0, 0, 44 * prog2, 0, TAU);
        g.fillStyle = 'rgba(255,80,100,' + (0.3 * prog2).toFixed(3) + ')'; g.fill();
        g.restore();
      }
    }
    // 광폭 회전 블레이드
    if (b.atk === 'whirlSpin' && ad.started) {
      g.save(); g.globalCompositeOperation = 'lighter';
      for (var ar = 0; ar < 3; ar++) {
        var ang0 = (b.spinAng || 0) + ar * TAU / 3;
        g.strokeStyle = 'rgba(255,80,120,0.22)';
        g.lineWidth = 46;
        g.beginPath(); g.arc(b.x, b.y, 96, ang0, ang0 + 0.8); g.stroke();
        g.strokeStyle = 'rgba(255,170,190,0.42)';
        g.lineWidth = 5;
        g.beginPath(); g.arc(b.x, b.y, 150, ang0, ang0 + 0.9); g.stroke();
      }
      g.restore();
    }
    // 경직 취약 표시
    if (b.vulnT > 0) {
      g.save();
      g.strokeStyle = 'rgba(255,225,120,' + (0.5 + 0.4 * Math.sin(t * 14)).toFixed(2) + ')';
      g.lineWidth = 2; g.setLineDash([6, 6]);
      g.beginPath(); g.arc(b.x, b.y, 62 + Math.sin(t * 8) * 4, 0, TAU); g.stroke();
      g.setLineDash([]);
      g.restore();
    }
    drawWeakMarkers(g, b, t);
    if (b.flash > 0) drawHitGlow(g, b.x, b.y, 70, b.flash);
  }

  // ============================================================================
  //  보스 3 — 아비스 리바이어던
  // ============================================================================
  function drawBeam(g, b, t) {
    var bm = b.beam;
    if (!bm) return;
    var mx = bm.mouthX, my = bm.mouthY;
    var ex = mx + Math.cos(bm.ang) * bm.len, ey = my + Math.sin(bm.ang) * bm.len;
    g.save();
    if (bm.phase === 'tele') {
      g.strokeStyle = 'rgba(120,220,255,' + (0.35 + 0.35 * Math.sin(t * 20)).toFixed(2) + ')';
      g.lineWidth = 2.5; g.setLineDash([10, 8]); g.lineDashOffset = -t * 80;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
      g.setLineDash([]);
      g.strokeStyle = 'rgba(120,220,255,0.15)'; g.lineWidth = 46;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
    } else {
      g.globalCompositeOperation = 'lighter';
      g.lineCap = 'round';
      g.strokeStyle = 'rgba(70,170,255,0.22)'; g.lineWidth = 62;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
      g.strokeStyle = 'rgba(110,220,255,0.55)'; g.lineWidth = 30;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
      g.strokeStyle = 'rgba(230,252,255,0.95)'; g.lineWidth = 11;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3;
      g.setLineDash([26, 22]); g.lineDashOffset = -t * 420;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke();
      g.setLineDash([]);
      var eg = g.createRadialGradient(ex, ey, 2, ex, ey, 46);
      eg.addColorStop(0, 'rgba(230,252,255,0.9)'); eg.addColorStop(0.4, 'rgba(90,190,255,0.5)'); eg.addColorStop(1, 'rgba(60,150,255,0)');
      g.fillStyle = eg; g.beginPath(); g.arc(ex, ey, 46, 0, TAU); g.fill();
      var mg = g.createRadialGradient(mx, my, 2, mx, my, 30);
      mg.addColorStop(0, 'rgba(230,252,255,0.95)'); mg.addColorStop(1, 'rgba(90,190,255,0)');
      g.fillStyle = mg; g.beginPath(); g.arc(mx, my, 30, 0, TAU); g.fill();
      for (var i = 0; i < 6; i++) {
        var d = rand(30, bm.len * 0.9);
        var px = mx + Math.cos(bm.ang) * d + rand(-22, 22), py = my + Math.sin(bm.ang) * d + rand(-22, 22);
        g.fillStyle = 'rgba(200,245,255,0.6)';
        g.beginPath(); g.arc(px, py, rand(1.5, 4), 0, TAU); g.fill();
      }
    }
    g.restore();
  }

  // drawLeviathan 그대로 — b: { x, y, ang, N, spacing, segs, final, beam, atkT, orbAng, weak, flash }
  function drawLeviathan(g, b, t) {
    var N = b.N, segs = b.segs;
    var final = b.final;

    // 1) 몸통 외곽 발광
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(segs[0].x, segs[0].y);
    for (var i = 1; i < N; i++) g.lineTo(segs[i].x, segs[i].y);
    g.strokeStyle = final ? 'rgba(255,90,140,0.16)' : 'rgba(120,120,255,0.14)';
    g.lineWidth = 44; g.stroke();
    g.strokeStyle = final ? 'rgba(255,140,170,0.12)' : 'rgba(110,220,255,0.10)';
    g.lineWidth = 20; g.stroke();
    g.restore();

    // 2) 세그먼트 뒤→앞
    for (var k = N - 1; k >= 1; k--) {
      var s = segs[k];
      var pf = segs[k - 1];
      var ang = Math.atan2(s.y - pf.y, s.x - pf.x);
      var frac = k / (N - 1);
      var rad = k === 1 ? 26 : lerp(23, 4.2, Math.pow(frac, 0.92));
      g.save();
      g.translate(s.x, s.y);
      g.rotate(ang);
      if (k % 2 === 1 && k < N - 2) {
        g.fillStyle = final ? '#ff5c86' : '#6f5be0';
        g.beginPath(); g.moveTo(-4, 0); g.lineTo(2, -rad - 9 - (k < 8 ? 4 : 0)); g.lineTo(8, 0); g.closePath(); g.fill();
      }
      var bg2 = g.createLinearGradient(0, -rad, 0, rad);
      if (final) { bg2.addColorStop(0, '#ff6f91'); bg2.addColorStop(0.5, '#a3275c'); bg2.addColorStop(1, '#4a1038'); }
      else { bg2.addColorStop(0, '#7c6cf0'); bg2.addColorStop(0.45, '#3c3a9e'); bg2.addColorStop(1, '#162a55'); }
      g.fillStyle = bg2;
      g.beginPath(); g.ellipse(0, 0, b.spacing * 0.78, rad, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(160,240,255,' + (final ? 0.35 : 0.4) + ')';
      g.lineWidth = 1.5;
      g.beginPath(); g.ellipse(0, 0, b.spacing * 0.5, rad * 0.55, 0, 0, TAU); g.stroke();
      var gl = 0.55 + 0.45 * Math.sin(t * 4 - k * 0.5);
      g.fillStyle = final ? 'rgba(255,220,140,' + gl.toFixed(2) + ')' : 'rgba(120,240,255,' + gl.toFixed(2) + ')';
      g.beginPath(); g.arc(0, rad * 0.35, Math.max(1.4, rad * 0.16), 0, TAU); g.fill();
      g.restore();
    }
    // 꼬리 지느러미
    var tl = segs[N - 1], tl2 = segs[N - 2];
    var ta = Math.atan2(tl.y - tl2.y, tl.x - tl2.x);
    g.save(); g.translate(tl.x, tl.y); g.rotate(ta);
    g.fillStyle = final ? 'rgba(255,110,150,0.85)' : 'rgba(110,100,240,0.85)';
    var tf = Math.sin(t * 5) * 0.2;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(16, -18 + tf * 20, 34, -14); g.quadraticCurveTo(18, 0, 34, 14); g.quadraticCurveTo(16, 18 + tf * 20, 0, 0); g.closePath(); g.fill();
    g.restore();

    // 3) 머리
    g.save();
    g.translate(b.x, b.y);
    g.rotate(b.ang);
    g.fillStyle = final ? '#a3275c' : '#3c3a9e';
    g.beginPath(); g.ellipse(-14, 0, 24, 25, 0, 0, TAU); g.fill();
    var hg = g.createLinearGradient(-24, -26, 34, 24);
    if (final) { hg.addColorStop(0, '#ff8098'); hg.addColorStop(0.5, '#b02a62'); hg.addColorStop(1, '#5c1240'); }
    else { hg.addColorStop(0, '#8b7cf6'); hg.addColorStop(0.5, '#4a44b8'); hg.addColorStop(1, '#1d2f66'); }
    g.fillStyle = hg;
    g.beginPath();
    g.moveTo(40, 0);
    g.bezierCurveTo(34, -16, 14, -26, -8, -26);
    g.bezierCurveTo(-26, -26, -34, -14, -32, 0);
    g.bezierCurveTo(-34, 14, -26, 26, -8, 26);
    g.bezierCurveTo(14, 26, 34, 16, 40, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(190,180,255,0.55)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = final ? '#ffd27a' : '#c9c3ff';
    for (var h = -1; h <= 1; h += 2) {
      g.beginPath(); g.moveTo(-6, h * 14); g.quadraticCurveTo(-22, h * 34, -40, h * 30); g.quadraticCurveTo(-22, h * 22, -16, h * 10); g.closePath(); g.fill();
    }
    for (var e = -1; e <= 1; e += 2) {
      g.fillStyle = final ? '#ffe45c' : '#8ff5ff';
      g.beginPath(); g.ellipse(14, e * 13, 6, 4.5, e * 0.35, 0, TAU); g.fill();
      g.fillStyle = '#0a0a1a'; g.beginPath(); g.ellipse(15, e * 13, 1.8, 4, 0, 0, TAU); g.fill();
    }
    // 이마 코어
    var coreP = 0.7 + 0.3 * Math.sin(t * 9);
    g.save(); g.globalCompositeOperation = 'lighter';
    var cg2 = g.createRadialGradient(16, 0, 1, 16, 0, 26);
    cg2.addColorStop(0, 'rgba(255,250,210,' + coreP.toFixed(2) + ')');
    cg2.addColorStop(0.35, final ? 'rgba(255,150,80,' + (0.8 * coreP).toFixed(2) + ')' : 'rgba(110,240,255,' + (0.8 * coreP).toFixed(2) + ')');
    cg2.addColorStop(1, 'rgba(80,160,255,0)');
    g.fillStyle = cg2; g.beginPath(); g.arc(16, 0, 26, 0, TAU); g.fill();
    g.restore();
    g.save(); g.translate(16, 0); g.rotate(Math.PI / 4);
    g.fillStyle = final ? '#ffd98a' : '#d9fbff';
    g.fillRect(-5, -5, 10, 10);
    g.restore();
    var mouthGlow = 0;
    if (b.beam) mouthGlow = b.beam.phase === 'tele' ? clamp((b.atkT || 0) / 0.95, 0, 1) : 1;
    g.strokeStyle = 'rgba(10,10,30,0.7)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(40, 0); g.lineTo(26, 0); g.stroke();
    if (mouthGlow > 0) {
      g.save(); g.globalCompositeOperation = 'lighter';
      var mgg = g.createRadialGradient(40, 0, 1, 40, 0, 22);
      mgg.addColorStop(0, 'rgba(220,250,255,' + (0.9 * mouthGlow).toFixed(2) + ')');
      mgg.addColorStop(0.4, 'rgba(90,200,255,' + (0.6 * mouthGlow).toFixed(2) + ')');
      mgg.addColorStop(1, 'rgba(60,160,255,0)');
      g.fillStyle = mgg; g.beginPath(); g.arc(40, 0, 22, 0, TAU); g.fill();
      g.restore();
    }
    g.restore();

    // 4) 최종 페이즈 궤도 구체 + 목덜미 코어
    if (final) {
      g.save(); g.globalCompositeOperation = 'lighter';
      for (var o = 0; o < 4; o++) {
        var oa = (b.orbAng || 0) + o * TAU / 4;
        var ox = b.x + Math.cos(oa) * 66, oy = b.y + Math.sin(oa) * 66;
        var og = g.createRadialGradient(ox, oy, 1, ox, oy, 18);
        og.addColorStop(0, 'rgba(220,250,255,0.95)');
        og.addColorStop(0.4, 'rgba(255,140,90,0.75)');
        og.addColorStop(1, 'rgba(255,90,60,0)');
        g.fillStyle = og; g.beginPath(); g.arc(ox, oy, 18, 0, TAU); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ox, oy, 4, 0, TAU); g.fill();
      }
      g.restore();
      var ns = segs[3];
      var ng = g.createRadialGradient(ns.x, ns.y, 1, ns.x, ns.y, 34);
      ng.addColorStop(0, 'rgba(255,250,220,0.95)');
      ng.addColorStop(0.4, 'rgba(255,170,80,0.7)');
      ng.addColorStop(1, 'rgba(255,90,60,0)');
      g.save(); g.globalCompositeOperation = 'lighter';
      g.fillStyle = ng; g.beginPath(); g.arc(ns.x, ns.y, 34, 0, TAU); g.fill();
      g.restore();
    }

    if (b.beam) drawBeam(g, b, t);
    drawWeakMarkers(g, b, t);
    if (b.flash > 0) drawHitGlow(g, b.x, b.y, 60, b.flash);
  }

  // ============================================================================
  //  보스 상태 팩토리 · 자세 애니메이션(공격 AI 없이 렌더용 포즈만 구동)
  // ============================================================================
  function baseBoss(id, name) {
    return {
      id: id, name: name, phase: 1, final: false,
      x: ARENA.cx, y: ARENA.cy - 70, ang: Math.PI / 2, faceLerp: 1,
      t: 0, flash: 0, weak: [], vulnT: 0, atk: null, atkT: 0, atkData: {},
      spinAng: 0, orbAng: 0, jaw: 0, jawTarget: 0, beam: null, beamOn: false, whipOn: false, speed: 108
    };
  }

  function createAngler(o) {
    o = o || {};
    var b = baseBoss('angler', '철갑 앵글러');
    b.x = o.x == null ? 195 : o.x;
    b.y = o.y == null ? 300 : o.y;
    b.r = 48;
    b.jaw = b.jawTarget = o.jaw || 0;
    b.lure = anglerLure(b, 0);
    return b;
  }

  function makeTentacle(i, n) {
    var segs = [];
    for (var k = 0; k < 14; k++) segs.push({ x: ARENA.cx, y: 300 });
    return {
      i: i, n: n, segs: segs, N: 14, spacing: 15,
      mode: 'idle', phase: rand(0, TAU), curl: rand(0.6, 1.2) * (i % 2 ? 1 : -1),
      whipAng: 0, whipLen: 200, whipStretch: 1, whipT: 0, whipHit: false,
      slamX: 0, slamY: 0, slamDown: false, slamT: 0,
      baseAng: 0, dir: 1, x: ARENA.cx, y: 300, tipX: ARENA.cx, tipY: 300
    };
  }

  function createKraken(o) {
    o = o || {};
    var b = baseBoss('kraken', '크림슨 크라켄');
    b.x = o.x == null ? 195 : o.x;
    b.y = o.y == null ? 300 : o.y;
    b.r = 40;
    b.tents = [];
    for (var i = 0; i < 5; i++) b.tents.push(makeTentacle(i, 5));
    b.tentSpin = 0;
    return b;
  }

  function createLeviathan(o) {
    o = o || {};
    var b = baseBoss('leviathan', '아비스 리바이어던');
    b.x = o.x == null ? 195 : o.x;
    b.y = o.y == null ? 260 : o.y;
    b.r = 32;
    b.N = 30; b.spacing = 20;
    b.segs = [];
    for (var i = 0; i < b.N; i++) b.segs.push({ x: b.x, y: b.y + i * b.spacing });
    b.waypoints = o.waypoints || [[70, 210], [300, 180], [342, 380], [268, 560], [110, 575], [46, 430], [56, 280]];
    b.wp = 1; b.headAng = 0; b.speed = o.speed || 96;
    b.orbAng = 0;
    return b;
  }

  function updateAngler(b, dt, t) {
    b.jaw += (b.jawTarget - b.jaw) * Math.min(1, dt * 7);
    b.lure = anglerLure(b, t);
    var mouthActive = b.jaw > 0.35;
    var m = anglerMouth(b);
    b.weak = [
      { kind: 'lure', x: b.lure.x, y: b.lure.y, r: 12, active: !mouthActive, mult: 1.0 },
      { kind: 'mouth', x: m.x, y: m.y, r: 19, active: mouthActive, mult: 1.35 }
    ];
  }

  function updateKraken(b, dt, t) {
    b.tentSpin += dt * 0.12;
    if (b.vulnT > 0) b.vulnT = Math.max(0, b.vulnT - dt);
    var nT = b.tents.length;
    for (var ti = 0; ti < nT; ti++) {
      var tn = b.tents[ti];
      var base = { x: b.x + Math.cos(b.ang + (tn.i / nT) * TAU + b.tentSpin) * 24, y: b.y + Math.sin(b.ang + (tn.i / nT) * TAU + b.tentSpin) * 24, ang: b.ang + (tn.i / nT) * TAU + b.tentSpin };
      tn.segs[0].x = base.x; tn.segs[0].y = base.y;
      var sp = tn.spacing;
      if (b.whipOn) {
        tn.mode = 'whip';
        tn.whipAng = base.ang + Math.sin(t * 2.3 + ti * 0.85) * 0.52 + Math.sin(t * 5.1 + ti) * 0.12;
        tn.whipLen = 150 + (ti % 3) * 22 + Math.sin(t * 3 + ti) * 14;
        tn.whipStretch = tn.whipLen / ((tn.N - 1) * sp);
        for (var k2 = 1; k2 < tn.N; k2++) {
          var tx2 = base.x + Math.cos(tn.whipAng) * (k2 * sp * tn.whipStretch) + Math.sin(t * 30 + k2) * 1.6;
          var ty2 = base.y + Math.sin(tn.whipAng) * (k2 * sp * tn.whipStretch) + Math.cos(t * 30 + k2) * 1.6;
          var cur2 = tn.segs[k2];
          cur2.x += (tx2 - cur2.x) * Math.min(1, dt * 30);
          cur2.y += (ty2 - cur2.y) * Math.min(1, dt * 30);
        }
      } else {
        tn.mode = 'idle';
        // idle: 물결치는 촉수 (follow-the-leader + 사인 커브) — 게임 updateKrakenTentacles 그대로
        var head = base.ang + Math.sin(t * 1.15 + tn.phase) * 0.4;
        for (var k5 = 1; k5 < tn.N; k5++) {
          var prev5 = tn.segs[k5 - 1], cur5 = tn.segs[k5];
          var baseAng5 = Math.atan2(cur5.y - prev5.y, cur5.x - prev5.x);
          var wave = tn.curl * (0.09 + 0.11 * Math.sin(t * 1.9 + k5 * 0.42 + tn.phase)) + angDiff(head, baseAng5) * 0.045;
          var ang5 = baseAng5 + wave;
          var tx5 = prev5.x + Math.cos(ang5) * sp, ty5 = prev5.y + Math.sin(ang5) * sp;
          cur5.x += (tx5 - cur5.x) * Math.min(1, dt * 9);
          cur5.y += (ty5 - cur5.y) * Math.min(1, dt * 9);
        }
      }
      for (var k6 = 1; k6 < tn.N; k6++) {
        var c6 = tn.segs[k6];
        c6.x = clamp(c6.x, ARENA.x - 6, ARENA.r + 6);
        c6.y = clamp(c6.y, ARENA.y - 6, ARENA.b + 6);
      }
      tn.x = tn.segs[tn.N - 1].x; tn.y = tn.segs[tn.N - 1].y;
    }
    var wc = { kind: 'core', x: b.x + Math.cos(b.ang) * 28, y: b.y + Math.sin(b.ang) * 28, r: b.vulnT > 0 ? 19 : 12, active: true, mult: b.vulnT > 0 ? 1.5 : 1.0 };
    b.weak = [wc];
  }

  function updateLeviathan(b, dt, t) {
    var tx = b.waypoints[b.wp][0], ty = b.waypoints[b.wp][1];
    var dx = tx - b.x, dy = ty - b.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    if (d < 30) { b.wp = (b.wp + 1) % b.waypoints.length; }
    var spd = b.speed * (b.phase === 2 ? 1.22 : 1) * (b.final ? 1.25 : 1);
    var wantAng = Math.atan2(dy, dx);
    b.headAng += angDiff(wantAng, b.headAng) * Math.min(1, dt * 3.4);
    b.x += Math.cos(b.headAng) * spd * dt;
    b.y += Math.sin(b.headAng) * spd * dt;
    b.x = clamp(b.x, ARENA.x + 28, ARENA.r - 28);
    b.y = clamp(b.y, ARENA.y + 28, ARENA.b - 28);
    b.segs[0].x = b.x; b.segs[0].y = b.y;

    // 몸통 세그먼트 추종 (사행 물리)
    for (var k = 1; k < b.N; k++) {
      var prev = b.segs[k - 1], cur = b.segs[k];
      var ddx = cur.x - prev.x, ddy = cur.y - prev.y, dd = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
      var nx = prev.x + ddx / dd * b.spacing, ny = prev.y + ddy / dd * b.spacing;
      var px = -ddy / dd, py = ddx / dd;
      var wave = Math.sin(t * 5.2 - k * 0.52) * (2.6 + (b.phase === 2 ? 1.2 : 0));
      cur.x += (nx - cur.x) * Math.min(1, dt * 16) + px * wave * dt * 18;
      cur.y += (ny - cur.y) * Math.min(1, dt * 16) + py * wave * dt * 18;
      cur.x = clamp(cur.x, ARENA.x - 4, ARENA.r + 4);
      cur.y = clamp(cur.y, ARENA.y - 4, ARENA.b + 4);
    }
    b.ang = Math.atan2(b.y - b.segs[1].y, b.x - b.segs[1].x);

    // 브레스(예고 → 발사) 자동 순환
    if (b.beamOn) {
      if (!b.beam) b.beam = { phase: 'tele', ang: b.ang, len: 380, time: 0, mouthX: b.x, mouthY: b.y };
      b.beam.time += dt;
      if (b.beam.phase === 'tele' && b.beam.time >= 0.95) { b.beam.phase = 'fire'; b.beam.time = 0; }
      else if (b.beam.phase === 'fire' && b.beam.time >= 1.3) { b.beam.phase = 'tele'; b.beam.time = 0; }
      var mx = b.x + Math.cos(b.ang) * 30, my = b.y + Math.sin(b.ang) * 30;
      b.beam.mouthX = mx; b.beam.mouthY = my;
      b.beam.ang = (b.beam.phase === 'fire' ? b.ang + Math.sin(b.beam.time * 2.2) * 0.34 : b.ang) + 0.0;
      b.beam.len = 380;
      b.atkT = b.beam.phase === 'tele' ? b.beam.time : 0;
    } else {
      b.beam = null;
      b.atkT = 0;
    }

    if (b.final) b.orbAng += dt * 1.7;

    var hx = b.x + Math.cos(b.ang) * 18, hy = b.y + Math.sin(b.ang) * 18;
    var weak = [{ kind: 'head', x: hx, y: hy, r: 15, active: true, mult: 1.0 }];
    if (b.final) {
      var ns = b.segs[3];
      weak.push({ kind: 'core', x: ns.x, y: ns.y, r: 20, active: true, mult: 1.5 });
    }
    b.weak = weak;
  }

  function updateBoss(b, dt, t) {
    b.t = t;
    dt = Math.min(0.05, dt || 0);
    if (b.id === 'angler') updateAngler(b, dt, t);
    else if (b.id === 'kraken') updateKraken(b, dt, t);
    else if (b.id === 'leviathan') updateLeviathan(b, dt, t);
    if (b.flash > 0) b.flash = Math.max(0, b.flash - dt * 4.5);
  }

  function drawBoss(g, b, t) {
    if (b.id === 'angler') drawAngler(g, b, t);
    else if (b.id === 'kraken') drawKraken(g, b, t);
    else if (b.id === 'leviathan') drawLeviathan(g, b, t);
  }

  // 페이즈 설정 — level: 1 = 1페이즈 · 2 = 2페이즈 격노 · 3 = 최종 격노(리바이어던 final / 그 외 격노+경직 노출)
  function setEnrage(b, level) {
    level = +level || 1;
    b.phase = level >= 2 ? 2 : 1;
    b.final = level >= 3 && b.id === 'leviathan';
    if (b.id === 'kraken') b.vulnT = level >= 3 ? 9999 : 0;
  }

  // ============================================================================
  //  잠수부 수호자 — 작살총 · 대시 자세 · 추진 기포
  // ============================================================================
  // 추진 기포 — 대시 자세에서 뒤로 뿜어지는 기포 (o: { t, dir(rad), dist, count, scale, spread })
  function drawPropulsionBubbles(g, x, y, o) {
    o = o || {};
    var t = o.t || 0;
    var dir = o.dir == null ? Math.PI / 2 : o.dir;
    var count = o.count || 16, spread = o.spread == null ? 0.6 : o.spread, dist = o.dist || 74;
    var sc = o.scale || 1;
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < count; i++) {
      var ph = ((t * (0.9 + (i % 3) * 0.25) + i * 0.37) % 1);
      var a = dir + Math.sin(i * 2.3 + t * 2) * spread;
      var d = 14 + ph * dist;
      var bx = x + Math.cos(a) * d * sc + Math.sin(i * 5.1) * 6 * sc;
      var by = y + Math.sin(a) * d * sc + Math.cos(i * 3.7 + t * 3) * 4 * sc;
      var r = (2 + (i % 4) * 1.3) * (1 - ph * 0.35) * sc;
      var al = (1 - ph) * 0.78;
      g.strokeStyle = 'rgba(170,244,255,' + (al * 0.9).toFixed(3) + ')'; g.lineWidth = Math.max(1, r * 0.32);
      g.beginPath(); g.arc(bx, by, r, 0, TAU); g.stroke();
      g.fillStyle = 'rgba(120,225,255,' + (al * 0.22).toFixed(3) + ')';
      g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,255,255,' + (al * 0.85).toFixed(3) + ')';
      g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, Math.max(0.8, r * 0.24), 0, TAU); g.fill();
    }
    g.restore();
  }

  // 조준 점선 + 레티클 (게임 drawPlayer 의 조준선 부분)
  function drawAimLine(g, x, y, o) {
    o = o || {};
    var facing = o.facing == null ? -Math.PI / 2 : o.facing;
    var ax = o.x, ay = o.y;
    if (ax == null || ay == null) return;
    g.save();
    g.strokeStyle = 'rgba(140,235,255,0.20)';
    g.lineWidth = 1; g.setLineDash([4, 6]);
    g.beginPath(); g.moveTo(x + Math.cos(facing) * 18, y + Math.sin(facing) * 18); g.lineTo(ax, ay); g.stroke();
    g.setLineDash([]);
    g.strokeStyle = o.manual ? 'rgba(255,225,120,0.85)' : 'rgba(140,240,255,0.55)';
    g.lineWidth = 1.6;
    g.beginPath(); g.arc(ax, ay, 9, 0, TAU); g.stroke();
    g.beginPath();
    g.moveTo(ax - 13, ay); g.lineTo(ax - 5, ay); g.moveTo(ax + 5, ay); g.lineTo(ax + 13, ay);
    g.moveTo(ax, ay - 13); g.lineTo(ax, ay - 5); g.moveTo(ax, ay + 5); g.lineTo(ax, ay + 13);
    g.stroke();
    g.restore();
  }

  // 잠수부 한 명 — drawPlayer 의 몸체·장비 부분 그대로. (x, y)는 잠수부 중심.
  // o: { t, scale(기본 1), facing, moveAng, moving, chargeLvl:0|1|2, charging, chargeT:0..1,
  //      dashT(>0 대시 자세), dashInv(무적 오라), drone, droneAng, halo(기본 true), aim:{x,y}, manualAim, bubbles }
  function drawDiver(g, x, y, o) {
    o = o || {};
    var t = o.t || 0;
    var facing = o.facing == null ? -Math.PI / 2 : o.facing;
    var sc = (o.scale || 1) * 1.22;
    var charging = !!o.charging;
    var chargeT = clamp(o.chargeT == null ? 0 : o.chargeT, 0, 1);
    var chargeLvl = o.chargeLvl == null ? (chargeT >= 0.95 ? 2 : (chargeT >= 0.36 ? 1 : 0)) : o.chargeLvl;
    var dashT = o.dashT || 0;
    var moving = !!o.moving || dashT > 0;
    var bob = Math.sin(t * 3.2) * 1.2;

    if (o.bubbles) {
      // 대시 반대 방향(이동 방향의 반대)으로 기포를 뿜는다
      var backAng = (o.moveAng == null ? facing + Math.PI : o.moveAng) + Math.PI;
      drawPropulsionBubbles(g, x, y, { t: t, dir: backAng, scale: o.scale || 1, dist: dashT > 0 ? 82 : 46, count: dashT > 0 ? 18 : 8 });
    }
    if (o.aim) drawAimLine(g, x, y, { facing: facing, x: o.aim.x, y: o.aim.y, manual: o.manualAim });

    g.save();
    g.translate(x, y + bob);

    // 항상 보이는 잠수사 표식 (가독성 아우라)
    if (o.halo !== false) {
      g.save();
      g.globalCompositeOperation = 'lighter';
      var halo = g.createRadialGradient(0, 0, 6, 0, 0, 30 * (o.scale || 1));
      halo.addColorStop(0, 'rgba(120,235,255,0.34)');
      halo.addColorStop(0.55, 'rgba(70,190,255,0.14)');
      halo.addColorStop(1, 'rgba(70,190,255,0)');
      g.fillStyle = halo; g.beginPath(); g.arc(0, 0, 30 * (o.scale || 1), 0, TAU); g.fill();
      g.restore();
      g.strokeStyle = 'rgba(150,245,255,0.5)'; g.lineWidth = 1.6;
      g.beginPath(); g.arc(0, 0, 19 * (o.scale || 1), 0, TAU); g.stroke();
    }
    g.scale(sc, sc);

    if (dashT > 0) {
      g.save(); g.globalCompositeOperation = 'lighter';
      var dg = g.createRadialGradient(0, 0, 4, 0, 0, 30 + Math.min(1, dashT) * 10);
      dg.addColorStop(0, 'rgba(140,240,255,0.65)'); dg.addColorStop(1, 'rgba(140,240,255,0)');
      g.fillStyle = dg; g.beginPath(); g.arc(0, 0, 30 + Math.min(1, dashT) * 10, 0, TAU); g.fill();
      g.restore();
    }
    // 오리발
    var moveAng = moving ? (o.moveAng == null ? facing + Math.PI : o.moveAng) : facing + Math.PI;
    g.save();
    g.rotate(moveAng);
    var kick = Math.sin(t * (moving ? 16 : 4)) * (moving ? 0.4 : 0.18);
    g.fillStyle = '#0f5f7a';
    for (var f = -1; f <= 1; f += 2) {
      g.save(); g.rotate(f * (0.35 + kick * f * 0.4));
      g.beginPath(); g.ellipse(-22, f * 5, 13, 4.5, 0, 0, TAU); g.fill();
      g.restore();
    }
    g.restore();
    // 몸통
    var bg = g.createLinearGradient(0, -12, 0, 12);
    bg.addColorStop(0, '#1e7a98'); bg.addColorStop(1, '#082b40');
    g.fillStyle = bg;
    g.beginPath(); g.ellipse(0, 0, 10, 12.5, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(140,245,255,0.9)';
    g.beginPath(); g.arc(0, 1, 3, 0, TAU); g.fill();
    // 헬멧
    var hg = g.createRadialGradient(-2, -4, 1, 0, 0, 11);
    hg.addColorStop(0, 'rgba(230,252,255,0.95)'); hg.addColorStop(0.5, 'rgba(90,200,240,0.75)'); hg.addColorStop(1, 'rgba(10,60,90,0.85)');
    g.fillStyle = hg;
    g.beginPath(); g.arc(0, 1, 9.5, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(190,250,255,0.9)'; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(-3, -2.5, 2.2, 0, TAU); g.fill();
    // 작살총
    g.save();
    g.rotate(facing);
    var gunCol = chargeLvl === 2 ? '#ffe07a' : (chargeLvl === 1 ? '#8feaff' : '#b9e8f5');
    g.strokeStyle = gunCol; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(6, 6); g.lineTo(22, 0); g.stroke();
    if (charging) {
      g.save(); g.globalCompositeOperation = 'lighter';
      var mg2 = g.createRadialGradient(24, 0, 1, 24, 0, 8 + chargeT * 12);
      mg2.addColorStop(0, 'rgba(255,240,180,' + (0.5 + chargeT * 0.5).toFixed(2) + ')');
      mg2.addColorStop(1, 'rgba(255,200,80,0)');
      g.fillStyle = mg2; g.beginPath(); g.arc(24, 0, 8 + chargeT * 12, 0, TAU); g.fill();
      g.restore();
    }
    g.restore();

    // 드론
    if (o.drone) {
      var dx = Math.cos(o.droneAng || 0) * 34, dy = Math.sin(o.droneAng || 0) * 34;
      g.strokeStyle = 'rgba(255,170,220,0.35)'; g.lineWidth = 1; g.setLineDash([3, 4]);
      g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffb0dc'; g.beginPath(); g.arc(dx, dy, 6, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1.4; g.stroke();
    }

    // 차지 링
    if (charging) {
      g.strokeStyle = 'rgba(10,30,45,0.6)'; g.lineWidth = 3;
      g.beginPath(); g.arc(0, 0, 19, 0, TAU); g.stroke();
      g.strokeStyle = chargeLvl === 2 ? '#ffe07a' : (chargeLvl === 1 ? '#7fe9ff' : '#c9f2ff');
      g.lineWidth = 3;
      g.beginPath(); g.arc(0, 0, 19, -Math.PI / 2, -Math.PI / 2 + TAU * chargeT); g.stroke();
      if (chargeLvl === 2) {
        g.strokeStyle = 'rgba(255,225,120,' + (0.5 + 0.5 * Math.sin(t * 20)).toFixed(2) + ')';
        g.lineWidth = 2;
        g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.stroke();
      }
    }
    // 무적 오라
    if (o.dashInv) {
      g.strokeStyle = 'rgba(180,245,255,' + (0.5 + 0.4 * Math.sin(t * 30)).toFixed(2) + ')';
      g.lineWidth = 2;
      g.beginPath(); g.arc(0, 0, 17, 0, TAU); g.stroke();
    }
    g.restore();
  }

  // ============================================================================
  //  전투 아이콘 — 작살 · 물방울 탄 · 먹물 구체 · 충격파 · 소용돌이 · HUD 버튼
  // ============================================================================
  // 작살 (게임 drawShots 그대로). o: { ang, lvl:0|1|2, r, color, drone }
  function drawHarpoon(g, x, y, o) {
    o = o || {};
    var lvl = o.lvl || 0;
    var ang = o.ang || 0;
    g.save();
    g.translate(x, y); g.rotate(ang);
    if (o.drone) {
      g.fillStyle = 'rgba(255,170,220,0.95)';
      g.beginPath(); g.arc(0, 0, o.r || 5, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1.2; g.stroke();
    } else {
      var r = o.r || (lvl === 2 ? 8 : (lvl === 1 ? 6.5 : 5));
      var color = o.color || (lvl === 2 ? '255,214,90' : (lvl === 1 ? '140,240,255' : '210,250,255'));
      if (lvl >= 1) { g.shadowColor = lvl === 2 ? '#ffd34d' : '#7fe9ff'; g.shadowBlur = 16; }
      var len = lvl === 2 ? 46 : (lvl === 1 ? 34 : 24);
      var gr = g.createLinearGradient(-len, 0, 8, 0);
      gr.addColorStop(0, 'rgba(' + color + ',0)');
      gr.addColorStop(0.6, 'rgba(' + color + ',0.65)');
      gr.addColorStop(1, 'rgba(' + color + ',1)');
      g.strokeStyle = gr; g.lineWidth = r * (lvl === 2 ? 1.25 : 1); g.lineCap = 'round';
      g.beginPath(); g.moveTo(-len, 0); g.lineTo(2, 0); g.stroke();
      g.fillStyle = lvl === 2 ? '#fff1b0' : '#eafcff';
      g.beginPath(); g.moveTo(r * 2.1, 0); g.lineTo(0, -r); g.lineTo(-r * 0.7, 0); g.lineTo(0, r); g.closePath(); g.fill();
      g.shadowBlur = 0;
      if (lvl === 2) {
        g.strokeStyle = 'rgba(255,220,120,0.9)'; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(-r, -r * 1.3); g.lineTo(r, -r * 1.3); g.moveTo(-r, r * 1.3); g.lineTo(r, r * 1.3); g.stroke();
      }
    }
    g.restore();
  }

  // 물방울 탄 (orb) — 게임 drawBullets orb 분기 그대로
  function drawOrbBullet(g, x, y, r, color) {
    color = color || '130,220,255';
    g.save(); g.translate(x, y);
    g.globalCompositeOperation = 'lighter';
    var cg = g.createRadialGradient(0, 0, 1, 0, 0, r * 2.4);
    cg.addColorStop(0, 'rgba(' + color + ',0.55)');
    cg.addColorStop(1, 'rgba(' + color + ',0)');
    g.fillStyle = cg; g.beginPath(); g.arc(0, 0, r * 2.4, 0, TAU); g.fill();
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(240,252,255,0.95)';
    g.beginPath(); g.arc(0, 0, r * 0.62, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(' + color + ',1)'; g.lineWidth = 2.2;
    g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
    g.restore();
  }

  // 먹물 구체 (inkglob) — 게임 drawBullets inkglob 분기 그대로
  function drawInkGlob(g, x, y, r, t) {
    g.save(); g.translate(x, y);
    g.fillStyle = 'rgba(30,10,56,0.95)';
    g.beginPath(); g.ellipse(0, 0, r * 1.1, r, Math.sin((t || 0) * 10) * 0.3, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(190,130,255,0.8)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(-r * 0.3, -r * 0.35, r * 0.25, 0, TAU); g.fill();
    g.restore();
  }

  // 심해 지진파 링 (게임 drawWaves 한 개 그대로) — a: 알파(0..1)
  function drawShockwave(g, x, y, r, a) {
    a = clamp(a == null ? 1 : a, 0, 1);
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,96,40,' + (0.42 * a).toFixed(3) + ')';
    g.lineWidth = 26; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(255,168,76,' + (0.9 * a).toFixed(3) + ')';
    g.lineWidth = 8; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(255,236,190,' + (0.55 * a).toFixed(3) + ')';
    g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 10, 0, TAU); g.stroke();
    g.restore();
  }

  // 소용돌이 (게임 drawVortex 그대로) — k: 수명 비율(0..1)
  function drawVortex(g, x, y, r, t, k) {
    k = clamp(k == null ? 1 : k, 0, 1);
    var ang = (t || 0) * 1.6;
    g.save();
    g.translate(x, y);
    var bg = g.createRadialGradient(0, 0, 2, 0, 0, r);
    bg.addColorStop(0, 'rgba(2,20,40,0.75)'); bg.addColorStop(0.7, 'rgba(20,90,140,0.3)'); bg.addColorStop(1, 'rgba(20,90,140,0)');
    g.fillStyle = bg; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
    g.rotate(ang);
    for (var i = 0; i < 5; i++) {
      var a0 = (0.28 + 0.22 * Math.sin(ang * 2 + i)) * k;
      g.strokeStyle = 'rgba(120,230,255,' + a0.toFixed(3) + ')';
      g.lineWidth = 3;
      g.beginPath();
      for (var q = 0; q <= 20; q++) {
        var rr = 6 + q * (r - 8) / 20;
        var a = i * TAU / 5 + q * 0.24;
        var px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (q === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
    }
    g.restore();
    g.save();
    g.strokeStyle = 'rgba(130,235,255,' + (0.3 + 0.25 * Math.sin((t || 0) * 10)).toFixed(2) + ')';
    g.lineWidth = 2; g.setLineDash([10, 8]); g.lineDashOffset = ang * 20;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.setLineDash([]);
    g.restore();
  }

  // HUD 원형 아이콘 버튼 — 게임 drawIconBtn 그대로. kind: 'pause'|'sound'|'mute'
  function drawIconBtn(g, cx, cy, kind) {
    g.save();
    g.fillStyle = 'rgba(8,34,52,0.9)';
    g.beginPath(); g.arc(cx, cy, 14, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(110,220,255,0.5)'; g.lineWidth = 1.4; g.stroke();
    g.strokeStyle = '#bff2ff'; g.fillStyle = '#bff2ff'; g.lineWidth = 2; g.lineCap = 'round';
    if (kind === 'pause') {
      g.beginPath(); g.moveTo(cx - 4, cy - 5); g.lineTo(cx - 4, cy + 5); g.moveTo(cx + 4, cy - 5); g.lineTo(cx + 4, cy + 5); g.stroke();
    } else {
      g.beginPath(); g.moveTo(cx - 7, cy - 3); g.lineTo(cx - 4, cy - 3); g.lineTo(cx, cy - 6.5); g.lineTo(cx, cy + 6.5); g.lineTo(cx - 4, cy + 3); g.lineTo(cx - 7, cy + 3); g.closePath(); g.fill();
      if (kind === 'sound') {
        g.beginPath(); g.arc(cx + 1, cy, 6, -0.8, 0.8); g.stroke();
        g.beginPath(); g.arc(cx + 1, cy, 10, -0.8, 0.8); g.stroke();
      } else {
        g.beginPath(); g.moveTo(cx + 1, cy - 4); g.lineTo(cx + 8, cy + 4); g.moveTo(cx + 8, cy - 4); g.lineTo(cx + 1, cy + 4); g.stroke();
      }
    }
    g.restore();
  }

  // 유물 카드 — 게임 .relic-card CSS(등급별 그라디언트·테두리·아이콘 타일·등급 칩)를 Canvas 로 옮긴 것
  // r: RELICS 항목 { icon, name, rar, desc }
  function drawRelicCard(g, x, y, w, h, r, o) {
    o = o || {};
    var epic = r.rar === 'epic';
    var lit = o.lit !== false;
    g.save();
    g.fillStyle = 'rgba(0,0,0,.45)'; roundRectPath(g, x + 1, y + 4, w, h, 14); g.fill();
    var bg = g.createLinearGradient(x, y, x + w, y + h);
    if (epic) { bg.addColorStop(0, 'rgba(78,52,18,.96)'); bg.addColorStop(1, 'rgba(26,34,44,.96)'); }
    else { bg.addColorStop(0, 'rgba(18,70,96,.96)'); bg.addColorStop(1, 'rgba(7,32,48,.96)'); }
    g.fillStyle = bg; roundRectPath(g, x, y, w, h, 14); g.fill();
    if (epic) { g.save(); g.shadowColor = 'rgba(255,190,60,.45)'; g.shadowBlur = 14; }
    g.strokeStyle = epic ? 'rgba(255,210,90,.72)' : 'rgba(110,220,255,.45)';
    g.lineWidth = 1.5; roundRectPath(g, x, y, w, h, 14); g.stroke();
    if (epic) g.restore();

    // 아이콘 타일
    var isz = Math.min(40, h - 14);
    var ix = x + 8, iy = y + (h - isz) / 2;
    g.fillStyle = epic ? 'rgba(255,205,90,.14)' : 'rgba(120,220,255,.12)';
    roundRectPath(g, ix, iy, isz, isz, 10); g.fill();
    g.strokeStyle = epic ? 'rgba(255,210,100,.5)' : 'rgba(120,225,255,.36)';
    g.lineWidth = 1; roundRectPath(g, ix, iy, isz, isz, 10); g.stroke();
    g.font = Math.round(isz * 0.54) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#eafcff'; g.fillText(r.icon, ix + isz / 2, iy + isz / 2 + 1);

    // 이름 + 등급 칩
    var tx = ix + isz + 7, ty = y + 12;
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillStyle = '#ecfcff'; g.font = '900 ' + (w < 160 ? 10.5 : 12) + 'px ' + FONT;
    g.fillText(r.name, tx, ty);
    var nw = g.measureText(r.name).width;
    var label = r.rar === 'epic' ? 'EPIC' : (r.rar === 'rare' ? 'RARE' : 'COMMON');
    g.font = '800 7.5px ' + FONT;
    var cw = g.measureText(label).width + 9;
    var chipX = tx + nw + 4;
    if (chipX + cw > x + w - 4) { chipX = x + w - 4 - cw; }
    g.fillStyle = epic ? 'rgba(255,205,90,.2)' : 'rgba(110,220,255,.18)';
    roundRectPath(g, chipX, ty - 6.5, cw, 12, 6); g.fill();
    g.fillStyle = epic ? '#ffe089' : '#8feaff'; g.textAlign = 'center';
    g.fillText(label, chipX + cw / 2, ty + 0.5);

    // 설명
    g.textAlign = 'left'; g.fillStyle = '#a8cfdd'; g.font = '600 ' + (w < 160 ? 8.5 : 9.5) + 'px ' + FONT;
    wrapLines(g, r.desc, tx, ty + 16, x + w - tx - 7, 11);
    g.restore();
  }

  global.AbyssSprites = {
    version: '1.0',
    W: W, H: H, ARENA: ARENA, TAU: TAU, FONT: FONT,
    RELICS: RELICS, FORGES: FORGES,
    // 잠수부
    drawDiver: drawDiver,
    drawPropulsionBubbles: drawPropulsionBubbles,
    drawAimLine: drawAimLine,
    // 약점 · 피격
    drawWeakMarker: drawWeakMarker,
    drawWeakMarkers: drawWeakMarkers,
    drawHitGlow: drawHitGlow,
    // 보스
    createAngler: createAngler,
    createKraken: createKraken,
    createLeviathan: createLeviathan,
    updateBoss: updateBoss,
    drawBoss: drawBoss,
    setEnrage: setEnrage,
    drawAngler: drawAngler,
    drawKraken: drawKraken,
    drawTentacle: drawTentacle,
    drawLeviathan: drawLeviathan,
    drawBeam: drawBeam,
    anglerLure: anglerLure,
    // 전투 아이콘
    drawHarpoon: drawHarpoon,
    drawOrbBullet: drawOrbBullet,
    drawInkGlob: drawInkGlob,
    drawShockwave: drawShockwave,
    drawVortex: drawVortex,
    drawIconBtn: drawIconBtn,
    // 유물
    drawRelicCard: drawRelicCard
  };
})(typeof window !== 'undefined' ? window : this);
