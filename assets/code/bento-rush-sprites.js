/* ============================================================================
 *  BentoRushSprites — 벤또 러시: 하이퍼 컨베이어 컷 ULTRA 코드 아트 모듈
 *  (#019 시간 도시락 → 3레인 초고속 컨베이어 슬라이스 액션 × 도시락 라이벌 배달전 RPG)
 *
 *  화풍: 일본 쇼와 레트로 포스터 × 네온 이자카야 코믹스풍
 *   (굵은 먹선 · 오렌지/남색 보색 · 김/증기 스쿼시 · 하프톤 도트 · 집중선)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 공용 코드 에셋:
 *   · 벤또 장인 켄타 / 라이벌 셰프 보스 4종(고로·히카리·간타·도쿠가와) / 배달 드론
 *   · 재료 10종(밥·김·계란·소시지·새우튀김·연어·우메보시·가라아게·에다마메·타마고) + 폭탄·상한 재료
 *   · 4개 도시락 역 배경(아침 편의점 → 신칸센 벤또역 → 야간 이자카야 → 황금 미슐랭 고속철도)
 *   · 컨베이어 벨트 · 도마 라인 · 주문 쟁반 · 12종 레시피 · 타이틀·허브 장면 · 초상화
 *
 *  POINT STUDIO 공용 에셋 — assets/code/bento-rush-sprites.js
 * ========================================================================== */
