/*!
 * abyss-cast-sprites.v2.js — [023] 어비스 캐스팅 ULTRA v2.0 코드 아트 모듈
 * 「수심계의 무전 기록 — 네 불씨와 등대의 맹세」
 *   v1.0 assets/code/abyss-cast-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/023-abyss-cast-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · v1.0 아트 전체(어부 아리·등불 오징어 루미·용머리 보트·미끼 바늘·심해왕 4종·어류 12종·장애물 4종·4해역 배경·HARPOON BURST 밤하늘·타이틀/허브 장면·초상화)
 *   · Portraits  — 초상화 9인(아리·루미·심해왕 4·전임 등대지기 할아버지·작살 보트 무전탑·항해 무전 로그)
 *                  × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
 *   · StoryBg    — 10시퀀스 해도/수심 측량 배경(수심 등고선·소나 링·나침반·부유물·수심 워터마크)
 *   · Etching    — 에칭 선화 일러스트 패널(판화 판 테두리 + 장면 10종 + 화자 잉크 듀오톤 + 캡션 플레이트 + 의성어 스탬프)
 *   · FX         — 판화 임팩트 프레임 · 의성어 컷인 · 에칭 그레인 · drawDepthAtmos(심해 입자·광선)
 *   · Scenes     — 타이틀 v2(심해 인장) · 진엔딩 카드 「등대의 맹세」
 *   · PaletteFX  — 필터 6종 실시간 스위처: none · neon · sepia · mono · ink · abyss
 * 사용: assets/code/abyss-cast-sprites.v2.js 로드 → window.AbyssCastSpritesV2
 *   예) AbyssCastSpritesV2.Portraits.draw(ctx, 'ari', 'resolve', 144, {t: 1.2});
 *       AbyssCastSpritesV2.Etching.drawPanel(ctx, 318, 300, cut, 'r1_in', t);
 *       AbyssCastSpritesV2.StoryBg.draw(ctx, 'true_end', t);
 *       AbyssCastSpritesV2.setFilter('ink'); AbyssCastSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/abyss-cast-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  var S = (function () {
  'use strict';
  var TAU = Math.PI * 2;

  var PAL = {
    ink: '#05101C', night: '#030A14',
    deep0: '#06131F', deep1: '#0A1E31', deep2: '#102E48', deep3: '#173E5E', deep4: '#21587E',
    paper: '#EDE6D3', paperDim: '#BFB8A2', mist: '#9FB9C8', mistDim: '#5E7A8E',
    cyan: '#39E2D2', glow: '#8DF7EC', teal: '#1DA6A2', seafoam: '#5FD3B8',
    gold: '#EFC25A', amber: '#DE8B30', red: '#D64A3C', ember: '#FF6B3A',
    plum: '#7A3E78', violet: '#9A6AE0', white: '#F4F8F7', steel: '#7C96A8'
  };
  var FONT = "'Noto Sans CJK KR','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif";
  var SERIF = "'Noto Serif CJK KR','Nanum Myeongjo','Batang',Georgia,serif";

  var FIELD = {
    W: 390, H: 800,
    viewTop: 136, viewBottom: 652, windowM: 62,
    hookMinX: 26, hookMaxX: 364, hookBaseR: 13,
    burstWaterY: 632, shotOriginX: 195, shotOriginY: 742
  };

  var REGIONS = [
    { id: 'r0', no: 1, name: '등대 얕은 만', en: 'LIGHTHOUSE SHALLOWS', maxDepth: 60, bossId: 'b0', bossDepth: 46,
      descent: 13, hazardRate: 0.075, clearReward: 90, par: 5,
      desc: '폭풍이 잠든 얕은 만. 등대 불빛이 마지막으로 닿는 바다.',
      mix: { mine: 0.7, jelly: 0.3 }, species: ['sardine', 'saury', 'bream'],
      accent: '#EFC25A', tint: '#0E3A55' },
    { id: 'r1', no: 2, name: '안개 난파선', en: 'FOG WRECK', maxDepth: 110, bossId: 'b1', bossDepth: 88,
      descent: 15, hazardRate: 0.09, clearReward: 140, par: 6,
      desc: '배들이 이끼 낀 돛을 접고 잠든 곳. 안개가 모든 소리를 삼킨다.',
      mix: { mine: 0.4, jelly: 0.3, net: 0.3 }, species: ['herring', 'ray', 'angler'],
      accent: '#8FB3C4', tint: '#123A4E' },
    { id: 'r2', no: 3, name: '열수구 심해', en: 'VENT ABYSS', maxDepth: 170, bossId: 'b2', bossDepth: 138,
      descent: 17, hazardRate: 0.105, clearReward: 200, par: 7,
      desc: '검은 연기가 솟는 굴뚝들. 끓는 물에서 사는 것들만이 이곳을 안다.',
      mix: { mine: 0.3, jelly: 0.25, net: 0.15, vent: 0.3 }, species: ['ribbon', 'hatchet', 'eel'],
      accent: '#DE8B30', tint: '#102C4A' },
    { id: 'r3', no: 4, name: '심연 크라켄 구덩이', en: "KRAKEN'S MAW", maxDepth: 240, bossId: 'b3', bossDepth: 198,
      descent: 19, hazardRate: 0.12, clearReward: 280, par: 8,
      desc: '빛이 닿지 않는 마지막 구덩이. 거대한 촉수가 등대 불씨를 감고 있다.',
      mix: { mine: 0.3, jelly: 0.2, net: 0.2, vent: 0.3 }, species: ['abyss_angler', 'octo', 'dragon'],
      accent: '#9A6AE0', tint: '#0A1B38' }
  ];

  var BOSSES = [
    { id: 'b0', region: 0, name: '등대지기 대왕도미', title: '등대 불씨를 삼킨 황금의 주인', en: 'LIGHTHOUSE WARDEN', hp: 120, r: 46,
      body: '#EFC25A', belly: '#F9E9BC', fin: '#C2432F', glow: '#FFD86B',
      quote: '등대 불씨는 내 것이다. 빛은 깊은 바다에 어울리지 않아.' },
    { id: 'b1', region: 1, name: '안개 난파선 유령상어', title: '안개에 잠긴 배들의 영원한 선장', en: 'FOG WRECK SHARK', hp: 190, r: 50,
      body: '#8FB3C4', belly: '#DCEAEE', fin: '#3A566C', glow: '#8DF7EC',
      quote: '난파한 배는 내 뱃창고다… 너도 함께 항해하겠나?' },
    { id: 'b2', region: 2, name: '열수구 화산아귀', title: '용암을 먹고 자란 심해의 포식자', en: 'VENT VOLCANO ANGLER', hp: 280, r: 54,
      body: '#DE8B30', belly: '#F5C36B', fin: '#8E2E21', glow: '#FFB347',
      quote: '끓는 물도 나를 멈추지 못한다. 작살이라면… 어디 한번.' },
    { id: 'b3', region: 3, name: '심연 크라켄', title: '심연 구덩이의 마지막 문지기', en: 'ABYSSAL KRAKEN', hp: 390, r: 60,
      body: '#7A3E78', belly: '#B46AB0', fin: '#3A1E45', glow: '#B06AF0',
      quote: '불씨를 돌려받으러 왔느냐… 심연 아래에서 마지막 춤을 추자.' }
  ];

  var SPECIES = [
    { id: 'sardine', name: '등대 정어리', en: 'Lantern Sardine', region: 0, r: 10, hp: 1, gems: 4, dmin: 6, dmax: 44, pattern: 'sine', spd: 1.1,
      pass: 'gem', pv: 0.10, pdesc: '보석 +10%', body: '#9FC7D8', belly: '#E8F3F4', fin: '#4C7D96', glow: '#8DF7EC' },
    { id: 'saury', name: '은빛 학꽁치', en: 'Silver Saury', region: 0, r: 9, hp: 1, gems: 6, dmin: 18, dmax: 58, pattern: 'dart', spd: 1.6,
      pass: 'reload', pv: 0.08, pdesc: '작살 연사 +8%', body: '#C9DCE4', belly: '#F4FAF9', fin: '#3B6B86', glow: '#39E2D2' },
    { id: 'bream', name: '황금 도미', en: 'Golden Bream', region: 0, r: 14, hp: 2, gems: 10, dmin: 26, dmax: 58, pattern: 'sine', spd: 0.8,
      pass: 'bossDmg', pv: 0.08, pdesc: '보스 피해 +8%', body: '#EFC25A', belly: '#F7E5AE', fin: '#C9862B', glow: '#FFD86B' },
    { id: 'herring', name: '안개 청어', en: 'Fog Herring', region: 1, r: 11, hp: 1, gems: 7, dmin: 62, dmax: 104, pattern: 'sine', spd: 1.0,
      pass: 'gem', pv: 0.12, pdesc: '보석 +12%', body: '#7FA9B8', belly: '#DCEBEC', fin: '#35596E', glow: '#A8F0E6' },
    { id: 'ray', name: '유령 가오리', en: 'Ghost Ray', region: 1, r: 17, hp: 2, gems: 13, dmin: 72, dmax: 108, pattern: 'bob', spd: 0.6,
      pass: 'reel', pv: 0.12, pdesc: '릴 속도 +12%', body: '#B8CFDD', belly: '#EFF7F7', fin: '#5A8298', glow: '#8DF7EC' },
    { id: 'angler', name: '랜턴 아귀', en: 'Lantern Angler', region: 1, r: 13, hp: 2, gems: 15, dmin: 80, dmax: 108, pattern: 'drift', spd: 0.7,
      pass: 'storm', pv: 0.15, pdesc: '폭풍 충전 +15%', body: '#3C5B78', belly: '#22384F', fin: '#1B2C40', glow: '#8DF7EC' },
    { id: 'ribbon', name: '화산 갈치', en: 'Vent Ribbonfish', region: 2, r: 10, hp: 1, gems: 10, dmin: 116, dmax: 160, pattern: 'sine', spd: 1.3,
      pass: 'bossDmg', pv: 0.10, pdesc: '보스 피해 +10%', body: '#D65B3C', belly: '#F2B36B', fin: '#8E2E21', glow: '#FFB347' },
    { id: 'hatchet', name: '심해 도끼고기', en: 'Deep Hatchetfish', region: 2, r: 12, hp: 2, gems: 14, dmin: 128, dmax: 168, pattern: 'bob', spd: 0.9,
      pass: 'lineMax', pv: 1, pdesc: '낚싯줄 최대 +1', body: '#8FA9B8', belly: '#E3EEF0', fin: '#40586C', glow: '#B9F3F0' },
    { id: 'eel', name: '열수구 전기뱀장어', en: 'Voltaic Eel', region: 2, r: 11, hp: 2, gems: 18, dmin: 142, dmax: 168, pattern: 'dart', spd: 1.5,
      pass: 'smash', pv: 0.15, pdesc: '닻 스매시 +15%', body: '#4FD0C0', belly: '#C8F7EE', fin: '#1E7A75', glow: '#8DF7EC' },
    { id: 'abyss_angler', name: '심연 아귀', en: 'Abyssal Angler', region: 3, r: 15, hp: 2, gems: 20, dmin: 184, dmax: 232, pattern: 'drift', spd: 0.6,
      pass: 'gem', pv: 0.15, pdesc: '보석 +15%', body: '#2C3F66', belly: '#182642', fin: '#131F36', glow: '#B06AF0' },
    { id: 'octo', name: '심연 문어', en: 'Abyss Octo', region: 3, r: 14, hp: 2, gems: 22, dmin: 194, dmax: 236, pattern: 'bob', spd: 0.8,
      pass: 'catchDmg', pv: 2, pdesc: '어획 1마리당 보스 피해 +2', body: '#8A4E88', belly: '#C88BC0', fin: '#4A2A55', glow: '#E08AE0' },
    { id: 'dragon', name: '어비스 용궁도미', en: 'Abyss Dragon Bream', region: 3, r: 18, hp: 3, gems: 40, dmin: 202, dmax: 238, pattern: 'sine', spd: 0.9,
      pass: 'dmgAll', pv: 0.12, pdesc: '모든 피해 +12%', body: '#F2D48A', belly: '#FBF0CF', fin: '#C2432F', glow: '#FFE9A8' }
  ];

  var UPGRADES = [
    { id: 'line', name: '낚싯줄 「심해 스파이럴」', ico: '🪝', max: 5, costs: [0, 60, 120, 200, 320],
      desc: '최대 내구도 3 (+Lv3·5에서 +1) · 릴 속도 +10%/Lv · 바늘 범위 +2/Lv' },
    { id: 'harpoon', name: '작살총 「어비스 발리스타」', ico: '🔱', max: 5, costs: [0, 60, 120, 200, 320],
      desc: '작살 위력 Lv3·5에서 +1 · 연사 +10%/Lv · 보스 작살 피해 +5/Lv' },
    { id: 'boat', name: '보트 「북풍의 고래」', ico: '⛵', max: 5, costs: [0, 60, 120, 200, 320],
      desc: '급하강 속도 +10%/Lv · 어획 한도 5 (+Lv2·4에서 +1) · 폭풍 충전 +10%/Lv' },
    { id: 'lantern', name: '등불 「바다불씨」', ico: '🏮', max: 5, costs: [0, 60, 120, 200, 320],
      desc: '보석 +10%/Lv · 미끼 유인 +3/Lv · 닻 스매시 보스 피해 +6/Lv' }
  ];

  var HAZARD_KINDS = ['mine', 'jelly', 'net', 'vent'];
  var HAZARD_INFO = {
    mine: { id: 'mine', name: '심해 기뢰', r: 20, desc: '닿으면 낚싯줄 -1 · 폭발' },
    jelly: { id: 'jelly', name: '전기 해파리', r: 16, desc: '닿으면 낚싯줄 -1 · 감전' },
    net: { id: 'net', name: '유령 그물', r: 24, desc: '닿으면 낚싯줄 -1 · 급감속' },
    vent: { id: 'vent', name: '열수구', r: 18, desc: '분출 중 닿으면 낚싯줄 -1' }
  };

  var REGION_MAP = {}, BOSS_MAP = {}, SPECIES_MAP = {};
  (function () {
    var i;
    for (i = 0; i < REGIONS.length; i++) REGION_MAP[REGIONS[i].id] = REGIONS[i];
    for (i = 0; i < BOSSES.length; i++) { BOSS_MAP[BOSSES[i].id] = BOSSES[i]; BOSSES[i].idx = i; }
    for (i = 0; i < SPECIES.length; i++) { SPECIES_MAP[SPECIES[i].id] = SPECIES[i]; SPECIES[i].idx = i; }
  })();

  var SPECIES_ORDER = SPECIES.map(function (s) { return s.id; });

  // ---------------------------------------------------------------------------
  //  그리기 기본 유틸 (목판화 해칭 공통)
  // ---------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hexA(hex, a) {
    if (!hex || hex.charAt(0) !== '#') return hex;
    var n = parseInt(hex.slice(1), 16);
    if (hex.length === 4) { var r = parseInt(hex[1] + hex[1], 16), g = parseInt(hex[2] + hex[2], 16), b = parseInt(hex[3] + hex[3], 16); return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')'; }
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
    c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
    c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.closePath();
  }
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
  function poly(c, pts, close) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    if (close !== false) c.closePath();
  }
  function star(c, x, y, r1, r2, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 === 0 ? r1 : r2, a = (rot || 0) + i * Math.PI / n;
      if (i === 0) c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    c.closePath();
  }
  function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
    c.save(); c.font = (size >= 15 ? '900 ' : '800 ') + size + 'px ' + (font || FONT);
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    if (stroke && sw) { c.lineWidth = sw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    if (fill) { c.fillStyle = fill; c.fillText(s, x, y); }
    c.restore();
  }
  function ink(c, w, color) { c.lineWidth = w || 2; c.strokeStyle = color || PAL.ink; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }

  // 목판화 해칭 — 사각형 영역에 평행 음각선
  function hatch(c, x, y, w, h, opts) {
    opts = opts || {};
    var gap = opts.gap || 5, ang = opts.angle == null ? -0.62 : opts.angle;
    var color = opts.color || PAL.paper, alpha = opts.alpha == null ? 0.16 : opts.alpha, lw = opts.lw || 1;
    var diag = Math.sqrt(w * w + h * h);
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = lw;
    c.translate(x + w / 2, y + h / 2); c.rotate(ang);
    for (var p = -diag / 2; p <= diag / 2; p += gap) { c.beginPath(); c.moveTo(-diag / 2, p); c.lineTo(diag / 2, p); c.stroke(); }
    c.restore();
  }
  // 임의 경로 내부 해칭 (호출 전 경로 함수가 path 를 만든다)
  function hatchInside(c, pathFn, bbox, opts) {
    opts = opts || {};
    var gap = opts.gap || 4, ang = opts.angle == null ? -0.62 : opts.angle;
    var color = opts.color || PAL.ink, alpha = opts.alpha == null ? 0.35 : opts.alpha, lw = opts.lw || 1;
    var x = bbox[0], y = bbox[1], w = bbox[2], h = bbox[3];
    var diag = Math.sqrt(w * w + h * h);
    c.save();
    c.beginPath(); pathFn(c); c.clip();
    c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = lw;
    c.translate(x + w / 2, y + h / 2); c.rotate(ang);
    for (var p = -diag / 2; p <= diag / 2; p += gap) { c.beginPath(); c.moveTo(-diag / 2, p); c.lineTo(diag / 2, p); c.stroke(); }
    c.restore();
  }
  function glowDot(c, x, y, r, color, alpha) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hexA(color, alpha == null ? 0.85 : alpha));
    g.addColorStop(0.45, hexA(color, (alpha == null ? 0.85 : alpha) * 0.35));
    g.addColorStop(1, hexA(color, 0));
    c.save(); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
  }
  function sparkle(c, x, y, r, color, a) {
    c.save(); c.globalAlpha = clamp(a == null ? 1 : a, 0, 1); c.fillStyle = color || PAL.glow;
    c.translate(x, y); c.beginPath();
    for (var i = 0; i < 8; i++) { var rr2 = i % 2 === 0 ? r : r * 0.28, ang = i * Math.PI / 4; var px = Math.cos(ang) * rr2, py = Math.sin(ang) * rr2; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
    c.closePath(); c.fill(); c.restore();
  }
  function eye(c, x, y, r, glow) {
    circle(c, x, y, r); c.fillStyle = PAL.paper; c.fill(); ink(c, 1.2, PAL.ink);
    circle(c, x + r * 0.18, y, r * 0.52); c.fillStyle = PAL.ink; c.fill();
    if (glow) { circle(c, x + r * 0.3, y - r * 0.2, r * 0.2); c.fillStyle = glow; c.fill(); }
    circle(c, x - r * 0.25, y - r * 0.28, r * 0.18); c.fillStyle = '#fff'; c.fill();
  }


  // ---------------------------------------------------------------------------
  //  목판화 파도 · 수면 · 등불
  // ---------------------------------------------------------------------------
  function drawWoodcutWave(c, x, y, w, h, t, color, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 1 : alpha; c.strokeStyle = color || PAL.paper; c.lineCap = 'round'; c.lineJoin = 'round';
    var rows = Math.max(1, Math.round(h / 10)), tt = t || 0;
    for (var r = 0; r < rows; r++) {
      var yy = y + r * 10, off = (r % 2) * 11 + ((tt * 14 * (r % 2 === 0 ? 1 : -0.7)) % 22);
      c.lineWidth = r === 0 ? 2.3 : 1.4;
      c.beginPath();
      for (var px = x - 24 + (off % 22); px < x + w + 24; px += 22) {
        c.moveTo(px, yy);
        c.quadraticCurveTo(px + 5.5, yy - 6.5, px + 11, yy);
        c.quadraticCurveTo(px + 16.5, yy + 4.5, px + 22, yy);
      }
      c.stroke();
    }
    c.restore();
  }

  function drawSurface(c, x, y, w, t, opts) {
    opts = opts || {};
    var col = opts.color || PAL.glow, tt = t || 0;
    c.save();
    var g = c.createLinearGradient(0, y - 8, 0, y + 46);
    g.addColorStop(0, hexA(PAL.cyan, 0.30)); g.addColorStop(0.28, hexA(PAL.cyan, 0.10)); g.addColorStop(1, hexA(PAL.cyan, 0));
    c.fillStyle = g; c.fillRect(x, y - 8, w, 54);
    c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath();
    var step = 26, shift = (tt * 20) % step;
    for (var px = x - step + shift; px < x + w + step; px += step) {
      c.moveTo(px, y);
      c.quadraticCurveTo(px + step * 0.25, y - 8, px + step * 0.5, y);
      c.quadraticCurveTo(px + step * 0.75, y + 6, px + step, y);
    }
    c.stroke();
    c.fillStyle = PAL.paper;
    for (var i = 0; i < 7; i++) {
      var fx = x + ((i * 61 + 17) % w), tw = 0.5 + 0.5 * Math.sin(tt * 2 + i * 1.7);
      c.globalAlpha = 0.35 + 0.4 * tw; circle(c, fx, y - 3 - tw * 2, 1.6 + tw); c.fill();
    }
    c.restore();
  }

  function drawLantern(c, x, y, s, t, color) {
    color = color || PAL.gold;
    c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
    glowDot(c, 0, 0, 26 + 4 * Math.sin((t || 0) * 4), color, 0.55);
    c.strokeStyle = PAL.ink; c.lineWidth = 2.2;
    rr(c, -6, -8, 12, 16, 3); c.fillStyle = hexA(color, 0.95); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-7, -8); c.lineTo(0, -13); c.lineTo(7, -8); c.closePath(); c.fillStyle = PAL.ink; c.fill();
    c.beginPath(); c.moveTo(-5, 8); c.lineTo(5, 8); c.stroke();
    c.fillStyle = PAL.white; circle(c, 0, 0, 2.4 + 0.5 * Math.sin((t || 0) * 6)); c.fill();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  주인공 아리 · 등불 오징어 루미 · 북유럽 용머리 보트
  // ---------------------------------------------------------------------------
  function drawHero(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var tt = t || 0, bob = Math.sin(tt * 2.2) * 1.2;
    c.save(); c.translate(x, y + bob); c.scale(s, s);
    // harpoon on back
    c.save(); c.rotate(0.22);
    c.strokeStyle = PAL.paper; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(15, 20); c.lineTo(24, -32); c.stroke();
    poly(c, [[21, -38], [29, -31], [30, -21], [24, -31]], true); c.fillStyle = PAL.steel; c.fill(); ink(c, 1.4, PAL.ink);
    c.restore();
    // boots
    c.fillStyle = PAL.ink; rr(c, -9, 17, 8, 8, 2); c.fill(); rr(c, 1, 17, 8, 8, 2); c.fill();
    // oilskin coat
    poly(c, [[-12, 16], [-9, -8], [9, -8], [12, 16], [0, 19]], true);
    c.fillStyle = PAL.gold; c.fill(); ink(c, 2, PAL.ink);
    c.save(); c.beginPath(); c.moveTo(-12, 16); c.lineTo(-9, -8); c.lineTo(-3, -8); c.lineTo(-5, 17); c.closePath(); c.clip();
    c.strokeStyle = hexA(PAL.ink, 0.5); c.lineWidth = 1; for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-12 + i * 2, -8); c.lineTo(-9 + i * 2, 18); c.stroke(); }
    c.restore();
    // cyan scarf
    c.fillStyle = PAL.cyan; c.beginPath(); c.ellipse(0, -9, 9, 3.6, 0, 0, TAU); c.fill(); ink(c, 1.6, PAL.ink);
    c.beginPath(); c.moveTo(5, -8); c.lineTo(12 + Math.sin(tt * 3) * 2, 2); c.lineTo(8, 3); c.lineTo(3, -5); c.closePath(); c.fill(); c.stroke();
    // head
    circle(c, 0, -19, 8.2); c.fillStyle = '#F2D3B3'; c.fill(); ink(c, 1.8, PAL.ink);
    c.beginPath(); c.arc(0, -20, 8.2, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(6, -16); c.lineTo(-6, -16); c.closePath(); c.fillStyle = '#26313D'; c.fill();
    // knit beanie
    c.beginPath(); c.arc(0, -22, 8.6, Math.PI, TAU); c.closePath(); c.fillStyle = PAL.paper; c.fill(); ink(c, 1.8, PAL.ink);
    c.fillStyle = PAL.paper; rr(c, -9, -24, 18, 4.4, 2); c.fill(); ink(c, 1.6, PAL.ink);
    circle(c, 0, -32, 3); c.fillStyle = PAL.cyan; c.fill(); ink(c, 1.4, PAL.ink);
    // face
    circle(c, -3, -19, 1.3); c.fillStyle = PAL.ink; c.fill(); circle(c, 3, -19, 1.3); c.fill();
    c.beginPath(); c.arc(0, -15.5, 2.4, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = PAL.ink; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = hexA(PAL.red, 0.5); circle(c, -5.4, -16.4, 1.6); c.fill(); circle(c, 5.4, -16.4, 1.6); c.fill();
    c.restore();
  }

  function drawLumi(c, x, y, s, t, opts) {
    s = s || 1; var tt = t || 0, bob = Math.sin(tt * 3.1) * 3;
    c.save(); c.translate(x, y + bob); c.scale(s, s);
    glowDot(c, 0, 0, 24, PAL.cyan, 0.5);
    c.beginPath(); c.moveTo(0, -13); c.quadraticCurveTo(10, -4, 6, 6); c.quadraticCurveTo(0, 10, -6, 6); c.quadraticCurveTo(-10, -4, 0, -13); c.closePath();
    c.fillStyle = PAL.cyan; c.fill(); ink(c, 1.8, PAL.ink);
    poly(c, [[-6, -9], [-14, -14], [-8, -3]], true); c.fillStyle = PAL.glow; c.fill(); ink(c, 1.4, PAL.ink);
    poly(c, [[6, -9], [14, -14], [8, -3]], true); c.fillStyle = PAL.glow; c.fill(); ink(c, 1.4, PAL.ink);
    c.strokeStyle = PAL.glow; c.lineWidth = 2.2; c.lineCap = 'round';
    for (var i = -1; i <= 1; i++) {
      c.beginPath(); c.moveTo(i * 3, 7);
      c.quadraticCurveTo(i * 4 + Math.sin(tt * 5 + i) * 3, 13, i * 3 + Math.sin(tt * 4 + i) * 4, 18); c.stroke();
    }
    circle(c, -3, -2, 2.2); c.fillStyle = PAL.ink; c.fill(); circle(c, 3, -2, 2.2); c.fill();
    circle(c, -3.6, -2.8, 0.8); c.fillStyle = '#fff'; c.fill(); circle(c, 2.4, -2.8, 0.8); c.fill();
    c.restore();
  }

  function drawBoat(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var tt = t || 0, bob = opts.noBob ? 0 : Math.sin(tt * 1.8) * 2.2, tilt = opts.noBob ? 0 : Math.sin(tt * 1.3) * 0.025;
    c.save(); c.translate(x, y + bob); c.rotate(tilt); c.scale(s, s);
    c.save(); c.globalAlpha = 0.35; c.fillStyle = PAL.night; c.beginPath(); c.ellipse(0, 13, 46, 7, 0, 0, TAU); c.fill(); c.restore();
    // hull
    c.beginPath();
    c.moveTo(-46, -8); c.quadraticCurveTo(-40, 14, -18, 17); c.lineTo(22, 17); c.quadraticCurveTo(42, 14, 48, -10);
    c.quadraticCurveTo(26, -2, 0, -2); c.quadraticCurveTo(-24, -2, -46, -8); c.closePath();
    c.fillStyle = '#6B3F2A'; c.fill(); ink(c, 2.4, PAL.ink);
    // strakes
    c.strokeStyle = hexA(PAL.ink, 0.65); c.lineWidth = 1.4;
    for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-42 + i * 2, -2 + i * 5.5); c.quadraticCurveTo(0, 4 + i * 5.5, 44 - i * 2, -4 + i * 5); c.stroke(); }
    // hull hatch shade
    c.save(); c.beginPath(); c.moveTo(-46, -8); c.quadraticCurveTo(-40, 14, -18, 17); c.lineTo(-4, 17); c.lineTo(-6, -2); c.closePath(); c.clip();
    c.strokeStyle = hexA(PAL.paper, 0.28); c.lineWidth = 1;
    for (var hx = -46; hx < 0; hx += 5) { c.beginPath(); c.moveTo(hx, 18); c.lineTo(hx + 8, -4); c.stroke(); }
    c.restore();
    // shields
    var shC = [PAL.gold, PAL.cyan, PAL.red];
    for (var j = 0; j < 3; j++) {
      var sx = -22 + j * 20;
      circle(c, sx, 5, 6.2); c.fillStyle = shC[j]; c.fill(); ink(c, 1.8, PAL.ink);
      c.beginPath(); c.moveTo(sx - 6, 5); c.lineTo(sx + 6, 5); c.moveTo(sx, -1); c.lineTo(sx, 11); c.strokeStyle = PAL.ink; c.lineWidth = 1.2; c.stroke();
    }
    // dragon prow (left)
    c.beginPath();
    c.moveTo(-44, -7); c.quadraticCurveTo(-62, -18, -58, -34); c.quadraticCurveTo(-54, -44, -44, -40);
    c.quadraticCurveTo(-49, -34, -47, -26); c.quadraticCurveTo(-43, -16, -36, -6); c.closePath();
    c.fillStyle = '#8A5638'; c.fill(); ink(c, 2.2, PAL.ink);
    circle(c, -51, -36, 2); c.fillStyle = PAL.cyan; c.fill(); ink(c, 1, PAL.ink);
    // stern curl (right)
    c.beginPath(); c.moveTo(46, -9); c.quadraticCurveTo(58, -16, 56, -28); c.quadraticCurveTo(54, -34, 47, -32);
    c.strokeStyle = '#8A5638'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
    c.strokeStyle = PAL.ink; c.lineWidth = 1.6; c.stroke();
    // lantern pole at prow
    c.strokeStyle = PAL.ink; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-40, -8); c.lineTo(-36, -34); c.stroke();
    drawLantern(c, -34, -26, 0.85, tt * 1.4, PAL.gold);
    // splash
    c.strokeStyle = PAL.glow; c.lineWidth = 1.8; c.globalAlpha = 0.8;
    c.beginPath(); c.moveTo(-50, 12); c.quadraticCurveTo(-44, 16, -36, 12); c.stroke();
    c.beginPath(); c.moveTo(36, 12); c.quadraticCurveTo(44, 16, 52, 11); c.stroke();
    c.restore();
  }

  function drawHook(c, x, y, s, t, opts) {
    s = s || 1; var tt = t || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    glowDot(c, 0, 2, 27, PAL.cyan, 0.42 + 0.12 * Math.sin(tt * 5));
    c.strokeStyle = PAL.paper; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -21); c.lineTo(0, -4); c.stroke();
    circle(c, 0, -22, 3); c.strokeStyle = PAL.steel; c.lineWidth = 2.4; c.stroke();
    c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 5); c.quadraticCurveTo(0, 15, 8, 15); c.quadraticCurveTo(14, 15, 14, 7);
    c.strokeStyle = PAL.ink; c.lineWidth = 5.4; c.stroke();
    c.strokeStyle = PAL.steel; c.lineWidth = 2.6; c.stroke();
    poly(c, [[14, 7], [19, 3], [16, 11]], true); c.fillStyle = PAL.steel; c.fill(); ink(c, 1.2, PAL.ink);
    circle(c, -1, 2, 5.2); c.fillStyle = PAL.cyan; c.fill(); ink(c, 1.6, PAL.ink);
    circle(c, -2.4, 0.4, 1.8); c.fillStyle = PAL.white; c.fill();
    c.restore();
  }

  function drawGem(c, x, y, r, t, opts) {
    opts = opts || {}; var a = opts.alpha == null ? 1 : opts.alpha;
    c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(opts.rot || 0);
    glowDot(c, 0, 0, r * 2.4, PAL.glow, 0.4);
    poly(c, [[0, -r], [r * 0.82, -r * 0.28], [0, r], [-r * 0.82, -r * 0.28]], true);
    c.fillStyle = PAL.cyan; c.fill(); ink(c, 1.6, PAL.ink);
    poly(c, [[0, -r], [r * 0.82, -r * 0.28], [0, -r * 0.15]], true); c.fillStyle = PAL.glow; c.fill();
    poly(c, [[0, -r * 0.15], [r * 0.82, -r * 0.28], [0, r]], true); c.fillStyle = hexA(PAL.teal, 0.85); c.fill();
    c.beginPath(); c.moveTo(-r * 0.82, -r * 0.28); c.lineTo(r * 0.82, -r * 0.28); c.moveTo(0, -r * 0.15); c.lineTo(0, r); c.strokeStyle = PAL.ink; c.lineWidth = 1.2; c.stroke();
    sparkle(c, -r * 0.3, -r * 0.55, r * 0.42, PAL.white, 0.9);
    c.restore();
  }

  function drawStormAnchor(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.glow !== false) glowDot(c, 0, 0, 46, PAL.cyan, 0.5 + 0.12 * Math.sin((t || 0) * 6));
    // ring
    circle(c, 0, -30, 8); c.strokeStyle = PAL.ink; c.lineWidth = 7; c.stroke();
    c.strokeStyle = PAL.steel; c.lineWidth = 3.4; c.stroke();
    // shank
    c.beginPath(); c.moveTo(0, -22); c.lineTo(0, 28); c.strokeStyle = PAL.ink; c.lineWidth = 10; c.lineCap = 'round'; c.stroke();
    c.strokeStyle = PAL.paper; c.lineWidth = 5; c.stroke();
    // cross stock
    c.beginPath(); c.moveTo(-16, -14); c.lineTo(16, -14); c.strokeStyle = PAL.ink; c.lineWidth = 9; c.stroke();
    c.strokeStyle = PAL.steel; c.lineWidth = 4.4; c.stroke();
    // flukes
    c.beginPath(); c.moveTo(-28, 16); c.quadraticCurveTo(-24, 34, 0, 32); c.quadraticCurveTo(24, 34, 28, 16);
    c.strokeStyle = PAL.ink; c.lineWidth = 11; c.stroke();
    c.strokeStyle = PAL.paper; c.lineWidth = 5.6; c.stroke();
    poly(c, [[-28, 16], [-36, 6], [-20, 12]], true); c.fillStyle = PAL.paper; c.fill(); ink(c, 2, PAL.ink);
    poly(c, [[28, 16], [36, 6], [20, 12]], true); c.fillStyle = PAL.paper; c.fill(); ink(c, 2, PAL.ink);
    // cyan runes on shank
    c.fillStyle = PAL.cyan;
    for (var i = 0; i < 3; i++) { circle(c, 0, -4 + i * 10, 2); c.fill(); }
    c.restore();
  }

  function drawHarpoon(c, x, y, ang, len, opts) {
    opts = opts || {}; len = len || 42;
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    glowDot(c, len * 0.4, 0, len * 0.7, PAL.cyan, 0.35);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(len, 0); c.strokeStyle = PAL.ink; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
    c.strokeStyle = PAL.paper; c.lineWidth = 3; c.stroke();
    poly(c, [[len + 12, 0], [len - 2, -7], [len + 2, 0], [len - 2, 7]], true);
    c.fillStyle = PAL.steel; c.fill(); ink(c, 1.6, PAL.ink);
    c.strokeStyle = PAL.cyan; c.lineWidth = 1.6; c.beginPath(); c.moveTo(len * 0.35, -4); c.lineTo(len * 0.35, 4); c.stroke();
    c.restore();
  }


  // ---------------------------------------------------------------------------
  //  어류 12종 (각 종별 개성 실루엣 + 목판화 해칭)
  // ---------------------------------------------------------------------------
  function drawFish(c, speciesId, x, y, r, t, opts) {
    opts = opts || {};
    var sp = SPECIES_MAP[speciesId] || SPECIES[0];
    var k = (r || sp.r) / 12;
    var dir = opts.dir === -1 ? -1 : 1;
    c.save();
    c.translate(x, y);
    if (opts.rot) c.rotate(opts.rot);
    c.scale(dir * k, k);
    var tt = t || 0, i;
    switch (sp.id) {
      case 'sardine': {
        poly(c, [[-9, 0], [-18, -6.4], [-14, 0], [-18, 6.4]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.5, PAL.ink);
        ell(c, 0, 0, 12, 5.6); c.fillStyle = sp.body; c.fill(); ink(c, 1.7, PAL.ink);
        c.save(); ell(c, 0, 0, 12, 5.6); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-12, 1.4, 24, 8);
        c.strokeStyle = hexA(PAL.ink, 0.45); c.lineWidth = 0.9;
        for (i = -10; i < 10; i += 3) { c.beginPath(); c.moveTo(i, -6); c.lineTo(i + 3, 0); c.stroke(); }
        c.restore();
        poly(c, [[-4, -5], [2, -9.5], [6, -5]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        c.beginPath(); c.moveTo(-9, 0); c.lineTo(10, 0); c.strokeStyle = hexA(sp.glow, 0.95); c.lineWidth = 1.2; c.stroke();
        eye(c, 7.6, -1.4, 2.3, sp.glow);
        break;
      }
      case 'saury': {
        poly(c, [[-12, 0], [-20, -4.6], [-17, 0], [-20, 4.6]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.4, PAL.ink);
        poly(c, [[13, -0.7], [25, 0], [13, 2]], true); c.fillStyle = sp.body; c.fill(); ink(c, 1.4, PAL.ink);
        ell(c, 1, 0, 13, 3.5); c.fillStyle = sp.body; c.fill(); ink(c, 1.6, PAL.ink);
        c.save(); ell(c, 1, 0, 13, 3.5); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-12, 0.9, 28, 4);
        c.strokeStyle = hexA(PAL.ink, 0.42); c.lineWidth = 0.8;
        for (i = -8; i < 13; i += 3) { c.beginPath(); c.moveTo(i, -4); c.lineTo(i + 1.5, 0); c.stroke(); }
        c.restore();
        c.beginPath(); c.moveTo(-8, 0); c.lineTo(12, 0); c.strokeStyle = hexA(sp.glow, 0.95); c.lineWidth = 1.4; c.stroke();
        poly(c, [[-9, -3], [-5, -7.4], [-1, -3]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        eye(c, 9.6, -0.9, 2, sp.glow);
        break;
      }
      case 'bream': {
        poly(c, [[-8, 0], [-17, -8], [-14, 0], [-17, 8]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.5, PAL.ink);
        poly(c, [[-6, -7], [-3, -12.5], [0, -8], [3, -12.5], [6, -7]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        c.beginPath(); c.ellipse(0, 0, 11, 8.6, 0, 0, TAU); c.fillStyle = sp.body; c.fill(); ink(c, 1.8, PAL.ink);
        c.save(); c.beginPath(); c.ellipse(0, 0, 11, 8.6, 0, 0, TAU); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-11, 2.2, 22, 8);
        c.strokeStyle = hexA(PAL.ink, 0.42); c.lineWidth = 1.1;
        for (i = -7; i <= 7; i += 3.5) { c.beginPath(); c.moveTo(i, -9); c.quadraticCurveTo(i + 1.2, 0, i - 0.5, 9); c.stroke(); }
        c.restore();
        poly(c, [[1, 2], [5, 7], [-1, 6]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        c.beginPath(); c.arc(6, 1.2, 3, 0.2, 1.2); c.strokeStyle = hexA(sp.glow, 0.9); c.lineWidth = 1.4; c.stroke();
        eye(c, 6.6, -1.8, 2.7, sp.glow);
        break;
      }
      case 'herring': {
        poly(c, [[-9, 0], [-17, -5.4], [-14, 0], [-17, 5.4]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.4, PAL.ink);
        ell(c, 0, 0, 11.5, 5.2); c.fillStyle = sp.body; c.fill(); ink(c, 1.7, PAL.ink);
        c.save(); ell(c, 0, 0, 11.5, 5.2); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-12, 1.2, 24, 6);
        c.fillStyle = hexA(PAL.ink, 0.5);
        for (i = -8; i <= 8; i += 4) { circle(c, i, -2.2, 0.9); c.fill(); }
        c.strokeStyle = hexA(PAL.glow, 0.7); c.lineWidth = 0.9;
        for (i = -9; i < 9; i += 4) { c.beginPath(); c.moveTo(i, 2.4); c.lineTo(i + 2.4, 2.4); c.stroke(); }
        c.restore();
        poly(c, [[-3, -4.4], [1, -8.4], [4, -4.4]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.1, PAL.ink);
        eye(c, 7.4, -1.2, 2.2, sp.glow);
        break;
      }
      case 'ray': {
        var flap = Math.sin(tt * 3.2) * 2.4;
        c.beginPath();
        c.moveTo(0, -3);
        c.quadraticCurveTo(-10, -10 + flap, -20, -2 - flap * 0.6);
        c.quadraticCurveTo(-12, 3, -5, 4.6);
        c.quadraticCurveTo(0, 6.4, 5, 4.6);
        c.quadraticCurveTo(12, 3, 20, -2 - flap * 0.6);
        c.quadraticCurveTo(10, -10 + flap, 0, -3);
        c.closePath();
        c.fillStyle = sp.body; c.fill(); ink(c, 1.8, PAL.ink);
        c.save(); c.clip();
        c.fillStyle = hexA(sp.belly, 0.85); c.fillRect(-20, 2, 40, 8);
        c.strokeStyle = hexA(PAL.ink, 0.4); c.lineWidth = 0.9;
        for (i = -14; i <= 14; i += 4) { c.beginPath(); c.moveTo(i, -10); c.lineTo(i * 0.6, 6); c.stroke(); }
        c.restore();
        c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(2 + Math.sin(tt * 4) * 3, 13, Math.sin(tt * 4) * 4, 20);
        c.strokeStyle = sp.fin; c.lineWidth = 1.9; c.lineCap = 'round'; c.stroke();
        glowDot(c, 0, 0, 16, sp.glow, 0.35);
        circle(c, -3, -1.6, 1.3); c.fillStyle = PAL.ink; c.fill(); circle(c, 3, -1.6, 1.3); c.fill();
        c.fillStyle = hexA(sp.glow, 0.8); circle(c, -6, 1, 1); c.fill(); circle(c, 6, 1, 1); c.fill();
        break;
      }
      case 'angler': {
        poly(c, [[-7, 0], [-16, -6], [-13, 0], [-16, 6]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.5, PAL.ink);
        ell(c, 0, 0, 11, 8); c.fillStyle = sp.body; c.fill(); ink(c, 1.8, PAL.ink);
        c.save(); c.beginPath(); c.ellipse(0, 0, 11, 8, 0, 0, TAU); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-11, 2.5, 22, 7);
        c.strokeStyle = hexA(PAL.paper, 0.24); c.lineWidth = 1;
        for (i = -8; i < 8; i += 4) { c.beginPath(); c.moveTo(i, -8); c.lineTo(i + 5, 8); c.stroke(); }
        c.restore();
        c.beginPath(); c.moveTo(3, 3); c.lineTo(11, 5); c.strokeStyle = PAL.ink; c.lineWidth = 1.8; c.stroke();
        poly(c, [[5, 3.6], [6, 6.2], [7.5, 3.9]], true); c.fillStyle = PAL.paper; c.fill();
        poly(c, [[8, 4.2], [9, 6.6], [10, 4.6]], true); c.fillStyle = PAL.paper; c.fill();
        c.beginPath(); c.moveTo(2, -8); c.quadraticCurveTo(6, -17, 13, -13); c.strokeStyle = PAL.ink; c.lineWidth = 2.2; c.stroke();
        glowDot(c, 13, -12, 12, sp.glow, 0.7);
        circle(c, 13, -12, 3.2); c.fillStyle = sp.glow; c.fill(); ink(c, 1.2, PAL.ink);
        eye(c, 5.2, -2.2, 2.4, sp.glow);
        break;
      }
      case 'ribbon': {
        var rp = [];
        for (i = 0; i <= 8; i++) { var rx = -19 + i * 4.3; rp.push([rx, Math.sin(tt * 3 + i * 0.85) * 2.6]); }
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(rp[0][0], rp[0][1]);
        for (i = 1; i < rp.length; i++) c.lineTo(rp[i][0], rp[i][1]);
        c.strokeStyle = PAL.ink; c.lineWidth = 7; c.stroke();
        c.strokeStyle = sp.body; c.lineWidth = 4.2; c.stroke();
        c.strokeStyle = hexA(sp.belly, 0.9); c.lineWidth = 1.3; c.stroke();
        // dorsal frill
        c.strokeStyle = sp.fin; c.lineWidth = 2.2;
        c.beginPath();
        for (i = 0; i < rp.length - 1; i++) { c.moveTo(rp[i][0], rp[i][1] - 2); c.lineTo(rp[i][0] - 1.4, rp[i][1] - 6.4); }
        c.stroke();
        var hxr = rp[rp.length - 1][0], hyr = rp[rp.length - 1][1];
        circle(c, hxr + 1.6, hyr, 3.8); c.fillStyle = sp.body; c.fill(); ink(c, 1.4, PAL.ink);
        eye(c, hxr + 2.6, hyr - 0.8, 1.7, sp.glow);
        break;
      }
      case 'hatchet': {
        poly(c, [[-9, 0], [-17, -5.2], [-14, 0], [-17, 5.2]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.4, PAL.ink);
        c.beginPath();
        c.moveTo(10, 0);
        c.quadraticCurveTo(4, -8.4, -8, -4.2);
        c.lineTo(-9.5, 0);
        c.lineTo(-8, 4.2);
        c.quadraticCurveTo(2, 10.4, 10, 2);
        c.closePath();
        c.fillStyle = sp.body; c.fill(); ink(c, 1.8, PAL.ink);
        c.save(); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-10, 1, 22, 10);
        c.strokeStyle = hexA(PAL.ink, 0.42); c.lineWidth = 0.9;
        for (i = -6; i < 8; i += 3) { c.beginPath(); c.moveTo(i, -8); c.lineTo(i + 2, 10); c.stroke(); }
        c.restore();
        poly(c, [[-6, -4], [0, -9.4], [4, -5]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.1, PAL.ink);
        c.fillStyle = hexA(sp.glow, 0.9);
        for (i = -4; i <= 4; i += 4) { circle(c, i, 5.6, 1.1); c.fill(); }
        eye(c, 6.4, -1.4, 2.6, sp.glow);
        break;
      }
      case 'eel': {
        var ep = [];
        for (i = 0; i <= 9; i++) { var ex = -20 + i * 4; ep.push([ex, Math.sin(tt * 4 + i * 1.05) * 3.2]); }
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(ep[0][0], ep[0][1]);
        for (i = 1; i < ep.length; i++) c.lineTo(ep[i][0], ep[i][1]);
        c.strokeStyle = PAL.ink; c.lineWidth = 8; c.stroke();
        c.strokeStyle = sp.body; c.lineWidth = 4.8; c.stroke();
        c.strokeStyle = hexA(sp.belly, 0.95); c.lineWidth = 1.2; c.stroke();
        // electric zigzags
        c.strokeStyle = hexA(PAL.white, 0.85); c.lineWidth = 1.2;
        for (i = 2; i < ep.length - 1; i += 2) {
          var epx = ep[i][0], epy = ep[i][1];
          c.beginPath(); c.moveTo(epx - 3, epy - 4); c.lineTo(epx, epy - 7.5); c.lineTo(epx + 2, epy - 4.5); c.lineTo(epx + 4, epy - 8); c.stroke();
          c.beginPath(); c.moveTo(epx - 3, epy + 4); c.lineTo(epx, epy + 7.5); c.lineTo(epx + 2, epy + 4.5); c.stroke();
        }
        var ehx = ep[ep.length - 1][0], ehy = ep[ep.length - 1][1];
        circle(c, ehx + 1.8, ehy, 4); c.fillStyle = sp.body; c.fill(); ink(c, 1.5, PAL.ink);
        eye(c, ehx + 2.6, ehy - 0.8, 1.8, sp.glow);
        break;
      }
      case 'abyss_angler': {
        poly(c, [[-8, 0], [-18, -7], [-15, 0], [-18, 7]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.5, PAL.ink);
        ell(c, 0, 0, 12, 9.4); c.fillStyle = sp.body; c.fill(); ink(c, 1.9, PAL.ink);
        c.save(); c.beginPath(); c.ellipse(0, 0, 12, 9.4, 0, 0, TAU); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-12, 3.2, 24, 8);
        c.strokeStyle = hexA(PAL.violet, 0.35); c.lineWidth = 1;
        for (i = -9; i < 9; i += 4) { c.beginPath(); c.moveTo(i, -10); c.lineTo(i + 5, 10); c.stroke(); }
        c.restore();
        // huge crescent jaw + long fangs
        c.beginPath(); c.moveTo(2, 2); c.quadraticCurveTo(7, 7, 12.6, 3.2); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();
        c.fillStyle = PAL.paper;
        poly(c, [[4, 3.4], [4.6, 7.2], [6.4, 4]], true); c.fill(); poly(c, [[7.4, 4.4], [8, 8], [9.6, 4.6]], true); c.fill(); poly(c, [[10, 4.4], [10.6, 7.2], [11.8, 3.8]], true); c.fill();
        // big purple lure
        c.beginPath(); c.moveTo(1, -9.4); c.quadraticCurveTo(5, -20, 14, -16); c.strokeStyle = PAL.ink; c.lineWidth = 2.4; c.stroke();
        glowDot(c, 14, -15, 15, sp.glow, 0.75);
        circle(c, 14, -15, 4); c.fillStyle = sp.glow; c.fill(); ink(c, 1.2, PAL.ink);
        eye(c, 5.6, -2.6, 2.6, sp.glow);
        break;
      }
      case 'octo': {
        // tentacles
        c.strokeStyle = PAL.ink; c.lineWidth = 5.4; c.lineCap = 'round';
        for (i = -2; i <= 2; i++) {
          c.beginPath(); c.moveTo(i * 3.4, 3);
          c.quadraticCurveTo(i * 5 + Math.sin(tt * 3 + i) * 4, 11, i * 4 + Math.sin(tt * 2.4 + i * 1.3) * 5, 18);
          c.stroke();
        }
        c.strokeStyle = sp.body; c.lineWidth = 3;
        for (i = -2; i <= 2; i++) {
          c.beginPath(); c.moveTo(i * 3.4, 3);
          c.quadraticCurveTo(i * 5 + Math.sin(tt * 3 + i) * 4, 11, i * 4 + Math.sin(tt * 2.4 + i * 1.3) * 5, 18);
          c.stroke();
        }
        // head
        ell(c, 0, -2.6, 9.4, 8.6); c.fillStyle = sp.body; c.fill(); ink(c, 1.8, PAL.ink);
        c.save(); ell(c, 0, -2.6, 9.4, 8.6); c.clip();
        c.fillStyle = hexA(PAL.ink, 0.4); for (i = -8; i <= 8; i += 3) { c.beginPath(); c.moveTo(i, -11); c.lineTo(i + 2.5, 5); c.strokeStyle = hexA(PAL.paper, 0.22); c.lineWidth = 1; c.stroke(); }
        c.restore();
        // eyes
        circle(c, -3.4, -3, 3.2); c.fillStyle = PAL.paper; c.fill(); ink(c, 1.3, PAL.ink);
        circle(c, 3.4, -3, 3.2); c.fillStyle = PAL.paper; c.fill(); ink(c, 1.3, PAL.ink);
        circle(c, -3, -2.6, 1.6); c.fillStyle = PAL.ink; c.fill(); circle(c, 3.8, -2.6, 1.6); c.fill();
        c.fillStyle = sp.glow; circle(c, -2.4, -3.2, 0.6); c.fill(); circle(c, 4.4, -3.2, 0.6); c.fill();
        // little siphon
        poly(c, [[8, -1], [12.5, -3], [10, 1]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        break;
      }
      case 'dragon':
      default: {
        // flowing tail
        poly(c, [[-8, 0], [-19, -9], [-15, 0], [-19, 9], [-13, 4]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.5, PAL.ink);
        // horns
        c.strokeStyle = PAL.ink; c.lineWidth = 3.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(4, -9); c.quadraticCurveTo(6, -15, 11, -15); c.stroke();
        c.beginPath(); c.moveTo(-1, -9); c.quadraticCurveTo(-2, -14, -6, -15); c.stroke();
        c.strokeStyle = sp.fin; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(4, -9); c.quadraticCurveTo(6, -15, 11, -15); c.stroke();
        c.beginPath(); c.moveTo(-1, -9); c.quadraticCurveTo(-2, -14, -6, -15); c.stroke();
        // dorsal flame-fin
        poly(c, [[-7, -6], [-4, -13], [0, -8], [3, -13], [6, -8]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        // body
        c.beginPath(); c.ellipse(0, 0, 11.6, 8.8, 0, 0, TAU); c.fillStyle = sp.body; c.fill(); ink(c, 1.9, PAL.ink);
        c.save(); c.beginPath(); c.ellipse(0, 0, 11.6, 8.8, 0, 0, TAU); c.clip();
        c.fillStyle = sp.belly; c.fillRect(-12, 2.6, 24, 8);
        c.strokeStyle = hexA(PAL.ink, 0.45); c.lineWidth = 1.1;
        for (i = -8; i <= 8; i += 3.4) { c.beginPath(); c.arc(i, 0, 4.6, -1.1, 1.1); c.stroke(); }
        c.restore();
        glowDot(c, 0, 0, 18, sp.glow, 0.35);
        // whiskers
        c.strokeStyle = sp.glow; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(10, 2); c.quadraticCurveTo(17, 3 + Math.sin(tt * 3) * 2, 19, 8); c.stroke();
        c.beginPath(); c.moveTo(9, 4); c.quadraticCurveTo(14, 7 + Math.sin(tt * 3 + 1) * 2, 15, 12); c.stroke();
        // pectoral fin
        poly(c, [[1, 2], [6, 8], [-2, 6.4]], true); c.fillStyle = sp.fin; c.fill(); ink(c, 1.2, PAL.ink);
        eye(c, 6.8, -1.8, 2.8, sp.glow);
        break;
      }
    }
    if (opts.flash) {
      circle(c, 0, 0, 15); c.fillStyle = 'rgba(255,255,255,' + Math.min(0.85, opts.flash * 4).toFixed(3) + ')'; c.fill();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  심해 보스 4종 (s = 반지름 기준, 기본 48)
  // ---------------------------------------------------------------------------
  function drawBoss(c, bossId, x, y, s, t, opts) {
    opts = opts || {}; s = s || 48;
    var b = BOSS_MAP[bossId] || BOSSES[0];
    var k = s / 48, tt = t || 0;
    var dir = opts.dir === 1 ? 1 : -1;
    c.save(); c.translate(x, y); c.scale(dir * k, k);
    if (opts.enrage) glowDot(c, 0, 0, 86, PAL.red, 0.35 + 0.15 * Math.sin(tt * 6));
    else glowDot(c, 0, 0, 76, b.glow, 0.22 + 0.1 * Math.sin(tt * 3));
    var i;
    if (b.id === 'b0') {
      // 등대지기 대왕도미 — 황금 도미 + 머리의 등대
      poly(c, [[-34, 0], [-64, -30], [-54, 0], [-64, 30], [-36, 12]], true); c.fillStyle = b.fin; c.fill(); ink(c, 3, PAL.ink);
      c.save(); c.beginPath(); c.moveTo(-34, 0); c.lineTo(-64, -30); c.lineTo(-54, 0); c.closePath(); c.clip();
      hatch(c, -68, -32, 40, 36, { gap: 5, angle: 0.5, color: PAL.paper, alpha: 0.35, lw: 1.2 }); c.restore();
      // dorsal spikes
      poly(c, [[-22, -30], [-16, -50], [-6, -34], [4, -52], [12, -33], [22, -48], [26, -28]], true); c.fillStyle = b.fin; c.fill(); ink(c, 2.6, PAL.ink);
      // body
      c.beginPath(); c.ellipse(0, 0, 42, 35, 0, 0, TAU); c.fillStyle = b.body; c.fill(); ink(c, 3.4, PAL.ink);
      c.save(); c.beginPath(); c.ellipse(0, 0, 42, 35, 0, 0, TAU); c.clip();
      c.fillStyle = b.belly; c.fillRect(-42, 10, 84, 30);
      c.strokeStyle = hexA(PAL.ink, 0.42); c.lineWidth = 2;
      for (i = -30; i <= 30; i += 9) { c.beginPath(); c.moveTo(i, -36); c.quadraticCurveTo(i + 6, 0, i - 2, 36); c.stroke(); }
      c.strokeStyle = hexA(PAL.ink, 0.3); c.lineWidth = 1.4;
      for (i = -28; i <= 28; i += 8) { c.beginPath(); c.arc(i, 4, 12, -0.9, 0.9); c.stroke(); }
      c.restore();
      // pectoral fin
      poly(c, [[6, 8], [22, 30], [-8, 24]], true); c.fillStyle = b.fin; c.fill(); ink(c, 2.4, PAL.ink);
      // mouth
      c.beginPath(); c.moveTo(30, 12); c.quadraticCurveTo(38, 16, 42, 10); c.strokeStyle = PAL.ink; c.lineWidth = 3; c.stroke();
      // crown-lighthouse on head
      c.save(); c.translate(-6, -38);
      c.strokeStyle = PAL.ink; c.lineWidth = 2.6;
      rr(c, -8, -20, 16, 22, 3); c.fillStyle = PAL.paper; c.fill(); c.stroke();
      c.fillStyle = b.fin; rr(c, -8, -9, 16, 5, 1); c.fill();
      poly(c, [[-10, -20], [0, -28], [10, -20]], true); c.fillStyle = PAL.ink; c.fill();
      c.fillStyle = PAL.glow; rr(c, -4, -17, 8, 7, 2); c.fill();
      // rotating beam
      var ba = tt * 1.6;
      c.globalAlpha = 0.42; c.fillStyle = hexA(b.glow, 0.8);
      c.beginPath(); c.moveTo(0, -14); c.lineTo(0 + Math.cos(ba) * 70, -14 + Math.sin(ba) * 22); c.lineTo(0 + Math.cos(ba + 0.3) * 70, -14 + Math.sin(ba + 0.3) * 22); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, -14); c.lineTo(0 - Math.cos(ba) * 70, -14 - Math.sin(ba) * 22); c.lineTo(0 - Math.cos(ba + 0.3) * 70, -14 - Math.sin(ba + 0.3) * 22); c.closePath(); c.fill();
      c.restore();
      // eye
      eye(c, 24, -8, 9, b.glow);
    } else if (b.id === 'b1') {
      // 안개 난파선 유령상어 — 긴 상어 몸체 + 갈비뼈 + 안개
      c.save(); c.globalAlpha = 0.35; c.fillStyle = PAL.mist;
      for (i = 0; i < 3; i++) { c.beginPath(); c.ellipse(-10 + i * 12, 10 + i * 20 + Math.sin(tt * 1.5 + i) * 4, 44 - i * 6, 6, 0, 0, TAU); c.fill(); }
      c.restore();
      // body
      c.beginPath();
      c.moveTo(50, 2);
      c.quadraticCurveTo(26, -26, -12, -22);
      c.lineTo(-36, -16);
      c.lineTo(-52, -36);
      c.lineTo(-42, -4);
      c.lineTo(-54, 32);
      c.lineTo(-34, 10);
      c.quadraticCurveTo(-6, 22, 24, 20);
      c.quadraticCurveTo(42, 16, 50, 2);
      c.closePath();
      c.fillStyle = b.body; c.fill(); ink(c, 3.4, PAL.ink);
      c.save(); c.clip();
      c.fillStyle = b.belly; c.fillRect(-40, 8, 90, 26);
      c.strokeStyle = hexA(PAL.ink, 0.42); c.lineWidth = 1.8;
      for (i = -30; i <= 40; i += 8) { c.beginPath(); c.moveTo(i, -30); c.lineTo(i + 6, 24); c.stroke(); }
      c.restore();
      // dorsal fin
      poly(c, [[-8, -21], [4, -48], [18, -20]], true); c.fillStyle = b.fin; c.fill(); ink(c, 2.8, PAL.ink);
      // ribs (wreck)
      c.strokeStyle = hexA(PAL.paper, 0.85); c.lineWidth = 2.4; c.lineCap = 'round';
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-20 + i * 12, -14); c.quadraticCurveTo(-14 + i * 12, 0, -18 + i * 12, 14); c.stroke(); }
      c.beginPath(); c.moveTo(-26, 2); c.lineTo(24, 4); c.strokeStyle = hexA(PAL.paper, 0.7); c.lineWidth = 2; c.stroke();
      // jaw teeth
      c.beginPath(); c.moveTo(34, 10); c.quadraticCurveTo(44, 12, 50, 2); c.strokeStyle = PAL.ink; c.lineWidth = 3.2; c.stroke();
      c.fillStyle = PAL.paper;
      for (i = 0; i < 4; i++) { var tx = 30 + i * 5; poly(c, [[tx, 9 - i * 1.2], [tx + 2.4, 15 - i * 1.6], [tx + 4.4, 8 - i * 1.2]], true); c.fill(); }
      // glowing eyes
      glowDot(c, 27, -9, 16, b.glow, 0.6);
      eye(c, 27, -9, 6.4, b.glow);
      eye(c, 15, -12, 4.2, b.glow);
      // gills
      c.strokeStyle = hexA(PAL.ink, 0.8); c.lineWidth = 2;
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(8 + i * 5, -6); c.quadraticCurveTo(5 + i * 5, 2, 9 + i * 5, 9); c.stroke(); }
    } else if (b.id === 'b2') {
      // 열수구 화산아귀 — 거대 아귀 + 굴뚝 연기
      c.save(); c.globalAlpha = 0.5; c.fillStyle = PAL.amber;
      for (i = 0; i < 4; i++) { var sx = -18 + i * 3, sy = -56 - i * 14 - (tt * 22 % 18); circle(c, sx + Math.sin(tt * 2 + i) * 5, sy, 10 + i * 4); c.fill(); }
      c.restore();
      // chimney on back
      c.beginPath(); c.moveTo(-26, -30); c.lineTo(-20, -56); c.lineTo(-6, -58); c.lineTo(-2, -30); c.closePath(); c.fillStyle = '#2A3341'; c.fill(); ink(c, 2.8, PAL.ink);
      c.fillStyle = PAL.ember; rr(c, -20, -59, 15, 5, 2); c.fill();
      glowDot(c, -12, -58, 22, PAL.ember, 0.55 + 0.2 * Math.sin(tt * 5));
      // tail
      poly(c, [[-32, 4], [-64, -26], [-54, 6], [-62, 34], [-34, 16]], true); c.fillStyle = b.fin; c.fill(); ink(c, 3, PAL.ink);
      // body
      c.beginPath(); c.ellipse(-2, 0, 40, 36, 0, 0, TAU); c.fillStyle = b.body; c.fill(); ink(c, 3.4, PAL.ink);
      c.save(); c.beginPath(); c.ellipse(-2, 0, 40, 36, 0, 0, TAU); c.clip();
      c.fillStyle = b.belly; c.fillRect(-44, 12, 86, 30);
      // lava cracks
      c.strokeStyle = PAL.ember; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-24, -18); c.lineTo(-12, -6); c.lineTo(-20, 6); c.lineTo(-6, 14); c.stroke();
      c.beginPath(); c.moveTo(6, -22); c.lineTo(0, -8); c.lineTo(12, 0); c.stroke();
      c.strokeStyle = hexA(PAL.ink, 0.4); c.lineWidth = 1.8;
      for (i = -28; i <= 28; i += 9) { c.beginPath(); c.moveTo(i, -38); c.lineTo(i + 5, 38); c.stroke(); }
      c.restore();
      // huge jaw
      c.beginPath(); c.moveTo(10, 14); c.quadraticCurveTo(28, 40, 44, 10); c.quadraticCurveTo(30, 24, 12, 8); c.closePath();
      c.fillStyle = '#3A1B16'; c.fill(); ink(c, 2.8, PAL.ink);
      c.fillStyle = PAL.paper;
      for (i = 0; i < 5; i++) { var gx = 14 + i * 6, gy = 13 + Math.sin(i * 0.8) * 5; poly(c, [[gx, gy], [gx + 2.6, gy + 10], [gx + 5, gy + 1]], true); c.fill(); }
      for (i = 0; i < 4; i++) { var gx2 = 18 + i * 6, gy2 = 24 - i * 1.6; poly(c, [[gx2, gy2], [gx2 + 2.4, gy2 - 8], [gx2 + 4.6, gy2 - 1]], true); c.fill(); }
      // lure stalk + huge orange lamp
      c.beginPath(); c.moveTo(16, -26); c.quadraticCurveTo(34, -62, 52, -40); c.strokeStyle = PAL.ink; c.lineWidth = 4; c.lineCap = 'round'; c.stroke();
      c.strokeStyle = PAL.amber; c.lineWidth = 1.8; c.stroke();
      glowDot(c, 52, -38, 30, b.glow, 0.7 + 0.2 * Math.sin(tt * 4));
      circle(c, 52, -38, 9); c.fillStyle = b.glow; c.fill(); ink(c, 2.4, PAL.ink);
      circle(c, 49, -41, 3); c.fillStyle = PAL.white; c.fill();
      // eyes
      eye(c, 20, -10, 6.6, PAL.ember);
      eye(c, 6, -16, 4.4, PAL.ember);
    } else {
      // 심연 크라켄 — 거대 문어 + 촉수
      c.save();
      c.strokeStyle = PAL.ink; c.lineCap = 'round';
      var tA = [[-30, 26, -52, 62, -20, 60], [0, 34, -6, 66, 22, 62], [28, 26, 52, 56, 34, 68], [-16, 30, -34, 74, -4, 76], [16, 30, 36, 74, 8, 78]];
      for (i = 0; i < tA.length; i++) {
        var q = tA[i], wv = Math.sin(tt * 1.8 + i * 1.2) * 8;
        c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[2] + wv, q[3], q[4] + wv * 0.6, q[5]);
        c.strokeStyle = PAL.ink; c.lineWidth = 15; c.stroke();
        c.strokeStyle = b.body; c.lineWidth = 10; c.stroke();
        c.strokeStyle = hexA(b.belly, 0.8); c.lineWidth = 3; c.stroke();
        // suckers
        c.fillStyle = hexA(PAL.paper, 0.75);
        for (var si = 1; si <= 2; si++) {
          var u = si / 3, sx2 = (1 - u) * (1 - u) * q[0] + 2 * (1 - u) * u * (q[2] + wv) + u * u * (q[4] + wv * 0.6);
          var sy2 = (1 - u) * (1 - u) * q[1] + 2 * (1 - u) * u * q[3] + u * u * q[5];
          circle(c, sx2 - 2, sy2, 2.4); c.fill();
        }
      }
      c.restore();
      // mantle/head
      c.beginPath(); c.ellipse(0, -10, 42, 40, 0, 0, TAU); c.fillStyle = b.body; c.fill(); ink(c, 3.4, PAL.ink);
      c.save(); c.beginPath(); c.ellipse(0, -10, 42, 40, 0, 0, TAU); c.clip();
      c.fillStyle = hexA(b.belly, 0.55); c.fillRect(-42, 4, 84, 30);
      c.strokeStyle = hexA(PAL.ink, 0.45); c.lineWidth = 2;
      for (i = -36; i <= 36; i += 9) { c.beginPath(); c.moveTo(i, -52); c.quadraticCurveTo(i + 6, -10, i - 2, 32); c.stroke(); }
      // rune marks
      c.fillStyle = hexA(b.glow, 0.9);
      circle(c, 0, -36, 3.4); c.fill(); circle(c, -14, -32, 2.2); c.fill(); circle(c, 14, -32, 2.2); c.fill();
      c.restore();
      // giant eyes
      glowDot(c, -15, -6, 18, b.glow, 0.65); glowDot(c, 15, -6, 18, b.glow, 0.65);
      ell(c, -15, -6, 9, 10); c.fillStyle = PAL.paper; c.fill(); ink(c, 2.6, PAL.ink);
      ell(c, 15, -6, 9, 10); c.fillStyle = PAL.paper; c.fill(); ink(c, 2.6, PAL.ink);
      ell(c, -13, -5, 3.4, 8); c.fillStyle = PAL.ink; c.fill(); ell(c, 17, -5, 3.4, 8); c.fillStyle = PAL.ink; c.fill();
      glowDot(c, -13, -8, 6, b.glow, 0.9); glowDot(c, 17, -8, 6, b.glow, 0.9);
      // beak
      poly(c, [[-7, 14], [0, 24], [7, 14], [0, 18]], true); c.fillStyle = PAL.ink; c.fill();
    }
    if (opts.hurt) {
      c.globalCompositeOperation = 'lighter';
      circle(c, 0, 0, 46); c.fillStyle = 'rgba(255,240,220,' + Math.min(0.6, opts.hurt).toFixed(3) + ')'; c.fill();
      c.globalCompositeOperation = 'source-over';
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  장애물 4종
  // ---------------------------------------------------------------------------
  function drawHazard(c, kind, x, y, r, t, opts) {
    opts = opts || {}; var tt = t || 0; r = r || 20;
    c.save(); c.translate(x, y);
    var i;
    if (kind === 'mine') {
      for (i = 0; i < 8; i++) {
        var a = i * TAU / 8 + 0.3;
        poly(c, [[Math.cos(a - 0.22) * r * 0.72, Math.sin(a - 0.22) * r * 0.72], [Math.cos(a) * r * 1.26, Math.sin(a) * r * 1.26], [Math.cos(a + 0.22) * r * 0.72, Math.sin(a + 0.22) * r * 0.72]], true);
        c.fillStyle = '#3B4A5C'; c.fill(); ink(c, 1.8, PAL.ink);
      }
      circle(c, 0, 0, r * 0.82); c.fillStyle = '#243140'; c.fill(); ink(c, 2.4, PAL.ink);
      c.save(); circle(c, 0, 0, r * 0.8); c.clip();
      hatch(c, -r, -r, r * 2, r * 2, { gap: 4.5, angle: 0.6, color: PAL.paper, alpha: 0.22, lw: 1 });
      c.restore();
      var blink = 0.5 + 0.5 * Math.sin(tt * 5);
      glowDot(c, 0, 0, r * 1.5, PAL.red, 0.22 + 0.36 * blink);
      circle(c, 0, 0, r * 0.28); c.fillStyle = blink > 0.4 ? PAL.red : '#7A2A22'; c.fill(); ink(c, 1.6, PAL.ink);
      c.fillStyle = PAL.paperDim;
      for (i = 0; i < 3; i++) { var ba = 0.8 + i * 1.4; circle(c, Math.cos(ba) * r * 0.52, Math.sin(ba) * r * 0.52, 1.8); c.fill(); }
    } else if (kind === 'jelly') {
      var pulse = 1 + 0.08 * Math.sin(tt * 3.2);
      glowDot(c, 0, 0, r * 1.7, PAL.violet, 0.42);
      // tentacles
      c.strokeStyle = PAL.ink; c.lineWidth = 4; c.lineCap = 'round';
      for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * 0.28, r * 0.2); c.quadraticCurveTo(i * r * 0.36 + Math.sin(tt * 4 + i) * r * 0.24, r * 0.9, i * r * 0.3 + Math.sin(tt * 3 + i * 1.4) * r * 0.3, r * 1.5); c.stroke(); }
      c.strokeStyle = '#B79AF0'; c.lineWidth = 2;
      for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * 0.28, r * 0.2); c.quadraticCurveTo(i * r * 0.36 + Math.sin(tt * 4 + i) * r * 0.24, r * 0.9, i * r * 0.3 + Math.sin(tt * 3 + i * 1.4) * r * 0.3, r * 1.5); c.stroke(); }
      // bell
      c.beginPath(); c.arc(0, 0, r * 0.86 * pulse, Math.PI, TAU);
      c.quadraticCurveTo(r * 0.5 * pulse, r * 0.28, 0, r * 0.2);
      c.quadraticCurveTo(-r * 0.5 * pulse, r * 0.28, -r * 0.86 * pulse, 0);
      c.closePath(); c.fillStyle = '#7C5FD0'; c.fill(); ink(c, 2.4, PAL.ink);
      c.save(); c.clip(); hatch(c, -r, -r, r * 2, r * 2, { gap: 4, angle: -0.6, color: PAL.paper, alpha: 0.3, lw: 1 }); c.restore();
      circle(c, 0, -r * 0.24, r * 0.26); c.fillStyle = PAL.glow; c.fill();
      // sparks
      c.strokeStyle = hexA(PAL.glow, 0.9); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(r * 0.7, -r * 0.6); c.lineTo(r * 0.96, -r * 0.44); c.lineTo(r * 0.78, -r * 0.32); c.lineTo(r * 1.04, -r * 0.14); c.stroke();
    } else if (kind === 'net') {
      // ghost net: tattered mesh around dark stone
      circle(c, 0, 0, r * 0.5); c.fillStyle = '#243140'; c.fill(); ink(c, 2.2, PAL.ink);
      c.strokeStyle = hexA(PAL.mist, 0.95); c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.ellipse(0, 0, r, r * 0.86, 0.2, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(0, 0, r * 0.72, r * 1.02, -0.25, 0, TAU); c.stroke();
      // mesh lines
      c.lineWidth = 1.3; c.strokeStyle = hexA(PAL.paper, 0.75);
      for (i = -3; i <= 3; i++) {
        c.beginPath(); c.moveTo(-r + i * r * 0.28, -r * 0.8); c.quadraticCurveTo(i * r * 0.34, 0, -r + i * r * 0.28 + 4, r * 0.8); c.stroke();
        c.beginPath(); c.moveTo(-r * 0.8, i * r * 0.26); c.quadraticCurveTo(0, i * r * 0.32, r * 0.8, i * r * 0.26); c.stroke();
      }
      // glowing knot
      glowDot(c, 0, 0, r * 1.1, PAL.cyan, 0.25 + 0.12 * Math.sin(tt * 3));
      // rag flakes
      c.fillStyle = hexA(PAL.paper, 0.7);
      for (i = 0; i < 3; i++) { var ra = tt * 1.5 + i * 2.1; poly(c, [[Math.cos(ra) * r * 0.9, Math.sin(ra) * r * 0.8], [Math.cos(ra) * r * 0.9 + 5, Math.sin(ra) * r * 0.8 + 7], [Math.cos(ra) * r * 0.9 - 3, Math.sin(ra) * r * 0.8 + 6]], true); c.fill(); }
    } else {
      // vent — 열수구 굴뚝
      var active = opts.active;
      poly(c, [[-r, r * 0.9], [-r * 0.62, -r * 0.2], [r * 0.62, -r * 0.2], [r, r * 0.9]], true);
      c.fillStyle = '#1C2735'; c.fill(); ink(c, 2.4, PAL.ink);
      c.strokeStyle = hexA(PAL.paper, 0.25); c.lineWidth = 1;
      for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * 0.3, -r * 0.2); c.lineTo(i * r * 0.42, r * 0.88); c.stroke(); }
      // rim
      c.beginPath(); c.ellipse(0, -r * 0.2, r * 0.66, r * 0.22, 0, 0, TAU); c.fillStyle = active ? PAL.ember : '#5A2A1E'; c.fill(); ink(c, 2, PAL.ink);
      glowDot(c, 0, -r * 0.2, r * (active ? 2.2 : 1.1), PAL.ember, active ? 0.75 : 0.35);
      if (active) {
        c.fillStyle = hexA(PAL.gold, 0.85);
        for (i = 0; i < 7; i++) { var bx = Math.sin(tt * 5 + i * 1.3) * r * 0.5, by = -r * 0.4 - ((tt * 60 + i * 17) % (r * 1.9)); circle(c, bx, by, 2.2 + (i % 3)); c.fill(); }
        c.strokeStyle = hexA(PAL.paper, 0.5); c.lineWidth = 2;
        c.beginPath(); c.moveTo(-r * 0.3, -r * 0.6); c.quadraticCurveTo(0, -r * 1.3, r * 0.24, -r * 0.7); c.stroke();
      }
      // base rocks
      poly(c, [[-r * 1.2, r * 0.86], [-r * 0.7, r * 0.6], [-r * 0.2, r * 0.9]], true); c.fillStyle = '#243140'; c.fill(); ink(c, 1.8, PAL.ink);
      poly(c, [[r * 1.2, r * 0.86], [r * 0.66, r * 0.58], [r * 0.2, r * 0.9]], true); c.fillStyle = '#243140'; c.fill(); ink(c, 1.8, PAL.ink);
    }
    c.restore();
  }


  // ---------------------------------------------------------------------------
  //  깊이 눈금자
  // ---------------------------------------------------------------------------
  function drawDepthRuler(c, camTop, pxm, x, y0, y1, maxDepth, opts) {
    opts = opts || {};
    c.save();
    c.strokeStyle = hexA(PAL.paper, 0.32); c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
    var d0 = Math.floor(camTop / 10) * 10;
    var dEnd = Math.min(maxDepth, camTop + (y1 - y0) / pxm + 12);
    for (var d = Math.max(0, d0); d <= dEnd; d += 5) {
      var y = y0 + (d - camTop) * pxm;
      if (y < y0 || y > y1) continue;
      var major = d % 10 === 0;
      c.strokeStyle = hexA(PAL.paper, major ? 0.6 : 0.3); c.lineWidth = major ? 1.8 : 1.2;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (major ? 12 : 7), y); c.stroke();
      if (major) txt(c, d + 'm', x + 15, y, 8.5, hexA(PAL.paper, 0.8), 'rgba(3,10,20,.85)', 2.5, 'left', FONT);
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  4개 해역 배경 (390×1300 캐시 캔버스 + 패럴랙스 스크롤)
  // ---------------------------------------------------------------------------
  var BG_CACHE = {};
  function kelp(c, bx, baseY, len, col, phase) {
    c.save(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(bx, baseY);
    for (var s = 1; s <= 6; s++) { var u = s / 6; c.lineTo(bx + Math.sin(phase + u * 3.2) * 12, baseY - len * u); }
    c.strokeStyle = PAL.ink; c.lineWidth = 7; c.stroke();
    c.strokeStyle = col; c.lineWidth = 3.6; c.stroke();
    for (var i = 1; i <= 4; i++) {
      var u2 = i / 4.6, lx = bx + Math.sin(phase + u2 * 3.2) * 12, ly = baseY - len * u2;
      c.beginPath(); c.ellipse(lx + (i % 2 ? 8 : -8), ly, 10, 4, i % 2 ? 0.5 : -0.5, 0, TAU); c.fillStyle = hexA(col, 0.75); c.fill(); ink(c, 1.2, PAL.ink);
    }
    c.restore();
  }
  function smokePuff(c, x, y, r, col, alpha) {
    c.save(); c.globalAlpha = alpha;
    circle(c, x, y, r); c.fillStyle = col; c.fill();
    c.strokeStyle = hexA(PAL.paper, 0.25); c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, r * 0.7, 0.4, 2.4); c.stroke();
    c.restore();
  }
  function buildRegionBg(idx) {
    var BW = 390, BH = 1300, i;
    var cv = document.createElement('canvas'); cv.width = BW; cv.height = BH;
    var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, BH);
    if (idx === 0) { g.addColorStop(0, '#2A6E88'); g.addColorStop(0.25, '#174B66'); g.addColorStop(0.62, '#0C2E48'); g.addColorStop(1, '#061A2C'); }
    else if (idx === 1) { g.addColorStop(0, '#3A6470'); g.addColorStop(0.3, '#1D465A'); g.addColorStop(0.7, '#0D2A3E'); g.addColorStop(1, '#061826'); }
    else if (idx === 2) { g.addColorStop(0, '#1A4058'); g.addColorStop(0.35, '#112B46'); g.addColorStop(0.72, '#1C2336'); g.addColorStop(1, '#0A101C'); }
    else { g.addColorStop(0, '#102E4C'); g.addColorStop(0.4, '#0A1D36'); g.addColorStop(0.75, '#070F22'); g.addColorStop(1, '#03060E'); }
    c.fillStyle = g; c.fillRect(0, 0, BW, BH);
    hatch(c, 0, 0, BW, BH, { gap: 9, angle: -1.18, color: PAL.cyan, alpha: 0.05, lw: 1 });
    hatch(c, 0, 0, BW, BH, { gap: 15, angle: -1.1, color: PAL.paper, alpha: 0.035, lw: 1 });

    if (idx === 0) {
      // 빛줄기
      for (i = 0; i < 4; i++) {
        var x0 = 40 + i * 92;
        var lg = c.createLinearGradient(x0, 0, x0 + 90, 560);
        lg.addColorStop(0, 'rgba(190,245,240,0.22)'); lg.addColorStop(1, 'rgba(190,245,240,0)');
        c.fillStyle = lg; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 36, 0); c.lineTo(x0 + 128, 600); c.lineTo(x0 + 20, 600); c.closePath(); c.fill();
      }
      // 해초 숲
      var kelpCols = ['#1F7A78', '#2A8E86', '#176A6E', '#23827E'];
      for (i = 0; i < 9; i++) kelp(c, 20 + i * 44 + (i % 2) * 10, 1250 - (i % 3) * 30, 260 + (i % 4) * 60, kelpCols[i % 4], i * 1.3);
      // 작은 어군 실루엣
      c.fillStyle = hexA(PAL.ink, 0.55);
      for (i = 0; i < 18; i++) { var fx = 60 + (i * 37) % 290, fy = 300 + ((i * 53) % 640); ell(c, fx, fy, 6, 2.4, -0.2); c.fill(); }
      // 바닥 모래언덕
      c.beginPath(); c.moveTo(0, 1210); c.quadraticCurveTo(90, 1150, 190, 1200); c.quadraticCurveTo(300, 1246, 390, 1176); c.lineTo(390, 1300); c.lineTo(0, 1300); c.closePath();
      c.fillStyle = '#0B2A3C'; c.fill(); ink(c, 3, PAL.ink);
      c.save(); c.clip(); hatch(c, 0, 1150, BW, 160, { gap: 7, angle: 0.12, color: PAL.cyan, alpha: 0.16, lw: 1 }); c.restore();
      // 바위
      poly(c, [[20, 1220], [70, 1120], [120, 1180], [140, 1230]], true); c.fillStyle = '#12354A'; c.fill(); ink(c, 2.6, PAL.ink);
      poly(c, [[270, 1210], [320, 1110], [372, 1210]], true); c.fillStyle = '#12354A'; c.fill(); ink(c, 2.6, PAL.ink);
      // 기포
      for (i = 0; i < 16; i++) { c.strokeStyle = hexA(PAL.glow, 0.3); c.lineWidth = 1.2; circle(c, 30 + (i * 61) % 330, 200 + (i * 83) % 860, 2 + (i % 3)); c.stroke(); }
    } else if (idx === 1) {
      // 안개 띠
      for (i = 0; i < 4; i++) {
        var fy2 = 180 + i * 240;
        var fg = c.createLinearGradient(0, fy2, 0, fy2 + 120);
        fg.addColorStop(0, 'rgba(170,205,215,0)'); fg.addColorStop(0.5, 'rgba(170,205,215,0.16)'); fg.addColorStop(1, 'rgba(170,205,215,0)');
        c.fillStyle = fg; c.fillRect(0, fy2, BW, 120);
        hatch(c, 0, fy2 + 30, BW, 60, { gap: 6, angle: 0.02, color: PAL.paper, alpha: 0.12, lw: 1 });
      }
      // 빛줄기
      for (i = 0; i < 3; i++) {
        var x1 = 70 + i * 110;
        var lg2 = c.createLinearGradient(x1, 0, x1 + 60, 440);
        lg2.addColorStop(0, 'rgba(200,235,235,0.16)'); lg2.addColorStop(1, 'rgba(200,235,235,0)');
        c.fillStyle = lg2; c.beginPath(); c.moveTo(x1, 0); c.lineTo(x1 + 26, 0); c.lineTo(x1 + 90, 460); c.lineTo(x1 + 22, 460); c.closePath(); c.fill();
      }
      // 난파선 (중간 깊이)
      c.save(); c.translate(195, 800); c.rotate(-0.12);
      // 선체
      c.beginPath(); c.moveTo(-150, 20); c.quadraticCurveTo(-120, 96, -60, 104); c.lineTo(80, 104); c.quadraticCurveTo(130, 86, 156, 12); c.quadraticCurveTo(60, 44, -40, 40); c.quadraticCurveTo(-110, 38, -150, 20); c.closePath();
      c.fillStyle = '#183A4C'; c.fill(); ink(c, 3.4, PAL.ink);
      c.save(); c.clip(); hatch(c, -160, -10, 330, 130, { gap: 7, angle: -0.5, color: PAL.paper, alpha: 0.14, lw: 1 }); c.restore();
      // 갈비뼈
      c.strokeStyle = hexA(PAL.paper, 0.75); c.lineWidth = 5; c.lineCap = 'round';
      for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-80 + i * 30, 44); c.quadraticCurveTo(-62 + i * 30, -34, -70 + i * 30, -10); c.stroke(); }
      c.beginPath(); c.moveTo(-120, 10); c.lineTo(70, 16); c.strokeStyle = hexA(PAL.paper, 0.6); c.lineWidth = 4; c.stroke();
      // 돛대 + 찢긴 돛
      c.strokeStyle = '#0E2A3A'; c.lineWidth = 8; c.beginPath(); c.moveTo(-10, 40); c.lineTo(46, -160); c.stroke();
      c.strokeStyle = hexA(PAL.paper, 0.4); c.lineWidth = 2; c.beginPath(); c.moveTo(-10, 40); c.lineTo(46, -160); c.stroke();
      c.beginPath(); c.moveTo(38, -146); c.quadraticCurveTo(110, -120, 100, -66); c.lineTo(70, -52); c.lineTo(78, -32); c.lineTo(28, -24); c.closePath();
      c.fillStyle = hexA(PAL.mist, 0.28); c.fill(); ink(c, 2.4, PAL.ink);
      c.strokeStyle = hexA(PAL.paper, 0.5); c.lineWidth = 1.4;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(38 - i * 2, -124 + i * 22); c.quadraticCurveTo(70, -112 + i * 22, 96 - i * 6, -108 + i * 22); c.stroke(); }
      // 창문 불빛
      glowDot(c, -40, 66, 22, PAL.cyan, 0.5); circle(c, -40, 66, 6); c.fillStyle = PAL.cyan; c.fill(); ink(c, 1.6, PAL.ink);
      circle(c, 14, 70, 5); c.fillStyle = hexA(PAL.cyan, 0.6); c.fill(); ink(c, 1.4, PAL.ink);
      c.restore();
      // 떠다니는 통
      for (i = 0; i < 3; i++) { var bx = 44 + i * 130, by = 1020 + i * 44; rr(c, bx, by, 34, 26, 6); c.fillStyle = '#1E4A5E'; c.fill(); ink(c, 2.4, PAL.ink); c.beginPath(); c.moveTo(bx, by + 9); c.lineTo(bx + 34, by + 9); c.moveTo(bx, by + 18); c.lineTo(bx + 34, by + 18); c.strokeStyle = PAL.ink; c.lineWidth = 1.6; c.stroke(); }
      // 바닥
      c.beginPath(); c.moveTo(0, 1240); c.quadraticCurveTo(140, 1176, 390, 1236); c.lineTo(390, 1300); c.lineTo(0, 1300); c.closePath(); c.fillStyle = '#081E2C'; c.fill(); ink(c, 3, PAL.ink);
    } else if (idx === 2) {
      // 해저 암벽
      poly(c, [[0, 520], [70, 620], [30, 760], [96, 900], [40, 1060], [90, 1300], [0, 1300]], true); c.fillStyle = '#0C1B2C'; c.fill(); ink(c, 3, PAL.ink);
      poly(c, [[390, 460], [318, 580], [356, 740], [286, 880], [344, 1040], [300, 1300], [390, 1300]], true); c.fillStyle = '#0C1B2C'; c.fill(); ink(c, 3, PAL.ink);
      c.fillStyle = '#1A2738';
      for (i = 0; i < 5; i++) { var px2 = 300 + (i % 2) * 46; polygonPillar(c, px2, 560 + i * 140, 34, 110 + (i % 3) * 30); }
      // 검은 굴뚝 4개
      var vents = [[78, 520, 46, 190], [236, 720, 54, 230], [112, 940, 60, 260], [286, 1120, 66, 190]];
      for (i = 0; i < vents.length; i++) {
        var v = vents[i], vx = v[0], vy = v[1], vw = v[2], vh = v[3];
        // 연기 기둥
        for (var s = 0; s < 6; s++) smokePuff(c, vx + Math.sin(s * 1.7 + i) * 22, vy - 26 - s * 34, vw * 1.1 - s * 4, '#3C4C5C', 0.3 - s * 0.04);
        // 굴뚝
        poly(c, [[vx - vw, vy + vh], [vx - vw * 0.52, vy], [vx + vw * 0.52, vy], [vx + vw, vy + vh]], true);
        c.fillStyle = '#141F2E'; c.fill(); ink(c, 3.2, PAL.ink);
        c.save(); c.clip(); hatch(c, vx - vw, vy, vw * 2, vh, { gap: 6, angle: 1.2, color: PAL.paper, alpha: 0.14, lw: 1 }); c.restore();
        // 분출구 빛
        glowDot(c, vx, vy, vw * 2.2, PAL.ember, 0.65);
        c.beginPath(); c.ellipse(vx, vy, vw * 0.56, vw * 0.18, 0, 0, TAU); c.fillStyle = PAL.ember; c.fill(); ink(c, 2.2, PAL.ink);
        c.fillStyle = hexA(PAL.gold, 0.8);
        for (var e2 = 0; e2 < 5; e2++) { circle(c, vx + Math.sin(e2 * 2.2 + i) * vw * 0.4, vy - 22 - e2 * 16, 2.6 - e2 * 0.3); c.fill(); }
      }
      // 용암 균열
      c.strokeStyle = hexA(PAL.ember, 0.85); c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 1210); c.lineTo(70, 1190); c.lineTo(120, 1216); c.lineTo(210, 1180); c.lineTo(280, 1210); c.lineTo(390, 1170); c.stroke();
      c.strokeStyle = hexA(PAL.gold, 0.9); c.lineWidth = 1.4; c.stroke();
      c.beginPath(); c.moveTo(150, 1260); c.lineTo(210, 1230); c.lineTo(250, 1252); c.stroke();
      // 바닥
      c.fillStyle = '#0A111C'; c.fillRect(0, 1240, BW, 60);
      for (i = 0; i < 20; i++) { glowDot(c, 20 + (i * 71) % 360, 1260 + (i % 3) * 12, 16, PAL.ember, 0.25); }
    } else {
      // 심연 크라켄 구덩이 — 양쪽 절벽이 좁혀지는 구덩이
      c.beginPath(); c.moveTo(0, 0); c.lineTo(120, 0); c.quadraticCurveTo(60, 260, 86, 520); c.quadraticCurveTo(110, 800, 40, 1100); c.lineTo(0, 1300); c.closePath();
      c.fillStyle = '#060D1C'; c.fill(); ink(c, 3, PAL.ink);
      c.beginPath(); c.moveTo(390, 0); c.lineTo(276, 0); c.quadraticCurveTo(338, 280, 306, 540); c.quadraticCurveTo(282, 820, 352, 1100); c.lineTo(390, 1300); c.closePath();
      c.fillStyle = '#060D1C'; c.fill(); ink(c, 3, PAL.ink);
      // 룬 돌문
      poly(c, [[136, 600], [150, 420], [190, 380], [236, 420], [252, 600]], true); c.fillStyle = '#0B1A2E'; c.fill(); ink(c, 3, PAL.ink);
      c.save(); c.beginPath(); c.moveTo(160, 570); c.quadraticCurveTo(195, 420, 195, 400); c.quadraticCurveTo(195, 420, 230, 570); c.closePath(); c.fillStyle = '#030812'; c.fill();
      c.strokeStyle = hexA(PAL.violet, 0.8); c.lineWidth = 2.4; c.beginPath(); c.moveTo(160, 570); c.quadraticCurveTo(195, 420, 195, 400); c.quadraticCurveTo(195, 420, 230, 570); c.stroke(); c.restore();
      c.fillStyle = hexA(PAL.cyan, 0.85);
      for (i = 0; i < 5; i++) { var ry2 = 600 + i * 40; rr(c, 180, ry2, 30, 6, 3); c.fill(); c.fillRect(192, ry2 - 8, 6, 22); }
      // 거대 촉수 실루엣
      var tent = [[60, 1120, 160, 820, 70, 640, 46], [330, 1120, 240, 800, 320, 620, 46], [140, 1240, 90, 980, 210, 860, 38], [250, 1260, 300, 1000, 180, 900, 38]];
      for (i = 0; i < tent.length; i++) {
        var tn = tent[i];
        c.beginPath(); c.moveTo(tn[0], tn[1]); c.quadraticCurveTo(tn[2], tn[3], tn[4], tn[5]);
        c.strokeStyle = PAL.ink; c.lineWidth = tn[6] + 6; c.lineCap = 'round'; c.stroke();
        c.strokeStyle = '#2A1B44'; c.lineWidth = tn[6]; c.stroke();
        c.strokeStyle = hexA(PAL.violet, 0.5); c.lineWidth = 3; c.stroke();
        // 빨판
        c.fillStyle = hexA(PAL.cyan, 0.4);
        for (var su = 1; su <= 3; su++) {
          var u = su / 4, sx3 = (1 - u) * (1 - u) * tn[0] + 2 * (1 - u) * u * tn[2] + u * u * tn[4];
          var sy3 = (1 - u) * (1 - u) * tn[1] + 2 * (1 - u) * u * tn[3] + u * u * tn[5];
          circle(c, sx3, sy3, 5 - su * 0.8); c.fill();
        }
      }
      // 어둠 속 눈빛
      for (i = 0; i < 6; i++) { var ex2 = 60 + (i * 67) % 280, ey2 = 700 + (i * 97) % 440; glowDot(c, ex2, ey2, 10, i % 2 ? PAL.gold : PAL.cyan, 0.45); }
      // 구덩이 바닥 보랏빛
      var tg = c.createLinearGradient(0, 1140, 0, 1300);
      tg.addColorStop(0, 'rgba(154,106,224,0)'); tg.addColorStop(1, 'rgba(154,106,224,0.34)');
      c.fillStyle = tg; c.fillRect(0, 1140, BW, 160);
      c.fillStyle = '#040812'; c.fillRect(0, 1270, BW, 30);
    }
    return cv;
  }
  function polygonPillar(c, x, y, w, h) {
    poly(c, [[x - w / 2, y + h], [x - w * 0.36, y], [x + w * 0.36, y], [x + w / 2, y + h]], true); c.fill(); ink(c, 2.4, PAL.ink);
  }
  function getRegionBg(idx) { if (!BG_CACHE[idx]) BG_CACHE[idx] = buildRegionBg(idx); return BG_CACHE[idx]; }
  function clearBgCache() { BG_CACHE = {}; }

  function drawRegionBg(c, regionIdx, camTop, t, opts) {
    opts = opts || {};
    var reg = REGIONS[regionIdx] || REGIONS[0], tt = t || 0;
    var bg = getRegionBg(regionIdx);
    var vh = FIELD.viewBottom - FIELD.viewTop;
    var denom = reg.maxDepth - FIELD.windowM;
    c.save();
    c.beginPath(); c.rect(0, FIELD.viewTop, FIELD.W, vh); c.clip();
    if (denom <= 0) c.drawImage(bg, 0, 0, bg.width, bg.height, 0, FIELD.viewTop, FIELD.W, vh);
    else { var sy = clamp(camTop / denom, 0, 1) * (bg.height - vh); c.drawImage(bg, 0, sy, bg.width, vh, 0, FIELD.viewTop, FIELD.W, vh); }
    // 빛줄기 잔물결 (얕은 해역)
    if (regionIdx <= 1 && camTop < 24) {
      var fade = 1 - camTop / 24;
      c.save(); c.globalAlpha = fade * 0.22;
      for (var i = 0; i < 3; i++) {
        var lx = 60 + i * 110 + Math.sin(tt * 0.5 + i * 2) * 18;
        c.fillStyle = PAL.glow;
        c.beginPath(); c.moveTo(lx, FIELD.viewTop); c.lineTo(lx + 26, FIELD.viewTop); c.lineTo(lx + 110, FIELD.viewTop + 300); c.lineTo(lx + 52, FIELD.viewTop + 300); c.closePath(); c.fill();
      }
      c.restore();
    }
    // 떠다니는 유광 입자
    for (var m = 0; m < 14; m++) {
      var mx = (m * 97 + 23 + Math.sin(tt * 0.6 + m) * 12) % FIELD.W;
      var my = FIELD.viewTop + ((m * 131 + 40 + tt * (6 + (m % 3) * 5)) % vh);
      var ma = 0.14 + 0.22 * Math.abs(Math.sin(tt * 1.6 + m * 1.3));
      c.globalAlpha = ma; c.fillStyle = m % 4 === 0 ? PAL.gold : PAL.glow;
      circle(c, mx, my, 1.4 + (m % 3) * 0.7); c.fill();
    }
    c.globalAlpha = 1;
    // 깊이 비네트
    var vg = c.createLinearGradient(0, FIELD.viewTop, 0, FIELD.viewBottom);
    vg.addColorStop(0, 'rgba(3,10,20,0.05)'); vg.addColorStop(0.72, 'rgba(3,10,20,0.06)'); vg.addColorStop(1, 'rgba(3,10,20,0.6)');
    c.fillStyle = vg; c.fillRect(0, FIELD.viewTop, FIELD.W, vh);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  공중 격추(BURST) 밤하늘
  // ---------------------------------------------------------------------------
  function drawBurstSky(c, t, opts) {
    opts = opts || {}; var tt = t || 0, W = FIELD.W, H = FIELD.H, wy = FIELD.burstWaterY, i;
    var g = c.createLinearGradient(0, 0, 0, wy);
    g.addColorStop(0, '#04101F'); g.addColorStop(0.45, '#0A2540'); g.addColorStop(0.82, '#134A63'); g.addColorStop(1, '#1E6C7C');
    c.fillStyle = g; c.fillRect(0, 0, W, wy + 2);
    c.fillStyle = PAL.paper;
    for (i = 0; i < 46; i++) {
      var sx = (i * 89 + 13) % W, sy = 14 + ((i * 53) % 390), tw = 0.35 + 0.65 * Math.abs(Math.sin(tt * 1.4 + i));
      c.globalAlpha = tw * 0.75; circle(c, sx, sy, i % 5 === 0 ? 1.6 : 1); c.fill();
    }
    c.globalAlpha = 1;
    // 오로라
    for (var a = 0; a < 3; a++) {
      c.save(); c.globalAlpha = 0.15 + 0.05 * Math.sin(tt * 0.9 + a);
      var ag = c.createLinearGradient(0, 60 + a * 50, W, 160 + a * 60);
      ag.addColorStop(0, hexA(PAL.teal, 0)); ag.addColorStop(0.3, hexA(PAL.cyan, 0.9)); ag.addColorStop(0.65, hexA(PAL.violet, 0.7)); ag.addColorStop(1, hexA(PAL.cyan, 0));
      c.fillStyle = ag; c.beginPath();
      c.moveTo(0, 130 + a * 56);
      var x;
      for (x = 0; x <= W; x += 30) c.lineTo(x, 118 + a * 56 + Math.sin(x * 0.02 + tt * 0.7 + a) * 16);
      for (x = W; x >= 0; x -= 30) c.lineTo(x, 170 + a * 56 + Math.sin(x * 0.02 + tt * 0.6 + a * 2) * 18);
      c.closePath(); c.fill(); c.restore();
    }
    // 목판화 달
    var mx = 306, my = 152, mr = 54;
    glowDot(c, mx, my, mr * 2.4, PAL.glow, 0.35);
    circle(c, mx, my, mr); c.fillStyle = '#F2EAD2'; c.fill(); ink(c, 3, PAL.ink);
    c.save(); circle(c, mx, my, mr); c.clip();
    c.strokeStyle = hexA(PAL.ink, 0.34); c.lineWidth = 1.6;
    for (var my2 = -mr + 6; my2 < mr; my2 += 7) { c.beginPath(); c.moveTo(mx - mr, my + my2); c.quadraticCurveTo(mx, my + my2 - 5, mx + mr, my + my2); c.stroke(); }
    c.restore();
    circle(c, mx - 18, my - 12, 9); c.strokeStyle = hexA(PAL.ink, 0.4); c.lineWidth = 2; c.stroke();
    circle(c, mx + 16, my + 14, 6); c.stroke();
    // 구름
    for (var cl = 0; cl < 4; cl++) {
      var cx0 = ((cl * 130 + tt * 6 * (cl % 2 ? 1 : -1)) % (W + 160)) - 80, cy0 = 215 + cl * 48;
      c.save(); c.globalAlpha = 0.55;
      c.fillStyle = '#0C2A40'; rr(c, cx0, cy0, 130, 22, 11); c.fill();
      c.strokeStyle = hexA(PAL.mist, 0.6); c.lineWidth = 2;
      c.beginPath(); c.moveTo(cx0 + 12, cy0 + 4); c.quadraticCurveTo(cx0 + 46, cy0 - 4, cx0 + 80, cy0 + 4); c.quadraticCurveTo(cx0 + 104, cy0 + 8, cx0 + 120, cy0 + 3); c.stroke();
      c.restore();
    }
    // 지평선 등대
    c.save(); c.translate(62, wy);
    poly(c, [[-62, 0], [-48, -26], [-18, -34], [6, -20], [14, 0]], true); c.fillStyle = '#0A1D30'; c.fill(); ink(c, 2.4, PAL.ink);
    poly(c, [[-28, -32], [-24, -94], [-8, -94], [-4, -32]], true); c.fillStyle = '#D8D2BE'; c.fill(); ink(c, 2.4, PAL.ink);
    c.fillStyle = PAL.red; rr(c, -26, -76, 20, 10, 1); c.fill(); rr(c, -24, -54, 16, 9, 1); c.fill();
    rr(c, -24, -102, 18, 9, 2); c.fillStyle = PAL.gold; c.fill(); ink(c, 2, PAL.ink);
    glowDot(c, -15, -98, 34, PAL.gold, 0.7 + 0.2 * Math.sin(tt * 2));
    c.restore();
    // 바다
    var sg = c.createLinearGradient(0, wy, 0, H);
    sg.addColorStop(0, '#1B5A70'); sg.addColorStop(0.4, '#0D2F4A'); sg.addColorStop(1, '#05131F');
    c.fillStyle = sg; c.fillRect(0, wy, W, H - wy);
    drawSurface(c, 0, wy, W, tt, { color: PAL.glow });
    drawWoodcutWave(c, 0, wy + 26, W, 140, tt, PAL.paper, 0.22);
    c.fillStyle = hexA(PAL.glow, 0.4);
    for (var rf = 0; rf < 7; rf++) { var rfw = 40 - rf * 4; rr(c, mx - rfw / 2 + Math.sin(tt * 2 + rf) * 4, wy + 12 + rf * 16, rfw, 2.6, 1.3); c.fill(); }
    var vg = c.createLinearGradient(0, H - 70, 0, H); vg.addColorStop(0, 'rgba(3,8,16,0)'); vg.addColorStop(1, 'rgba(3,8,16,0.75)');
    c.fillStyle = vg; c.fillRect(0, H - 70, W, 70);
  }

  function drawRuneBorder(c, x, y, w, h, t, color) {
    var col = color || hexA(PAL.cyan, 0.7), tt = t || 0;
    c.save(); c.strokeStyle = col; c.lineWidth = 1.6;
    rr(c, x, y, w, h, 14); c.stroke();
    var cs = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]];
    c.fillStyle = col;
    for (var k = 0; k < 4; k++) { var p = cs[k]; poly(c, [[p[0], p[1] - 5], [p[0] + 5, p[1]], [p[0], p[1] + 5], [p[0] - 5, p[1]]], true); c.fill(); }
    for (var i = 0; i < w - 40; i += 26) {
      var px = x + 20 + i; c.globalAlpha = 0.3 + 0.35 * Math.abs(Math.sin(tt * 2 + i * 0.2));
      c.beginPath(); c.moveTo(px, y + 5); c.lineTo(px + 6, y + 11); c.lineTo(px + 12, y + 5); c.stroke();
      c.beginPath(); c.moveTo(px, y + h - 5); c.lineTo(px + 6, y + h - 11); c.lineTo(px + 12, y + h - 5); c.stroke();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  타이틀 장면 (390×800) · 작업장 장면 (284×168) · 초상화
  // ---------------------------------------------------------------------------
  function drawTitleScene(c, t) {
    var tt = t || 0, W = 390, H = 800, horizon = 470, i;
    // 하늘
    var g = c.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, '#04101F'); g.addColorStop(0.55, '#0B2944'); g.addColorStop(1, '#1D5C74');
    c.fillStyle = g; c.fillRect(0, 0, W, horizon + 2);
    // 별
    for (i = 0; i < 42; i++) {
      var sx = (i * 97 + 11) % W, sy = 10 + (i * 61) % 330, tw = 0.3 + 0.7 * Math.abs(Math.sin(tt * 1.3 + i));
      c.globalAlpha = tw * 0.7; c.fillStyle = i % 7 === 0 ? PAL.gold : PAL.paper; circle(c, sx, sy, i % 6 === 0 ? 1.7 : 1); c.fill();
    }
    c.globalAlpha = 1;
    // 오로라
    for (var a = 0; a < 2; a++) {
      c.save(); c.globalAlpha = 0.16 + 0.05 * Math.sin(tt * 0.8 + a);
      var ag = c.createLinearGradient(0, 150 + a * 60, W, 260 + a * 60);
      ag.addColorStop(0, hexA(PAL.teal, 0)); ag.addColorStop(0.35, hexA(PAL.cyan, 0.9)); ag.addColorStop(0.7, hexA(PAL.violet, 0.7)); ag.addColorStop(1, hexA(PAL.cyan, 0));
      c.fillStyle = ag; c.beginPath();
      c.moveTo(0, 210 + a * 62); var x;
      for (x = 0; x <= W; x += 30) c.lineTo(x, 190 + a * 62 + Math.sin(x * 0.022 + tt * 0.6 + a) * 22);
      for (x = W; x >= 0; x -= 30) c.lineTo(x, 250 + a * 62 + Math.sin(x * 0.02 + tt * 0.5 + a * 2) * 24);
      c.closePath(); c.fill(); c.restore();
    }
    // 달
    var mx = 312, my = 214, mr = 50;
    glowDot(c, mx, my, mr * 2.3, PAL.glow, 0.32);
    circle(c, mx, my, mr); c.fillStyle = '#F2EAD2'; c.fill(); ink(c, 3, PAL.ink);
    c.save(); circle(c, mx, my, mr); c.clip();
    c.strokeStyle = hexA(PAL.ink, 0.32); c.lineWidth = 1.6;
    for (var my2 = -mr + 6; my2 < mr; my2 += 7) { c.beginPath(); c.moveTo(mx - mr, my + my2); c.quadraticCurveTo(mx, my + my2 - 5, mx + mr, my + my2); c.stroke(); }
    c.restore();
    // 등대 섬 (왼쪽)
    c.save(); c.translate(64, horizon);
    poly(c, [[-70, 0], [-54, -26], [-22, -36], [8, -20], [18, 0]], true); c.fillStyle = '#0A1D30'; c.fill(); ink(c, 2.4, PAL.ink);
    hatch(c, -70, -36, 88, 36, { gap: 5, angle: -0.7, color: PAL.cyan, alpha: 0.12, lw: 1 });
    poly(c, [[-30, -34], [-25, -124], [-7, -124], [-2, -34]], true); c.fillStyle = '#DDD6C2'; c.fill(); ink(c, 2.6, PAL.ink);
    c.fillStyle = PAL.red; rr(c, -28, -102, 22, 12, 1); c.fill(); rr(c, -26, -72, 18, 11, 1); c.fill();
    rr(c, -27, -134, 22, 11, 2); c.fillStyle = PAL.gold; c.fill(); ink(c, 2.2, PAL.ink);
    poly(c, [[-30, -134], [-16, -146], [-2, -134]], true); c.fillStyle = PAL.ink; c.fill();
    // 회전 등대 불빛
    var ba = tt * 1.2;
    c.save(); c.globalAlpha = 0.3; c.fillStyle = hexA(PAL.gold, 0.9);
    c.beginPath(); c.moveTo(-16, -128); c.lineTo(-16 + Math.cos(ba) * 150, -128 + Math.sin(ba) * 40); c.lineTo(-16 + Math.cos(ba + 0.22) * 150, -128 + Math.sin(ba + 0.22) * 40); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-16, -128); c.lineTo(-16 - Math.cos(ba) * 110, -128 - Math.sin(ba) * 30); c.lineTo(-16 - Math.cos(ba + 0.22) * 110, -128 - Math.sin(ba + 0.22) * 30); c.closePath(); c.fill();
    c.restore();
    glowDot(c, -16, -128, 40, PAL.gold, 0.65 + 0.2 * Math.sin(tt * 2.4));
    c.restore();
    // 바다
    var sg = c.createLinearGradient(0, horizon, 0, H);
    sg.addColorStop(0, '#1B5A70'); sg.addColorStop(0.35, '#0D2F4A'); sg.addColorStop(1, '#04101C');
    c.fillStyle = sg; c.fillRect(0, horizon, W, H - horizon);
    drawSurface(c, 0, horizon, W, tt, { color: PAL.glow });
    // 달빛 수면 반사
    c.fillStyle = hexA(PAL.glow, 0.35);
    for (i = 0; i < 9; i++) { var rw = 62 - i * 5; rr(c, mx - rw / 2 + Math.sin(tt * 2 + i) * 5, horizon + 12 + i * 15, rw, 2.8, 1.4); c.fill(); }
    // 심해의 거대한 그림자 (수면 아래)
    c.save(); c.globalAlpha = 0.5;
    c.strokeStyle = '#06101E'; c.lineWidth = 26; c.lineCap = 'round';
    for (i = 0; i < 4; i++) {
      var tx = 330 + i * 14, ty = 700 - i * 40;
      c.beginPath(); c.moveTo(W + 20, 640 + i * 30); c.quadraticCurveTo(tx - 80, 560 + i * 22, tx - 30 + Math.sin(tt * 1.2 + i) * 16, 500 - i * 26); c.stroke();
    }
    c.strokeStyle = hexA(PAL.violet, 0.4); c.lineWidth = 5;
    for (i = 0; i < 4; i++) {
      var tx2 = 330 + i * 14;
      c.beginPath(); c.moveTo(W + 20, 640 + i * 30); c.quadraticCurveTo(tx2 - 80, 560 + i * 22, tx2 - 30 + Math.sin(tt * 1.2 + i) * 16, 500 - i * 26); c.stroke();
    }
    c.restore();
    // 물고기 유광 실루엣
    for (i = 0; i < 5; i++) {
      var fx = 80 + i * 66 + Math.sin(tt * 0.8 + i) * 24, fy = 560 + (i % 2) * 54 + Math.sin(tt * 1.1 + i * 2) * 12;
      c.save(); c.globalAlpha = 0.55; drawFish(c, SPECIES[(i * 3 + 1) % 12].id, fx, fy, 12 + (i % 2) * 5, tt + i, { dir: i % 2 ? -1 : 1 }); c.restore();
    }
    // 목판화 파도 겹겹이
    drawWoodcutWave(c, 0, 528, W, 120, tt, PAL.paper, 0.42);
    drawWoodcutWave(c, 0, 600, W, 190, tt * 1.2, PAL.paper, 0.22);
    // 보트 + 아리 + 루미
    drawBoat(c, 190, 516, 1.32, tt, {});
    drawHero(c, 192, 480, 1.02, tt, {});
    drawLumi(c, 256, 452, 1.05, tt, {});
    // 하단 비네트
    var vg = c.createLinearGradient(0, H - 190, 0, H); vg.addColorStop(0, 'rgba(3,8,16,0)'); vg.addColorStop(1, 'rgba(3,8,16,0.9)');
    c.fillStyle = vg; c.fillRect(0, H - 190, W, 190);
  }

  function drawHubScene(c, w, h, t, opts) {
    var tt = t || 0, W = w || 284, H = h || 168;
    c.save(); c.scale(W / 284, H / 168);
    var g = c.createLinearGradient(0, 0, 0, 168);
    g.addColorStop(0, '#061726'); g.addColorStop(0.58, '#0E3A52'); g.addColorStop(1, '#1B5C70');
    c.fillStyle = g; c.fillRect(0, 0, 284, 168);
    hatch(c, 0, 0, 284, 168, { gap: 6, angle: -0.8, color: PAL.cyan, alpha: 0.08, lw: 1 });
    // 달
    glowDot(c, 232, 42, 46, PAL.glow, 0.35);
    circle(c, 232, 42, 22); c.fillStyle = '#F2EAD2'; c.fill(); ink(c, 1.8, PAL.ink);
    // 등대
    poly(c, [[0, 118], [30, 100], [50, 110], [58, 118]], true); c.fillStyle = '#08192B'; c.fill(); ink(c, 1.8, PAL.ink);
    poly(c, [[26, 104], [30, 52], [42, 52], [46, 104]], true); c.fillStyle = '#DDD6C2'; c.fill(); ink(c, 1.8, PAL.ink);
    c.fillStyle = PAL.red; rr(c, 28, 82, 14, 8, 1); c.fill(); rr(c, 29, 66, 12, 7, 1); c.fill();
    rr(c, 28, 44, 16, 8, 2); c.fillStyle = PAL.gold; c.fill(); ink(c, 1.6, PAL.ink);
    glowDot(c, 36, 48, 26, PAL.gold, 0.7);
    c.save(); c.globalAlpha = 0.3; c.fillStyle = PAL.gold;
    c.beginPath(); c.moveTo(36, 48); c.lineTo(120, 20 + Math.sin(tt * 1.4) * 12); c.lineTo(122, 34 + Math.sin(tt * 1.4) * 12); c.closePath(); c.fill(); c.restore();
    // 바다
    c.fillStyle = '#0B3248'; c.fillRect(0, 118, 284, 50);
    drawSurface(c, 0, 118, 284, tt, { color: PAL.glow });
    drawWoodcutWave(c, 0, 132, 284, 40, tt, PAL.paper, 0.25);
    // 부두 말뚝 + 판자
    c.fillStyle = '#3B2A20';
    for (var i = 0; i < 4; i++) { rr(c, 14 + i * 26, 108, 8, 44, 2); c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 1.4; c.stroke(); }
    rr(c, 6, 106, 110, 7, 2); c.fillStyle = '#5A3F2C'; c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 1.6; c.stroke();
    // 상자 & 통
    rr(c, 72, 92, 22, 16, 2); c.fillStyle = PAL.gold; c.fill(); ink(c, 1.8, PAL.ink);
    c.beginPath(); c.moveTo(72, 92); c.lineTo(94, 108); c.moveTo(94, 92); c.lineTo(72, 108); c.strokeStyle = PAL.ink; c.lineWidth = 1.2; c.stroke();
    // 보트 + 아리 + 루미
    drawBoat(c, 178, 124, 0.86, tt, {});
    drawHero(c, 180, 100, 0.68, tt, {});
    drawLumi(c, 222, 84, 0.7, tt, {});
    c.restore();
  }

  function drawPortrait(c, who, size, t) {
    var tt = t || 0, S = size || 96, cx = S / 2, cy = S / 2;
    c.save();
    var g = c.createRadialGradient(cx, cy * 0.8, 4, cx, cy, S * 0.62);
    g.addColorStop(0, '#1C4C68'); g.addColorStop(0.7, '#0C243C'); g.addColorStop(1, '#061320');
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    hatch(c, 0, 0, S, S, { gap: Math.max(4, S / 22), angle: -0.6, color: PAL.cyan, alpha: 0.1, lw: 1 });
    c.strokeStyle = hexA(PAL.cyan, 0.55); c.lineWidth = Math.max(1.5, S * 0.02);
    circle(c, cx, cy, S * 0.45); c.stroke();
    circle(c, cx, cy, S * 0.485); c.stroke();
    if (who === 'ari') drawHero(c, cx, cy + S * 0.08, S / 80, tt, {});
    else if (who === 'lumi') drawLumi(c, cx, cy - S * 0.02, S / 62, tt, {});
    else if (BOSS_MAP[who]) drawBoss(c, who, cx, cy, S * 0.33, tt, {});
    else drawHero(c, cx, cy + S * 0.08, S / 80, tt, {});
    c.strokeStyle = PAL.ink; c.lineWidth = S * 0.04; c.strokeRect(0, 0, S, S);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  내보내기
  // ---------------------------------------------------------------------------
  var fns = [drawFish, drawBoss, drawHero, drawLumi, drawBoat, drawHook, drawHazard, drawGem, drawStormAnchor, drawHarpoon,
    drawDepthRuler, drawRegionBg, drawSurface, drawBurstSky, drawWoodcutWave, hatch, drawRuneBorder, drawTitleScene,
    drawHubScene, drawPortrait, drawLantern, sparkle];
  var NAMES = ['drawFish', 'drawBoss', 'drawHero', 'drawLumi', 'drawBoat', 'drawHook', 'drawHazard', 'drawGem', 'drawStormAnchor', 'drawHarpoon',
    'drawDepthRuler', 'drawRegionBg', 'drawSurface', 'drawBurstSky', 'drawWoodcutWave', 'hatch', 'drawRuneBorder', 'drawTitleScene',
    'drawHubScene', 'drawPortrait', 'drawLantern', 'sparkle'];
  var API = {
    PAL: PAL, FONT: FONT, SERIF: SERIF, FIELD: FIELD,
    REGIONS: REGIONS, BOSSES: BOSSES, SPECIES: SPECIES, SPECIES_ORDER: SPECIES_ORDER, UPGRADES: UPGRADES,
    HAZARD_KINDS: HAZARD_KINDS, HAZARD_INFO: HAZARD_INFO,
    REGION_MAP: REGION_MAP, BOSS_MAP: BOSS_MAP, SPECIES_MAP: SPECIES_MAP,
    fns: fns, clearBgCache: clearBgCache,
    clamp: clamp, lerp: lerp, hexA: hexA, rr: rr, circle: circle, ell: ell, poly: poly, star: star, txt: txt, ink: ink, glowDot: glowDot,
    hatchInside: hatchInside, getRegionBg: getRegionBg
  };
  for (var fi = 0; fi < NAMES.length; fi++) API[NAMES[fi]] = fns[fi];
  return API;
})();



  /* ==========================================================================
   *  [023] 어비스 캐스팅 ULTRA v2.0 확장 코드 아트 — V2
   *  「수심계의 무전 기록 — 네 불씨와 등대의 맹세」
   *   · 북유럽 에칭 목판화(선화 + 크로스해칭) × 항해/라디오 무전 로그
   *   · Portraits   — 초상화 9인 × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
   *   · StoryBg     — 10시퀀스 해도/수심 측량 배경(등고선·소나 링·나침반·부유물)
   *   · Etching     — 에칭 선화 일러스트 패널(판화 판 테두리 + 장면 + 화자 + 캡션 플레이트 + 의성어 스탬프)
   *   · FX          — 판화 임팩트 프레임 · 의성어 컷인 · 에칭 그레인
   *   · Scenes      — 타이틀 v2(심해 인장) · 진엔딩 「등대의 맹세」 카드
   *   · PaletteFX   — 필터 6종: none · neon · sepia · mono · ink · abyss
   *  v1.0 모듈(abyss-cast-sprites.js)은 그대로 보존(덮어쓰기 금지).
   * ======================================================================== */
  var V2 = (function () {
    'use strict';
    var TAU = Math.PI * 2;
    var INK = '#05101C', NIGHT = '#030A14', DEEP = '#06131F', DEEP2 = '#0A1E31', DEEP3 = '#102E48';
    var PAPER = '#EDE6D3', PAPER2 = '#D8CCB0', CREAM = '#F5EFE0';
    var CYAN = '#39E2D2', GLOW = '#8DF7EC', TEAL = '#1DA6A2', SEA = '#5FD3B8';
    var GOLD = '#EFC25A', AMBER = '#DE8B30', RED = '#D64A3C', EMBER = '#FF6B3A', VIOLET = '#9A6AE0', STEEL = '#7C96A8';
    var FONT = S.FONT, SERIF = S.SERIF;

    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function hexA(hex, a) {
      hex = String(hex || '#000').replace('#', '');
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      var n = parseInt(hex, 16);
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    function applyStops(g, stops) {
      if (!stops || !stops.length) return;
      if (typeof stops[0] === 'number') { for (var i = 0; i + 1 < stops.length; i += 2) g.addColorStop(clamp(+stops[i] || 0, 0, 1), stops[i + 1]); }
      else { for (var k = 0; k < stops.length; k++) g.addColorStop(stops.length === 1 ? 0 : k / (stops.length - 1), stops[k]); }
    }
    function lg(c, x0, y0, x1, y1, stops) { var g = c.createLinearGradient(x0, y0, x1, y1); applyStops(g, stops); return g; }
    function rg(c, x0, y0, r0, x1, y1, r1, stops) { var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1); applyStops(g, stops); return g; }
    function rr(c, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y);
      c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r);
      c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    }
    function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); }
    function ellipse(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
    function poly(c, pts) {
      c.beginPath();
      for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
      c.closePath();
    }
    function star(c, x, y, r1, r2, n, rot) {
      c.beginPath();
      for (var i = 0; i < n * 2; i++) {
        var a = (rot || 0) + i * Math.PI / n, r = i % 2 === 0 ? r1 : r2;
        if (i === 0) c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      c.closePath();
    }
    function hatch(c, x, y, w, h, gap, color, lw, alpha, down) {
      c.save(); c.strokeStyle = color || INK; c.globalAlpha = alpha == null ? 0.22 : alpha; c.lineWidth = lw || 1.4; c.lineCap = 'round';
      c.beginPath();
      var span = w + h;
      for (var d = -h; d < span; d += gap) {
        if (down) { c.moveTo(x + d, y); c.lineTo(x + d - h, y + h); }
        else { c.moveTo(x + d, y + h); c.lineTo(x + d + h, y); }
      }
      c.stroke(); c.restore();
    }
    function crossHatch(c, x, y, w, h, gap, color, lw, alpha) {
      hatch(c, x, y, w, h, gap, color, lw, alpha, false);
      hatch(c, x, y, w, h, gap * 1.4, color, lw, alpha * 0.8, true);
    }
    function dots(c, x, y, w, h, step, color, alpha, r) {
      c.save(); c.fillStyle = color; c.globalAlpha = alpha == null ? 0.26 : alpha;
      for (var yy = y; yy < y + h; yy += step) {
        var row = Math.round((yy - y) / step);
        for (var xx = x + (row % 2 ? step / 2 : 0); xx < x + w; xx += step) { c.beginPath(); c.arc(xx, yy, r == null ? 1.3 : r, 0, TAU); c.fill(); }
      }
      c.restore();
    }
    function inkStroke(c, w, color) { c.lineWidth = w || 3.2; c.strokeStyle = color || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
    function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
      c.save(); c.font = '900 ' + size + 'px ' + (font || FONT); c.textAlign = align || 'center'; c.textBaseline = 'middle';
      if (stroke) { c.lineWidth = sw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
      c.fillStyle = fill; c.fillText(s, x, y); c.restore();
    }
    function sparkle(c, x, y, r, color, alpha, t) {
      c.save(); c.translate(x, y); c.globalAlpha = alpha == null ? 1 : alpha;
      var sc = 0.8 + Math.sin((t || 0) * 6 + x) * 0.2;
      star(c, 0, 0, r * sc, r * 0.34 * sc, 4, (t || 0) * 0.8); c.fillStyle = color || GLOW; c.fill();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  인물 · 감정 데이터
    // -------------------------------------------------------------------------
    var WHO = [
      { id: 'ari',      name: '어부 아리',              tag: '어비스 작살의 후계자',       col: '#EFC25A' },
      { id: 'lumi',     name: '등불 오징어 루미',        tag: '마지막 등불을 품은 안내자',   col: '#39E2D2' },
      { id: 'b0',       name: '등대지기 대왕도미',       tag: '제1해역 심해왕',             col: '#EFC25A' },
      { id: 'b1',       name: '안개 난파선 유령상어',    tag: '제2해역 심해왕',             col: '#8FB3C4' },
      { id: 'b2',       name: '열수구 화산아귀',         tag: '제3해역 심해왕',             col: '#FF6B3A' },
      { id: 'b3',       name: '심연 크라켄',             tag: '제4해역 심해왕',             col: '#9A6AE0' },
      { id: 'grandpa',  name: '전임 등대지기 · 할아버지', tag: '무전 기록 속 목소리',        col: '#BFB8A2' },
      { id: 'radio',    name: '작살 보트 무전탑',        tag: '자동 중계 · CH 16',          col: '#5FD3B8' },
      { id: 'narrator', name: '항해 무전 로그',          tag: '수심계가 기록한 문장',        col: '#EDE6D3' }
    ];
    var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
    var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '장쾌', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };
    var WHO_MAP = {};
    (function () { for (var i = 0; i < WHO.length; i++) WHO_MAP[WHO[i].id] = WHO[i]; })();

    var STORY_META = {
      prologue: { pl: 'I',    short: '꺼져 가는 등대',   label: '프롤로그 · 꺼져 가는 등대',    depth: 0,   ch: 'CH 16', time: '23:40', region: -1, scene: 'storm',    accent: '#8FB3C4' },
      r0_in:    { pl: 'II',   short: '등대 얕은 만',     label: '제1해역 · 등대 얕은 만',      depth: 12,  ch: 'CH 16', time: '00:12', region: 0,  scene: 'shallows', accent: '#EFC25A' },
      r0_out:   { pl: 'III',  short: '첫 불씨',          label: '제1해역 · 첫 불씨',           depth: 46,  ch: 'CH 16', time: '00:31', region: 0,  scene: 'bream',    accent: '#EFC25A', bright: true },
      r1_in:    { pl: 'IV',   short: '안개 난파선',      label: '제2해역 · 안개 난파선',       depth: 66,  ch: 'CH 09', time: '01:04', region: 1,  scene: 'wreck',    accent: '#8FB3C4' },
      r1_out:   { pl: 'V',    short: '뱃고동이 멎은 자리', label: '제2해역 · 뱃고동이 멎은 자리', depth: 88,  ch: 'CH 09', time: '01:29', region: 1,  scene: 'shark',    accent: '#8FB3C4', bright: true },
      r2_in:    { pl: 'VI',   short: '열수구 심해',      label: '제3해역 · 열수구 심해',       depth: 118, ch: 'CH 06', time: '02:12', region: 2,  scene: 'vent',     accent: '#DE8B30' },
      r2_out:   { pl: 'VII',  short: '식어 가는 아가리', label: '제3해역 · 식어 가는 아가리',  depth: 138, ch: 'CH 06', time: '02:41', region: 2,  scene: 'angler',   accent: '#DE8B30', bright: true },
      r3_in:    { pl: 'VIII', short: '심연 크라켄 구덩이', label: '제4해역 · 심연 크라켄 구덩이', depth: 178, ch: 'CH 72', time: '03:27', region: 3, scene: 'pit',      accent: '#9A6AE0' },
      r3_out:   { pl: 'IX',   short: '심연의 문지기',    label: '제4해역 · 심연의 문지기',     depth: 198, ch: 'CH 72', time: '03:58', region: 3,  scene: 'kraken',   accent: '#9A6AE0', bright: true },
      true_end: { pl: 'X',    short: '수심계의 마지막 기록', label: '진엔딩 · 수심계의 마지막 기록', depth: 0, ch: 'CH 16', time: '05:12', region: 3, scene: 'dawn', accent: '#EFC25A', bright: true, trueEnd: true }
    };
    var STORY_BG_KEYS = ['prologue', 'r0_in', 'r0_out', 'r1_in', 'r1_out', 'r2_in', 'r2_out', 'r3_in', 'r3_out', 'true_end'];

    var CACHE = {};
    function clearCache() { CACHE = {}; }

    // -------------------------------------------------------------------------
    //  에칭 종이 · 페이퍼 캐시
    // -------------------------------------------------------------------------
    function makePaper(w, h) {
      var k = 'paper_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = Math.max(1, w | 0); cv.height = Math.max(1, h | 0);
      var c = cv.getContext('2d');
      c.fillStyle = lg(c, 0, 0, w, h, ['#F4EEDC', '#EDE6D3', '#DDD2B8']); c.fillRect(0, 0, w, h);
      var i, x, y;
      for (i = 0; i < 240; i++) { x = (i * 137 + 29) % w; y = (i * 89 + 17) % h; c.fillStyle = hexA('#6A5A3A', 0.04 + (i % 5) * 0.012); c.beginPath(); c.arc(x, y, 1 + (i % 3), 0, TAU); c.fill(); }
      c.strokeStyle = hexA('#6A5A3A', 0.07); c.lineWidth = 1;
      for (i = 0; i < 70; i++) { x = (i * 97 + 13) % w; y = (i * 53 + 7) % h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14 + (i % 12), y + ((i % 3) - 1) * 2); c.stroke(); }
      var g = rg(c, w / 2, h / 2, w * 0.32, w / 2, h / 2, w * 0.86, [hexA('#6A5A3A', 0), hexA('#6A5A3A', 0.18)]);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function makeGrain(w, h) {
      var k = 'grain_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d');
      hatch(c, 0, 0, w, h, 11, INK, 1.1, 0.07, true);
      hatch(c, 0, 0, w, h, 17, CYAN, 1, 0.035, false);
      for (var i = 0; i < 260; i++) { var x = (i * 89 + 7) % w, y = (i * 53 + 11) % h; c.fillStyle = hexA(INK, 0.07); c.fillRect(x, y, 1.6, 1.6); }
      var vg = c.createRadialGradient(w / 2, h / 2, h * 0.38, w / 2, h / 2, w * 0.78);
      vg.addColorStop(0, hexA(INK, 0)); vg.addColorStop(1, hexA(INK, 0.34));
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function drawGrain(c, w, h) {
      w = w || 390; h = h || 800;
      var g = makeGrain(390, 800); if (!g) return;
      c.save(); c.drawImage(g, 0, 0, 390, 800, 0, 0, w, h); c.restore();
    }

    // -------------------------------------------------------------------------
    //  에칭 변환 — 컬러 스프라이트를 잉크 듀오톤(판화)으로
    // -------------------------------------------------------------------------
    function etchedSprite(key, w, h, drawFn) {
      var k = 'etch_' + key + '_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var c2 = cv.getContext('2d');
      try { c2.save(); drawFn(c2, w, h); c2.restore(); } catch (e) {}
      try {
        var im = c2.getImageData(0, 0, w, h), d = im.data;
        for (var i = 0; i < d.length; i += 4) {
          var a = d[i + 3]; if (!a) continue;
          var lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
          d[i] = 5; d[i + 1] = 16; d[i + 2] = 28; d[i + 3] = Math.max(0, Math.min(255, a * (1 - lum * 0.8)));
        }
        c2.putImageData(im, 0, 0);
      } catch (e2) {}
      CACHE[k] = cv; return cv;
    }

    // -------------------------------------------------------------------------
    //  공통 표정 레이어 (잉크 선화 · 96 좌표계 기준 절대 px)
    // -------------------------------------------------------------------------
    function emoFace(c, emo, cx, eyeY, dx, mouthY, mw) {
      var L = cx - dx, R = cx + dx;
      c.save(); c.strokeStyle = INK; c.fillStyle = INK; c.lineWidth = 1.9; c.lineCap = 'round'; c.lineJoin = 'round';
      if (emo === 'calm') {
        circle(c, L, eyeY, 1.8); c.fill(); circle(c, R, eyeY, 1.8); c.fill();
        c.beginPath(); c.moveTo(cx - mw * 0.45, mouthY); c.lineTo(cx + mw * 0.45, mouthY); c.stroke();
      } else if (emo === 'smile') {
        c.beginPath(); c.arc(L, eyeY + 1, 2.3, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1, 2.3, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(cx, mouthY - 2, mw * 0.62, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      } else if (emo === 'laugh') {
        c.beginPath(); c.arc(L, eyeY + 1.5, 2.4, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1.5, 2.4, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
        c.beginPath(); c.arc(cx, mouthY - 2, mw * 0.78, 0, Math.PI); c.closePath(); c.fillStyle = '#3A1E14'; c.fill(); c.stroke();
        c.fillStyle = hexA(RED, 0.4); circle(c, cx - dx - 5, eyeY + 6, 2.2); c.fill(); circle(c, cx + dx + 5, eyeY + 6, 2.2); c.fill();
      } else if (emo === 'angry') {
        circle(c, L, eyeY, 1.9); c.fill(); circle(c, R, eyeY, 1.9); c.fill();
        c.beginPath(); c.moveTo(L - 3.4, eyeY - 4.6); c.lineTo(L + 2.6, eyeY - 2.2); c.moveTo(R + 3.4, eyeY - 4.6); c.lineTo(R - 2.6, eyeY - 2.2); c.stroke();
        c.beginPath(); c.arc(cx, mouthY + 2.6, mw * 0.6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        c.strokeStyle = RED; c.lineWidth = 1.7;
        c.beginPath(); c.moveTo(cx + dx + 9, eyeY - 11); c.lineTo(cx + dx + 14, eyeY - 10); c.moveTo(cx + dx + 11.5, eyeY - 13.5); c.lineTo(cx + dx + 11.5, eyeY - 7.5); c.stroke();
      } else if (emo === 'shock') {
        c.fillStyle = '#FFF8EC'; circle(c, L, eyeY, 3.1); c.fill(); c.stroke();
        circle(c, R, eyeY, 3.1); c.fill(); c.stroke();
        c.fillStyle = INK; circle(c, L, eyeY, 1.15); c.fill(); circle(c, R, eyeY, 1.15); c.fill();
        ellipse(c, cx, mouthY + 1, mw * 0.42, mw * 0.58, 0); c.fillStyle = '#2A1610'; c.fill(); c.stroke();
        c.strokeStyle = hexA(CYAN, 0.9); c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx - dx - 8, eyeY - 7); c.lineTo(cx - dx - 11, eyeY - 1); c.moveTo(cx + dx + 8, eyeY - 7); c.lineTo(cx + dx + 11, eyeY - 1); c.stroke();
      } else if (emo === 'sad') {
        circle(c, L, eyeY + 0.6, 1.8); c.fill(); circle(c, R, eyeY + 0.6, 1.8); c.fill();
        c.beginPath(); c.moveTo(L - 3, eyeY - 2.4); c.lineTo(L + 2.4, eyeY - 4.4); c.moveTo(R + 3, eyeY - 2.4); c.lineTo(R - 2.4, eyeY - 4.4); c.stroke();
        c.beginPath(); c.arc(cx, mouthY + 3.4, mw * 0.6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(cx, eyeY - 9); c.lineTo(cx, eyeY - 5); c.moveTo(cx - 3, eyeY - 7.4); c.lineTo(cx, eyeY - 6); c.moveTo(cx + 3, eyeY - 7.4); c.lineTo(cx, eyeY - 6); c.stroke();
      } else if (emo === 'resolve') {
        circle(c, L, eyeY, 2); c.fill(); circle(c, R, eyeY, 2); c.fill();
        c.fillStyle = '#FFF8EC'; circle(c, L - 0.7, eyeY - 0.7, 0.7); c.fill(); circle(c, R - 0.7, eyeY - 0.7, 0.7); c.fill();
        c.beginPath(); c.moveTo(L - 3.6, eyeY - 4); c.lineTo(L + 2.8, eyeY - 3); c.moveTo(R + 3.6, eyeY - 4); c.lineTo(R - 2.8, eyeY - 3); c.stroke();
        c.beginPath(); c.moveTo(cx - mw * 0.5, mouthY); c.lineTo(cx + mw * 0.5, mouthY); c.stroke();
        sparkle(c, cx + dx + 10, eyeY - 9, 3.4, GOLD, 0.95, 0);
      } else if (emo === 'tear') {
        c.beginPath(); c.arc(L, eyeY + 0.4, 2.4, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 0.4, 2.4, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
        c.beginPath(); c.moveTo(cx - mw * 0.5, mouthY + 1); c.quadraticCurveTo(cx, mouthY + 3.6, cx + mw * 0.5, mouthY + 1); c.stroke();
        c.strokeStyle = hexA(CYAN, 0.95); c.lineWidth = 2;
        c.beginPath(); c.moveTo(L, eyeY + 2.4); c.quadraticCurveTo(L - 1.2, eyeY + 7, L, eyeY + 10); c.stroke();
        c.beginPath(); c.moveTo(R, eyeY + 2.4); c.quadraticCurveTo(R + 1.2, eyeY + 7, R, eyeY + 10); c.stroke();
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  초상화 9인 × 감정 8종 (96×96 좌표계 · 심해 메달리온)
    // -------------------------------------------------------------------------
    function drawPortrait(c, who, emo, size, opts) {
      opts = opts || {}; size = size || 120; var t = opts.t || 0;
      var wdef = WHO_MAP[who] || WHO_MAP.narrator;
      emo = EMOTION_NAMES[emo] ? emo : 'calm';
      var s = size / 96;
      c.save(); c.translate(opts.x || 0, opts.y || 0); c.scale(s, s);
      circle(c, 48, 48, 47); c.fillStyle = lg(c, 0, 0, 96, 96, ['#123A55', '#0A2238', '#04101C']); c.fill();
      c.save(); circle(c, 48, 48, 45); c.clip();
      c.strokeStyle = hexA(wdef.col, 0.22); c.lineWidth = 1.1;
      circle(c, 48, 62, 16 + 4 * Math.sin(t * 1.5)); c.stroke();
      circle(c, 48, 62, 28 + 4 * Math.sin(t * 1.5 + 0.8)); c.stroke();
      hatch(c, 0, 0, 96, 96, 7, wdef.col, 1.1, 0.14, true);
      c.restore();
      c.strokeStyle = hexA(wdef.col, 0.8); c.lineWidth = 1.6; circle(c, 48, 48, 43.5); c.stroke();
      circle(c, 48, 48, 46.5); inkStroke(c, 3.2, INK);

      c.save(); circle(c, 48, 48, 41.5); c.clip();
      if (who === 'ari') {
        // 노란 유막 작업복 어깨
        c.beginPath(); c.moveTo(6, 96); c.quadraticCurveTo(14, 66, 48, 64); c.quadraticCurveTo(82, 66, 90, 96); c.closePath();
        c.fillStyle = lg(c, 0, 62, 0, 96, ['#F2C14E', '#D08F27', '#8A5A14']); c.fill(); inkStroke(c, 3, INK);
        c.fillStyle = CYAN; c.beginPath(); c.ellipse(48, 64, 22, 5, 0, 0, TAU); c.fill(); inkStroke(c, 1.8, INK);
        rr(c, 40, 56, 16, 12, 5); c.fillStyle = '#D9A46A'; c.fill(); inkStroke(c, 2.4, INK);
        circle(c, 48, 45, 18.5); c.fillStyle = lg(c, 36, 28, 62, 62, ['#F4D0A8', '#DBA873', '#A8753E']); c.fill(); inkStroke(c, 3, INK);
        c.beginPath(); c.arc(48, 46, 18.5, Math.PI * 1.06, Math.PI * 1.94); c.lineTo(62, 40); c.lineTo(34, 40); c.closePath();
        c.fillStyle = '#26313D'; c.fill();
        c.beginPath(); c.arc(48, 28, 16.5, Math.PI, TAU); c.closePath(); c.fillStyle = PAPER; c.fill(); inkStroke(c, 2.6, INK);
        rr(c, 30, 25, 36, 6.5, 3); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.2, INK);
        c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1; for (var k1 = 0; k1 < 5; k1++) { c.beginPath(); c.moveTo(35 + k1 * 6.5, 26.5); c.lineTo(35 + k1 * 6.5, 31); c.stroke(); }
        circle(c, 48, 19, 3.4); c.fillStyle = CYAN; c.fill(); inkStroke(c, 1.5, INK);
        emoFace(c, emo, 48, 46, 7, 55, 8);
      } else if (who === 'lumi') {
        c.fillStyle = rg(c, 48, 48, 4, 48, 48, 44, [hexA(GLOW, 0.5), hexA(CYAN, 0.18), hexA(CYAN, 0)]);
        c.fillRect(0, 0, 96, 96);
        c.beginPath(); c.moveTo(48, 14); c.quadraticCurveTo(72, 26, 68, 52); c.quadraticCurveTo(48, 68, 28, 52); c.quadraticCurveTo(24, 26, 48, 14); c.closePath();
        c.fillStyle = lg(c, 28, 16, 68, 66, ['#C9FBF2', CYAN, '#127F86']); c.fill(); inkStroke(c, 3, INK);
        poly(c, [[28, 34], [12, 26], [24, 44]], true); c.fillStyle = GLOW; c.fill(); inkStroke(c, 2.2, INK);
        poly(c, [[68, 34], [84, 26], [72, 44]], true); c.fillStyle = GLOW; c.fill(); inkStroke(c, 2.2, INK);
        c.strokeStyle = '#0E7C86'; c.lineWidth = 2.6; c.lineCap = 'round';
        for (var q = -1; q <= 1; q++) {
          c.beginPath(); c.moveTo(48 + q * 7, 66);
          c.quadraticCurveTo(48 + q * 9 + Math.sin(t * 4 + q) * 3, 76, 48 + q * 8 + Math.sin(t * 3.4 + q) * 4, 86); c.stroke();
        }
        // 눈·입 = 감정
        var eL = 40, eR = 56, ey = 40;
        if (emo === 'calm' || emo === 'sad' || emo === 'tear') { circle(c, eL, ey, 5); c.fillStyle = '#FFF8EC'; c.fill(); inkStroke(c, 2, INK); circle(c, eR, ey, 5); c.fill(); inkStroke(c, 2, INK); circle(c, eL - 0.5, ey, 2.4); c.fillStyle = INK; c.fill(); circle(c, eR - 0.5, ey, 2.4); c.fill(); }
        else if (emo === 'smile' || emo === 'laugh') { c.beginPath(); c.arc(eL, ey + 1.5, 4.6, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke(); c.beginPath(); c.arc(eR, ey + 1.5, 4.6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
        else if (emo === 'angry' || emo === 'resolve') { circle(c, eL, ey, 4.4); c.fillStyle = '#FFF8EC'; c.fill(); inkStroke(c, 2, INK); circle(c, eR, ey, 4.4); c.fill(); inkStroke(c, 2, INK); circle(c, eL, ey, 2.2); c.fillStyle = INK; c.fill(); circle(c, eR, ey, 2.2); c.fill(); c.beginPath(); c.moveTo(eL - 6, ey - 7); c.lineTo(eL + 3, ey - 4.5); c.moveTo(eR + 6, ey - 7); c.lineTo(eR - 3, ey - 4.5); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); }
        else if (emo === 'shock') { circle(c, eL, ey, 5.6); c.fillStyle = '#FFF8EC'; c.fill(); inkStroke(c, 2, INK); circle(c, eR, ey, 5.6); c.fill(); inkStroke(c, 2, INK); circle(c, eL, ey, 1.8); c.fillStyle = INK; c.fill(); circle(c, eR, ey, 1.8); c.fill(); }
        c.beginPath(); c.arc(48, 52, 4.2, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke();
        if (emo === 'tear') { c.strokeStyle = CYAN; c.lineWidth = 2; c.beginPath(); c.moveTo(eL, ey + 6); c.lineTo(eL, ey + 12); c.moveTo(eR, ey + 6); c.lineTo(eR, ey + 12); c.stroke(); }
      } else if (who === 'grandpa') {
        // 전임 등대지기 — 무전 기록 속 유령
        c.save(); c.globalAlpha = 0.16; c.fillStyle = GLOW; c.beginPath(); c.arc(48, 40, 34, 0, TAU); c.fill(); c.restore();
        c.beginPath(); c.moveTo(4, 96); c.quadraticCurveTo(14, 64, 48, 62); c.quadraticCurveTo(82, 64, 92, 96); c.closePath();
        c.fillStyle = lg(c, 0, 62, 0, 96, ['#3A4E60', '#1B2A3A']); c.fill(); inkStroke(c, 3, INK);
        c.beginPath(); c.moveTo(33, 62); c.lineTo(48, 80); c.lineTo(63, 62); c.closePath(); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.2, INK);
        circle(c, 48, 44, 17); c.fillStyle = lg(c, 36, 28, 62, 60, ['#E8D2B4', '#BFA07C']); c.fill(); inkStroke(c, 2.8, INK);
        // 흰 수염
        c.beginPath(); c.moveTo(32, 50); c.quadraticCurveTo(34, 68, 48, 78); c.quadraticCurveTo(62, 68, 64, 50); c.quadraticCurveTo(48, 58, 32, 50); c.closePath();
        c.fillStyle = '#F2EEE4'; c.fill(); inkStroke(c, 2.2, INK);
        for (var b1 = 0; b1 < 4; b1++) { c.beginPath(); c.moveTo(40 + b1 * 5, 56); c.lineTo(40 + b1 * 5, 68); c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1; c.stroke(); }
        // 등대지기 모자
        c.beginPath(); c.moveTo(28, 30); c.quadraticCurveTo(48, 14, 68, 30); c.closePath(); c.fillStyle = '#1E3448'; c.fill(); inkStroke(c, 2.6, INK);
        rr(c, 24, 29, 48, 6, 3); c.fillStyle = '#1E3448'; c.fill(); inkStroke(c, 2.4, INK);
        circle(c, 48, 27, 3.4); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.4, INK);
        emoFace(c, emo, 48, 44, 6.5, 54, 7);
      } else if (who === 'radio') {
        rr(c, 18, 30, 60, 48, 6); c.fillStyle = lg(c, 0, 30, 0, 78, ['#2A4A60', '#12283A']); c.fill(); inkStroke(c, 3, INK);
        rr(c, 24, 36, 26, 20, 3); c.fillStyle = '#061826'; c.fill(); inkStroke(c, 1.8, CYAN);
        // 다이얼
        c.strokeStyle = CYAN; c.lineWidth = 1.6; c.beginPath(); c.arc(39, 46, 8.5, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        var ang = -Math.PI * 0.75 + (0.5 + 0.5 * Math.sin(t * 2)) * Math.PI * 1.5;
        c.beginPath(); c.moveTo(39, 47); c.lineTo(39 + Math.cos(ang) * 9, 47 + Math.sin(ang) * 9); c.strokeStyle = GOLD; c.lineWidth = 1.8; c.stroke();
        circle(c, 39, 47, 1.8); c.fillStyle = GOLD; c.fill();
        // 스피커 그리드
        dots(c, 56, 36, 18, 20, 4, CREAM, 0.6, 1.1);
        // VU 바 (감정)
        var bars = emo === 'angry' ? 5 : emo === 'shock' ? 4 : (emo === 'sad' || emo === 'tear') ? 1 : emo === 'laugh' ? 5 : emo === 'resolve' ? 4 : emo === 'smile' ? 3 : 2;
        for (var b2 = 0; b2 < 5; b2++) {
          var bh = 3 + b2 * 2.6, on = b2 < bars;
          c.fillStyle = on ? (b2 >= 4 ? RED : GOLD) : hexA(CREAM, 0.22);
          c.fillRect(56 + b2 * 4, 74 - bh, 2.6, bh);
        }
        // 안테나
        c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(66, 30); c.lineTo(78, 10); c.stroke();
        c.beginPath(); c.arc(80, 17, 5, -1.2, 0.6); c.strokeStyle = hexA(CYAN, 0.85); c.lineWidth = 1.8; c.stroke();
        c.beginPath(); c.arc(80, 17, 9, -1.0, 0.4); c.strokeStyle = hexA(CYAN, 0.45); c.lineWidth = 1.5; c.stroke();
      } else if (who === 'narrator') {
        // 항해 로그 — 나침반 + 깃펜 + 로그 책
        c.save(); c.translate(48, 44);
        circle(c, 0, 0, 21); c.fillStyle = 'rgba(237,230,211,.12)'; c.fill(); inkStroke(c, 2.4, GOLD);
        circle(c, 0, 0, 16); c.strokeStyle = hexA(CREAM, 0.6); c.lineWidth = 1.2; c.stroke();
        for (var n1 = 0; n1 < 8; n1++) { var a1 = n1 * Math.PI / 4; c.beginPath(); c.moveTo(Math.cos(a1) * 4, Math.sin(a1) * 4); c.lineTo(Math.cos(a1) * (n1 % 2 ? 13 : 19), Math.sin(a1) * (n1 % 2 ? 13 : 19)); c.strokeStyle = n1 % 2 ? hexA(CREAM, 0.7) : GOLD; c.lineWidth = n1 % 2 ? 1.4 : 2.2; c.stroke(); }
        c.restore();
        rr(c, 22, 64, 52, 26, 3); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.2, INK);
        c.beginPath(); c.moveTo(48, 64); c.lineTo(48, 90); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke();
        c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.2;
        for (var ln1 = 0; ln1 < 3; ln1++) { c.beginPath(); c.moveTo(26, 70 + ln1 * 6); c.lineTo(44, 70 + ln1 * 6); c.moveTo(52, 70 + ln1 * 6); c.lineTo(70, 70 + ln1 * 6); c.stroke(); }
        // 깃펜
        c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.moveTo(66, 60); c.quadraticCurveTo(76, 44, 72, 24); c.stroke();
        poly(c, [[72, 24], [80, 34], [72, 42], [64, 34]], true); c.fillStyle = hexA(GOLD, 0.85); c.fill(); inkStroke(c, 1.6, INK);
      } else {
        // 심해왕 4종 — v1 drawBoss 상반신 + 감정 서브 배지
        S.drawBoss(c, who, 48, 86, 38, t, { enrage: emo === 'angry' });
        circle(c, 76, 76, 11); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2, INK);
        circle(c, 76, 76, 9); c.fillStyle = hexA(wdef.col, 0.3); c.fill();
        emoFace(c, emo, 76, 75, 3.1, 80, 4.2);
      }
      c.restore();
      circle(c, 48, 48, 46); inkStroke(c, 3.4, INK);
      circle(c, 48, 48, 49); c.strokeStyle = hexA(wdef.col, 0.8); c.lineWidth = 1.8; c.stroke();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  이야기 배경 (해도 · 수심 측량 · 10시퀀스)
    // -------------------------------------------------------------------------
    function waveBand(c, x, y, w, t, color) {
      c.save();
      c.fillStyle = hexA(color, 0.16); c.fillRect(x, y, w, 38);
      for (var r = 0; r < 3; r++) {
        c.strokeStyle = hexA(color, 0.42 - r * 0.1); c.lineWidth = 1.8;
        c.beginPath();
        for (var xx = 0; xx <= w; xx += 9) {
          var yy = y + 9 + r * 10 + Math.sin(xx * 0.05 + t * (1.1 + r * 0.2) + r) * 3.2;
          if (xx === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy);
        }
        c.stroke();
      }
      c.restore();
    }
    function compassRose(c, cx, cy, r, color, t) {
      c.save(); c.translate(cx, cy); c.globalAlpha = 0.5;
      circle(c, 0, 0, r); c.strokeStyle = hexA(color, 0.5); c.lineWidth = 1.4; c.stroke();
      circle(c, 0, 0, r * 0.72); c.strokeStyle = hexA(color, 0.3); c.lineWidth = 1; c.stroke();
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4 + t * 0.05, len = i % 2 === 0 ? r : r * 0.58;
        c.beginPath(); c.moveTo(Math.cos(a) * len, Math.sin(a) * len); c.lineTo(Math.cos(a + Math.PI / 2) * 3.4, Math.sin(a + Math.PI / 2) * 3.4); c.lineTo(Math.cos(a - Math.PI / 2) * 3.4, Math.sin(a - Math.PI / 2) * 3.4); c.closePath();
        c.fillStyle = hexA(color, i % 2 === 0 ? 0.5 : 0.26); c.fill();
      }
      c.restore();
    }
    function runeCorners(c, x, y, w, h, color) {
      c.save(); c.strokeStyle = hexA(color, 0.55); c.lineWidth = 1.6;
      var L = 14;
      [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(function (p) {
        c.beginPath(); c.moveTo(p[0] + p[2] * L, p[1]); c.lineTo(p[0], p[1]); c.lineTo(p[0], p[1] + p[3] * L); c.stroke();
        c.beginPath(); c.moveTo(p[0] + p[2] * 4, p[1] + p[3] * 8); c.lineTo(p[0] + p[2] * 8, p[1] + p[3] * 4); c.stroke();
      });
      c.restore();
    }
    function drawStoryBg(c, key, t) {
      t = t || 0;
      var meta = STORY_META[key] || STORY_META.prologue;
      var W = 390, H = 800;
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, H, ['#08253C', '#061A2C', '#04101C', '#020810']); c.fillRect(0, 0, W, H);
      // 소나 링 (우하단)
      var cx = W * 0.74, cy = H * 0.80;
      for (var i = 1; i <= 5; i++) {
        circle(c, cx, cy, 26 * i + ((t * 14) % 26));
        c.strokeStyle = hexA(meta.accent, 0.16 - i * 0.018); c.lineWidth = 1.3; c.stroke();
      }
      // 수심 등고선 (아이소바스)
      c.save();
      for (var k = 0; k < 7; k++) {
        var y0 = H * (0.28 + k * 0.095);
        c.beginPath();
        for (var x = 0; x <= W; x += 10) {
          var y = y0 + Math.sin(x * 0.021 + k * 1.7 + t * 0.12) * 9 + Math.sin(x * 0.047 + k) * 4;
          if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.strokeStyle = hexA(meta.accent, 0.14); c.lineWidth = 1.2; c.stroke();
      }
      c.restore();
      // 수심 숫자 워터마크
      c.save(); c.globalAlpha = 0.09; txt(c, String(meta.depth) + 'm', W / 2, H * 0.52, 130, meta.accent, null, 0, 'center', SERIF); c.restore();
      waveBand(c, 0, 0, W, t, meta.accent);
      compassRose(c, W - 46, 78, 24, meta.accent, t);
      // 부유물 · 기포
      for (var b = 0; b < 18; b++) {
        var bx = (b * 79 + 13 + Math.sin(t * 0.5 + b) * 12 + W * 4) % W;
        var by = H - ((b * 131 + t * (12 + (b % 4) * 7)) % (H + 40));
        c.save(); c.globalAlpha = 0.22 + 0.2 * Math.abs(Math.sin(t * 1.3 + b * 1.1));
        c.strokeStyle = b % 3 === 0 ? meta.accent : GLOW; c.lineWidth = 1.2;
        circle(c, bx, by, 1.8 + (b % 3) * 1.1); c.stroke(); c.restore();
      }
      // 프레임 이중 규칙 + 룬 모서리
      c.strokeStyle = hexA(PAPER, 0.32); c.lineWidth = 2; c.strokeRect(7.5, 7.5, W - 15, H - 15);
      c.strokeStyle = hexA(meta.accent, 0.3); c.lineWidth = 1; c.strokeRect(12.5, 12.5, W - 25, H - 25);
      runeCorners(c, 16, 16, W - 32, H - 32, meta.accent);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  에칭 선화 장면 부품
    // -------------------------------------------------------------------------
    function etchWave(c, y, w, t, amp, lw) {
      c.save(); c.strokeStyle = INK; c.lineWidth = lw || 2.2; c.lineCap = 'round';
      c.beginPath();
      for (var x = 0; x <= w; x += 8) {
        var yy = y + Math.sin(x * 0.05 + (t || 0) * 1.3) * (amp || 5) + Math.sin(x * 0.12 + (t || 0) * 1.9) * (amp || 5) * 0.4;
        if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy);
      }
      c.stroke(); c.restore();
    }
    function etchFlame(c, x, y, s, t, col) {
      c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
      var w = Math.sin((t || 0) * 5 + x) * 2;
      c.fillStyle = rg(c, 0, 0, 1, 0, 0, 26, [hexA(col || GOLD, 0.55), hexA(col || GOLD, 0)]);
      circle(c, 0, 0, 26); c.fill();
      c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(11 + w, -2, 7, 9); c.quadraticCurveTo(0, 15, -7, 9); c.quadraticCurveTo(-11 + w, -2, 0, -16); c.closePath();
      c.fillStyle = col || GOLD; c.fill(); inkStroke(c, 2, INK);
      c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(5 + w * 0.5, 0, 3, 6); c.quadraticCurveTo(0, 9, -3, 6); c.quadraticCurveTo(-5 + w * 0.5, 0, 0, -8); c.closePath();
      c.fillStyle = CREAM; c.fill();
      c.restore();
    }
    function etchLighthouse(c, x, y, s, lit, t) {
      c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
      if (lit) {
        var a = 0.45 + 0.15 * Math.sin((t || 0) * 2);
        c.save(); c.globalAlpha = a; c.fillStyle = hexA(GOLD, 0.5);
        c.beginPath(); c.moveTo(0, -62); c.lineTo(150, -98); c.lineTo(150, -30); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(0, -62); c.lineTo(-120, -92); c.lineTo(-120, -34); c.closePath(); c.fill();
        c.restore();
      }
      // 바위 절벽
      c.beginPath(); c.moveTo(-46, 20); c.lineTo(-30, -6); c.lineTo(-8, 0); c.lineTo(14, -4); c.lineTo(42, 18); c.closePath();
      c.fillStyle = '#C9BE9F'; c.fill(); inkStroke(c, 2.4, INK);
      hatch(c, -40, 0, 76, 18, 5, INK, 1, 0.4, true);
      // 탑신
      poly(c, [[-13, -4], [-8, -46], [8, -46], [13, -4]], true); c.fillStyle = lit ? '#F4EEDC' : '#D8CCB0'; c.fill(); inkStroke(c, 2.6, INK);
      c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(-11, -18); c.lineTo(11, -18); c.moveTo(-9, -32); c.lineTo(9, -32); c.stroke();
      c.beginPath(); c.moveTo(0, -46); c.lineTo(0, -4); c.stroke();
      // 갤러리 · 등명실
      rr(c, -13, -52, 26, 6, 2); c.fillStyle = '#3A4E60'; c.fill(); inkStroke(c, 2, INK);
      rr(c, -7, -63, 14, 11, 2); c.fillStyle = lit ? GOLD : '#26313D'; c.fill(); inkStroke(c, 2, INK);
      poly(c, [[-9, -63], [0, -73], [9, -63]], true); c.fillStyle = '#1E3448'; c.fill(); inkStroke(c, 2, INK);
      if (lit) { sparkle(c, 0, -58, 5, CREAM, 0.95, t || 0); sparkle(c, -4, -55, 3, GOLD, 0.9, t || 0); }
      else { c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 1.8; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(0, -58); c.lineTo(60, -78); c.moveTo(0, -58); c.lineTo(-56, -76); c.stroke(); c.setLineDash([]); }
      c.restore();
    }
    function etchVent(c, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
      poly(c, [[-12, 0], [-7, -34], [7, -34], [12, 0]], true); c.fillStyle = '#BFB39A'; c.fill(); inkStroke(c, 2.2, INK);
      hatch(c, -10, -30, 20, 30, 5, INK, 1, 0.35, true);
      ellipse(c, 0, -34, 7, 2.6, 0); c.fillStyle = '#2A1A14'; c.fill(); inkStroke(c, 1.6, INK);
      // 연기 기둥
      for (var i = 0; i < 5; i++) {
        var py = -42 - i * 13, px = Math.sin((t || 0) * 1.4 + i * 0.9 + x) * (4 + i * 2);
        ellipse(c, px, py, 6 + i * 1.8, 4 + i * 1.2, 0); c.strokeStyle = hexA(INK, 0.55 - i * 0.08); c.lineWidth = 1.6; c.stroke();
      }
      c.restore();
    }
    function etchTentacle(c, x, y, len, ang, t) {
      c.save(); c.translate(x, y); c.rotate(ang || 0);
      c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -12 + Math.sin((t || 0) * 1.5) * 5, len, -4); c.stroke();
      c.strokeStyle = hexA(VIOLET, 0.65); c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(4, 0); c.quadraticCurveTo(len * 0.5, -12 + Math.sin((t || 0) * 1.5) * 5, len, -4); c.stroke();
      for (var i = 1; i <= 4; i++) { circle(c, len * i / 4.6, -8 * Math.sin(i / 4.6 * Math.PI) + 2, 2.6); c.fillStyle = CREAM; c.fill(); inkStroke(c, 1.2, INK); }
      c.restore();
    }
    function etchFishSil(c, x, y, s, dir) {
      c.save(); c.translate(x, y); c.scale((dir || 1) * (s || 1), s || 1);
      c.beginPath(); c.moveTo(12, 0); c.quadraticCurveTo(2, -8, -8, 0); c.quadraticCurveTo(2, 8, 12, 0); c.closePath(); c.fillStyle = INK; c.fill();
      poly(c, [[-8, 0], [-16, -6], [-13, 0], [-16, 6]], true); c.fill(); c.restore();
    }
    function etchBubbles(c, w, h, t, color) {
      for (var i = 0; i < 10; i++) {
        var bx = (i * 53 + 17) % w, by = h - ((i * 47 + (t || 0) * (14 + (i % 3) * 8)) % (h * 0.8));
        c.save(); c.globalAlpha = 0.55; c.strokeStyle = color || hexA(INK, 0.6); c.lineWidth = 1.4; circle(c, bx, by, 2 + (i % 3) * 1.3); c.stroke(); c.restore();
      }
    }

    // -------------------------------------------------------------------------
    //  에칭 선화 장면 (판화 배경)
    // -------------------------------------------------------------------------
    function drawEtchScene(c, w, h, meta, t) {
      var sc = meta.scene, hz = h * 0.56;
      c.save();
      if (sc === 'storm') {
        // 폭풍 하늘 해칭 · 구름 · 번개 · 비 · 절벽 등대
        c.save(); c.globalAlpha = 0.5; hatch(c, 0, 0, w, hz, 7, INK, 1.2, 0.4, true); c.restore();
        c.beginPath(); c.moveTo(-10, hz * 0.34); c.quadraticCurveTo(w * 0.2, hz * 0.14, w * 0.42, hz * 0.32); c.quadraticCurveTo(w * 0.6, hz * 0.16, w * 0.86, hz * 0.34); c.lineTo(w * 0.86, hz * 0.5); c.quadraticCurveTo(w * 0.5, hz * 0.36, w * 0.12, hz * 0.52); c.closePath();
        c.fillStyle = '#CFC4A8'; c.fill(); inkStroke(c, 2.6, INK);
        poly(c, [[w * 0.64, hz * 0.1], [w * 0.58, hz * 0.42], [w * 0.65, hz * 0.42], [w * 0.6, hz * 0.72], [w * 0.72, hz * 0.34], [w * 0.65, hz * 0.34], [w * 0.7, hz * 0.1]], true);
        c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
        c.save(); c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.2;
        for (var r = 0; r < 26; r++) { var rx = (r * 41 + 9) % w, ry = (r * 29 + 7) % (hz * 0.9); c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 11); c.stroke(); }
        c.restore();
        etchLighthouse(c, w * 0.26, hz + 4, 1.45, false, t);
        c.fillStyle = '#D8CCB0'; c.fillRect(0, hz + 4, w, h - hz - 4);
        for (var i = 0; i < 4; i++) etchWave(c, hz + 20 + i * 26, w, t + i, 7, 2.6);
        c.save(); c.globalAlpha = 0.35; hatch(c, 0, hz + 10, w, h - hz - 10, 9, INK, 1, 0.5, true); c.restore();
        etchBubbles(c, w, h, t, hexA(INK, 0.45));
      } else if (sc === 'shallows') {
        // 수면 · 황금 빛줄기 · 가라앉은 등명실
        c.fillStyle = hexA(GOLD, 0.12); c.fillRect(0, 0, w, h);
        c.save(); for (var s1 = 0; s1 < 5; s1++) { c.fillStyle = hexA(GOLD, 0.18); c.beginPath(); c.moveTo(w * (0.1 + s1 * 0.18), 0); c.lineTo(w * (0.16 + s1 * 0.18), 0); c.lineTo(w * (0.24 + s1 * 0.18), hz + 20); c.lineTo(w * (0.12 + s1 * 0.18), hz + 20); c.closePath(); c.fill(); } c.restore();
        etchWave(c, 20, w, t, 4, 2.4); etchWave(c, 34, w, t + 1, 4, 1.8);
        // 해저 모래
        c.beginPath(); c.moveTo(0, h * 0.82); c.quadraticCurveTo(w * 0.3, h * 0.74, w * 0.6, h * 0.82); c.quadraticCurveTo(w * 0.82, h * 0.78, w, h * 0.82); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
        c.fillStyle = '#D2C6AA'; c.fill(); inkStroke(c, 2.4, INK);
        c.save(); c.globalAlpha = 0.4; hatch(c, 0, h * 0.82, w, h * 0.18, 7, INK, 1, 0.5, true); c.restore();
        // 바다에 잠긴 등명실(첫 불씨의 자리)
        c.save(); c.translate(w * 0.34, h * 0.6); c.rotate(-0.28);
        rr(c, -22, -30, 44, 40, 5); c.fillStyle = hexA(GOLD, 0.5); c.fill(); inkStroke(c, 2.6, INK);
        c.beginPath(); c.moveTo(-22, -30); c.lineTo(0, -46); c.lineTo(22, -30); c.closePath(); c.fillStyle = '#C9BE9F'; c.fill(); inkStroke(c, 2.4, INK);
        c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 10); c.stroke();
        sparkle(c, 0, -12, 6, GOLD, 0.95, t); c.restore();
        for (var f1 = 0; f1 < 5; f1++) etchFishSil(c, w * (0.52 + f1 * 0.09), h * (0.36 + (f1 % 2) * 0.08), 0.85, f1 % 2 ? 1 : -1);
        etchBubbles(c, w, h, t, hexA(INK, 0.5));
      } else if (sc === 'bream') {
        // 첫 불씨 — 큰 금빛 불꽃 + 도미 떼 + 빛줄기
        etchWave(c, 22, w, t, 4, 2.4);
        etchFlame(c, w * 0.52, h * 0.44, 2.1, t, GOLD);
        for (var r1 = 0; r1 < 12; r1++) { var a1 = r1 * TAU / 12 + t * 0.2; c.beginPath(); c.moveTo(w * 0.52 + Math.cos(a1) * 44, h * 0.44 + Math.sin(a1) * 44); c.lineTo(w * 0.52 + Math.cos(a1) * (52 + (r1 % 2) * 10), h * 0.44 + Math.sin(a1) * (52 + (r1 % 2) * 10)); c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 2; c.stroke(); }
        for (var f2 = 0; f2 < 4; f2++) etchFishSil(c, w * (0.16 + f2 * 0.08), h * (0.62 + (f2 % 2) * 0.05), 0.9, 1);
        etchFishSil(c, w * 0.86, h * 0.62, 1.1, -1);
        c.fillStyle = '#D8CCB0'; c.fillRect(0, h * 0.84, w, h * 0.16);
        inkStroke(c, 2.2, INK); c.beginPath(); c.moveTo(0, h * 0.84); c.lineTo(w, h * 0.84); c.stroke();
        c.save(); c.globalAlpha = 0.35; hatch(c, 0, h * 0.84, w, h * 0.16, 7, INK, 1, 0.5, true); c.restore();
      } else if (sc === 'wreck') {
        // 안개 난파선 — 기울어진 선체 · 돛대 · 안개 띠
        c.save(); c.globalAlpha = 0.5; hatch(c, 0, 0, w, hz * 0.8, 8, INK, 1.1, 0.3, true); c.restore();
        circle(c, w * 0.78, h * 0.16, 20); c.fillStyle = '#F4EEDC'; c.fill(); inkStroke(c, 2.2, INK);
        c.save(); c.translate(w * 0.34, h * 0.52); c.rotate(-0.16);
        c.beginPath(); c.moveTo(-62, 0); c.quadraticCurveTo(-48, 26, -20, 28); c.lineTo(40, 28); c.quadraticCurveTo(58, 24, 66, 0); c.closePath(); c.fillStyle = '#C9BE9F'; c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.3; for (var wl = 0; wl < 3; wl++) { c.beginPath(); c.moveTo(-56 + wl * 3, 8 + wl * 7); c.quadraticCurveTo(0, 12 + wl * 7, 58 - wl * 3, 4 + wl * 6); c.stroke(); }
        c.beginPath(); c.moveTo(-18, 0); c.lineTo(-24, -84); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
        c.beginPath(); c.moveTo(22, 2); c.lineTo(30, -58); c.lineWidth = 3.4; c.stroke();
        c.beginPath(); c.moveTo(-24, -72); c.quadraticCurveTo(-2, -64, -16, -40); c.lineTo(-20, -42); c.lineTo(-22, -68); c.closePath(); c.fillStyle = '#E8DFC8'; c.fill(); inkStroke(c, 1.8, INK);
        c.beginPath(); c.moveTo(-24, -70); c.lineTo(16, -54); c.moveTo(-24, -56); c.lineTo(-4, -50); c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.4; c.stroke();
        c.restore();
        for (var fg = 0; fg < 3; fg++) { c.save(); c.globalAlpha = 0.4; c.fillStyle = '#EFE7D2'; c.fillRect(0, h * (0.56 + fg * 0.11), w, h * 0.07); c.strokeStyle = hexA(INK, 0.35); c.lineWidth = 1; c.beginPath(); c.moveTo(0, h * (0.56 + fg * 0.11)); c.lineTo(w, h * (0.56 + fg * 0.11)); c.stroke(); c.restore(); }
        // 상어 지느러미
        poly(c, [[w * 0.66, h * 0.66], [w * 0.74, h * 0.54], [w * 0.78, h * 0.66]], true); c.fillStyle = INK; c.fill();
        etchWave(c, h * 0.68, w, t, 5, 2.2); etchWave(c, h * 0.78, w, t + 1, 6, 2.6);
      } else if (sc === 'shark') {
        // 두 번째 불씨 — 푸른 불꽃 + 뱃고동 음파
        etchWave(c, 20, w, t, 4, 2.2);
        etchFlame(c, w * 0.5, h * 0.42, 2.0, t, CYAN);
        for (var sr = 0; sr < 4; sr++) { c.beginPath(); c.arc(w * 0.5, h * 0.42, 44 + sr * 16 + ((t * 10) % 16), -0.6, 0.6); c.strokeStyle = hexA(CYAN, 0.55 - sr * 0.1); c.lineWidth = 2; c.stroke(); }
        // 난파선 돛대 실루엣
        c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.16, h * 0.8); c.lineTo(w * 0.2, h * 0.36); c.stroke();
        c.beginPath(); c.moveTo(w * 0.2, h * 0.44); c.quadraticCurveTo(w * 0.32, h * 0.5, w * 0.22, h * 0.6); c.closePath(); c.fillStyle = hexA(INK, 0.35); c.fill(); inkStroke(c, 1.6, INK);
        etchWave(c, h * 0.82, w, t, 5, 2.4);
        c.save(); c.globalAlpha = 0.3; hatch(c, 0, h * 0.84, w, h * 0.16, 8, INK, 1, 0.5, true); c.restore();
        etchFishSil(c, w * 0.84, h * 0.62, 1.2, -1);
      } else if (sc === 'vent') {
        // 열수구 — 굴뚝 3개 · 연기 · 열기 물결
        c.fillStyle = hexA(AMBER, 0.1); c.fillRect(0, 0, w, h);
        etchVent(c, w * 0.2, h * 0.86, 1.7, t);
        etchVent(c, w * 0.49, h * 0.9, 2.3, t + 1);
        etchVent(c, w * 0.8, h * 0.86, 1.5, t + 2);
        c.save(); c.strokeStyle = hexA(AMBER, 0.8); c.lineWidth = 1.8;
        for (var hw = 0; hw < 4; hw++) { c.beginPath(); for (var hx = 0; hx <= w; hx += 8) { var hy = h * (0.6 + hw * 0.07) + Math.sin(hx * 0.08 + t * 3 + hw) * 3; if (hx === 0) c.moveTo(hx, hy); else c.lineTo(hx, hy); } c.stroke(); }
        c.restore();
        c.beginPath(); c.moveTo(0, h * 0.9); c.lineTo(w, h * 0.92); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fillStyle = '#C6B99C'; c.fill(); inkStroke(c, 2.2, INK);
        for (var sp = 0; sp < 8; sp++) sparkle(c, (sp * 47 + 13) % w, h * (0.5 + (sp % 4) * 0.09), 3.4, AMBER, 0.85, t + sp);
      } else if (sc === 'angler') {
        // 세 번째 불씨 — 식어 가는 아가리 + 주황 불꽃
        c.fillStyle = hexA(AMBER, 0.08); c.fillRect(0, 0, w, h);
        etchVent(c, w * 0.78, h * 0.9, 1.4, t);
        etchFlame(c, w * 0.5, h * 0.42, 2.0, t, EMBER);
        // 거대한 턱 실루엣(아귀)
        c.beginPath(); c.moveTo(w * 0.14, h * 0.68); c.quadraticCurveTo(w * 0.34, h * 0.48, w * 0.6, h * 0.64); c.lineTo(w * 0.56, h * 0.72); c.quadraticCurveTo(w * 0.36, h * 0.6, w * 0.2, h * 0.74); c.closePath();
        c.fillStyle = hexA(INK, 0.75); c.fill(); inkStroke(c, 2, INK);
        for (var th = 0; th < 6; th++) { var tx2 = w * (0.22 + th * 0.06), ty2 = h * (0.68 - th * 0.012); poly(c, [[tx2, ty2], [tx2 + 5, ty2 - 11], [tx2 + 9, ty2 - 1]], true); c.fillStyle = CREAM; c.fill(); inkStroke(c, 1.3, INK); }
        // 식어 가는 증기
        c.save(); c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1.6; for (var st1 = 0; st1 < 3; st1++) { c.beginPath(); for (var sx = w * 0.66; sx <= w * 0.92; sx += 6) { var sy = h * (0.3 + st1 * 0.12) + Math.sin(sx * 0.09 + t * 2 + st1) * 4; if (sx === w * 0.66) c.moveTo(sx, sy); else c.lineTo(sx, sy); } c.stroke(); } c.restore();
        c.save(); c.globalAlpha = 0.3; hatch(c, 0, h * 0.8, w, h * 0.2, 8, INK, 1, 0.5, true); c.restore();
      } else if (sc === 'pit') {
        // 심연 구덩이 — 동심원 어둠 · 촉수 · 보랏빛 불씨
        c.save(); c.translate(w * 0.5, h * 0.58);
        for (var pr = 5; pr >= 1; pr--) { circle(c, 0, 0, pr * 26); c.fillStyle = pr <= 2 ? hexA(INK, 0.85) : hexA(INK, 0.18 + (5 - pr) * 0.12); c.fill(); c.strokeStyle = hexA(VIOLET, 0.5); c.lineWidth = 1.6; c.stroke(); }
        c.restore();
        c.save(); c.globalAlpha = 0.4; hatch(c, 0, 0, w, h * 0.4, 8, INK, 1.1, 0.5, true); c.restore();
        etchTentacle(c, w * 0.04, h * 0.8, w * 0.34, -0.5, t);
        etchTentacle(c, w * 0.96, h * 0.82, w * 0.34, Math.PI + 0.5, t + 1);
        etchTentacle(c, w * 0.14, h * 0.98, w * 0.3, -0.9, t + 2);
        etchFlame(c, w * 0.5, h * 0.58, 1.4, t, VIOLET);
        sparkle(c, w * 0.3, h * 0.3, 4, VIOLET, 0.8, t); sparkle(c, w * 0.72, h * 0.24, 3.4, GLOW, 0.8, t + 1);
      } else if (sc === 'kraken') {
        // 네 번째 불씨 — 보랏빛 불꽃 + 촉수 왕관 + 룬 원
        etchTentacle(c, w * 0.1, h * 0.9, w * 0.38, -0.55, t);
        etchTentacle(c, w * 0.9, h * 0.9, w * 0.38, Math.PI + 0.55, t + 1);
        etchTentacle(c, w * 0.3, h * 0.98, w * 0.32, -1.0, t + 2);
        etchTentacle(c, w * 0.7, h * 0.98, w * 0.32, Math.PI + 1.0, t + 3);
        c.save(); c.translate(w * 0.5, h * 0.46);
        circle(c, 0, 0, 56); c.strokeStyle = hexA(VIOLET, 0.6); c.lineWidth = 2; c.stroke();
        for (var rn = 0; rn < 12; rn++) { var ra = rn * TAU / 12 + t * 0.15; c.beginPath(); c.moveTo(Math.cos(ra) * 48, Math.sin(ra) * 48); c.lineTo(Math.cos(ra) * 56, Math.sin(ra) * 56); c.strokeStyle = hexA(GOLD, 0.75); c.lineWidth = 2; c.stroke(); }
        c.restore();
        etchFlame(c, w * 0.5, h * 0.46, 1.9, t, VIOLET);
        sparkle(c, w * 0.3, h * 0.32, 4, GLOW, 0.85, t); sparkle(c, w * 0.72, h * 0.34, 4, GOLD, 0.85, t + 1);
      } else {
        // dawn — 다시 켜진 등대 · 네 불씨 · 작살 보트
        c.fillStyle = lg(c, 0, 0, 0, hz, [hexA(GOLD, 0.34), hexA(CYAN, 0.14), hexA(CREAM, 0)]);
        c.fillRect(0, 0, w, hz);
        c.save(); c.globalAlpha = 0.6;
        for (var d1 = 0; d1 < 9; d1++) { var da = Math.PI + d1 * Math.PI / 10; c.beginPath(); c.moveTo(w * 0.32, h * 0.42); c.lineTo(w * 0.32 + Math.cos(da) * w, h * 0.42 + Math.sin(da) * w); c.strokeStyle = hexA(GOLD, 0.5); c.lineWidth = 1.6; c.stroke(); }
        c.restore();
        etchLighthouse(c, w * 0.3, hz + 6, 1.7, true, t);
        // 네 불씨 궤도
        for (var em = 0; em < 4; em++) {
          var ea = t * 0.5 + em * TAU / 4, ex = w * 0.62 + Math.cos(ea) * 44, ey = h * 0.34 + Math.sin(ea) * 20;
          etchFlame(c, ex, ey, 0.72, t + em, [GOLD, CYAN, EMBER, VIOLET][em]);
        }
        c.fillStyle = '#D8CCB0'; c.fillRect(0, hz + 6, w, h - hz - 6);
        for (var wv = 0; wv < 4; wv++) etchWave(c, hz + 24 + wv * 24, w, t + wv, 5, 2.2);
        // 작살 보트 실루엣
        c.save(); c.translate(w * 0.74, hz + 22); c.scale(0.62, 0.62);
        c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(-34, 16, -14, 18); c.lineTo(20, 18); c.quadraticCurveTo(38, 14, 42, -2); c.closePath(); c.fillStyle = INK; c.fill();
        c.beginPath(); c.moveTo(-38, -1); c.quadraticCurveTo(-52, -12, -48, -28); c.quadraticCurveTo(-42, -36, -34, -30); c.quadraticCurveTo(-38, -22, -34, -8); c.closePath(); c.fillStyle = INK; c.fill();
        c.beginPath(); c.moveTo(-30, -2); c.lineTo(-28, -30); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
        circle(c, -27, -32, 5); c.fillStyle = GOLD; c.fill();
        c.restore();
        etchBubbles(c, w, h, t, hexA(INK, 0.4));
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  에칭 화자 (v1 스프라이트를 잉크 듀오톤으로 변환)
    // -------------------------------------------------------------------------
    function inkGrandpaCanvas() {
      return etchedSprite('grandpa_actor', 150, 170, function (x, w, h) {
        x.save(); x.translate(75, 160); x.scale(2.3, 2.3);
        // 등대지기 코트 + 모자 + 수염 + 손전등
        x.beginPath(); x.moveTo(-20, 12); x.quadraticCurveTo(-18, -6, 0, -8); x.quadraticCurveTo(18, -6, 20, 12); x.closePath(); x.fillStyle = '#2A3E50'; x.fill(); x.lineWidth = 2; x.strokeStyle = '#05101C'; x.stroke();
        x.beginPath(); x.moveTo(-6, -8); x.lineTo(0, 2); x.lineTo(6, -8); x.closePath(); x.fillStyle = '#EDE6D3'; x.fill();
        x.beginPath(); x.arc(0, -20, 9, 0, Math.PI * 2); x.fillStyle = '#D9C4A4'; x.fill(); x.strokeStyle = '#05101C'; x.lineWidth = 2; x.stroke();
        x.beginPath(); x.moveTo(-9, -14); x.quadraticCurveTo(0, 0, 9, -14); x.quadraticCurveTo(0, -8, -9, -14); x.closePath(); x.fillStyle = '#F2EEE4'; x.fill(); x.stroke();
        x.beginPath(); x.moveTo(-10, -27); x.quadraticCurveTo(0, -36, 10, -27); x.closePath(); x.fillStyle = '#1E3448'; x.fill(); x.stroke();
        x.fillStyle = '#EDE6D3'; x.fillRect(-11, -28, 22, 3.4);
        x.beginPath(); x.moveTo(22, 0); x.lineTo(26, -14); x.strokeStyle = '#05101C'; x.lineWidth = 2.4; x.stroke();
        x.beginPath(); x.arc(27, -17, 4.4, 0, Math.PI * 2); x.fillStyle = '#EFC25A'; x.fill(); x.stroke();
        x.restore();
      });
    }
    function inkRadioCanvas(emo) {
      return etchedSprite('radio_actor_' + emo, 130, 130, function (x) {
        x.save(); x.translate(65, 122); x.scale(2.1, 2.1);
        x.fillStyle = '#1E3A50'; x.strokeStyle = '#05101C'; x.lineWidth = 2;
        x.beginPath(); var r = 5; x.moveTo(-24 + r, -44); x.lineTo(24 - r, -44); x.quadraticCurveTo(24, -44, 24, -44 + r); x.lineTo(24, -4 - r); x.quadraticCurveTo(24, -4, 24 - r, -4); x.lineTo(-24 + r, -4); x.quadraticCurveTo(-24, -4, -24, -4 - r); x.lineTo(-24, -44 + r); x.quadraticCurveTo(-24, -44, -24 + r, -44); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#061826'; x.fillRect(-19, -40, 18, 16); x.strokeRect(-19, -40, 18, 16);
        x.beginPath(); x.arc(-10, -31, 5.5, Math.PI * 1.1, Math.PI * 1.9); x.strokeStyle = '#EFC25A'; x.lineWidth = 1.6; x.stroke();
        x.fillStyle = '#EDE6D3'; for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { x.beginPath(); x.arc(4 + i * 4.4, -38 + j * 4.4, 1.1, 0, Math.PI * 2); x.fill(); }
        var bars = emo === 'angry' || emo === 'laugh' ? 5 : emo === 'shock' || emo === 'resolve' ? 4 : emo === 'smile' ? 3 : (emo === 'sad' || emo === 'tear') ? 1 : 2;
        for (var b = 0; b < 5; b++) { x.fillStyle = b < bars ? (b >= 4 ? '#D64A3C' : '#EFC25A') : '#3A4E60'; x.fillRect(-18 + b * 7, -12 - (b + 1) * 2.4, 4.4, (b + 1) * 2.4); }
        x.strokeStyle = '#05101C'; x.lineWidth = 2; x.beginPath(); x.moveTo(16, -44); x.lineTo(28, -66); x.stroke();
        x.beginPath(); x.arc(30, -60, 5, -1.2, 0.6); x.strokeStyle = '#39E2D2'; x.lineWidth = 1.8; x.stroke();
        x.restore();
      });
    }
    function inkCompassCanvas() {
      return etchedSprite('compass_actor', 120, 120, function (x) {
        x.save(); x.translate(60, 60);
        x.beginPath(); x.arc(0, 0, 34, 0, Math.PI * 2); x.fillStyle = '#EDE6D3'; x.fill(); x.strokeStyle = '#05101C'; x.lineWidth = 4; x.stroke();
        x.beginPath(); x.arc(0, 0, 28, 0, Math.PI * 2); x.lineWidth = 1.6; x.stroke();
        for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; x.beginPath(); x.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); x.lineTo(Math.cos(a) * (i % 2 ? 20 : 30), Math.sin(a) * (i % 2 ? 20 : 30)); x.lineWidth = i % 2 ? 2 : 4; x.stroke(); }
        x.beginPath(); x.arc(0, 0, 5, 0, Math.PI * 2); x.fillStyle = '#EFC25A'; x.fill(); x.stroke();
        x.restore();
      });
    }
    function drawEtchActor(c, w, h, who, emo, t) {
      var sp = null, ax = w * 0.68, ay = h * 0.94;
      if (who === 'ari') sp = etchedSprite('ari_actor', 150, 170, function (x) { S.drawHero(x, 75, 112, 2.35, 0, {}); });
      else if (who === 'lumi') sp = etchedSprite('lumi_actor', 150, 150, function (x) { S.drawLumi(x, 75, 78, 2.3, 0, {}); });
      else if (who === 'b0' || who === 'b1' || who === 'b2' || who === 'b3') sp = etchedSprite('boss_actor_' + who, 230, 190, function (x) { S.drawBoss(x, who, 115, 104, 48, 0, { enrage: emo === 'angry' }); });
      else if (who === 'grandpa') sp = inkGrandpaCanvas();
      else if (who === 'radio') sp = inkRadioCanvas(emo);
      else if (who === 'narrator') { sp = inkCompassCanvas(); ax = w * 0.84; ay = h * 0.86; }
      if (!sp) return;
      var bob = Math.sin((t || 0) * 2 + 1) * 2.2;
      c.save(); c.globalAlpha = 0.94;
      c.drawImage(sp, ax - sp.width / 2, ay - sp.height + bob);
      c.restore();
    }

    function drawSfxStamp(c, text, x, y, size, color, rot, alpha) {
      if (!text) return;
      c.save(); c.translate(x, y); c.rotate(rot || 0); if (alpha != null) c.globalAlpha = alpha;
      star(c, 0, 0, size * 1.5, size * 0.72, 12, 0.2); c.fillStyle = hexA(CREAM, 0.9); c.fill(); inkStroke(c, 2.2, INK);
      c.font = '900 ' + size + 'px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = Math.max(5, size * 0.24); c.strokeStyle = INK; c.strokeText(text, 0, 0);
      c.fillStyle = color || RED; c.fillText(text, 0, 0);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  에칭 선화 일러스트 패널 (판화 판)
    // -------------------------------------------------------------------------
    function drawEtchingPanel(c, w, h, cut, seqKey, t, opts) {
      opts = opts || {}; t = t || 0;
      var meta = STORY_META[seqKey] || STORY_META.prologue;
      var who = (cut && cut.who) || 'narrator';
      var emo = (cut && cut.emo) || 'calm';
      c.save();
      rr(c, 0, 0, w, h, 3); c.clip();
      var pp = makePaper(Math.round(w), Math.round(h));
      if (pp) c.drawImage(pp, 0, 0, w, h); else { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); }
      drawEtchScene(c, w, h, meta, t);
      drawEtchActor(c, w, h, who, emo, t);
      // 판화 톤 — 모서리 크로스해칭 + 비네트
      c.save(); c.globalAlpha = 0.55; crossHatch(c, 0, h * 0.8, w, h * 0.2, 7, INK, 1, 0.2); c.restore();
      var vg = c.createRadialGradient(w / 2, h / 2, h * 0.36, w / 2, h / 2, w * 0.78);
      vg.addColorStop(0, hexA(INK, 0)); vg.addColorStop(1, hexA(INK, 0.24));
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
      // 캡션 플레이트 (좌상단)
      var cap = 'PL. ' + meta.pl + ' · ' + meta.depth + 'm · ' + meta.short;
      c.save(); c.font = '900 10px ' + FONT;
      var cw = Math.min(w - 24, c.measureText(cap).width + 20);
      rr(c, 10, 10, cw, 21, 4); c.fillStyle = hexA(INK, 0.9); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.6; c.stroke();
      c.fillStyle = GOLD; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(cap, 20, 21);
      c.restore();
      // 판 번호 (우하단) — REC 표시
      c.save(); c.font = '900 8px ' + FONT; c.fillStyle = hexA(INK, 0.7); c.textAlign = 'right'; c.textBaseline = 'middle';
      c.fillText('NORTH SEA ETCHING PRESS · ' + meta.time, w - 12, h - 12); c.restore();
      if (cut && cut.sfx) drawSfxStamp(c, cut.sfx, w * 0.7, h * 0.7, Math.min(26, w * 0.085), RED, -0.12, 1);
      // 판 테두리 (음각 판 흔적)
      c.strokeStyle = INK; c.lineWidth = 4.5; c.strokeRect(2.25, 2.25, w - 4.5, h - 4.5);
      c.strokeStyle = hexA(INK, 0.7); c.lineWidth = 1.2; c.strokeRect(7.5, 7.5, w - 15, h - 15);
      [[w - 14, 14], [14, h - 14], [w - 14, h - 14]].forEach(function (p) { circle(c, p[0], p[1], 2.6); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.3, INK); });
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  FX — 판화 임팩트 프레임 · 의성어 컷인 · 에칭 아트모스
    // -------------------------------------------------------------------------
    function drawImpactFrame(c, w, h, alpha, color) {
      if (!(alpha > 0)) return;
      c.save(); c.globalAlpha = clamp(alpha, 0, 1);
      var cx = w / 2, cy = h * 0.42, n = 26;
      c.strokeStyle = color || GLOW; c.lineWidth = 2.4; c.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var a = i * TAU / n + (i % 2) * 0.07, r0 = 150 + (i % 3) * 26, r1 = r0 + 70 + (i % 4) * 22;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      }
      dots(c, 4, 4, w * 0.34, 70, 7, CYAN, 0.28, 1.3);
      dots(c, w - w * 0.34 - 4, h - 78, w * 0.34, 74, 7, CYAN, 0.28, 1.3);
      c.restore();
    }
    function drawCutin(c, text, sub, color, p, w, h) {
      if (!text || p == null) return;
      var a = clamp(Math.min(p / 0.12, (1 - p) / 0.2), 0, 1);
      if (a <= 0) return;
      c.save(); c.globalAlpha = a;
      c.translate(w / 2, h * 0.36); c.rotate(-0.085);
      c.translate((1 - clamp(p / 0.16, 0, 1)) * -w * 0.9, 0);
      c.fillStyle = 'rgba(3,12,22,.92)'; c.fillRect(-w, -44, w * 2, 88);
      c.fillStyle = color || CYAN; c.fillRect(-w, -46, w * 2, 5); c.fillRect(-w, 41, w * 2, 5);
      c.fillStyle = hexA(color || CYAN, 0.2); c.fillRect(-w, -38, w * 2, 13);
      c.font = '900 38px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = INK; c.strokeText(text, 0, -6);
      c.fillStyle = color || CYAN; c.fillText(text, 0, -6);
      if (sub) { c.font = '900 11px ' + FONT; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(sub, 0, 25); c.fillStyle = PAPER; c.fillText(sub, 0, 25); }
      c.strokeStyle = hexA(color || CYAN, 0.85); c.lineWidth = 2.4;
      for (var i = 0; i < 10; i++) { var x = -130 + i * 29; c.beginPath(); c.moveTo(x, -56); c.lineTo(x + 10, -72); c.moveTo(x, 54); c.lineTo(x + 10, 70); c.stroke(); }
      c.restore();
    }
    function drawDepthAtmos(c, idx, t, w, h) {
      w = w || 390; h = h || 800; idx = clamp(idx | 0, 0, 3); t = t || 0;
      var cols = ['#EFC25A', '#8FB3C4', '#FF6B3A', '#9A6AE0'];
      var ac = cols[idx];
      c.save();
      // 상단 광선
      c.fillStyle = lg(c, 0, 0, 0, 250, [hexA(ac, 0.14), hexA(ac, 0)]); c.fillRect(0, 0, w, 250);
      c.globalAlpha = 0.08; c.fillStyle = CYAN;
      for (var s = 0; s < 4; s++) { c.beginPath(); c.moveTo(w * (0.08 + s * 0.26), 0); c.lineTo(w * (0.16 + s * 0.26), 0); c.lineTo(w * (0.3 + s * 0.26), 320); c.lineTo(w * (0.14 + s * 0.26), 320); c.closePath(); c.fill(); }
      c.globalAlpha = 1;
      // 생물 발광 입자
      for (var i = 0; i < 14; i++) {
        var sp = 8 + (i % 5) * 4;
        var x = (i * 61 + Math.sin(t * 0.7 + i * 1.3) * 18 + w) % w;
        var y = h - ((i * 97 + t * sp) % (h + 40));
        c.save(); c.globalAlpha = 0.32 + 0.22 * Math.abs(Math.sin(t * 1.6 + i));
        c.fillStyle = i % 4 === 0 ? ac : GLOW;
        circle(c, x, y, 1.3 + (i % 3) * 0.8); c.fill();
        if (i % 5 === 0) { circle(c, x, y, 4.5); c.strokeStyle = hexA(ac, 0.5); c.lineWidth = 1; c.stroke(); }
        c.restore();
      }
      c.restore();
      drawGrain(c, w, h);
    }

    // -------------------------------------------------------------------------
    //  타이틀 v2 · 진엔딩 카드 「등대의 맹세」
    // -------------------------------------------------------------------------
    function drawTitleV2(c, w, h, t) {
      S.drawTitleScene(c, t);
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, 140, [hexA(NIGHT, 0.55), hexA(NIGHT, 0)]); c.fillRect(0, 0, w, 140);
      c.fillStyle = lg(c, 0, h - 220, 0, h, [hexA(NIGHT, 0), hexA(NIGHT, 0.82)]); c.fillRect(0, h - 220, w, 220);
      hatch(c, 0, 0, w, 100, 10, CYAN, 1.1, 0.07, true);
      dots(c, 8, h - 84, 110, 74, 7, CYAN, 0.16, 1.2);
      c.strokeStyle = hexA(CYAN, 0.5); c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6);
      c.strokeStyle = hexA(GOLD, 0.35); c.lineWidth = 1.2; c.strokeRect(9, 9, w - 18, h - 18);
      // 심해 인장 (v2.0)
      var sx = w - 42, sy = 432;
      circle(c, sx, sy, 23); c.fillStyle = lg(c, sx - 14, sy - 16, sx + 14, sy + 16, ['#1DA6A2', '#0E5A66', '#062B38']); c.fill(); inkStroke(c, 2.4, INK);
      circle(c, sx, sy, 17.5); c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.5; c.stroke();
      txt(c, 'v2.0', sx, sy + 0.5, 11.5, GOLD, INK, 3, 'center', SERIF);
      c.restore();
    }
    function drawTrueEndingCard(c, w, h, t) {
      w = w || 320; h = h || 168; t = t || 0;
      c.save(); rr(c, 0, 0, w, h, 6); c.clip();
      c.fillStyle = lg(c, 0, 0, 0, h, ['#0A2238', '#0E3E56', '#1B6E7A', '#EFC25A']); c.fillRect(0, 0, w, h);
      // 새벽 빛살
      c.save(); c.globalAlpha = 0.5;
      for (var i = 0; i < 14; i++) { var a = Math.PI + i * Math.PI / 14; c.beginPath(); c.moveTo(w * 0.36, h * 0.52); c.lineTo(w * 0.36 + Math.cos(a) * w, h * 0.52 + Math.sin(a) * w); c.strokeStyle = hexA(GOLD, 0.4); c.lineWidth = 2; c.stroke(); }
      c.restore();
      // 바다
      c.fillStyle = lg(c, 0, h * 0.62, 0, h, ['#0E4A5E', '#072436']); c.fillRect(0, h * 0.62, w, h * 0.38);
      for (var wr = 0; wr < 3; wr++) { c.strokeStyle = hexA(GLOW, 0.5 - wr * 0.1); c.lineWidth = 1.6; c.beginPath(); for (var x = 0; x <= w; x += 8) { var yy = h * (0.68 + wr * 0.1) + Math.sin(x * 0.05 + t * 1.2 + wr) * 3; if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
      // 등대 (불 켜짐)
      c.save(); c.translate(w * 0.34, h * 0.66);
      c.beginPath(); c.moveTo(-34, 18); c.lineTo(-22, 2); c.lineTo(22, 2); c.lineTo(36, 18); c.closePath(); c.fillStyle = '#0A1B2C'; c.fill(); inkStroke(c, 2, INK);
      poly(c, [[-10, 2], [-6, -38], [6, -38], [10, 2]], true); c.fillStyle = '#EDE6D3'; c.fill(); inkStroke(c, 2.2, INK);
      c.beginPath(); c.moveTo(-8, -14); c.lineTo(8, -14); c.moveTo(-7, -26); c.lineTo(7, -26); c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.4; c.stroke();
      rr(c, -11, -44, 22, 6, 2); c.fillStyle = '#1E3448'; c.fill(); inkStroke(c, 1.8, INK);
      rr(c, -6, -55, 12, 11, 2); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
      poly(c, [[-8, -55], [0, -65], [8, -55]], true); c.fillStyle = '#1E3448'; c.fill(); inkStroke(c, 1.8, INK);
      c.fillStyle = rg(c, 0, -50, 2, 0, -50, 36, [hexA(GOLD, 0.75), hexA(GOLD, 0)]); circle(c, 0, -50, 36); c.fill();
      // 빛줄기
      c.save(); c.globalAlpha = 0.55; c.fillStyle = hexA(GOLD, 0.6);
      c.beginPath(); c.moveTo(0, -52); c.lineTo(w * 0.72, -92); c.lineTo(w * 0.72, -10); c.closePath(); c.fill();
      c.restore();
      c.restore();
      // 네 불씨
      var cols = [GOLD, CYAN, EMBER, VIOLET];
      for (var e = 0; e < 4; e++) {
        var ea = t * 0.5 + e * TAU / 4, ex = w * 0.68 + Math.cos(ea) * 34, ey = h * 0.34 + Math.sin(ea) * 14;
        c.fillStyle = rg(c, ex, ey, 1, ex, ey, 14, [hexA(cols[e], 0.6), hexA(cols[e], 0)]); circle(c, ex, ey, 14); c.fill();
        c.beginPath(); c.moveTo(ex, ey - 7); c.quadraticCurveTo(ex + 5, ey, ex + 3, ey + 5); c.quadraticCurveTo(ex, ey + 8, ex - 3, ey + 5); c.quadraticCurveTo(ex - 5, ey, ex, ey - 7); c.closePath();
        c.fillStyle = cols[e]; c.fill(); inkStroke(c, 1.2, INK);
      }
      // 작살 보트 + 아리 + 루미
      S.drawBoat(c, w * 0.76, h * 0.76, 0.34, t, {});
      S.drawHero(c, w * 0.765, h * 0.7, 0.26, t, {});
      S.drawLumi(c, w * 0.83, h * 0.66, 0.26, t, {});
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 4.5; rr(c, 2.5, 2.5, w - 5, h - 5, 5); c.stroke();
      c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.6; rr(c, 7.5, 7.5, w - 15, h - 15, 3); c.stroke();
    }

    // -------------------------------------------------------------------------
    //  팔레트 / 필터 6종 — none · neon · sepia · mono · ink · abyss
    // -------------------------------------------------------------------------
    var FILTERS = [
      { id: 'none',  name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '북유럽 목판화 원색 그대로' },
      { id: 'neon',  name: '야광',   en: 'BIOLUME',  glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.08) hue-rotate(-8deg)', note: '시안 야광 폭발 · 심해 생물 발광' },
      { id: 'sepia', name: '에칭지', en: 'ETCHING',  glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 에칭 판화 종이' },
      { id: 'mono',  name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 · 빛 잃은 심해' },
      { id: 'ink',   name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 목판화 인쇄' },
      { id: 'abyss', name: '심연',   en: 'ABYSS',    glyph: '🌌', css: 'saturate(1.3) hue-rotate(150deg) contrast(1.16) brightness(.95)', note: '보랏빛 심연 · 크라켄 구덩이' }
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
    function cycleFilter() {
      for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === _curFilter) return setFilter(FILTERS[(i + 1) % FILTERS.length].id);
      return setFilter('none');
    }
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
              r = (gr + (r - gr) * 1.9) * 1.08 + 4; g = (gr + (g - gr) * 1.9) * 1.04; b = (gr + (b - gr) * 1.9) * 1.08 + 8;
              d[k] = r < 0 ? 0 : (r > 255 ? 255 : r); d[k + 1] = g < 0 ? 0 : (g > 255 ? 255 : g); d[k + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
            } else if (mode === 'abyss') {
              var nr = r * 0.72 + b * 0.18, ng = g * 0.72 + r * 0.1, nb = b * 1.12 + 18;
              d[k] = nr > 255 ? 255 : nr; d[k + 1] = ng > 255 ? 255 : ng; d[k + 2] = nb > 255 ? 255 : nb;
            } else {
              var sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
              d[k] = sr < 0 ? 0 : (sr > 255 ? 255 : sr); d[k + 1] = sg < 0 ? 0 : (sg > 255 ? 255 : sg); d[k + 2] = sb < 0 ? 0 : (sb > 255 ? 255 : sb);
            }
          }
          sx.putImageData(im, 0, 0);
          ctx.drawImage(_filterSnap, 0, 0);
        } catch (e2) { ctx.drawImage(_filterSnap, 0, 0); }
      }
      if (id === 'neon') {
        var g1 = ctx.createLinearGradient(0, 0, 0, ph);
        g1.addColorStop(0, 'rgba(0,255,255,.10)'); g1.addColorStop(.5, 'rgba(60,120,255,.06)'); g1.addColorStop(1, 'rgba(0,200,220,.12)');
        ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g1; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'abyss') {
        var g2 = ctx.createLinearGradient(0, 0, 0, ph);
        g2.addColorStop(0, 'rgba(120,80,220,.14)'); g2.addColorStop(.55, 'rgba(60,40,140,.12)'); g2.addColorStop(1, 'rgba(10,10,40,.2)');
        ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g2; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'sepia') {
        ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,90,50,.10)'; ctx.fillRect(0, 0, pw, ph);
        ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,220,160,.08)'; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'ink') {
        ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(240,240,230,.10)'; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'mono') {
        ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(0, 0, pw, ph);
      }
      ctx.restore();
    }

    // -------------------------------------------------------------------------
    //  공개 API — window.AbyssCastSpritesV2
    // -------------------------------------------------------------------------
    var API = {
      version: '2.0.0',
      WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES, STORY_META: STORY_META, STORY_BG_KEYS: STORY_BG_KEYS,
      WHO_MAP: WHO_MAP, whoById: function (id) { return WHO_MAP[id] || WHO_MAP.narrator; },
      FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
      PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
      Portraits: { draw: drawPortrait, list: WHO, emotions: EMOTIONS, names: EMOTION_NAMES },
      StoryBg: { draw: drawStoryBg, keys: STORY_BG_KEYS, meta: STORY_META },
      Etching: { drawPanel: drawEtchingPanel, drawSfxStamp: drawSfxStamp },
      FX: { drawImpactFrame: drawImpactFrame, drawCutin: drawCutin, drawGrain: drawGrain },
      Scenes: { drawTitle: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard },
      drawPortrait: drawPortrait, drawStoryBg: drawStoryBg, drawEtchingPanel: drawEtchingPanel,
      drawSfxStamp: drawSfxStamp, drawImpactFrame: drawImpactFrame, drawCutin: drawCutin,
      drawGrain: drawGrain, drawDepthAtmos: drawDepthAtmos, drawTitleV2: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard,
      clearCache: clearCache
    };
    return API;
  })();

  global.AbyssCastSpritesV2 = V2;
  if (!global.AbyssCastSprites) global.AbyssCastSprites = S;
})(typeof window !== 'undefined' ? window : this);
