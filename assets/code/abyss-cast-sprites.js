/* ============================================================================
 *  AbyssCastSprites — 어비스 캐스팅: 심해 작살 보트 ULTRA 코드 아트 모듈
 *  화풍: 북유럽 목판화(에칭 해칭) × 딥 블루·시안 야광 포인트
 *  데이터: PALETTE · REGIONS 4 · BOSSES 4 · SPECIES 12 · UPGRADES 4 · HAZARDS 4 · FIELD
 * ========================================================================== */
window.AbyssCastSprites = (function () {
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
