/* ============================================================================
 *  CrescendoSprites — 크레센도 나이츠: 메트로놈 검극 ULTRA 코드 아트 모듈
 *  흑백 모노크롬 펜화 × 붉은 붓터치 액센트 (Canvas 2D 벡터 · 외부 이미지 0건)
 *  — 박자 기사 카덴차(6포즈) · 지휘자/거장 보스 4종(비올린·튜바·팀파니·디미닝도)
 *  — 콘서트 홀 배경 4종(서곡 현악 → 금관 행진 → 타악 폭풍 → 최종 교향곡)
 *  — 오선지·음표·메트로놈·붉은 검기·타이틀 장면·초상화 7종
 * ========================================================================== */
window.CrescendoSprites = (function () {
  'use strict';
  var TAU = Math.PI * 2;
  var PAL = {
    paper: '#F2EDE1', paper2: '#E7E0CF', paper3: '#D8D0BC', white: '#FBF8F0',
    ink: '#15130F', ink2: '#2C2822', ink3: '#575149', gray: '#8C8578', gray2: '#B8B0A0',
    red: '#C8102E', red2: '#8E0B1F', red3: '#E63946', red4: '#F06A6A'
  };

  // ---------------------------------------------------------------------------
  //  데이터 (게임 · 허브 · 데모 공용)
  // ---------------------------------------------------------------------------
  var KNIGHT = { id: 'knight', name: '카덴차', title: '박자 기사', emoji: '⚔️', line: '박자를 노려 받아쳐라!' };

  var HALLS = [
    { id: 'overture', no: '제1악장', act: '서곡', name: '서곡의 현악 홀', sub: 'Overture Strings Hall', diff: '★☆☆☆',
      desc: '현악 4중주가 잠든 고딕 아치 홀. 첫 활을 겨누는 서곡의 지휘자 비올린이 기다린다.', bg: 'arch' },
    { id: 'march', no: '제2악장', act: '금관 행진곡', name: '금관 행진 광장', sub: 'Brass March Plaza', diff: '★★☆☆',
      desc: '황동 트럼펫과 대북이 울리는 기둥 회랑. 청동 나팔 튜바가 8분음표 행진을 몰아친다.', bg: 'plaza' },
    { id: 'storm', no: '제3악장', act: '타악 폭풍', name: '타악 폭풍의 원형극장', sub: 'Percussion Storm Arena', diff: '★★★☆',
      desc: '천둥이 팀파니를 때리는 원형 경기장. 뇌명의 팀파니가 몰아치는 연타를 퍼붓는다.', bg: 'storm' },
    { id: 'finale', no: '제4악장', act: '최종 교향곡', name: '최종 교향곡 · 마왕의 지휘대', sub: 'Final Symphony — Demon Maestro', diff: '★★★★',
      desc: '거대한 파이프 오르간과 핏빛 장미창. 마왕 디미닝도가 모든 악기를 하나로 휘두른다.', bg: 'organ' }
  ];

  var BOSSES = [
    { id: 'violin', name: '비올린', title: '서곡의 지휘자', weapon: '현악 활', emoji: '🎻',
      lore: '서곡의 현악 홀을 지키는 지휘자. 한 번의 활로 박자를 재단한다.', line: '「박자를 놓치면, 네 심장이 쉼표가 된다.」' },
    { id: 'tuba', name: '튜바', title: '청동 나팔', weapon: '황동 지휘봉', emoji: '🎺',
      lore: '금관 행진 광장의 거인 지휘자. 무거운 저음으로 대지를 울린다.', line: '「둥-둥-둥! 내 행진곡에서 벗어날 수 있나?」' },
    { id: 'timpani', name: '팀파니', title: '뇌명의 팀파니', weapon: '쌍채', emoji: '🥁',
      lore: '타악 폭풍의 원형극장을 지배하는 폭풍의 타악수. 채 두 자루로 천둥을 친다.', line: '「내 북소리보다 빠른 건 번개뿐이다!」' },
    { id: 'demon', name: '디미닝도', title: '최종 교향곡 · 마왕', weapon: '월광 낫 지휘봉', emoji: '👑',
      lore: '모든 악장의 주인. 음악의 끝(디미닝도)을 부르는 마왕 지휘자.', line: '「알레그로… 그리고. 끝. 네 박자는 여기서 멈춘다.」' }
  ];

  var UPGRADES = [
    { id: 'sword', emoji: '🗡️', name: '명검 「크레센도」', desc: '반격 베기(SLASH!)의 위력을 높인다.', per: '베기 위력 +14%', costs: [60, 140, 260, 440], maxLv: 5 },
    { id: 'baton', emoji: '🪄', name: '지휘봉 「템포」', desc: '패링으로 쌓이는 적 자세 대미지와 PERFECT 판정 폭을 넓힌다.', per: '자세 대미지 +10% · PERFECT +4ms', costs: [60, 140, 260, 440], maxLv: 5 },
    { id: 'sheet', emoji: '📜', name: '악보 「다 카포」', desc: '최대 체력과 CRESCENDO 게이지 획득량을 높인다.', per: '최대 HP +12 · 게이지 +10%', costs: [60, 140, 260, 440], maxLv: 5 }
  ];

  var CODEX = [
    { id: 'violin', emoji: '🎻', name: '제1바이올린 · 첫 활', desc: '서곡의 현악 홀을 클리어하자 활 끝에 울림이 붙었다.', condText: '제1악장 클리어', bonus: '최대 HP +10', effects: [{ k: 'maxHp', v: 10 }], cond: function (sv) { return !!sv.cleared[0]; } },
    { id: 'arco', emoji: '🏹', name: '아르코 · 부드러운 활', desc: '패링 30회를 쌓아 활을 부드럽게 감았다.', condText: '누적 패링 30회', bonus: 'PERFECT 판정 +8ms', effects: [{ k: 'winPerfect', v: 0.008 }], cond: function (sv) { return (sv.stats.parries || 0) >= 30; } },
    { id: 'brass', emoji: '🎺', name: '금관의 행진곡', desc: '금관 행진 광장을 클리어하자 황동의 울림이 검에 깃들었다.', condText: '제2악장 클리어', bonus: '자세 대미지 +8%', effects: [{ k: 'postureMul', v: 0.08 }], cond: function (sv) { return !!sv.cleared[1]; } },
    { id: 'horn', emoji: '📯', name: '호른의 울림', desc: 'PERFECT 패링 60회로 홀의 메아리를 길들였다.', condText: '누적 PERFECT 60회', bonus: 'CRESCENDO 게이지 +8%', effects: [{ k: 'gaugeMul', v: 0.08 }], cond: function (sv) { return (sv.stats.perfects || 0) >= 60; } },
    { id: 'timpani', emoji: '🥁', name: '팀파니의 심장', desc: '타악 폭풍의 원형극장을 클리어하자 북소리가 심장 박동이 되었다.', condText: '제3악장 클리어', bonus: '최대 HP +15', effects: [{ k: 'maxHp', v: 15 }], cond: function (sv) { return !!sv.cleared[2]; } },
    { id: 'thunder', emoji: '⚡', name: '뇌명의 롤링', desc: '자세 붕괴 8회로 번개의 리듬을 익혔다.', condText: '자세 붕괴 8회', bonus: '베기 위력 +10%', effects: [{ k: 'swordMul', v: 0.10 }], cond: function (sv) { return (sv.stats.postureBreaks || 0) >= 8; } },
    { id: 'pizz', emoji: '🪕', name: '피치카토 현', desc: '20콤보를 달성해 손끝이 현처럼 가벼워졌다.', condText: '최대 콤보 20', bonus: 'CRESCENDO 게이지 +8%', effects: [{ k: 'gaugeMul', v: 0.08 }], cond: function (sv) { return (sv.stats.maxCombo || 0) >= 20; } },
    { id: 'cresc', emoji: '📈', name: '크레센도의 파도', desc: 'CRESCENDO를 3번 터뜨려 파도의 법칙을 알았다.', condText: 'CRESCENDO 3회', bonus: 'CRESCENDO 위력 +15%', effects: [{ k: 'crescMul', v: 0.15 }], cond: function (sv) { return (sv.stats.crescendos || 0) >= 3; } },
    { id: 'oboe', emoji: '🪈', name: '오보에의 독주', desc: '패링 120회를 쌓아 어떤 음도 견디는 호흡을 얻었다.', condText: '누적 패링 120회', bonus: '자세 대미지 +10%', effects: [{ k: 'postureMul', v: 0.10 }], cond: function (sv) { return (sv.stats.parries || 0) >= 120; } },
    { id: 'organ', emoji: '🎹', name: '파이프 오르간', desc: '최종 교향곡의 마왕을 꺾자 모든 파이프가 노래했다.', condText: '제4악장 클리어', bonus: '최대 HP +20', effects: [{ k: 'maxHp', v: 20 }], cond: function (sv) { return !!sv.cleared[3]; } },
    { id: 'maestros', emoji: '👑', name: '마왕의 박자', desc: '무피격 클리어 1회로 마왕의 박자를 훔쳐 냈다.', condText: '무피격 클리어 1회', bonus: '베기 위력 +8% · 자세 +8%', effects: [{ k: 'swordMul', v: 0.08 }, { k: 'postureMul', v: 0.08 }], cond: function (sv) { return (sv.stats.battlesNoMiss || 0) >= 1; } },
    { id: 'encore', emoji: '♾️', name: '앙코르의 박수', desc: '앙코르 무한 도전을 열어 박수갈채를 지휘했다.', condText: '앙코르 무한 해금', bonus: '음표 획득 +15%', effects: [{ k: 'goldMul', v: 0.15 }], cond: function (sv) { return !!sv.endless.unlocked; } }
  ];

  // ---------------------------------------------------------------------------
  //  저수준 펜화 헬퍼
  // ---------------------------------------------------------------------------
  function hsh(n) { var x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function fillPoly(ctx, pts, col) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  }
  function strokePoly(ctx, pts, w, col, close) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    if (close) ctx.closePath();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = w || 2; ctx.strokeStyle = col || PAL.ink; ctx.stroke();
  }
  function inkLine(ctx, x1, y1, x2, y2, w, col) { strokePoly(ctx, [[x1, y1], [x2, y2]], w, col, false); }
  function ell(ctx, x, y, rx, ry, fill, stroke, lw, rot) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw || 2; ctx.strokeStyle = stroke; ctx.stroke(); }
    ctx.restore();
  }
  function hatch(ctx, x, y, w, h, gap, ang, col, lw, alpha) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = col || PAL.ink; ctx.lineWidth = lw || 1; ctx.globalAlpha = alpha == null ? 0.28 : alpha;
    var diag = Math.sqrt(w * w + h * h), cx = x + w / 2, cy = y + h / 2;
    ctx.translate(cx, cy); ctx.rotate(ang || -0.7);
    for (var d = -diag / 2; d <= diag / 2; d += gap) {
      var j = (hsh(d * 1.71 + x * 0.13 + y * 0.07) - 0.5) * gap * 0.5;
      ctx.beginPath(); ctx.moveTo(-diag / 2, d + j); ctx.lineTo(diag / 2, d + j + (hsh(d * 2.3 + y) - 0.5) * gap * 0.6); ctx.stroke();
    }
    ctx.restore();
  }
  function hatchPoly(ctx, pts, gap, ang, col, lw, alpha) {
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys);
    ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.clip();
    ctx.strokeStyle = col || PAL.ink; ctx.lineWidth = lw || 1; ctx.globalAlpha = alpha == null ? 0.3 : alpha;
    var diag = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) + 20, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    ctx.translate(cx, cy); ctx.rotate(ang || -0.7);
    for (var d = -diag / 2; d <= diag / 2; d += gap) { ctx.beginPath(); ctx.moveTo(-diag / 2, d); ctx.lineTo(diag / 2, d); ctx.stroke(); }
    ctx.restore();
  }
  /* 붉은/먹 붓터치 — 마른 붓의 갈라진 결 */
  function brush(ctx, x1, y1, x2, y2, w, col, seed) {
    seed = seed || 1;
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / L, ny = dx / L;
    var bend = (hsh(seed) - 0.5) * L * 0.16;
    var mx = (x1 + x2) / 2 + nx * bend, my = (y1 + y2) / 2 + ny * bend;
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col || PAL.red;
    var baseA = ctx.globalAlpha;
    if (baseA <= 0.01) { ctx.restore(); return; }
    var strands = 6;
    for (var i = 0; i < strands; i++) {
      var off = (i / (strands - 1) - 0.5) * w * 0.82;
      var t0 = hsh(seed * 3.1 + i) * 0.10, t1 = 1 - hsh(seed * 4.3 + i) * 0.16;
      var sx = x1 + (mx - x1) * t0 + nx * off, sy = y1 + (my - y1) * t0 + ny * off;
      var ex = x1 + (x2 - x1) * t1 + nx * off * (0.6 + hsh(seed + i * 7) * 0.6), ey = y1 + (y2 - y1) * t1 + ny * off;
      ctx.globalAlpha = baseA * (0.5 + 0.45 * hsh(seed * 7.7 + i));
      ctx.lineWidth = Math.max(1.2, w * (0.16 + 0.42 * hsh(seed * 11.3 + i)));
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx + nx * off * 1.2, my + ny * off * 1.2, ex, ey); ctx.stroke();
    }
    ctx.restore();
  }
  function brushArc(ctx, cx, cy, r, a0, a1, w, col, seed) {
    var n = 14, px = cx + Math.cos(a0) * r, py = cy + Math.sin(a0) * r;
    for (var i = 1; i <= n; i++) {
      var a = a0 + (a1 - a0) * (i / n), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      brush(ctx, px, py, x, y, w * (0.35 + 0.65 * Math.sin(Math.PI * i / n)), col, seed + i);
      px = x; py = y;
    }
  }
  function noteGlyph(ctx, x, y, size, glyph, col, rot) {
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot);
    ctx.fillStyle = col || PAL.ink; ctx.font = '900 ' + size + 'px "DejaVu Serif","Noto Serif CJK KR",Georgia,serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(glyph || '♪', 0, 0);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  //  배경 — 콘서트 홀 4종 (390×800 설계 좌표 → 임의 크기 캐시)
  // ---------------------------------------------------------------------------
  var bgCache = {};
  function paperBase(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, 800);
    g.addColorStop(0, '#F7F3E9'); g.addColorStop(0.5, '#EFE9DB'); g.addColorStop(1, '#E7E0CE');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 390, 800);
    for (var i = 0; i < 90; i++) {
      var x = hsh(i * 1.7) * 390, y = hsh(i * 2.9 + 4) * 800, l = 8 + hsh(i * 3.3) * 34;
      ctx.globalAlpha = 0.05 + hsh(i * 4.1) * 0.05; inkLine(ctx, x, y, x + l, y + (hsh(i) - 0.5) * 3, 1, PAL.ink); ctx.globalAlpha = 1;
    }
    // 가장자리 먹 바림
    var vg = ctx.createRadialGradient(195, 330, 120, 195, 360, 470);
    vg.addColorStop(0, 'rgba(21,19,15,0)'); vg.addColorStop(1, 'rgba(21,19,15,0.16)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, 390, 640);
    // 악보 테두리
    ctx.strokeStyle = PAL.ink; ctx.globalAlpha = 0.55; ctx.lineWidth = 2; ctx.strokeRect(9, 9, 372, 782);
    ctx.lineWidth = 1; ctx.strokeRect(14, 14, 362, 772); ctx.globalAlpha = 1;
  }
  function archPath(ctx, cx, top, w, base) {
    ctx.beginPath(); ctx.moveTo(cx - w / 2, base); ctx.lineTo(cx - w / 2, top + w * 0.55);
    ctx.quadraticCurveTo(cx - w / 2, top, cx, top); ctx.quadraticCurveTo(cx + w / 2, top, cx + w / 2, top + w * 0.55);
    ctx.lineTo(cx + w / 2, base); ctx.closePath();
  }
  function drawPipes(ctx, x0, y0, n, wMin, wMax, hMin, hMax, seed, redIdx) {
    var x = x0;
    for (var i = 0; i < n; i++) {
      var w = wMin + (wMax - wMin) * hsh(seed + i * 3.7), h = hMin + (hMax - hMin) * hsh(seed + i * 5.3 + 2);
      var bx = x, by = y0;
      ctx.fillStyle = i === redIdx ? PAL.red : PAL.paper2; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(bx, by - h, w, h); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + w / 2, by + w * 0.9); ctx.lineTo(bx + w, by); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (var k = 1; k <= 2; k++) { inkLine(ctx, bx + w * k / 3, by - h + 4, bx + w * k / 3, by - 4, 1, PAL.ink); }
      ctx.globalAlpha = 0.35; inkLine(ctx, bx + w + 1, by - h, bx + w + 1, by, 2, PAL.ink); ctx.globalAlpha = 1;
      x += w + 4;
    }
  }
  function drawChandelier(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    inkLine(ctx, 0, -60, 0, 0, 2, PAL.ink);
    ell(ctx, 0, 0, 20, 5, PAL.ink, null);
    for (var i = -2; i <= 2; i++) {
      inkLine(ctx, i * 8, 2, i * 8, 14, 2, PAL.ink);
      ell(ctx, i * 8, 17, 2.4, 4.4, PAL.paper, PAL.ink, 1.4);
      brush(ctx, i * 8, 13, i * 8, 7, 4, PAL.red, 7 + i);
    }
    ell(ctx, 0, 8, 6, 6, PAL.paper, PAL.ink, 1.6);
    ctx.restore();
  }
  function drawCurtain(ctx, side) {
    ctx.save();
    var x0 = side === 'L' ? 0 : 390, dir = side === 'L' ? 1 : -1;
    for (var i = 0; i < 5; i++) {
      var off = i * 14 + 4;
      brush(ctx, x0 + dir * off, 24 + i * 6, x0 + dir * (off + 6), 300 + hsh(i + (side === 'L' ? 0 : 9)) * 28, 20, i % 2 ? PAL.red2 : PAL.red, 11 + i + (side === 'L' ? 0 : 20));
    }
    // 커튼 고정끈
    strokePoly(ctx, [[x0 + dir * 2, 300], [x0 + dir * 34, 286], [x0 + dir * 76, 298]], 3, PAL.ink);
    strokePoly(ctx, [[x0 + dir * 2, 320], [x0 + dir * 34, 306], [x0 + dir * 76, 318]], 2, PAL.ink);
    ctx.restore();
  }
  function drawHallRaw(ctx, id) {
    paperBase(ctx);
    if (id === 'overture' || id === 'hub' || !id) {
      // 고딕 아치 3개
      var archs = [[64, 234, 124], [195, 196, 150], [326, 234, 124]];
      for (var i = 0; i < archs.length; i++) {
        var cx = archs[i][0], top = 84, w = archs[i][1], base = 452;
        ctx.save(); archPath(ctx, cx, top, w, base);
        ctx.fillStyle = i === 1 ? 'rgba(251,248,240,0.72)' : 'rgba(231,224,207,0.55)'; ctx.fill();
        ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        ctx.save(); archPath(ctx, cx, top, w, base); ctx.clip();
        hatch(ctx, cx - w / 2, top, w * 0.34, base - top, 7, 1.15, PAL.ink, 1, 0.2);
        hatch(ctx, cx + w * 0.12, top, w, base - top, 9, -1.1, PAL.ink, 1, 0.12);
        ctx.restore();
        // 기둥
        ctx.fillStyle = PAL.paper2; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.rect(cx - w / 2 - 9, base - 6, 12, 34); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.rect(cx + w / 2 - 3, base - 6, 12, 34); ctx.fill(); ctx.stroke();
      }
      // 중앙 아치 안의 파이프 오르간
      drawPipes(ctx, 148, 318, 7, 9, 14, 74, 168, 3.3, 2);
      // 샹들리에 · 커튼
      drawChandelier(ctx, 110, 86, 1.0);
      drawCurtain(ctx, 'L'); drawCurtain(ctx, 'R');
      // 마룻바닥
      for (var f = 0; f < 6; f++) { inkLine(ctx, 20 + f * 6, 452 + f * 8, 370 - f * 6, 452 + f * 8, f === 0 ? 2.5 : 1, PAL.ink); }
      hatch(ctx, 20, 458, 350, 46, 12, 1.57, PAL.ink, 1, 0.16);
      // 붉은 휘장 한 점
      brush(ctx, 195, 128, 195, 214, 8, PAL.red, 31);
      noteGlyph(ctx, 195, 172, 30, '♫', PAL.white, 0);
    } else if (id === 'march') {
      // 황동 태양 · 나팔
      ctx.save(); ctx.translate(195, 118);
      ell(ctx, 0, 0, 46, 46, PAL.paper, PAL.ink, 3);
      ell(ctx, 0, 0, 34, 34, null, PAL.ink, 1.5);
      for (var r = 0; r < 16; r++) {
        var a = r / 16 * TAU, r1 = 52, r2 = (r % 2 ? 68 : 82);
        inkLine(ctx, Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2, r % 2 ? 2 : 3, r % 4 === 0 ? PAL.red : PAL.ink);
      }
      // 나팔 실루엣
      ctx.beginPath(); ctx.moveTo(-30, 6); ctx.lineTo(4, 0); ctx.lineTo(4, -4); ctx.lineTo(30, -16); ctx.lineTo(30, 14); ctx.lineTo(4, 4); ctx.lineTo(4, 8); ctx.lineTo(-30, 14); ctx.closePath();
      ctx.fillStyle = PAL.ink; ctx.fill();
      ctx.restore();
      // 기둥 회랑 4개
      var cols = [36, 126, 264, 354];
      for (var c = 0; c < cols.length; c++) {
        var x = cols[c];
        ctx.fillStyle = 'rgba(231,224,207,0.9)'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.rect(x - 15, 150, 30, 300); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.rect(x - 21, 140, 42, 14); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.rect(x - 21, 446, 42, 16); ctx.fill(); ctx.stroke();
        for (var k = 0; k < 3; k++) inkLine(ctx, x - 7 + k * 7, 158, x - 7 + k * 7, 440, 1.2, PAL.ink);
        hatch(ctx, x - 15, 150, 10, 300, 8, 1.57, PAL.ink, 1, 0.22);
      }
      // 붉은 깃발 2개
      [[86, 132], [304, 132]].forEach(function (bp, bi) {
        inkLine(ctx, bp[0], 52, bp[0], bp[1], 2.5, PAL.ink);
        fillPoly(ctx, [[bp[0], bp[1]], [bp[0] + 30, bp[1] + 8], [bp[0] + 26, bp[1] + 44], [bp[0] + 14, bp[1] + 34], [bp[0] + 2, bp[1] + 46]], bi ? PAL.red2 : PAL.red);
        strokePoly(ctx, [[bp[0], bp[1]], [bp[0] + 30, bp[1] + 8], [bp[0] + 26, bp[1] + 44], [bp[0] + 14, bp[1] + 34], [bp[0] + 2, bp[1] + 46]], 2, PAL.ink, true);
        noteGlyph(ctx, bp[0] + 14, bp[1] + 24, 16, '♪', PAL.white, 0);
      });
      // 삼각 깃발 줄
      strokePoly(ctx, [[0, 64], [100, 86], [200, 70], [300, 88], [390, 66]], 2, PAL.ink);
      for (var b = 0; b < 12; b++) {
        var bx = 18 + b * 32, by = 72 + Math.sin(b * 0.9) * 10;
        fillPoly(ctx, [[bx, by], [bx + 14, by + 1], [bx + 7, by + 16]], b % 3 === 0 ? PAL.red : PAL.ink);
      }
      // 붉은 융단 · 바닥
      fillPoly(ctx, [[164, 452], [226, 452], [300, 560], [90, 560]], 'rgba(200,16,46,0.88)');
      strokePoly(ctx, [[164, 452], [90, 560]], 2, PAL.ink); strokePoly(ctx, [[226, 452], [300, 560]], 2, PAL.ink);
      hatch(ctx, 90, 452, 210, 108, 14, 1.57, PAL.ink, 1, 0.14);
      inkLine(ctx, 12, 452, 378, 452, 2.5, PAL.ink);
      hatch(ctx, 14, 452, 362, 60, 10, 1.57, PAL.ink, 1, 0.12);
    } else if (id === 'storm') {
      // 폭풍 구름
      for (var cl = 0; cl < 9; cl++) {
        var cx = 20 + cl * 44 + hsh(cl * 2.1) * 16, cy = 44 + hsh(cl * 3.7) * 30, rr = 34 + hsh(cl) * 22;
        ell(ctx, cx, cy, rr, rr * 0.62, 'rgba(180,172,156,0.72)', PAL.ink, 2.2);
      }
      hatch(ctx, 0, 12, 390, 116, 6, -0.62, PAL.ink, 1.2, 0.3);
      // 번개 3줄
      function bolt(x, y, len, seed) {
        var pts = [[x, y]], px = x, py = y;
        for (var i = 1; i <= 5; i++) { px += (hsh(seed + i * 2.3) - 0.5) * 34; py += len / 5; pts.push([px, py]); }
        strokePoly(ctx, pts, 4.5, PAL.ink); strokePoly(ctx, pts, 1.8, PAL.red3);
      }
      bolt(84, 108, 150, 11); bolt(292, 100, 168, 17); bolt(198, 122, 120, 23);
      // 비
      for (var rn = 0; rn < 46; rn++) {
        var rx = hsh(rn * 1.9) * 390, ry = 120 + hsh(rn * 2.7 + 5) * 280;
        inkLine(ctx, rx, ry, rx - 5, ry + 18, 1.1, PAL.ink); ctx.globalAlpha = 0.4;
      }
      ctx.globalAlpha = 1;
      // 원형 극장 단상
      for (var ring = 0; ring < 4; ring++) ell(ctx, 195, 446 + ring * 12, 186 - ring * 26, 42 - ring * 5, ring === 0 ? 'rgba(231,224,207,0.6)' : null, PAL.ink, ring === 0 ? 3 : 1.6);
      // 팀파니 북 2개
      [[64, 414], [330, 414]].forEach(function (dp, di) {
        ell(ctx, dp[0], dp[1], 52, 20, PAL.paper, PAL.ink, 3);
        ctx.beginPath(); ctx.ellipse(dp[0], dp[1], 52, 20, 0, 0, Math.PI); ctx.fillStyle = PAL.paper2; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(dp[0], dp[1], 52, 20, 0, Math.PI, TAU); ctx.fillStyle = PAL.ink; ctx.fill();
        ell(ctx, dp[0], dp[1], 36, 12, null, PAL.red, 2.5);
        inkLine(ctx, dp[0] - 28, dp[1] - 18, dp[0] + 22, dp[1] + 12, 4, PAL.ink);
        inkLine(ctx, dp[0] + 28, dp[1] - 18, dp[0] - 22, dp[1] + 12, 4, PAL.ink);
        ell(ctx, dp[0] - 30, dp[1] - 20, 5, 5, PAL.red, PAL.ink, 1.6); ell(ctx, dp[0] + 30, dp[1] - 20, 5, 5, PAL.red, PAL.ink, 1.6);
      });
      // 소용돌이 바람
      for (var sw = 0; sw < 4; sw++) brushArc(ctx, 195, 390, 120 + sw * 26, -0.4 + sw * 0.5, 1.7 + sw * 0.5, 6, sw % 2 ? PAL.ink2 : PAL.red, 40 + sw);
    } else if (id === 'finale') {
      // 거대 파이프 오르간
      drawPipes(ctx, 26, 330, 6, 14, 22, 96, 210, 5.5, 3);
      drawPipes(ctx, 246, 330, 6, 14, 22, 96, 210, 8.7, 4);
      // 장미창
      ctx.save(); ctx.translate(195, 152);
      ell(ctx, 0, 0, 58, 58, PAL.paper, PAL.ink, 3.5);
      for (var p = 0; p < 8; p++) {
        var a = p / 8 * TAU;
        ell(ctx, Math.cos(a) * 34, Math.sin(a) * 34, 15, 15, p % 2 ? 'rgba(200,16,46,0.85)' : PAL.paper2, PAL.ink, 2);
        inkLine(ctx, Math.cos(a) * 12, Math.sin(a) * 12, Math.cos(a) * 54, Math.sin(a) * 54, 2, PAL.ink);
      }
      ell(ctx, 0, 0, 20, 20, PAL.red, PAL.ink, 2.5);
      ell(ctx, 0, 0, 9, 9, PAL.paper, PAL.ink, 2);
      hatch(ctx, -58, -58, 116, 116, 9, -0.8, PAL.ink, 1, 0.18);
      ctx.restore();
      // 촛대 2개
      [[46, 372], [344, 372]].forEach(function (cd, ci) {
        inkLine(ctx, cd[0], cd[1], cd[0], cd[1] - 62, 4, PAL.ink);
        ell(ctx, cd[0], cd[1], 16, 5, PAL.ink, null);
        inkLine(ctx, cd[0] - 16, cd[1] - 44, cd[0] + 16, cd[1] - 44, 3, PAL.ink);
        [-16, 0, 16].forEach(function (o, k) {
          inkLine(ctx, cd[0] + o, cd[1] - 44, cd[0] + o, cd[1] - 64, 3, PAL.ink);
          ell(ctx, cd[0] + o, cd[1] - 68, 3, 6, PAL.paper, PAL.ink, 1.3);
          brush(ctx, cd[0] + o, cd[1] - 71, cd[0] + o + (k - 1) * 2, cd[1] - 86, 6, PAL.red3, 60 + ci * 3 + k);
        });
      });
      // 검은 덩굴
      [[20, 460, 90, 360], [370, 460, 300, 360]].forEach(function (v, vi) {
        strokePoly(ctx, [[v[0], v[1]], [v[0] + (v[2] - v[0]) * 0.3, v[1] - 30], [v[0] + (v[2] - v[0]) * 0.55, v[1] - 56], [v[2], v[3]]], 4, PAL.ink);
        for (var k = 0; k < 4; k++) { var t = k / 3; ell(ctx, v[0] + (v[2] - v[0]) * (0.2 + t * 0.7), v[1] - 20 - t * 78, 5, 3, PAL.ink, null, 0, t); }
      });
      // 체크 무늬 바닥
      for (var cx2 = 0; cx2 < 9; cx2++) for (var cy2 = 0; cy2 < 3; cy2++) {
        if ((cx2 + cy2) % 2 === 0) { ctx.fillStyle = 'rgba(21,19,15,0.82)'; ctx.fillRect(15 + cx2 * 40, 452 + cy2 * 14, 40, 14); }
      }
      inkLine(ctx, 14, 452, 376, 452, 2.5, PAL.ink);
    }
  }
  function drawHallLive(ctx, id, t, w) {
    // 떠다니는 음표 · 먼지
    for (var i = 0; i < 7; i++) {
      var sp = 10 + hsh(i * 3.3) * 14, x = ((hsh(i * 7.1) * w + t * sp) % (w + 30)) - 15;
      var y = 60 + hsh(i * 5.7) * 380 + Math.sin(t * 1.3 + i) * 8;
      ctx.globalAlpha = 0.22 + 0.2 * hsh(i * 2.2);
      noteGlyph(ctx, x, y, 12 + hsh(i) * 10, i % 2 ? '♪' : '♫', i % 3 === 0 ? PAL.red : PAL.ink, Math.sin(t + i) * 0.3);
    }
    ctx.globalAlpha = 1;
    if (id === 'storm') {
      var fl = Math.pow(Math.max(0, Math.sin(t * 5.3 + 1.2)), 22);
      if (fl > 0.05) {
        ctx.save(); ctx.globalAlpha = Math.min(0.85, fl * 1.4); inkLine(ctx, 198, 122, 176, 200, 5, PAL.red3); inkLine(ctx, 176, 200, 206, 232, 5, PAL.red3); inkLine(ctx, 206, 232, 180, 290, 4, PAL.red3); ctx.restore();
      }
    } else if (id === 'finale') {
      var pulse = 0.14 + 0.10 * Math.sin(t * 2.2);
      ctx.save(); ctx.globalAlpha = pulse; var g = ctx.createRadialGradient(195, 152, 10, 195, 152, 130); g.addColorStop(0, '#C8102E'); g.addColorStop(1, 'rgba(200,16,46,0)'); ctx.fillStyle = g; ctx.fillRect(60, 20, 270, 270); ctx.restore();
    }
  }
  function drawHall(ctx, id, t, w, h, opts) {
    w = w || 390; h = h || 800;
    if (!id) id = 'overture';
    var key = id + '_' + Math.round(w) + 'x' + Math.round(h);
    if (!bgCache[key]) {
      var cv = (typeof document !== 'undefined') ? document.createElement('canvas') : null;
      if (cv) {
        cv.width = Math.round(w); cv.height = Math.round(h);
        var c2 = cv.getContext('2d'); c2.save(); c2.scale(w / 390, h / 800); drawHallRaw(c2, id); c2.restore();
        bgCache[key] = cv;
      }
    }
    if (bgCache[key]) ctx.drawImage(bgCache[key], 0, 0); else { ctx.save(); ctx.scale(w / 390, h / 800); drawHallRaw(ctx, id); ctx.restore(); }
    if (!opts || opts.live !== false) drawHallLive(ctx, id, t || 0, w);
  }

  // ---------------------------------------------------------------------------
  //  박자 기사 카덴차 (발 위치 기준 · 높이 ≈ 155*s)
  // ---------------------------------------------------------------------------
  function drawKnight(ctx, x, y, s, pose, t, opts) {
    opts = opts || {};
    pose = pose || 'idle';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    var bob = pose === 'idle' ? Math.sin(t * 3.0) * 2.2 : 0;
    // 그림자
    ell(ctx, 0, 2, 40, 8, 'rgba(21,19,15,0.2)', null);
    // 붉은 스카프 꼬리 (뒤)
    var sw = Math.sin(t * 4.2) * 8;
    brush(ctx, -12, -104, -64, -88 + sw, 9, PAL.red, 21 + Math.floor(t * 2) % 3);
    brush(ctx, -14, -98, -56, -66 - sw, 6, PAL.red2, 27);
    ctx.save();
    ctx.translate(0, bob);
    var lean = 0, dx = 0;
    if (pose === 'parry') { lean = -0.10; dx = 5; }
    else if (pose === 'slash') { lean = 0.16; dx = -7; }
    else if (pose === 'hurt') { lean = -0.22; dx = 12; }
    else if (pose === 'cresc') { lean = -0.05; }
    ctx.rotate(lean); ctx.translate(dx, 0);
    // 다리 (검은 장화)
    fillPoly(ctx, [[-22, 0], [-10, -54], [2, -54], [-4, 0]], PAL.ink);
    fillPoly(ctx, [[8, 0], [14, -54], [27, -54], [28, 0]], PAL.ink);
    inkLine(ctx, -22, -2, -4, -2, 3, PAL.ink2); inkLine(ctx, 8, -2, 28, -2, 3, PAL.ink2);
    // 코트 (검은 테일코트 + 붉은 안감)
    fillPoly(ctx, [[-24, -106], [24, -106], [34, -44], [10, -50], [-30, -42], [-48, -24], [-36, -66]], PAL.ink);
    fillPoly(ctx, [[-30, -42], [-48, -24], [-36, -66], [-22, -46]], PAL.red2);
    // 종아리 스패츠 하이라이트
    strokePoly(ctx, [[-18, -94], [-26, -52], [-40, -30]], 1.6, PAL.gray2);
    strokePoly(ctx, [[14, -96], [20, -58], [28, -48]], 1.4, PAL.gray);
    // 흰 셔츠 앞섶
    fillPoly(ctx, [[-7, -104], [9, -104], [4, -66], [-3, -66]], PAL.paper);
    inkLine(ctx, 1, -100, 0, -68, 1.4, PAL.ink);
    // 붉은 허리띠
    strokePoly(ctx, [[-20, -64], [22, -66]], 5, PAL.red);
    inkLine(ctx, 20, -66, 30, -52, 3, PAL.red2);
    // 뒤쪽 팔
    strokePoly(ctx, [[-18, -100], [-34, -76], [-26, -60]], 8, PAL.ink);
    // 머리
    ctx.save(); ctx.translate(2, -124);
    var tlt = pose === 'hurt' ? -0.25 : pose === 'stagger' ? 0.2 : 0;
    ctx.rotate(tlt);
    // 머리카락 스파이크 (뒤)
    fillPoly(ctx, [[-16, -6], [-30, -20], [-18, -18], [-24, -32], [-8, -22], [-2, -34], [4, -22], [14, -30], [14, -16], [22, -18], [14, -4]], PAL.ink);
    // 얼굴
    ell(ctx, 0, 0, 15, 16, PAL.paper, PAL.ink, 2.6);
    // 붉은 머리띠
    strokePoly(ctx, [[-15, -7], [15, -9]], 4.5, PAL.red);
    inkLine(ctx, -14, -8, -30, -15 + sw * 0.5, 3, PAL.red);
    inkLine(ctx, -14, -7, -26, -1 + sw * 0.4, 2.4, PAL.red2);
    // 눈 · 눈썹 · 입
    inkLine(ctx, 3, -4, 11, -6, 2.2, PAL.ink);
    ell(ctx, 8, 1, 2.3, 2.8, PAL.ink, null);
    ell(ctx, 8.8, 0.4, 0.9, 1.1, PAL.red3, null);
    inkLine(ctx, 4, 8, 11, 7, 1.8, PAL.ink);
    ctx.restore();
    // 앞쪽 팔 + 검
    var hand, ang, blen = 80;
    if (pose === 'parry') { hand = [24, -112]; ang = -2.15; blen = 86; }
    else if (pose === 'slash') { hand = [42, -84]; ang = -0.12; blen = 96; }
    else if (pose === 'hurt') { hand = [6, -66]; ang = 1.05; blen = 70; }
    else if (pose === 'cresc') { hand = [14, -140]; ang = -1.45; blen = 100; }
    else if (pose === 'cheer') { hand = [22, -134]; ang = -1.15; blen = 84; }
    else { hand = [28, -70]; ang = 0.62; blen = 78; }
    // 팔
    strokePoly(ctx, [[16, -99], [(16 + hand[0]) / 2 + 4, (hand[1] - 99 * 0.5) - 4], hand], 9, PAL.ink);
    ell(ctx, hand[0], hand[1], 5.5, 5.5, PAL.paper, PAL.ink, 2);
    // 검
    ctx.save(); ctx.translate(hand[0], hand[1]); ctx.rotate(ang);
    fillPoly(ctx, [[2, -6], [blen, -2.2], [blen + 10, 0], [blen, 2.2], [2, 6]], PAL.white);
    strokePoly(ctx, [[2, -6], [blen, -2.2], [blen + 10, 0], [blen, 2.2], [2, 6]], 2.4, PAL.ink, true);
    inkLine(ctx, 12, 0, blen - 8, 0, 1.2, PAL.red3);
    fillPoly(ctx, [[-2, -11], [4, -11], [4, 11], [-2, 11]], PAL.ink);
    inkLine(ctx, -14, 0, -2, 0, 5, PAL.ink2);
    ell(ctx, -17, 0, 4, 4, PAL.red, PAL.ink, 1.6);
    ctx.restore();
    if (pose === 'cresc') {
      for (var i = 0; i < 4; i++) brushArc(ctx, 6, -118, 56 + i * 10, -2.6 + i * 0.2, -0.8 - i * 0.12, 5, i % 2 ? PAL.red : PAL.red3, 70 + i + Math.floor(t * 6) % 5);
    }
    ctx.restore();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  //  지휘자/거장 보스 4종 (발 위치 기준 · 높이 ≈ 205~255*s)
  // ---------------------------------------------------------------------------
  function bossArms(ctx, pose, lh, rh, thick) {
    // 공통 팔: 왼쪽 어깨(-26,-146) → lh, 오른쪽 어깨(26,-146) → rh
    strokePoly(ctx, [[-24, -146], [(lh[0] - 24) / 2 - 4, (lh[1] - 146) / 2 + 4], lh], thick, PAL.ink);
    strokePoly(ctx, [[24, -146], [(rh[0] + 24) / 2 + 4, (rh[1] - 146) / 2 + 4], rh], thick, PAL.ink);
    ell(ctx, lh[0], lh[1], 6, 6, PAL.paper, PAL.ink, 2); ell(ctx, rh[0], rh[1], 6, 6, PAL.paper, PAL.ink, 2);
  }
  function drawViolinBoss(ctx, t, pose) {
    // 다리 · 테일코트
    fillPoly(ctx, [[-18, 0], [-9, -70], [4, -70], [-2, 0]], PAL.ink);
    fillPoly(ctx, [[8, 0], [12, -70], [24, -70], [24, 0]], PAL.ink);
    fillPoly(ctx, [[-32, -150], [32, -150], [42, -52], [6, -60], [-46, -40], [-24, -92]], PAL.ink);
    fillPoly(ctx, [[-46, -40], [-24, -92], [-32, -58], [-60, -22]], PAL.red2);
    strokePoly(ctx, [[-22, -138], [-36, -66], [-54, -28]], 1.5, PAL.gray2);
    // 흰 셔츠 · 붉은 크라바트
    fillPoly(ctx, [[-8, -148], [8, -148], [4, -100], [-4, -100]], PAL.paper);
    inkLine(ctx, 0, -144, 0, -104, 1.3, PAL.ink);
    ell(ctx, 0, -98, 3, 3, PAL.ink, null);
    fillPoly(ctx, [[-9, -150], [9, -150], [6, -138], [12, -126], [0, -116], [-12, -126], [-6, -138]], PAL.red);
    strokePoly(ctx, [[-9, -150], [9, -150], [6, -138], [12, -126], [0, -116], [-12, -126], [-6, -138]], 1.8, PAL.ink, true);
    // 어깨 견장
    ell(ctx, -28, -148, 12, 7, PAL.paper2, PAL.ink, 2); ell(ctx, 28, -148, 12, 7, PAL.paper2, PAL.ink, 2);
    // 왼팔로 바이올린을 어깨에
    strokePoly(ctx, [[-24, -144], [-40, -128], [-28, -120]], 8, PAL.ink);
    ctx.save(); ctx.translate(-22, -126); ctx.rotate(-0.35);
    ell(ctx, 0, 0, 15, 10, PAL.paper, PAL.ink, 2.2); ell(ctx, 13, 0, 9, 8, PAL.paper, PAL.ink, 2.2);
    ell(ctx, 4, 0, 3, 3, PAL.ink, null); inkLine(ctx, -26, 0, -12, 0, 4, PAL.ink); ell(ctx, -29, 0, 3, 4, PAL.red, PAL.ink, 1.4);
    inkLine(ctx, -20, 4, 16, 4, 1.4, PAL.ink);
    ctx.restore();
    // 머리 (백발 · 붉은 모노클)
    ctx.save(); ctx.translate(0, -172); ctx.rotate(pose === 'stagger' ? 0.3 : pose === 'hurt' ? -0.15 : 0);
    fillPoly(ctx, [[-16, -4], [-34, -14], [-20, -18], [-32, -34], [-10, -26], [-4, -40], [8, -28], [22, -34], [18, -16], [30, -12], [14, -2], [6, -12], [-6, -12]], PAL.paper2);
    strokePoly(ctx, [[-16, -4], [-34, -14], [-20, -18], [-32, -34], [-10, -26], [-4, -40], [8, -28], [22, -34], [18, -16], [30, -12], [14, -2]], 2.2, PAL.ink, false);
    ell(ctx, 0, 0, 14, 15, PAL.paper, PAL.ink, 2.5);
    inkLine(ctx, 2, -4, 9, -2, 2, PAL.ink);
    ell(ctx, 7, 2, 4.6, 4.6, null, PAL.red, 1.8); ell(ctx, 7, 2, 1.6, 1.6, PAL.ink, null);
    inkLine(ctx, 2, 9, 10, 8, 1.8, PAL.ink);
    ctx.restore();
    // 오른팔 + 활(붉은 활털)
    var rh = pose === 'attack' ? [54, -134] : pose === 'stagger' ? [34, -78] : pose === 'roar' ? [58, -168] : pose === 'hurt' ? [34, -104] : [44, -112];
    strokePoly(ctx, [[24, -144], [(rh[0] + 24) / 2 + 4, (rh[1] - 144) / 2 + 2], rh], 8, PAL.ink);
    ell(ctx, rh[0], rh[1], 5.5, 5.5, PAL.paper, PAL.ink, 2);
    ctx.save(); ctx.translate(rh[0], rh[1]);
    var ba = pose === 'attack' ? -0.42 : pose === 'stagger' ? 1.35 : pose === 'roar' ? -1.9 : 0.55;
    ctx.rotate(ba);
    inkLine(ctx, -34, 0, 56, 0, 3, PAL.ink);
    inkLine(ctx, -30, 5, 52, 5, 1.6, PAL.red3);
    ell(ctx, 58, 0, 4, 4, PAL.ink, null); ell(ctx, -36, 0, 3, 6, PAL.ink, null);
    ctx.restore();
    if (pose === 'attack') { brushArc(ctx, 34, -128, 76, -1.25, 0.5, 7, PAL.red, 91); }
  }
  function drawTubaBoss(ctx, t, pose) {
    // 두꺼운 다리
    fillPoly(ctx, [[-30, 0], [-18, -62], [2, -62], [-10, 0]], PAL.ink);
    fillPoly(ctx, [[10, 0], [16, -62], [36, -62], [34, 0]], PAL.ink);
    // 몸통 (테일코트)
    fillPoly(ctx, [[-44, -150], [44, -150], [56, -50], [4, -60], [-58, -44]], PAL.ink);
    // 거대한 황동 호른 (몸통 둘레)
    ell(ctx, 0, -104, 52, 46, null, PAL.ink, 3);
    ell(ctx, 0, -104, 42, 37, 'rgba(231,224,207,0.85)', PAL.ink, 2.2);
    ell(ctx, 0, -104, 30, 26, null, PAL.ink, 1.8);
    ell(ctx, 0, -104, 14, 12, PAL.ink, null);
    hatch(ctx, -38, -140, 76, 72, 7, 0.7, PAL.ink, 1, 0.2);
    // 나팔 입 (왼쪽)
    fillPoly(ctx, [[-46, -122], [-94, -152], [-104, -112], [-94, -74], [-46, -88]], PAL.paper2);
    strokePoly(ctx, [[-46, -122], [-94, -152], [-104, -112], [-94, -74], [-46, -88]], 2.8, PAL.ink, true);
    ell(ctx, -99, -113, 9, 20, PAL.red, PAL.ink, 2.4);
    ell(ctx, -99, -113, 4, 10, PAL.ink, null);
    inkLine(ctx, -60, -118, -60, -92, 2, PAL.ink); inkLine(ctx, -74, -126, -74, -90, 2, PAL.ink);
    // 붉은 견장 술
    [[-36, -148], [36, -148]].forEach(function (p, i) {
      ell(ctx, p[0], p[1], 16, 9, PAL.paper2, PAL.ink, 2.4);
      for (var k = 0; k < 4; k++) brush(ctx, p[0] - 10 + k * 7, p[1] + 6, p[0] - 12 + k * 8, p[1] + 24, 5, PAL.red, 55 + i * 5 + k);
    });
    // 머리 + 셰이코 모자
    ctx.save(); ctx.translate(0, -174); ctx.rotate(pose === 'stagger' ? 0.25 : pose === 'hurt' ? -0.12 : 0);
    ell(ctx, 0, 0, 15, 15, PAL.paper, PAL.ink, 2.5);
    // 콧수염
    brush(ctx, -10, 8, -2, 5, 5, PAL.ink, 3); brush(ctx, 10, 8, 2, 5, 5, PAL.ink, 4);
    ell(ctx, -6, -2, 1.8, 2.2, PAL.ink, null); ell(ctx, 6, -2, 1.8, 2.2, PAL.ink, null);
    // 모자
    fillPoly(ctx, [[-17, -12], [-17, -46], [17, -46], [17, -12]], PAL.ink);
    fillPoly(ctx, [[-22, -12], [22, -12], [18, -4], [-18, -4]], PAL.ink);
    strokePoly(ctx, [[-17, -26], [17, -26]], 3, PAL.red);
    ell(ctx, 0, -34, 5, 5, PAL.paper, null);
    inkLine(ctx, 0, -36, 0, -31, 1.6, PAL.ink);
    // 붉은 깃털
    brush(ctx, 15, -42, 40, -74, 9, PAL.red, 44); brush(ctx, 16, -40, 32, -60, 5, PAL.red3, 46);
    ctx.restore();
    // 오른팔 + 황동 지휘봉
    var rh = pose === 'attack' ? [56, -136] : pose === 'stagger' ? [38, -74] : pose === 'roar' ? [58, -176] : [48, -112];
    strokePoly(ctx, [[30, -142], [(rh[0] + 30) / 2 + 4, (rh[1] - 142) / 2 + 2], rh], 12, PAL.ink);
    ell(ctx, rh[0], rh[1], 7, 7, PAL.paper, PAL.ink, 2.2);
    ctx.save(); ctx.translate(rh[0], rh[1]);
    ctx.rotate(pose === 'attack' ? -1.15 : pose === 'stagger' ? 0.9 : pose === 'roar' ? -1.5 : -0.7);
    inkLine(ctx, -8, 0, 54, 0, 4.5, PAL.ink);
    ell(ctx, 58, 0, 8, 8, PAL.paper2, PAL.ink, 2.4);
    ell(ctx, 61, 0, 3, 3, PAL.red, null);
    ctx.restore();
    if (pose === 'attack') { brushArc(ctx, 30, -126, 88, -1.3, 0.55, 9, PAL.red, 95); }
  }
  function drawTimpaniBoss(ctx, t, pose) {
    // 거대한 팀파니 (뒤에)
    ctx.save(); ctx.translate(14, 0);
    ctx.beginPath(); ctx.ellipse(0, -52, 82, 22, 0, 0, TAU); ctx.fillStyle = PAL.paper; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-82, -52); ctx.quadraticCurveTo(-64, 10, 0, 12); ctx.quadraticCurveTo(64, 10, 82, -52); ctx.closePath(); ctx.fillStyle = PAL.paper2; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3.2; ctx.stroke();
    hatch(ctx, -70, -30, 140, 40, 8, -0.5, PAL.ink, 1, 0.24);
    ell(ctx, 0, -52, 56, 13, null, PAL.red, 2.4);
    ell(ctx, 0, -52, 20, 5, null, PAL.red, 2);
    inkLine(ctx, -52, -58, 52, -46, 2, PAL.red); inkLine(ctx, 52, -58, -52, -46, 2, PAL.red);
    // 북 받침
    inkLine(ctx, -60, 4, -72, 26, 4, PAL.ink); inkLine(ctx, 60, 4, 72, 26, 4, PAL.ink);
    ell(ctx, 0, 30, 82, 10, null, PAL.ink, 2);
    ctx.restore();
    // 타악수 몸통 (북 뒤에 상반신)
    ctx.save(); ctx.translate(0, 0);
    fillPoly(ctx, [[-26, -126], [26, -126], [34, -58], [-34, -58]], PAL.ink);
    fillPoly(ctx, [[-8, -124], [8, -124], [4, -84], [-4, -84]], PAL.paper);
    strokePoly(ctx, [[-22, -104], [22, -106]], 5, PAL.red);
    // 머리 + 폭풍 구름 머리카락
    ctx.save(); ctx.translate(0, -148); ctx.rotate(pose === 'stagger' ? 0.3 : pose === 'hurt' ? -0.15 : 0);
    for (var i = 0; i < 5; i++) ell(ctx, -26 + i * 13, -24 - (i % 2) * 7, 16, 12, PAL.gray2, PAL.ink, 2);
    hatch(ctx, -40, -46, 80, 30, 5, 0.6, PAL.ink, 1, 0.3);
    ell(ctx, 0, 0, 15, 16, PAL.paper, PAL.ink, 2.5);
    strokePoly(ctx, [[-15, -8], [15, -8]], 4.5, PAL.red);
    ell(ctx, -6, 1, 2, 2.6, PAL.ink, null); ell(ctx, 6, 1, 2, 2.6, PAL.ink, null);
    inkLine(ctx, -6, 8, 6, 8, 2, PAL.ink);
    ctx.restore();
    // 두 팔 + 쌍채
    var lh, rh, la, ra;
    if (pose === 'attack') { lh = [-40, -44]; rh = [48, -40]; la = 1.15; ra = 1.35; }
    else if (pose === 'stagger') { lh = [-48, -80]; rh = [52, -84]; la = 1.5; ra = 1.7; }
    else if (pose === 'roar') { lh = [-52, -188]; rh = [56, -190]; la = -1.35; ra = -1.5; }
    else { lh = [-42, -112]; rh = [46, -114]; la = -0.9 + Math.sin(t * 3.1) * 0.08; ra = -0.95 - Math.sin(t * 3.1) * 0.08; }
    strokePoly(ctx, [[-22, -122], [(lh[0] - 22) / 2 - 4, (lh[1] - 122) / 2], lh], 8, PAL.ink);
    strokePoly(ctx, [[22, -122], [(rh[0] + 22) / 2 + 4, (rh[1] - 122) / 2], rh], 8, PAL.ink);
    [[lh, la], [rh, ra]].forEach(function (m, mi) {
      ctx.save(); ctx.translate(m[0][0], m[0][1]); ctx.rotate(m[1]);
      inkLine(ctx, 0, 0, 66, 0, 4.2, PAL.ink);
      ell(ctx, 72, 0, 11, 11, PAL.paper, PAL.ink, 2.8);
      ell(ctx, 72, 0, 5, 5, PAL.red, null);
      ctx.restore();
      ell(ctx, m[0][0], m[0][1], 6, 6, PAL.paper, PAL.ink, 2);
    });
    if (pose === 'attack') {
      brush(ctx, -74, -78, -18, -20, 9, PAL.red, 101); brush(ctx, 86, -76, 26, -18, 9, PAL.red, 103);
    }
    ctx.restore();
  }
  function drawDemonBoss(ctx, t, pose) {
    // 망토 (검은 실루엣 + 진홍 붓터치)
    fillPoly(ctx, [[-26, -168], [26, -168], [92, -30], [60, 4], [-88, 4], [-66, -46]], PAL.ink);
    for (var i = 0; i < 4; i++) brush(ctx, -22 + i * 6, -150 + i * 8, -76 - i * 4, -6 - i * 4, 15, i % 2 ? PAL.red2 : PAL.red, 120 + i + (Math.floor(t * 1.5) % 2));
    brush(ctx, 20, -148, 82, -12, 13, PAL.red2, 131);
    // 다리
    fillPoly(ctx, [[-16, 2], [-8, -60], [4, -60], [-2, 2]], PAL.ink);
    fillPoly(ctx, [[6, 2], [10, -60], [24, -60], [22, 2]], PAL.ink);
    // 코트 몸통
    fillPoly(ctx, [[-34, -164], [34, -164], [54, -40], [4, -52], [-58, -36]], PAL.ink);
    // 붉은 조끼 · 흰 셔츠
    fillPoly(ctx, [[-8, -160], [8, -160], [4, -104], [-4, -104]], PAL.paper);
    fillPoly(ctx, [[-10, -128], [10, -128], [6, -86], [0, -76], [-6, -86]], PAL.red);
    ell(ctx, 0, -118, 2.2, 2.2, PAL.paper, null); ell(ctx, 0, -104, 2.2, 2.2, PAL.paper, null); ell(ctx, 0, -90, 2.2, 2.2, PAL.paper, null);
    // 거대한 칼라
    fillPoly(ctx, [[-34, -160], [-46, -212], [-14, -172]], PAL.ink);
    fillPoly(ctx, [[34, -160], [46, -212], [14, -172]], PAL.ink);
    strokePoly(ctx, [[-46, -212], [-14, -172]], 2, PAL.red);
    strokePoly(ctx, [[46, -212], [14, -172]], 2, PAL.red);
    // 머리 + 뿔 + 왕관
    ctx.save(); ctx.translate(0, -192); ctx.rotate(pose === 'stagger' ? 0.35 : pose === 'hurt' ? -0.2 : 0);
    // 뿔
    ctx.beginPath(); ctx.moveTo(-10, -12); ctx.quadraticCurveTo(-30, -34, -56, -30); ctx.quadraticCurveTo(-38, -44, -16, -26); ctx.closePath();
    ctx.fillStyle = PAL.ink; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -12); ctx.quadraticCurveTo(30, -34, 56, -30); ctx.quadraticCurveTo(38, -44, 16, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
    brush(ctx, -50, -32, -58, -30, 7, PAL.red, 133); brush(ctx, 50, -32, 58, -30, 7, PAL.red, 135);
    // 해골빛 얼굴
    ell(ctx, 0, 0, 15, 16.5, PAL.paper, PAL.ink, 2.6);
    // 붉은 눈
    ell(ctx, -6, -2, 3.4, 3.8, PAL.red, PAL.ink, 1.2); ell(ctx, 6, -2, 3.4, 3.8, PAL.red, PAL.ink, 1.2);
    ell(ctx, -6, -2, 1.2, 1.4, PAL.paper, null); ell(ctx, 6, -2, 1.2, 1.4, PAL.paper, null);
    // 이빨 미소
    inkLine(ctx, -7, 8, 7, 8, 2, PAL.ink);
    for (var tt = -5; tt <= 5; tt += 3.3) inkLine(ctx, tt, 6.5, tt, 10, 1.2, PAL.ink);
    // 작은 왕관
    fillPoly(ctx, [[-12, -14], [-13, -27], [-6, -20], [0, -30], [6, -20], [13, -27], [12, -14]], PAL.ink);
    ell(ctx, 0, -21, 2, 2.2, PAL.red, null);
    ctx.restore();
    // 오른팔 + 월광 낫 지휘봉
    var rh = pose === 'attack' ? [42, -150] : pose === 'stagger' ? [30, -70] : pose === 'roar' ? [48, -186] : [50, -116];
    strokePoly(ctx, [[26, -156], [(rh[0] + 26) / 2 + 4, (rh[1] - 156) / 2 + 2], rh], 9, PAL.ink);
    ell(ctx, rh[0], rh[1], 6, 6, PAL.paper, PAL.ink, 2);
    ctx.save(); ctx.translate(rh[0], rh[1]);
    var sa = pose === 'attack' ? -2.25 : pose === 'stagger' ? 0.5 : pose === 'roar' ? -1.5 : -1.05;
    ctx.rotate(sa);
    inkLine(ctx, -16, 0, 96, 0, 4.6, PAL.ink);
    // 낫 날
    ctx.beginPath(); ctx.moveTo(96, -6); ctx.quadraticCurveTo(132, -58, 168, -18); ctx.quadraticCurveTo(130, -32, 98, 6); ctx.closePath();
    ctx.fillStyle = PAL.paper; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(100, -4); ctx.quadraticCurveTo(132, -46, 162, -18); ctx.strokeStyle = PAL.red; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.restore();
    if (pose === 'attack') {
      brushArc(ctx, 10, -120, 150, -2.5, -0.4, 12, PAL.red, 141);
      brushArc(ctx, 10, -120, 120, -2.3, -0.6, 7, PAL.red3, 147);
    }
    // 떠도는 오선지
    ctx.save(); ctx.globalAlpha = 0.5;
    for (var l = 0; l < 3; l++) { var yy = -86 + l * 8; ctx.beginPath(); ctx.moveTo(-120, yy + Math.sin(t * 1.6 + l) * 5); ctx.bezierCurveTo(-70, yy - 10, 70, yy + 10, 120, yy + Math.sin(t * 1.6 + l) * 5); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke(); }
    ctx.restore();
  }
  function drawBoss(ctx, id, x, y, s, t, opts) {
    opts = opts || {}; var pose = opts.pose || 'idle';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, 64, 11, 'rgba(21,19,15,0.2)', null);
    var rot = Math.sin(t * 1.6 + (id || '').length) * 0.018, ox = 0, oy = 0;
    if (pose === 'attack') { rot = -0.13; ox = -8; oy = 4; }
    else if (pose === 'stagger') { rot = 0.13; ox = 0; oy = 26; }
    else if (pose === 'hurt') { rot = 0.07; ox = 12; oy = 0; }
    else if (pose === 'roar') { oy = -8 - Math.abs(Math.sin(t * 12)) * 2; }
    ctx.translate(ox, oy); ctx.rotate(rot);
    if (id === 'violin') drawViolinBoss(ctx, t, pose);
    else if (id === 'tuba') drawTubaBoss(ctx, t, pose);
    else if (id === 'timpani') drawTimpaniBoss(ctx, t, pose);
    else drawDemonBoss(ctx, t, pose);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  //  리듬 연출 — 음표 · 메트로놈 · 오선지 · 붉은 검기
  // ---------------------------------------------------------------------------
  function drawNote(ctx, x, y, r, kind, t, opts) {
    opts = opts || {};
    var pulse = 1 + Math.sin(t * 10) * 0.05;
    ctx.save(); ctx.translate(x, y); ctx.scale(pulse, pulse);
    if (kind === 'slash') {
      // 반격 베기 노트 — 흰 바탕 + 굵은 진홍 테 + 베기 표시
      ell(ctx, 0, 0, r, r, PAL.white, PAL.red, 4.5);
      ell(ctx, 0, 0, r - 6, r - 6, null, PAL.ink, 1.4);
      brush(ctx, -r * 0.5, r * 0.5, r * 0.5, -r * 0.5, r * 0.5, PAL.red, 7);
      ctx.restore(); return;
    }
    // attack — 진홍 원 + 흰 음표
    ell(ctx, 0, 0, r, r, PAL.red, PAL.ink, 2.4);
    ell(ctx, 0, 0, r - 3.5, r - 3.5, null, 'rgba(251,248,240,0.75)', 1.4);
    noteGlyph(ctx, 0, 1, r * 1.42, opts.glyph || '♪', PAL.white, 0);
    if (opts.hot) { ell(ctx, 0, 0, r + 5 + Math.sin(t * 18) * 1.5, r + 5, null, PAL.red3, 2); }
    ctx.restore();
  }
  function drawMetronome(ctx, x, y, s, swing, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // 몸체 (피라미드)
    fillPoly(ctx, [[-30, 0], [-13, -84], [13, -84], [30, 0]], PAL.paper);
    strokePoly(ctx, [[-30, 0], [-13, -84], [13, -84], [30, 0]], 2.8, PAL.ink, true);
    fillPoly(ctx, [[30, 0], [13, -84], [4, -84], [12, 0]], 'rgba(21,19,15,0.16)');
    hatch(ctx, 10, -80, 20, 80, 6, 0.2, PAL.ink, 1, 0.32);
    // 눈금판
    fillPoly(ctx, [[-9, -12], [-4, -64], [4, -64], [9, -12]], PAL.paper2);
    strokePoly(ctx, [[-9, -12], [-4, -64], [4, -64], [9, -12]], 1.4, PAL.ink, true);
    for (var i = 0; i < 6; i++) { inkLine(ctx, -6 + i * 0.6, -18 - i * 8, 6 - i * 0.6, -18 - i * 8, 1.2, PAL.ink); }
    // 추 + 막대
    ctx.save(); ctx.translate(0, -12); ctx.rotate(swing || 0);
    inkLine(ctx, 0, 0, 0, -84, 2.6, PAL.ink);
    fillPoly(ctx, [[-5, -44], [5, -44], [7, -58], [-7, -58], [-5, -44]], PAL.red);
    strokePoly(ctx, [[-5, -44], [5, -44], [7, -58], [-7, -58]], 1.6, PAL.ink, true);
    ctx.restore();
    ell(ctx, 0, -12, 4, 4, PAL.ink, null);
    fillPoly(ctx, [[-34, 0], [34, 0], [30, 8], [-30, 8]], PAL.ink);
    ctx.restore();
  }
  function drawStaff(ctx, x, y, w, t, opts) {
    opts = opts || {};
    ctx.save(); ctx.globalAlpha = opts.alpha == null ? 0.8 : opts.alpha;
    for (var i = 0; i < 5; i++) {
      var yy = y + (i - 2) * 5.2;
      ctx.beginPath();
      for (var px = 0; px <= w; px += 12) {
        var xx = x + px, wy = yy + Math.sin((px + (t || 0) * 40) * 0.035 + i * 0.6) * 1.6;
        if (px === 0) ctx.moveTo(xx, wy); else ctx.lineTo(xx, wy);
      }
      ctx.strokeStyle = opts.col || PAL.ink; ctx.lineWidth = i === 2 ? 1.6 : 1.1; ctx.stroke();
    }
    ctx.restore();
  }
  function drawSlash(ctx, x1, y1, x2, y2, prog, opts) {
    opts = opts || {};
    var p = Math.max(0, Math.min(1, prog));
    var grow = Math.min(1, p * 2.6), fade = p > 0.55 ? 1 - (p - 0.55) / 0.45 : 1;
    ctx.save(); ctx.globalAlpha = fade;
    var ex = x1 + (x2 - x1) * grow, ey = y1 + (y2 - y1) * grow;
    brush(ctx, x1, y1, ex, ey, opts.width || 16, opts.col || PAL.red, opts.seed || 3);
    if (opts.core !== false) brush(ctx, x1 + (ex - x1) * 0.1, y1 + (ey - y1) * 0.1, x1 + (ex - x1) * 0.9, y1 + (ey - y1) * 0.9, (opts.width || 16) * 0.34, opts.coreCol || PAL.white, (opts.seed || 3) + 9);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  //  타이틀 장면 · 허브 미니 장면
  // ---------------------------------------------------------------------------
  function drawTitleScene(ctx, t, w, h) {
    w = w || 390; h = h || 800;
    ctx.save(); ctx.scale(w / 390, h / 800);
    paperBase(ctx);
    // 뒤편 먹 세로 빗금
    hatch(ctx, 0, 30, 390, 470, 10, 1.42, PAL.ink, 1.2, 0.12);
    // 거대 붉은 붓 원(엔소)
    brushArc(ctx, 195, 340, 118, -2.5, 3.85, 20, PAL.red, 200);
    brushArc(ctx, 195, 340, 104, -2.3, 3.8, 6, PAL.red2, 220);
    // 오선지 흐름
    drawStaff(ctx, 20, 262, 350, t, { alpha: 0.55 });
    drawStaff(ctx, 20, 420, 350, t * 0.7, { alpha: 0.35 });
    // 메트로놈
    drawMetronome(ctx, 195, 452, 1.75, Math.sin(t * (130 / 60) * Math.PI) * 0.42, t);
    // 지휘자(마왕) 왼쪽 · 기사 오른쪽 실루엣
    drawBoss(ctx, 'demon', 86, 474, 0.86, t, { pose: 'idle' });
    drawKnight(ctx, 308, 486, 1.16, 'idle', t);
    // 대각선 진홍 일섬
    drawSlash(ctx, 344, 226, 36, 452, 0.84, { width: 24, seed: 5 });
    // 날리는 음표
    for (var i = 0; i < 10; i++) {
      var nx = 30 + hsh(i * 3.1) * 330 + Math.sin(t * 0.9 + i) * 12, ny = 180 + hsh(i * 5.3) * 300 + Math.cos(t * 1.1 + i * 2) * 10;
      ctx.globalAlpha = 0.5 + 0.4 * hsh(i * 2.7);
      noteGlyph(ctx, nx, ny, 14 + hsh(i) * 16, i % 3 === 0 ? '♫' : '♪', i % 4 === 0 ? PAL.red : PAL.ink, (hsh(i * 9) - 0.5) * 0.7);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function drawMiniScene(ctx, id, t, w, h) {
    w = w || 284; h = h || 168;
    ctx.save();
    var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, PAL.paper); g.addColorStop(1, PAL.paper3);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // 아치 · 오선지
    ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(w * 0.1, h); ctx.lineTo(w * 0.1, h * 0.42); ctx.quadraticCurveTo(w * 0.1, h * 0.08, w * 0.32, h * 0.08); ctx.quadraticCurveTo(w * 0.54, h * 0.08, w * 0.54, h * 0.42); ctx.lineTo(w * 0.54, h); ctx.stroke(); ctx.restore();
    drawStaff(ctx, 8, h * 0.62, w - 16, t, { alpha: 0.4 });
    brushArc(ctx, w * 0.5, h * 0.48, 36, -2.2, 2.6, 9, PAL.red, 301);
    drawMetronome(ctx, w * 0.26, h * 0.9, 0.72, Math.sin(t * 6.8) * 0.38, t);
    drawKnight(ctx, w * 0.72, h * 0.93, 0.62, 'parry', t);
    // 음표 2개
    noteGlyph(ctx, w * 0.56, h * 0.28 + Math.sin(t * 2) * 3, 18, '♪', PAL.red, 0);
    noteGlyph(ctx, w * 0.86, h * 0.24 + Math.cos(t * 2.2) * 3, 16, '♫', PAL.ink, 0);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  //  초상화 7종 (원형 클립 · size 기준 정사각)
  // ---------------------------------------------------------------------------
  function drawPortrait(ctx, who, size) {
    size = size || 168;
    ctx.save();
    ctx.beginPath(); ctx.arc(size / 2, size / 2, size / 2 - 1.5, 0, TAU); ctx.clip();
    var g = ctx.createLinearGradient(0, 0, 0, size); g.addColorStop(0, '#F7F3E9'); g.addColorStop(1, '#D9D0BC');
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
    hatch(ctx, 0, 0, size, size, Math.max(5, size * 0.045), 1.1, PAL.ink, 1, 0.12);
    if (who === 'knight' || who === 'hero') {
      brushArc(ctx, size * 0.5, size * 0.5, size * 0.4, -2.4, 2.7, size * 0.065, PAL.red, 311);
      drawKnight(ctx, size * 0.5, size * 0.99, size / 168, 'idle', 0.4);
    } else if (who === 'metro') {
      brushArc(ctx, size * 0.5, size * 0.52, size * 0.38, -2.4, 2.7, size * 0.06, PAL.ink, 315);
      drawMetronome(ctx, size * 0.5, size * 0.94, size / 190, 0.28, 0);
      // 웃는 얼굴
      ell(ctx, size * 0.44, size * 0.62, size * 0.022, size * 0.03, PAL.ink, null);
      ell(ctx, size * 0.56, size * 0.62, size * 0.022, size * 0.03, PAL.ink, null);
      ctx.beginPath(); ctx.arc(size * 0.5, size * 0.66, size * 0.045, 0.15, Math.PI - 0.15); ctx.strokeStyle = PAL.red; ctx.lineWidth = Math.max(1.5, size * 0.016); ctx.stroke();
    } else if (who === 'violin' || who === 'tuba' || who === 'timpani' || who === 'demon') {
      brushArc(ctx, size * 0.5, size * 0.52, size * 0.4, 0, TAU, size * 0.05, who === 'demon' ? PAL.red : PAL.ink, 320 + who.length);
      var sc = size / 270;
      drawBoss(ctx, who, size * 0.5, size * 0.99, sc, 0.3, { pose: 'idle' });
    } else {
      // 나레이터 — 깃펜과 음표
      brush(ctx, size * 0.34, size * 0.72, size * 0.68, size * 0.26, size * 0.07, PAL.ink, 331);
      fillPoly(ctx, [[size * 0.62, size * 0.24], [size * 0.76, size * 0.36], [size * 0.7, size * 0.46], [size * 0.56, size * 0.34]], PAL.paper);
      strokePoly(ctx, [[size * 0.62, size * 0.24], [size * 0.76, size * 0.36], [size * 0.7, size * 0.46], [size * 0.56, size * 0.34]], 2, PAL.ink, true);
      noteGlyph(ctx, size * 0.36, size * 0.36, size * 0.24, '♪', PAL.red, -0.2);
    }
    ctx.restore();
    // 테두리
    ctx.save(); ctx.beginPath(); ctx.arc(size / 2, size / 2, size / 2 - 1.5, 0, TAU); ctx.strokeStyle = PAL.ink; ctx.lineWidth = Math.max(2.5, size * 0.02); ctx.stroke(); ctx.restore();
  }

  return {
    PALETTE: PAL, KNIGHT: KNIGHT, HALLS: HALLS, BOSSES: BOSSES, UPGRADES: UPGRADES, CODEX: CODEX,
    drawHall: drawHall, drawHallLive: drawHallLive,
    drawKnight: drawKnight, drawBoss: drawBoss, drawNote: drawNote, drawMetronome: drawMetronome,
    drawStaff: drawStaff, drawSlash: drawSlash, drawTitleScene: drawTitleScene, drawMiniScene: drawMiniScene,
    drawPortrait: drawPortrait, brush: brush, noteGlyph: noteGlyph
  };
})();