window.BentoRushSprites = (function () {
  'use strict';

  var W = 390, H = 800, TAU = Math.PI * 2;
  var INK = '#131A2E';
  var CREAM = '#F7ECD6', PAPER = '#F1DFBD', ORANGE = '#FF7A1A', ORANGE2 = '#E5540A';
  var NAVY = '#1B2A52', NAVY2 = '#0D1630', GOLD = '#FFC93C', RED = '#E63B2E';
  var CYAN = '#3ED6C4', PINK = '#FF4F8B', WHITE = '#FFF8EA', GREEN = '#57B56B';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  // ---------------------------------------------------------------------------
  //  공용 수학 · 그리기 유틸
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
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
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
  // 하프톤 도트 (쇼와 포스터 인쇄 느낌)
  function dots(c, x, y, w, h, step, color, alpha, r) {
    c.save(); c.fillStyle = color; c.globalAlpha = alpha == null ? 0.28 : alpha;
    for (var yy = y; yy < y + h; yy += step) {
      var row = Math.round((yy - y) / step);
      for (var xx = x + (row % 2 ? step / 2 : 0); xx < x + w; xx += step) { c.beginPath(); c.arc(xx, yy, r == null ? 1.4 : r, 0, TAU); c.fill(); }
    }
    c.restore();
  }
  // 굵은 먹선 스트로크 헬퍼
  function inkStroke(c, w, color) { c.lineWidth = w || 3; c.strokeStyle = color || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
    c.save(); c.font = '900 ' + size + 'px ' + (font || FONT); c.textAlign = align || 'center'; c.textBaseline = 'middle';
    if (stroke) { c.lineWidth = sw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = fill; c.fillText(s, x, y); c.restore();
  }
  // 집중선 (소년만화 스피드 라인)
  function speedLines(c, cx, cy, r0, r1, n, color, alpha, t, seed) {
    c.save(); c.strokeStyle = color || WHITE; c.globalAlpha = alpha == null ? 0.35 : alpha; c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * TAU + ((seed || 0) * 0.37) + ((t || 0) * 0.05 * ((i % 2) ? 1 : -1));
      var rr0 = r0 + ((i * 37 + (seed || 0) * 13) % 19);
      c.lineWidth = 1 + (i % 3) * 1.1;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * rr0, cy + Math.sin(a) * rr0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
    }
    c.restore();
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

  // ---------------------------------------------------------------------------
  //  데이터: 재료 · 위험물 · 강화 · 보스 · 도시락 역 · 레시피 · 필드
  // ---------------------------------------------------------------------------
  var KIND = {
    rice:     { id: 'rice',     name: '밥',       jp: 'ごはん', color: '#FFFDF4', color2: '#E8D9B8', glow: '#FFE9A8', emoji: '🍚' },
    nori:     { id: 'nori',     name: '김',       jp: 'のり',   color: '#1F4A3C', color2: '#0E2A22', glow: '#3ED6C4', emoji: '🌿' },
    egg:      { id: 'egg',      name: '계란',     jp: 'たまご', color: '#FFF4D2', color2: '#FFB43A', glow: '#FFC93C', emoji: '🍳' },
    sausage:  { id: 'sausage',  name: '소시지',   jp: 'ソーセージ', color: '#E8552E', color2: '#9C2A18', glow: '#FF7A1A', emoji: '🌭' },
    shrimp:   { id: 'shrimp',   name: '새우튀김', jp: 'えびフライ', color: '#FFC45C', color2: '#D9781C', glow: '#FFC93C', emoji: '🍤' },
    salmon:   { id: 'salmon',   name: '연어',     jp: 'サーモン', color: '#FF8A4C', color2: '#F0503A', glow: '#FFB07A', emoji: '🐟' },
    umeboshi: { id: 'umeboshi', name: '우메보시', jp: 'うめぼし', color: '#E63B4E', color2: '#8E1226', glow: '#FF5C7A', emoji: '🍑' },
    karaage:  { id: 'karaage',  name: '가라아게', jp: 'からあげ', color: '#E09A3C', color2: '#9A5A16', glow: '#FFC93C', emoji: '🍗' },
    edamame:  { id: 'edamame',  name: '에다마메', jp: 'えだまめ', color: '#7ED65A', color2: '#3D8E2E', glow: '#B6FF8A', emoji: '🫛' },
    tamago:   { id: 'tamago',   name: '타마고',   jp: 'たまご焼き', color: '#FFE066', color2: '#E0A81E', glow: '#FFF08A', emoji: '🥚' }
  };
  var KIND_ORDER = ['rice', 'nori', 'egg', 'sausage', 'shrimp', 'salmon', 'umeboshi', 'karaage', 'edamame', 'tamago'];

  var HAZARD = {
    bomb:   { id: 'bomb',   name: '폭탄',     color: '#2A3350', glow: '#FF5C3A', emoji: '💣', tip: '탭하면 펑! 스와이프로 튕겨내자' },
    rotten: { id: 'rotten', name: '상한 재료', color: '#6E8B3A', glow: '#B6E04A', emoji: '🦠', tip: '탭하면 화상! 스와이프로 튕겨내자' }
  };

  var UPGRADES = [
    { id: 'knife', name: '식칼 「하이퍼 컷」', icon: '🔪', color: '#FF7A1A', desc: 'SEND RUSH 데미지 +2.5 / Lv · CHOP 점수 +5% / Lv', long: '완성 도시락을 배달할 때마다 보스에게 꽂히는 데미지가 오른다 — 가장 직접적인 화력 강화.', costs: [60, 120, 200, 320] },
    { id: 'board', name: '도마 「쇼와 히노키」', icon: '🪵', color: '#C08644', desc: '판정 창 +10% / Lv · 콤보 유지 +0.15초 / Lv', long: '쇼와 히노키 도마가 PERFECT·GOOD 판정 창을 넓히고 콤보가 끊기기까지의 시간을 늘려 준다.', costs: [60, 120, 200, 320] },
    { id: 'heat',  name: '화력 「불꽃 버너」', icon: '🔥', color: '#E63B2E', desc: '피버 게이지 획득 +12% / Lv · 피버 시간 +0.6초 / Lv', long: '화력이 오르면 CHOP·FLICK·SEND RUSH의 피버 게이지가 빨리 차고, 피버 타임이 길어진다.', costs: [60, 120, 200, 320] },
    { id: 'drone', name: '배달 드론 「뿌잉」', icon: '🚁', color: '#3ED6C4', desc: 'SEND RUSH 추가 데미지 +1.5 / Lv · FLICK 게이지 +8% / Lv', long: '배달 드론이 도시락에 붙은 폭탄을 미리 튕겨내고, 배달 데미지와 FLICK 피버를 보태 준다.', costs: [60, 120, 200, 320] }
  ];

  var BOSSES = [
    { id: 'goro', name: '아침 점장 고로', title: '아침 편의점의 지배자', stationId: 'asamart', hp: 120, reward: 60,
      skin: '#F2C08E', skin2: '#D69A64', coat: '#2A8C82', coat2: '#155E57', cap: '#FF7A1A', cap2: '#E5540A', accent: '#FFC93C', hair: '#2C2622',
      quote: ['아침 한 끼는 내가 독점한다!', '새벽 도시락, 감히 넘 봐?', '편의점 왕좌는 못 뺏어!'] },
    { id: 'hikari', name: '에키벤 여장 히카리', title: '신칸센 벤또역의 여제', stationId: 'ekiben', hp: 210, reward: 90,
      skin: '#F8D2AE', skin2: '#DFAE86', coat: '#1B2A52', coat2: '#0D1630', cap: '#233E7A', cap2: '#10234C', accent: '#FF7A1A', hair: '#231C1C',
      quote: ['열차는 기다려 주지 않아!', '에키벤의 속도는 시속 300km!', '도시락 하나에 목숨을 걸어!'] },
    { id: 'ganta', name: '야식 마법사 간타', title: '미드나잇 이자카야의 주인', stationId: 'izakaya', hp: 320, reward: 130,
      skin: '#EBB688', skin2: '#C98E5E', coat: '#2B2140', coat2: '#171029', cap: '#E63B2E', cap2: '#8E1226', accent: '#FFB03A', hair: '#E8E2D2',
      quote: ['밤은 내 시간이다…', '취한 손으로 도마질인가?', '야식의 혼을 보여 주지!'] },
    { id: 'tokugawa', name: '황금 셰프 도쿠가와', title: '미슐랭 황금 열차의 총지휘', stationId: 'michelin', hp: 470, reward: 180,
      skin: '#F4CEA2', skin2: '#D8A272', coat: '#1B2A52', coat2: '#0D1630', cap: '#FFC93C', cap2: '#DE9E1E', accent: '#FFC93C', hair: '#F2EEE2',
      quote: ['별 하나, 별 둘… 별 셋은 내 것!', '황금 열차는 멈추지 않는다!', '하이퍼 컨베이어의 끝을 보여 주마!'] }
  ];

  var STATIONS = [
    { id: 'asamart', no: 1, name: '아침 편의점', en: 'Morning Mart', bossId: 'goro', accent: '#FF7A1A', accent2: '#3ED6C4', wall: '#1B2A52',
      tip: '해 뜨는 편의점 — 천천히 흐르는 첫 벤또. 재료를 탭해서 자르자!', speed: 112, spawnEvery: 1.00, hazardRate: 0.10, patience: 18, recipes: ['r01', 'r02', 'r03'] },
    { id: 'ekiben', no: 2, name: '신칸센 벤또역', en: 'Ekiben Station', bossId: 'hikari', accent: '#FF7A1A', accent2: '#FFC93C', wall: '#1B2A52',
      tip: '열차가 출발하기 전에 — 컨베이어가 빨라지고 폭탄이 섞여 들어온다!', speed: 128, spawnEvery: 0.92, hazardRate: 0.16, patience: 16, recipes: ['r04', 'r05', 'r06'] },
    { id: 'izakaya', no: 3, name: '야간 이자카야', en: 'Midnight Izakaya', bossId: 'ganta', accent: '#FF4F8B', accent2: '#FFC93C', wall: '#171029',
      tip: '네온이 번지는 밤 — 상한 재료가 쏟아진다. 스와이프로 튕겨 내자!', speed: 144, spawnEvery: 0.84, hazardRate: 0.22, patience: 15, recipes: ['r07', 'r08', 'r09'] },
    { id: 'michelin', no: 4, name: '황금 미슐랭 고속철도', en: 'Golden Michelin Express', bossId: 'tokugawa', accent: '#FFC93C', accent2: '#FF7A1A', wall: '#1B2A52',
      tip: '황금 열차의 최종 결전 — 최고 속도! 하이퍼 컨베이어를 정복하라!', speed: 160, spawnEvery: 0.76, hazardRate: 0.28, patience: 14, recipes: ['r10', 'r11', 'r12'] }
  ];

  var RECIPES = [
    { id: 'r01', no: 1,  name: '노른자 벤또',       station: 0, need: ['rice', 'egg', 'nori'],                 effect: '최대 하트 +1',                 bonus: { hearts: 1 },   unlock: '1번 역 클리어',       hint: '아침 편의점의 고로를 꺾으면 열린다.' },
    { id: 'r02', no: 2,  name: '소시지 벤또',       station: 0, need: ['rice', 'sausage', 'nori'],           effect: '점수 획득 +10%',               bonus: { score: 0.10 }, unlock: 'PERFECT CHOP 20회',   hint: '판정 창 한가운데를 노려 정확히 자르자.' },
    { id: 'r03', no: 3,  name: '우메보시 오니기리', station: 0, need: ['rice', 'umeboshi', 'nori'],         effect: '콤보 유지 시간 +0.35초',       bonus: { comboWin: 0.35 }, unlock: '최고 콤보 20',    hint: '한 번의 콤보를 20까지 이어 보자.' },
    { id: 'r04', no: 4,  name: '에키벤 명물 벤또',  station: 1, need: ['rice', 'shrimp', 'tamago', 'nori'],  effect: 'SEND RUSH 데미지 +15%',        bonus: { send: 0.15 },  unlock: '2번 역 클리어',       hint: '신칸센 벤또역의 히카리를 꺾으면 열린다.' },
    { id: 'r05', no: 5,  name: '연어 이쿠라 벤또',  station: 1, need: ['rice', 'salmon', 'egg'],            effect: 'FLICK 피버 획득 +30%',         bonus: { flick: 0.30 }, unlock: 'FLICK 15회',           hint: '폭탄·상한 재료를 스와이프로 15번 튕겨 내자.' },
    { id: 'r06', no: 6,  name: '가라아게 벤또',     station: 1, need: ['rice', 'karaage', 'edamame', 'nori'], effect: '판정 창 +12%',              bonus: { window: 0.12 }, unlock: '2번 역 S랭크 클리어', hint: '2번 역을 하트 가득, 높은 콤보로 S랭크!' },
    { id: 'r07', no: 7,  name: '야키토리 벤또',     station: 2, need: ['rice', 'karaage', 'tamago', 'edamame'], effect: '피버 시간 +1.5초',           bonus: { feverTime: 1.5 }, unlock: '3번 역 클리어',       hint: '야간 이자카야의 간타를 꺾으면 열린다.' },
    { id: 'r08', no: 8,  name: '미드나잇 스페셜',   station: 2, need: ['rice', 'salmon', 'umeboshi', 'nori'], effect: '식칼 데미지 +10%',           bonus: { knifeDmg: 0.10 }, unlock: '3번 역 S랭크 클리어', hint: '3번 역을 S랭크로 클리어하자.' },
    { id: 'r09', no: 9,  name: '이자카야 모둠 벤또', station: 2, need: ['rice', 'shrimp', 'edamame', 'tamago'], effect: '동전 획득 +20%',             bonus: { coin: 0.20 }, unlock: 'SEND RUSH 20회',       hint: '완성 도시락을 20번 배달하면 열린다.' },
    { id: 'r10', no: 10, name: '황금 미슐랭 벤또',  station: 3, need: ['rice', 'salmon', 'shrimp', 'tamago'], effect: '모든 데미지 +15%',            bonus: { dmgAll: 0.15 }, unlock: '4번 역 클리어',       hint: '황금 셰프 도쿠가와를 꺾으면 열린다.' },
    { id: 'r11', no: 11, name: '미슐랭 타마고 벤또', station: 3, need: ['rice', 'tamago', 'egg', 'nori'],   effect: '시작 피버 게이지 +30%',        bonus: { feverStart: 30 }, unlock: '무피격 클리어 1회',   hint: '하트를 하나도 잃지 않고 역 하나를 클리어하자.' },
    { id: 'r12', no: 12, name: '하이퍼 컨베이어 벤또', station: 3, need: ['rice', 'shrimp', 'karaage', 'salmon', 'tamago'], effect: '피버 게이지 획득 +20%', bonus: { feverGain: 0.20 }, unlock: '무한 고속선 도달', hint: '4개 역을 모두 제패하고 무한 고속선을 시작하면 열린다.' }
  ];

  var RECIPE_MAP = {}, KIND_LIST = [], BOSS_MAP = {}, STATION_MAP = {};
  (function () {
    for (var i = 0; i < KIND_ORDER.length; i++) KIND_LIST.push(KIND[KIND_ORDER[i]]);
    for (var r = 0; r < RECIPES.length; r++) RECIPE_MAP[RECIPES[r].id] = RECIPES[r];
    for (var b = 0; b < BOSSES.length; b++) BOSS_MAP[BOSSES[b].id] = BOSSES[b];
    for (var s = 0; s < STATIONS.length; s++) STATION_MAP[STATIONS[s].id] = STATIONS[s];
  })();

  // 필드 기하 상수 (게임과 공유)
  var FIELD = {
    W: W, H: H,
    laneL: [18, 139, 260], laneW: 112, laneCX: [74, 195, 316],
    beltTop: 214, beltBottom: 540,
    chopY: 418, perfectWin: 24, goodWin: 56, strikeTop: 320, strikeBottom: 514,
    missY: 548,
    trayX: 14, trayY: 552, trayW: 362, trayH: 84,
    bossX: 195, bossY: 152, heroX: 195, heroY: 674,
    spawnY: 128, spawnBottomY: 150
  };

  // ---------------------------------------------------------------------------
  //  재료 10종 · 위험물 · 코인 · 하트
  // ---------------------------------------------------------------------------
  function drawIngredient(c, kindId, x, y, r, t, opts) {
    opts = opts || {};
    var k = KIND[kindId] || KIND.rice;
    r = r || 20; var s = r / 20;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.rot) c.rotate(opts.rot);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    // 둥근 배지 배경 (쇼와 포스터 원형 라벨)
    if (opts.badge !== false) {
      circle(c, 0, 0, 23); c.fillStyle = opts.done ? hexA(GOLD, 0.95) : 'rgba(247,236,214,.94)'; c.fill();
      c.save(); c.clip();
      dots(c, -23, -23, 46, 46, 5, opts.done ? INK : ORANGE, opts.done ? 0.22 : 0.14, 1.1);
      c.restore();
      circle(c, 0, 0, 23); inkStroke(c, 2.6, opts.got ? ORANGE2 : INK);
      if (opts.glow) { circle(c, 0, 0, 25); c.save(); c.globalAlpha = 0.5; inkStroke(c, 3, k.glow); c.restore(); }
    }
    var wob = opts.wobble ? Math.sin((t || 0) * 5 + x * 0.05) * 0.12 : 0;
    if (wob) c.rotate(wob);
    switch (kindId) {
      case 'rice': { // 밥 — 삼각 주먹밥
        c.beginPath(); c.moveTo(0, -15); c.quadraticCurveTo(4, -15, 16, 9); c.quadraticCurveTo(19, 15, 12, 15);
        c.lineTo(-12, 15); c.quadraticCurveTo(-19, 15, -16, 9); c.quadraticCurveTo(-4, -15, 0, -15); c.closePath();
        c.fillStyle = lg(c, 0, -15, 0, 15, ['#FFFFFF', '#F4E7C8']); c.fill(); inkStroke(c, 2.8, INK);
        rr(c, -8, 4, 16, 11, 2.5); c.fillStyle = '#1F4A3C'; c.fill(); inkStroke(c, 2.2, INK);
        c.save(); c.globalAlpha = 0.7; c.fillStyle = '#D9C69E';
        [[-6, -4], [3, -7], [6, 0], [-2, 2], [0, -11]].forEach(function (p) { c.beginPath(); c.ellipse(p[0], p[1], 1.6, 1, 0.4, 0, TAU); c.fill(); });
        c.restore(); break;
      }
      case 'nori': { // 김 — 반짝이는 직사각 시트
        c.save(); c.rotate(-0.14);
        rr(c, -15, -12, 30, 24, 4); c.fillStyle = lg(c, -15, -12, 15, 12, ['#2A6350', '#123328']); c.fill(); inkStroke(c, 2.8, INK);
        c.save(); c.strokeStyle = hexA('#8EF0D8', 0.55); c.lineWidth = 1.8; c.lineCap = 'round';
        for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-11 + i * 6, -8); c.lineTo(-6 + i * 6, -3); c.stroke(); }
        c.restore();
        c.fillStyle = hexA('#FFC93C', 0.8); c.beginPath(); c.arc(9, -8, 2.2, 0, TAU); c.fill();
        c.restore(); break;
      }
      case 'egg': { // 계란 — 올리브유 위 노른자
        c.beginPath(); c.moveTo(-14, 0); c.bezierCurveTo(-16, -9, -8, -13, -3, -9); c.bezierCurveTo(2, -15, 13, -11, 12, -2);
        c.bezierCurveTo(18, 3, 13, 12, 4, 10); c.bezierCurveTo(-2, 15, -12, 11, -10, 4); c.bezierCurveTo(-16, 4, -15, 1, -14, 0);
        c.closePath(); c.fillStyle = lg(c, -10, -12, 8, 12, ['#FFFFFF', '#F5ECDA']); c.fill(); inkStroke(c, 2.6, INK);
        circle(c, 1, 0, 6.6); c.fillStyle = rg(c, 0, -2, 0.5, 1, 1, 7, ['#FFD25A', '#FF9A1E', '#F06A0A']); c.fill(); inkStroke(c, 2, INK);
        c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(-1, -2.4, 2.2, 1.2, -0.5, 0, TAU); c.fill(); break;
      }
      case 'sausage': { // 소시지 — 사선 컷 소시지
        c.save(); c.rotate(-0.35);
        rr(c, -16, -7, 30, 14, 7); c.fillStyle = lg(c, 0, -7, 0, 7, ['#FF8552', '#D8401F', '#9C2A18']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA('#FFD9B0', 0.85); c.lineWidth = 2; c.lineCap = 'round';
        for (var j = 0; j < 3; j++) { c.beginPath(); c.moveTo(-10 + j * 7, -6); c.lineTo(-13 + j * 7, 6); c.stroke(); }
        circle(c, 15, 0, 5.2); c.fillStyle = '#FFC7B0'; c.fill(); inkStroke(c, 2, INK);
        c.fillStyle = '#E6543A'; c.beginPath(); c.arc(15, 0, 2, 0, TAU); c.fill();
        c.restore(); break;
      }
      case 'shrimp': { // 새우튀김 — 바삭 황금 튀김옷 + 빨간 꼬리
        c.save(); c.rotate(0.25);
        c.beginPath(); c.moveTo(-15, 4); c.quadraticCurveTo(-8, -13, 6, -9); c.quadraticCurveTo(14, -6, 12, 3);
        c.quadraticCurveTo(9, 12, -3, 10); c.quadraticCurveTo(-12, 10, -15, 4); c.closePath();
        c.fillStyle = lg(c, -12, -10, 10, 10, ['#FFDB8A', '#F2A63C', '#C97A1E']); c.fill(); inkStroke(c, 2.8, INK);
        c.fillStyle = hexA('#C97A1E', 0.75); [[-8, 0], [-3, -5], [3, 2], [-6, 6], [5, -5]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 1.4, 0, TAU); c.fill(); });
        // 꼬리
        c.beginPath(); c.moveTo(9, -4); c.lineTo(18, -11); c.lineTo(15, -3); c.lineTo(19, 1); c.lineTo(9, 3); c.closePath();
        c.fillStyle = '#FF6A3C'; c.fill(); inkStroke(c, 2.2, INK);
        c.restore(); break;
      }
      case 'salmon': { // 연어 — 주황 슬라이스 + 흰 지방 줄
        c.save(); c.rotate(-0.3);
        rr(c, -15, -9, 30, 18, 6); c.fillStyle = lg(c, -15, -9, 15, 9, ['#FFA36A', '#FF7A3C', '#E9502E']); c.fill(); inkStroke(c, 2.8, INK);
        c.save(); rr(c, -15, -9, 30, 18, 6); c.clip(); c.strokeStyle = 'rgba(255,240,220,.9)'; c.lineWidth = 2.4; c.lineCap = 'round';
        for (var m = 0; m < 4; m++) { c.beginPath(); c.moveTo(-13 + m * 8, -10); c.lineTo(-9 + m * 8, 10); c.stroke(); }
        c.restore(); c.restore(); break;
      }
      case 'umeboshi': { // 우메보시 — 새콤 빨간 매실
        circle(c, 0, 0, 12.5); c.fillStyle = rg(c, -4, -5, 1, 0, 0, 14, ['#FF7186', '#E63B4E', '#9E1228']); c.fill(); inkStroke(c, 2.8, INK);
        c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-4, -4.5, 3.2, 1.8, -0.6, 0, TAU); c.fill();
        c.fillStyle = '#3D8E2E'; c.beginPath(); c.ellipse(6, -10, 4.5, 2.2, -0.5, 0, TAU); c.fill(); inkStroke(c, 1.8, INK);
        break;
      }
      case 'karaage': { // 가라아게 — 바삭 닭튀김 덩어리
        [[-7, 3, 8.5], [5, 5, 8], [0, -6, 8.5]].forEach(function (p, i) {
          c.beginPath(); var cx = p[0], cy = p[1], rad = p[2];
          for (var a = 0; a < 8; a++) { var ang = a * TAU / 8 + i * 0.4, rv = rad * (0.86 + (a % 2) * 0.16); if (a === 0) c.moveTo(cx + Math.cos(ang) * rv, cy + Math.sin(ang) * rv); else c.lineTo(cx + Math.cos(ang) * rv, cy + Math.sin(ang) * rv); }
          c.closePath(); c.fillStyle = i === 2 ? '#F2B34A' : '#DD8E30'; c.fill(); inkStroke(c, 2.4, INK);
        });
        c.fillStyle = 'rgba(255,240,200,.55)'; [[-6, 0], [4, 3], [1, -8]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 1.6, 0, TAU); c.fill(); });
        break;
      }
      case 'edamame': { // 에다마메 — 초록 콩깍지
        c.save(); c.rotate(-0.35);
        c.beginPath(); c.moveTo(-16, 2); c.quadraticCurveTo(-13, -11, 0, -9); c.quadraticCurveTo(14, -8, 17, 1);
        c.quadraticCurveTo(13, 11, 0, 9); c.quadraticCurveTo(-12, 10, -16, 2); c.closePath();
        c.fillStyle = lg(c, -14, -8, 12, 8, ['#9CEB72', '#57B56B', '#3D8E2E']); c.fill(); inkStroke(c, 2.8, INK);
        c.fillStyle = '#C6FF9A'; [[-8, 0], [0, 0], [8, 0]].forEach(function (p) { c.beginPath(); c.ellipse(p[0], p[1], 4, 2.8, 0.1, 0, TAU); c.fill(); });
        c.restore(); break;
      }
      case 'tamago': { // 타마고 — 노란 계란말이
        rr(c, -15, -10, 30, 20, 5); c.fillStyle = lg(c, -15, -10, 15, 10, ['#FFF08A', '#FFD43C', '#E8A81E']); c.fill(); inkStroke(c, 2.8, INK);
        c.strokeStyle = hexA('#B07A10', 0.8); c.lineWidth = 1.8;
        c.beginPath(); c.moveTo(-10, -10); c.lineTo(-10, 10); c.moveTo(0, -10); c.lineTo(0, 10); c.moveTo(10, -10); c.lineTo(10, 10); c.stroke();
        rr(c, -3, -11, 6, 22, 1.5); c.fillStyle = '#1F4A3C'; c.fill(); inkStroke(c, 1.8, INK);
        break;
      }
      default: { circle(c, 0, 0, 12); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.4, INK); }
    }
    c.restore();
  }

  function drawHazard(c, kindId, x, y, r, t, opts) {
    opts = opts || {}; r = r || 20; var s = r / 20;
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(opts.rot || 0);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    t = t || 0;
    if (kindId === 'bomb') {
      // 위험 표지 테두리
      circle(c, 0, 0, 24); c.fillStyle = hexA(RED, 0.22); c.fill();
      circle(c, 0, 0, 24); c.setLineDash([5, 4]); inkStroke(c, 2.4, RED); c.setLineDash([]);
      // 몸통
      circle(c, 0, 3, 15); c.fillStyle = rg(c, -5, -4, 2, 0, 4, 17, ['#4A5678', '#222B46', '#0B0F1C']); c.fill(); inkStroke(c, 3, INK);
      c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-5.5, -3.5, 3.6, 2, -0.6, 0, TAU); c.fill();
      // 위험 띠
      c.save(); circle(c, 0, 3, 15); c.clip(); c.fillStyle = RED; c.fillRect(-16, 6, 32, 5); c.restore();
      // 심지 & 스파크
      c.beginPath(); c.moveTo(4, -10); c.quadraticCurveTo(9, -18, 4, -22); inkStroke(c, 3, '#8A5A2A');
      var sp = 0.8 + Math.sin(t * 22) * 0.25; star(c, 4, -24, 6.5 * sp, 2.4 * sp, 4, t * 9);
      c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.6, RED);
      circle(c, 4, -24, 2.4); c.fillStyle = '#FFF8D0'; c.fill();
      // 화난 눈
      c.fillStyle = WHITE; c.beginPath(); c.arc(-5, 0, 3, 0, TAU); c.arc(5, 0, 3, 0, TAU); c.fill();
      c.fillStyle = INK; c.beginPath(); c.arc(-5, 0.6, 1.5, 0, TAU); c.arc(5, 0.6, 1.5, 0, TAU); c.fill();
    } else {
      // 상한 재료 — 곰팡이 핀 초록 덩어리
      circle(c, 0, 0, 24); c.fillStyle = hexA('#9BE04A', 0.2); c.fill();
      circle(c, 0, 0, 24); c.setLineDash([5, 4]); inkStroke(c, 2.4, '#7ACB3A'); c.setLineDash([]);
      c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(-16, -10, -3, -12); c.quadraticCurveTo(10, -16, 14, -2);
      c.quadraticCurveTo(18, 11, 4, 13); c.quadraticCurveTo(-10, 15, -14, 4); c.closePath();
      c.fillStyle = rg(c, -4, -6, 1, 0, 2, 18, ['#B6DF6A', '#7B9B4A', '#4C6630']); c.fill(); inkStroke(c, 2.8, INK);
      c.fillStyle = hexA('#E4FF9A', 0.85); [[-7, -6], [5, -8], [8, 3], [-2, 7]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 2.1, 0, TAU); c.fill(); });
      // X자 눈
      c.strokeStyle = INK; c.lineWidth = 2.6; c.lineCap = 'round';
      [[-6, -1], [4, -1]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 3, p[1] - 3); c.lineTo(p[0] + 3, p[1] + 3); c.moveTo(p[0] + 3, p[1] - 3); c.lineTo(p[0] - 3, p[1] + 3); c.stroke(); });
      // 냄새 물결
      c.strokeStyle = hexA('#9BE04A', 0.9); c.lineWidth = 2;
      for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-10 + i * 10, -16); c.quadraticCurveTo(-14 + i * 10, -21, -10 + i * 10, -25); c.stroke(); }
      // 파리
      var fa = t * 6 + 1; c.fillStyle = INK; c.beginPath(); c.arc(15 + Math.cos(fa) * 7, -14 + Math.sin(fa * 1.3) * 5, 2.2, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(13 + Math.cos(fa) * 7, -16 + Math.sin(fa * 1.3) * 5, 2.6, 1.2, 0.5, 0, TAU); c.fill();
    }
    c.restore();
  }

  function drawGoldItem(c, x, y, r, t, opts) {
    r = r || 20; var s = r / 20, pulse = 1 + Math.sin(t * 7) * 0.07;
    c.save(); c.translate(x, y); c.scale(s * pulse, s * pulse);
    c.save(); c.globalAlpha = 0.55; star(c, 0, 0, 30, 12, 8, t * 0.9); c.fillStyle = GOLD; c.fill(); c.restore();
    circle(c, 0, 0, 22); c.fillStyle = rg(c, -6, -7, 1, 0, 0, 24, ['#FFF6C0', '#FFC93C', '#E59A1E']); c.fill(); inkStroke(c, 3, INK);
    c.save(); circle(c, 0, 0, 22); c.clip(); dots(c, -22, -22, 44, 44, 5, '#FFF8D0', 0.4, 1.2); c.restore();
    star(c, 0, 0, 12, 5.5, 5, -Math.PI / 2); c.fillStyle = '#FFFBE0'; c.fill(); inkStroke(c, 2, INK);
    c.restore();
  }

  function drawCoin(c, x, y, r, t) {
    r = r || 12; var sq = Math.abs(Math.cos((t || 0) * 3));
    c.save(); c.translate(x, y); c.scale(0.4 + sq * 0.6, 1);
    circle(c, 0, 0, r); c.fillStyle = rg(c, -3, -4, 1, 0, 0, r + 3, ['#FFF2A8', '#FFC93C', '#D8901E']); c.fill(); inkStroke(c, 2.4, INK);
    c.beginPath(); c.arc(0, 0, r * 0.55, 0, TAU); c.fillStyle = hexA('#FFF3B0', 0.7); c.fill();
    c.restore();
  }

  function drawHeart(c, x, y, r, filled, t) {
    r = r || 10; var beat = filled ? 1 + Math.sin((t || 0) * 6) * 0.06 : 1;
    c.save(); c.translate(x, y); c.scale(r / 10 * beat, r / 10 * beat);
    c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-12, -1, -10, -11, -3, -9); c.quadraticCurveTo(0, -8, 0, -5);
    c.quadraticCurveTo(0, -8, 3, -9); c.bezierCurveTo(10, -11, 12, -1, 0, 8); c.closePath();
    c.fillStyle = filled ? RED : 'rgba(20,26,46,.35)'; c.fill(); inkStroke(c, 2.4, INK);
    if (filled) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-4.2, -4.6, 2.2, 1.2, -0.5, 0, TAU); c.fill(); }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  컨베이어 벨트 · 도마 라인 · 주문 쟁반
  // ---------------------------------------------------------------------------
  function drawConveyor(c, t, opts) {
    opts = opts || {};
    var F = FIELD, i;
    var beltTop = F.beltTop, beltBot = F.beltBottom;
    // 바깥 프레임
    rr(c, 8, beltTop - 8, W - 16, beltBot - beltTop + 16, 14); c.fillStyle = NAVY2; c.fill(); inkStroke(c, 3.4, INK);
    // 3레인 벨트
    var speeds = opts.speedFactor || 1;
    for (i = 0; i < 3; i++) {
      var lx = F.laneL[i], lw = F.laneW;
      c.save(); rr(c, lx, beltTop, lw, beltBot - beltTop, 8); c.clip();
      c.fillStyle = lg(c, lx, beltTop, lx + lw, beltBot, ['#24345E', '#16223F', '#0E1730']); c.fillRect(lx, beltTop, lw, beltBot - beltTop);
      // 벨트 무늬 (아래로 흐르는 셰브론)
      var period = 46, off = ((t || 0) * 96 * speeds) % period;
      c.strokeStyle = hexA(ORANGE, 0.5); c.lineWidth = 5; c.lineCap = 'round';
      for (var yy = beltTop - period + off; yy < beltBot + period; yy += period) {
        c.beginPath(); c.moveTo(lx + 8, yy); c.lineTo(lx + lw / 2, yy + 13); c.lineTo(lx + lw - 8, yy); c.stroke();
      }
      c.strokeStyle = hexA('#FFFFFF', 0.08); c.lineWidth = 2;
      for (var y2 = beltTop - period + off; y2 < beltBot + period; y2 += period) { c.beginPath(); c.moveTo(lx + 4, y2 + 6); c.lineTo(lx + lw - 4, y2 + 6); c.stroke(); }
      // 좌우 레일 그림자
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(lx, beltTop, 6, beltBot - beltTop); c.fillRect(lx + lw - 6, beltTop, 6, beltBot - beltTop);
      c.restore();
      rr(c, lx, beltTop, lw, beltBot - beltTop, 8); inkStroke(c, 2.8, INK);
    }
    // 레인 번호 라벨
    for (i = 0; i < 3; i++) {
      var cx = F.laneCX[i];
      circle(c, cx, beltTop - 1, 13); c.fillStyle = ORANGE; c.fill(); inkStroke(c, 2.4, INK);
      txt(c, String(i + 1), cx, beltTop, 14, INK, null, 0);
    }
    // 벨트 하단 롤러
    for (i = 0; i < 3; i++) {
      var rx = F.laneL[i] + 8;
      circle(c, rx + 8, beltBot - 2, 5); c.fillStyle = '#33456F'; c.fill(); inkStroke(c, 2, INK);
      circle(c, rx + F.laneW - 24, beltBot - 2, 5); c.fillStyle = '#33456F'; c.fill(); inkStroke(c, 2, INK);
    }
  }

  function drawChopZone(c, t, opts) {
    opts = opts || {};
    var F = FIELD, i;
    var pulse = 0.55 + Math.sin((t || 0) * 4) * 0.25;
    // 도마 라인 (전체)
    c.save();
    // 중앙 라인 레이저
    var grd = c.createLinearGradient(0, F.chopY - 6, 0, F.chopY + 6);
    grd.addColorStop(0, 'rgba(255,201,60,0)'); grd.addColorStop(0.5, hexA(GOLD, 0.85)); grd.addColorStop(1, 'rgba(255,201,60,0)');
    c.fillStyle = grd; c.fillRect(10, F.chopY - 6, W - 20, 12);
    // 3개 도마
    for (i = 0; i < 3; i++) {
      var lx = F.laneL[i] + 4, lw = F.laneW - 8, y = F.chopY + 12;
      rr(c, lx, y, lw, 22, 7); c.fillStyle = lg(c, lx, y, lx, y + 22, ['#E0A45E', '#B5652E', '#7E3F1C']); c.fill(); inkStroke(c, 2.6, INK);
      // 칼자국
      c.strokeStyle = hexA('#5B2A10', 0.75); c.lineWidth = 1.6; c.lineCap = 'round';
      for (var k = 0; k < 4; k++) { c.beginPath(); c.moveTo(lx + 16 + k * 22, y + 5); c.lineTo(lx + 22 + k * 22, y + 15); c.stroke(); }
      // 글로우 라인
      c.save(); c.globalAlpha = pulse; c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.moveTo(lx + 8, F.chopY); c.lineTo(lx + lw - 8, F.chopY); c.stroke(); c.restore();
    }
    // 좌우 CHOPS 마커
    c.restore();
  }

  // 주문 쟁반: o = {recipe, need[], got[], patience, patienceMax, ready, pop}
  function drawOrderCard(c, x, y, w, h, t, o) {
    o = o || {};
    var rec = o.recipe || RECIPES[0], need = o.need || rec.need, got = o.got || [], i;
    var ready = !!o.ready;
    var pop = o.pop || 0;
    c.save();
    if (pop > 0) { var s = 1 + pop * 0.05; c.translate(x + w / 2, y + h / 2); c.scale(s, s); c.translate(-(x + w / 2), -(y + h / 2)); }
    // 쟁반 본체 (남색 옻칠 + 오렌지 테두리)
    rr(c, x, y, w, h, 14); c.fillStyle = lg(c, x, y, x, y + h, ['#2B3C6E', '#1B2A52', '#0E1730']); c.fill(); inkStroke(c, 3.2, INK);
    rr(c, x + 3, y + 3, w - 6, h - 6, 11); inkStroke(c, 1.6, ready ? GOLD : ORANGE);
    // 좌측 레시피 명판
    rr(c, x + 8, y + 8, 92, h - 16, 10); c.fillStyle = ready ? GOLD : CREAM; c.fill(); inkStroke(c, 2.4, INK);
    txt(c, '주문', x + 54, y + 20, 9, ready ? INK : ORANGE2, null, 0);
    txt(c, rec.name.length > 8 ? rec.name.slice(0, 8) : rec.name, x + 54, y + 38, rec.name.length > 6 ? 9.4 : 11.5, INK, null, 0);
    // 미니 벤또 박스
    rr(c, x + 22, y + 47, 64, 26, 6); c.fillStyle = NAVY2; c.fill(); inkStroke(c, 2, INK);
    rr(c, x + 25, y + 50, 58, 20, 4); c.fillStyle = '#F7ECD6'; c.fill();
    c.fillStyle = '#FF7A1A'; c.fillRect(x + 50, y + 50, 3, 20); c.fillRect(x + 25, y + 58, 58, 3);
    circle(c, x + 36, y + 54, 3.4); c.fillStyle = '#E63B4E'; c.fill();
    c.fillStyle = '#FFC93C'; c.fillRect(x + 41, y + 51, 6, 5);
    c.fillStyle = '#57B56B'; c.fillRect(x + 56, y + 51, 6, 5);
    c.fillStyle = '#FF8A4C'; c.fillRect(x + 66, y + 62, 8, 5);
    // 재료 칩
    var chipR = 19, chipGap = 44;
    var total = need.length;
    var startX = x + 122 + Math.max(0, (w - 122 - 12 - (total * chipGap - (chipGap - chipR * 2))) / 2) + chipR;
    for (i = 0; i < total; i++) {
      var cx = startX + i * chipGap, cy = y + 35;
      var isGot = !!got[i];
      if (isGot) { circle(c, cx, cy, chipR + 3); c.fillStyle = hexA(GOLD, 0.35); c.fill(); }
      drawIngredient(c, need[i], cx, cy, chipR * 0.82, t, { badge: true, got: isGot, done: isGot, glow: isGot, wobble: !isGot });
      if (isGot) {
        // 체크 스탬프
        c.save(); c.translate(cx + 12, cy + 10); c.rotate(-0.2);
        circle(c, 0, 0, 8); c.fillStyle = ORANGE; c.fill(); inkStroke(c, 2, INK);
        c.strokeStyle = WHITE; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-3.4, 0); c.lineTo(-0.6, 3); c.lineTo(3.6, -3); c.stroke();
        c.restore();
      }
      // 화살표
      if (i < total - 1) { txt(c, '›', cx + chipGap / 2, cy, 14, ready ? GOLD : hexA(CREAM, 0.55), null, 0); }
    }
    // 인내심(주문 시간) 바
    var pm = o.patienceMax || 16, pt = Math.max(0, o.patience == null ? pm : o.patience);
    var frac = clamp(pt / pm, 0, 1);
    var bx = x + 110, bw = w - 122, by = y + h - 14, bh = 8;
    rr(c, bx, by, bw, bh, 4); c.fillStyle = 'rgba(0,0,0,.45)'; c.fill(); inkStroke(c, 1.6, INK);
    if (bw * frac > 3) {
      rr(c, bx + 1, by + 1, Math.max(2, bw * frac - 2), bh - 2, 3);
      c.fillStyle = frac > 0.5 ? lg(c, bx, 0, bx + bw, 0, ['#57B56B', '#FFC93C']) : (frac > 0.25 ? '#FF9A1E' : RED); c.fill();
    }
    // READY 스탬프
    if (ready) {
      var bl = 0.72 + Math.sin((t || 0) * 12) * 0.28;
      c.save(); c.translate(x + w - 74, y + 22); c.rotate(-0.08 + Math.sin((t || 0) * 8) * 0.03);
      c.globalAlpha = bl; rr(c, -48, -13, 96, 26, 7); c.fillStyle = RED; c.fill(); inkStroke(c, 2.4, CREAM);
      txt(c, 'SEND RUSH!', 0, 0.5, 14.5, GOLD, INK, 3.4); c.restore();
    }
    c.restore();
  }

  function drawBentoBox(c, x, y, w, h, t, opts) {
    opts = opts || {};
    c.save();
    rr(c, x, y, w, h, 10); c.fillStyle = lg(c, x, y, x, y + h, ['#2E4076', '#1B2A52', '#0D1630']); c.fill(); inkStroke(c, 3, INK);
    rr(c, x + 4, y + 4, w - 8, h - 8, 7); c.fillStyle = '#F7ECD6'; c.fill(); inkStroke(c, 1.8, INK);
    c.fillStyle = ORANGE; c.fillRect(x + w / 2 - 1.5, y + 4, 3, h - 8); c.fillRect(x + 4, y + h / 2 - 1.5, w - 8, 3);
    // 칸별 반찬
    circle(c, x + w * 0.25, y + h * 0.27, Math.min(w, h) * 0.1); c.fillStyle = RED; c.fill(); inkStroke(c, 1.6, INK);
    c.fillStyle = GOLD; c.fillRect(x + w * 0.58, y + h * 0.16, w * 0.16, h * 0.2);
    c.fillStyle = '#57B56B'; c.fillRect(x + w * 0.14, y + h * 0.6, w * 0.16, h * 0.16);
    c.fillStyle = '#FF8A4C'; c.fillRect(x + w * 0.58, y + h * 0.6, w * 0.16, h * 0.16);
    if (opts.steam) {
      c.save(); c.strokeStyle = 'rgba(255,248,234,.8)'; c.lineWidth = 3; c.lineCap = 'round';
      for (var i = 0; i < 3; i++) {
        var sx = x + w * (0.2 + i * 0.3), sy = y - 6 - Math.sin((t || 0) * 3 + i) * 3;
        c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx - 6, sy - 10, sx, sy - 18); c.quadraticCurveTo(sx + 6, sy - 26, sx, sy - 34); c.stroke();
      }
      c.restore();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  배경 4종 (정적 캐시 + 애니메이션 레이어)
  // ---------------------------------------------------------------------------
  var BG_CACHE = {};
  var BG_PAL = [
    { sky1: '#1B2A52', sky2: '#2C4480', accent: '#FF7A1A', accent2: '#3ED6C4', floor: '#15203D' },   // 아침 편의점
    { sky1: '#15264C', sky2: '#2B4586', accent: '#FF7A1A', accent2: '#FFC93C', floor: '#101B36' },   // 신칸센 벤또역
    { sky1: '#171029', sky2: '#3A1E4A', accent: '#FF4F8B', accent2: '#FFC93C', floor: '#120C22' },   // 야간 이자카야
    { sky1: '#1B2A52', sky2: '#4A3A1E', accent: '#FFC93C', accent2: '#FF7A1A', floor: '#141B33' }    // 황금 미슐랭
  ];

  function buildBg(idx) {
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); var P = BG_PAL[idx] || BG_PAL[0];
    // 기본 하늘 그라디언트
    c.fillStyle = lg(c, 0, 0, 0, H, [P.sky1, P.sky2, P.floor]); c.fillRect(0, 0, W, H);

    if (idx === 0) {
      // 아침 편의점 — 동트는 쇼와 포스터 태양 + 선버스트 + 매장 진열대
      sunburst(c, 195, 210, 520, 26, hexA(P.accent, 0.20), 'rgba(0,0,0,0)', 0.12);
      circle(c, 195, 235, 150); c.fillStyle = rg(c, 195, 250, 20, 195, 235, 150, ['#FFE08A', '#FFB14A', '#FF7A1A']); c.fill();
      c.save(); c.globalAlpha = 0.9; circle(c, 195, 235, 150); inkStroke(c, 4, INK); c.restore();
      // 태양 속 줄무늬 (쇼와 포스터)
      c.save(); circle(c, 195, 235, 150); c.clip(); c.fillStyle = hexA('#FFE9A8', 0.55);
      for (var i = 0; i < 7; i++) c.fillRect(45, 300 + i * 22, 300, 7 + i); c.restore();
      // 24H 네온 간판
      c.save(); c.translate(300, 118); c.rotate(0.06);
      rr(c, -58, -22, 116, 46, 10); c.fillStyle = NAVY2; c.fill(); c.save(); c.shadowColor = CYAN; c.shadowBlur = 16; inkStroke(c, 3, CYAN); c.restore();
      txt(c, '24H', 0, 1, 26, CYAN, INK, 4, 'center', SERIF); c.restore();
      // 매장 선반 (좌우)
      for (var side = 0; side < 2; side++) {
        var bx = side ? 322 : 8;
        rr(c, bx, 300, 60, 250, 8); c.fillStyle = NAVY2; c.fill(); inkStroke(c, 2.8, INK);
        for (var r = 0; r < 4; r++) {
          c.fillStyle = '#2B3C6E'; c.fillRect(bx + 4, 314 + r * 58, 52, 44);
          var cols = [ORANGE, CYAN, GOLD, PINK, '#57B56B'];
          for (var g = 0; g < 4; g++) { c.fillStyle = cols[(r + g + side) % 5]; rr(c, bx + 8 + g * 12, 324 + r * 58 + (g % 2) * 5, 9, 26 - (g % 2) * 5, 2); c.fill(); }
          c.fillStyle = ORANGE; c.fillRect(bx + 2, 358 + r * 58, 56, 4);
        }
      }
      // 바닥 타일
      c.fillStyle = hexA('#FFFFFF', 0.05); for (var ty = 560; ty < 640; ty += 22) c.fillRect(0, ty, W, 2);
    } else if (idx === 1) {
      // 신칸센 벤또역 — 역 지붕 아치 + 전광판 + 신칸센 차체
      sunburst(c, 195, 150, 500, 30, hexA(P.accent, 0.16), 'rgba(0,0,0,0)', -0.1);
      // 지붕 트러스
      c.fillStyle = '#0F1A36'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 86); c.lineTo(0, 86); c.closePath(); c.fill();
      c.strokeStyle = hexA(ORANGE, 0.8); c.lineWidth = 4;
      for (var it = 0; it < 7; it++) { c.beginPath(); c.moveTo(it * 62, 8); c.lineTo(it * 62 + 31, 80); c.lineTo(it * 62 + 62, 8); c.stroke(); }
      // 신칸센 차체 (우→좌 질주)
      c.save(); c.translate(0, 250);
      c.beginPath(); c.moveTo(-20, -46); c.lineTo(230, -46); c.quadraticCurveTo(310, -42, 344, 12); c.quadraticCurveTo(300, 46, 230, 46); c.lineTo(-20, 46); c.closePath();
      c.fillStyle = lg(c, 0, -46, 0, 46, ['#F7ECD6', '#DCD3BE']); c.fill(); inkStroke(c, 3.4, INK);
      c.fillStyle = NAVY; c.fillRect(-20, 22, 360, 14);
      c.fillStyle = ORANGE; c.fillRect(-20, 36, 360, 8);
      // 창문
      c.fillStyle = '#1B2A52'; for (var w = 0; w < 4; w++) { rr(c, 18 + w * 62, -26, 46, 30, 8); c.fill(); inkStroke(c, 2.2, INK); c.fillStyle = hexA(CYAN, 0.35); c.fillRect(22 + w * 62, -22, 12, 22); c.fillStyle = '#1B2A52'; }
      c.restore();
      // 역명판
      c.save(); c.translate(195, 130);
      rr(c, -110, -22, 220, 44, 8); c.fillStyle = '#F7ECD6'; c.fill(); inkStroke(c, 3, INK);
      txt(c, 'べんとう駅', 0, -6, 17, INK, null, 0);
      txt(c, 'EKIBEN STATION', 0, 12, 9.5, ORANGE2, null, 0);
      c.restore();
      // 발차 안내판
      c.save(); c.translate(300, 178); rr(c, -56, -18, 112, 38, 6); c.fillStyle = NAVY2; c.fill(); inkStroke(c, 2.4, INK);
      txt(c, 'のぞみ 019', 0, -5, 11, GOLD, null, 0); txt(c, '発車 0分前', 0, 9, 9, CYAN, null, 0); c.restore();
      // 바닥 노란 점자블록
      c.fillStyle = hexA(GOLD, 0.35); c.fillRect(0, 560, W, 14);
    } else if (idx === 2) {
      // 야간 이자카야 — 자정 남색 골목 + 붉은 등롱 + 네온 간판
      sunburst(c, 195, 190, 520, 24, hexA(P.accent, 0.14), 'rgba(0,0,0,0)', 0.05);
      circle(c, 300, 110, 62); c.fillStyle = rg(c, 286, 96, 4, 290, 100, 70, ['#FFF3C0', '#FFD76A', '#E8A81E']); c.fill();
      c.save(); circle(c, 300, 110, 62); inkStroke(c, 3, INK); c.restore();
      // 건물 실루엣
      c.fillStyle = '#0F0A1C';
      c.fillRect(0, 230, 84, 330); c.fillRect(306, 250, 84, 310);
      c.save(); c.globalAlpha = 0.9; c.fillStyle = hexA('#FFC93C', 0.55);
      for (var ww = 0; ww < 6; ww++) { c.fillRect(14, 250 + ww * 46, 22, 24); c.fillRect(352, 268 + ww * 44, 22, 24); c.fillRect(46, 250 + ww * 46, 18, 24); c.fillRect(320, 268 + ww * 44, 18, 24); }
      c.restore();
      // 네온 세로 간판
      var signs = [['酒', 0, P.accent, 70, 300], ['弁', 1, CYAN, 333, 330], ['当', 0, GOLD, 70, 396]];
      signs.forEach(function (sg) {
        c.save(); c.translate(sg[3], sg[4]);
        rr(c, -18, -32, 36, 64, 6); c.fillStyle = 'rgba(10,8,20,.9)'; c.fill(); c.shadowColor = sg[2]; c.shadowBlur = 14; inkStroke(c, 2.6, sg[2]); c.shadowBlur = 0;
        txt(c, sg[0], 0, 0, 24, sg[2], INK, 3.5); c.restore();
      });
      // 바닥 반사
      c.fillStyle = hexA(P.accent, 0.10); c.fillRect(0, 560, W, 80);
    } else {
      // 황금 미슐랭 고속철도 — 금빛 아르데코 열차 실내
      sunburst(c, 195, 230, 540, 28, hexA(GOLD, 0.20), 'rgba(0,0,0,0)', 0.1);
      // 아르데코 아치
      c.save(); c.strokeStyle = hexA(GOLD, 0.6); c.lineWidth = 5;
      for (var a = 0; a < 3; a++) { c.beginPath(); c.arc(195, 400, 150 + a * 34, Math.PI, 0); c.stroke(); }
      c.restore();
      // 창문 (속도선)
      rr(c, 26, 250, 110, 150, 46); c.fillStyle = '#0E1730'; c.fill(); inkStroke(c, 3.4, GOLD);
      rr(c, 254, 250, 110, 150, 46); c.fillStyle = '#0E1730'; c.fill(); inkStroke(c, 3.4, GOLD);
      c.save(); rr(c, 26, 250, 110, 150, 46); c.clip(); c.strokeStyle = hexA(GOLD, 0.5); c.lineWidth = 2;
      for (var sl = 0; sl < 7; sl++) { c.beginPath(); c.moveTo(26, 270 + sl * 20); c.lineTo(136, 262 + sl * 20); c.stroke(); } c.restore();
      c.save(); rr(c, 254, 250, 110, 150, 46); c.clip(); c.strokeStyle = hexA(ORANGE, 0.5); c.lineWidth = 2;
      for (var sl2 = 0; sl2 < 7; sl2++) { c.beginPath(); c.moveTo(254, 262 + sl2 * 20); c.lineTo(364, 270 + sl2 * 20); c.stroke(); } c.restore();
      // 샹들리에 별
      c.save(); c.translate(195, 116); star(c, 0, 0, 26, 11, 5, -Math.PI / 2); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.6, INK);
      c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 3; c.beginPath(); c.moveTo(0, -34); c.lineTo(0, -26); c.stroke(); c.restore();
      // 미슐랭 별 3개
      for (var ms = 0; ms < 3; ms++) { star(c, 148 + ms * 47, 322, 13, 5.6, 5, -Math.PI / 2); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2, INK); }
      // 골드 패널 라인
      c.fillStyle = hexA(GOLD, 0.18); c.fillRect(0, 556, W, 10);
      c.fillStyle = hexA(GOLD, 0.10); c.fillRect(0, 578, W, 4);
    }
    // 하프톤 텍스처 (전체 인쇄 느낌)
    dots(c, 0, 0, W, 640, 14, '#000000', 0.10, 1.3);
    return cv;
  }

  function getBg(idx) { if (!BG_CACHE[idx]) BG_CACHE[idx] = buildBg(idx); return BG_CACHE[idx]; }
  function clearBgCache() { BG_CACHE = {}; }

  function drawStationBg(c, stationIdx, t) {
    var idx = clamp(stationIdx | 0, 0, 3);
    c.drawImage(getBg(idx), 0, 0);
    t = t || 0;
    if (idx === 0) {
      // 증기 & 반짝임
      steamPuff(c, 60 + Math.sin(t * 0.7) * 8, 236, 26, t, 0.22);
      steamPuff(c, 330 + Math.cos(t * 0.6) * 8, 250, 22, t + 1.3, 0.2);
      c.save(); c.globalAlpha = 0.5 + Math.sin(t * 2) * 0.18; circle(c, 195, 235, 152); inkStroke(c, 2, hexA(GOLD, 0.5)); c.restore();
    } else if (idx === 1) {
      // 신칸센 속도선 & 깜빡이는 전광판
      c.save(); c.strokeStyle = hexA(CREAM, 0.35); c.lineCap = 'round';
      for (var i = 0; i < 8; i++) {
        var y = 212 + i * 11, x = ((t * 420 + i * 73) % 520) - 80;
        c.lineWidth = 2 + (i % 3); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + (i % 4) * 16, y); c.stroke();
      }
      c.restore();
      c.save(); c.globalAlpha = 0.4 + Math.sin(t * 4) * 0.3; c.fillStyle = CYAN; c.fillRect(252, 186, 8, 8); c.restore();
      steamPuff(c, 195, 300, 30, t, 0.25);
    } else if (idx === 2) {
      // 등롱 흔들림 & 네온 반짝임
      drawLantern(c, 40, 152, 0.9, t * 1.2, RED);
      drawLantern(c, 350, 176, 0.8, t * 1.1 + 1, ORANGE);
      c.save(); c.globalAlpha = 0.40 + Math.sin(t * 5) * 0.25; c.fillStyle = PINK; c.fillRect(50, 368, 40, 3); c.fillRect(300, 398, 46, 3); c.restore();
      steamPuff(c, 195, 320, 34, t, 0.22);
    } else {
      // 황금 반짝임
      for (var g = 0; g < 10; g++) {
        var gx = (g * 97 + 30) % W, gy = 100 + (g * 61) % 420, ga = 0.3 + 0.5 * Math.abs(Math.sin(t * 3 + g * 1.7));
        c.save(); c.globalAlpha = ga; star(c, gx, gy, 5, 2, 4, t + g); c.fillStyle = GOLD; c.fill(); c.restore();
      }
      c.save(); c.globalAlpha = 0.3 + Math.sin(t * 2.4) * 0.2; c.fillStyle = GOLD; c.fillRect(0, 566, W, 3); c.restore();
    }
  }

  // ---------------------------------------------------------------------------
  //  소품: 등롱 · 증기 · 슬래시 · 스파클
  // ---------------------------------------------------------------------------
  function drawLantern(c, x, y, s, t, color) {
    c.save(); c.translate(x, y); c.rotate(Math.sin(t || 0) * 0.12); c.scale(s || 1, s || 1);
    c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -26); c.lineTo(0, -14); c.stroke();
    c.beginPath(); c.ellipse(0, 0, 17, 21, 0, 0, TAU); c.fillStyle = rg(c, -5, -6, 2, 0, 0, 24, ['#FF8A5A', color || RED, '#8E1226']); c.fill(); inkStroke(c, 2.8, INK);
    c.strokeStyle = hexA('#3A0E12', 0.55); c.lineWidth = 1.6;
    for (var i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-16, i * 9); c.quadraticCurveTo(0, i * 9 + 4, 16, i * 9); c.stroke(); }
    c.fillStyle = INK; c.fillRect(-10, -24, 20, 6); c.fillRect(-8, 20, 16, 6);
    txt(c, '弁当', 0, 1, 11, GOLD, INK, 2.4); c.restore();
  }

  function steamPuff(c, x, y, r, t, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 0.25 : alpha;
    for (var i = 0; i < 4; i++) {
      var ph = ((t || 0) * 0.5 + i * 0.25) % 1;
      var px = x + Math.sin(ph * 6 + i) * r * 0.5, py = y - ph * r * 2.4;
      circle(c, px, py, r * (0.3 + ph * 0.5) * (1 - ph * 0.4)); c.fillStyle = CREAM; c.fill();
    }
    c.restore();
  }

  function drawSlashArc(c, x, y, r, ang, p, color) {
    // x,y 중심에서 ang 방향으로 번쩍이는 참격 호 (p: 0..1 진행도)
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    var a = clamp(p == null ? 0.5 : p, 0, 1);
    c.globalAlpha = 1 - a;
    c.strokeStyle = color || GOLD; c.lineWidth = 7 * (1 - a * 0.6); c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, (r || 56) * (0.55 + a * 0.6), -0.9 + a * 0.5, 0.9 + a * 0.3); c.stroke();
    c.strokeStyle = WHITE; c.lineWidth = 3 * (1 - a * 0.6);
    c.beginPath(); c.arc(0, 0, (r || 56) * (0.55 + a * 0.6) - 4, -0.8 + a * 0.5, 0.75 + a * 0.3); c.stroke();
    c.restore();
  }

  function sparkle(c, x, y, r, color, a) {
    c.save(); c.globalAlpha = a == null ? 0.8 : a; star(c, x, y, r, r * 0.32, 4, 0); c.fillStyle = color || GOLD; c.fill(); c.restore();
  }

  // ---------------------------------------------------------------------------
  //  캐릭터: 셰프 켄타 · 라이벌 보스 4종 · 배달 드론
  // ---------------------------------------------------------------------------
  function drawHero(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    var pose = opts.pose || 'idle';
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin(t * 2.4) * 2;
    // 발밑 그림자
    c.save(); c.globalAlpha = 0.28; c.beginPath(); c.ellipse(0, 62, 40, 9, 0, 0, TAU); c.fillStyle = '#000'; c.fill(); c.restore();
    // 몸통 (오렌지 핫피)
    c.save(); c.translate(0, bob);
    c.beginPath(); c.moveTo(-34, 60); c.quadraticCurveTo(-38, 10, -26, -2); c.lineTo(26, -2); c.quadraticCurveTo(38, 10, 34, 60); c.closePath();
    c.fillStyle = lg(c, -30, 0, 30, 60, ['#FF9440', '#FF7A1A', '#D9560A']); c.fill(); inkStroke(c, 3.6, INK);
    // 핫피 소매 & 등줄무늬
    c.fillStyle = NAVY; c.beginPath(); c.moveTo(-34, 22) ; c.lineTo(-12, 8); c.lineTo(0, 30); c.lineTo(12, 8); c.lineTo(34, 22); c.lineTo(34, 34); c.lineTo(0, 44); c.lineTo(-34, 34); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
    // 앞치마 명판
    rr(c, -16, 30, 32, 24, 6); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.4, INK);
    txt(c, '弁', 0, 42, 16, RED, INK, 2.4);
    // 팔 (베기 포즈면 칼 든 팔을 위로)
    var armY = pose === 'chop' ? -18 : (pose === 'cheer' ? -30 : 12);
    var armA = pose === 'chop' ? -0.5 : (pose === 'cheer' ? -2.2 : 0.2);
    c.save(); c.translate(30, 22 + armY * 0.3); c.rotate(armA);
    rr(c, -6, -6, 14, 42, 7); c.fillStyle = '#FF8A3C'; c.fill(); inkStroke(c, 3, INK);
    circle(c, 1, 38, 8); c.fillStyle = '#F2C08E'; c.fill(); inkStroke(c, 2.6, INK);
    // 식칼
    c.save(); c.translate(1, 44); c.rotate(-0.4);
    rr(c, -4, 4, 8, 18, 3); c.fillStyle = '#3B2A20'; c.fill(); inkStroke(c, 2.2, INK);
    c.beginPath(); c.moveTo(-6, 22); c.lineTo(16, 18); c.quadraticCurveTo(26, 26, 14, 34); c.lineTo(-6, 36); c.closePath();
    c.fillStyle = lg(c, -6, 22, 16, 36, ['#FFFFFF', '#C8D4E8', '#8A9AB8']); c.fill(); inkStroke(c, 2.6, INK);
    c.restore(); c.restore();
    // 머리
    circle(c, 0, -30, 27); c.fillStyle = rg(c, -8, -38, 3, 0, -28, 32, ['#FFE2C0', '#F2C08E', '#D69A64']); c.fill(); inkStroke(c, 3.6, INK);
    // 하치마키 (흰 머리띠 + 빨간 점)
    c.save(); c.beginPath(); c.rect(-28, -50, 56, 12); c.clip(); c.fillStyle = WHITE; c.fillRect(-28, -50, 56, 12); c.restore();
    circle(c, 0, -44, 4.2); c.fillStyle = RED; c.fill(); inkStroke(c, 2, INK);
    // 머리카락 (앞머리)
    c.fillStyle = '#2B2320'; c.beginPath(); c.moveTo(-24, -42); c.quadraticCurveTo(-18, -58, 0, -56); c.quadraticCurveTo(20, -58, 25, -40); c.quadraticCurveTo(12, -48, 0, -44); c.quadraticCurveTo(-12, -48, -24, -42); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
    // 표정
    if (pose === 'hurt') {
      c.strokeStyle = INK; c.lineWidth = 3.4; c.lineCap = 'round';
      [[-10, -30], [10, -30]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 4, p[1] - 4); c.lineTo(p[0] + 4, p[1] + 4); c.moveTo(p[0] + 4, p[1] - 4); c.lineTo(p[0] - 4, p[1] + 4); c.stroke(); });
    } else {
      c.fillStyle = INK; c.beginPath(); c.ellipse(-10, -30, 3.6, 5, 0, 0, TAU); c.ellipse(10, -30, 3.6, 5, 0, 0, TAU); c.fill();
      c.fillStyle = WHITE; c.beginPath(); c.arc(-11.5, -32, 1.4, 0, TAU); c.arc(8.5, -32, 1.4, 0, TAU); c.fill();
    }
    // 눈썹 & 입
    c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-17, -40); c.lineTo(-5, -37); c.moveTo(17, -40); c.lineTo(5, -37); c.stroke();
    c.beginPath(); c.moveTo(-8, -17); c.quadraticCurveTo(0, pose === 'hurt' ? -22 : -9, 8, -17); c.stroke();
    if (pose !== 'hurt') { c.fillStyle = '#8E1226'; c.beginPath(); c.moveTo(-6, -17); c.quadraticCurveTo(0, -10, 6, -17); c.closePath(); c.fill(); }
    c.restore(); c.restore();
  }

  function drawBoss(c, bossId, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    var b = BOSS_MAP[bossId] || BOSSES[0];
    var pose = opts.pose || 'idle'; var enr = opts.enrage || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin(t * 2.1 + 0.7) * 2.5;
    var shake = pose === 'hurt' ? Math.sin(t * 40) * 3 : 0;
    c.translate(shake, 0);
    // 오라 (격노)
    if (enr > 0) {
      c.save(); c.globalAlpha = 0.25 + 0.12 * Math.sin(t * 6) + enr * 0.06;
      circle(c, 0, -20, 82 + enr * 5); c.fillStyle = hexA(enr >= 2 ? RED : ORANGE, 0.5); c.fill(); c.restore();
      speedLines(c, 0, -20, 66, 92 + enr * 6, 18, ORANGE, 0.5, t, enr);
    }
    // 어깨/몸통
    c.save(); c.translate(0, bob);
    c.beginPath(); c.moveTo(-58, 64); c.quadraticCurveTo(-56, 8, -34, -2); c.lineTo(34, -2); c.quadraticCurveTo(56, 8, 58, 64); c.closePath();
    c.fillStyle = lg(c, -50, 0, 50, 60, [b.coat, b.coat2]); c.fill(); inkStroke(c, 4, INK);
    // 깃 & 앞섶
    c.beginPath(); c.moveTo(-20, -2); c.lineTo(0, 24); c.lineTo(20, -2); c.closePath(); c.fillStyle = CREAM; c.fill(); inkStroke(c, 2.8, INK);
    c.fillStyle = b.accent; c.fillRect(-44, 44, 88, 6);
    // 팔 (포즈)
    var armL = pose === 'taunt' ? -2.0 : (pose === 'hurt' ? 2.4 : 0.4), armR = pose === 'taunt' ? 2.0 : (pose === 'hurt' ? -2.4 : -0.4);
    [[-48, 14, armL], [48, 14, armR]].forEach(function (A) {
      c.save(); c.translate(A[0], A[1]); c.rotate(A[2]);
      rr(c, -10, -6, 20, 50, 10); c.fillStyle = b.coat; c.fill(); inkStroke(c, 3.4, INK);
      circle(c, 0, 46, 11); c.fillStyle = b.skin; c.fill(); inkStroke(c, 2.8, INK);
      c.restore();
    });
    // 머리
    circle(c, 0, -32, 34); c.fillStyle = rg(c, -10, -44, 4, 0, -30, 40, ['#FFF0DA', b.skin, b.skin2]); c.fill(); inkStroke(c, 4, INK);
    // 귀
    circle(c, -33, -28, 8); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    circle(c, 33, -28, 8); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    // ===== 보스별 개성 =====
    if (bossId === 'goro') {
      // 편의점 캡모자 + 콧수염 + 넥타이
      c.beginPath(); c.arc(0, -50, 34, Math.PI, 0); c.closePath(); c.fillStyle = b.cap; c.fill(); inkStroke(c, 3.6, INK);
      rr(c, -34, -52, 68, 10, 5); c.fillStyle = b.cap2; c.fill(); inkStroke(c, 2.8, INK);
      rr(c, -56, -50, 44, 12, 6); c.fillStyle = b.cap; c.fill(); inkStroke(c, 3, INK);
      txt(c, '24', 0, -62, 13, CREAM, INK, 3);
      // 콧수염
      c.fillStyle = b.hair; c.beginPath(); c.moveTo(-20, -20); c.quadraticCurveTo(-8, -28, 0, -20); c.quadraticCurveTo(8, -28, 20, -20); c.quadraticCurveTo(8, -16, 0, -22); c.quadraticCurveTo(-8, -16, -20, -20); c.closePath(); c.fill(); inkStroke(c, 2, INK);
      // 넥타이
      c.beginPath(); c.moveTo(0, 22); c.lineTo(8, 34); c.lineTo(0, 56); c.lineTo(-8, 34); c.closePath(); c.fillStyle = b.accent; c.fill(); inkStroke(c, 2.4, INK);
    } else if (bossId === 'hikari') {
      // 차장 모자 + 쪽머리 + 오렌지 스카프
      c.beginPath(); c.arc(0, -52, 33, Math.PI, 0); c.closePath(); c.fillStyle = b.cap; c.fill(); inkStroke(c, 3.6, INK);
      rr(c, -38, -54, 76, 11, 4); c.fillStyle = b.cap2; c.fill(); inkStroke(c, 2.8, INK);
      c.fillStyle = b.accent; c.fillRect(-36, -51, 72, 4);
      circle(c, 0, -62, 7); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.4, INK);
      // 머리카락
      c.fillStyle = b.hair; c.beginPath(); c.arc(0, -36, 34, Math.PI * 1.03, Math.PI * 1.97); c.quadraticCurveTo(20, -44, 0, -46); c.quadraticCurveTo(-20, -44, -32, -36); c.closePath(); c.fill();
      circle(c, -34, -14, 12); c.fillStyle = b.hair; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, 34, -14, 12); c.fillStyle = b.hair; c.fill(); inkStroke(c, 2.8, INK);
      // 스카프
      c.beginPath(); c.moveTo(-26, 4); c.quadraticCurveTo(0, 20, 26, 4); c.lineTo(30, 18); c.quadraticCurveTo(0, 34, -30, 18); c.closePath();
      c.fillStyle = b.accent; c.fill(); inkStroke(c, 3, INK);
    } else if (bossId === 'ganta') {
      // 야식 마법사 — 비틀린 하치마키 + 수염 + 등롱 지팡이
      c.save(); c.beginPath(); c.rect(-32, -52, 64, 13); c.clip(); c.fillStyle = b.cap; c.fillRect(-32, -52, 64, 13); c.restore();
      circle(c, 0, -45, 5); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2, INK);
      c.fillStyle = b.hair; c.beginPath(); c.moveTo(-24, -46); c.quadraticCurveTo(-12, -58, 0, -56); c.quadraticCurveTo(14, -58, 25, -44); c.quadraticCurveTo(12, -46, 0, -42); c.quadraticCurveTo(-12, -46, -24, -46); c.closePath(); c.fill(); inkStroke(c, 2.2, INK);
      // 수염
      c.fillStyle = b.hair; c.beginPath(); c.moveTo(-18, -16); c.quadraticCurveTo(0, -26, 18, -16); c.quadraticCurveTo(12, 6, 0, 20); c.quadraticCurveTo(-12, 6, -18, -16); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
      // 지팡이 + 등롱
      c.save(); c.translate(58, -10); c.rotate(0.12);
      c.strokeStyle = '#7E3F1C'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 40); c.lineTo(0, -46); c.stroke();
      drawLantern(c, 0, -60, 0.62, (t || 0) * 1.4, ORANGE); c.restore();
    } else {
      // 황금 셰프 도쿠가와 — 거대한 황금 토크 + 모노클 + 흰 콧수염
      c.beginPath(); c.moveTo(-30, -50); c.quadraticCurveTo(-34, -96, 0, -100); c.quadraticCurveTo(34, -96, 30, -50); c.closePath();
      c.fillStyle = lg(c, -30, -100, 30, -50, ['#FFF2A8', '#FFC93C', '#DE9E1E']); c.fill(); inkStroke(c, 3.8, INK);
      rr(c, -34, -56, 68, 14, 6); c.fillStyle = GOLD; c.fill(); inkStroke(c, 3, INK);
      star(c, 0, -76, 10, 4.6, 5, -Math.PI / 2); c.fillStyle = '#FFFBE0'; c.fill(); inkStroke(c, 1.8, INK);
      // 모노클
      circle(c, 12, -32, 11); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
      c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath(); c.moveTo(22, -26); c.quadraticCurveTo(34, -10, 30, 4); c.stroke();
      // 콧수염 (크게)
      c.fillStyle = b.hair; c.beginPath(); c.moveTo(-26, -14); c.quadraticCurveTo(-10, -24, 0, -14); c.quadraticCurveTo(10, -24, 26, -14); c.quadraticCurveTo(10, -6, 0, -14); c.quadraticCurveTo(-10, -6, -26, -14); c.closePath(); c.fill(); inkStroke(c, 2.2, INK);
      // 금빛 스카프
      c.fillStyle = b.accent; c.fillRect(-30, 6, 60, 8); inkStroke(c, 2.2, INK);
    }
    // ===== 표정 =====
    if (pose === 'hurt') {
      c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round';
      [[-12, -34], [12, -34]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 5, p[1] - 5); c.lineTo(p[0] + 5, p[1] + 5); c.moveTo(p[0] + 5, p[1] - 5); c.lineTo(p[0] - 5, p[1] + 5); c.stroke(); });
      c.beginPath(); c.ellipse(0, -14, 7, 9, 0, 0, TAU); c.fillStyle = '#8E1226'; c.fill(); inkStroke(c, 2.4, INK);
    } else {
      var eyeOpen = pose === 'taunt' ? 1.15 : 1;
      c.fillStyle = INK; c.beginPath(); c.ellipse(-12, -34, 4 * eyeOpen, 5.5 * eyeOpen, 0, 0, TAU); c.ellipse(12, -34, 4 * eyeOpen, 5.5 * eyeOpen, 0, 0, TAU); c.fill();
      c.fillStyle = WHITE; c.beginPath(); c.arc(-13.5, -36, 1.6, 0, TAU); c.arc(10.5, -36, 1.6, 0, TAU); c.fill();
      // 눈썹 (사나움)
      c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-22, -44); c.lineTo(-6, -39); c.moveTo(22, -44); c.lineTo(6, -39); c.stroke();
      // 입
      if (pose === 'taunt') { c.beginPath(); c.ellipse(0, -14, 10, 8, 0, 0, TAU); c.fillStyle = '#8E1226'; c.fill(); inkStroke(c, 2.6, INK); }
      else if (enr >= 1 || pose === 'angry') { c.beginPath(); c.moveTo(-12, -16); c.quadraticCurveTo(0, -6, 12, -16); c.quadraticCurveTo(0, -19, -12, -16); c.closePath(); c.fillStyle = '#8E1226'; c.fill(); inkStroke(c, 2.2, INK); }
      else { c.strokeStyle = INK; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -15); c.quadraticCurveTo(0, -9, 10, -15); c.stroke(); }
    }
    c.restore(); c.restore();
  }

  function drawDrone(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    c.save(); c.translate(x, y + Math.sin(t * 4) * 4); c.scale(s, s); c.rotate(Math.sin(t * 2) * 0.05);
    // 몸통
    rr(c, -26, -10, 52, 28, 12); c.fillStyle = lg(c, -26, -10, 26, 18, ['#FFF8EA', '#D9D2C0']); c.fill(); inkStroke(c, 3.4, INK);
    c.fillStyle = CYAN; c.fillRect(-24, 4, 48, 5);
    // 눈 (전면 카메라)
    circle(c, 0, -2, 8); c.fillStyle = NAVY2; c.fill(); inkStroke(c, 2.4, INK);
    circle(c, -2, -4, 2.4); c.fillStyle = CYAN; c.fill();
    // 프로펠러
    [[-30, -12], [30, -12]].forEach(function (p, i) {
      c.strokeStyle = INK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(p[0] * 0.6, -6); c.lineTo(p[0], p[1]); c.stroke();
      var bl = Math.abs(Math.cos(t * 28 + i)) * 12 + 6;
      c.beginPath(); c.ellipse(p[0], p[1] - 3, bl, 3.4, 0, 0, TAU); c.fillStyle = hexA(ORANGE, 0.85); c.fill(); inkStroke(c, 2.2, INK);
    });
    // 집게 & 도시락
    if (opts.bento !== false) {
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, 18); c.lineTo(-8, 30); c.moveTo(10, 18); c.lineTo(8, 30); c.stroke();
      rr(c, -16, 28, 32, 20, 5); c.fillStyle = NAVY; c.fill(); inkStroke(c, 2.8, INK);
      c.fillStyle = ORANGE; c.fillRect(-13, 36, 26, 3);
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  장면: 타이틀 · 허브 · 초상화 · 레시피
  // ---------------------------------------------------------------------------
  function drawTitleScene(c, t) {
    t = t || 0;
    // 쇼와 포스터 선버스트 배경
    c.fillStyle = lg(c, 0, 0, 0, H, ['#0D1630', '#1B2A52', '#2A3F78', '#0D1630']); c.fillRect(0, 0, W, H);
    sunburst(c, 195, 340, 640, 32, hexA(ORANGE, 0.34), hexA('#FFC93C', 0.06), t * 0.04);
    // 거대한 오렌지 태양 (반원)
    circle(c, 195, 400, 168); c.fillStyle = rg(c, 195, 430, 30, 195, 400, 170, ['#FFE08A', '#FF9A2E', '#F25C05']); c.fill();
    circle(c, 195, 400, 168); inkStroke(c, 5, INK);
    c.save(); circle(c, 195, 400, 168); c.clip(); c.fillStyle = hexA('#FFE9A8', 0.5);
    for (var i = 0; i < 6; i++) c.fillRect(20, 470 + i * 26, 350, 8 + i * 2); c.restore();
    // 구름 (쇼와 만화 구름)
    [[70, 250, 46], [318, 232, 40], [140, 210, 30], [260, 190, 26]].forEach(function (cl, i) {
      c.save(); c.globalAlpha = 0.85;
      circle(c, cl[0], cl[1], cl[2]); c.fillStyle = '#F7ECD6'; c.fill(); inkStroke(c, 2.4, INK);
      circle(c, cl[0] - cl[2] * 0.6, cl[1] + 6, cl[2] * 0.62); c.fillStyle = '#F7ECD6'; c.fill(); inkStroke(c, 2, INK);
      circle(c, cl[0] + cl[2] * 0.62, cl[1] + 8, cl[2] * 0.56); c.fillStyle = '#F7ECD6'; c.fill(); inkStroke(c, 2, INK); c.restore();
    });
    // 대각선 컨베이어 벨트 (타이틀 아트)
    c.save(); c.translate(195, 470); c.rotate(-0.5);
    rr(c, -280, -26, 560, 52, 22); c.fillStyle = lg(c, 0, -26, 0, 26, ['#2B3C6E', '#16223F', '#0E1730']); c.fill(); inkStroke(c, 4, INK);
    var off = (t * 70) % 54;
    c.save(); rr(c, -280, -26, 560, 52, 22); c.clip(); c.strokeStyle = hexA(ORANGE, 0.65); c.lineWidth = 7; c.lineCap = 'round';
    for (var x = -320 + off; x < 320; x += 54) { c.beginPath(); c.moveTo(x, -18); c.lineTo(x + 20, 0); c.lineTo(x, 18); c.stroke(); } c.restore();
    c.restore();
    // 흐르는 재료들 (컨베이어 위)
    var items = [['rice', W - 70, 420, 26], ['egg', W - 20, 470, 24], ['salmon', W - 108, 490, 24], ['shrimp', W - 56, 540, 24], ['umeboshi', W - 140, 548, 22]];
    items.forEach(function (it, k) {
      drawIngredient(c, it[0], it[1] + Math.sin(t * 2 + k) * 3, it[2] + Math.sin(t * 1.4 + k * 2) * 4, it[3], t, { wobble: true, rot: Math.sin(t + k) * 0.15 });
    });
    // 날아가는 벤또 (SEND RUSH)
    drawBentoBox(c, 222, 300 + Math.sin(t * 2.2) * 10, 96, 62, t, { steam: true });
    // 로켓 궤적
    c.save(); c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 5; c.setLineDash([14, 10]); c.lineDashOffset = -t * 80; c.lineCap = 'round';
    c.beginPath(); c.moveTo(280, 392); c.quadraticCurveTo(330, 360, 352, 300); c.stroke(); c.restore();
    // 라이벌 보스 4인 실루엣 (하단 대결 구도)
    drawBoss(c, 'goro', 62, 300, 0.52, t, { pose: 'taunt' });
    drawBoss(c, 'hikari', 326, 306, 0.5, t + 1, { pose: 'idle' });
    drawBoss(c, 'ganta', 46, 560, 0.5, t + 2, { pose: 'taunt' });
    drawBoss(c, 'tokugawa', 336, 572, 0.54, t + 3, { pose: 'angry', enrage: 1 });
    // 주인공 켄타 (하단 중앙)
    drawHero(c, 195, 706, 0.95, t, { pose: 'chop' });
    // 배달 드론
    drawDrone(c, 292, 216, 0.8, t);
    // 스피드 라인 & 반짝임
    speedLines(c, 195, 400, 240, 390, 32, WHITE, 0.14, t, 1);
    for (var sp = 0; sp < 8; sp++) sparkle(c, (sp * 83 + 30) % W, 180 + (sp * 57) % 360, 6 + (sp % 3) * 2, GOLD, 0.4 + 0.4 * Math.abs(Math.sin(t * 3 + sp)));
    // 하프톤
    dots(c, 0, 0, W, 200, 10, '#FF7A1A', 0.16, 1.3);
    dots(c, 0, 620, W, 180, 10, '#FFC93C', 0.12, 1.3);
  }

  function drawHubScene(c, w, h, t, opts) {
    t = t || 0; opts = opts || {};
    c.save();
    c.fillStyle = lg(c, 0, 0, 0, h, ['#1B2A52', '#0D1630']); c.fillRect(0, 0, w, h);
    sunburst(c, w * 0.5, h * 0.56, w * 0.8, 20, hexA(ORANGE, 0.25), 'rgba(0,0,0,0)', t * 0.05);
    // 카운터 & 컨베이어
    c.fillStyle = '#0E1730'; c.fillRect(0, h * 0.62, w, h * 0.38);
    rr(c, 4, h * 0.56, w - 8, h * 0.22, 8); c.fillStyle = '#24345E'; c.fill(); inkStroke(c, 2.4, INK);
    var off = (t * 44) % 30;
    c.save(); rr(c, 4, h * 0.56, w - 8, h * 0.22, 8); c.clip(); c.strokeStyle = hexA(ORANGE, 0.6); c.lineWidth = 4;
    for (var x = 4 - 30 + off; x < w; x += 30) { c.beginPath(); c.moveTo(x, h * 0.58); c.lineTo(x + 12, h * 0.67); c.lineTo(x, h * 0.76); c.stroke(); } c.restore();
    drawBentoBox(c, w * 0.5 - 34, h * 0.4 + Math.sin(t * 2) * 3, 68, 44, t, { steam: true });
    drawIngredient(c, 'rice', w * 0.18, h * 0.66, 16, t, { wobble: true });
    drawIngredient(c, 'salmon', w * 0.82, h * 0.66, 16, t + 1, { wobble: true });
    drawHero(c, w * 0.24, h * 0.42, 0.42, t, { pose: 'cheer' });
    drawDrone(c, w * 0.78, h * 0.24, 0.55, t);
    drawLantern(c, 30, 30, 0.55, t, RED);
    drawLantern(c, w - 30, 30, 0.55, t + 1, ORANGE);
    dots(c, 0, 0, w, h, 8, '#FF7A1A', 0.12, 1.1);
    c.restore();
  }

  function drawPortrait(c, who, size, t) {
    t = t || 0;
    var w = size || 168, cx = w / 2, cy = w / 2;
    c.save();
    // 배지 배경
    circle(c, cx, cy, w / 2 - 3); c.fillStyle = who === 'kenta' ? lg(c, 0, 0, 0, w, ['#FF9440', '#E5540A']) : lg(c, 0, 0, 0, w, ['#2B3C6E', '#0D1630']); c.fill();
    c.save(); circle(c, cx, cy, w / 2 - 3); c.clip();
    sunburst(c, cx, cy, w, 16, hexA(GOLD, 0.18), 'rgba(0,0,0,0)', t * 0.05);
    if (who === 'kenta') drawHero(c, cx, cy + w * 0.16, w / 210, t, { pose: 'idle' });
    else if (who === 'drone') drawDrone(c, cx, cy, w / 120, t);
    else drawBoss(c, who, cx, cy + w * 0.19, w / 205, t, { pose: 'idle' });
    c.restore();
    circle(c, cx, cy, w / 2 - 3); inkStroke(c, 4, INK);
    circle(c, cx, cy, w / 2 - 8); inkStroke(c, 2, GOLD);
    c.restore();
  }

  function drawRecipe(c, recipe, x, y, r, t, unlocked) {
    var rec = recipe || RECIPES[0]; r = r || 26;
    c.save(); c.translate(x, y); c.globalAlpha = unlocked === false ? 0.45 : 1;
    // 벤또 박스
    var bw = r * 2.3, bh = r * 1.7;
    rr(c, -bw / 2, -bh / 2, bw, bh, r * 0.3); c.fillStyle = unlocked === false ? '#3A4560' : NAVY; c.fill(); inkStroke(c, 2.6, INK);
    rr(c, -bw / 2 + 3, -bh / 2 + 3, bw - 6, bh - 6, r * 0.22); c.fillStyle = unlocked === false ? '#4A5670' : CREAM; c.fill();
    c.fillStyle = unlocked === false ? '#2A3348' : ORANGE; c.fillRect(-1.5, -bh / 2 + 3, 3, bh - 6); c.fillRect(-bw / 2 + 3, -1.5, bw - 6, 3);
    // 4칸에 재료 미니 출력 (앞 4개)
    var quad = [[-0.25, -0.24], [0.25, -0.24], [-0.25, 0.25], [0.25, 0.25]];
    for (var i = 0; i < Math.min(4, rec.need.length); i++) {
      drawIngredient(c, rec.need[i], quad[i][0] * bw, quad[i][1] * bh, r * 0.34, t, { badge: false });
    }
    if (unlocked === false) { txt(c, '🔒', 0, 0, r * 0.9, WHITE, INK, 3); }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  API 내보내기
  // ---------------------------------------------------------------------------
  var API = {
    W: W, H: H, INK: INK, FONT: FONT, SERIF: SERIF,
    PAL: { CREAM: CREAM, PAPER: PAPER, ORANGE: ORANGE, ORANGE2: ORANGE2, NAVY: NAVY, NAVY2: NAVY2, GOLD: GOLD, RED: RED, CYAN: CYAN, PINK: PINK, WHITE: WHITE, GREEN: GREEN },
    KIND: KIND, KIND_ORDER: KIND_ORDER, KIND_LIST: KIND_LIST, HAZARD: HAZARD,
    UPGRADES: UPGRADES, BOSSES: BOSSES, STATIONS: STATIONS, RECIPES: RECIPES, FIELD: FIELD,
    kindById: function (id) { return KIND[id] || KIND.rice; },
    bossById: function (id) { return BOSS_MAP[id] || BOSSES[0]; },
    stationById: function (id) { return STATION_MAP[id] || STATIONS[0]; },
    recipeById: function (id) { return RECIPE_MAP[id] || RECIPES[0]; },
    drawIngredient: drawIngredient, drawHazard: drawHazard, drawGoldItem: drawGoldItem,
    drawCoin: drawCoin, drawHeart: drawHeart,
    drawConveyor: drawConveyor, drawChopZone: drawChopZone, drawOrderCard: drawOrderCard, drawBentoBox: drawBentoBox,
    drawStationBg: drawStationBg, drawBackground: drawStationBg, clearBgCache: clearBgCache,
    drawLantern: drawLantern, steamPuff: steamPuff, drawSlashArc: drawSlashArc, sparkle: sparkle,
    drawHero: drawHero, drawBoss: drawBoss, drawDrone: drawDrone,
    drawTitleScene: drawTitleScene, drawHubScene: drawHubScene, drawPortrait: drawPortrait, drawRecipe: drawRecipe
  };
  API.fns = ['drawIngredient', 'drawHazard', 'drawGoldItem', 'drawCoin', 'drawHeart', 'drawConveyor', 'drawChopZone', 'drawOrderCard', 'drawBentoBox', 'drawStationBg', 'drawLantern', 'steamPuff', 'drawSlashArc', 'sparkle', 'drawHero', 'drawBoss', 'drawDrone', 'drawTitleScene', 'drawHubScene', 'drawPortrait', 'drawRecipe'];
  return API;
})();
