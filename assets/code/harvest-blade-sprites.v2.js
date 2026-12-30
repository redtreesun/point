/*!
 * harvest-blade-sprites.v2.js — [021] 하베스트 블레이드 ULTRA v2.0 코드 아트 모듈
 * 「마지막 추수의 일지 — 네 계절의 씨앗과 황금 들녘의 맹세」
 *   v1.0 assets/code/harvest-blade-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/021-harvest-blade-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · v1.0 아트 전체(작물 12 · 트랙터 · 드론 · 까마귀 · 허수아비 보스 4 · 4계절 들판 · 초상화 6 · 타이틀/허브 장면)
 *   · Portraits  — 초상화 9인(한결·스카이 호크·보리 할매·아우레·보스 4·농장 일지)
 *                  × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
 *   · StoryBg    — 10시퀀스 양피지 농장 일지 배경 + 계절 워시·입자·워터마크
 *   · Comic      — 우드컷 만화 컷 패널(계절 풍경 + 화자 피규어/보스 + 캡션 박스 + 의성어 스탬프)
 *   · FX         — 만화 임팩트 프레임 · 의성어 컷인 · 우드컷 그레인
 *   · Scenes     — 타이틀 v2(왁스 실링) · 진엔딩 카드 「마지막 추수의 일지」
 *   · PaletteFX  — 필터 6종 실시간 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: assets/code/harvest-blade-sprites.v2.js 로드 → window.HarvestBladeSpritesV2
 *   예) HarvestBladeSpritesV2.Portraits.draw(ctx, 'han', 'resolve', 240, {t: 1.2});
 *       HarvestBladeSpritesV2.Comic.drawPanel(ctx, 354, 310, cut, 'spring_in', t);
 *       HarvestBladeSpritesV2.StoryBg.draw(ctx, 'true_end', t);
 *       HarvestBladeSpritesV2.setFilter('ink'); HarvestBladeSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/harvest-blade-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  var S = (function () {
  'use strict';

  var W = 390, H = 800, TAU = Math.PI * 2;
  var INK = '#1A120B';
  var CREAM = '#F5E6C4', PAPER = '#E9D1A0', GOLD = '#F0B33B', AMBER = '#DD7B22';
  var RED = '#B83220', RED2 = '#8A1F12', BROWN = '#6A3B1C', BROWN2 = '#9A6A3A';
  var GREEN = '#4F8A3B', GREENS = '#7FAE4A', DGREEN = '#2F5A2A';
  var SKY = '#2F6D86', PURPLE = '#5E3A78', PINK = '#D96B7A', WHITE = '#FFF8E8';
  var TEAL = '#3F7B7B', STEEL = '#B9C2C4', FROST = '#BFD9E0';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  // ---------------------------------------------------------------------------
  //  공용 수학 · 우드컷 그리기 유틸
  // ---------------------------------------------------------------------------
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
    if (typeof stops[0] === 'number') {
      for (var i = 0; i + 1 < stops.length; i += 2) g.addColorStop(clamp(+stops[i] || 0, 0, 1), stops[i + 1]);
    } else {
      for (var k = 0; k < stops.length; k++) g.addColorStop(stops.length === 1 ? 0 : k / (stops.length - 1), stops[k]);
    }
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
  function poly(c, pts, close) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    if (close !== false) c.closePath();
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
  // 우드컷 해칭(사선 긁기) — clip 한 영역 안에서만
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
  // 하프톤 도트 (빈티지 인쇄 느낌)
  function dots(c, x, y, w, h, step, color, alpha, r) {
    c.save(); c.fillStyle = color; c.globalAlpha = alpha == null ? 0.26 : alpha;
    for (var yy = y; yy < y + h; yy += step) {
      var row = Math.round((yy - y) / step);
      for (var xx = x + (row % 2 ? step / 2 : 0); xx < x + w; xx += step) { c.beginPath(); c.arc(xx, yy, r == null ? 1.3 : r, 0, TAU); c.fill(); }
    }
    c.restore();
  }
  function inkStroke(c, w, color) { c.lineWidth = w || 3.2; c.strokeStyle = color || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  function fillInk(c, fill, w) { c.fillStyle = fill; c.fill(); inkStroke(c, w || 3.2, INK); }
  function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
    c.save(); c.font = '900 ' + size + 'px ' + (font || FONT); c.textAlign = align || 'center'; c.textBaseline = 'middle';
    if (stroke) { c.lineWidth = sw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = fill; c.fillText(s, x, y); c.restore();
  }
  function sunburst(c, cx, cy, r, n, colorA, colorB, rot) {
    c.save(); c.translate(cx, cy); c.rotate(rot || 0);
    for (var i = 0; i < n; i++) {
      var a0 = i * TAU / n, a1 = a0 + TAU / n / 2;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * r, Math.sin(a0) * r); c.lineTo(Math.cos(a1) * r, Math.sin(a1) * r); c.closePath();
      c.fillStyle = i % 2 ? colorA : colorB; c.fill();
    }
    c.restore();
  }
  // 우드컷 밀 이삭 (줄기 + 이삭 알갱이)
  function wheatStalk(c, x, y, h, t, lean, color) {
    var sw = Math.sin((t || 0) * 1.6 + x * 0.03) * 0.05 + (lean || 0);
    c.save(); c.translate(x, y); c.rotate(sw);
    c.strokeStyle = color || '#8A5A1C'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(2, -h * 0.5, 0, -h); c.stroke();
    c.fillStyle = color || GOLD;
    for (var i = 0; i < 6; i++) {
      var yy = -h + i * h * 0.085 + 4, ww = 4.2 - i * 0.25;
      ellipse(c, -ww * 0.8, yy + 2, ww, ww * 0.62, -0.6); c.fill();
      ellipse(c, ww * 0.8, yy + 2, ww, ww * 0.62, 0.6); c.fill();
    }
    ellipse(c, 0, -h - 3, 2.4, 5.4, 0); c.fill();
    c.restore();
  }
  // 큰 해 질 녘 태양 (빈티지 포스터)
  function posterSun(c, x, y, r, c1, c2, c3, bandY) {
    var g = rg(c, x, y, r * 0.1, x, y, r, [c1 || '#FFF0B8', c2 || GOLD, c3 || AMBER]);
    circle(c, x, y, r); c.fillStyle = g; c.fill();
    c.save(); circle(c, x, y, r); c.clip();
    c.strokeStyle = hexA(INK, 0.9); c.lineWidth = 3;
    for (var i = 0; i < 5; i++) {
      var yy = y + r * 0.18 + i * r * 0.19;
      c.beginPath(); c.moveTo(x - r, yy); c.lineTo(x + r, yy); c.stroke();
    }
    c.restore();
    circle(c, x, y, r); inkStroke(c, 3.4, INK);
  }
  function cloudBand(c, x, y, w, h, color, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 0.8 : alpha; c.fillStyle = color || CREAM;
    rr(c, x, y, w, h, h / 2); c.fill();
    rr(c, x + w * 0.18, y - h * 0.55, w * 0.4, h * 0.9, h / 2); c.fill();
    rr(c, x + w * 0.5, y - h * 0.3, w * 0.3, h * 0.7, h / 2); c.fill();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  데이터 — 5축 (#021: 콤바인 드리프트 추수 × 거대 허수아비 보스 RPG)
  // ---------------------------------------------------------------------------
  var CROP_ORDER = ['tulip', 'pea', 'strawberry', 'sunflower', 'corn', 'watermelon', 'wheat', 'pumpkin', 'apple', 'turnip', 'cabbage', 'ginseng'];
  var CROPS = [
    { id: 'tulip', name: '튤립', emoji: '🌷', field: 0, color: '#D9432F', accent: '#F2B33B', unlockAt: 10, effect: '이동 속도 +5%', bonus: { speed: 0.05 }, desc: '봄 튤립 밭의 붉은 잔. 도감 등록 시 트랙터 이동 속도 +5%.' },
    { id: 'pea', name: '완두콩', emoji: '🌿', field: 0, color: '#5C9E3A', accent: '#D7E88A', unlockAt: 10, effect: '콤보 유지 +0.45초', bonus: { comboHold: 0.45 }, desc: '초록 콩깍지. 콤보 타이머 +0.45초 — 연속 추수가 길어진다.' },
    { id: 'strawberry', name: '딸기', emoji: '🍓', field: 0, color: '#C92B30', accent: '#F6D7C0', unlockAt: 10, effect: '하트 +1 (최대 4)', bonus: { heart: 1 }, desc: '봄 햇살 딸기. 최대 하트 +1.' },
    { id: 'sunflower', name: '해바라기', emoji: '🌻', field: 1, color: '#E6A81E', accent: '#7A4A12', unlockAt: 10, effect: '부스트 게이지 +15%', bonus: { boostGain: 0.15 }, desc: '여름 언덕의 태양꽃. 황금 작물의 BOOST 게이지 획득 +15%.' },
    { id: 'corn', name: '옥수수', emoji: '🌽', field: 1, color: '#E9BF2E', accent: '#5C9E3A', unlockAt: 10, effect: '건초 탱크 +6', bonus: { hayCap: 6 }, desc: '노란 옥수수. 건초 탱크 최대 용량 +6.' },
    { id: 'watermelon', name: '수박', emoji: '🍉', field: 1, color: '#3C7B3A', accent: '#E2503E', unlockAt: 10, effect: '건초탄 데미지 +10%', bonus: { cannonDmg: 0.10 }, desc: '줄무늬 수박. HAY CANNON 건초탄 데미지 +10%.' },
    { id: 'wheat', name: '밀', emoji: '🌾', field: 2, color: '#D9A62E', accent: '#8A5A1C', unlockAt: 10, effect: '추수 점수 +12%', bonus: { scoreMul: 0.12 }, desc: '황금 들녘의 밀 이삭. 추수 점수 +12%.' },
    { id: 'pumpkin', name: '호박', emoji: '🎃', field: 2, color: '#D26A1C', accent: '#4F8A3B', unlockAt: 10, effect: '피격 무적 +0.3초', bonus: { iframe: 0.3 }, desc: '가을 호박. 피격 후 무적 시간 +0.3초.' },
    { id: 'apple', name: '사과', emoji: '🍎', field: 2, color: '#C4302B', accent: '#5C9E3A', unlockAt: 10, effect: '클리어 동전 +15%', bonus: { coinMul: 0.15 }, desc: '붉은 사과. 클리어 동전 보상 +15%.' },
    { id: 'turnip', name: '순무', emoji: '🥕', field: 3, color: '#B39BC8', accent: '#5C9E3A', unlockAt: 10, effect: '시작 건초 +8 · 탱크 +4', bonus: { startHay: 8, hayCap: 4 }, desc: '겨울 순무. 시작 건초 +8, 건초 탱크 +4.' },
    { id: 'cabbage', name: '배추', emoji: '🥬', field: 3, color: '#8FB65C', accent: '#DDE8B0', unlockAt: 10, effect: '부스트 지속 +0.6초', bonus: { boostDur: 0.6 }, desc: '서리 배추. BOOST MOW! 지속 시간 +0.6초.' },
    { id: 'ginseng', name: '인삼', emoji: '🌱', field: 3, color: '#C9A46A', accent: '#4F8A3B', unlockAt: 10, effect: '모든 데미지 +12%', bonus: { allDmg: 0.12 }, desc: '온실 인삼. 건초탄을 포함한 모든 데미지 +12%.' }
  ];

  var UPGRADES = [
    { id: 'tractor', name: '트랙터 「선셋 스톰」', short: '트랙터', emoji: '🚜', color: RED, desc: '이동 속도 +6%/Lv · 드리프트 가속 +8%/Lv · 부스트 지속 +0.45초/Lv', costs: [60, 120, 200, 320] },
    { id: 'blade', name: '콤바인 날 「우드컷 블레이드」', short: '콤바인 날', emoji: '🌾', color: GOLD, desc: '추수 범위 +7%/Lv · 추수 점수 +10%/Lv · 까마귀 분쇄 +1/Lv', costs: [60, 120, 200, 320] },
    { id: 'tank', name: '건초 탱크 「골든 베일」', short: '건초 탱크', emoji: '🧺', color: AMBER, desc: '건초 용량 +6/Lv · HAY CANNON 데미지 +3/Lv', costs: [60, 120, 200, 320] },
    { id: 'drone', name: '자동 드론 「스카이 호크」', short: '자동 드론', emoji: '🦅', color: TEAL, desc: 'HAY CANNON 추가 데미지 +1.5/Lv · 자동 추수 주기 -0.45초/Lv', costs: [60, 120, 200, 320] }
  ];

  var BOSSES = [
    { id: 'sprout', field: 0, name: '새싹 허수아비 스프라우트', short: '스프라우트', title: '봄밭의 새싹 폭군', emoji: '🌱', hp: 120, color: '#6FA64B', accent: '#F2B33B',
      quote: '“싹이 돋는다! 싹둑싹둑 베어 줄까?”', taunts: ['“봄은 내가 삼킨다!”', '“싹둑! 싹둑!”', '“새싹이 돋는다!”'] },
    { id: 'solaria', field: 1, name: '해바라기 여왕 솔라리아', short: '솔라리아', title: '언덕 위의 타오르는 여왕', emoji: '🌻', hp: 210, color: '#E6A81E', accent: '#B83220',
      quote: '“내 얼굴을 봐라 — 태양조차 내 그림자다!”', taunts: ['“타올라라, 들녘아!”', '“해가 지지 않는다!”', '“꽃잎 폭풍!”'] },
    { id: 'goldias', field: 2, name: '황금 허수아비 골디아스', short: '골디아스', title: '황금 들녘의 수확귀', emoji: '🌾', hp: 320, color: '#D9A62E', accent: '#8A1F12',
      quote: '“황금 이삭을 한 톨도 남기지 않겠다.”', taunts: ['“수확은 내 차지다!”', '“황금이 피어난다!”', '“이삭 베기!”'] },
    { id: 'frost', field: 3, name: '서리 수확자 프로스트', short: '프로스트', title: '겨울 온실의 얼음 사신', emoji: '❄️', hp: 470, color: '#8FB6C4', accent: '#5E3A78',
      quote: '“온실의 모든 새싹을 얼려 주마.”', taunts: ['“꽁꽁 얼어라!”', '“서리가 내린다!”', '“추운 겨울은 영원하다!”'] }
  ];

  var STATIONS = [
    { id: 'spring-tulip', idx: 0, name: '봄 튤립 밭', sub: 'SPRING TULIP FIELD', emoji: '🌷', bossId: 'sprout', hp: 120, crowEvery: 2.3, crowSpeed: 62, crowHp: 1, attackEvery: 3.1, bombN: 2, scytheN: 3, scytheSpd: 150, reward: 60,
      desc: '노을 진 튤립 이랑 — 첫 추수의 계절', sky: ['#F7D08A', '#EE9A4E', '#D95F2A'], ground: '#C68A4A', ground2: '#B5773B', hill: '#6FA64B', hill2: '#4F8A3B' },
    { id: 'summer-sunflower', idx: 1, name: '여름 해바라기 언덕', sub: 'SUMMER SUNFLOWER HILL', emoji: '🌻', bossId: 'solaria', hp: 210, crowEvery: 2.0, crowSpeed: 70, crowHp: 2, attackEvery: 2.8, bombN: 3, scytheN: 4, scytheSpd: 168, reward: 90,
      desc: '타오르는 태양과 해바라기 파도', sky: ['#F9DE8E', '#F2A531', '#D2601F'], ground: '#B9853C', ground2: '#A2712E', hill: '#D9A62E', hill2: '#9A7A22' },
    { id: 'autumn-golden', idx: 2, name: '가을 황금 들녘', sub: 'AUTUMN GOLDEN GRAIN', emoji: '🌾', bossId: 'goldias', hp: 320, crowEvery: 1.75, crowSpeed: 78, crowHp: 2, attackEvery: 2.5, bombN: 4, scytheN: 5, scytheSpd: 184, reward: 130,
      desc: '황금빛 밀 파도와 붉은 헛간', sky: ['#F0A64A', '#C9572A', '#6E241C'], ground: '#A56A2A', ground2: '#8E5720', hill: '#B8732A', hill2: '#7A3F1C' },
    { id: 'winter-frost', idx: 3, name: '겨울 서리 온실', sub: 'WINTER FROST GREENHOUSE', emoji: '❄️', bossId: 'frost', hp: 470, crowEvery: 1.5, crowSpeed: 86, crowHp: 3, attackEvery: 2.25, bombN: 5, scytheN: 6, scytheSpd: 200, reward: 180,
      desc: '유리 온실 너머 서리 내린 이랑', sky: ['#DDEBEC', '#8FB6C4', '#3E5E72'], ground: '#9DB0AE', ground2: '#869A9C', hill: '#BFD9E0', hill2: '#7E9EA8' }
  ];

  var CROP_MAP = {}, CROP_LIST = [], BOSS_MAP = {}, STATION_MAP = {}, UPGRADE_MAP = {};
  (function () {
    for (var i = 0; i < CROP_ORDER.length; i++) { CROP_MAP[CROP_ORDER[i]] = CROPS[i]; CROP_LIST.push(CROPS[i]); }
    for (var b = 0; b < BOSSES.length; b++) BOSS_MAP[BOSSES[b].id] = BOSSES[b];
    for (var s = 0; s < STATIONS.length; s++) STATION_MAP[STATIONS[s].id] = STATIONS[s];
    for (var u = 0; u < UPGRADES.length; u++) UPGRADE_MAP[UPGRADES[u].id] = UPGRADES[u];
  })();

  // 필드 기하 상수 (게임과 공유)
  var FIELD = {
    W: W, H: H,
    bx0: 22, by0: 118, bx1: 368, by1: 672,
    bossX: 195, bossY: 232, bossR: 54,
    grid: { cols: 6, rows: 5, x0: 45, dx: 60, y0: 322, dy: 66 },
    startX: 195, startY: 662,
    hudH: 104, ctlH: 150
  };

  // ---------------------------------------------------------------------------
  //  작물 12종 · 황금 변종 · 도감 배지
  // ---------------------------------------------------------------------------
  function drawCrop(c, cropId, x, y, r, t, opts) {
    opts = opts || {};
    r = r || 16;
    var s = r / 20, k = CROP_MAP[cropId] || CROPS[0];
    var grow = opts.grow == null ? 1 : opts.grow;
    t = t || 0;
    c.save(); c.translate(x, y);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    // 그림자 (우드컷 클로즈 카페 원근)
    if (opts.shadow !== false) { ellipse(c, 2, 15 * s, 13 * s, 4.4 * s, 0); c.fillStyle = hexA(INK, 0.22); c.fill(); }
    var sway = opts.sway == null ? Math.sin(t * 1.8 + x * 0.05 + y * 0.03) * 0.06 : opts.sway;
    c.rotate((opts.rot || 0) + sway);
    c.scale(s * (0.35 + 0.65 * grow), s * (0.35 + 0.65 * grow));
    if (opts.golden) {
      var gp = 0.6 + Math.sin(t * 5 + x * 0.1) * 0.25;
      circle(c, 0, 0, 27); c.fillStyle = rg(c, 0, 0, 4, 0, 0, 27, [hexA('#FFE27A', 0.75 * gp), hexA(GOLD, 0.28), hexA(GOLD, 0) ]); c.fill();
      circle(c, 0, 0, 23.5); c.save(); c.setLineDash([4.5, 3.5]); c.lineDashOffset = -t * 14; inkStroke(c, 2.4, '#FFE27A'); c.setLineDash([]); c.restore();
    }
    // 공통 줄기/잎 밑동
    switch (cropId) {
      case 'tulip': {
        c.strokeStyle = DGREEN; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, 14); c.quadraticCurveTo(-2, 4, 0, -4); c.stroke();
        // 잎 2장
        c.fillStyle = GREEN;
        c.beginPath(); c.moveTo(-1, 10); c.quadraticCurveTo(-15, 6, -12, -3); c.quadraticCurveTo(-4, 2, -1, 10); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
        c.beginPath(); c.moveTo(1, 10); c.quadraticCurveTo(15, 6, 12, -3); c.quadraticCurveTo(4, 2, 1, 10); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
        // 꽃잔
        c.beginPath(); c.moveTo(-10, -4); c.quadraticCurveTo(-12, -17, -5, -16); c.quadraticCurveTo(0, -22, 5, -16); c.quadraticCurveTo(12, -17, 10, -4); c.quadraticCurveTo(0, 3, -10, -4); c.closePath();
        c.fillStyle = lg(c, 0, -18, 0, 0, ['#F26A4A', k.color, RED2]); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(-3, -16); c.quadraticCurveTo(-4, -8, -2, -2); c.stroke();
        c.beginPath(); c.moveTo(4, -16); c.quadraticCurveTo(5, -8, 3, -2); c.stroke();
        c.fillStyle = hexA('#FFE27A', 0.85); ellipse(c, -4, -11, 2, 3.4, -0.4); c.fill();
        break;
      }
      case 'pea': {
        c.strokeStyle = DGREEN; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-8, 15); c.quadraticCurveTo(-12, 0, -4, -8); c.stroke();
        c.save(); c.rotate(-0.5);
        c.beginPath(); c.moveTo(-15, 2); c.quadraticCurveTo(-10, -12, 4, -10); c.quadraticCurveTo(17, -7, 16, 4); c.quadraticCurveTo(8, 13, -4, 10); c.quadraticCurveTo(-12, 9, -15, 2); c.closePath();
        c.fillStyle = lg(c, -12, -8, 12, 8, ['#9BD05C', k.color, DGREEN]); c.fill(); inkStroke(c, 2.8, INK);
        // 콩 알갱이 3
        c.fillStyle = '#E2F2A2';
        [[-7, 1], [1, -1], [9, 1]].forEach(function (p) { ellipse(c, p[0], p[1], 4.2, 3.4, 0.1); c.fill(); inkStroke(c, 1.6, INK); });
        c.fillStyle = DGREEN; c.beginPath(); c.moveTo(14, -5); c.quadraticCurveTo(21, -10, 18, -1); c.closePath(); c.fill(); inkStroke(c, 1.8, INK);
        c.restore(); break;
      }
      case 'strawberry': {
        // 초록 꼭지 잎
        c.fillStyle = GREEN;
        [[-8, -8], [0, -11], [8, -8], [-4, -5], [4, -5]].forEach(function (p, i) {
          c.save(); c.translate(p[0], p[1]); c.rotate((i - 2) * 0.5);
          ellipse(c, 0, 0, 6, 3.4, 0); c.fill(); inkStroke(c, 1.8, INK); c.restore();
        });
        // 딸기 몸통 (하트형)
        c.beginPath(); c.moveTo(0, 15); c.bezierCurveTo(-17, 4, -15, -9, -6, -9); c.quadraticCurveTo(0, -11, 0, -6); c.quadraticCurveTo(0, -11, 6, -9); c.bezierCurveTo(15, -9, 17, 4, 0, 15); c.closePath();
        c.fillStyle = lg(c, -8, -8, 8, 14, ['#F0554A', k.color, '#7E1714']); c.fill(); inkStroke(c, 2.8, INK);
        // 씨앗
        c.fillStyle = '#FFE9A8';
        [[-7, -2], [0, -1], [7, -2], [-4, 5], [4, 5], [0, 9]].forEach(function (p) { ellipse(c, p[0], p[1], 1.2, 1.9, 0); c.fill(); });
        c.fillStyle = hexA(WHITE, 0.6); ellipse(c, -6, -3.5, 2.4, 1.4, -0.6); c.fill();
        break;
      }
      case 'sunflower': {
        c.strokeStyle = DGREEN; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, 17); c.quadraticCurveTo(2, 7, 0, 0); c.stroke();
        c.fillStyle = GREEN; ellipse(c, -8, 12, 7, 3.2, -0.5); c.fill(); inkStroke(c, 2, INK);
        // 꽃잎 12장
        for (var p = 0; p < 12; p++) {
          var a = p * TAU / 12 + 0.12;
          c.save(); c.rotate(a); ellipse(c, 0, -14.5, 4.2, 8.4, 0);
          c.fillStyle = p % 2 ? '#F7C531' : k.color; c.fill(); inkStroke(c, 2.2, INK); c.restore();
        }
        circle(c, 0, 0, 8.6); c.fillStyle = lg(c, -5, -5, 5, 5, ['#8A5A24', '#5E3A14']); c.fill(); inkStroke(c, 2.6, INK);
        c.fillStyle = hexA('#FFD86A', 0.8); [[-3, -3], [2, -1], [-1, 2], [3, 3], [-4, 1]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 1.1, 0, TAU); c.fill(); });
        break;
      }
      case 'corn': {
        // 껍질 잎
        c.fillStyle = GREEN;
        c.beginPath(); c.moveTo(-2, 15); c.quadraticCurveTo(-16, 8, -12, -8); c.quadraticCurveTo(-4, 0, -1, 12); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
        c.beginPath(); c.moveTo(2, 15); c.quadraticCurveTo(16, 8, 12, -8); c.quadraticCurveTo(4, 0, 1, 12); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
        // 옥수수 알
        c.save(); c.rotate(-0.14);
        ellipse(c, 0, -2, 7.4, 13.6, 0); c.fillStyle = lg(c, -7, -14, 7, 10, ['#FFE778', k.color, '#B9821C']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.45); c.lineWidth = 1.4;
        for (var ry = -11; ry <= 8; ry += 4) { c.beginPath(); c.moveTo(-6, ry); c.quadraticCurveTo(0, ry + 1.5, 6, ry); c.stroke(); }
        for (var rx = -3.4; rx <= 3.6; rx += 3.4) { c.beginPath(); c.moveTo(rx, -13); c.lineTo(rx, 10); c.stroke(); }
        c.restore(); break;
      }
      case 'watermelon': {
        circle(c, 0, 0, 14); c.fillStyle = lg(c, -10, -12, 10, 12, ['#6FB055', k.color, '#234E26']); c.fill(); inkStroke(c, 2.8, INK);
        c.save(); circle(c, 0, 0, 14); c.clip(); c.strokeStyle = hexA(INK, 0.7); c.lineWidth = 2.4;
        for (var wv = -12; wv <= 12; wv += 6) { c.beginPath(); c.moveTo(wv - 2, -15); c.quadraticCurveTo(wv + 3, 0, wv - 2, 15); c.stroke(); }
        c.restore();
        c.fillStyle = hexA(WHITE, 0.55); ellipse(c, -5, -6, 3.6, 2.2, -0.6); c.fill();
        c.strokeStyle = BROWN; c.lineWidth = 2.4; c.beginPath(); c.moveTo(1, -13); c.quadraticCurveTo(4, -18, 8, -17); c.stroke();
        break;
      }
      case 'wheat': {
        // 밀 이삭 3대
        wheatStalk(c, -6, 15, 24, t, -0.18, '#C7942A');
        wheatStalk(c, 6, 15, 22, t, 0.18, '#C7942A');
        wheatStalk(c, 0, 16, 27, t + 0.4, 0, k.color);
        c.strokeStyle = DGREEN; c.lineWidth = 2.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-2, 16); c.quadraticCurveTo(-10, 10, -13, 6); c.stroke();
        c.beginPath(); c.moveTo(2, 16); c.quadraticCurveTo(10, 10, 13, 6); c.stroke();
        break;
      }
      case 'pumpkin': {
        ellipse(c, 0, 1, 14.5, 11.5, 0); c.fillStyle = lg(c, -10, -10, 10, 12, ['#F28A2E', k.color, '#8E3F10']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.8;
        c.beginPath(); c.moveTo(-6, -10); c.quadraticCurveTo(-8, 1, -6, 12); c.stroke();
        c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(0, 1, 0, 12); c.stroke();
        c.beginPath(); c.moveTo(6, -10); c.quadraticCurveTo(8, 1, 6, 12); c.stroke();
        // 꼭지
        c.beginPath(); c.moveTo(-2, -11); c.quadraticCurveTo(-1, -18, 4, -18); c.quadraticCurveTo(3, -13, 3, -10); c.closePath();
        c.fillStyle = DGREEN; c.fill(); inkStroke(c, 2.2, INK);
        c.fillStyle = hexA(WHITE, 0.5); ellipse(c, -7, -4, 3, 1.8, -0.5); c.fill();
        break;
      }
      case 'apple': {
        circle(c, -4, 2, 10.5); c.fillStyle = lg(c, -12, -10, 6, 12, ['#E8544A', k.color, '#7C1614']); c.fill(); inkStroke(c, 2.8, INK);
        circle(c, 5, 2, 10); c.fillStyle = lg(c, -2, -8, 12, 12, ['#E8544A', k.color, '#7C1614']); c.fill(); inkStroke(c, 2.8, INK);
        // 꼭지·잎
        c.strokeStyle = BROWN; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(1, -13, 4, -15); c.stroke();
        c.save(); c.translate(7, -13); c.rotate(-0.45); ellipse(c, 0, 0, 7, 3.2, 0); c.fillStyle = GREEN; c.fill(); inkStroke(c, 2, INK); c.restore();
        c.fillStyle = hexA(WHITE, 0.6); ellipse(c, -7, -4, 2.8, 1.6, -0.6); c.fill();
        break;
      }
      case 'turnip': {
        // 잎
        c.fillStyle = GREEN;
        [[-8, -10, -0.7], [0, -13, 0], [8, -10, 0.7]].forEach(function (p) {
          c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); ellipse(c, 0, 0, 4.4, 9, 0); c.fill(); inkStroke(c, 2.2, INK); c.restore();
        });
        // 뿌리 (보라 위 + 흰 아래)
        c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(-12, 6, 0, 17); c.quadraticCurveTo(12, 6, 10, -6); c.quadraticCurveTo(0, -10, -10, -6); c.closePath();
        c.fillStyle = lg(c, 0, -8, 0, 16, [k.color, '#E8DDEE', '#F5EFE0']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-9, 3); c.quadraticCurveTo(0, 0, 9, 3); c.stroke();
        c.fillStyle = hexA(WHITE, 0.55); ellipse(c, -4, -4, 2.2, 3.4, -0.3); c.fill();
        break;
      }
      case 'cabbage': {
        circle(c, 0, 2, 13.5); c.fillStyle = lg(c, -10, -10, 10, 12, ['#C4DA8A', k.color, '#456E2A']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 2;
        c.beginPath(); c.moveTo(-11, -2); c.quadraticCurveTo(-2, 5, -6, 13); c.stroke();
        c.beginPath(); c.moveTo(11, -2); c.quadraticCurveTo(2, 5, 6, 13); c.stroke();
        c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(5, -2, 0, 4); c.stroke();
        c.fillStyle = hexA(WHITE, 0.5); ellipse(c, -5, -5, 3, 2, -0.5); c.fill();
        break;
      }
      case 'ginseng': {
        // 잎과 열매
        c.strokeStyle = DGREEN; c.lineWidth = 2.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-1, -2); c.lineTo(-1, -13); c.stroke();
        c.fillStyle = GREEN;
        [[-7, -13, -0.5], [5, -13, 0.5], [-2, -17, 0]].forEach(function (p) {
          c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); ellipse(c, 0, 0, 5, 2.8, 0); c.fill(); inkStroke(c, 2, INK); c.restore();
        });
        c.fillStyle = RED; [[-3, -19, 2.2], [2, -19, 2.2], [0, -16, 2.2]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], p[2], 0, TAU); c.fill(); inkStroke(c, 1.4, INK); });
        // 인삼 뿌리
        c.beginPath(); c.moveTo(-5, -2); c.quadraticCurveTo(-9, 8, -3, 16); c.quadraticCurveTo(2, 10, 3, 16); c.quadraticCurveTo(9, 6, 5, -2); c.quadraticCurveTo(0, -5, -5, -2); c.closePath();
        c.fillStyle = lg(c, 0, -3, 0, 16, ['#E8D5A8', k.color, '#8A6A3A']); c.fill(); inkStroke(c, 2.6, INK);
        c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-3, 2); c.lineTo(-2, 12); c.stroke(); c.beginPath(); c.moveTo(3, 2); c.lineTo(2, 12); c.stroke();
        c.beginPath(); c.moveTo(-5, 8); c.quadraticCurveTo(-11, 10, -12, 13); c.stroke(); c.beginPath(); c.moveTo(5, 8); c.quadraticCurveTo(11, 10, 12, 13); c.stroke();
        break;
      }
      default: { circle(c, 0, 0, 12); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.4, INK); }
    }
    // 황금 변종 반짝이
    if (opts.golden) {
      sparkle(c, -15, -14, 5.2, '#FFF2B0', 0.95, t);
      sparkle(c, 14, -8, 3.8, '#FFE27A', 0.9, t + 1.1);
      c.fillStyle = hexA('#FFE27A', 0.22); circle(c, 0, 0, 21); c.fill();
    }
    c.restore();
  }

  function drawCropBadge(c, cropId, x, y, r, t, opts) {
    opts = opts || {}; r = r || 22;
    var k = CROP_MAP[cropId] || CROPS[0];
    c.save(); c.translate(x, y);
    circle(c, 0, 0, r + 3); c.fillStyle = opts.unlocked === false ? '#9A8F7A' : (opts.golden ? hexA(GOLD, 0.9) : CREAM); c.fill();
    c.save(); circle(c, 0, 0, r + 3); c.clip(); dots(c, -r, -r, r * 2, r * 2, 5.5, opts.unlocked === false ? INK : k.color, 0.14, 1.1); c.restore();
    circle(c, 0, 0, r + 3); inkStroke(c, 2.6, INK);
    drawCrop(c, cropId, 0, 1, r * 0.86, t, { golden: !!opts.golden, shadow: false, alpha: opts.unlocked === false ? 0.55 : 1, sway: 0 });
    if (opts.unlocked === false) {
      c.fillStyle = hexA(INK, 0.35); circle(c, 0, 0, r + 3); c.fill();
      txt(c, '?', 0, 1, r * 0.95, CREAM, INK, 3.5, 'center');
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  콤바인 트랙터 · 자동 드론 · 까마귀
  // ---------------------------------------------------------------------------
  function drawTractor(c, x, y, ang, t, opts) {
    opts = opts || {};
    var r = opts.r || 26, s = r / 26;
    c.save(); c.translate(x, y);
    // 그림자
    ellipse(c, 3, 6 * s, 30 * s, 22 * s, 0); c.fillStyle = hexA(INK, 0.28); c.fill();
    c.rotate(ang || 0);
    c.scale(s, s);
    if (opts.boost) {
      // 부스트 불꽃 (뒤쪽)
      var fl = 0.7 + Math.sin((t || 0) * 30) * 0.25;
      c.beginPath(); c.moveTo(-24, -8); c.lineTo(-24 - 34 * fl, 0); c.lineTo(-24, 8); c.closePath();
      c.fillStyle = lg(c, -58, 0, -24, 0, ['rgba(255,226,122,0)', '#FFE27A', '#F26A2A']); c.fill(); inkStroke(c, 2, INK);
      c.beginPath(); c.moveTo(-24, -4); c.lineTo(-24 - 20 * fl, 0); c.lineTo(-24, 4); c.closePath(); c.fillStyle = '#FFF2B0'; c.fill();
      c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 2; circle(c, 0, 0, 33); c.stroke();
    }
    // 콤바인 헤더(앞쪽 황금 날) — 진행 방향 +x
    c.save(); c.translate(20, 0);
    rr(c, -4, -25, 12, 50, 5); c.fillStyle = lg(c, 0, -25, 0, 25, ['#FFE27A', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3, INK);
    // 회전 릴(레일)
    c.strokeStyle = hexA(INK, 0.7); c.lineWidth = 2;
    for (var i = -20; i <= 20; i += 8) { c.beginPath(); c.moveTo(4, i); c.lineTo(11, i); c.stroke(); }
    // 톱니 날
    c.fillStyle = STEEL;
    for (var j = -22; j <= 22; j += 7.4) { poly(c, [[11, j - 2.6], [18, j], [11, j + 2.6]]); c.fill(); inkStroke(c, 1.8, INK); }
    c.restore();
    // 후면 대형 바퀴 2개
    [-1, 1].forEach(function (sd) {
      rr(c, -22, sd * 19 - 8, 22, 16, 6); c.fillStyle = '#241A14'; c.fill(); inkStroke(c, 3, INK);
      c.save(); c.translate(-11, sd * 19); c.rotate((t || 0) * 8);
      c.strokeStyle = hexA(CREAM, 0.55); c.lineWidth = 2;
      c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -5); c.lineTo(0, 5); c.stroke(); c.restore();
    });
    // 전면 작은 바퀴
    [-1, 1].forEach(function (sd) { rr(c, 8, sd * 15 - 4.4, 12, 8.8, 3); c.fillStyle = '#241A14'; c.fill(); inkStroke(c, 2.2, INK); });
    // 본체 (진홍)
    rr(c, -22, -15, 40, 30, 9); c.fillStyle = lg(c, -22, -15, 18, 15, ['#E2503E', RED, RED2]); c.fill(); inkStroke(c, 3.2, INK);
    // 우드컷 해칭 하이라이트
    c.save(); rr(c, -22, -15, 40, 30, 9); c.clip(); hatch(c, -22, -15, 40, 30, 7, '#FFE2C8', 1.6, 0.28, false); c.restore();
    // 운전석 캡
    rr(c, -12, -9, 18, 18, 5); c.fillStyle = '#2E4A57'; c.fill(); inkStroke(c, 2.6, INK);
    rr(c, -9, -6, 12, 12, 3); c.fillStyle = hexA('#BFE4EE', 0.85); c.fill(); inkStroke(c, 1.8, INK);
    // 배기관 + 연기
    rr(c, 2, -18, 6, 5, 2); c.fillStyle = '#3A2A20'; c.fill(); inkStroke(c, 2, INK);
    // 전조등
    circle(c, 17, -9, 3.2); c.fillStyle = '#FFE27A'; c.fill(); inkStroke(c, 2, INK);
    circle(c, 17, 9, 3.2); c.fillStyle = '#FFE27A'; c.fill(); inkStroke(c, 2, INK);
    // 별 엠블럼
    star(c, -4, 0, 5.2, 2.2, 5, 0); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
    if (opts.hurt) { c.globalAlpha = 0.55; circle(c, 0, 0, 26); c.fillStyle = '#FFF2B0'; c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  function drawDrone(c, x, y, t, opts) {
    opts = opts || {};
    var s = (opts.r || 12) / 12;
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin((t || 0) * 6) * 1.6; c.translate(0, bob);
    // 회전 프로펠러
    c.strokeStyle = hexA(INK, 0.8); c.lineWidth = 2.2; c.lineCap = 'round';
    var sp = Math.sin((t || 0) * 40) * 8;
    c.beginPath(); c.moveTo(-14 - sp, -7); c.lineTo(-14 + sp, -7); c.stroke();
    c.beginPath(); c.moveTo(14 - sp, -7); c.lineTo(14 + sp, -7); c.stroke();
    // 날개/프레임
    rr(c, -14, -8, 28, 6, 3); c.fillStyle = TEAL; c.fill(); inkStroke(c, 2.2, INK);
    // 몸통 (호크 머리)
    c.beginPath(); c.moveTo(-9, -2); c.quadraticCurveTo(-8, -9, 0, -8); c.quadraticCurveTo(9, -8, 12, 0); c.quadraticCurveTo(8, 8, 0, 7); c.quadraticCurveTo(-8, 7, -9, -2); c.closePath();
    c.fillStyle = lg(c, -8, -7, 8, 7, ['#E9D1A0', '#C99A5A', BROWN]); c.fill(); inkStroke(c, 2.6, INK);
    // 부리
    poly(c, [[11, -1], [19, 2], [11, 5]]); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.2, INK);
    // 렌즈 눈
    circle(c, 3, 0, 4.6); c.fillStyle = '#BFE4EE'; c.fill(); inkStroke(c, 2, INK);
    circle(c, 4, 0, 2); c.fillStyle = INK; c.fill();
    circle(c, 4.6, -0.6, 0.7); c.fillStyle = WHITE; c.fill();
    // 꼬리 깃
    poly(c, [[-9, -1], [-17, -5], [-15, 1], [-17, 6], [-9, 4]]); c.fillStyle = TEAL; c.fill(); inkStroke(c, 2.2, INK);
    c.restore();
  }

  function drawCrow(c, x, y, t, opts) {
    opts = opts || {};
    var s = (opts.r || 17) / 17;
    var flap = opts.flap == null ? Math.sin((t || 0) * 16 + x * 0.05) : opts.flap;
    c.save(); c.translate(x, y);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    if (opts.shadow !== false) { ellipse(c, 1, 13 * s, 10 * s, 3.4 * s, 0); c.fillStyle = hexA(INK, 0.2); c.fill(); }
    if (opts.rot) c.rotate(opts.rot);
    c.scale(s, s);
    // 날개 (위아래로 퍼덕)
    c.save(); c.scale(1, 0.55 + Math.abs(flap) * 0.55);
    c.beginPath(); c.moveTo(-3, -2); c.quadraticCurveTo(-18, -16, -30, -6); c.quadraticCurveTo(-20, -2, -16, 6); c.quadraticCurveTo(-8, 5, -3, 2); c.closePath();
    c.fillStyle = '#2B2520'; c.fill(); inkStroke(c, 2.6, INK);
    c.beginPath(); c.moveTo(3, -2); c.quadraticCurveTo(18, -16, 30, -6); c.quadraticCurveTo(20, -2, 16, 6); c.quadraticCurveTo(8, 5, 3, 2); c.closePath();
    c.fillStyle = '#2B2520'; c.fill(); inkStroke(c, 2.6, INK);
    c.restore();
    // 몸통
    ellipse(c, 0, 1, 9, 11, 0); c.fillStyle = '#1E1814'; c.fill(); inkStroke(c, 2.8, INK);
    // 꼬리
    poly(c, [[-5, 9], [0, 17], [5, 9], [0, 11]]); c.fillStyle = '#1E1814'; c.fill(); inkStroke(c, 2.2, INK);
    // 머리
    circle(c, 0, -8, 7.6); c.fillStyle = '#2B2520'; c.fill(); inkStroke(c, 2.8, INK);
    // 부리 (주황)
    poly(c, [[-3, -6], [0, 2], [3, -6]]); c.fillStyle = '#E8912A'; c.fill(); inkStroke(c, 2, INK);
    // 눈 (노란 빛)
    circle(c, -2.8, -10, 2.1); c.fillStyle = '#FFE27A'; c.fill(); inkStroke(c, 1.4, INK);
    circle(c, 2.8, -10, 2.1); c.fillStyle = '#FFE27A'; c.fill(); inkStroke(c, 1.4, INK);
    circle(c, -2.8, -10, 0.9); c.fillStyle = INK; c.fill(); circle(c, 2.8, -10, 0.9); c.fillStyle = INK; c.fill();
    if (opts.hurt) { c.globalAlpha = 0.6; circle(c, 0, 0, 18); c.fillStyle = '#FFF2B0'; c.fill(); }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  거대 허수아비 보스 4종
  // ---------------------------------------------------------------------------
  function drawBoss(c, bossId, x, y, r, t, opts) {
    opts = opts || {};
    r = r || 54; t = t || 0;
    var b = BOSS_MAP[bossId] || BOSSES[0];
    var s = r / 54, phase = opts.phase || 1;
    var sway = Math.sin(t * 1.5) * 0.035;
    c.save(); c.translate(x, y); c.scale(s, s);
    // 바닥 그림자
    ellipse(c, 0, 66, 44, 12, 0); c.fillStyle = hexA(INK, 0.3); c.fill();
    // 격노 오라
    if (phase >= 2 || opts.aura) {
      var au = 0.55 + Math.sin(t * 7) * 0.2;
      circle(c, 0, -6, 62); c.fillStyle = rg(c, 0, -6, 20, 0, -6, 68, [hexA(b.color, 0.34 * au), hexA(b.accent, 0.2), hexA(b.accent, 0)]);
      c.fill();
      circle(c, 0, -6, 56); c.save(); c.setLineDash([7, 6]); c.lineDashOffset = t * 20; inkStroke(c, 2.6, hexA(b.accent, 0.85)); c.setLineDash([]); c.restore();
    }
    c.rotate(sway);
    // 지지대 나무 말뚝
    rr(c, -5, 8, 10, 66, 3); c.fillStyle = lg(c, -5, 0, 5, 0, ['#8A5A2C', BROWN, '#3F2410']); c.fill(); inkStroke(c, 3, INK);
    c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-1, 16); c.lineTo(-1, 64); c.stroke();
    // 십자 막대 팔 + 밀짚 손
    rr(c, -58, -9, 116, 11, 5); c.fillStyle = BROWN; c.fill(); inkStroke(c, 3, INK);
    [-62, 62].forEach(function (sx) {
      for (var i = 0; i < 5; i++) {
        var a = (i - 2) * 0.24 + (sx < 0 ? Math.PI : 0);
        c.strokeStyle = '#C99A3A'; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx + Math.cos(a) * 17, Math.sin(a) * 17); c.stroke();
      }
    });
    // 몸통 (누더기 셔츠/멜빵)
    c.beginPath(); c.moveTo(-26, -10); c.quadraticCurveTo(-31, 26, -22, 44); c.lineTo(-8, 36); c.lineTo(2, 46); c.lineTo(12, 36); c.lineTo(24, 44); c.quadraticCurveTo(31, 26, 26, -10); c.closePath();
    c.fillStyle = lg(c, -26, -10, 26, 44, [b.accent, b.color, hexA(INK, 0.55)]); c.fill(); inkStroke(c, 3.4, INK);
    c.save(); c.clip(); hatch(c, -30, -10, 60, 56, 8, INK, 1.6, 0.2, true); c.restore();
    // 멜빵 끈 + 단추
    c.strokeStyle = '#8A5A2C'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-14, -8); c.lineTo(-9, 26); c.stroke();
    c.beginPath(); c.moveTo(14, -8); c.lineTo(9, 26); c.stroke();
    circle(c, -9, 28, 3.4); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
    circle(c, 9, 28, 3.4); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
    // 밀짚 삐져나오는 목/소매
    c.strokeStyle = '#D9A62E'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (var q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q * 5, -12); c.lineTo(q * 7, -22); c.stroke(); }
    // 머리 (베】 헝겊 자루)
    circle(c, 0, -36, 23); c.fillStyle = lg(c, -14, -54, 14, -18, ['#F2E0B8', '#D9BE86', '#A8854E']); c.fill(); inkStroke(c, 3.6, INK);
    c.save(); circle(c, 0, -36, 23); c.clip(); hatch(c, -24, -60, 48, 48, 9, INK, 1.3, 0.13, true); c.restore();
    // 꿰맨 눈 (성난 눈썹)
    var eyeCol = b.id === 'frost' ? '#BFE9FF' : (b.id === 'goldias' ? '#FFE27A' : (b.id === 'solaria' ? '#FFD86A' : '#C6F08A'));
    [-9, 9].forEach(function (ex, i) {
      c.beginPath(); c.arc(ex, -38, 5.6, 0, TAU); c.fillStyle = eyeCol; c.fill(); inkStroke(c, 2.6, INK);
      circle(c, ex + (i ? 1 : -0.4), -37.4, 2.1); c.fillStyle = INK; c.fill();
      // 눈썹 (성남)
      c.strokeStyle = INK; c.lineWidth = 3.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ex - 7 * (i ? -1 : 1), -48); c.lineTo(ex + 6 * (i ? -1 : 1), -43.5); c.stroke();
    });
    // 꿰맨 입 (지그재그)
    c.strokeStyle = INK; c.lineWidth = 3; c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-11, -27); c.lineTo(-7, -24); c.lineTo(-3, -27); c.lineTo(1, -24); c.lineTo(5, -27); c.lineTo(9, -24); c.lineTo(12, -27); c.stroke();
    // 볼 꿰맨 자국
    c.beginPath(); c.moveTo(-14, -31); c.lineTo(-18, -29); c.moveTo(14, -31); c.lineTo(18, -29); c.stroke();
    // 밀짚모자
    c.beginPath(); c.moveTo(-34, -52); c.quadraticCurveTo(0, -66, 34, -52); c.quadraticCurveTo(20, -48, 14, -50); c.quadraticCurveTo(0, -56, -14, -50); c.quadraticCurveTo(-20, -48, -34, -52); c.closePath();
    c.fillStyle = lg(c, -30, -62, 30, -50, ['#E9C26A', '#C99A3A', '#8A6424']); c.fill(); inkStroke(c, 3.2, INK);
    c.beginPath(); c.moveTo(-16, -54); c.quadraticCurveTo(-14, -74, 0, -76); c.quadraticCurveTo(14, -74, 16, -54); c.quadraticCurveTo(0, -60, -16, -54); c.closePath();
    c.fillStyle = lg(c, -14, -75, 14, -55, ['#F2D68A', '#C99A3A']); c.fill(); inkStroke(c, 3.2, INK);
    c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.moveTo(-15, -59); c.quadraticCurveTo(0, -65, 15, -59); c.stroke();
    // 계절 왕관 장식
    if (b.id === 'sprout') {
      // 새싹 잎 3장
      [[-8, -74, -0.5], [8, -74, 0.5], [0, -79, 0]].forEach(function (p) {
        c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); ellipse(c, 0, -4, 5.5, 11, 0); c.fillStyle = '#8FD05C'; c.fill(); inkStroke(c, 2.4, INK); c.restore();
      });
      drawCrop(c, 'tulip', 20, -64, 9, t, { shadow: false, sway: 0 });
    } else if (b.id === 'solaria') {
      // 해바라기 꽃관
      for (var p2 = 0; p2 < 9; p2++) {
        var a2 = -Math.PI + p2 * Math.PI / 8;
        c.save(); c.translate(Math.cos(a2) * 24, -66 + Math.sin(a2) * 13); c.rotate(a2 + Math.PI / 2);
        ellipse(c, 0, -4, 4.2, 8.4, 0); c.fillStyle = p2 % 2 ? '#FFD84A' : '#F2A531'; c.fill(); inkStroke(c, 2.2, INK); c.restore();
      }
    } else if (b.id === 'goldias') {
      // 황금 밀 왕관
      c.beginPath(); c.moveTo(-19, -72); c.lineTo(-15, -88); c.lineTo(-8, -77); c.lineTo(0, -92); c.lineTo(8, -77); c.lineTo(15, -88); c.lineTo(19, -72); c.closePath();
      c.fillStyle = lg(c, 0, -92, 0, -72, ['#FFF2B0', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3, INK);
      circle(c, 0, -77, 3.2); c.fillStyle = RED; c.fill(); inkStroke(c, 1.6, INK);
      // 황금 반짝이
      sparkle(c, -24, -70, 5, '#FFF2B0', 0.9, t); sparkle(c, 25, -76, 4, '#FFE27A', 0.85, t + 0.8);
    } else if (b.id === 'frost') {
      // 고드름 + 서리 왕관
      for (var i3 = -2; i3 <= 2; i3++) {
        c.beginPath(); c.moveTo(i3 * 11 - 5, -58); c.lineTo(i3 * 11, -58 + 16 + (i3 % 2 ? 5 : 0)); c.lineTo(i3 * 11 + 5, -58); c.closePath();
        c.fillStyle = lg(c, 0, -58, 0, -40, ['#EAF8FF', '#9BD3E6', '#4E8AA6']); c.fill(); inkStroke(c, 2.4, INK);
      }
      poly(c, [[-18, -70], [-12, -86], [-5, -74], [0, -90], [5, -74], [12, -86], [18, -70]]); c.fillStyle = lg(c, 0, -90, 0, -70, ['#F2FCFF', '#BFD9E0', '#5E8A9E']); c.fill(); inkStroke(c, 3, INK);
      // 입김 서리
      c.fillStyle = hexA('#EAF8FF', 0.7); [[-26, -40], [27, -45], [-22, -24], [24, -22]].forEach(function (p3) { star(c, p3[0], p3[1], 4, 1.8, 4, t * 2); c.fill(); });
    }
    // 낫 (오른손)
    c.save(); c.translate(52, 2); c.rotate(-0.28 + Math.sin(t * 2) * 0.05);
    c.strokeStyle = BROWN; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 20); c.lineTo(4, -34); c.stroke(); inkStroke(c, 2.2, INK);
    c.beginPath(); c.moveTo(4, -34); c.quadraticCurveTo(34, -44, 42, -14); c.quadraticCurveTo(30, -30, 4, -22); c.closePath();
    c.fillStyle = lg(c, 0, -44, 34, -16, ['#F2F6F6', STEEL, '#5E6E72']); c.fill(); inkStroke(c, 3, INK);
    c.restore();
    // 어깨 위 까마귀
    drawCrow(c, -30, -14, t, { r: 11, shadow: false, flap: Math.sin(t * 3) * 0.3 });
    // 피격 백색 플래시
    if (opts.hurt) {
      c.globalAlpha = clamp(opts.hurt, 0, 1) * 0.65;
      circle(c, 0, -22, 58); c.fillStyle = '#FFF6DC'; c.fill();
      c.globalAlpha = 1;
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  탄 · 장판 · 파티클 · 아이콘
  // ---------------------------------------------------------------------------
  function drawHayBale(c, x, y, ang, r, t) {
    r = r || 12;
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    // 속도 잔상
    c.fillStyle = hexA(GOLD, 0.25); rr(c, -r * 2.6, -r * 0.6, r * 1.8, r * 1.2, r * 0.6); c.fill();
    rr(c, -r * 1.4, -r, r * 2.8, r * 2, r * 0.7);
    c.fillStyle = lg(c, -r, -r, r, r, ['#FFE78A', GOLD, '#A87518']); c.fill(); inkStroke(c, 2.8, INK);
    // 건초 결
    c.save(); rr(c, -r * 1.4, -r, r * 2.8, r * 2, r * 0.7); c.clip(); hatch(c, -r * 1.6, -r, r * 3.2, r * 2, 4.5, BROWN, 1.4, 0.45, false); c.restore();
    // 노끈 2줄
    c.strokeStyle = RED2; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-r * 0.5, -r); c.lineTo(-r * 0.5, r); c.stroke();
    c.beginPath(); c.moveTo(r * 0.5, -r); c.lineTo(r * 0.5, r); c.stroke();
    c.restore();
  }

  function drawScytheShot(c, x, y, ang, r, t) {
    r = r || 13;
    c.save(); c.translate(x, y); c.rotate((ang || 0) + (t || 0) * 4);
    // 낫 바람 — 초승달 블레이드
    c.beginPath(); c.arc(0, 0, r, -0.2, Math.PI + 0.2); c.quadraticCurveTo(0, 0, r, -0.2); c.closePath();
    c.fillStyle = lg(c, -r, -r, r, r, ['#FFF2E0', '#E2503E', RED2]); c.fill(); inkStroke(c, 2.6, INK);
    c.beginPath(); c.arc(0, 0, r * 0.55, 0.1, Math.PI - 0.1); c.strokeStyle = hexA('#FFE27A', 0.85); c.lineWidth = 2; c.stroke();
    c.restore();
  }

  function drawPumpkinBomb(c, x, y, r, t, opts) {
    opts = opts || {}; r = r || 18; t = t || 0;
    var pulse = 0.85 + Math.sin(t * 16) * 0.15;
    c.save(); c.translate(x, y);
    // 호박 몸통
    ellipse(c, 0, 0, r, r * 0.84, 0); c.fillStyle = lg(c, -r, -r, r, r, ['#FFA23E', '#DD7B22', '#8E3F10']); c.fill(); inkStroke(c, 2.8, INK);
    c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-r * 0.4, -r * 0.8); c.quadraticCurveTo(-r * 0.6, 0, -r * 0.4, r * 0.82); c.stroke();
    c.beginPath(); c.moveTo(r * 0.4, -r * 0.8); c.quadraticCurveTo(r * 0.6, 0, r * 0.4, r * 0.82); c.stroke();
    // 잭오랜턴 얼굴
    poly(c, [[-r * 0.5, -r * 0.15], [-r * 0.2, -r * 0.3], [-r * 0.2, 0]]); c.fillStyle = '#2A1208'; c.fill();
    poly(c, [[r * 0.5, -r * 0.15], [r * 0.2, -r * 0.3], [r * 0.2, 0]]); c.fillStyle = '#2A1208'; c.fill();
    c.beginPath(); c.moveTo(-r * 0.4, r * 0.28); c.lineTo(-r * 0.2, r * 0.15); c.lineTo(0, r * 0.3); c.lineTo(r * 0.2, r * 0.15); c.lineTo(r * 0.4, r * 0.28); c.lineTo(r * 0.25, r * 0.5); c.lineTo(-r * 0.25, r * 0.5); c.closePath();
    c.fillStyle = '#2A1208'; c.fill();
    // 심지 스파크
    c.strokeStyle = BROWN; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -r * 0.82); c.quadraticCurveTo(3, -r * 1.25, 7, -r * 1.3); c.stroke();
    star(c, 8, -r * 1.4, 5.4 * pulse, 2 * pulse, 4, t * 8); c.fillStyle = '#FFE27A'; c.fill(); inkStroke(c, 1.6, RED2);
    c.restore();
  }

  function drawTelegraph(c, x, y, r, p, color) {
    p = clamp(p == null ? 0 : p, 0, 1);
    c.save();
    circle(c, x, y, r); c.fillStyle = hexA(color || RED, 0.12 + 0.18 * p); c.fill();
    circle(c, x, y, r); c.save(); c.setLineDash([7, 5]); c.lineDashOffset = p * 28; inkStroke(c, 2.6, color || RED); c.setLineDash([]); c.restore();
    circle(c, x, y, r * p); c.fillStyle = hexA(color || RED, 0.28); c.fill(); inkStroke(c, 1.8, color || RED);
    c.restore();
  }

  function drawHeart(c, x, y, r, on) {
    r = r || 7;
    c.save(); c.translate(x, y); c.scale(r / 8, r / 8);
    c.beginPath(); c.moveTo(0, 7); c.bezierCurveTo(-10, 0, -9, -7, -4, -7); c.quadraticCurveTo(0, -7, 0, -3); c.quadraticCurveTo(0, -7, 4, -7); c.bezierCurveTo(9, -7, 10, 0, 0, 7); c.closePath();
    c.fillStyle = on === false ? hexA(INK, 0.35) : '#D9432F'; c.fill(); inkStroke(c, 2, INK);
    if (on !== false) { c.fillStyle = hexA(WHITE, 0.6); ellipse(c, -3, -3.5, 2, 1.2, -0.5); c.fill(); }
    c.restore();
  }

  function drawCoin(c, x, y, r, t) {
    r = r || 8; t = t || 0;
    c.save(); c.translate(x, y); c.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(t * 3 + x)));
    circle(c, 0, 0, r); c.fillStyle = lg(c, -r, -r, r, r, ['#FFF2B0', GOLD, '#A87518']); c.fill(); inkStroke(c, 2.2, INK);
    circle(c, 0, 0, r * 0.62); c.strokeStyle = hexA(INK, 0.65); c.lineWidth = 1.6; c.stroke();
    txt(c, '$', 0, 0.5, r * 1.05, '#7A4A12', null, 0, 'center');
    c.restore();
  }

  function drawStraw(c, x, y, rot, size, color, alpha) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); if (alpha != null) c.globalAlpha = alpha;
    c.fillStyle = color || GOLD;
    rr(c, -(size || 4) * 1.6, -(size || 4) * 0.28, (size || 4) * 3.2, (size || 4) * 0.56, 1.2); c.fill();
    c.restore();
  }

  function drawFeather(c, x, y, rot, size, alpha) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); if (alpha != null) c.globalAlpha = alpha;
    c.fillStyle = '#2B2520';
    c.beginPath(); c.moveTo(-(size || 5) * 1.4, 0); c.quadraticCurveTo(0, -(size || 5) * 0.7, (size || 5) * 1.4, 0); c.quadraticCurveTo(0, (size || 5) * 0.7, -(size || 5) * 1.4, 0); c.fill();
    c.restore();
  }

  function sparkle(c, x, y, r, color, alpha, t) {
    c.save(); c.translate(x, y); c.globalAlpha = alpha == null ? 1 : alpha;
    var sc = 0.8 + Math.sin((t || 0) * 6 + x) * 0.2;
    star(c, 0, 0, r * sc, r * 0.34 * sc, 4, (t || 0) * 0.8); c.fillStyle = color || '#FFE27A'; c.fill();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  들판 배경 · 포스터 장면 · 허브 · 초상화 · 헛간
  // ---------------------------------------------------------------------------
  var BG_CACHE = {};
  function drawFieldBg(c, stationIdx, t, opts) {
    stationIdx = clamp(stationIdx | 0, 0, 3);
    var st = STATIONS[stationIdx];
    var key = 'field_' + stationIdx;
    var m = BG_CACHE[key];
    if (!m && typeof document !== 'undefined') {
      m = document.createElement('canvas'); m.width = W; m.height = H;
      paintField(m.getContext('2d'), stationIdx);
      BG_CACHE[key] = m;
    }
    if (m) c.drawImage(m, 0, 0); else paintField(c, stationIdx);
    // 시간에 따른 은은한 구름/반짝임 (캐시 밖)
    if (!opts || opts.live !== false) {
      c.save(); c.globalAlpha = 0.35;
      var cx = (t * 8) % (W + 120) - 60;
      cloudBand(c, cx, 42, 58, 10, CREAM, 0.5);
      c.restore();
    }
  }
  function clearBgCache() { BG_CACHE = {}; }

  function paintField(c, idx) {
    var st = STATIONS[idx], g = FIELD.grid;
    // 하늘 (상단 포스터 밴드: HUD 뒤로 보임)
    c.fillStyle = lg(c, 0, 0, 0, 232, [st.sky[0], st.sky[1], st.sky[2]]); c.fillRect(0, 0, W, 232);
    // 빈티지 선셋 밴드
    for (var b = 0; b < 4; b++) { c.fillStyle = hexA(CREAM, 0.12 + b * 0.03); c.fillRect(0, 120 + b * 26, W, 7); }
    // 태양
    posterSun(c, 306, 176, 34, '#FFF2C8', idx === 3 ? '#E9F2F4' : GOLD, idx === 3 ? '#9CC2CE' : AMBER);
    // 구름
    cloudBand(c, 36, 150, 74, 12, CREAM, 0.7); cloudBand(c, 150, 132, 56, 9, CREAM, 0.55);
    // 먼 언덕
    c.beginPath(); c.moveTo(0, 226); c.quadraticCurveTo(70, 178, 150, 212); c.quadraticCurveTo(230, 182, 310, 214); c.quadraticCurveTo(360, 196, W, 216); c.lineTo(W, 240); c.lineTo(0, 240); c.closePath();
    c.fillStyle = st.hill; c.fill(); inkStroke(c, 3, INK);
    c.beginPath(); c.moveTo(0, 236); c.quadraticCurveTo(90, 206, 180, 230); c.quadraticCurveTo(280, 206, W, 232); c.lineTo(W, 250); c.lineTo(0, 250); c.closePath();
    c.fillStyle = st.hill2; c.fill(); inkStroke(c, 2.6, INK);
    // 헛간 (왼쪽)
    drawBarn(c, 38, 206, 0.42, 0);
    // 울타리
    for (var f = 14; f < W; f += 36) {
      rr(c, f, 226, 5, 20, 2); c.fillStyle = '#C99A5A'; c.fill(); inkStroke(c, 2, INK);
    }
    c.strokeStyle = '#C99A5A'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 232); c.lineTo(W, 232); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 234); c.lineTo(W, 234); c.stroke();
    // 밭 흙 (y 240 ~ 800)
    c.fillStyle = st.ground; c.fillRect(0, 240, W, 560);
    // 이랑 (가로 줄) — 우드컷 질감
    for (var y = 248; y < H; y += 26) {
      c.fillStyle = hexA(st.ground2, 0.55); c.fillRect(0, y, W, 12);
      c.strokeStyle = hexA(INK, 0.28); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, y + 12.5); c.lineTo(W, y + 12.5); c.stroke();
      c.save(); c.strokeStyle = hexA(INK, 0.14); c.lineWidth = 1.2;
      c.beginPath();
      for (var xx = 4; xx < W; xx += 12) { c.moveTo(xx, y + 3); c.lineTo(xx + 5, y + 8); }
      c.stroke(); c.restore();
    }
    // 흙 점박이
    c.save(); c.fillStyle = hexA(INK, 0.16);
    for (var i = 0; i < 90; i++) { var px = (i * 97 + 13) % W, py = 250 + (i * 53 + 7) % 540; c.beginPath(); c.arc(px, py, 1.3, 0, TAU); c.fill(); }
    c.restore();
    // 가장자리 밀/풀 실루엣 (좌우)
    c.save(); c.globalAlpha = 0.85;
    for (var s2 = 0; s2 < 8; s2++) {
      wheatStalk(c, 10, 300 + s2 * 62, 22, 0, 0.3, idx === 3 ? '#7E9EA8' : '#8A5A1C');
      wheatStalk(c, 380, 330 + s2 * 58, 22, 0, -0.3, idx === 3 ? '#7E9EA8' : '#8A5A1C');
    }
    c.restore();
    // 상단 보스 발판(나무 울타리 원) — 허수아비가 서 있는 자리
    ellipse(c, FIELD.bossX, FIELD.bossY + 58, 76, 18, 0); c.fillStyle = hexA(INK, 0.22); c.fill();
    ellipse(c, FIELD.bossX, FIELD.bossY + 60, 72, 15, 0); c.fillStyle = hexA(st.hill, 0.55); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.6));
    // 액자 테두리 (우드컷 프레임)
    c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(2.5, 2.5, W - 5, H - 5);
    c.strokeStyle = hexA(GOLD, 0.55); c.lineWidth = 2; c.strokeRect(8, 8, W - 16, H - 16);
  }

  function drawStationBg(c, stationIdx, w, h, t, opts) {
    stationIdx = clamp(stationIdx | 0, 0, 3);
    var st = STATIONS[stationIdx];
    w = w || 330; h = h || 220;
    c.save();
    c.beginPath(); c.rect(0, 0, w, h); c.clip();
    // 하늘
    c.fillStyle = lg(c, 0, 0, 0, h, [st.sky[0], st.sky[1], st.sky[2]]); c.fillRect(0, 0, w, h);
    // 태양
    posterSun(c, w * 0.74, h * 0.36, h * 0.21, '#FFF2C8', stationIdx === 3 ? '#E9F2F4' : GOLD, stationIdx === 3 ? '#9CC2CE' : AMBER);
    cloudBand(c, w * 0.06, h * 0.22, w * 0.26, h * 0.06, CREAM, 0.75);
    // 언덕
    c.beginPath(); c.moveTo(0, h * 0.72); c.quadraticCurveTo(w * 0.25, h * 0.5, w * 0.5, h * 0.68); c.quadraticCurveTo(w * 0.78, h * 0.48, w, h * 0.64); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
    c.fillStyle = st.hill; c.fill(); inkStroke(c, 3, INK);
    // 밭
    c.fillStyle = st.ground; c.fillRect(0, h * 0.72, w, h * 0.28);
    for (var i = 0; i < 4; i++) { c.fillStyle = hexA(st.ground2, 0.6); c.fillRect(0, h * 0.74 + i * h * 0.07, w, h * 0.03); }
    // 헛간
    drawBarn(c, w * 0.16, h * 0.66, h / 300, 0);
    // 계절 작물 3종 줄
    var crops = CROPS.filter(function (k) { return k.field === stationIdx; });
    for (var r = 0; r < 2; r++) for (var q = 0; q < 6; q++) {
      var k = crops[(q + r) % crops.length];
      drawCrop(c, k.id, w * (0.1 + q * 0.16), h * (0.82 + r * 0.1), h * 0.075, t || 0, { sway: 0.05 });
    }
    // 보스 실루엣 (오른쪽)
    c.save(); c.globalAlpha = 0.9;
    drawBoss(c, st.bossId, w * 0.82, h * 0.55, h * 0.14, t || 0, {});
    c.restore();
    // 테두리
    c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
    c.restore();
  }

  function drawBarn(c, x, y, s, t) {
    s = s || 1;
    c.save(); c.translate(x, y); c.scale(s, s);
    // 본체
    rr(c, -42, -40, 84, 44, 3); c.fillStyle = lg(c, -42, -40, 42, 4, ['#D9432F', RED, RED2]); c.fill(); inkStroke(c, 3.2, INK);
    // 지붕
    poly(c, [[-50, -40], [0, -74], [50, -40]]); c.fillStyle = '#3A2A20'; c.fill(); inkStroke(c, 3.2, INK);
    // 지붕 널
    c.strokeStyle = hexA(CREAM, 0.35); c.lineWidth = 2;
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 10, -68 + Math.abs(i) * 10); c.lineTo(i * 14, -42); c.stroke(); }
    // 헛간 문 (X자)
    rr(c, -16, -32, 32, 34, 2); c.fillStyle = '#F2E0B8'; c.fill(); inkStroke(c, 2.6, INK);
    c.strokeStyle = RED2; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(-16, -32); c.lineTo(16, 2); c.moveTo(16, -32); c.lineTo(-16, 2); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-16, -32, 32, 34);
    // 다락 창
    poly(c, [[-8, -46], [0, -58], [8, -46]]); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.2, INK);
    // 수평 널
    c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1.4;
    for (var ly = -34; ly < 0; ly += 10) { c.beginPath(); c.moveTo(-41, ly); c.lineTo(-18, ly); c.moveTo(18, ly); c.lineTo(41, ly); c.stroke(); }
    c.restore();
  }

  function drawTitleScene(c, w, h, t) {
    w = w || W; h = h || H; t = t || 0;
    c.save();
    // 하늘
    c.fillStyle = lg(c, 0, 0, 0, h, ['#2A1B3D', '#6E2428', '#C9572A', '#EE9A4E', '#F7D08A']); c.fillRect(0, 0, w, h);
    // 선셋 밴드
    for (var b = 0; b < 6; b++) { c.fillStyle = hexA(CREAM, 0.05 + b * 0.02); c.fillRect(0, h * 0.2 + b * h * 0.045, w, h * 0.014); }
    // 구름
    cloudBand(c, w * 0.06, h * 0.2, w * 0.3, 14, CREAM, 0.5);
    cloudBand(c, w * 0.58, h * 0.14, w * 0.24, 11, CREAM, 0.4);
    // 거대한 선셋 태양
    posterSun(c, w * 0.5, h * 0.44, w * 0.33, '#FFF2C8', GOLD, AMBER);
    sunburst(c, w * 0.5, h * 0.44, w * 0.6, 28, hexA(GOLD, 0.1), hexA(GOLD, 0));
    // 까마귀 떼
    for (var i = 0; i < 5; i++) {
      var cx = w * (0.12 + i * 0.19) + Math.sin(t * 0.6 + i) * 8, cy = h * (0.2 + (i % 2) * 0.07) + Math.sin(t * 2 + i) * 5;
      drawCrow(c, cx, cy, t + i, { r: 11, shadow: false, alpha: 0.85 });
    }
    // 먼 언덕
    c.beginPath(); c.moveTo(0, h * 0.62); c.quadraticCurveTo(w * 0.2, h * 0.54, w * 0.42, h * 0.61); c.quadraticCurveTo(w * 0.7, h * 0.53, w, h * 0.6); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
    c.fillStyle = '#4A3A1E'; c.fill(); inkStroke(c, 3.4, INK);
    // 황금 밀밭 (물결)
    c.fillStyle = lg(c, 0, h * 0.6, 0, h, ['#D99A2E', '#B8731C', '#6E3F12']); c.fillRect(0, h * 0.62, w, h * 0.38);
    for (var r = 0; r < 5; r++) {
      var yy = h * (0.66 + r * 0.065);
      c.strokeStyle = hexA(INK, 0.3); c.lineWidth = 2;
      c.beginPath();
      for (var x = 0; x <= w; x += 12) { var wy = yy + Math.sin(x * 0.03 + t * 1.2 + r) * 5; if (x === 0) c.moveTo(x, wy); else c.lineTo(x, wy); }
      c.stroke();
    }
    // 헛간
    drawBarn(c, w * 0.2, h * 0.63, w / 390 * 1.15, t);
    // 허수아비 실루엣 (오른쪽)
    c.save(); c.globalAlpha = 0.92;
    drawBoss(c, 'goldias', w * 0.8, h * 0.5, w * 0.085, t, { phase: 2 });
    c.restore();
    // 트랙터 (중심 오른쪽 아래)
    c.save();
    drawTractor(c, w * 0.54, h * 0.73, -0.22 + Math.sin(t * 0.8) * 0.02, t, { r: w * 0.17, boost: true });
    c.restore();
    // 앞쪽 밀 이삭 프레임
    for (var k = 0; k < 7; k++) {
      wheatStalk(c, w * (0.04 + k * 0.155), h * 0.99, h * 0.2, t, (k % 2 ? 0.14 : -0.14), '#C7942A');
    }
    // 먼지 연기 (트랙터 뒤)
    c.save(); c.globalAlpha = 0.45;
    for (var p = 0; p < 4; p++) { circle(c, w * 0.42 - p * 14, h * 0.76 - p * 7 + Math.sin(t * 3 + p) * 3, 12 - p * 2); c.fillStyle = CREAM; c.fill(); }
    c.restore();
    // 포스터 테두리
    c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
    c.strokeStyle = hexA(GOLD, 0.7); c.lineWidth = 2.4; c.strokeRect(11, 11, w - 22, h - 22);
    // 모서리 별 장식
    [[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]].forEach(function (p) { star(c, p[0], p[1], 9, 3.8, 4, 0); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK); });
    c.restore();
  }

  function drawHubScene(c, w, h, t) {
    w = w || 284; h = h || 168; t = t || 0;
    c.save();
    c.beginPath(); c.rect(0, 0, w, h); c.clip();
    c.fillStyle = lg(c, 0, 0, 0, h, ['#6E2428', '#C9572A', '#EE9A4E', '#F7D08A']); c.fillRect(0, 0, w, h);
    posterSun(c, w * 0.72, h * 0.4, h * 0.24, '#FFF2C8', GOLD, AMBER);
    c.beginPath(); c.moveTo(0, h * 0.62); c.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.62); c.quadraticCurveTo(w * 0.82, h * 0.54, w, h * 0.6); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
    c.fillStyle = '#7A5A22'; c.fill(); inkStroke(c, 3, INK);
    c.fillStyle = lg(c, 0, h * 0.6, 0, h, ['#D99A2E', '#8A5A1C']); c.fillRect(0, h * 0.64, w, h * 0.36);
    for (var i = 0; i < 3; i++) { c.strokeStyle = hexA(INK, 0.28); c.lineWidth = 2; c.beginPath(); c.moveTo(0, h * (0.72 + i * 0.09)); c.lineTo(w, h * (0.72 + i * 0.09)); c.stroke(); }
    drawBarn(c, w * 0.22, h * 0.62, h / 330, t);
    drawTractor(c, w * 0.55, h * 0.76, -0.18, t, { r: h * 0.17, boost: false });
    for (var k = 0; k < 5; k++) wheatStalk(c, w * (0.08 + k * 0.21), h * 1.0, h * 0.3, t, k % 2 ? 0.12 : -0.12, '#C7942A');
    c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
    c.restore();
  }

  function drawPortrait(c, who, x, y, size, t) {
    x = x || 0; y = y || 0; size = size || 96; t = t || 0;
    var s = size / 96;
    c.save(); c.translate(x, y); c.scale(s, s);
    // 배경 원형 포스터
    circle(c, 48, 48, 46); c.fillStyle = lg(c, 0, 0, 96, 96, ['#F7D08A', '#DD7B22', '#8A1F12']); c.fill();
    c.save(); circle(c, 48, 48, 46); c.clip(); dots(c, 2, 2, 92, 92, 6, CREAM, 0.25, 1.3); c.restore();
    circle(c, 48, 48, 46); inkStroke(c, 3.4, INK);
    var b = BOSS_MAP[who];
    if (b) {
      // 보스 초상: 허수아비 상반신
      c.save(); circle(c, 48, 48, 43); c.clip();
      drawBoss(c, who, 48, 86, 40, t, { });
      c.restore();
    } else if (who === 'hawk') {
      c.save(); circle(c, 48, 48, 43); c.clip();
      drawDrone(c, 48, 52, t, { r: 26 });
      c.restore();
    } else {
      // 추수꾼 한결 — 밀짚모자 청년
      c.save(); circle(c, 48, 48, 43); c.clip();
      // 어깨 (붉은 셔츠)
      c.beginPath(); c.moveTo(8, 96); c.quadraticCurveTo(16, 64, 48, 62); c.quadraticCurveTo(80, 64, 88, 96); c.closePath();
      c.fillStyle = lg(c, 0, 60, 0, 96, ['#D9432F', RED2]); c.fill(); inkStroke(c, 3.2, INK);
      // 멜빵
      c.strokeStyle = '#C99A5A'; c.lineWidth = 5; c.beginPath(); c.moveTo(32, 64); c.lineTo(30, 96); c.moveTo(64, 64); c.lineTo(66, 96); c.stroke();
      // 목
      rr(c, 40, 54, 16, 14, 5); c.fillStyle = '#D9A46A'; c.fill(); inkStroke(c, 2.6, INK);
      // 얼굴
      circle(c, 48, 44, 19); c.fillStyle = lg(c, 36, 28, 62, 62, ['#F2C88E', '#D9A46A', '#A8753E']); c.fill(); inkStroke(c, 3.2, INK);
      // 머리카락
      c.beginPath(); c.moveTo(29, 40); c.quadraticCurveTo(30, 22, 48, 22); c.quadraticCurveTo(66, 22, 67, 40); c.quadraticCurveTo(56, 30, 48, 32); c.quadraticCurveTo(38, 30, 29, 40); c.closePath();
      c.fillStyle = '#3A2416'; c.fill(); inkStroke(c, 2.6, INK);
      // 눈·눈썹·미소
      circle(c, 41, 44, 2.4); c.fillStyle = INK; c.fill(); circle(c, 55, 44, 2.4); c.fillStyle = INK; c.fill();
      c.strokeStyle = INK; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(36, 38); c.lineTo(44, 40); c.moveTo(60, 38); c.lineTo(52, 40); c.stroke();
      c.beginPath(); c.moveTo(42, 53); c.quadraticCurveTo(48, 58, 55, 53); c.stroke();
      c.fillStyle = hexA('#E2503E', 0.35); circle(c, 37, 50, 3); c.fill(); circle(c, 59, 50, 3); c.fill();
      // 밀짚모자
      c.beginPath(); c.moveTo(18, 30); c.quadraticCurveTo(48, 12, 78, 30); c.quadraticCurveTo(62, 34, 48, 31); c.quadraticCurveTo(34, 34, 18, 30); c.closePath();
      c.fillStyle = lg(c, 0, 14, 0, 34, ['#FFE27A', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3.2, INK);
      c.beginPath(); c.moveTo(32, 27); c.quadraticCurveTo(34, 8, 48, 7); c.quadraticCurveTo(62, 8, 64, 27); c.quadraticCurveTo(48, 20, 32, 27); c.closePath();
      c.fillStyle = lg(c, 0, 8, 0, 28, ['#FFF2B0', '#E9C26A']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.moveTo(32, 25); c.quadraticCurveTo(48, 18, 64, 25); c.stroke();
      c.restore();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  API 내보내기
  // ---------------------------------------------------------------------------
  var API = {
    W: W, H: H, INK: INK, FONT: FONT, SERIF: SERIF,
    PAL: { CREAM: CREAM, PAPER: PAPER, GOLD: GOLD, AMBER: AMBER, RED: RED, RED2: RED2, BROWN: BROWN, BROWN2: BROWN2, GREEN: GREEN, DGREEN: DGREEN, SKY: SKY, PURPLE: PURPLE, PINK: PINK, WHITE: WHITE, TEAL: TEAL, STEEL: STEEL, FROST: FROST },
    CROP_ORDER: CROP_ORDER, CROPS: CROPS, CROP_LIST: CROP_LIST,
    UPGRADES: UPGRADES, BOSSES: BOSSES, STATIONS: STATIONS, FIELD: FIELD,
    cropById: function (id) { return CROP_MAP[id] || CROPS[0]; },
    bossById: function (id) { return BOSS_MAP[id] || BOSSES[0]; },
    stationById: function (id) { return STATION_MAP[id] || STATIONS[0]; },
    upgradeById: function (id) { return UPGRADE_MAP[id] || UPGRADES[0]; },
    cropsOfField: function (fieldIdx) { return CROPS.filter(function (k) { return k.field === fieldIdx; }); },
    drawCrop: drawCrop, drawCropBadge: drawCropBadge,
    drawTractor: drawTractor, drawDrone: drawDrone, drawCrow: drawCrow, drawBoss: drawBoss,
    drawHayBale: drawHayBale, drawScytheShot: drawScytheShot, drawPumpkinBomb: drawPumpkinBomb,
    drawHeart: drawHeart, drawCoin: drawCoin, drawStraw: drawStraw, drawFeather: drawFeather, sparkle: sparkle,
    drawFieldBg: drawFieldBg, drawBackground: drawFieldBg, clearBgCache: clearBgCache, drawStationBg: drawStationBg,
    drawTitleScene: drawTitleScene, drawHubScene: drawHubScene, drawPortrait: drawPortrait,
    drawTelegraph: drawTelegraph, drawBarn: drawBarn
  };
  API.fns = ['drawCrop', 'drawCropBadge', 'drawTractor', 'drawDrone', 'drawCrow', 'drawBoss', 'drawHayBale', 'drawScytheShot', 'drawPumpkinBomb', 'drawHeart', 'drawCoin', 'drawStraw', 'drawFeather', 'sparkle', 'drawFieldBg', 'drawStationBg', 'drawTitleScene', 'drawHubScene', 'drawPortrait', 'drawTelegraph', 'drawBarn'];
  return API;
})();


  /* ==========================================================================
   *  [021] 하베스트 블레이드 ULTRA v2.0 확장 코드 아트 — V2
   *  「마지막 추수의 일지 — 네 계절의 씨앗과 황금 들녘의 맹세」
   *   · 아메리칸 우드컷(목판화) × 양피지 농장 일지 × 만화 컷 연출
   *   · Portraits  — 초상화 8인(+일지) × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
   *   · StoryBg    — 10시퀀스 양피지 배경 + 계절 워시·입자·워터마크
   *   · Comic      — 우드컷 만화 컷 패널(계절 풍경 + 화자 피규어/보스 + 캡션 + 의성어 스탬프)
   *   · FX         — 만화 임팩트 프레임 · 의성어 컷인 · 우드컷 그레인
   *   · Scenes     — 타이틀 v2 · 진엔딩 「마지막 추수의 일지」 카드
   *   · PaletteFX  — 필터 6종: none · neon · sepia · mono · ink · sunset
   *  v1.0 모듈(harvest-blade-sprites.js)은 그대로 보존(덮어쓰기 금지).
   * ======================================================================== */
  var V2 = (function () {
    'use strict';
    var TAU = Math.PI * 2;
    var INK = '#1A120B', CREAM = '#F5E6C4', PAPER = '#EFE0C2';
    var GOLD = '#F0B33B', AMBER = '#DD7B22', RED = '#B83220', RED2 = '#7E1B10';
    var BROWN = '#6E4A26', GREEN = '#4F8A3B', GREENS = '#7FAE4A', TEAL = '#3F7B7B';
    var WHITE = '#FFF8E8';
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
    function sunburst(c, cx, cy, r, n, colorA, colorB, rot) {
      c.save(); c.translate(cx, cy); c.rotate(rot || 0);
      for (var i = 0; i < n; i++) {
        var a0 = i * TAU / n, a1 = a0 + TAU / n / 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * r, Math.sin(a0) * r); c.lineTo(Math.cos(a1) * r, Math.sin(a1) * r); c.closePath();
        c.fillStyle = i % 2 ? colorA : colorB; c.fill();
      }
      c.restore();
    }
    function wheatStalk(c, x, y, h, t, lean, color) {
      var sw = Math.sin((t || 0) * 1.6 + x * 0.03) * 0.05 + (lean || 0);
      c.save(); c.translate(x, y); c.rotate(sw);
      c.strokeStyle = color || '#8A5A1C'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(2, -h * 0.5, 0, -h); c.stroke();
      c.fillStyle = color || GOLD;
      for (var i = 0; i < 6; i++) {
        var yy = -h + i * h * 0.085 + 4, ww = 4.2 - i * 0.25;
        ellipse(c, -ww * 0.8, yy + 2, ww, ww * 0.62, -0.6); c.fill();
        ellipse(c, ww * 0.8, yy + 2, ww, ww * 0.62, 0.6); c.fill();
      }
      ellipse(c, 0, -h - 3, 2.4, 5.4, 0); c.fill();
      c.restore();
    }
    function posterSun(c, x, y, r, c1, c2, c3) {
      var g = rg(c, x, y, r * 0.1, x, y, r, [c1 || '#FFF0B8', c2 || GOLD, c3 || AMBER]);
      circle(c, x, y, r); c.fillStyle = g; c.fill();
      c.save(); circle(c, x, y, r); c.clip();
      c.strokeStyle = hexA(INK, 0.9); c.lineWidth = 2.6;
      for (var i = 0; i < 5; i++) { var yy = y + r * 0.18 + i * r * 0.19; c.beginPath(); c.moveTo(x - r, yy); c.lineTo(x + r, yy); c.stroke(); }
      c.restore();
      circle(c, x, y, r); inkStroke(c, 3, INK);
    }
    function cloudBand(c, x, y, w, h, color, alpha) {
      c.save(); c.globalAlpha = alpha == null ? 0.8 : alpha; c.fillStyle = color || CREAM;
      rr(c, x, y, w, h, h / 2); c.fill();
      rr(c, x + w * 0.18, y - h * 0.55, w * 0.4, h * 0.9, h / 2); c.fill();
      rr(c, x + w * 0.5, y - h * 0.3, w * 0.3, h * 0.7, h / 2); c.fill();
      c.restore();
    }
    function sparkle(c, x, y, r, color, alpha, t) {
      c.save(); c.translate(x, y); c.globalAlpha = alpha == null ? 1 : alpha;
      var sc = 0.8 + Math.sin((t || 0) * 6 + x) * 0.2;
      star(c, 0, 0, r * sc, r * 0.34 * sc, 4, (t || 0) * 0.8); c.fillStyle = color || '#FFE27A'; c.fill();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  인물 · 감정 데이터
    // -------------------------------------------------------------------------
    var WHO = [
      { id: 'han',      name: '추수꾼 한결',        tag: '폭풍 추수대의 콤바인 기수',      col: '#D9432F' },
      { id: 'hawk',     name: '스카이 호크',       tag: '자동 드론 · 하늘의 눈',          col: '#3F7B7B' },
      { id: 'bori',     name: '일지지기 보리 할매', tag: '계곡의 농장 일지 기록자',       col: '#8A5A1C' },
      { id: 'aure',     name: '황금 이삭 아우레',   tag: '네 계절 씨앗의 정령',           col: '#E6A81E' },
      { id: 'sprout',   name: '새싹 허수아비 스프라우트', tag: '봄밭의 새싹 폭군',         col: '#6FA64B' },
      { id: 'solaria',  name: '해바라기 여왕 솔라리아', tag: '언덕 위의 타오르는 여왕',     col: '#E6A81E' },
      { id: 'goldias',  name: '황금 허수아비 골디아스', tag: '황금 들녘의 수확귀',          col: '#D9A62E' },
      { id: 'frost',    name: '서리 수확자 프로스트', tag: '겨울 온실의 얼음 사신',        col: '#8FB6C4' },
      { id: 'narrator', name: '농장 일지',         tag: '이야기꾼 · 낡은 양피지',         col: '#C9A46B' }
    ];
    var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
    var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '장쾌', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };
    var WHO_MAP = {};
    (function () { for (var i = 0; i < WHO.length; i++) WHO_MAP[WHO[i].id] = WHO[i]; })();

    var STORY_META = {
      prologue:   { season: -1, label: '잿빛 계곡 · 프롤로그' },
      spring_in:  { season: 0,  label: '봄의 일지 · 제1들판' },
      spring_out: { season: 0,  label: '봄의 일지 · 씨앗 회수', bright: true },
      summer_in:  { season: 1,  label: '여름의 일지 · 제2들판' },
      summer_out: { season: 1,  label: '여름의 일지 · 씨앗 회수', bright: true },
      autumn_in:  { season: 2,  label: '가을의 일지 · 제3들판' },
      autumn_out: { season: 2,  label: '가을의 일지 · 씨앗 회수', bright: true },
      winter_in:  { season: 3,  label: '겨울의 일지 · 제4들판' },
      winter_out: { season: 3,  label: '겨울의 일지 · 씨앗 회수', bright: true },
      true_end:   { season: 2,  label: '마지막 일지 · 황금 들녘의 맹세', bright: true, gold: true }
    };
    var STORY_BG_KEYS = ['prologue', 'spring_in', 'spring_out', 'summer_in', 'summer_out', 'autumn_in', 'autumn_out', 'winter_in', 'winter_out', 'true_end'];

    var CACHE = {};
    function clearCache() { CACHE = {}; }

    // -------------------------------------------------------------------------
    //  양피지 · 그레인 캐시
    // -------------------------------------------------------------------------
    function makePaper(w, h) {
      var k = 'paper_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var c = cv.getContext('2d');
      c.fillStyle = lg(c, 0, 0, w, h, ['#F7E9C8', '#EFDDB6', '#E3CBA0']); c.fillRect(0, 0, w, h);
      var i, x, y;
      for (i = 0; i < 280; i++) { x = (i * 137 + 29) % w; y = (i * 89 + 17) % h; c.fillStyle = hexA('#6E4A26', 0.05 + (i % 5) * 0.012); c.beginPath(); c.arc(x, y, 1 + (i % 3), 0, TAU); c.fill(); }
      c.strokeStyle = hexA('#6E4A26', 0.08); c.lineWidth = 1;
      for (i = 0; i < 80; i++) { x = (i * 97 + 13) % w; y = (i * 53 + 7) % h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 18 + (i % 14), y + ((i % 3) - 1) * 3); c.stroke(); }
      var g = rg(c, w / 2, h / 2, w * 0.34, w / 2, h / 2, w * 0.86, [hexA('#6E4A26', 0), hexA('#6E4A26', 0.2)]);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function makeGrain(w, h) {
      var k = 'grain_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d');
      hatch(c, 0, 0, w, h, 11, INK, 1.1, 0.05, true);
      for (var i = 0; i < 280; i++) { var x = (i * 89 + 7) % w, y = (i * 53 + 11) % h; c.fillStyle = hexA(INK, 0.06); c.fillRect(x, y, 1.6, 1.6); }
      var vg = c.createRadialGradient(w / 2, h / 2, h * 0.36, w / 2, h / 2, w * 0.78);
      vg.addColorStop(0, hexA(INK, 0)); vg.addColorStop(1, hexA(INK, 0.3));
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function drawGrain(c, w, h) {
      w = w || 390; h = h || 800;
      var g = makeGrain(390, 800); if (!g) return;
      c.save(); c.drawImage(g, 0, 0, 390, 800, 0, 0, w, h); c.restore();
    }

    // -------------------------------------------------------------------------
    //  표정 오버레이 (96×96 좌표계)
    // -------------------------------------------------------------------------
    function emoFace(c, emo, cx, eyeY, dx, mouthY, mw, skin) {
      if (skin) {
        c.save(); c.fillStyle = skin;
        ellipse(c, cx, eyeY - 0.5, dx + 6, 6.8, 0); c.fill();
        ellipse(c, cx, mouthY + 0.5, mw * 0.95, 4.3, 0); c.fill();
        c.restore();
      }
      c.save(); c.strokeStyle = INK; c.fillStyle = INK; c.lineCap = 'round'; c.lineJoin = 'round';
      var L = cx - dx, R = cx + dx;
      // 눈썹
      c.lineWidth = 2.2;
      if (emo === 'angry' || emo === 'resolve') {
        c.beginPath(); c.moveTo(L - 3.6, eyeY - 7.2); c.lineTo(L + 3.2, eyeY - 4.2); c.moveTo(R + 3.6, eyeY - 7.2); c.lineTo(R - 3.2, eyeY - 4.2); c.stroke();
      } else if (emo === 'shock') {
        c.beginPath(); c.moveTo(L - 3.2, eyeY - 8.2); c.lineTo(L + 3, eyeY - 9.2); c.moveTo(R + 3.2, eyeY - 8.2); c.lineTo(R - 3, eyeY - 9.2); c.stroke();
      } else if (emo === 'sad' || emo === 'tear') {
        c.beginPath(); c.moveTo(L - 3.4, eyeY - 5.2); c.lineTo(L + 3.2, eyeY - 6.8); c.moveTo(R + 3.4, eyeY - 5.2); c.lineTo(R - 3.2, eyeY - 6.8); c.stroke();
      } else {
        c.beginPath(); c.moveTo(L - 3.2, eyeY - 6.2); c.lineTo(L + 3, eyeY - 6.8); c.moveTo(R + 3.2, eyeY - 6.2); c.lineTo(R - 3, eyeY - 6.8); c.stroke();
      }
      // 눈
      if (emo === 'laugh' || emo === 'smile') {
        c.lineWidth = 2.2;
        c.beginPath(); c.arc(L, eyeY + 1.4, 2.8, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1.4, 2.8, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      } else if (emo === 'shock') {
        circle(c, L, eyeY, 3.3); c.fillStyle = WHITE; c.fill(); inkStroke(c, 1.7, INK);
        circle(c, R, eyeY, 3.3); c.fillStyle = WHITE; c.fill(); inkStroke(c, 1.7, INK);
        circle(c, L, eyeY, 1.1); c.fillStyle = INK; c.fill(); circle(c, R, eyeY, 1.1); c.fillStyle = INK; c.fill();
      } else if (emo === 'angry' || emo === 'resolve') {
        ellipse(c, L, eyeY, 2.5, 1.7, 0); c.fillStyle = INK; c.fill();
        ellipse(c, R, eyeY, 2.5, 1.7, 0); c.fillStyle = INK; c.fill();
        if (emo === 'resolve') { circle(c, L - 0.8, eyeY - 0.6, 0.7); c.fillStyle = '#FFF2B0'; c.fill(); circle(c, R - 0.8, eyeY - 0.6, 0.7); c.fillStyle = '#FFF2B0'; c.fill(); }
      } else if (emo === 'sad' || emo === 'tear') {
        circle(c, L, eyeY + 0.6, 2.2); c.fillStyle = INK; c.fill(); circle(c, R, eyeY + 0.6, 2.2); c.fillStyle = INK; c.fill();
        c.lineWidth = 1.5; c.beginPath(); c.moveTo(L - 3, eyeY + 0.2); c.lineTo(L + 2.6, eyeY + 0.2); c.moveTo(R - 2.6, eyeY + 0.2); c.lineTo(R + 3, eyeY + 0.2); c.stroke();
      } else {
        circle(c, L, eyeY, 2.3); c.fillStyle = INK; c.fill(); circle(c, R, eyeY, 2.3); c.fillStyle = INK; c.fill();
      }
      // 입
      c.lineWidth = 2.1;
      if (emo === 'laugh') {
        c.beginPath(); c.moveTo(cx - mw * 0.75, mouthY - 1.4); c.quadraticCurveTo(cx, mouthY + mw * 1.0, cx + mw * 0.75, mouthY - 1.4); c.closePath(); c.fillStyle = '#5A2414'; c.fill(); inkStroke(c, 1.9, INK);
        c.fillStyle = '#F5E6C4'; c.beginPath(); c.moveTo(cx - mw * 0.42, mouthY + 0.2); c.quadraticCurveTo(cx, mouthY + 1.6, cx + mw * 0.42, mouthY + 0.2); c.lineTo(cx + mw * 0.34, mouthY + 1.6); c.quadraticCurveTo(cx, mouthY + 2.6, cx - mw * 0.34, mouthY + 1.6); c.closePath(); c.fill();
      } else if (emo === 'smile') {
        c.beginPath(); c.moveTo(cx - mw * 0.6, mouthY - 0.6); c.quadraticCurveTo(cx, mouthY + 4.2, cx + mw * 0.6, mouthY - 0.6); c.stroke();
      } else if (emo === 'angry') {
        c.beginPath(); c.moveTo(cx - mw * 0.7, mouthY + 2.4); c.lineTo(cx - mw * 0.32, mouthY - 0.8); c.lineTo(cx, mouthY + 1.8); c.lineTo(cx + mw * 0.32, mouthY - 0.8); c.lineTo(cx + mw * 0.7, mouthY + 2.4); c.stroke();
      } else if (emo === 'shock') {
        ellipse(c, cx, mouthY + 1, mw * 0.36, mw * 0.46, 0); c.fillStyle = '#4A1C10'; c.fill(); inkStroke(c, 1.8, INK);
      } else if (emo === 'sad') {
        c.beginPath(); c.moveTo(cx - mw * 0.55, mouthY + 2.8); c.quadraticCurveTo(cx, mouthY - 2.6, cx + mw * 0.55, mouthY + 2.8); c.stroke();
      } else if (emo === 'tear') {
        c.beginPath(); c.moveTo(cx - mw * 0.6, mouthY + 1.6); c.quadraticCurveTo(cx - mw * 0.3, mouthY - 1.2, cx, mouthY + 1.2); c.quadraticCurveTo(cx + mw * 0.3, mouthY + 3.2, cx + mw * 0.6, mouthY + 0.4); c.stroke();
      } else if (emo === 'resolve') {
        c.beginPath(); c.moveTo(cx - mw * 0.55, mouthY + 1.4); c.lineTo(cx + mw * 0.55, mouthY + 1.4); c.moveTo(cx + mw * 0.55, mouthY + 1.4); c.lineTo(cx + mw * 0.72, mouthY - 0.6); c.stroke();
      } else {
        c.beginPath(); c.moveTo(cx - mw * 0.42, mouthY + 0.6); c.quadraticCurveTo(cx, mouthY + 2.4, cx + mw * 0.42, mouthY + 0.6); c.stroke();
      }
      c.restore();
      // 감정 이펙트
      c.save();
      if (emo === 'smile') {
        c.fillStyle = hexA('#E2503E', 0.32); circle(c, cx - dx - 7, eyeY + 5, 3); c.fill(); circle(c, cx + dx + 7, eyeY + 5, 3); c.fill();
      } else if (emo === 'laugh') {
        c.fillStyle = hexA('#E2503E', 0.32); circle(c, cx - dx - 7, eyeY + 5, 3); c.fill(); circle(c, cx + dx + 7, eyeY + 5, 3); c.fill();
        sparkle(c, cx - 22, eyeY - 14, 5, '#FFF2B0', 0.95, 0); sparkle(c, cx + 22, eyeY - 16, 4, '#FFE27A', 0.9, 0.5);
      } else if (emo === 'angry') {
        c.strokeStyle = '#E2503E'; c.lineWidth = 2.4; c.lineCap = 'round';
        var vx = cx + 22, vy = eyeY - 12;
        c.beginPath(); c.moveTo(vx - 4, vy - 4); c.quadraticCurveTo(vx, vy, vx + 4, vy - 4); c.moveTo(vx - 4, vy + 4); c.quadraticCurveTo(vx, vy, vx + 4, vy + 4); c.stroke();
        c.fillStyle = hexA('#E2503E', 0.5); circle(c, cx - 24, eyeY - 8, 3.5); c.fill(); circle(c, cx - 28, eyeY - 1, 2.4); c.fill();
      } else if (emo === 'shock') {
        c.fillStyle = '#6FB6E8'; c.beginPath(); c.moveTo(cx + 20, eyeY - 16); c.quadraticCurveTo(cx + 24, eyeY - 8, cx + 20, eyeY - 6); c.quadraticCurveTo(cx + 16, eyeY - 8, cx + 20, eyeY - 16); c.closePath(); c.fill(); inkStroke(c, 1.3, INK);
        c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx - 26, eyeY - 18); c.lineTo(cx - 30, eyeY - 22); c.moveTo(cx - 21, eyeY - 20); c.lineTo(cx - 22, eyeY - 26); c.stroke();
      } else if (emo === 'sad') {
        c.strokeStyle = hexA('#3F7B9E', 0.55); c.lineWidth = 2; c.lineCap = 'round';
        for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(cx - 12 + i * 8, eyeY - 20); c.lineTo(cx - 12 + i * 8, eyeY - 13); c.stroke(); }
      } else if (emo === 'tear') {
        c.fillStyle = '#6FB6E8';
        [cx - dx, cx + dx].forEach(function (tx) {
          c.beginPath(); c.moveTo(tx, eyeY + 3); c.quadraticCurveTo(tx + 3.4, eyeY + 9, tx, eyeY + 11); c.quadraticCurveTo(tx - 3.4, eyeY + 9, tx, eyeY + 3); c.closePath(); c.fill();
          c.beginPath(); c.moveTo(tx, eyeY + 14); c.quadraticCurveTo(tx + 2.6, eyeY + 18, tx, eyeY + 19.5); c.quadraticCurveTo(tx - 2.6, eyeY + 18, tx, eyeY + 14); c.closePath(); c.fill();
        });
      } else if (emo === 'resolve') {
        sparkle(c, cx + 22, eyeY - 12, 6, '#FFE27A', 0.95, 0); sparkle(c, cx - 24, eyeY - 10, 4, '#FFF2B0', 0.9, 0.4);
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  인물 피규어 (만화 컷 패널용 · 96~110 단위)
    // -------------------------------------------------------------------------
    function drawHanFig(c, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s, s);
      var bob = Math.sin((t || 0) * 2) * 1.2;
      ellipse(c, 0, 2, 26, 6, 0); c.fillStyle = hexA(INK, 0.25); c.fill();
      rr(c, -13, -34, 11, 34, 4); c.fillStyle = '#2F4A6E'; c.fill(); inkStroke(c, 3, INK);
      rr(c, 2, -34, 11, 34, 4); c.fillStyle = '#2F4A6E'; c.fill(); inkStroke(c, 3, INK);
      rr(c, -17, -6, 17, 8, 3); c.fillStyle = '#4A2E1A'; c.fill(); inkStroke(c, 2.6, INK);
      rr(c, 0, -6, 17, 8, 3); c.fillStyle = '#4A2E1A'; c.fill(); inkStroke(c, 2.6, INK);
      c.translate(0, bob);
      // 몸통 (붉은 셔츠 + 멜빵)
      rr(c, -20, -76, 40, 46, 10); c.fillStyle = lg(c, -20, -76, 20, -30, ['#E2503E', '#B83220']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = '#C99A5A'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-11, -75); c.lineTo(-11, -44); c.moveTo(11, -75); c.lineTo(11, -44); c.stroke();
      // 팔 (왼쪽 내림 · 오른쪽 번쩍)
      rr(c, -32, -72, 12, 30, 5); c.fillStyle = '#D9432F'; c.fill(); inkStroke(c, 2.8, INK);
      c.save(); c.translate(24, -62); c.rotate(-0.9 + Math.sin((t || 0) * 3) * 0.08);
      rr(c, -5, -28, 10, 28, 5); c.fillStyle = '#E2503E'; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, 0, -31, 6); c.fillStyle = '#F2C88E'; c.fill(); inkStroke(c, 2.6, INK);
      c.restore();
      // 머리
      circle(c, 0, -90, 15); c.fillStyle = lg(c, -10, -104, 10, -78, ['#F2C88E', '#D9A46A']); c.fill(); inkStroke(c, 3, INK);
      c.beginPath(); c.moveTo(-15, -92); c.quadraticCurveTo(-16, -108, 0, -108); c.quadraticCurveTo(16, -108, 15, -92); c.quadraticCurveTo(8, -100, 0, -98); c.quadraticCurveTo(-8, -100, -15, -92); c.closePath(); c.fillStyle = '#3A2416'; c.fill(); inkStroke(c, 2.4, INK);
      circle(c, -5.5, -90, 1.9); c.fillStyle = INK; c.fill(); circle(c, 5.5, -90, 1.9); c.fill();
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, -84); c.quadraticCurveTo(0, -81, 4, -84); c.stroke();
      // 밀짚모자
      c.beginPath(); c.moveTo(-24, -101); c.quadraticCurveTo(0, -112, 24, -101); c.quadraticCurveTo(12, -98, 0, -99.5); c.quadraticCurveTo(-12, -98, -24, -101); c.closePath(); c.fillStyle = lg(c, 0, -112, 0, -99, ['#FFE27A', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3, INK);
      c.beginPath(); c.moveTo(-11, -103); c.quadraticCurveTo(-10, -114, 0, -115); c.quadraticCurveTo(10, -114, 11, -103); c.quadraticCurveTo(0, -107, -11, -103); c.closePath(); c.fillStyle = '#FFF2B0'; c.fill(); inkStroke(c, 2.6, INK);
      c.strokeStyle = RED; c.lineWidth = 3; c.beginPath(); c.moveTo(-11, -105); c.quadraticCurveTo(0, -109, 11, -105); c.stroke();
      c.restore();
    }
    function drawBoriFig(c, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s, s);
      ellipse(c, 0, 2, 26, 6, 0); c.fillStyle = hexA(INK, 0.25); c.fill();
      // 치마
      c.beginPath(); c.moveTo(-24, 0); c.lineTo(-14, -44); c.lineTo(14, -44); c.lineTo(24, 0); c.closePath(); c.fillStyle = lg(c, 0, -44, 0, 0, ['#6E3A5A', '#4A2440']); c.fill(); inkStroke(c, 3, INK);
      rr(c, -10, -34, 20, 32, 4); c.fillStyle = '#E9D1A0'; c.fill(); inkStroke(c, 2.2, INK);
      // 상의
      rr(c, -18, -74, 36, 34, 10); c.fillStyle = lg(c, -18, -74, 18, -40, ['#7FAE4A', '#4F8A3B']); c.fill(); inkStroke(c, 3, INK);
      // 손에 든 일지
      c.save(); c.translate(18, -52); c.rotate(-0.2);
      rr(c, -10, -12, 22, 26, 3); c.fillStyle = '#F5E6C4'; c.fill(); inkStroke(c, 2.4, INK);
      c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.4;
      for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-6, -6 + i * 5); c.lineTo(8, -6 + i * 5); c.stroke(); }
      c.restore();
      // 머리 + 흰머리 + 안경
      circle(c, 0, -88, 14); c.fillStyle = '#F2C88E'; c.fill(); inkStroke(c, 3, INK);
      c.beginPath(); c.arc(0, -90, 15, Math.PI, 0); c.quadraticCurveTo(12, -98, 0, -99); c.quadraticCurveTo(-12, -98, -15, -90); c.closePath(); c.fillStyle = '#E8E2D6'; c.fill(); inkStroke(c, 2.4, INK);
      circle(c, 0, -106, 7); c.fillStyle = '#F2F0EA'; c.fill(); inkStroke(c, 2.4, INK);
      circle(c, -5.5, -88, 5); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
      circle(c, 5.5, -88, 5); c.stroke();
      c.beginPath(); c.moveTo(-0.6, -88); c.lineTo(0.6, -88); c.stroke();
      circle(c, -5.5, -88, 1.5); c.fillStyle = INK; c.fill(); circle(c, 5.5, -88, 1.5); c.fill();
      c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-4, -80); c.quadraticCurveTo(0, -78, 4, -80); c.stroke();
      c.restore();
    }
    function drawAureFig(c, x, y, s, t) {
      c.save(); c.translate(x, y + Math.sin((t || 0) * 2) * 4); c.scale(s, s);
      circle(c, 0, -50, 46); c.fillStyle = rg(c, 0, -50, 6, 0, -50, 46, [hexA('#FFE27A', 0.55), hexA(GOLD, 0.18), hexA(GOLD, 0)]); c.fill();
      c.beginPath(); c.moveTo(0, -88); c.quadraticCurveTo(26, -58, 22, -34); c.quadraticCurveTo(0, -10, -22, -34); c.quadraticCurveTo(-26, -58, 0, -88); c.closePath();
      c.fillStyle = lg(c, -22, -88, 22, -14, ['#FFF2B0', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3, INK);
      circle(c, -7, -52, 2.6); c.fillStyle = INK; c.fill(); circle(c, 7, -52, 2.6); c.fill();
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -43); c.quadraticCurveTo(0, -39, 5, -43); c.stroke();
      for (var i = -2; i <= 2; i++) {
        c.save(); c.translate(i * 8, -88 - Math.abs(i)); c.rotate(i * 0.25);
        ellipse(c, 0, -8, 4.4, 10, 0); c.fillStyle = i % 2 ? '#FFE27A' : GOLD; c.fill(); inkStroke(c, 2.2, INK); c.restore();
      }
      ellipse(c, -20, -26, 8, 16, -0.6); c.fillStyle = '#7FAE4A'; c.fill(); inkStroke(c, 2.2, INK);
      ellipse(c, 20, -26, 8, 16, 0.6); c.fillStyle = '#7FAE4A'; c.fill(); inkStroke(c, 2.2, INK);
      for (var k = 0; k < 4; k++) {
        var a = (t || 0) * 0.8 + k * 1.57;
        star(c, Math.cos(a) * 38, -50 + Math.sin(a) * 30, 5, 2, 4, t || 0); c.fillStyle = '#FFF2B0'; c.fill();
      }
      c.restore();
    }
    function drawJournalIcon(c, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.beginPath(); c.moveTo(-34, -44); c.quadraticCurveTo(-17, -52, 0, -44); c.quadraticCurveTo(17, -52, 34, -44); c.lineTo(34, -2); c.quadraticCurveTo(17, -10, 0, -2); c.quadraticCurveTo(-17, -10, -34, -2); c.closePath();
      c.fillStyle = lg(c, 0, -52, 0, 0, ['#FBF2DC', '#E3CBA0']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = hexA(INK, 0.45); c.lineWidth = 1.6;
      for (var i = 0; i < 4; i++) {
        c.beginPath(); c.moveTo(-27, -36 + i * 8); c.quadraticCurveTo(-14, -41 + i * 8, -3, -36 + i * 8); c.stroke();
        c.beginPath(); c.moveTo(3, -36 + i * 8); c.quadraticCurveTo(14, -41 + i * 8, 27, -36 + i * 8); c.stroke();
      }
      c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -2); c.stroke();
      c.save(); c.translate(16, -46); c.rotate(0.5 + Math.sin((t || 0) * 3) * 0.04);
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(4, -34, 26, -58); c.quadraticCurveTo(22, -30, 6, -2); c.closePath(); c.fillStyle = '#FFF8E8'; c.fill(); inkStroke(c, 2.4, INK);
      c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(2, -2); c.lineTo(22, -52); c.stroke();
      c.restore(); c.restore();
    }

    // -------------------------------------------------------------------------
    //  초상화 9인 × 감정 8종 (96×96 좌표계 · 메달리온)
    // -------------------------------------------------------------------------
    function drawPortrait(c, who, emo, size, opts) {
      opts = opts || {};
      size = size || 120; var t = opts.t || 0;
      var wdef = WHO_MAP[who] || WHO_MAP.narrator;
      emo = EMOTION_NAMES[emo] ? emo : 'calm';
      var s = size / 96;
      c.save(); c.translate(opts.x || 0, opts.y || 0); c.scale(s, s);
      // 배경 메달리온
      circle(c, 48, 48, 47); c.fillStyle = lg(c, 0, 0, 96, 96, ['#F7D08A', wdef.col, '#5A2414']); c.fill();
      c.save(); circle(c, 48, 48, 45); c.clip();
      sunburst(c, 48, 48, 70, 18, hexA('#FFF2C8', 0.20), hexA('#FFF2C8', 0.03), 0.2);
      dots(c, 2, 2, 92, 92, 6, CREAM, 0.22, 1.2);
      c.restore();
      circle(c, 48, 48, 46); inkStroke(c, 3.4, INK);
      circle(c, 48, 48, 42.5); c.strokeStyle = 'rgba(255,242,184,.75)'; c.lineWidth = 1.4; c.stroke();

      c.save(); circle(c, 48, 48, 42); c.clip();
      if (who === 'han') {
        // 어깨
        c.beginPath(); c.moveTo(8, 96); c.quadraticCurveTo(16, 64, 48, 62); c.quadraticCurveTo(80, 64, 88, 96); c.closePath();
        c.fillStyle = lg(c, 0, 60, 0, 96, ['#D9432F', RED2]); c.fill(); inkStroke(c, 3.2, INK);
        c.strokeStyle = '#C99A5A'; c.lineWidth = 5; c.beginPath(); c.moveTo(32, 64); c.lineTo(30, 96); c.moveTo(64, 64); c.lineTo(66, 96); c.stroke();
        rr(c, 40, 54, 16, 14, 5); c.fillStyle = '#D9A46A'; c.fill(); inkStroke(c, 2.6, INK);
        circle(c, 48, 44, 19); c.fillStyle = lg(c, 36, 28, 62, 62, ['#F2C88E', '#D9A46A', '#A8753E']); c.fill(); inkStroke(c, 3.2, INK);
        c.beginPath(); c.moveTo(29, 40); c.quadraticCurveTo(30, 22, 48, 22); c.quadraticCurveTo(66, 22, 67, 40); c.quadraticCurveTo(56, 30, 48, 32); c.quadraticCurveTo(38, 30, 29, 40); c.closePath();
        c.fillStyle = '#3A2416'; c.fill(); inkStroke(c, 2.6, INK);
        emoFace(c, emo, 48, 44, 7, 54, 8, '#E2B27C');
        // 밀짚모자
        c.beginPath(); c.moveTo(18, 30); c.quadraticCurveTo(48, 12, 78, 30); c.quadraticCurveTo(62, 34, 48, 31); c.quadraticCurveTo(34, 34, 18, 30); c.closePath();
        c.fillStyle = lg(c, 0, 14, 0, 34, ['#FFE27A', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3.2, INK);
        c.beginPath(); c.moveTo(32, 27); c.quadraticCurveTo(34, 8, 48, 7); c.quadraticCurveTo(62, 8, 64, 27); c.quadraticCurveTo(48, 20, 32, 27); c.closePath();
        c.fillStyle = lg(c, 0, 8, 0, 28, ['#FFF2B0', '#E9C26A']); c.fill(); inkStroke(c, 3, INK);
        c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.moveTo(32, 25); c.quadraticCurveTo(48, 18, 64, 25); c.stroke();
      } else if (who === 'hawk') {
        S.drawDrone(c, 48, 50, t, { r: 26 });
        // 표정 = 바이저 눈 + 신호
        c.save(); c.fillStyle = hexA(INK, 0.85); rr(c, 36, 42, 24, 13, 6); c.fill(); c.restore();
        c.strokeStyle = '#7FE8D8'; c.lineWidth = 2.2; c.lineCap = 'round';
        if (emo === 'smile' || emo === 'laugh') { c.beginPath(); c.arc(43, 50, 2.8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(53, 50, 2.8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
        else if (emo === 'angry' || emo === 'resolve') { c.beginPath(); c.moveTo(40, 48); c.lineTo(46, 51); c.moveTo(56, 48); c.lineTo(50, 51); c.stroke(); c.beginPath(); c.moveTo(40, 45); c.lineTo(46, 43); c.moveTo(56, 45); c.lineTo(50, 43); c.stroke(); }
        else if (emo === 'shock') { circle(c, 43, 49, 2.6); c.stroke(); circle(c, 53, 49, 2.6); c.stroke(); c.strokeStyle = '#FFE27A'; c.beginPath(); c.moveTo(34, 36); c.lineTo(30, 32); c.moveTo(62, 36); c.lineTo(66, 32); c.stroke(); }
        else if (emo === 'sad' || emo === 'tear') { c.strokeStyle = '#7FD3C9'; c.beginPath(); c.moveTo(40, 49); c.lineTo(46, 51); c.moveTo(56, 49); c.lineTo(50, 51); c.stroke(); if (emo === 'tear') { c.strokeStyle = '#6FB6E8'; c.beginPath(); c.moveTo(43, 52); c.lineTo(43, 58); c.moveTo(53, 52); c.lineTo(53, 58); c.stroke(); } }
        else { circle(c, 43, 49, 2.2); c.fillStyle = '#7FE8D8'; c.fill(); circle(c, 53, 49, 2.2); c.fill(); }
        if (emo === 'angry') { c.strokeStyle = '#E2503E'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(70, 26); c.lineTo(78, 34); c.moveTo(78, 26); c.lineTo(70, 34); c.stroke(); }
      } else if (who === 'bori') {
        c.beginPath(); c.moveTo(10, 96); c.quadraticCurveTo(18, 66, 48, 64); c.quadraticCurveTo(78, 66, 86, 96); c.closePath();
        c.fillStyle = lg(c, 0, 62, 0, 96, ['#7FAE4A', '#3F6A30']); c.fill(); inkStroke(c, 3.2, INK);
        rr(c, 40, 56, 16, 12, 5); c.fillStyle = '#D9A46A'; c.fill(); inkStroke(c, 2.4, INK);
        circle(c, 48, 44, 18); c.fillStyle = lg(c, 36, 28, 62, 62, ['#F2C88E', '#D9A46A']); c.fill(); inkStroke(c, 3.2, INK);
        c.beginPath(); c.arc(48, 42, 19, Math.PI, 0); c.quadraticCurveTo(64, 30, 48, 26); c.quadraticCurveTo(32, 30, 29, 42); c.closePath();
        c.fillStyle = '#ECE7DC'; c.fill(); inkStroke(c, 2.6, INK);
        circle(c, 48, 20, 8); c.fillStyle = '#F7F5EF'; c.fill(); inkStroke(c, 2.6, INK);
        emoFace(c, emo, 48, 46, 7, 55, 8, '#E2B27C');
        // 둥근 안경
        c.strokeStyle = INK; c.lineWidth = 2; circle(c, 41, 46, 6); c.stroke(); circle(c, 55, 46, 6); c.stroke();
        c.beginPath(); c.moveTo(47, 46); c.lineTo(49, 46); c.stroke();
        circle(c, 41, 46, 2); c.fillStyle = hexA('#FFF8E8', 0.55); c.fill(); circle(c, 55, 46, 2); c.fill();
      } else if (who === 'aure') {
        c.fillStyle = rg(c, 48, 48, 4, 48, 48, 44, [hexA('#FFE27A', 0.9), hexA(GOLD, 0.3), hexA(GOLD, 0)]);
        c.fillRect(0, 0, 96, 96);
        // 몸통
        c.beginPath(); c.moveTo(48, 22); c.quadraticCurveTo(70, 46, 66, 64); c.quadraticCurveTo(48, 82, 30, 64); c.quadraticCurveTo(26, 46, 48, 22); c.closePath();
        c.fillStyle = lg(c, 28, 22, 68, 82, ['#FFF2B0', GOLD, '#B9821C']); c.fill(); inkStroke(c, 3.2, INK);
        emoFace(c, emo, 48, 52, 7, 63, 7, '#F5D57A');
        // 밀 이삭 왕관
        for (var i = -2; i <= 2; i++) {
          c.save(); c.translate(48 + i * 8, 24 - Math.abs(i) * 2); c.rotate(i * 0.28);
          ellipse(c, 0, -8, 4.4, 10, 0); c.fillStyle = i % 2 ? '#FFE27A' : GOLD; c.fill(); inkStroke(c, 2.2, INK); c.restore();
        }
      } else if (who === 'narrator') {
        drawJournalIcon(c, 48, 70, 0.82, t);
      } else {
        // 허수아비 보스 4종
        S.drawBoss(c, who, 48, 89, 40, t, {});
        emoFace(c, emo, 48, 60.8, 6.7, 69, 8.5, '#E3CBA0');
      }
      c.restore();
      // 메달리온 외곽 이중 링
      circle(c, 48, 48, 46); inkStroke(c, 3.4, INK);
      circle(c, 48, 48, 49.5); c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.8; c.stroke();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  이야기 배경 (양피지 · 10시퀀스)
    // -------------------------------------------------------------------------
    function drawStoryBg(c, key, t) {
      t = t || 0;
      var meta = STORY_META[key] || STORY_META.prologue;
      var season = meta.season;
      var W = 390, H = 800;
      c.save();
      var pp = makePaper(W, H);
      if (pp) c.drawImage(pp, 0, 0, W, H); else { c.fillStyle = '#EFDDB6'; c.fillRect(0, 0, W, H); }
      var tint = season < 0 ? '#6E7773' : (season === 0 ? '#E2503E' : season === 1 ? '#F2A531' : season === 2 ? '#C9572A' : '#7EA6B8');
      if (meta.gold) tint = '#F0B33B';
      // 상단 계절 워시
      c.fillStyle = lg(c, 0, 0, 0, 250, [hexA(tint, 0.36), hexA(tint, 0.08), hexA(tint, 0)]);
      c.fillRect(0, 0, W, 250);
      sunburst(c, W * 0.84, 122, 300, 22, hexA(tint, 0.11), hexA(tint, 0.01), t * 0.04);
      // 하단 페이드
      c.fillStyle = lg(c, 0, H - 170, 0, H, [hexA('#6E4A26', 0), hexA('#6E4A26', 0.24)]);
      c.fillRect(0, H - 170, W, 170);
      // 흩날리는 계절 입자
      var colP = season < 0 ? '#9AA39E' : (season === 0 ? '#F2A0A8' : season === 1 ? '#FFE27A' : season === 2 ? '#D9772B' : '#FFFFFF');
      if (meta.gold) colP = '#FFE27A';
      for (var i = 0; i < 14; i++) {
        var px = (i * 73 + ((t * (8 + (i % 4) * 2)) % (W + 40))) % (W + 40) - 20;
        var py = 40 + ((i * 97 + Math.sin(t * 0.8 + i) * 20) % (H - 80));
        c.save(); c.globalAlpha = 0.5; c.fillStyle = colP;
        if (season === 3 && !meta.gold) { circle(c, px, py, 2 + (i % 2)); c.fill(); }
        else if (season === 2 || meta.gold) { ellipse(c, px, py, 3.4, 1.6, t + i); c.fill(); }
        else { ellipse(c, px, py, 2.6, 1.5, t * 0.7 + i); c.fill(); }
        c.restore();
      }
      // 워터마크 (하단 언덕과 해)
      c.save(); c.globalAlpha = 0.12; c.fillStyle = tint;
      circle(c, W - 68, H - 112, 74); c.fill();
      c.beginPath(); c.moveTo(0, H - 62); c.quadraticCurveTo(W * 0.3, H - 122, W * 0.62, H - 72); c.quadraticCurveTo(W * 0.82, H - 102, W, H - 74); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      c.restore();
      // 페이지 이중 테두리
      c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 2.4; c.strokeRect(7.5, 7.5, W - 15, H - 15);
      c.strokeStyle = hexA(INK, 0.28); c.lineWidth = 1.2; c.strokeRect(12.5, 12.5, W - 25, H - 25);
      // 모서리 밀 이삭 장식
      c.save(); c.globalAlpha = 0.5;
      wheatStalk(c, 24, H - 18, 46, t, 0.3, '#8A5A1C');
      wheatStalk(c, W - 24, H - 18, 46, t, -0.3, '#8A5A1C');
      c.restore();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  우드컷 만화 컷 패널
    // -------------------------------------------------------------------------
    function drawGreenhouse(c, x, y, s, t) {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.beginPath(); c.moveTo(-40, 0); c.lineTo(-40, -34); c.quadraticCurveTo(0, -66, 40, -34); c.lineTo(40, 0); c.closePath();
      c.fillStyle = lg(c, -40, -60, 40, 0, ['#E6F4F6', '#9CC2CE', '#5E8A9E']); c.fill(); inkStroke(c, 3.2, INK);
      c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 2;
      for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 16, -56 + Math.abs(i) * 6); c.lineTo(i * 16, 0); c.stroke(); }
      c.beginPath(); c.moveTo(-40, -18); c.lineTo(40, -18); c.stroke();
      c.strokeStyle = hexA('#FFFFFF', 0.7); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-26, -38); c.lineTo(-14, -48); c.stroke();
      c.restore();
    }
    function drawPanelScene(c, w, h, meta, t) {
      var season = meta.season, st = season >= 0 ? S.STATIONS[season] : null;
      var sky, hill, hill2, ground, ground2;
      if (season < 0) { sky = ['#9AA39E', '#737C76', '#454B47']; hill = '#5E6A5C'; hill2 = '#465248'; ground = '#6E6254'; ground2 = '#5E5246'; }
      else { sky = st.sky; hill = st.hill; hill2 = st.hill2; ground = st.ground; ground2 = st.ground2; }
      if (meta.gold) { sky = ['#FFE9A8', '#F2A531', '#C9572A']; }
      var hz = h * 0.58;
      c.fillStyle = lg(c, 0, 0, 0, hz, [sky[0], sky[1], sky[2]]); c.fillRect(0, 0, w, hz + 2);
      var sx = w * 0.7, sy = h * 0.36;
      sunburst(c, sx, sy, w * 0.95, 22, hexA('#FFF2C8', 0.16), hexA('#FFF2C8', 0.02), t * 0.05);
      posterSun(c, sx, sy, h * 0.16, '#FFF2C8', meta.gold ? '#FFE27A' : GOLD, (season === 3 && !meta.bright) ? '#9CC2CE' : AMBER);
      cloudBand(c, w * 0.05, h * 0.18, w * 0.26, 9, CREAM, 0.7);
      cloudBand(c, w * 0.4, h * 0.11, w * 0.18, 7, CREAM, 0.5);
      // 언덕 2겹
      c.beginPath(); c.moveTo(0, hz); c.quadraticCurveTo(w * 0.22, hz - h * 0.2, w * 0.48, hz - h * 0.02); c.quadraticCurveTo(w * 0.74, hz - h * 0.22, w, hz - h * 0.04); c.lineTo(w, hz + 10); c.lineTo(0, hz + 10); c.closePath();
      c.fillStyle = hill; c.fill(); inkStroke(c, 2.6, INK);
      c.beginPath(); c.moveTo(0, hz + 6); c.quadraticCurveTo(w * 0.3, hz - h * 0.09, w * 0.6, hz + 4); c.quadraticCurveTo(w * 0.82, hz - h * 0.08, w, hz + 2); c.lineTo(w, hz + 16); c.lineTo(0, hz + 16); c.closePath();
      c.fillStyle = hill2; c.fill(); inkStroke(c, 2.2, INK);
      // 헛간 / 온실
      if (season === 3 && !meta.gold) drawGreenhouse(c, w * 0.15, hz + 4, h / 250, t);
      else S.drawBarn(c, w * 0.16, hz + 6, h / 340, t);
      // 밭
      c.fillStyle = ground; c.fillRect(0, hz + 10, w, h - hz - 10);
      for (var yy = hz + 20; yy < h; yy += 17) {
        c.fillStyle = hexA(ground2, 0.6); c.fillRect(0, yy, w, 7);
        c.strokeStyle = hexA(INK, 0.25); c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, yy + 7.5); c.lineTo(w, yy + 7.5); c.stroke();
      }
      // 작물 줄
      if (season >= 0) {
        var crops = S.cropsOfField(season).map(function (k) { return k.id; });
        for (var q = 0; q < 5; q++) S.drawCrop(c, crops[q % crops.length], w * (0.08 + q * 0.15), h * 0.9, h * 0.062, t + q, { sway: 0.05, golden: q === 2 && !!meta.bright });
      } else {
        for (var q2 = 0; q2 < 6; q2++) wheatStalk(c, w * (0.08 + q2 * 0.17), h * 0.97, h * 0.15, t, q2 % 2 ? 0.16 : -0.16, '#8A8A7E');
      }
      wheatStalk(c, 8, h * 0.99, h * 0.26, t, 0.32, (season === 3 && !meta.bright) ? '#7E9EA8' : '#8A5A1C');
      wheatStalk(c, w - 8, h * 0.99, h * 0.3, t, -0.32, (season === 3 && !meta.bright) ? '#7E9EA8' : '#8A5A1C');
      if (meta.bright) for (var s2 = 0; s2 < 3; s2++) sparkle(c, w * (0.28 + s2 * 0.2), h * (0.2 + (s2 % 2) * 0.12), 6, '#FFF2B0', 0.9, t + s2);
    }
    function drawPanelActor(c, w, h, who, emo, t) {
      c.save();
      if (who === 'han') drawHanFig(c, w * 0.62, h * 0.97, h / 235, t);
      else if (who === 'bori') drawBoriFig(c, w * 0.63, h * 0.97, h / 235, t);
      else if (who === 'aure') drawAureFig(c, w * 0.64, h * 0.9, h / 220, t);
      else if (who === 'hawk') {
        c.strokeStyle = hexA('#FFF2B0', 0.8); c.lineWidth = 2.2; c.lineCap = 'round';
        for (var i = 0; i < 5; i++) { c.beginPath(); c.moveTo(w * 0.16 + i * 9, h * 0.3 + i * 15); c.lineTo(w * 0.4 + i * 7, h * 0.3 + i * 15); c.stroke(); }
        S.drawDrone(c, w * 0.64, h * 0.46, t, { r: h * 0.115 });
      } else if (who === 'narrator') drawJournalIcon(c, w * 0.64, h * 0.74, h / 260, t);
      else if (who === 'sprout' || who === 'solaria' || who === 'goldias' || who === 'frost') S.drawBoss(c, who, w * 0.64, h * 0.74, h * 0.16, t, { phase: emo === 'angry' ? 2 : 1 });
      else drawHanFig(c, w * 0.62, h * 0.97, h / 235, t);
      c.restore();
    }
    function drawSfxStamp(c, text, x, y, size, color, rot, alpha) {
      if (!text) return;
      c.save(); c.translate(x, y); c.rotate(rot || 0); if (alpha != null) c.globalAlpha = alpha;
      // 방사 버스트
      star(c, 0, 0, size * 1.5, size * 0.72, 12, 0.2); c.fillStyle = hexA('#FFE27A', 0.85); c.fill(); inkStroke(c, 2.2, INK);
      c.font = '900 ' + size + 'px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = Math.max(5, size * 0.24); c.strokeStyle = INK; c.strokeText(text, 0, 0);
      c.fillStyle = color || '#FFF2B0'; c.fillText(text, 0, 0);
      c.restore();
    }
    function drawComicPanel(c, w, h, cut, seqKey, t, opts) {
      opts = opts || {}; t = t || 0;
      var meta = STORY_META[seqKey] || STORY_META.prologue;
      var who = (cut && cut.who) || 'narrator';
      var emo = (cut && cut.emo) || 'calm';
      c.save();
      rr(c, 0, 0, w, h, 4); c.clip();
      drawPanelScene(c, w, h, meta, t);
      drawPanelActor(c, w, h, who, emo, t);
      // 우드컷 질감
      c.save(); rr(c, 0, 0, w, h, 4); c.clip();
      hatch(c, 0, h * 0.52, w, h * 0.48, 9, INK, 1.3, 0.10, true);
      dots(c, 4, 36, w * 0.36, 36, 7, INK, 0.16, 1.1);
      var vg = c.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, w * 0.72);
      vg.addColorStop(0, hexA(INK, 0)); vg.addColorStop(1, hexA(INK, 0.34));
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
      c.restore();
      // 캡션 박스
      var cap = opts.caption || meta.label;
      c.save(); c.font = '900 10.5px ' + FONT;
      var cw = c.measureText(cap).width + 22;
      rr(c, 11, 11, cw, 22, 5); c.fillStyle = hexA(INK, 0.9); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.8; c.stroke();
      c.fillStyle = GOLD; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(cap, 22, 22.5);
      c.restore();
      // 의성어 스탬프
      if (cut && cut.sfx) drawSfxStamp(c, cut.sfx, w * 0.68, h * 0.68, 28, '#FFE27A', -0.14, 1);
      // 우드컷 프레임
      c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(2.5, 2.5, w - 5, h - 5);
      c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 1.6; c.strokeRect(8.5, 8.5, w - 17, h - 17);
      [[w - 13, 13], [13, h - 13], [w - 13, h - 13]].forEach(function (p) { circle(c, p[0], p[1], 3); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.5, INK); });
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  FX — 만화 임팩트 프레임 · 의성어 컷인
    // -------------------------------------------------------------------------
    function drawImpactFrame(c, w, h, alpha, color) {
      if (!(alpha > 0)) return;
      c.save(); c.globalAlpha = clamp(alpha, 0, 1);
      var cx = w / 2, cy = h * 0.42, n = 26;
      c.strokeStyle = color || '#FFE27A'; c.lineWidth = 2.4; c.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var a = i * TAU / n + (i % 2) * 0.07, r0 = 150 + (i % 3) * 26, r1 = r0 + 70 + (i % 4) * 22;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      }
      dots(c, 4, 4, w * 0.34, 70, 7, INK, 0.28, 1.3);
      dots(c, w - w * 0.34 - 4, h - 78, w * 0.34, 74, 7, INK, 0.28, 1.3);
      c.restore();
    }
    function drawCutin(c, text, sub, color, p, w, h) {
      if (!text || p == null) return;
      var a = clamp(Math.min(p / 0.12, (1 - p) / 0.2), 0, 1);
      if (a <= 0) return;
      c.save(); c.globalAlpha = a;
      c.translate(w / 2, h * 0.36); c.rotate(-0.085);
      c.translate((1 - clamp(p / 0.16, 0, 1)) * -w * 0.9, 0);
      c.fillStyle = 'rgba(20,12,6,.9)'; c.fillRect(-w, -44, w * 2, 88);
      c.fillStyle = color || '#FFE27A'; c.fillRect(-w, -46, w * 2, 5); c.fillRect(-w, 41, w * 2, 5);
      c.fillStyle = hexA(color || '#FFE27A', 0.22); c.fillRect(-w, -38, w * 2, 13);
      c.font = '900 38px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = INK; c.strokeText(text, 0, -6);
      c.fillStyle = color || '#FFE27A'; c.fillText(text, 0, -6);
      if (sub) { c.font = '900 11px ' + FONT; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(sub, 0, 25); c.fillStyle = '#F5E6C4'; c.fillText(sub, 0, 25); }
      c.strokeStyle = hexA(color || '#FFE27A', 0.85); c.lineWidth = 2.4;
      for (var i = 0; i < 10; i++) { var x = -130 + i * 29; c.beginPath(); c.moveTo(x, -56); c.lineTo(x + 10, -72); c.moveTo(x, 54); c.lineTo(x + 10, 70); c.stroke(); }
      c.restore();
    }
    function drawSeasonAtmos(c, idx, t, w, h) {
      w = w || 390; h = h || 800; idx = clamp(idx | 0, 0, 3); t = t || 0;
      var st = S.STATIONS[idx];
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, 260, [hexA(st.sky[1], 0.16), hexA(st.sky[1], 0)]); c.fillRect(0, 0, w, 260);
      c.globalAlpha = 0.10; sunburst(c, 306, 176, 230, 20, '#FFF2C8', hexA('#FFF2C8', 0), t * 0.03); c.globalAlpha = 1;
      for (var i = 0; i < 12; i++) {
        var sp = 10 + (i % 5) * 5;
        var x = (i * 61 + t * sp) % (w + 30) - 15;
        var y = (i * 97 + Math.sin(t * 0.9 + i * 1.3) * 22 + t * (idx === 3 ? 26 : 6)) % (h - 200) + 110;
        c.save(); c.globalAlpha = 0.7; c.fillStyle = idx === 0 ? '#F2A0A8' : idx === 1 ? '#FFE27A' : idx === 2 ? '#D9772B' : '#FFFFFF';
        if (idx === 3) { circle(c, x, y, 1.6 + (i % 2)); c.fill(); }
        else if (idx === 2) { ellipse(c, x, y, 3.2, 1.6, t + i); c.fill(); }
        else { ellipse(c, x, y, 2.6, 1.5, t * 0.7 + i); c.fill(); }
        c.restore();
      }
      c.restore();
      drawGrain(c, w, h);
    }

    // -------------------------------------------------------------------------
    //  타이틀 v2 · 진엔딩 카드
    // -------------------------------------------------------------------------
    function drawTitleV2(c, w, h, t) {
      S.drawTitleScene(c, w, h, t);
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, 150, [hexA('#1A120B', 0.5), hexA('#1A120B', 0)]); c.fillRect(0, 0, w, 150);
      c.fillStyle = lg(c, 0, h - 220, 0, h, [hexA('#1A120B', 0), hexA('#1A120B', 0.8)]); c.fillRect(0, h - 220, w, 220);
      hatch(c, 0, 0, w, 110, 10, '#FFE27A', 1.1, 0.07, true);
      dots(c, 8, h - 90, 110, 80, 7, '#FFE27A', 0.16, 1.2);
      c.strokeStyle = hexA('#F0B33B', 0.55); c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6);
      var sx = w - 40, sy = 432;
      circle(c, sx, sy, 22); c.fillStyle = lg(c, sx - 14, sy - 16, sx + 14, sy + 16, ['#E2503E', '#B83220', '#7E1B10']); c.fill(); inkStroke(c, 2.4, INK);
      circle(c, sx, sy, 16.5); c.strokeStyle = hexA('#FFE27A', 0.8); c.lineWidth = 1.5; c.stroke();
      txt(c, 'v2.0', sx, sy + 0.5, 11.5, '#FFE27A', INK, 3, 'center', SERIF);
      c.restore();
    }
    function drawTrueEndingCard(c, w, h, t) {
      w = w || 320; h = h || 168; t = t || 0;
      c.save(); rr(c, 0, 0, w, h, 6); c.clip();
      c.fillStyle = lg(c, 0, 0, 0, h, ['#FFE9A8', '#F2A531', '#C9572A', '#6E2428']); c.fillRect(0, 0, w, h);
      sunburst(c, w * 0.5, h * 0.46, w * 0.7, 24, hexA('#FFF2C8', 0.35), hexA('#FFF2C8', 0.06), t * 0.05);
      posterSun(c, w * 0.5, h * 0.44, h * 0.26, '#FFF8DC', GOLD, AMBER);
      c.beginPath(); c.moveTo(0, h * 0.72); c.quadraticCurveTo(w * 0.3, h * 0.6, w * 0.6, h * 0.72); c.quadraticCurveTo(w * 0.8, h * 0.65, w, h * 0.7); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
      c.fillStyle = '#7A4A1C'; c.fill(); inkStroke(c, 2.4, INK);
      c.fillStyle = lg(c, 0, h * 0.7, 0, h, ['#D99A2E', '#8A5A1C']); c.fillRect(0, h * 0.74, w, h * 0.26);
      for (var i = 0; i < 9; i++) wheatStalk(c, 14 + i * (w - 28) / 8, h * 0.99, h * 0.24, t, (i - 4) * 0.04, '#C7942A');
      // 사계절 문장 4개
      for (var k = 0; k < 4; k++) {
        var mx = w * (0.16 + k * 0.227), my = h * 0.28;
        circle(c, mx, my, 15); c.fillStyle = '#F5E6C4'; c.fill(); inkStroke(c, 2.4, INK);
        if (k === 0) S.drawCrop(c, 'tulip', mx, my + 1, 10, t + k, { shadow: false, sway: 0 });
        else if (k === 1) S.drawCrop(c, 'sunflower', mx, my + 1, 10, t + k, { shadow: false, sway: 0 });
        else if (k === 2) S.drawCrop(c, 'wheat', mx, my + 1, 10, t + k, { shadow: false, sway: 0 });
        else {
          c.strokeStyle = '#3F7B7B'; c.lineWidth = 2; c.lineCap = 'round';
          for (var q = 0; q < 6; q++) { var a = q * Math.PI / 3; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a) * 9, my + Math.sin(a) * 9); c.stroke(); }
        }
      }
      S.drawTractor(c, w * 0.3, h * 0.85, -0.1, t, { r: h * 0.12, boost: true });
      S.drawDrone(c, w * 0.72, h * 0.56, t, { r: 16 });
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 4.5; rr(c, 2.5, 2.5, w - 5, h - 5, 5); c.stroke();
      c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.6; rr(c, 7.5, 7.5, w - 15, h - 15, 3); c.stroke();
    }

    // -------------------------------------------------------------------------
    //  팔레트 / 필터 6종 — none · neon · sepia · mono · ink · sunset
    // -------------------------------------------------------------------------
    var FILTERS = [
      { id: 'none',   name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '아메리칸 우드컷 원색 그대로' },
      { id: 'neon',   name: '네온',   en: 'NEON',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.06) hue-rotate(-14deg)', note: '채도 폭발 · 네온 카니발 들녘' },
      { id: 'sepia',  name: '세피아', en: 'SEPIA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 양피지 농장 일지' },
      { id: 'mono',   name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 · 잿빛으로 굳은 계곡' },
      { id: 'ink',    name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 목판화 인쇄' },
      { id: 'sunset', name: '선셋',   en: 'SUNSET',   glyph: '🌇', css: 'sepia(.4) saturate(1.65) hue-rotate(-22deg) contrast(1.1) brightness(1.05)', note: '노을빛 주황 · 황금 들녘 물들임' }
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
              r = (gr + (r - gr) * 1.9) * 1.08 + 6; g = (gr + (g - gr) * 1.9); b = (gr + (b - gr) * 1.9) * 1.05 + 8;
              d[k] = r < 0 ? 0 : (r > 255 ? 255 : r); d[k + 1] = g < 0 ? 0 : (g > 255 ? 255 : g); d[k + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
            } else {
              var sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
              if (mode === 'sunset') { sr *= 1.12; sg *= 1.0; sb *= 0.82; }
              d[k] = sr < 0 ? 0 : (sr > 255 ? 255 : sr); d[k + 1] = sg < 0 ? 0 : (sg > 255 ? 255 : sg); d[k + 2] = sb < 0 ? 0 : (sb > 255 ? 255 : sb);
            }
          }
          sx.putImageData(im, 0, 0);
          ctx.drawImage(_filterSnap, 0, 0);
        } catch (e2) { ctx.drawImage(_filterSnap, 0, 0); }
      }
      if (id === 'neon') {
        var g1 = ctx.createLinearGradient(0, 0, 0, ph);
        g1.addColorStop(0, 'rgba(0,255,255,.10)'); g1.addColorStop(.5, 'rgba(120,60,255,.06)'); g1.addColorStop(1, 'rgba(255,0,200,.12)');
        ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g1; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'sunset') {
        var g2 = ctx.createLinearGradient(0, 0, 0, ph);
        g2.addColorStop(0, 'rgba(255,120,60,.16)'); g2.addColorStop(.55, 'rgba(255,70,120,.10)'); g2.addColorStop(1, 'rgba(80,20,120,.18)');
        ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g2; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'sepia') {
        ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,80,40,.10)'; ctx.fillRect(0, 0, pw, ph);
        ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,210,150,.08)'; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'ink') {
        ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(245,240,225,.10)'; ctx.fillRect(0, 0, pw, ph);
      } else if (id === 'mono') {
        ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(0, 0, pw, ph);
      }
      ctx.restore();
    }

    // -------------------------------------------------------------------------
    //  공개 API — window.HarvestBladeSpritesV2
    // -------------------------------------------------------------------------
    var API = {
      version: '2.0.0',
      WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES, STORY_META: STORY_META, STORY_BG_KEYS: STORY_BG_KEYS,
      WHO_MAP: WHO_MAP, whoById: function (id) { return WHO_MAP[id] || WHO_MAP.narrator; },
      FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
      PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
      Portraits: { draw: drawPortrait, list: WHO, emotions: EMOTIONS, names: EMOTION_NAMES },
      StoryBg: { draw: drawStoryBg, keys: STORY_BG_KEYS, meta: STORY_META },
      Comic: { drawPanel: drawComicPanel, drawSfxStamp: drawSfxStamp },
      FX: { drawImpactFrame: drawImpactFrame, drawCutin: drawCutin, drawGrain: drawGrain },
      Scenes: { drawTitle: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard },
      drawPortrait: drawPortrait, drawStoryBg: drawStoryBg, drawComicPanel: drawComicPanel,
      drawSfxStamp: drawSfxStamp, drawImpactFrame: drawImpactFrame, drawCutin: drawCutin,
      drawGrain: drawGrain, drawSeasonAtmos: drawSeasonAtmos, drawTitleV2: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard,
      clearCache: clearCache
    };
    return API;
  })();

  global.HarvestBladeSpritesV2 = V2;
  if (!global.HarvestBladeSprites) global.HarvestBladeSprites = S;
})(typeof window !== 'undefined' ? window : this);
