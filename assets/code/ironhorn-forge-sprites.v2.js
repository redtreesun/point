/* ============================================================================
 * ironhorn-forge-sprites.v2.js — [022] 쇠뿔 대장간: 리듬 단조 격투 ULTRA v2.0 코드 아트 모듈
 * 「꺼져 가는 불의 일지」 — 조선 수묵 붓터치 × 암전 시네마 컷인/대장장 일지
 *   v1.0 assets/code/ironhorn-forge-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/022-ironhorn-forge-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · Portraits — 초상화 7인(불이·쇠할매·깜부기·뿔대감·이글·쇠별왕 + 불의 일지/나레이터)
 *                 × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
 *   · Backgrounds — 4개 화산 대장간 강화(오프스크린 베이크 + 패럴랙스 레이어 + 불티/연기/사슬/별똥별)
 *   · StoryBg — 10시퀀스 스토리 배경 + 대장장 일지 페이지 + 암전 시네마 시퀀스 카드
 *   · FX — 만화 임팩트 프레임 · 암전 시네마 컷인(레터박스+인주 도장) · 가드 플래시 · 불티 파편 · 먹 참격
 *   · Scenes — 타이틀 v2 · 진엔딩 「꺼지지 않는 불의 일지」 씬/카드
 *   · PaletteFX — 팔레트/필터 6종 실시간 스위처: none · ink · sepia · ember · frost · night
 * 사용: <script src="../code/ironhorn-forge-sprites.v2.js"></script> → window.IronhornForgeSpritesV2
 *   예) IronhornForgeSpritesV2.Portraits.draw(ctx, 'buli', 'resolve', 168, {t: 1.2});
 *       IronhornForgeSpritesV2.Backgrounds.draw(ctx, 1, t, {cam: 6});
 *       IronhornForgeSpritesV2.setFilter('ember'); IronhornForgeSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/ironhorn-forge-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
/* ============================================================================
 *  IronhornForgeSprites — 쇠뿔 대장간: 리듬 단조 격투 ULTRA 코드 아트 모듈
 *  (#022 도깨비 대장간 → 망치 단조 타이밍 × 제련 명검 실전 요괴 격파 액션 RPG)
 *
 *  화풍: 조선 수묵 강렬 붓터치 × 화산 용광로 불티 명암
 *   (한지 먹빛 · 굵은 붓 터치 · 인주 붉은 도장 · 용광로 불티 · 안료 번짐)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 공용 코드 에셋:
 *   · 견습 대장장 불이 / 쇠할매 / 대장장 도깨비 보스 4종(깜부기·뿔대감·이글·쇠별왕)
 *   · 광석 10종(무쇠·참숯·불똥석·쇠뿔가루·은광석·용암핵·흑요석·별철·청동·신철)
 *   · 4개 화산 대장간 배경(마을 흙가마 → 쇠뿔 석굴 → 용암 폭포 → 천상 불꽃 제단)
 *   · 온도 게이지 · 모루 · 쇠망치 · 제련 명검 · 전설 병기 12종 · 타이틀·허브 장면
 *
 *  POINT STUDIO 공용 에셋 — assets/code/ironhorn-forge-sprites.js
 * ========================================================================== */
var S = (function () {
  'use strict';

  var W = 390, H = 800, TAU = Math.PI * 2;
  var INK = '#1A1410', INK2 = '#2A211C', PAPER = '#F3E7CF', PAPER2 = '#DEC9A4';
  var EMBER = '#FF6B1A', EMBER2 = '#D94A0C', GOLD = '#FFC83C', CRIMSON = '#B5281C', LAVA = '#FF3D1A';
  var STEEL = '#A9BEC8', STEEL2 = '#56717F', DEEP = '#213446', ASH = '#6B6158', WHITE = '#FFF6E4', JADE = '#4FA88A', HOT = '#FFE9A8';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  // ---------------------------------------------------------------------------
  //  공용 수학 · 붓터치 유틸
  // ---------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hexA(hex, a) {
    hex = String(hex || '#000').replace('#', '');
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    var n = parseInt(hex, 16);
    if (isNaN(n)) return 'rgba(0,0,0,' + a + ')';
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
  function inkStroke(c, w, color) { c.lineWidth = w || 3; c.strokeStyle = color || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
    c.save(); c.font = '900 ' + size + 'px ' + (font || FONT); c.textAlign = align || 'center'; c.textBaseline = 'middle';
    if (stroke) { c.lineWidth = sw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = fill; c.fillText(s, x, y); c.restore();
  }
  // 붓 터치 스트로크 (삐뚤빐뚤한 세 겹 선)
  function brushStroke(c, pts, w, color, alpha, seed) {
    c.save(); c.strokeStyle = color || INK; c.globalAlpha = alpha == null ? 0.9 : alpha; c.lineCap = 'round'; c.lineJoin = 'round';
    for (var k = 0; k < 3; k++) {
      c.lineWidth = Math.max(0.7, w * (k === 0 ? 1 : 0.42));
      c.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var jx = (hash((seed || 0) + i * 5.1 + k * 13.7) - 0.5) * w * 0.4;
        var jy = (hash((seed || 0) + i * 9.3 + k * 7.9) - 0.5) * w * 0.4;
        if (i === 0) c.moveTo(pts[i][0] + jx, pts[i][1] + jy); else c.lineTo(pts[i][0] + jx, pts[i][1] + jy);
      }
      c.stroke();
    }
    c.restore();
  }
  // 먹 번짐 워시
  function inkCloud(c, x, y, w, h, color, alpha, seed) {
    c.save();
    for (var i = 0; i < 5; i++) {
      var cx = x + (hash((seed || 0) + i * 3.3) - 0.5) * w, cy = y + (hash((seed || 0) + i * 5.7) - 0.5) * h;
      var rx = Math.max(4, w * (0.32 + hash((seed || 0) + i * 1.9) * 0.45)), ry = Math.max(4, h * (0.28 + hash((seed || 0) + i * 2.7) * 0.4));
      var g = c.createRadialGradient(cx, cy, 1, cx, cy, Math.max(rx, ry));
      g.addColorStop(0, hexA(color || INK, (alpha == null ? 0.5 : alpha))); g.addColorStop(1, hexA(color || INK, 0));
      c.fillStyle = g; c.beginPath(); c.ellipse(cx, cy, rx, ry, hash((seed || 0) + i) * 1.5, 0, TAU); c.fill();
    }
    c.restore();
  }
  // 먹물 튀김
  function drawInkSplat(c, x, y, r, n, color, alpha, seed) {
    c.save(); c.fillStyle = color || INK; c.globalAlpha = alpha == null ? 0.5 : alpha;
    for (var i = 0; i < (n || 12); i++) {
      var a = hash((seed || 0) + i * 3.1) * TAU, d = r * (0.15 + hash((seed || 0) + i * 7.7) * 0.95);
      var rr0 = r * (0.04 + hash((seed || 0) + i * 1.3) * 0.13);
      c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.9, rr0, 0, TAU); c.fill();
    }
    c.restore();
  }
  // 굵은 붓 원(엔소) 링
  function drawBrushRing(c, x, y, r0, r1, color, seed, alpha, segs) {
    c.save(); c.strokeStyle = color || INK; c.lineCap = 'round'; c.globalAlpha = alpha == null ? 0.8 : alpha;
    var n = segs || 26;
    for (var i = 0; i < n; i++) {
      var a0 = (i / n) * TAU, a1 = ((i + 1.15) / n) * TAU;
      var rr0 = lerp(r0, r1, hash((seed || 0) + i * 2.3) * 0.35);
      c.lineWidth = Math.max(1.2, (r1 - r0) * (0.35 + hash((seed || 0) + i * 4.1) * 0.5));
      c.beginPath(); c.arc(x, y, (r0 + r1) / 2 + (hash((seed || 0) + i * 6.7) - 0.5) * (r1 - r0) * 0.5, a0, a1); c.stroke();
    }
    c.restore();
  }
  function drawSpark(c, x, y, r, t, color) {
    r = r || 10; t = t || 0;
    c.save(); c.translate(x, y); c.rotate((t || 0) * 0.6);
    c.fillStyle = color || GOLD; c.globalAlpha = 0.95;
    star(c, 0, 0, r, r * 0.32, 4, 0); c.fill();
    c.fillStyle = WHITE; star(c, 0, 0, r * 0.48, r * 0.16, 4, 0); c.fill();
    c.restore();
  }
  function drawSlashArc(c, x, y, r, ang, p, color) {
    r = r || 54; p = clamp(p == null ? 0.3 : p, 0, 1); ang = ang || 0;
    c.save(); c.translate(x, y); c.rotate(ang);
    c.globalAlpha = clamp(1 - p * 0.85, 0, 1); c.strokeStyle = color || GOLD; c.lineCap = 'round';
    var sweep = 1.9;
    for (var k = 0; k < 3; k++) {
      c.lineWidth = Math.max(1.5, (13 - k * 4) * (1 - p * 0.35));
      c.beginPath(); c.arc(0, 0, r * (1 - k * 0.09) + p * 12, -sweep / 2 + (p - 0.3) * 0.5, sweep / 2 + (p - 0.3) * 0.5); c.stroke();
    }
    c.save(); c.globalAlpha *= 0.5; c.strokeStyle = WHITE; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 0, r * 0.98 + p * 12, -sweep / 2 + 0.25, sweep / 2 - 0.25); c.stroke(); c.restore();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  데이터: 광석 · 강화 · 보스 · 대장간 · 전설 병기 · 필드
  // ---------------------------------------------------------------------------
  var ORE = {
    mudiron:    { id: 'mudiron',    name: '무쇠',     en: 'Mud Iron',    color: '#5C6670', color2: '#2E363E', glow: '#FFB35A', emoji: '⛓️', desc: '흙가마에서 캐낸 묵직한 첫 쇠덩이.' },
    charcoal:   { id: 'charcoal',   name: '참숯',     en: 'Charcoal',    color: '#2B2622', color2: '#0F0D0B', glow: '#FF6B1A', emoji: '🪵', desc: '용광로를 살리는 참숯 — 불티가 오래 간다.' },
    emberstone: { id: 'emberstone', name: '불똥석',   en: 'Ember Stone', color: '#FF8A3C', color2: '#C8331F', glow: '#FFC83C', emoji: '🔥', desc: '불티가 잉태된 붉은 광석.' },
    horntalc:   { id: 'horntalc',   name: '쇠뿔가루', en: 'Horn Talc',   color: '#D8C4A2', color2: '#8E7552', glow: '#FFE9A8', emoji: '🦌', desc: '쇠뿔을 갈아 만든 담금질 약재.' },
    silvervein: { id: 'silvervein', name: '은광석',   en: 'Silver Vein', color: '#D5DEE4', color2: '#7C8D98', glow: '#FFFFFF', emoji: '🥈', desc: '은빛 결이 흐르는 광석.' },
    lavacore:   { id: 'lavacore',   name: '용암핵',   en: 'Lava Core',   color: '#FF5A1E', color2: '#8A1B0C', glow: '#FFC83C', emoji: '🌋', desc: '용암 폭포 속에서 식지 않은 핵.' },
    obsidian:   { id: 'obsidian',   name: '흑요석',   en: 'Obsidian',    color: '#2E2A44', color2: '#0D0B16', glow: '#9B8CFF', emoji: '🖤', desc: '날카롭게 갈라지는 검은 유리.' },
    stariron:   { id: 'stariron',   name: '별철',     en: 'Star Iron',   color: '#3C4A6A', color2: '#161E34', glow: '#9FD8FF', emoji: '⭐', desc: '하늘에서 떨어진 별의 쇠.' },
    bronze:     { id: 'bronze',     name: '청동',     en: 'Bronze',      color: '#C98E3C', color2: '#7A4E1A', glow: '#FFD98A', emoji: '🥉', desc: '쇠뿔 석굴의 낡은 청동 주괴.' },
    mythiron:   { id: 'mythiron',   name: '신철',     en: 'Myth Iron',   color: '#E8E2D0', color2: '#8EA6C0', glow: '#FFC83C', emoji: '✨', desc: '천상 불꽃으로만 벼려지는 전설의 쇠.' }
  };
  var ORE_ORDER = ['mudiron', 'charcoal', 'emberstone', 'horntalc', 'silvervein', 'lavacore', 'obsidian', 'stariron', 'bronze', 'mythiron'];

  var UPGRADES = [
    { id: 'hammer', name: '쇠부리 망치', icon: '🔨', color: '#FF6B1A', desc: '단조 판정 창 +8% / Lv · FORGE PERFECT 일섬 +1.5 / Lv', long: '묵직한 쇠부리 망치 — 황금 구간 판정이 넓어지고 PERFECT 단조마다 일섬 게이지가 더 찬다.', costs: [60, 120, 200, 320] },
    { id: 'bellows', name: '용광로 풀무', icon: '🌬️', color: '#C8331F', desc: '온도 게이지 속도 -7% / Lv · QUAKE SLASH 데미지 +8% / Lv', long: '풀무로 바람을 고르게 불어넣어 불티가 천천히 흐르게 하고, 일섬의 위력을 키운다.', costs: [60, 120, 200, 320] },
    { id: 'quench', name: '담금질 물통', icon: '💧', color: '#4FA8C8', desc: '가드 판정 창 +12% / Lv · 가드 반격 데미지 +1.5 / Lv', long: '벼린 검을 담근 물 — 도깨비 습격을 받아치는 가드 창이 넓어지고 반격이 강해진다.', costs: [60, 120, 200, 320] },
    { id: 'ore', name: '화산 광석', icon: '⛏️', color: '#FFC83C', desc: 'SLASH 데미지 +2 / Lv · 동전 획득 +8% / Lv', long: '용광로에 넣는 광석 — 시험 베기의 한 방이 무거워지고 동전이 더 쏟아진다.', costs: [60, 120, 200, 320] }
  ];

  var BOSSES = [
    { id: 'kkambugi', name: '불똥 도깨비 깜부기', title: '흙가마의 불똥 대장', stationId: 'claykiln', hp: 130, reward: 60,
      skin: '#C8693E', skin2: '#93421F', belly: '#E9AC76', hair: '#2A1C14', horn: '#F0D8B0', horn2: '#8E6B42',
      armor: '#7A3E22', metal: '#D9B36A', eye: '#FFD34D', accent: '#FF6B1A', aura: '#FF8A3C', hornLen: 30,
      quote: ['흙가마는 내 놀이터다!', '불티 맞고 눈썹 그을려 볼 테냐?', '도깨비 방망이로 두드려 주지!'] },
    { id: 'ppuldaegam', name: '쇠뿔 장수 뿔대감', title: '쇠뿔 석굴의 뿔왕', stationId: 'ironhorn', hp: 230, reward: 95,
      skin: '#5E7A8C', skin2: '#33495A', belly: '#93AEBD', hair: '#161B22', horn: '#BCCDDA', horn2: '#4E6374',
      armor: '#2E3B48', metal: '#9FB6C0', eye: '#FFD34D', accent: '#9FD8FF', aura: '#7FC8FF', hornLen: 74,
      quote: ['쇠뿔에 받히면 뼈도 부서진다!', '석굴의 쇠는 전부 내 것이다!', '네 망치보다 내 뿔이 무겁지!'] },
    { id: 'igeul', name: '용암 대장 도깨비 이글', title: '용암 폭포의 불괴', stationId: 'lavafall', hp: 360, reward: 135,
      skin: '#C4401F', skin2: '#6E1A0C', belly: '#FF8A3C', hair: '#FFC83C', horn: '#3A2018', horn2: '#120A08',
      armor: '#3A1A12', metal: '#FFB03A', eye: '#FFF07A', accent: '#FF3D1A', aura: '#FF5A1E', hornLen: 40,
      quote: ['이 몸은 용암으로 벼려졌다!', '검? 내 숨결에 녹아 버릴 것을!', '폭포처럼 쏟아지는 불을 받아라!'] },
    { id: 'sseolbyeol', name: '천상 대장장 쇠별왕', title: '천상 불꽃 제단의 신장', stationId: 'heavenforge', hp: 520, reward: 190,
      skin: '#E8D6B0', skin2: '#A88F62', belly: '#FFF3D0', hair: '#FFF6E4', horn: '#FFE066', horn2: '#B8862A',
      armor: '#2E4A6E', metal: '#FFC83C', eye: '#8FD8FF', accent: '#FFC83C', aura: '#FFE9A8', hornLen: 52,
      quote: ['별 하나, 별 둘… 별 셋은 내 망치다!', '천상의 불꽃 앞에 무릎 꿇어라!', '마지막 망치질은 하늘이 울린다!'] }
  ];

  var STATIONS = [
    { id: 'claykiln', no: 1, name: '마을 흙가마', en: 'Village Clay Kiln', bossId: 'kkambugi', accent: '#FF6B1A', accent2: '#FFC83C', wall: '#2A1B12',
      tip: '해 질 녘 흙가마 — 불티가 천천히 흐른다. 황금 구간에서 첫 망치질을!', gaugeSpeed: 0.62, threatEvery: 2.9, telegraph: 0.95, reward: 60, weapons: ['w01', 'w02', 'w03'] },
    { id: 'ironhorn', no: 2, name: '쇠뿔 석굴', en: 'Ironhorn Cavern', bossId: 'ppuldaegam', accent: '#9FD8FF', accent2: '#FF6B1A', wall: '#15242E',
      tip: '거대한 쇠뿔이 감돈다 — 온도 게이지가 빨라지고 습격이 잦아진다!', gaugeSpeed: 0.78, threatEvery: 2.6, telegraph: 0.9, reward: 95, weapons: ['w04', 'w05', 'w06'] },
    { id: 'lavafall', no: 3, name: '용암 폭포', en: 'Lava Falls', bossId: 'igeul', accent: '#FF3D1A', accent2: '#FFC83C', wall: '#2A0F08',
      tip: '폭포처럼 불이 쏟아진다 — 불티가 빠르다. 가드로 받아쳐 일섬을 노려라!', gaugeSpeed: 0.94, threatEvery: 2.3, telegraph: 0.85, reward: 135, weapons: ['w07', 'w08', 'w09'] },
    { id: 'heavenforge', no: 4, name: '천상 불꽃 제단', en: 'Heavenly Ember Altar', bossId: 'sseolbyeol', accent: '#FFC83C', accent2: '#FFE9A8', wall: '#1A1A32',
      tip: '하늘 위 제단의 최종 결전 — 최고 속도! 신철을 벼려 쇠별왕을 꺾어라!', gaugeSpeed: 1.10, threatEvery: 2.05, telegraph: 0.8, reward: 190, weapons: ['w10', 'w11', 'w12'] }
  ];

  var WEAPONS = [
    { id: 'w01', no: 1,  name: '쇠똥 단검',     station: 0, effect: '최대 하트 +1',             bonus: { hearts: 1 },              unlock: '1번 대장간 클리어',        hint: '마을 흙가마의 깜부기를 꺾으면 열린다.', tint: '#9AA8B0', accent: '#FFC83C', len: 46 },
    { id: 'w02', no: 2,  name: '불똥 장도',     station: 0, effect: '단조 PERFECT 점수 +10%',   bonus: { score: 0.10 },            unlock: 'FORGE PERFECT 20회',      hint: '황금 구간 한가운데만 노려 20번 두드리자.', tint: '#FF8A3C', accent: '#FFC83C', len: 54 },
    { id: 'w03', no: 3,  name: '은빛 학날',     station: 0, effect: '일섬 게이지 획득 +15%',    bonus: { gaugeGain: 0.15 },        unlock: '최고 콤보 15',            hint: '한 번의 콤보를 15까지 이어 보자.', tint: '#D8E2E8', accent: '#9FD8FF', len: 58 },
    { id: 'w04', no: 4,  name: '쇠뿔 곡도',     station: 1, effect: 'SLASH 데미지 +12%',       bonus: { slash: 0.12 },            unlock: '2번 대장간 클리어',        hint: '쇠뿔 석굴의 뿔대감을 꺾으면 열린다.', tint: '#7FA0B4', accent: '#FFC83C', len: 62 },
    { id: 'w05', no: 5,  name: '뇌명 철퇴',     station: 1, effect: 'QUAKE SLASH 데미지 +20%', bonus: { quake: 0.20 },            unlock: 'QUAKE SLASH 5회',         hint: '일섬 게이지를 100%로 채워 5번 발동하자.', tint: '#8FA2FF', accent: '#FFE066', len: 66 },
    { id: 'w06', no: 6,  name: '용암 참마도',   station: 1, effect: '가드 창 +15%',            bonus: { guardWin: 0.15 },         unlock: '2번 대장간 S랭크',        hint: '2번 대장간을 하트 가득, 단조 정확도로 S랭크!', tint: '#FF6B3C', accent: '#FFC83C', len: 70 },
    { id: 'w07', no: 7,  name: '심연 흑도',     station: 2, effect: '가드 반격 데미지 +30%',    bonus: { counter: 0.30 },          unlock: '3번 대장간 클리어',        hint: '용암 폭포의 이글을 꺾으면 열린다.', tint: '#3C3A5E', accent: '#9B8CFF', len: 64 },
    { id: 'w08', no: 8,  name: '도깨비 방망이', station: 2, effect: '단조 판정 창 +12%',       bonus: { window: 0.12 },           unlock: 'PERFECT GUARD 10회',      hint: '도깨비 습격을 10번 PERFECT GUARD로 받아치자.', tint: '#C98E3C', accent: '#FF6B1A', len: 58 },
    { id: 'w09', no: 9,  name: '화룡 언월도',   station: 2, effect: 'SLASH 데미지 +15%',       bonus: { slash: 0.15 },            unlock: 'SLASH 150회',             hint: '시험 베기를 150번 휘두르면 열린다.', tint: '#FF7A1A', accent: '#FFE066', len: 74 },
    { id: 'w10', no: 10, name: '천상 성검',     station: 3, effect: '모든 데미지 +15%',        bonus: { dmgAll: 0.15 },           unlock: '4번 대장간 클리어',        hint: '천상 불꽃 제단의 쇠별왕을 꺾으면 열린다.', tint: '#FFF0B8', accent: '#FFC83C', len: 72 },
    { id: 'w11', no: 11, name: '쇠별 왕검',     station: 3, effect: '시작 일섬 게이지 +30%',    bonus: { gaugeStart: 30 },         unlock: '무피격 클리어 1회',        hint: '하트를 하나도 잃지 않고 대장간 하나를 클리어하자.', tint: '#9FD8FF', accent: '#FFE066', len: 76 },
    { id: 'w12', no: 12, name: '태초의 불검',   station: 3, effect: 'QUAKE +25% · 동전 +20%',   bonus: { quake: 0.25, coin: 0.20 }, unlock: '무한 불꽃 대장간 도달',   hint: '4개 대장간을 모두 제패하고 무한 불꽃 대장간을 시작하면 열린다.', tint: '#FFE9A8', accent: '#FF3D1A', len: 80 }
  ];

  var ORE_MAP = {}, BOSS_MAP = {}, STATION_MAP = {}, WEAPON_MAP = {}, ORE_LIST = [], WEAPON_LIST = [];
  (function () {
    for (var i = 0; i < ORE_ORDER.length; i++) { ORE_LIST.push(ORE[ORE_ORDER[i]]); ORE_MAP[ORE[ORE_ORDER[i]].id] = ORE[ORE_ORDER[i]]; }
    for (var b = 0; b < BOSSES.length; b++) BOSS_MAP[BOSSES[b].id] = BOSSES[b];
    for (var s = 0; s < STATIONS.length; s++) STATION_MAP[STATIONS[s].id] = STATIONS[s];
    for (var w = 0; w < WEAPONS.length; w++) { WEAPON_MAP[WEAPONS[w].id] = WEAPONS[w]; WEAPON_LIST.push(WEAPONS[w]); }
  })();

  // 필드 기하 상수 (게임과 공유)
  var FIELD = {
    W: W, H: H,
    bossX: 195, bossY: 198, heroX: 195, heroY: 592, heroS: 0.62,
    gaugeX: 44, gaugeY: 322, gaugeW: 302, gaugeH: 26, gaugeCX: 195,
    zoneHalf: 0.11, goodHalf: 0.24,
    anvilX: 195, anvilY: 488, anvilS: 0.8,
    warnY: 300, forgeFxY: 448, battleFxY: 520
  };

  // ---------------------------------------------------------------------------
  //  광석 10종 · 쇠망치 · 제련 명검 · 모루 · 온도 게이지 · 병기
  // ---------------------------------------------------------------------------
  function drawOre(c, oreId, x, y, r, t, opts) {
    opts = opts || {}; r = r || 18; var o = ORE[oreId] || ORE.mudiron; var s = r / 18;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    if (opts.badge !== false) {
      circle(c, 0, 0, 22); c.fillStyle = opts.done ? hexA(GOLD, 0.95) : hexA(PAPER, 0.93); c.fill();
      c.save(); circle(c, 0, 0, 22); c.clip(); inkCloud(c, 0, 0, 42, 42, o.color, 0.28, 4); c.restore();
      circle(c, 0, 0, 22); inkStroke(c, 2.6, opts.got ? CRIMSON : INK);
      if (opts.glow) { circle(c, 0, 0, 24); c.save(); c.globalAlpha = 0.5; inkStroke(c, 3, o.glow); c.restore(); }
    }
    switch (oreId) {
      case 'mudiron': {
        poly(c, [[-14, 4], [-10, -9], [-1, -14], [10, -10], [15, 1], [9, 11], [-4, 12]]);
        c.fillStyle = lg(c, -14, -14, 14, 12, ['#8C99A4', '#5C6670', '#2E363E']); c.fill(); inkStroke(c, 2.6, INK);
        circle(c, -4, -3, 2.4); c.fillStyle = hexA(WHITE, 0.7); c.fill();
        circle(c, 6, 4, 2); c.fillStyle = hexA(WHITE, 0.4); c.fill();
        c.save(); c.strokeStyle = hexA('#FFB35A', 0.6); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, 6); c.lineTo(6, -6); c.stroke(); c.restore(); break;
      }
      case 'charcoal': {
        [[-6, 3, -0.3], [6, 4, 0.25], [0, -6, 0.05]].forEach(function (p) {
          c.save(); c.translate(p[0], p[1]); c.rotate(p[2]);
          rr(c, -8, -6, 16, 12, 2.5); c.fillStyle = lg(c, 0, -6, 0, 6, ['#4A423C', '#1C1815', '#0C0A09']); c.fill(); inkStroke(c, 2.2, INK);
          c.strokeStyle = hexA(EMBER, 0.85); c.lineWidth = 1.5; c.beginPath(); c.moveTo(-5, 1); c.lineTo(0, -3); c.lineTo(4, 2); c.stroke();
          c.restore();
        });
        break;
      }
      case 'emberstone': {
        c.save(); c.shadowColor = GOLD; c.shadowBlur = 8;
        [[-8, 5, 11], [7, 4, 12], [0, -5, 14]].forEach(function (p, i) {
          poly(c, [[p[0], p[1] - p[2]], [p[0] + p[2] * 0.62, p[1]], [p[0], p[1] + p[2] * 0.55], [p[0] - p[2] * 0.62, p[1]]]);
          c.fillStyle = lg(c, p[0] - 8, p[1] - p[2], p[0] + 8, p[1] + 6, i === 2 ? ['#FFF0A0', '#FF8A3C', '#C8331F'] : ['#FFB85A', '#FF6B1A', '#9C2A18']); c.fill(); inkStroke(c, 2.2, INK);
        });
        c.restore(); break;
      }
      case 'horntalc': {
        // 쇠뿔 조각 + 가루
        c.save(); c.translate(-2, 0); c.rotate(-0.5);
        c.beginPath(); c.moveTo(-7, 9); c.quadraticCurveTo(-11, -3, -2, -14); c.quadraticCurveTo(8, -8, 8, 6); c.quadraticCurveTo(2, 12, -7, 9); c.closePath();
        c.fillStyle = lg(c, -8, 8, 8, -14, ['#F3E7CF', '#D8C4A2', '#8E7552']); c.fill(); inkStroke(c, 2.4, INK);
        c.restore();
        c.fillStyle = hexA('#F3E7CF', 0.9); [[8, 9, 2.2], [12, 5, 1.8], [5, 12, 1.6], [-12, 11, 1.8]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], p[2], 0, TAU); c.fill(); });
        break;
      }
      case 'silvervein': {
        c.beginPath(); c.ellipse(0, 1, 14, 11, 0.2, 0, TAU); c.fillStyle = lg(c, -14, -10, 14, 12, ['#B8C6D0', '#7C8D98', '#3E4A54']); c.fill(); inkStroke(c, 2.6, INK);
        c.save(); c.strokeStyle = '#F6FAFC'; c.lineWidth = 2.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-10, 2); c.lineTo(-3, -4); c.lineTo(2, 3); c.lineTo(9, -3); c.stroke(); c.restore(); break;
      }
      case 'lavacore': {
        c.save(); c.shadowColor = LAVA; c.shadowBlur = 10;
        circle(c, 0, 0, 12.5); c.fillStyle = rg(c, -3, -4, 1, 0, 0, 14, ['#FFF3A0', '#FF7A1A', '#8A1B0C']); c.fill(); inkStroke(c, 2.6, INK);
        c.restore();
        c.save(); c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-9, -4); c.lineTo(-3, -1); c.lineTo(-4, 5); c.moveTo(3, -10); c.lineTo(4, -3); c.lineTo(10, 0); c.stroke(); c.restore(); break;
      }
      case 'obsidian': {
        poly(c, [[0, -15], [12, -4], [7, 12], [-6, 13], [-13, 0]]);
        c.fillStyle = lg(c, -13, -12, 12, 13, ['#5E568A', '#2E2A44', '#0D0B16']); c.fill(); inkStroke(c, 2.6, INK);
        c.save(); c.strokeStyle = hexA('#C6BCFF', 0.7); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-6, -8); c.lineTo(2, -12); c.stroke(); c.restore(); break;
      }
      case 'stariron': {
        poly(c, [[-12, 3], [-7, -10], [4, -13], [13, -3], [10, 9], [-3, 12]]);
        c.fillStyle = lg(c, -12, -12, 12, 12, ['#6A7CA8', '#3C4A6A', '#161E34']); c.fill(); inkStroke(c, 2.6, INK);
        drawSpark(c, 2, -2, 8, t || 0, '#BFE6FF');
        circle(c, -6, 5, 1.6); c.fillStyle = hexA(GOLD, 0.9); c.fill(); break;
      }
      case 'bronze': {
        poly(c, [[-14, 10], [-10, -8], [10, -8], [14, 10]]); c.fillStyle = lg(c, -14, -8, 14, 10, ['#F2C068', '#C98E3C', '#7A4E1A']); c.fill(); inkStroke(c, 2.6, INK);
        rr(c, -8, -3, 16, 5, 2); c.fillStyle = hexA(WHITE, 0.35); c.fill();
        c.fillStyle = hexA(INK, 0.55); c.fillRect(-9, 4, 18, 2.2); break;
      }
      case 'mythiron': {
        c.save(); c.shadowColor = GOLD; c.shadowBlur = 9;
        poly(c, [[-14, 10], [-10, -8], [10, -8], [14, 10]]); c.fillStyle = lg(c, -14, -8, 14, 10, ['#FFFFFF', '#E8E2D0', '#8EA6C0']); c.fill(); inkStroke(c, 2.6, INK);
        c.restore();
        drawSpark(c, -4, 0, 6, (t || 0) * 0.7, GOLD); drawSpark(c, 6, 4, 4, -(t || 0) * 0.5, '#9FD8FF');
        break;
      }
      default: { circle(c, 0, 0, 11); c.fillStyle = o.color; c.fill(); inkStroke(c, 2.4, INK); }
    }
    c.restore();
  }

  function drawHammer(c, x, y, s, rot, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    // 손잡이
    rr(c, -4.5, -46, 9, 62, 3.5); c.fillStyle = lg(c, -4.5, 0, 4.5, 0, ['#9A6938', '#5A3A22', '#33200F']); c.fill(); inkStroke(c, 2.4, INK);
    // 손잡이 감개
    c.strokeStyle = hexA(CRIMSON, 0.95); c.lineWidth = 3; c.lineCap = 'round';
    for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-4, 4 + i * 5); c.lineTo(4, 6 + i * 5); c.stroke(); }
    // 머리
    rr(c, -25, -74, 50, 31, 6); c.fillStyle = lg(c, -25, -74, 25, -43, ['#D6E2E8', '#7C93A0', '#3B4C58']); c.fill(); inkStroke(c, 3, INK);
    c.fillStyle = opts.band || CRIMSON; c.fillRect(-25, -62, 50, 7); inkStroke(c, 1.6, INK);
    rr(c, -25, -74, 9, 31, 3); c.fillStyle = hexA(WHITE, 0.45); c.fill();
    rr(c, 15, -74, 5, 31, 2); c.fillStyle = hexA(INK, 0.35); c.fill();
    star(c, 0, -58, 5.5, 2.2, 4, t * 0.4); c.fillStyle = hexA(GOLD, 0.95); c.fill();
    c.restore();
  }

  function drawSword(c, x, y, s, rot, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    var bl = opts.length || 62, bw = opts.width || 11;
    var tint = opts.tint || STEEL, glow = opts.glow || EMBER;
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    // 날
    c.beginPath();
    c.moveTo(-bw * 0.5, -2); c.lineTo(-bw * 0.46, -bl * 0.78); c.lineTo(0, -bl); c.lineTo(bw * 0.46, -bl * 0.78); c.lineTo(bw * 0.5, -2); c.closePath();
    c.fillStyle = opts.hot ? lg(c, 0, -bl, 0, 0, ['#FFF6C8', '#FFB03A', '#FF5A1A']) : lg(c, -bw / 2, 0, bw / 2, 0, [hexA(tint, 0.95), '#FFFFFF', tint, opts.tint2 || STEEL2]);
    c.fill(); inkStroke(c, 2.6, INK);
    // 피홈
    c.save(); c.strokeStyle = opts.hot ? '#FFF6D8' : hexA('#FFFFFF', 0.7); c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -bl * 0.86); c.lineTo(0, -6); c.stroke(); c.restore();
    // 불티 / 품질 광채
    if (opts.hot || (opts.quality || 0) >= 2) {
      c.save(); c.globalAlpha = 0.5 + Math.sin(t * 7) * 0.2; c.strokeStyle = glow; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-bw * 0.5, -4); c.lineTo(-bw * 0.46, -bl * 0.78); c.lineTo(0, -bl); c.lineTo(bw * 0.46, -bl * 0.78); c.lineTo(bw * 0.5, -4); c.stroke(); c.restore();
    }
    // 코등이 · 자루 · 보주
    rr(c, -bw * 1.5, -3, bw * 3, 7, 3); c.fillStyle = opts.accent || GOLD; c.fill(); inkStroke(c, 2.4, INK);
    rr(c, -bw * 0.42, 4, bw * 0.84, 22, 3); c.fillStyle = '#5A3A22'; c.fill(); inkStroke(c, 2.2, INK);
    circle(c, 0, 28, bw * 0.55); c.fillStyle = opts.accent || GOLD; c.fill(); inkStroke(c, 2, INK);
    // 품질 표식 (작은 붉은 점)
    var qn = clamp(opts.quality | 0, 0, 3);
    for (var i = 0; i < qn; i++) { circle(c, -bw * 1.1 + i * (bw * 0.8), 14, 2.4); c.fillStyle = GOLD; c.fill(); }
    if (opts.broken) {
      c.save(); c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-bw * 0.5, -bl * 0.42); c.lineTo(2, -bl * 0.55); c.lineTo(bw * 0.5, -bl * 0.4); c.stroke(); c.restore();
    }
    c.restore();
  }

  function drawWeapon(c, weapon, x, y, r, t, unlocked) {
    var w = weapon || WEAPONS[0]; r = r || 24; t = t || 0;
    c.save(); c.translate(x, y);
    if (unlocked === false) c.globalAlpha = 0.45;
    // 배지
    circle(c, 0, 0, r * 1.06); c.fillStyle = unlocked === false ? '#3A332C' : hexA('#2A1510', 0.9); c.fill();
    circle(c, 0, 0, r * 1.06); inkStroke(c, 2.4, unlocked === false ? '#5A5046' : GOLD);
    c.save(); circle(c, 0, 0, r * 1.02); c.clip();
    inkCloud(c, 0, 0, r * 2.4, r * 2.4, unlocked === false ? ASH : (w.accent || EMBER), 0.45, w.no * 3);
    c.restore();
    drawSword(c, -r * 0.16, r * 0.5, r / 50, 0.62, t, { length: (w.len || 60) * 0.86, width: 12, tint: unlocked === false ? '#8A8478' : w.tint, accent: unlocked === false ? '#6B6158' : w.accent, glow: w.accent, hot: unlocked !== false, alpha: unlocked === false ? 0.75 : 1 });
    if (unlocked === false) { txt(c, '🔒', 0, r * 0.5, r * 0.6, WHITE, INK, 3); }
    c.restore();
  }
  var drawWeaponCard = drawWeapon;

  function drawAnvil(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    inkCloud(c, 0, 46, 130, 22, INK, 0.55, 3);
    // 받침대
    poly(c, [[-36, 42], [36, 42], [27, 24], [-27, 24]]); c.fillStyle = '#3A4048'; c.fill(); inkStroke(c, 3, INK);
    // 허리
    poly(c, [[-16, 24], [16, 24], [23, 2], [-23, 2]]); c.fillStyle = '#4A525C'; c.fill(); inkStroke(c, 3, INK);
    // 상판
    c.beginPath();
    c.moveTo(-52, -16); c.lineTo(44, -16); c.lineTo(60, -10); c.lineTo(44, 2); c.lineTo(-44, 2); c.lineTo(-64, -6); c.closePath();
    c.fillStyle = lg(c, 0, -16, 0, 2, ['#93A3AF', '#4E5C68', '#2E3840']); c.fill(); inkStroke(c, 3.2, INK);
    c.save(); c.strokeStyle = hexA(WHITE, 0.55); c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, -11); c.lineTo(36, -11); c.stroke(); c.restore();
    inkCloud(c, -4, 44, 110, 16, INK, 0.35, 9);
    // 달궈진 모루 표면
    if (opts.hot) {
      c.save(); c.globalAlpha = 0.5 + Math.sin(t * 6) * 0.16;
      c.fillStyle = rg(c, 0, -8, 2, 0, -8, 48, ['#FFE066', '#FF7A1A', hexA(LAVA, 0)]); c.beginPath(); c.ellipse(0, -8, 46, 10, 0, 0, TAU); c.fill(); c.restore();
    }
    // 모루 위 벼려지는 검
    if (opts.blade !== false) {
      c.save(); c.translate(-34, -16); c.rotate(1.32); c.scale(0.74, 0.74);
      drawSword(c, 0, 0, 1, 0, t, { hot: opts.hot, quality: opts.quality | 0, tint: opts.tint || STEEL, accent: opts.accent || GOLD, glow: opts.glow || EMBER, broken: opts.broken, length: 64 });
      c.restore();
    }
    // 망치 스윙
    if (opts.swing != null && opts.swing > 0) {
      var sw = opts.swing;
      var ang = sw > 0.42 ? lerp(-0.15, -1.45, (1 - sw) / 0.58) : lerp(0.55, 0.06, sw / 0.42);
      drawHammer(c, 40, -6, 0.82, ang, t, {});
      if (sw > 0.42) {
        c.save(); c.globalAlpha = clamp((sw - 0.42) / 0.58, 0, 1);
        star(c, -2, -18, 28 * sw, 8 * sw, 8, t * 3); c.fillStyle = hexA(GOLD, 0.95); c.fill();
        c.restore();
      }
    }
    c.restore();
  }

  function drawForgeGauge(c, x, y, w, h, t, opts) {
    opts = opts || {}; t = t || 0;
    var zone = opts.zone == null ? 0.11 : opts.zone, good = opts.good == null ? 0.24 : opts.good;
    var marker = clamp(opts.marker == null ? 0 : opts.marker, 0, 1);
    c.save();
    // 테두리 그림자
    rr(c, x - 5, y - 5, w + 10, h + 10, h / 2 + 5); c.fillStyle = hexA(INK, 0.88); c.fill();
    // 트랙
    rr(c, x, y, w, h, h / 2);
    c.fillStyle = lg(c, x, 0, x + w, 0, ['#2B3644', '#3C4A5A', '#5A4632', '#FF9A2E', '#5A4632', '#3C4A5A', '#2B3644']); c.fill();
    c.save(); rr(c, x, y, w, h, h / 2); c.clip();
    var gx0 = x + w * (0.5 - good), gx1 = x + w * (0.5 + good);
    c.fillStyle = hexA(GOLD, 0.16); c.fillRect(gx0, y, gx1 - gx0, h);
    var zx0 = x + w * (0.5 - zone), zx1 = x + w * (0.5 + zone);
    c.fillStyle = hexA(GOLD, 0.55 + Math.sin(t * 6) * 0.12); c.fillRect(zx0, y, zx1 - zx0, h);
    c.fillStyle = hexA(WHITE, 0.32); c.fillRect(zx0, y, zx1 - zx0, h * 0.36);
    // 눈금
    c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 2;
    for (var i = 1; i < 10; i++) { var tx = x + w * i / 10; c.beginPath(); c.moveTo(tx, y + (i % 5 === 0 ? 0 : h * 0.55)); c.lineTo(tx, y + h); c.stroke(); }
    c.restore();
    // 황금 구간 브래킷
    c.strokeStyle = GOLD; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(zx0, y + h + 6); c.lineTo(zx1, y + h + 6); c.stroke();
    c.beginPath(); c.moveTo(zx0, y - 6); c.lineTo(zx1, y - 6); c.stroke();
    rr(c, x, y, w, h, h / 2); inkStroke(c, 2.8, INK);
    // 불티 마커
    var mx = x + w * marker, my = y + h / 2;
    c.save(); c.shadowColor = GOLD; c.shadowBlur = 12;
    star(c, mx, my, 12 + Math.sin(t * 16) * 1.6, 4.6, 4, t * 4); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.2, INK);
    circle(c, mx, my, 5); c.fillStyle = WHITE; c.fill();
    c.restore();
    c.restore();
  }

  function drawHorn(c, x, y, s, rot, color, color2, curve, len) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s || 1, s || 1);
    len = len || 56; curve = curve == null ? 0.55 : curve;
    c.beginPath();
    c.moveTo(-11, 0);
    c.quadraticCurveTo(-16 - curve * len * 0.35, -len * 0.55, curve * len, -len);
    c.quadraticCurveTo(7 + curve * len * 0.3, -len * 0.5, 11, 0);
    c.closePath();
    c.fillStyle = lg(c, -10, 0, 12, -len, [color || '#D8C4A2', color2 || '#7A6242']); c.fill(); inkStroke(c, 2.8, INK);
    c.save(); c.strokeStyle = hexA(INK, 0.55); c.lineWidth = 1.6; c.lineCap = 'round';
    for (var i = 1; i <= 4; i++) {
      var p = i / 5.2;
      c.beginPath(); c.moveTo(-8 + p * 4, -len * p); c.quadraticCurveTo(1 + curve * 6, -len * p - 5, 9 - p * 4, -len * p); c.stroke();
    }
    c.restore();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  캐릭터: 견습 대장장 불이 · 쇠할매 · 대장장 도깨비 보스
  // ---------------------------------------------------------------------------
  function drawHero(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1; t = t || 0;
    var pose = opts.pose || 'idle';
    c.save(); c.translate(x, y + Math.sin(t * 2.2) * 1.2); c.scale(s, s);
    if (pose === 'hurt') c.rotate(-0.06);
    // 그림자
    inkCloud(c, 0, 62, 74, 14, INK, 0.55, 5);
    // 다리 · 짚신
    rr(c, -18, 34, 15, 28, 5); c.fillStyle = '#2E3A4A'; c.fill(); inkStroke(c, 2.8, INK);
    rr(c, 3, 34, 15, 28, 5); c.fillStyle = '#26323F'; c.fill(); inkStroke(c, 2.8, INK);
    rr(c, -22, 56, 22, 10, 5); c.fillStyle = '#C9A26A'; c.fill(); inkStroke(c, 2.4, INK);
    rr(c, 0, 56, 22, 10, 5); c.fillStyle = '#B8905A'; c.fill(); inkStroke(c, 2.4, INK);
    // 저고리
    rr(c, -26, -8, 52, 46, 13); c.fillStyle = lg(c, -26, -8, 26, 38, ['#FFF6E4', '#EAD8B8', '#CDB48C']); c.fill(); inkStroke(c, 3, INK);
    // 앞치마(가죽)
    poly(c, [[-18, 2], [18, 2], [21, 40], [-21, 40]]); c.fillStyle = lg(c, 0, 2, 0, 40, ['#6A4424', '#42280F']); c.fill(); inkStroke(c, 2.6, INK);
    // 앞치마 쇠망치 문장
    star(c, 0, 22, 8, 3.4, 4, 0.78); c.fillStyle = hexA(GOLD, 0.95); c.fill();
    // 멜빵
    c.strokeStyle = '#3A2514'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-18, -6); c.lineTo(-12, 8); c.moveTo(18, -6); c.lineTo(12, 8); c.stroke();
    // 소매 팔
    rr(c, -38, -4, 16, 30, 7); c.fillStyle = '#F1E2C4'; c.fill(); inkStroke(c, 2.6, INK);
    // 오른팔 + 도구
    c.save(); c.translate(34, 2);
    if (pose === 'forge') {
      c.rotate(-0.5); drawHammer(c, 8, 12, 0.62, -0.35, t, {}); c.rotate(0.5);
    } else if (pose === 'slash') {
      c.rotate(0.55); drawSword(c, 6, 10, 0.62, 0.55, t, { hot: true, tint: '#FFD9A0', accent: GOLD, glow: EMBER }); c.rotate(-0.55);
    } else if (pose === 'guard') {
      c.rotate(-0.25); drawSword(c, 2, 6, 0.62, -1.15, t, { hot: true, tint: '#CFE4EE', accent: '#9FD8FF', glow: '#9FD8FF' }); c.rotate(0.25);
    } else if (pose === 'cheer') {
      c.rotate(-0.8); drawSword(c, 8, 6, 0.62, -0.3, t, { hot: true, tint: '#FFE9A8', accent: GOLD, glow: GOLD }); c.rotate(0.8);
    } else {
      drawHammer(c, 8, 16, 0.58, -0.5, t, {});
    }
    c.restore();
    rr(c, 22, -4, 16, 30, 7); c.fillStyle = '#EAD8B8'; c.fill(); inkStroke(c, 2.6, INK);
    // 머리
    circle(c, 0, -38, 25); c.fillStyle = rg(c, -8, -46, 2, 0, -36, 30, ['#FFE0BE', '#F2C69B', '#C99265']); c.fill(); inkStroke(c, 3.2, INK);
    // 머리카락 · 상투
    c.beginPath(); c.moveTo(-25, -42); c.quadraticCurveTo(-22, -66, 0, -64); c.quadraticCurveTo(22, -66, 25, -42);
    c.quadraticCurveTo(12, -52, 0, -50); c.quadraticCurveTo(-12, -52, -25, -42); c.closePath();
    c.fillStyle = '#221A14'; c.fill(); inkStroke(c, 2.8, INK);
    circle(c, 0, -70, 9); c.fillStyle = '#221A14'; c.fill(); inkStroke(c, 2.6, INK);
    // 머리띠(인주 붉은색)
    c.fillStyle = CRIMSON; c.fillRect(-25, -47, 50, 7); inkStroke(c, 1.8, INK);
    c.save(); c.strokeStyle = CRIMSON; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(24, -44); c.quadraticCurveTo(38, -40 + Math.sin(t * 5) * 3, 44, -30 + Math.sin(t * 5) * 2); c.stroke(); c.restore();
    // 얼굴
    c.fillStyle = INK; circle(c, -9, -33, 3.1); c.fill(); circle(c, 9, -33, 3.1); c.fill();
    c.fillStyle = hexA(WHITE, 0.9); circle(c, -8, -34, 1.1); c.fill(); circle(c, 10, -34, 1.1); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-14, -40); c.lineTo(-5, -38); c.moveTo(14, -40); c.lineTo(5, -38); c.stroke();
    c.fillStyle = hexA(CRIMSON, 0.3); circle(c, -15, -26, 4.5); c.fill(); circle(c, 15, -26, 4.5); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); c.arc(0, -25, 6, 0.25, Math.PI - 0.25); c.stroke();
    // 불티 반짝
    if (pose === 'forge' || pose === 'slash') drawSpark(c, 46, -30, 7, t, GOLD);
    c.restore();
  }

  function drawHalmae(c, x, y, s, t) {
    s = s || 1; t = t || 0;
    c.save(); c.translate(x, y + Math.sin(t * 1.8) * 1.4); c.scale(s, s);
    inkCloud(c, 0, 54, 80, 14, INK, 0.5, 11);
    // 치맛자락
    c.beginPath(); c.moveTo(-16, 6); c.quadraticCurveTo(-40, 44, -34, 54); c.lineTo(34, 54); c.quadraticCurveTo(40, 44, 16, 6); c.closePath();
    c.fillStyle = lg(c, 0, 6, 0, 54, ['#B9C4C8', '#7C8B92', '#4E5A60']); c.fill(); inkStroke(c, 3, INK);
    // 저고리
    rr(c, -24, -10, 48, 32, 12); c.fillStyle = lg(c, 0, -10, 0, 22, ['#F6EFDF', '#D9CCB2']); c.fill(); inkStroke(c, 2.8, INK);
    // 고름 (붉은)
    c.strokeStyle = CRIMSON; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, 6); c.quadraticCurveTo(6, 12 + Math.sin(t * 3) * 2, 16, 22); c.stroke();
    // 지팡이 / 부채
    c.strokeStyle = '#5A3A22'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 22); c.lineTo(42, -26); c.stroke();
    star(c, 42, -32, 12, 5, 5, t * 0.2); c.fillStyle = hexA(EMBER, 0.9); c.fill(); inkStroke(c, 2, INK);
    // 얼굴
    circle(c, 0, -36, 22); c.fillStyle = rg(c, -6, -42, 2, 0, -34, 26, ['#F6D9BC', '#DCB48E', '#A9825E']); c.fill(); inkStroke(c, 3, INK);
    // 백발 · 쪽머리
    c.beginPath(); c.moveTo(-22, -40); c.quadraticCurveTo(-20, -64, 0, -62); c.quadraticCurveTo(20, -64, 22, -40);
    c.quadraticCurveTo(10, -52, 0, -50); c.quadraticCurveTo(-10, -52, -22, -40); c.closePath(); c.fillStyle = '#EFEAE0'; c.fill(); inkStroke(c, 2.6, INK);
    circle(c, 0, -68, 8); c.fillStyle = '#EFEAE0'; c.fill(); inkStroke(c, 2.4, INK);
    c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, -57); c.lineTo(18, -57); c.stroke();
    // 눈(금안) · 주름 · 미소
    c.save(); c.shadowColor = GOLD; c.shadowBlur = 6;
    c.strokeStyle = GOLD; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.arc(-8, -33, 4, 0.15, Math.PI - 0.15); c.stroke(); c.beginPath(); c.arc(8, -33, 4, 0.15, Math.PI - 0.15); c.stroke();
    c.restore();
    c.strokeStyle = INK; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-13, -24); c.quadraticCurveTo(0, -18, 13, -24); c.stroke();
    c.beginPath(); c.moveTo(-6, -42); c.lineTo(-6, -44); c.moveTo(6, -42); c.lineTo(6, -44); c.stroke();
    c.restore();
  }

  function drawBoss(c, bossId, x, y, s, t, opts) {
    opts = opts || {}; var b = BOSS_MAP[bossId] || BOSSES[0]; s = s || 1; t = t || 0;
    var pose = opts.pose || 'idle', rage = opts.enrage || 0;
    c.save(); c.translate(x, y + Math.sin(t * 2.1) * 2); c.scale(s, s);
    if (pose === 'hurt') c.rotate(Math.sin(t * 42) * 0.028);
    // 격노 오라 (붉은 불티 붓터치)
    if (rage >= 1) {
      c.save(); c.globalAlpha = 0.4 + Math.sin(t * 7) * 0.12;
      for (var ai = 0; ai < 9; ai++) {
        var aa = -Math.PI + (ai / 8) * Math.PI, ar = 96 + (ai % 2) * 14 + Math.sin(t * 6 + ai) * 6;
        c.beginPath(); c.moveTo(Math.cos(aa) * 44, 20 + Math.sin(aa) * 30);
        c.quadraticCurveTo(Math.cos(aa) * ar * 0.7, 20 + Math.sin(aa) * ar * 0.75, Math.cos(aa) * ar, 10 + Math.sin(aa) * ar);
        c.strokeStyle = rage >= 2 ? LAVA : EMBER; c.lineWidth = 9 - (ai % 3); c.lineCap = 'round'; c.stroke();
      }
      c.restore();
    }
    // 그림자
    inkCloud(c, 0, 88, 140, 26, INK, 0.55, 7);
    // 발
    c.beginPath(); c.ellipse(-28, 78, 23, 13, 0, 0, TAU); c.fillStyle = b.armor; c.fill(); inkStroke(c, 3, INK);
    c.beginPath(); c.ellipse(28, 78, 23, 13, 0, 0, TAU); c.fillStyle = b.armor; c.fill(); inkStroke(c, 3, INK);
    c.fillStyle = hexA(WHITE, 0.35); c.beginPath(); c.ellipse(-34, 74, 7, 3, -0.2, 0, TAU); c.fill(); c.beginPath(); c.ellipse(22, 74, 7, 3, -0.2, 0, TAU); c.fill();
    // 팔 (왼쪽: 주먹)
    c.save(); c.translate(-48, 18); c.rotate(0.35 + Math.sin(t * 2.1 + 1) * 0.05);
    rr(c, -22, -2, 26, 46, 12); c.fillStyle = lg(c, -22, 0, 4, 0, [b.skin, b.skin2]); c.fill(); inkStroke(c, 3, INK);
    circle(c, -10, 46, 13); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    c.restore();
    // 몸통 (배)
    circle(c, 0, 32, 52); c.fillStyle = rg(c, -16, 10, 4, 0, 34, 62, [b.skin, b.skin2]); c.fill(); inkStroke(c, 4, INK);
    c.beginPath(); c.ellipse(0, 46, 32, 27, 0, 0, TAU); c.fillStyle = hexA(b.belly, 0.92); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.75));
    c.fillStyle = hexA(INK, 0.45); c.beginPath(); c.ellipse(0, 50, 4, 5, 0, 0, TAU); c.fill();
    // 허리띠 · 부적
    c.save(); c.beginPath(); c.moveTo(-50, 60); c.quadraticCurveTo(0, 74, 50, 60); c.lineTo(48, 72); c.quadraticCurveTo(0, 86, -48, 72); c.closePath();
    c.fillStyle = b.armor; c.fill(); inkStroke(c, 2.8, INK); c.restore();
    rr(c, -10, 64, 20, 26, 3); c.fillStyle = '#F3E7CF'; c.fill(); inkStroke(c, 2.2, INK);
    c.fillStyle = CRIMSON; c.fillRect(-6, 70, 12, 3); c.fillRect(-2, 74, 4, 12);
    // 목도리 · 어깨 갑옷
    rr(c, -50, 2, 28, 22, 9); c.fillStyle = b.armor; c.fill(); inkStroke(c, 3, INK);
    rr(c, 22, 2, 28, 22, 9); c.fillStyle = b.armor; c.fill(); inkStroke(c, 3, INK);
    circle(c, -38, 12, 3); c.fillStyle = b.metal; c.fill(); circle(c, 36, 12, 3); c.fillStyle = b.metal; c.fill();
    // 오른팔 + 쇠망치
    c.save(); c.translate(48, 16); c.rotate(pose === 'taunt' || pose === 'angry' || rage >= 1 ? -0.9 + Math.sin(t * 4) * 0.06 : 0.1 + Math.sin(t * 2.1) * 0.05);
    rr(c, -4, -2, 26, 44, 12); c.fillStyle = lg(c, -4, 0, 22, 0, [b.skin, b.skin2]); c.fill(); inkStroke(c, 3, INK);
    drawHammer(c, 22, 44, 0.9, pose === 'hurt' ? 0.5 : -0.15, t, { band: b.accent });
    c.restore();
    // 머리
    circle(c, 0, -36, 42); c.fillStyle = rg(c, -12, -52, 3, 0, -34, 54, [b.skin, b.skin2]); c.fill(); inkStroke(c, 4.2, INK);
    // 뾰족 귀
    poly(c, [[-38, -40], [-60, -56], [-42, -22]]); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    poly(c, [[38, -40], [60, -56], [42, -22]]); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    // 머리카락 갈기
    c.beginPath(); c.moveTo(-34, -58); c.quadraticCurveTo(-24, -86, -8, -76); c.quadraticCurveTo(0, -92, 12, -76); c.quadraticCurveTo(28, -88, 34, -58); c.quadraticCurveTo(14, -68, 0, -66); c.quadraticCurveTo(-14, -68, -34, -58); c.closePath();
    c.fillStyle = b.hair; c.fill(); inkStroke(c, 2.8, INK);
    // 뿔
    var hl = b.hornLen || 40;
    drawHorn(c, -24, -66, hl / 56, -0.32, b.horn, b.horn2, -0.5, hl);
    drawHorn(c, 24, -66, hl / 56, 0.32, b.horn, b.horn2, 0.5, hl);
    // 보스별 장식
    if (bossId === 'ppuldaegam') {
      rr(c, -40, -56, 80, 16, 5); c.fillStyle = b.armor; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, -22, -48, 3); c.fillStyle = b.metal; c.fill(); circle(c, 0, -48, 3.4); c.fillStyle = GOLD; c.fill(); circle(c, 22, -48, 3); c.fillStyle = b.metal; c.fill();
    } else if (bossId === 'igeul') {
      c.save(); c.globalAlpha = 0.85;
      c.strokeStyle = LAVA; c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-34, 24); c.lineTo(-20, 34); c.lineTo(-28, 46); c.moveTo(30, 18); c.lineTo(20, 32); c.lineTo(30, 44); c.moveTo(-6, 14); c.lineTo(4, 24); c.lineTo(-4, 38); c.stroke();
      c.restore();
      c.save(); c.globalAlpha = 0.8;
      for (var fi = 0; fi < 5; fi++) { var fa = -Math.PI * 0.85 + fi * Math.PI * 0.18; poly(c, [[Math.cos(fa) * 22, -64 + Math.sin(fa) * 10], [Math.cos(fa) * 26 + (fi - 2) * 4, -96 - (fi % 2) * 12], [Math.cos(fa) * 38, -66 + Math.sin(fa) * 8]]); c.fillStyle = fi % 2 ? GOLD : EMBER; c.fill(); }
      c.restore();
    } else if (bossId === 'sseolbyeol') {
      c.save(); c.translate(0, -48); c.rotate(t * 0.25); c.strokeStyle = hexA(GOLD, 0.9); c.lineWidth = 4;
      c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.stroke();
      for (var si = 0; si < 8; si++) { var sa = si * TAU / 8; drawSpark(c, Math.cos(sa) * 62, Math.sin(sa) * 62, 7, t + si, GOLD); }
      c.restore();
      star(c, 0, -60, 7, 3, 4, 0); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
    } else if (bossId === 'kkambugi') {
      // 이마 숯검댕이 · 불똥
      c.fillStyle = hexA(INK, 0.5); c.beginPath(); c.ellipse(-14, -58, 14, 5, -0.2, 0, TAU); c.fill();
      drawSpark(c, 34, -74, 7, t * 1.3, GOLD);
    }
    // 눈
    var eyeCol = (pose === 'angry' || rage >= 1) ? '#FF3D2E' : b.eye;
    for (var e = -1; e <= 1; e += 2) {
      var ex = e * 16, ey = -40;
      c.beginPath(); c.ellipse(ex, ey, 11, 9.5, 0, 0, TAU); c.fillStyle = '#FFF6E4'; c.fill(); inkStroke(c, 2.4, INK);
      if (pose === 'hurt') {
        c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(ex - 6, ey - 5); c.lineTo(ex + 6, ey + 5); c.moveTo(ex + 6, ey - 5); c.lineTo(ex - 6, ey + 5); c.stroke();
      } else {
        c.save(); c.shadowColor = eyeCol; c.shadowBlur = 6;
        circle(c, ex + e * 1.5, ey + 1, 5.2); c.fillStyle = eyeCol; c.fill(); c.restore();
        circle(c, ex + e * 1.5, ey + 1, 2.4); c.fillStyle = INK; c.fill();
        c.fillStyle = hexA(WHITE, 0.9); circle(c, ex + e * 1.5 - 2, ey - 1.5, 1.4); c.fill();
      }
      // 눈썹
      c.strokeStyle = INK; c.lineWidth = 4.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ex - e * 12, ey - 14 + (rage >= 1 || pose === 'angry' ? 4 : 0)); c.lineTo(ex + e * 10, ey - 17 - (rage >= 1 || pose === 'angry' ? 3 : 0)); c.stroke();
    }
    // 코
    circle(c, 0, -27, 7.5); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.2, INK);
    c.fillStyle = hexA(WHITE, 0.35); c.beginPath(); c.ellipse(-2, -29, 2.6, 1.6, -0.4, 0, TAU); c.fill();
    // 입 · 어금니
    c.beginPath(); c.moveTo(-24, -14); c.quadraticCurveTo(0, -2, 24, -14); c.quadraticCurveTo(0, -22, -24, -14); c.closePath();
    c.fillStyle = '#3A1410'; c.fill(); inkStroke(c, 2.4, INK);
    poly(c, [[-19, -12], [-13, -12], [-16, -2]]); c.fillStyle = '#FFF6E4'; c.fill(); inkStroke(c, 1.8, INK);
    poly(c, [[19, -12], [13, -12], [16, -2]]); c.fillStyle = '#FFF6E4'; c.fill(); inkStroke(c, 1.8, INK);
    rr(c, -7, -12, 6, 6, 1.5); c.fillStyle = '#FFF6E4'; c.fill(); rr(c, 2, -12, 6, 6, 1.5); c.fillStyle = '#FFF6E4'; c.fill();
    // 피격 백색 번쩍
    if (pose === 'hurt') { c.save(); c.globalAlpha = 0.3; circle(c, 0, 10, 66); c.fillStyle = WHITE; c.fill(); c.restore(); }
    c.restore();
  }

  function drawPortrait(c, who, size, t) {
    t = t || 0; var w = size || 168, cx = w / 2, cy = w / 2;
    c.save();
    circle(c, cx, cy, w / 2 - 3);
    c.fillStyle = who === 'buli' ? lg(c, 0, 0, 0, w, ['#FF9A3C', '#7A2A10']) : (who === 'halmae' ? lg(c, 0, 0, 0, w, ['#4A5A62', '#1A1E22']) : lg(c, 0, 0, 0, w, ['#3A2418', '#120C0A']));
    c.fill();
    c.save(); circle(c, cx, cy, w / 2 - 3); c.clip();
    inkCloud(c, cx, cy, w * 0.9, w * 0.9, who === 'buli' ? EMBER : (who === 'halmae' ? JADE : LAVA), 0.35, 4 + (who || '').length);
    if (who === 'buli') drawHero(c, cx, cy + w * 0.14, w / 190, t, { pose: 'cheer' });
    else if (who === 'halmae') drawHalmae(c, cx, cy + w * 0.12, w / 190, t);
    else drawBoss(c, who, cx, cy + w * 0.16, w / 230, t, { pose: 'idle' });
    c.restore();
    circle(c, cx, cy, w / 2 - 3); inkStroke(c, 4, INK);
    circle(c, cx, cy, w / 2 - 8); inkStroke(c, 2, GOLD);
    // 인주 도장 점
    c.fillStyle = CRIMSON; c.fillRect(cx + w * 0.28, cy - w * 0.42, w * 0.13, w * 0.13);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  배경: 4개 화산 대장간 (정적 캐시 + 동적 불티)
  // ---------------------------------------------------------------------------
  var BG_CACHE = {};
  function clearBgCache() { BG_CACHE = {}; }

  function paintStation(g, idx) {
    var sk = [
      ['#171009', '#3A1B0E', '#140C08'],
      ['#0C1318', '#1E2E38', '#080C0F'],
      ['#1C0C08', '#5A1E0C', '#1A0906'],
      ['#101628', '#3E2E50', '#221018']
    ][idx];
    g.fillStyle = lg(g, 0, 0, 0, H, sk); g.fillRect(0, 0, W, H);
    // 용광로 열기
    var gc = idx === 1 ? '#7FC8FF' : (idx === 3 ? GOLD : EMBER);
    g.fillStyle = rg(g, 195, 220, 10, 195, 220, 320, [hexA(gc, idx === 3 ? 0.42 : 0.5), hexA(EMBER2, 0.2), hexA(EMBER2, 0)]);
    g.fillRect(0, 0, W, H);
    // 먹구름 · 안개
    inkCloud(g, 90, 140, 230, 120, INK, 0.55, 11 + idx); inkCloud(g, 300, 210, 220, 110, INK, 0.45, 23 + idx);
    inkCloud(g, 195, 300, 420, 90, '#0E0906', 0.5, 31 + idx);

    // 원경 화산 능선
    g.beginPath(); g.moveTo(0, 350); g.quadraticCurveTo(70, 290, 130, 322); g.quadraticCurveTo(195, 250 + idx * 4, 250, 318); g.quadraticCurveTo(320, 284, 390, 344); g.lineTo(390, 430); g.lineTo(0, 430); g.closePath();
    g.fillStyle = hexA('#0A0705', 0.88); g.fill();
    // 분화구 불빛
    g.fillStyle = rg(g, 195, 258, 1, 195, 258, 70, [hexA(LAVA, 0.75), hexA(EMBER, 0.3), hexA(EMBER, 0)]); g.beginPath(); g.ellipse(195, 262, 60, 18, 0, 0, TAU); g.fill();

    // 바닥 (먹 갈색 대장간 마당)
    g.fillStyle = lg(g, 0, 380, 0, H, [hexA('#1A110C', 0.96), hexA('#0D0806', 0.99)]); g.fillRect(0, 380, W, H - 380);
    g.save(); g.strokeStyle = hexA(PAPER, 0.07); g.lineWidth = 2;
    for (var i = 0; i < 7; i++) { g.beginPath(); g.moveTo(0, 410 + i * 56); g.lineTo(W, 396 + i * 58); g.stroke(); }
    g.restore();
    // 붓 터치 마당 결
    for (var b = 0; b < 6; b++) brushStroke(g, [[20 + b * 64, 440 + b * 46], [70 + b * 60, 452 + b * 44], [110 + b * 58, 446 + b * 40]], 7, '#2A1B12', 0.4, 50 + b + idx * 9);

    if (idx === 0) {
      // 마을 흙가마: 한옥 처마 · 흙가마 둥근 아궁이 · 종이 등롱
      g.save(); g.strokeStyle = hexA(INK, 0.95); g.fillStyle = '#16100C';
      // 왼쪽 처마
      g.beginPath(); g.moveTo(-10, 150); g.quadraticCurveTo(50, 148, 96, 122); g.lineTo(104, 138); g.quadraticCurveTo(56, 168, -10, 172); g.closePath(); g.fill(); inkStroke(g, 3, INK);
      g.fillStyle = '#2A1B12'; g.fillRect(-10, 172, 86, 120); inkStroke(g, 3, INK);
      // 오른쪽 처마
      g.beginPath(); g.moveTo(400, 170); g.quadraticCurveTo(336, 162, 292, 130); g.lineTo(284, 146); g.quadraticCurveTo(334, 180, 400, 190); g.closePath(); g.fillStyle = '#16100C'; g.fill(); inkStroke(g, 3, INK);
      g.fillStyle = '#2A1B12'; g.fillRect(304, 190, 96, 110); inkStroke(g, 3, INK);
      g.restore();
      // 흙가마 돔
      g.beginPath(); g.moveTo(40, 470); g.quadraticCurveTo(52, 372, 132, 368); g.quadraticCurveTo(206, 372, 214, 470); g.closePath();
      g.fillStyle = lg(g, 0, 368, 0, 470, ['#7A5236', '#4A2E1C', '#2A180E']); g.fill(); inkStroke(g, 3.4, INK);
      // 아궁이 입
      g.beginPath(); g.moveTo(94, 470); g.quadraticCurveTo(100, 414, 128, 412); g.quadraticCurveTo(156, 414, 162, 470); g.closePath();
      g.fillStyle = rg(g, 128, 452, 4, 128, 448, 44, ['#FFF0A0', '#FF8A2E', '#B5281C']); g.fill(); inkStroke(g, 3, INK);
      // 등롱 줄
      g.strokeStyle = hexA(INK, 0.9); g.lineWidth = 2.4; g.beginPath(); g.moveTo(56, 80); g.lineTo(56, 124); g.moveTo(334, 78); g.lineTo(334, 122); g.stroke();
      g.fillStyle = '#FF9A3C'; rr(g, 40, 122, 32, 42, 10); g.fill(); inkStroke(g, 2.6, INK);
      rr(g, 318, 120, 32, 42, 10); g.fillStyle = '#FFB85A'; g.fill(); inkStroke(g, 2.6, INK);
      g.fillStyle = CRIMSON; g.fillRect(40, 139, 32, 5); g.fillRect(318, 137, 32, 5);
      // 담장
      g.fillStyle = '#2A1E16'; g.fillRect(224, 356, 90, 36); inkStroke(g, 2.4, INK);
      g.fillStyle = hexA(INK, 0.5); g.fillRect(224, 350, 90, 9);
    } else if (idx === 1) {
      // 쇠뿔 석굴: 종유석 · 거대 쇠뿔 · 석굴 아치
      g.fillStyle = '#0A1014';
      for (var s = 0; s < 12; s++) {
        var sx = s * 36 + (s % 2) * 10, sl = 46 + hash(s * 3.1) * 70;
        poly(g, [[sx - 16, 0], [sx + 16, 0], [sx + 2, sl]]); g.fillStyle = hexA('#0C1318', 0.95); g.fill(); inkStroke(g, 2, INK);
      }
      // 석굴 벽 아치
      g.beginPath(); g.moveTo(0, 470); g.quadraticCurveTo(30, 210, 195, 190); g.quadraticCurveTo(360, 210, 390, 470); g.strokeStyle = hexA('#2E3B48', 0.9); g.lineWidth = 26; g.stroke();
      g.save(); g.strokeStyle = hexA('#7FC8FF', 0.22); g.lineWidth = 3;
      g.beginPath(); g.moveTo(14, 452); g.quadraticCurveTo(42, 220, 195, 202); g.quadraticCurveTo(348, 220, 376, 452); g.stroke(); g.restore();
      // 거대 쇠뿔 (좌우에서 뻗어 나옴)
      drawHorn(g, 26, 402, 1.5, -0.9, '#BCCDDA', '#3E5262', -0.55, 84);
      drawHorn(g, 364, 402, 1.5, 0.9, '#BCCDDA', '#3E5262', -0.55, 84);
      // 용광로 구덩이
      g.fillStyle = rg(g, 195, 430, 4, 195, 430, 80, ['#FFE066', '#FF8A2E', '#7A1F0C']); g.beginPath(); g.ellipse(195, 434, 64, 20, 0, 0, TAU); g.fill(); inkStroke(g, 3, INK);
      // 광석 더미
      drawOre(g, 'bronze', 72, 440, 18, 0, { badge: false }); drawOre(g, 'silvervein', 318, 446, 18, 0, { badge: false });
    } else if (idx === 2) {
      // 용암 폭포: 좌우 절벽 + 중앙 용암 낙하
      poly(g, [[0, 0], [96, 0], [126, 420], [0, 470]]); g.fillStyle = lg(g, 0, 0, 120, 0, ['#1A0C08', '#3A1810']); g.fill(); inkStroke(g, 3, INK);
      poly(g, [[390, 0], [294, 0], [264, 420], [390, 470]]); g.fillStyle = lg(g, 390, 0, 270, 0, ['#1A0C08', '#3A1810']); g.fill(); inkStroke(g, 3, INK);
      // 폭포
      g.fillStyle = lg(g, 0, 90, 0, 470, ['#FFE066', '#FF6B1A', '#FF3D1A', '#8A1B0C']); g.fillRect(158, 100, 74, 356);
      g.save(); g.strokeStyle = hexA('#FFF3B0', 0.65); g.lineWidth = 4; g.lineCap = 'round';
      for (var f = 0; f < 5; f++) { g.beginPath(); g.moveTo(170 + f * 12, 110 + (f % 2) * 20); g.quadraticCurveTo(166 + f * 13, 280, 172 + f * 12, 446); g.stroke(); }
      g.restore();
      // 하단 용암 웅덩이
      g.fillStyle = rg(g, 195, 452, 4, 195, 452, 120, ['#FFF0A0', '#FF6B1A', '#9C220C']); g.beginPath(); g.ellipse(195, 456, 104, 26, 0, 0, TAU); g.fill(); inkStroke(g, 3, INK);
      drawSpark(g, 250, 210, 8, 0, GOLD); drawSpark(g, 142, 300, 6, 1, GOLD);
    } else {
      // 천상 불꽃 제단: 구름바다 · 별 · 부유 제단
      g.save(); g.fillStyle = hexA('#0B1020', 0.8); g.fillRect(0, 0, W, 300);
      for (var st = 0; st < 46; st++) {
        var sxx = hash(st * 3.7) * W, syy = hash(st * 5.3) * 280, sr = 0.8 + hash(st * 1.9) * 2.2;
        g.globalAlpha = 0.35 + hash(st * 2.2) * 0.55; g.fillStyle = st % 5 === 0 ? GOLD : WHITE;
        g.beginPath(); g.arc(sxx, syy, sr, 0, TAU); g.fill();
      }
      g.restore();
      // 달
      circle(g, 312, 104, 34); g.fillStyle = '#FFF3D0'; g.fill(); inkStroke(g, 3, INK);
      inkCloud(g, 300, 104, 44, 44, PAPER2, 0.35, 7);
      // 구름바다
      for (var cl = 0; cl < 5; cl++) inkCloud(g, 40 + cl * 82, 392 + (cl % 2) * 14, 150, 60, '#C9C2DA', 0.35, 40 + cl);
      // 부유 제단 계단
      poly(g, [[90, 470], [300, 470], [330, 500], [60, 500]]); g.fillStyle = '#3E3358'; g.fill(); inkStroke(g, 3.2, INK);
      poly(g, [[60, 500], [330, 500], [356, 536], [34, 536]]); g.fillStyle = '#2A2340'; g.fill(); inkStroke(g, 3.2, INK);
      // 성스러운 불꽃 고리
      drawBrushRing(g, 195, 290, 108, 136, hexA(GOLD, 0.9), 17, 0.7, 28);
      drawSpark(g, 120, 190, 8, 0, GOLD); drawSpark(g, 276, 178, 7, 1, GOLD);
    }
    // 한지 결 · 먹 튀김
    g.save(); g.globalAlpha = 0.05; g.fillStyle = PAPER;
    for (var p = 0; p < 90; p++) { g.fillRect(hash(p * 2.1) * W, hash(p * 3.9) * H, 1.4, 1.4); }
    g.restore();
    drawInkSplat(g, 30, 300, 34, 14, INK, 0.55, 5 + idx); drawInkSplat(g, 362, 350, 30, 12, INK, 0.5, 19 + idx);
  }

  function drawEmberParticles(c, t, n, opts) {
    opts = opts || {}; t = t || 0; n = n || 16;
    var top = opts.top == null ? 100 : opts.top, bottom = opts.bottom == null ? H : opts.bottom;
    c.save();
    for (var i = 0; i < n; i++) {
      var seed = i * 7.3 + (opts.seed || 0);
      var sp = 26 + hash(seed + 1) * 46;
      var y = bottom - ((t * sp + hash(seed + 2) * (bottom - top)) % (bottom - top));
      var x = hash(seed + 3) * W + Math.sin(t * 1.4 + i) * 16;
      var r = 1.2 + hash(seed + 4) * 2.6;
      var a = 0.35 + 0.65 * Math.abs(Math.sin(t * 3 + i * 1.7));
      c.globalAlpha = a;
      c.fillStyle = i % 4 === 0 ? GOLD : (i % 3 === 0 ? LAVA : EMBER);
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      if (i % 6 === 0) { c.globalAlpha = a * 0.5; c.beginPath(); c.arc(x, y, r * 3.4, 0, TAU); c.fill(); }
    }
    c.restore();
  }

  function animateStation(c, idx, t) {
    if (idx === 0) {
      // 등롱 · 아궁이 불티
      c.save(); c.globalAlpha = 0.32 + Math.sin(t * 5) * 0.1;
      c.fillStyle = rg(c, 56, 142, 2, 56, 142, 44, [hexA(GOLD, 0.8), hexA(EMBER, 0)]);
      c.beginPath(); c.arc(56, 142, 44, 0, TAU); c.fill();
      c.beginPath(); c.arc(334, 140, 44, 0, TAU); c.fill(); c.restore();
      c.save(); c.globalAlpha = 0.4 + Math.sin(t * 8) * 0.14;
      c.fillStyle = rg(c, 128, 448, 2, 128, 448, 46, [hexA(GOLD, 0.8), hexA(LAVA, 0)]);
      c.beginPath(); c.arc(128, 448, 46, 0, TAU); c.fill(); c.restore();
    } else if (idx === 1) {
      c.save(); c.globalAlpha = 0.35 + Math.sin(t * 5.5) * 0.12;
      c.fillStyle = rg(c, 195, 436, 4, 195, 436, 80, [hexA('#FFE066', 0.8), hexA(EMBER, 0)]);
      c.beginPath(); c.ellipse(195, 436, 80, 26, 0, 0, TAU); c.fill(); c.restore();
      c.save(); c.strokeStyle = hexA('#9FD8FF', 0.35 + Math.sin(t * 4) * 0.15); c.lineWidth = 3;
      c.beginPath(); c.moveTo(14, 452); c.quadraticCurveTo(42, 220, 195, 202); c.quadraticCurveTo(348, 220, 376, 452); c.stroke(); c.restore();
    } else if (idx === 2) {
      // 흐르는 용암 줄기
      for (var k = 0; k < 4; k++) {
        var off = (t * 130 + k * 92) % 356;
        c.save(); c.globalAlpha = 0.6; c.strokeStyle = k % 2 ? '#FFF0A0' : '#FFB03A'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(166 + k * 16, 104 + off); c.lineTo(170 + k * 16, 104 + off + 46); c.stroke(); c.restore();
      }
      c.save(); c.globalAlpha = 0.4 + Math.sin(t * 6) * 0.14;
      c.fillStyle = rg(c, 195, 456, 4, 195, 456, 118, [hexA('#FFF0A0', 0.8), hexA(LAVA, 0)]);
      c.beginPath(); c.ellipse(195, 456, 118, 30, 0, 0, TAU); c.fill(); c.restore();
    } else {
      // 천상 불꽃 고리 회전 · 별 반짝
      c.save(); c.translate(195, 290); c.rotate(t * 0.25);
      for (var a = 0; a < 10; a++) {
        var ang = a * TAU / 10;
        c.globalAlpha = 0.35 + 0.3 * Math.sin(t * 4 + a);
        drawSpark(c, Math.cos(ang) * 126, Math.sin(ang) * 126, 9, t + a, GOLD);
      }
      c.restore();
      c.save(); c.globalAlpha = 0.3 + Math.sin(t * 3) * 0.1; c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 6;
      c.beginPath(); c.arc(195, 290, 112, t * 0.4, t * 0.4 + 2.2); c.stroke(); c.restore();
    }
    drawEmberParticles(c, t, idx === 2 ? 24 : 16, { top: 110, bottom: 620, seed: idx * 31 });
  }

  function drawStationBg(c, stationIdx, t) {
    stationIdx = clamp(stationIdx | 0, 0, 3); t = t || 0;
    if (!BG_CACHE[stationIdx] && BG_CACHE[stationIdx] !== null) {
      try {
        var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        paintStation(cv.getContext('2d'), stationIdx);
        BG_CACHE[stationIdx] = cv;
      } catch (e) { BG_CACHE[stationIdx] = null; }
    }
    if (BG_CACHE[stationIdx]) c.drawImage(BG_CACHE[stationIdx], 0, 0);
    else paintStation(c, stationIdx);
    animateStation(c, stationIdx, t);
  }
  var drawBackground = drawStationBg;

  // ---------------------------------------------------------------------------
  //  타이틀 · 허브 장면
  // ---------------------------------------------------------------------------
  function drawTitleScene(c, t) {
    t = t || 0;
    // 밤하늘 먹물 + 용광로 열기
    c.fillStyle = lg(c, 0, 0, 0, H, ['#120C09', '#3A160C', '#1E0D08', '#0A0705']); c.fillRect(0, 0, W, H);
    c.fillStyle = rg(c, 195, 392, 12, 195, 392, 330, [hexA(EMBER, 0.55), hexA(EMBER2, 0.28), hexA(EMBER2, 0)]); c.fillRect(0, 0, W, H);
    inkCloud(c, 70, 120, 260, 130, INK, 0.6, 3); inkCloud(c, 320, 170, 240, 120, INK, 0.55, 9); inkCloud(c, 195, 320, 420, 100, '#0C0705', 0.5, 14);
    // 원경 화산
    c.beginPath(); c.moveTo(-10, 420); c.quadraticCurveTo(86, 322, 150, 372); c.quadraticCurveTo(195, 292, 240, 366); c.quadraticCurveTo(310, 318, 400, 414); c.lineTo(400, 500); c.lineTo(-10, 500); c.closePath();
    c.fillStyle = hexA('#0A0605', 0.9); c.fill();
    c.fillStyle = rg(c, 195, 306, 2, 195, 306, 84, [hexA(LAVA, 0.85), hexA(EMBER, 0.3), hexA(EMBER, 0)]); c.beginPath(); c.ellipse(195, 310, 70, 20, 0, 0, TAU); c.fill();
    // 먹물 붓 원 (엔소) 뒤
    drawBrushRing(c, 195, 416, 132, 158, hexA(INK, 0.85), 5, 0.85, 30);
    drawBrushRing(c, 195, 416, 138, 148, hexA(EMBER, 0.75), 11, 0.55, 22);
    // 거대 도깨비 실루엣 (뒤편 — 눈 빛)
    c.save(); c.globalAlpha = 0.92;
    c.beginPath(); c.ellipse(195, 270, 104, 88, 0, 0, TAU); c.fillStyle = hexA('#0E0907', 0.92); c.fill();
    drawHorn(c, 128, 232, 1.1, -0.5, '#2A1C14', '#0E0907', -0.5, 58);
    drawHorn(c, 262, 232, 1.1, 0.5, '#2A1C14', '#0E0907', 0.5, 58);
    c.save(); c.shadowColor = GOLD; c.shadowBlur = 14;
    var eb = 0.75 + Math.sin(t * 2.4) * 0.25;
    c.globalAlpha = eb; c.fillStyle = GOLD;
    c.beginPath(); c.ellipse(160, 262, 15, 9, -0.2, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(230, 262, 15, 9, 0.2, 0, TAU); c.fill();
    c.restore();
    c.restore();
    // 모루 + 벼리는 검 + 대장장 불이
    drawAnvil(c, 232, 512, 1.15, t, { hot: true, swing: (Math.sin(t * 3.2) + 1) * 0.5, quality: 3, glow: GOLD });
    drawHero(c, 128, 486, 1.02, t, { pose: 'forge' });
    // 불티 · 튀김
    drawEmberParticles(c, t, 26, { top: 150, bottom: 640, seed: 7 });
    drawInkSplat(c, 44, 330, 40, 16, INK, 0.6, 21); drawInkSplat(c, 348, 388, 36, 14, INK, 0.55, 27);
    drawInkSplat(c, 310, 540, 26, 10, CRIMSON, 0.35, 33);
    // 인주 도장
    c.save(); c.translate(330, 318); c.rotate(-0.12);
    rr(c, -21, -21, 42, 42, 6); c.fillStyle = hexA(CRIMSON, 0.92); c.fill(); inkStroke(c, 2.4, INK);
    txt(c, '쇠뿔', 0, 1, 15, '#FFF6E4', null, 0, 'center', SERIF);
    c.restore();
  }

  function drawHubScene(c, w, h, t, opts) {
    t = t || 0; w = w || 284; h = h || 168;
    c.save();
    c.fillStyle = lg(c, 0, 0, 0, h, ['#2A1B12', '#120C09']); c.fillRect(0, 0, w, h);
    inkCloud(c, w * 0.5, h * 0.5, w * 0.9, h * 0.9, EMBER2, 0.4, 7);
    // 벽 선반 · 매달린 검
    c.fillStyle = '#0D0806'; c.fillRect(0, h * 0.62, w, h * 0.38);
    for (var i = 0; i < 5; i++) { c.save(); c.translate(24 + i * 22, 30); c.rotate(-0.25); drawSword(c, 0, 0, 0.42, 0, t, { tint: STEEL, hot: false, length: 50 }); c.restore(); }
    // 용광로 아치 (왼쪽)
    c.beginPath(); c.moveTo(10, h * 0.8); c.quadraticCurveTo(18, 28, 62, 30); c.quadraticCurveTo(104, 30, 108, h * 0.8); c.closePath();
    c.fillStyle = '#241610'; c.fill(); inkStroke(c, 3, INK);
    c.beginPath(); c.moveTo(36, h * 0.8); c.quadraticCurveTo(42, 58, 60, 58); c.quadraticCurveTo(80, 58, 84, h * 0.8); c.closePath();
    c.fillStyle = rg(c, 60, 100, 3, 60, 96, 40, ['#FFF0A0', '#FF7A1A', '#8A1B0C']); c.fill(); inkStroke(c, 2.6, INK);
    // 모루 · 검
    drawAnvil(c, w * 0.5, h * 0.56 + Math.sin(t * 2) * 2, 0.62, t, { hot: true, swing: (Math.sin(t * 2.6) + 1) * 0.5, quality: 2 });
    drawHero(c, w * 0.78, h * 0.62, 0.58, t, { pose: 'idle' });
    drawHalmae(c, w * 0.16, h * 0.74, 0.42, t);
    drawEmberParticles(c, t, 10, { top: 20, bottom: h, seed: 3 });
    drawInkSplat(c, w - 16, 18, 18, 10, INK, 0.5, 4);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  API 내보내기
  // ---------------------------------------------------------------------------
  var API = {
    W: W, H: H, INK: INK, FONT: FONT, SERIF: SERIF,
    PAL: { INK: INK, INK2: INK2, PAPER: PAPER, PAPER2: PAPER2, EMBER: EMBER, EMBER2: EMBER2, GOLD: GOLD, CRIMSON: CRIMSON, LAVA: LAVA, STEEL: STEEL, STEEL2: STEEL2, DEEP: DEEP, ASH: ASH, WHITE: WHITE, JADE: JADE, HOT: HOT },
    ORE: ORE, ORE_ORDER: ORE_ORDER, ORE_LIST: ORE_LIST,
    UPGRADES: UPGRADES, BOSSES: BOSSES, STATIONS: STATIONS, WEAPONS: WEAPONS, WEAPON_LIST: WEAPON_LIST, FIELD: FIELD,
    oreById: function (id) { return ORE_MAP[id] || ORE.mudiron; },
    bossById: function (id) { return BOSS_MAP[id] || BOSSES[0]; },
    stationById: function (id) { return STATION_MAP[id] || STATIONS[0]; },
    weaponById: function (id) { return WEAPON_MAP[id] || WEAPONS[0]; },
    drawOre: drawOre, drawHammer: drawHammer, drawSword: drawSword, drawWeapon: drawWeapon, drawWeaponCard: drawWeaponCard,
    drawAnvil: drawAnvil, drawForgeGauge: drawForgeGauge, drawHorn: drawHorn,
    drawSpark: drawSpark, drawSlashArc: drawSlashArc, drawInkSplat: drawInkSplat, drawBrushRing: drawBrushRing,
    drawEmberParticles: drawEmberParticles, drawHero: drawHero, drawHalmae: drawHalmae, drawBoss: drawBoss,
    drawPortrait: drawPortrait, drawStationBg: drawStationBg, drawBackground: drawBackground, clearBgCache: clearBgCache,
    drawTitleScene: drawTitleScene, drawHubScene: drawHubScene
  };
  API.fns = ['drawOre', 'drawWeapon', 'drawWeaponCard', 'drawSword', 'drawAnvil', 'drawHammer', 'drawForgeGauge', 'drawSpark', 'drawSlashArc', 'drawHero', 'drawHalmae', 'drawBoss', 'drawPortrait', 'drawTitleScene', 'drawHubScene', 'drawStationBg', 'drawEmberParticles', 'drawInkSplat', 'drawBrushRing', 'drawHorn'];
  API._int = { clamp: clamp, lerp: lerp, hash: hash, hexA: hexA, lg: lg, rg: rg, rr: rr, circle: circle, poly: poly, star: star, txt: txt, brushStroke: brushStroke, inkStroke: inkStroke, inkCloud: inkCloud, drawInkSplat: drawInkSplat, drawBrushRing: drawBrushRing, drawSpark: drawSpark, drawSlashArc: drawSlashArc, paintStation: paintStation, animateStation: animateStation, drawEmberParticles: drawEmberParticles, drawAnvil: drawAnvil, drawSword: drawSword, drawHammer: drawHammer, drawHero: drawHero, drawHalmae: drawHalmae, drawBoss: drawBoss, drawPortrait: drawPortrait, drawForgeGauge: drawForgeGauge, drawWeapon: drawWeapon, drawOre: drawOre, drawStationBg: drawStationBg, drawTitleScene: drawTitleScene, drawHubScene: drawHubScene, drawHorn: drawHorn, clearBgCache: clearBgCache };
  return API;
})();

/* ============================================================================
 *  v2.0 core — 수묵 헬퍼 · WHO/EMOTIONS · Portraits 7인 × 감정 8종 · PaletteFX 6종
 *  「꺼져 가는 불의 일지」 — 조선 수묵 붓터치 × 암전 시네마 컷인/대장장 일지
 * ========================================================================== */
  var I = S._int;
  var W = S.W, H = S.H, TAU = Math.PI * 2;
  var PALX = S.PAL;
  var INK = PALX.INK, PAPER = PALX.PAPER, PAPER2 = PALX.PAPER2, EMBER = PALX.EMBER, EMBER2 = PALX.EMBER2,
      GOLD = PALX.GOLD, CRIMSON = PALX.CRIMSON, LAVA = PALX.LAVA, STEEL = PALX.STEEL, STEEL2 = PALX.STEEL2,
      WHITE = PALX.WHITE, HOT = PALX.HOT, ASH = PALX.ASH, JADE = PALX.JADE, DEEP = PALX.DEEP;
  var FONT = S.FONT, SERIF = S.SERIF;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hexA(hex, a) { return I.hexA(hex, a); }
  function lg(c, x0, y0, x1, y1, stops) { return I.lg(c, x0, y0, x1, y1, stops); }
  function rg(c, x0, y0, r0, x1, y1, r1, stops) { return I.rg(c, x0, y0, r0, x1, y1, r1, stops); }
  function rr(c, x, y, w, h, r) { I.rr(c, x, y, w, h, r); }
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); c.closePath(); }
  function poly(c, pts, close) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
    if (close !== false) c.closePath();
  }
  function star(c, x, y, r1, r2, n, rot) { I.star(c, x, y, r1, r2, n, rot); }
  function inkStroke(c, w, color) { c.lineWidth = w || 3; c.strokeStyle = color || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  function txt(c, s, x, y, size, fill, stroke, sw, align, font) { I.txt(c, s, x, y, size, fill, stroke, sw, align, font); }
  function inkCloud(c, x, y, w, h, color, alpha, seed) { I.inkCloud(c, x, y, w, h, color, alpha, seed); }
  function drawInkSplat(c, x, y, r, n, color, alpha, seed) { I.drawInkSplat(c, x, y, r, n, color, alpha, seed); }
  function drawBrushRing(c, x, y, r0, r1, color, seed, alpha, segs) { I.drawBrushRing(c, x, y, r0, r1, color, seed, alpha, segs); }
  function drawSpark(c, x, y, r, t, color) { I.drawSpark(c, x, y, r, t, color); }
  function drawSlashArc(c, x, y, r, ang, p, color) { I.drawSlashArc(c, x, y, r, ang, p, color); }
  function brushStroke(c, pts, w, color, alpha, seed) { I.brushStroke(c, pts, w, color, alpha, seed); }

  // 가산 합성 글로우 스프라이트 캐시 (shadowBlur 0)
  var GLOW_CACHE = {};
  function glowSprite(col) {
    if (GLOW_CACHE[col]) return GLOW_CACHE[col];
    try {
      var cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
      var g = cv.getContext('2d');
      var gd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gd.addColorStop(0, hexA(col, 0.95)); gd.addColorStop(0.38, hexA(col, 0.4)); gd.addColorStop(1, hexA(col, 0));
      g.fillStyle = gd; g.fillRect(0, 0, 64, 64);
      GLOW_CACHE[col] = cv; return cv;
    } catch (e) { GLOW_CACHE[col] = null; return null; }
  }
  function drawGlow(c, x, y, r, col, alpha) {
    var sp = glowSprite(col || GOLD); if (!sp) return;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = alpha == null ? 0.6 : alpha;
    c.drawImage(sp, x - r, y - r, r * 2, r * 2);
    c.restore();
  }

/* ============================================================================
 *  Portraits — 초상화 7인 × 감정 8종 (메달리온 · 수묵 붓터치 + 불티)
 * ========================================================================== */
  var WHO = [
    { id: 'buli',       name: '불이',    tag: '견습 대장장 · 주인공',        col: '#FFC83C', bg: ['#FF9A3C', '#7A2A10'], accent: '#FFE066', seal: '火' },
    { id: 'halmae',     name: '쇠할매',  tag: '대장장 스승 · 불의 일지',     col: '#7FD3C9', bg: ['#4A5A62', '#141A1E'], accent: '#FFC83C', seal: '師' },
    { id: 'kkambugi',   name: '깜부기',  tag: '불똥 도깨비 · 제1 대장간',    col: '#FF8A3C', bg: ['#5A2E18', '#1A0C08'], accent: '#FF6B1A', seal: '燼' },
    { id: 'ppuldaegam', name: '뿔대감',  tag: '쇠뿔 장수 · 제2 대장간',      col: '#9FD8FF', bg: ['#1E3A4C', '#0A1418'], accent: '#9FD8FF', seal: '角' },
    { id: 'igeul',      name: '이글',    tag: '용암 대장 · 제3 대장간',      col: '#FF5A2E', bg: ['#7A2410', '#1E0A06'], accent: '#FF3D1A', seal: '炎' },
    { id: 'sseolbyeol', name: '쇠별왕',  tag: '천상 대장장 · 제4 대장간',    col: '#FFE066', bg: ['#3A3566', '#120E24'], accent: '#FFE066', seal: '星' },
    { id: 'narrator',   name: '불의 일지', tag: '대장장 일지 · 이야기꾼',     col: '#F3E7CF', bg: ['#8A6A44', '#2A1B12'], accent: '#F3E7CF', seal: '記' }
  ];
  var WHO_MAP = {};
  (function () { for (var i = 0; i < WHO.length; i++) WHO_MAP[WHO[i].id] = WHO[i]; })();
  var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
  var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '해학', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };

  // 감정 소품
  function emoSweat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#8FD8F5'; c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(5.5, 1, 0, 6); c.quadraticCurveTo(-5.5, 1, 0, -8); c.closePath(); c.fill();
    inkStroke(c, 1.4, INK); c.fillStyle = 'rgba(255,255,255,.8)'; circle(c, -1.4, 1.6, 1.3); c.fill(); c.restore();
  }
  function emoTear(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = col || '#7FD8F0'; c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(5, 2, 0, 6.5); c.quadraticCurveTo(-5, 2, 0, -7); c.closePath(); c.fill();
    inkStroke(c, 1.3, '#2b6f8a'); c.fillStyle = 'rgba(255,255,255,.85)'; circle(c, -1.2, 2, 1.2); c.fill(); c.restore();
  }
  function emoVein(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = CRIMSON; c.lineWidth = 2.2; c.lineCap = 'round';
    for (var i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(4, -8); c.quadraticCurveTo(9, -4, 8, 0); c.stroke(); }
    c.restore();
  }
  function emoBlush(c, x, y, r) { c.fillStyle = 'rgba(240,110,110,.42)'; c.beginPath(); c.ellipse(x, y, r, r * 0.68, 0, 0, TAU); c.fill(); }

  // 감정 표정 — 얼굴 중심 (fx, fy), 로컬 좌표계 (눈 ±15, 0 · 입 ~14~22)
  function emoFace(c, fx, fy, emo, o) {
    o = o || {};
    var eyeC = o.eye || GOLD, browC = o.brow || INK;
    c.save(); c.translate(fx, fy);
    for (var side = -1; side <= 1; side += 2) {
      var x = side * 15;
      if (emo === 'smile' || emo === 'laugh') {
        c.strokeStyle = INK; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.arc(x, 4, 8, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
      } else if (emo === 'shock') {
        c.fillStyle = '#FFF6E4'; circle(c, x, 0, 10.5); c.fill(); inkStroke(c, 2.4, INK);
        c.fillStyle = INK; circle(c, x, 1, 3.4); c.fill();
      } else if (emo === 'resolve') {
        c.fillStyle = '#FFF6E4'; circle(c, x, 0, 8.6); c.fill(); inkStroke(c, 2.2, INK);
        c.fillStyle = eyeC; circle(c, x + side * 1, 0.6, 5.2); c.fill();
        c.fillStyle = '#FFF6E4'; circle(c, x + side * 1 - 1.6, -1.6, 1.9); c.fill();
        c.fillStyle = GOLD; poly(c, [[x, -4], [x + 2.2, 0.4], [x, 2.8], [x - 2.2, 0.4]]); c.fill();
      } else if (emo === 'angry') {
        c.fillStyle = '#FFF6E4'; circle(c, x, 1, 6.8); c.fill(); inkStroke(c, 2.2, INK);
        c.fillStyle = LAVA; circle(c, x + side * 1.2, 1.6, 4.2); c.fill();
        c.fillStyle = INK; circle(c, x + side * 1.2, 1.6, 2); c.fill();
      } else if (emo === 'sad' || emo === 'tear') {
        c.fillStyle = '#FFF6E4'; circle(c, x, 2, 7.6); c.fill(); inkStroke(c, 2.2, INK);
        c.fillStyle = INK; circle(c, x, 3.4, 4); c.fill();
        if (emo === 'tear') { c.fillStyle = 'rgba(120,200,240,.75)'; circle(c, x, 5, 5.6); c.fill(); }
      } else {
        c.fillStyle = '#FFF6E4'; circle(c, x, 0, 8.2); c.fill(); inkStroke(c, 2.2, INK);
        c.fillStyle = eyeC; circle(c, x + side * 1.4, 0.8, 4.8); c.fill();
        c.fillStyle = INK; circle(c, x + side * 1.4, 0.8, 2.2); c.fill();
        c.fillStyle = 'rgba(255,255,255,.9)'; circle(c, x + side * 1.4 - 1.8, -1.2, 1.4); c.fill();
      }
      c.strokeStyle = browC; c.lineWidth = 3.4; c.lineCap = 'round';
      if (emo === 'angry') { c.beginPath(); c.moveTo(x - side * 11, -14); c.lineTo(x + side * 6, -8); c.stroke(); }
      else if (emo === 'resolve') { c.beginPath(); c.moveTo(x - side * 10, -12); c.lineTo(x + side * 7, -11); c.stroke(); }
      else if (emo === 'sad' || emo === 'tear') { c.beginPath(); c.moveTo(x - side * 10, -10); c.lineTo(x + side * 7, -14); c.stroke(); }
      else if (emo === 'shock') { c.beginPath(); c.moveTo(x - side * 9, -16); c.lineTo(x + side * 7, -15); c.stroke(); }
      else if (emo === 'calm') { c.beginPath(); c.moveTo(x - side * 9, -13); c.lineTo(x + side * 6, -13); c.stroke(); }
    }
    c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
    if (emo === 'laugh') {
      c.fillStyle = '#3A1410'; c.beginPath(); c.moveTo(-11, 14); c.quadraticCurveTo(0, 28, 11, 14); c.closePath(); c.fill(); inkStroke(c, 2.2, INK);
      c.fillStyle = '#F28B8B'; c.beginPath(); c.ellipse(0, 21, 5, 2.6, 0, 0, TAU); c.fill();
    } else if (emo === 'smile') {
      c.beginPath(); c.arc(0, 12, 10, 0.25, Math.PI - 0.25); c.stroke();
    } else if (emo === 'angry') {
      c.fillStyle = '#3A1410'; c.beginPath(); c.moveTo(-12, 17); c.lineTo(-6, 12); c.lineTo(0, 16.5); c.lineTo(6, 12); c.lineTo(12, 17); c.quadraticCurveTo(0, 23, -12, 17); c.closePath(); c.fill(); inkStroke(c, 2, INK);
    } else if (emo === 'shock') {
      c.fillStyle = '#3A1410'; c.beginPath(); c.ellipse(0, 19, 5.4, 7, 0, 0, TAU); c.fill(); inkStroke(c, 2, INK);
    } else if (emo === 'sad') {
      c.beginPath(); c.arc(0, 25, 9, Math.PI + 0.3, Math.PI * 2 - 0.3); c.stroke();
    } else if (emo === 'tear') {
      c.fillStyle = '#3A1410'; c.beginPath(); c.ellipse(0, 18, 6, 4.4, 0, 0, TAU); c.fill(); inkStroke(c, 2, INK);
      c.strokeStyle = '#5AA8D8'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-9, 4); c.quadraticCurveTo(-12, 13, -10, 22); c.moveTo(9, 4); c.quadraticCurveTo(12, 13, 10, 22); c.stroke();
    } else if (emo === 'resolve') {
      c.beginPath(); c.moveTo(-8, 16); c.lineTo(8, 16); c.stroke();
    } else {
      c.beginPath(); c.arc(0, 12, 7, 0.35, Math.PI - 0.35); c.stroke();
    }
    if (emo === 'angry') emoVein(c, 32, -22, 1.1);
    if (emo === 'shock') emoSweat(c, 30, -16, 1.2);
    if (emo === 'smile' || emo === 'laugh') { emoBlush(c, -27, 9, 5.5); emoBlush(c, 27, 9, 5.5); }
    if (emo === 'resolve') drawSpark(c, 36, -20, 6, o.t || 0, GOLD);
    if (emo === 'tear') { emoTear(c, -26, 7, 1.2); emoTear(c, 26, 7, 1.2); }
    if (emo === 'sad') emoTear(c, 24, 8, 1.0);
    c.restore();
  }

  // 도깨비 흉상 (보스 4종)
  function dokBust(c, id, emo, t) {
    var b = S.bossById(id);
    // 어깨 · 갑옷 깃
    c.beginPath(); c.moveTo(-64, 86); c.quadraticCurveTo(-60, 42, -26, 32); c.lineTo(26, 32); c.quadraticCurveTo(60, 42, 64, 86); c.closePath();
    c.fillStyle = lg(c, 0, 32, 0, 86, [b.skin, b.skin2]); c.fill(); inkStroke(c, 3.6, INK);
    rr(c, -48, 40, 36, 24, 10); c.fillStyle = b.armor; c.fill(); inkStroke(c, 2.6, INK);
    rr(c, 12, 40, 36, 24, 10); c.fillStyle = b.armor; c.fill(); inkStroke(c, 2.6, INK);
    circle(c, -32, 52, 3.4); c.fillStyle = b.metal; c.fill(); circle(c, 32, 52, 3.4); c.fillStyle = b.metal; c.fill();
    // 부적
    rr(c, -9, 56, 18, 24, 3); c.fillStyle = '#F3E7CF'; c.fill(); inkStroke(c, 2, INK);
    c.fillStyle = CRIMSON; c.fillRect(-5, 62, 10, 3); c.fillRect(-2, 66, 4, 10);
    var hy = -10;
    // 머리
    circle(c, 0, hy, 40); c.fillStyle = rg(c, -12, hy - 14, 3, 0, hy + 2, 50, [b.skin, b.skin2]); c.fill(); inkStroke(c, 4.2, INK);
    // 뾰족 귀
    poly(c, [[-36, hy - 4], [-58, hy - 22], [-40, hy + 12]]); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    poly(c, [[36, hy - 4], [58, hy - 22], [40, hy + 12]]); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.8, INK);
    // 갈기
    c.beginPath(); c.moveTo(-30, hy - 20); c.quadraticCurveTo(-20, hy - 48, -6, hy - 38); c.quadraticCurveTo(0, hy - 54, 12, hy - 38); c.quadraticCurveTo(26, hy - 50, 30, hy - 20); c.quadraticCurveTo(12, hy - 30, 0, hy - 28); c.quadraticCurveTo(-12, hy - 30, -30, hy - 20); c.closePath();
    c.fillStyle = b.hair; c.fill(); inkStroke(c, 2.8, INK);
    // 뿔
    var hl = b.hornLen || 40;
    drawHorn(c, -22, hy - 28, Math.max(0.7, hl / 56), -0.32, b.horn, b.horn2, -0.5, hl);
    drawHorn(c, 22, hy - 28, Math.max(0.7, hl / 56), 0.32, b.horn, b.horn2, 0.5, hl);
    // 보스별 장식
    if (id === 'ppuldaegam') {
      rr(c, -38, hy - 20, 76, 14, 5); c.fillStyle = b.armor; c.fill(); inkStroke(c, 2.6, INK);
      circle(c, -20, hy - 13, 3); c.fillStyle = b.metal; c.fill(); circle(c, 0, hy - 13, 3.4); c.fillStyle = GOLD; c.fill(); circle(c, 20, hy - 13, 3); c.fillStyle = b.metal; c.fill();
    } else if (id === 'igeul') {
      c.save(); c.globalAlpha = 0.9;
      for (var fi = 0; fi < 5; fi++) {
        var fa = -Math.PI * 0.85 + fi * Math.PI * 0.18;
        poly(c, [[Math.cos(fa) * 20, hy - 28 + Math.sin(fa) * 8], [Math.cos(fa) * 24 + (fi - 2) * 4, hy - 62 - (fi % 2) * 12], [Math.cos(fa) * 34, hy - 30 + Math.sin(fa) * 8]]);
        c.fillStyle = fi % 2 ? GOLD : EMBER; c.fill(); inkStroke(c, 1.8, INK);
      }
      c.restore();
      c.save(); c.strokeStyle = LAVA; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-30, hy + 16); c.lineTo(-20, hy + 24); c.moveTo(30, hy + 14); c.lineTo(22, hy + 24); c.stroke(); c.restore();
    } else if (id === 'sseolbyeol') {
      c.save(); c.translate(0, hy - 4); c.rotate(t * 0.25); c.strokeStyle = hexA(GOLD, 0.9); c.lineWidth = 3.2;
      circle(c, 0, 0, 52); c.stroke();
      for (var si = 0; si < 8; si++) { var sa = si * TAU / 8; drawSpark(c, Math.cos(sa) * 52, Math.sin(sa) * 52, 5.5, t + si, GOLD); }
      c.restore();
      star(c, 0, hy - 30, 6.5, 2.8, 4, 0); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.6, INK);
    } else if (id === 'kkambugi') {
      c.fillStyle = hexA(INK, 0.5); c.beginPath(); c.ellipse(-12, hy - 24, 13, 4.5, -0.2, 0, TAU); c.fill();
      drawSpark(c, 34, hy - 34, 6.5, t * 1.3, GOLD);
    }
    // 코
    circle(c, 0, hy + 4, 5.6); c.fillStyle = b.skin2; c.fill(); inkStroke(c, 2.2, INK);
    // 표정
    emoFace(c, 0, hy - 4, emo, { eye: b.eye, brow: INK, t: t });
  }

  // 불이 · 쇠할매 흉상
  function heroBust(c, emo, t) {
    // 저고리 어깨
    c.beginPath(); c.moveTo(-62, 86); c.quadraticCurveTo(-58, 40, -22, 30); c.lineTo(22, 30); c.quadraticCurveTo(58, 40, 62, 86); c.closePath();
    c.fillStyle = lg(c, 0, 30, 0, 86, ['#FFF6E4', '#EAD8B8', '#CDB48C']); c.fill(); inkStroke(c, 3.4, INK);
    // 앞치마 멜빵
    c.fillStyle = '#5A3A22'; c.beginPath(); c.moveTo(-20, 34); c.lineTo(-11, 86); c.lineTo(11, 86); c.lineTo(20, 34); c.closePath(); c.fill(); inkStroke(c, 2.4, INK);
    // 목
    rr(c, -10, 18, 20, 18, 6); c.fillStyle = '#E8BC92'; c.fill(); inkStroke(c, 2.6, INK);
    // 머리
    circle(c, 0, -8, 34); c.fillStyle = rg(c, -10, -20, 2, 0, -6, 44, ['#FFE0BE', '#F2C69B', '#C99265']); c.fill(); inkStroke(c, 3.4, INK);
    // 머리카락 · 상투
    c.beginPath(); c.moveTo(-34, -14); c.quadraticCurveTo(-32, -46, 0, -44); c.quadraticCurveTo(32, -46, 34, -14);
    c.quadraticCurveTo(18, -26, 0, -24); c.quadraticCurveTo(-18, -26, -34, -14); c.closePath();
    c.fillStyle = '#221A14'; c.fill(); inkStroke(c, 2.8, INK);
    circle(c, 0, -50, 11); c.fillStyle = '#221A14'; c.fill(); inkStroke(c, 2.6, INK);
    // 머리띠 (인주 붉은색)
    c.fillStyle = CRIMSON; c.fillRect(-34, -22, 68, 8); inkStroke(c, 1.8, INK);
    c.strokeStyle = CRIMSON; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(32, -18); c.quadraticCurveTo(46, -12 + Math.sin(t * 4) * 3, 52, 0 + Math.sin(t * 4) * 2); c.stroke();
    emoFace(c, 0, 0, emo, { eye: '#2A1C14', brow: '#221A14', t: t });
    drawSpark(c, -52, -34, 7, t, GOLD);
  }
  function halmaeBust(c, emo, t) {
    c.beginPath(); c.moveTo(-62, 86); c.quadraticCurveTo(-56, 40, -20, 30); c.lineTo(20, 30); c.quadraticCurveTo(56, 40, 62, 86); c.closePath();
    c.fillStyle = lg(c, 0, 30, 0, 86, ['#F6EFDF', '#D9CCB2']); c.fill(); inkStroke(c, 3.4, INK);
    c.strokeStyle = CRIMSON; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, 46); c.quadraticCurveTo(10, 58, 22, 72); c.stroke();
    rr(c, -9, 18, 18, 16, 6); c.fillStyle = '#D8AE86'; c.fill(); inkStroke(c, 2.6, INK);
    circle(c, 0, -8, 32); c.fillStyle = rg(c, -8, -20, 2, 0, -6, 42, ['#F6D9BC', '#DCB48E', '#A9825E']); c.fill(); inkStroke(c, 3.2, INK);
    // 백발 · 쪽머리
    c.beginPath(); c.moveTo(-32, -14); c.quadraticCurveTo(-30, -44, 0, -44); c.quadraticCurveTo(30, -44, 32, -14); c.quadraticCurveTo(16, -26, 0, -24); c.quadraticCurveTo(-16, -26, -32, -14); c.closePath();
    c.fillStyle = '#EFEAE0'; c.fill(); inkStroke(c, 2.6, INK);
    circle(c, 0, -50, 11); c.fillStyle = '#EFEAE0'; c.fill(); inkStroke(c, 2.4, INK);
    // 금빛 비녀
    c.strokeStyle = GOLD; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-24, -42); c.lineTo(26, -36); c.stroke();
    circle(c, 28, -35, 4.4); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.8, INK);
    emoFace(c, 0, 0, emo, { eye: GOLD, brow: '#6A6058', t: t });
    c.strokeStyle = hexA(INK, 0.45); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-24, -6); c.lineTo(-16, -5); c.moveTo(24, -6); c.lineTo(16, -5); c.stroke();
  }
  // 불의 일지 (나레이터) — 한지 쪽 + 붓 + 인주 도장
  function journalBust(c, emo, t) {
    c.save(); c.translate(0, 2); c.rotate(-0.05);
    rr(c, -46, -56, 92, 112, 8); c.fillStyle = lg(c, -46, -56, 46, 56, ['#F8EDD4', '#E3CFA6']); c.fill(); inkStroke(c, 3.4, INK);
    c.save(); c.strokeStyle = hexA(INK, 0.34); c.lineWidth = 1.6;
    for (var i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-34, -38 + i * 13); c.lineTo(34 - (i % 3) * 7, -38 + i * 13); c.stroke(); }
    c.restore();
    rr(c, -15, 32, 30, 30, 4); c.fillStyle = hexA(CRIMSON, 0.95); c.fill(); inkStroke(c, 2, INK);
    txt(c, '記', 0, 47, 20, '#FFF6E4', null, 0, 'center', SERIF);
    c.restore();
    c.save(); c.translate(38, -4); c.rotate(0.42 + Math.sin(t * 1.5) * 0.05);
    rr(c, -3.5, -48, 7, 54, 3); c.fillStyle = '#6A4424'; c.fill(); inkStroke(c, 2.2, INK);
    poly(c, [[-5, 6], [5, 6], [0, 28]]); c.fillStyle = INK; c.fill(); inkStroke(c, 1.6, INK);
    c.restore();
    // 감정 표시 — 일지 위 잉크 방울 (해학=웃음 점, 격노=붉은 번짐, 경악=!, 눈물=물방울)
    if (emo === 'angry') { c.fillStyle = hexA(CRIMSON, 0.7); circle(c, -30, -30, 9); c.fill(); }
    else if (emo === 'shock') { txt(c, '!', -30, -30, 26, CRIMSON, INK, 3, 'center', SERIF); }
    else if (emo === 'tear' || emo === 'sad') { emoTear(c, 30, -40, 1.4); }
    else if (emo === 'laugh' || emo === 'smile') { drawSpark(c, -30, -34, 7, t, GOLD); }
    else if (emo === 'resolve') { drawSpark(c, 0, -62, 8, t, GOLD); }
  }

  function drawPortrait(c, who, emo, size, opts) {
    opts = opts || {};
    size = size || 168;
    var def = WHO_MAP[who] || WHO[0];
    if (EMOTIONS.indexOf(emo) < 0) emo = 'calm';
    var R = size / 2 - Math.max(1.5, size * 0.018);
    var cx = opts.x == null ? size / 2 : opts.x, cy = opts.y == null ? size / 2 : opts.y;
    var t = opts.t || 0;
    c.save();
    circle(c, cx, cy, R + 3); c.fillStyle = 'rgba(26,20,16,.55)'; c.fill();
    circle(c, cx, cy, R); c.fillStyle = lg(c, cx - R, cy - R, cx + R, cy + R, [def.bg[0], def.bg[1]]); c.fill();
    c.save(); circle(c, cx, cy, R); c.clip();
    inkCloud(c, cx, cy + R * 0.1, R * 1.8, R * 1.6, hexA(def.accent, 0.5), 0.5, 3 + def.id.length);
    drawBrushRing(c, cx, cy, R * 0.8, R * 0.97, hexA(def.accent, 0.55), 7 + def.id.length, 0.5, 24);
    c.save();
    c.translate(cx, cy); c.scale(size / 168, size / 168);
    if (def.id === 'buli') heroBust(c, emo, t);
    else if (def.id === 'halmae') halmaeBust(c, emo, t);
    else if (def.id === 'narrator') journalBust(c, emo, t);
    else dokBust(c, def.id, emo, t);
    c.restore();
    // 하단 스크림
    c.fillStyle = lg(c, 0, cy + R * 0.42, 0, cy + R, ['rgba(10,7,5,0)', 'rgba(10,7,5,.55)']);
    c.fillRect(cx - R, cy + R * 0.32, R * 2, R);
    c.restore();
    // 테두리
    circle(c, cx, cy, R); inkStroke(c, Math.max(2.2, size * 0.026), INK);
    circle(c, cx, cy, R - Math.max(3, size * 0.034)); inkStroke(c, Math.max(1.1, size * 0.012), GOLD);
    // 인주 도장 (큰 초상화만)
    if (size >= 80) {
      var ss = size * 0.17, sx = cx + R * 0.56, sy = cy - R * 0.9;
      c.save(); c.translate(sx, sy); c.rotate(-0.1);
      rr(c, -ss / 2, -ss / 2, ss, ss, ss * 0.18); c.fillStyle = hexA(CRIMSON, 0.95); c.fill(); inkStroke(c, Math.max(1, size * 0.012), INK);
      txt(c, def.seal, 0, 1, ss * 0.62, '#FFF6E4', null, 0, 'center', SERIF);
      c.restore();
    }
    c.restore();
  }

/* ============================================================================
 *  PaletteFX — 팔레트/필터 6종 실시간 스위처
 *  none(원본) · ink(수묵) · sepia(한지) · ember(불티) · frost(쇠서리) · night(암전 시네마)
 * ========================================================================== */
  var FILTERS = [
    { id: 'none',  name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '조선 수묵 붓터치 × 화산 불티 원본' },
    { id: 'ink',   name: '수묵',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.15) brightness(1.08)', note: '먹선 강조 · 수묵 산수화' },
    { id: 'sepia', name: '한지',   en: 'HANJI',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 한지 · 옛 대장장 일지' },
    { id: 'ember', name: '불티',   en: 'EMBER',    glyph: '🔥', css: 'saturate(1.7) contrast(1.16) brightness(1.05) hue-rotate(-8deg)', note: '용광로 불티 · 주황 발광' },
    { id: 'frost', name: '쇠서리', en: 'FROST',    glyph: '❄', css: 'hue-rotate(170deg) saturate(1.05) contrast(1.12) brightness(1.04)', note: '쇠뿔 석굴의 푸른 쇠빛' },
    { id: 'night', name: '암전',   en: 'CINEMA',   glyph: '🎬', css: 'brightness(.82) contrast(1.34) saturate(.6)', note: '암전 시네마 · 필름 대비' }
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
          if (mode === 'ink') {
            gr = 0.299 * r + 0.587 * g + 0.114 * b;
            gr = (gr - 128) * 2.15 + 140; gr = gr < 0 ? 0 : (gr > 255 ? 255 : gr);
            d[k] = d[k + 1] = d[k + 2] = gr;
          } else if (mode === 'sepia') {
            var sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
            d[k] = sr > 255 ? 255 : sr; d[k + 1] = sg > 255 ? 255 : sg; d[k + 2] = sb > 255 ? 255 : sb;
          } else if (mode === 'ember') {
            r = r * 1.18 + 14; g = g * 1.02 + 4; b = b * 0.8;
            d[k] = r > 255 ? 255 : r; d[k + 1] = g > 255 ? 255 : g; d[k + 2] = b > 255 ? 255 : b;
          } else if (mode === 'frost') {
            var t2 = r; r = b * 1.05; b = t2 * 0.92 + 12; g = g * 1.03 + 6;
            d[k] = r > 255 ? 255 : r; d[k + 1] = g > 255 ? 255 : g; d[k + 2] = b > 255 ? 255 : b;
          } else {
            var lum = 0.299 * r + 0.587 * g + 0.114 * b;
            r = (lum + (r - lum) * 0.6) * 0.88; g = (lum + (g - lum) * 0.6) * 0.88; b = (lum + (b - lum) * 0.6) * 0.88;
            d[k] = r; d[k + 1] = g; d[k + 2] = b;
          }
        }
        sx.putImageData(im, 0, 0);
        ctx.drawImage(_filterSnap, 0, 0);
      } catch (e2) { ctx.drawImage(_filterSnap, 0, 0); }
    }
    if (id === 'ember') {
      var g1 = ctx.createLinearGradient(0, 0, 0, ph);
      g1.addColorStop(0, 'rgba(255,180,60,.10)'); g1.addColorStop(.55, 'rgba(255,90,26,.06)'); g1.addColorStop(1, 'rgba(255,61,26,.16)');
      ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g1; ctx.fillRect(0, 0, pw, ph);
    } else if (id === 'frost') {
      var g2 = ctx.createLinearGradient(0, 0, 0, ph);
      g2.addColorStop(0, 'rgba(120,200,255,.14)'); g2.addColorStop(.55, 'rgba(80,140,220,.08)'); g2.addColorStop(1, 'rgba(40,80,160,.16)');
      ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g2; ctx.fillRect(0, 0, pw, ph);
    } else if (id === 'sepia') {
      ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,80,40,.10)'; ctx.fillRect(0, 0, pw, ph);
      ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,210,150,.08)'; ctx.fillRect(0, 0, pw, ph);
    } else if (id === 'ink') {
      ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(245,240,225,.10)'; ctx.fillRect(0, 0, pw, ph);
    } else if (id === 'night') {
      // 암전 시네마 — 위아래 검은 레터박스 + 비네트
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(4,3,2,.92)'; ctx.fillRect(0, 0, pw, ph * 0.062); ctx.fillRect(0, ph * 0.938, pw, ph * 0.062);
      var g3 = ctx.createRadialGradient(pw / 2, ph * 0.46, ph * 0.18, pw / 2, ph * 0.46, ph * 0.78);
      g3.addColorStop(0, 'rgba(0,0,0,0)'); g3.addColorStop(1, 'rgba(0,0,0,.55)');
      ctx.fillStyle = g3; ctx.fillRect(0, 0, pw, ph);
    }
    ctx.restore();
  }

/* ============================================================================
 *  v2.0 FX — 만화 임팩트 프레임 · 암전 시네마 컷인 · 가드 플래시 · 불티 파편
 * ========================================================================== */
  function drawImpact(c, imp, t) {
    if (!imp) return;
    var p = clamp(imp.t / imp.dur, 0, 1);
    var a = 1 - p, x = imp.x, y = imp.y, col = imp.col || '#FFE066';
    c.save(); c.translate(x, y);
    // 집중선
    c.save(); c.rotate(imp.rot || 0); c.globalAlpha = a * 0.9;
    for (var i = 0; i < 18; i++) {
      var ang = i * TAU / 18 + (i % 2) * 0.08;
      var r0 = (34 + p * 26) * (i % 3 === 0 ? 0.7 : 1), r1 = r0 + 58 + (i % 4) * 16;
      c.strokeStyle = i % 2 ? col : '#FFF6E4'; c.lineWidth = i % 3 === 0 ? 5.5 : 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0); c.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1); c.stroke();
    }
    c.restore();
    // 먹물 튀김
    c.save(); c.globalAlpha = a * 0.6; drawInkSplat(c, 0, 0, 46 * (0.55 + p * 0.7), 14, INK, 0.6, (imp.rot || 0) * 9 + 3); c.restore();
    // 별 폭발
    c.save(); c.rotate((imp.rot || 0) + p * 0.5); c.globalAlpha = Math.pow(a, 0.7);
    star(c, 0, 0, 58 * (1 - p * 0.35) + 18, 17, 9, p * 0.4); c.fillStyle = col; c.fill(); inkStroke(c, 3, INK);
    star(c, 0, 0, 30 * (1 - p * 0.3), 9, 9, -p * 0.3); c.fillStyle = '#FFF6E4'; c.fill();
    c.restore();
    // 충격파 링
    c.save(); c.globalAlpha = a * 0.8; c.strokeStyle = col; c.lineWidth = 4 * a + 1.5; circle(c, 0, 0, 22 + p * 80); c.stroke(); c.restore();
    c.restore();
  }

  function drawCutin(c, cut, t) {
    if (!cut) return;
    var p = clamp(cut.t / cut.dur, 0, 1);
    var inP = Math.min(1, p / 0.16), outP = Math.min(1, (1 - p) / 0.22);
    var vis = Math.min(inP, outP);
    if (vis <= 0) return;
    var big = !!cut.big, hh = big ? 40 : 24;
    var cy = cut.y == null ? 250 : cut.y;
    var col = cut.col || GOLD;
    var dir = cut.dir === 'left' ? -1 : 1;
    var slide = (1 - inP) * 90 * dir;
    c.save();
    // 암전 시네마 레터박스 (큰 컷인)
    if (big) {
      c.save(); c.globalAlpha = vis * 0.92; c.fillStyle = '#050403';
      c.fillRect(0, 0, W, 34 * vis); c.fillRect(0, H - 34 * vis, W, 34 * vis);
      c.globalAlpha = vis * 0.55; c.fillStyle = col;
      c.fillRect(0, 34 * vis - 2, W, 2); c.fillRect(0, H - 34 * vis, W, 2);
      c.restore();
    }
    c.globalAlpha = vis;
    c.translate(W / 2 + slide, cy + Math.sin((cut.t || 0) * 20) * (big ? 1.5 : 0.8));
    c.rotate(cut.rot || 0);
    var bw = W + 170, hw = bw / 2;
    // 검은 띠 (거친 먹 가장자리)
    c.fillStyle = 'rgba(8,6,5,.95)';
    c.beginPath();
    c.moveTo(-hw - 12, -hh); c.lineTo(hw + 8, -hh - 3); c.lineTo(hw + 18, 0); c.lineTo(hw + 10, hh + 3); c.lineTo(-hw - 8, hh); c.lineTo(-hw + 4, 0); c.closePath(); c.fill();
    // 붓 터치 테두리
    brushStroke(c, [[-hw + 6, -hh + 2], [-bw * 0.15, -hh - 1], [bw * 0.18, -hh + 2], [hw - 14, -hh + 1]], big ? 7 : 5, col, 0.85, ((cut.text || 'x').length) * 2.1);
    brushStroke(c, [[-hw + 12, hh - 2], [-bw * 0.1, hh + 2], [bw * 0.2, hh - 2], [hw - 10, hh - 1]], big ? 7 : 5, hexA(col, 0.75), 0.8, ((cut.text || 'x').length) * 3.7);
    // 먹 튀김
    drawInkSplat(c, -hw + 42, -hh + 6, 26, 8, INK, 0.65, ((cut.text || 'x').length) * 1.3);
    drawInkSplat(c, hw - 46, hh - 4, 24, 8, INK, 0.6, ((cut.text || 'x').length) * 2.9);
    // 인주 도장
    if (cut.seal) {
      var ss = big ? 34 : 24;
      c.save(); c.translate(-hw * 0.56, 0); c.rotate(-0.08);
      rr(c, -ss / 2, -ss / 2, ss, ss, ss * 0.18); c.fillStyle = hexA(CRIMSON, 0.96); c.fill(); inkStroke(c, 2, INK);
      txt(c, cut.seal, 0, 1, ss * 0.62, '#FFF6E4', null, 0, 'center', SERIF);
      c.restore();
    }
    // 타이틀 텍스트
    var fs = big ? 31 : 20;
    c.font = '900 ' + fs + 'px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.lineWidth = big ? 8 : 5.5; c.strokeStyle = '#0A0705';
    c.strokeText(cut.text || '', 4, 1);
    c.fillStyle = col; c.fillText(cut.text || '', 2, 0);
    c.globalAlpha = vis * 0.5; c.fillStyle = '#FFFFFF'; c.fillText(cut.text || '', 1.4, -1);
    c.globalAlpha = vis;
    if (cut.sub) {
      var sy = hh + (big ? 20 : 15);
      c.font = '900 ' + (big ? 11.5 : 10) + 'px ' + FONT;
      c.lineWidth = 4.5; c.strokeStyle = '#0A0705'; c.strokeText(cut.sub, 2, sy);
      c.fillStyle = '#F3E7CF'; c.fillText(cut.sub, 2, sy);
    }
    c.restore();
  }

  function drawGuardFlash(c, g, t) {
    if (!g) return;
    var p = clamp(g.t / g.dur, 0, 1), a = 1 - p, x = g.x, y = g.y;
    c.save(); c.translate(x, y);
    // 방패 호
    c.save(); c.globalAlpha = a; c.lineCap = 'round';
    c.strokeStyle = '#9FD8FF'; c.lineWidth = 10 * (1 - p * 0.5);
    c.beginPath(); c.arc(0, 0, 46 + p * 14, -1.15, 1.15); c.stroke();
    c.strokeStyle = '#FFE066'; c.lineWidth = 4;
    c.beginPath(); c.arc(0, 0, 36 + p * 10, -0.95, 0.95); c.stroke();
    c.strokeStyle = '#FFF6E4'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 0, 56 + p * 18, -1.0, 1.0); c.stroke();
    c.restore();
    // 백색 섬광
    c.save(); c.globalAlpha = a * 0.55;
    var gd = c.createRadialGradient(0, 0, 4, 0, 0, 90);
    gd.addColorStop(0, 'rgba(255,255,255,.95)'); gd.addColorStop(0.45, 'rgba(159,216,255,.5)'); gd.addColorStop(1, 'rgba(159,216,255,0)');
    c.fillStyle = gd; circle(c, 0, 0, 90); c.fill(); c.restore();
    // 교차 불티
    c.save(); c.globalAlpha = a; c.rotate(p * 0.8);
    for (var i = 0; i < 8; i++) {
      var an = i * TAU / 8;
      drawSpark(c, Math.cos(an) * (30 + p * 40), Math.sin(an) * (30 + p * 40), 6 * (1 - p * 0.4), (t || 0) + i, i % 2 ? '#FFE066' : '#9FD8FF');
    }
    c.restore();
    c.restore();
  }

  // 불티 파편 (v2 파티클 kind='shard')
  function drawEmberShard(c, q) {
    var a = clamp(q.life / q.max, 0, 1);
    var sz = q.size || 3;
    c.save(); c.globalAlpha = a; c.translate(q.x, q.y); c.rotate(q.rot || 0);
    // 속도 꼬리
    c.strokeStyle = hexA(q.color || GOLD, 0.5); c.lineWidth = Math.max(1.2, sz * 0.5); c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-(q.vx || 0) * 0.035, -(q.vy || 0) * 0.035); c.stroke();
    poly(c, [[-sz, 0], [0, -sz * 0.62], [sz * 1.15, 0], [0, sz * 0.62]]); c.fillStyle = q.color || GOLD; c.fill(); inkStroke(c, 1.1, hexA(INK, 0.8));
    c.fillStyle = 'rgba(255,255,255,.8)'; circle(c, -sz * 0.2, -sz * 0.16, sz * 0.26); c.fill();
    c.restore();
  }

  // 먹 붓 참격 (v1 호 + 먹 잔상)
  function drawSlashInk(c, sl, t) {
    var p = 1 - sl.life / sl.max;
    drawSlashArc(c, sl.x, sl.y, sl.r, sl.ang, p, sl.color);
    c.save(); c.globalAlpha = clamp(1 - p, 0, 1) * 0.55;
    drawInkSplat(c, sl.x + Math.cos(sl.ang) * sl.r * 0.7, sl.y + Math.sin(sl.ang) * sl.r * 0.7, 22 * (0.5 + p), 7, INK, 0.5, (sl.x + sl.y) * 0.01 + 3);
    c.restore();
  }

/* ============================================================================
 *  v2.0 Backgrounds — 4개 화산 대장간 강화(베이크 + 패럴랙스 레이어 + 불티)
 *  StoryBg — 10시퀀스 스토리 배경 · 대장장 일지 페이지 · 암전 시네마 카드
 *  Scenes — 타이틀 v2 · 진엔딩 「꺼지지 않는 불의 일지」
 * ========================================================================== */
  var BG2_CACHE = {};
  function clearBg2Cache() { BG2_CACHE = {}; }

  function bakeBase2(idx) {
    try {
      var cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
      var g = cv.getContext('2d'); g.scale(2, 2);
      I.paintStation(g, idx);
      return cv;
    } catch (e) { return null; }
  }

  function drawStationV2Layer(c, idx, t, cam) {
    var cam2 = cam || 0;
    c.save();
    if (idx === 0) {
      // 흙가마: 굴뚝 연기 · 등롱 불빛
      for (var i = 0; i < 3; i++) {
        var sy = 360 - ((t * 14 + i * 46) % 140);
        inkCloud(c, 128 + Math.sin(t * 0.6 + i) * 12 - cam2 * 0.6, sy, 70 + i * 10, 34, '#2A1B12', 0.2 + i * 0.05, 60 + i);
      }
      drawGlow(c, 56 - cam2 * 0.8, 142, 46, GOLD, 0.32 + Math.sin(t * 4.2) * 0.1);
      drawGlow(c, 334 - cam2 * 0.8, 140, 46, GOLD, 0.32 + Math.sin(t * 4.0 + 1) * 0.1);
    } else if (idx === 1) {
      // 쇠뿔 석굴: 매달린 사슬 · 서리 반짝
      for (var ch = 0; ch < 3; ch++) {
        var cx = 34 + ch * 160 - cam2 * 0.9, len = 64 + (ch % 2) * 26;
        c.strokeStyle = hexA('#7FA0B4', 0.55); c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx + Math.sin(t * 1.1 + ch) * 3, len); c.stroke();
        c.save(); c.translate(cx + Math.sin(t * 1.1 + ch) * 3, len); c.rotate(Math.sin(t * 1.1 + ch) * 0.15);
        poly(c, [[-11, 0], [11, 0], [0, 22]]); c.fillStyle = '#3E5262'; c.fill(); inkStroke(c, 2.2, INK); c.restore();
      }
      drawGlow(c, 195, 436, 84, '#FFE066', 0.26 + Math.sin(t * 5.2) * 0.09);
    } else if (idx === 2) {
      // 용암 폭포: 상승 열기 · 용암 광채
      for (var k = 0; k < 6; k++) {
        var hx = 150 + k * 17 + Math.sin(t * 1.8 + k) * 5, hy = 470 - ((t * 70 + k * 55) % 300);
        c.save(); c.globalAlpha = 0.16 + 0.08 * Math.sin(t * 5 + k); c.strokeStyle = k % 2 ? '#FFB03A' : '#FFE066'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + Math.sin(t * 2 + k) * 4, hy - 26); c.stroke(); c.restore();
      }
      drawGlow(c, 195, 452, 110, '#FF6B1A', 0.34 + Math.sin(t * 6) * 0.1);
    } else {
      // 천상 제단: 구름바다 · 별똥별
      for (var cl = 0; cl < 4; cl++) {
        inkCloud(c, ((cl * 120 + t * 9) % (W + 160)) - 60 - cam2 * 0.9, 520 + (cl % 2) * 22, 180, 60, '#C9C2DA', 0.22, 80 + cl);
      }
      for (var st = 0; st < 5; st++) {
        var sx = (st * 83 + 30) % W, ph = (t * 0.6 + st * 0.37) % 1;
        c.save(); c.globalAlpha = (1 - ph) * 0.7; c.strokeStyle = WHITE; c.lineWidth = 1.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(sx, 20 + ph * 90); c.lineTo(sx - 22, 52 + ph * 90); c.stroke(); c.restore();
      }
      drawGlow(c, 195, 292, 120, GOLD, 0.22 + Math.sin(t * 3) * 0.07);
    }
    c.restore();
    I.drawEmberParticles(c, t, idx === 2 ? 22 : 14, { top: 110, bottom: 620, seed: idx * 31 + 5 });
  }

  function drawBackground(c, stationIdx, t, opts) {
    opts = opts || {};
    stationIdx = clamp(stationIdx | 0, 0, 3); t = t || 0;
    var cam = opts.cam || 0;
    if (!BG2_CACHE[stationIdx] && BG2_CACHE[stationIdx] !== null) BG2_CACHE[stationIdx] = bakeBase2(stationIdx);
    c.fillStyle = ['#140C08', '#080C0F', '#1A0906', '#101628'][stationIdx]; c.fillRect(0, 0, W, H);
    if (BG2_CACHE[stationIdx]) c.drawImage(BG2_CACHE[stationIdx], -cam * 0.4 - 3, 0, W, H);
    else I.paintStation(c, stationIdx);
    drawStationV2Layer(c, stationIdx, t, cam);
    if (opts.dim) { c.fillStyle = 'rgba(8,5,4,' + opts.dim + ')'; c.fillRect(0, 0, W, H); }
  }

  var STORY_BG = {
    prologue: { kind: 'journal' },
    t0in:  { station: 0, glow: 'ember' },
    t0out: { station: 0, glow: 'dawn' },
    t1in:  { station: 1, glow: 'steel' },
    t1out: { station: 1, glow: 'steel2' },
    t2in:  { station: 2, glow: 'lava' },
    t2out: { station: 2, glow: 'ember' },
    t3in:  { station: 3, glow: 'gold' },
    t3out: { station: 3, glow: 'true' },
    trueEnd: { kind: 'true' },
    gallery: { kind: 'journal' }
  };

  function wrapText(c, text, cx, y, maxW, lh, maxLines) {
    var words = String(text || '').split(' ');
    var line = '', lines = [], i;
    for (i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (c.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
      else line = test;
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += '…'; }
    for (i = 0; i < lines.length; i++) c.fillText(lines[i], cx, y + i * lh);
  }

  function drawJournalBg(c, t) {
    c.fillStyle = lg(c, 0, 0, 0, H, [0, '#F6EAD0', 0.55, '#E4CFA4', 1, '#B89464']); c.fillRect(0, 0, W, H);
    // 한지 결
    c.save();
    for (var i = 0; i < 160; i++) {
      c.globalAlpha = 0.08 + hash(i * 1.7) * 0.12; c.fillStyle = i % 3 ? '#6A4A2A' : '#FFF6E4';
      c.fillRect(hash(i * 2.3) * W, hash(i * 3.9) * H, 1.6, 1.6);
    }
    c.restore();
    // 세로 먹줄 (옛 책 결)
    c.save(); c.strokeStyle = hexA(INK, 0.15); c.lineWidth = 1.6;
    for (var x = 32; x < W; x += 40) { c.beginPath(); c.moveTo(x, 74); c.lineTo(x, 700); c.stroke(); }
    c.restore();
    // 먹 원 (엔소)
    drawBrushRing(c, 195, 292, 88, 116, hexA(INK, 0.78), 13, 0.7, 26);
    drawBrushRing(c, 195, 292, 96, 108, hexA(CRIMSON, 0.5), 19, 0.5, 20);
    // 모루와 검 스케치
    S.drawAnvil(c, 195, 322, 0.86, t, { hot: true, swing: 0.4, quality: 2 });
    drawInkSplat(c, 58, 190, 36, 14, INK, 0.5, 8); drawInkSplat(c, 336, 470, 30, 12, INK, 0.45, 17);
    // 인주 도장 '日誌'
    c.save(); c.translate(318, 150); c.rotate(0.08);
    rr(c, -28, -28, 56, 56, 6); c.fillStyle = hexA(CRIMSON, 0.92); c.fill(); inkStroke(c, 2.4, INK);
    txt(c, '日誌', 0, 1, 17, '#FFF6E4', null, 0, 'center', SERIF);
    c.restore();
    // 세로 글씨 '불의일지'
    var chars = ['불', '의', '일', '지'];
    for (var k = 0; k < chars.length; k++) txt(c, chars[k], 352, 214 + k * 48, 28, hexA(INK, 0.72), null, 0, 'center', SERIF);
    // 떠도는 불티 몇 점
    for (var e = 0; e < 8; e++) {
      var ey = 560 - ((t * 22 + e * 53) % 320), ex = 40 + hash(e * 3.1) * 310;
      c.save(); c.globalAlpha = 0.45 + 0.35 * Math.sin(t * 3 + e); c.fillStyle = e % 2 ? GOLD : EMBER; circle(c, ex, ey, 1.8 + (e % 3) * 0.7); c.fill(); c.restore();
    }
    // 상·하단 스크림
    var sg = c.createLinearGradient(0, 360, 0, H);
    sg.addColorStop(0, 'rgba(10,7,5,0)'); sg.addColorStop(0.4, 'rgba(10,7,5,.64)'); sg.addColorStop(1, 'rgba(8,5,4,.96)');
    c.fillStyle = sg; c.fillRect(0, 360, W, H - 360);
    var tg = c.createLinearGradient(0, 0, 0, 130);
    tg.addColorStop(0, 'rgba(10,7,5,.78)'); tg.addColorStop(1, 'rgba(10,7,5,0)');
    c.fillStyle = tg; c.fillRect(0, 0, W, 130);
  }

  function drawTrueScene(c, t) {
    // 꺼지지 않는 불 — 네 대장간의 불이 하나로 모인 진엔딩
    c.fillStyle = lg(c, 0, 0, 0, H, [0, '#140C08', 0.4, '#5A1E0C', 0.72, '#3A140A', 1, '#0C0705']); c.fillRect(0, 0, W, H);
    drawGlow(c, 195, 300, 260, GOLD, 0.34 + Math.sin(t * 2) * 0.06);
    drawGlow(c, 195, 470, 220, EMBER, 0.4 + Math.sin(t * 2.3 + 1) * 0.06);
    inkCloud(c, 80, 140, 260, 130, INK, 0.55, 3); inkCloud(c, 310, 180, 240, 120, INK, 0.5, 9);
    // 큰 먹 원 + 금 원
    drawBrushRing(c, 195, 330, 136, 162, hexA(INK, 0.85), 5, 0.85, 30);
    drawBrushRing(c, 195, 330, 142, 152, hexA(GOLD, 0.85), 11, 0.6, 24);
    // 네 대장간의 불꽃 (원형 배치)
    var cols = [EMBER, '#9FD8FF', LAVA, GOLD];
    var names = ['窯', '角', '炎', '星'];
    for (var i = 0; i < 4; i++) {
      var a = -Math.PI * 0.5 + (i - 1.5) * 0.62 + Math.sin(t * 0.5 + i) * 0.04;
      var fx = 195 + Math.cos(a) * 128, fy = 320 + Math.sin(a) * 118;
      drawGlow(c, fx, fy, 34, cols[i], 0.75 + Math.sin(t * 3 + i) * 0.12);
      drawSpark(c, fx, fy, 12 + Math.sin(t * 4 + i) * 2, t + i, cols[i]);
      c.save(); c.translate(fx, fy - 24); c.rotate(-0.05 + i * 0.03);
      rr(c, -11, -11, 22, 22, 4); c.fillStyle = hexA(CRIMSON, 0.9); c.fill(); inkStroke(c, 1.8, INK);
      txt(c, names[i], 0, 1, 13, '#FFF6E4', null, 0, 'center', SERIF);
      c.restore();
    }
    // 모루 · 하늘로 선 검
    S.drawAnvil(c, 195, 500, 1.12, t, { hot: true, swing: 0.3, quality: 3, glow: GOLD, blade: false });
    c.save(); c.translate(195, 470);
    drawGlow(c, 0, -70, 90, GOLD, 0.5 + Math.sin(t * 3.2) * 0.1);
    S.drawSword(c, 0, 0, 1.52, Math.sin(t * 0.8) * 0.03, t, { hot: true, quality: 3, accent: GOLD, glow: GOLD, tint: '#FFE9A8', length: 66 });
    c.restore();
    // 쏟아지는 불티
    for (var k = 0; k < 26; k++) {
      var ex = hash(k * 3.3) * W, ey = H - ((t * (18 + (k % 5) * 4) + k * 37) % (H - 60));
      c.save(); c.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(t * 2.4 + k)); c.fillStyle = k % 3 === 0 ? GOLD : (k % 3 === 1 ? EMBER : WHITE);
      circle(c, ex + Math.sin(t + k) * 10, ey, 1.2 + (k % 4) * 0.7); c.fill(); c.restore();
    }
    c.fillStyle = 'rgba(10,7,5,.2)'; c.fillRect(0, 0, W, H);
  }

  function drawStoryBg(c, key, t) {
    var def = STORY_BG[key] || STORY_BG.t0in;
    if (def.kind === 'journal') {
      drawJournalBg(c, t);
      return;
    }
    if (def.kind === 'true') {
      drawTrueScene(c, t);
      var sg0 = c.createLinearGradient(0, 360, 0, H);
      sg0.addColorStop(0, 'rgba(10,7,5,0)'); sg0.addColorStop(0.42, 'rgba(10,7,5,.56)'); sg0.addColorStop(1, 'rgba(8,5,4,.94)');
      c.fillStyle = sg0; c.fillRect(0, 360, W, H - 360);
      return;
    }
    drawBackground(c, def.station, t, { cam: Math.sin(t * 0.32) * 8 });
    c.save();
    if (def.glow === 'dawn') {
      c.globalCompositeOperation = 'lighter';
      var g0 = c.createLinearGradient(0, 0, 0, 420);
      g0.addColorStop(0, 'rgba(255,214,140,.30)'); g0.addColorStop(1, 'rgba(255,214,140,0)');
      c.fillStyle = g0; c.fillRect(0, 0, W, 420);
    } else if (def.glow === 'gold' || def.glow === 'true') {
      c.globalCompositeOperation = 'lighter';
      drawGlow(c, 195, 210, 190, GOLD, 0.32 + Math.sin(t * 2) * 0.06);
      for (var s = 0; s < 7; s++) drawSpark(c, 40 + hash(s * 3.7) * 310, 120 + hash(s * 5.1) * 190, 6 + (s % 3) * 2, t + s, GOLD);
    } else if (def.glow === 'lava') {
      c.globalCompositeOperation = 'lighter';
      var g1 = c.createLinearGradient(0, 460, 0, 700);
      g1.addColorStop(0, 'rgba(255,80,30,0)'); g1.addColorStop(1, 'rgba(255,80,30,.28)');
      c.fillStyle = g1; c.fillRect(0, 460, W, 240);
    } else if (def.glow === 'steel' || def.glow === 'steel2') {
      c.globalCompositeOperation = 'lighter';
      var g2 = c.createLinearGradient(0, 0, 0, 360);
      g2.addColorStop(0, 'rgba(140,200,255,' + (def.glow === 'steel' ? '.26' : '.16') + ')'); g2.addColorStop(1, 'rgba(140,200,255,0)');
      c.fillStyle = g2; c.fillRect(0, 0, W, 360);
    } else {
      c.globalCompositeOperation = 'lighter';
      var g3 = c.createLinearGradient(0, 0, 0, 380);
      g3.addColorStop(0, 'rgba(255,150,60,.24)'); g3.addColorStop(1, 'rgba(255,150,60,0)');
      c.fillStyle = g3; c.fillRect(0, 0, W, 380);
    }
    c.restore();
    // 상·하단 스크림
    var sg = c.createLinearGradient(0, 360, 0, H);
    sg.addColorStop(0, 'rgba(10,7,5,0)'); sg.addColorStop(0.42, 'rgba(10,7,5,.56)'); sg.addColorStop(1, 'rgba(8,5,4,.94)');
    c.fillStyle = sg; c.fillRect(0, 360, W, H - 360);
    var tg = c.createLinearGradient(0, 0, 0, 120);
    tg.addColorStop(0, 'rgba(10,7,5,.72)'); tg.addColorStop(1, 'rgba(10,7,5,0)');
    c.fillStyle = tg; c.fillRect(0, 0, W, 120);
    c.fillStyle = 'rgba(10,7,5,.16)'; c.fillRect(0, 0, W, H);
  }

  // 암전 시네마 시퀀스 카드 (스토리 시작 1.2초)
  function drawCinemaCard(c, card, ct, dur) {
    if (!card) return;
    var p = clamp(ct / dur, 0, 1);
    var a = ct < 0.2 ? (ct / 0.2) : (p > 0.84 ? clamp((dur - ct) / (dur * 0.16), 0, 1) : 1);
    a = clamp(a, 0, 1);
    c.save();
    c.fillStyle = 'rgba(5,4,3,' + (0.95 * a) + ')'; c.fillRect(0, 0, W, H);
    // 레터박스 띠 + 필름 구멍
    c.fillStyle = 'rgba(0,0,0,' + a + ')'; c.fillRect(0, 0, W, 64); c.fillRect(0, H - 64, W, 64);
    c.save(); c.globalAlpha = a * 0.55; c.fillStyle = '#2A1E12';
    for (var i = 0; i < 12; i++) { rr(c, 12 + i * 32, 20, 18, 24, 4); c.fill(); rr(c, 12 + i * 32, H - 44, 18, 24, 4); c.fill(); }
    c.globalAlpha = a * 0.6; c.fillStyle = GOLD; c.fillRect(0, 63, W, 1.5); c.fillRect(0, H - 64, W, 1.5);
    c.restore();
    // 붓 스트로크 가로 한 획
    var sw = clamp(ct / 0.5, 0, 1);
    brushStroke(c, [[24, 250], [W * 0.5, 244 + Math.sin(ct * 2) * 2], [W - 24, 252]], 16, hexA(INK, 0.9), 0.85 * a, 5);
    brushStroke(c, [[24, 250], [W * 0.5, 244], [W - 24, 252]], 5, hexA(GOLD, 0.9), 0.9 * a * sw, 11);
    // 큰 한자 번호 — 원형 도장 풍
    c.save(); c.globalAlpha = a; c.translate(300, 152); c.rotate(-0.08);
    drawBrushRing(c, 0, 0, 42, 54, hexA(GOLD, 0.85), 7, 0.7, 20);
    drawBrushRing(c, 0, 0, 46, 50, hexA(INK, 0.9), 13, 0.6, 16);
    txt(c, card.num || '一', 0, 2, 46, '#FFE066', INK, 6, 'center', SERIF);
    c.restore();
    // 제목
    var tt = clamp((ct - 0.16) / 0.34, 0, 1);
    c.save(); c.globalAlpha = a * tt; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 30px ' + SERIF; c.lineJoin = 'round';
    c.lineWidth = 8; c.strokeStyle = '#0A0705'; c.strokeText(card.title || '', W / 2, 322);
    c.fillStyle = '#F3E7CF'; c.fillText(card.title || '', W / 2, 322);
    c.font = '900 11px ' + FONT; c.fillStyle = GOLD; c.fillText(card.sub || '', W / 2, 356);
    // 대장장 일지 한 줄
    if (card.journal) {
      c.font = '700 11.5px ' + SERIF; c.fillStyle = hexA('#F3E7CF', 0.9);
      wrapText(c, card.journal, W / 2, 470, W - 76, 19, 3);
    }
    c.restore();
    // 인주 도장
    c.save(); c.globalAlpha = a; c.translate(W / 2, 566); c.rotate(0.03);
    var ss = 46; rr(c, -ss / 2, -ss / 2, ss, ss, 7); c.fillStyle = hexA(CRIMSON, 0.95); c.fill(); inkStroke(c, 2.4, INK);
    txt(c, card.seal || '火', 0, 1, 27, '#FFF6E4', null, 0, 'center', SERIF);
    c.restore();
    c.save(); c.globalAlpha = a * (0.45 + 0.35 * Math.sin(ct * 5)); c.font = '900 10px ' + FONT; c.fillStyle = '#F3E7CF'; c.textAlign = 'center';
    c.fillText('TAP — 대장장 일지 펼치기', W / 2, H - 92);
    c.restore();
    c.restore();
  }

/* ============================================================================
 *  Scenes — 타이틀 v2 · 진엔딩 카드
 * ========================================================================== */
  function drawTitle(c, t) {
    t = t || 0;
    S.drawTitleScene(c, t);
    drawGlow(c, 195, 470, 150, EMBER, 0.2 + Math.sin(t * 2.2) * 0.05);
    c.save(); c.globalAlpha = 0.5; c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.arc(195, 416, 168, t * 0.2, t * 0.2 + 1.4); c.stroke(); c.restore();
    for (var i = 0; i < 10; i++) {
      var px = (hash(i * 4.1) * W + Math.sin(t * 0.7 + i) * 20 + W) % W, py = 560 - ((t * (18 + i * 3) + i * 47) % 420);
      c.save(); c.globalAlpha = 0.4 + 0.4 * Math.sin(t * 3 + i); c.fillStyle = i % 3 === 0 ? GOLD : EMBER;
      circle(c, px, py, 1.6 + (i % 3) * 0.8); c.fill(); c.restore();
    }
  }

  function drawTrueCard(c, w, h, t) {
    c.save(); c.scale(w / 320, h / 170);
    c.fillStyle = lg(c, 0, 0, 0, 170, ['#1A0C08', '#5A1E0C', '#1A0906']); c.fillRect(0, 0, 320, 170);
    drawGlow(c, 160, 96, 120, GOLD, 0.45 + Math.sin(t * 2) * 0.08);
    drawBrushRing(c, 160, 96, 52, 68, hexA(GOLD, 0.9), 5, 0.7, 24);
    drawBrushRing(c, 160, 96, 58, 64, hexA(INK, 0.9), 11, 0.6, 18);
    // 모루 + 선 검
    S.drawAnvil(c, 160, 128, 0.56, t, { hot: true, swing: 0.3, quality: 3, glow: GOLD, blade: false });
    S.drawSword(c, 160, 118, 0.9, Math.sin(t * 0.8) * 0.03, t, { hot: true, quality: 3, accent: GOLD, glow: GOLD, tint: '#FFE9A8', length: 66 });
    // 네 대장간의 불꽃
    var cols = [EMBER, '#9FD8FF', LAVA, GOLD];
    for (var i = 0; i < 4; i++) {
      var a = -Math.PI / 2 + (i - 1.5) * 0.56, fx = 160 + Math.cos(a) * 88, fy = 86 + Math.sin(a) * 34;
      drawGlow(c, fx, fy, 20, cols[i], 0.85);
      drawSpark(c, fx, fy, 7 + Math.sin(t * 4 + i) * 1.3, t + i, cols[i]);
    }
    for (var k = 0; k < 14; k++) {
      var ex = hash(k * 3.3) * 320, ey = 170 - ((t * (14 + k * 2) + k * 31) % 170);
      c.save(); c.globalAlpha = 0.55; c.fillStyle = k % 2 ? GOLD : EMBER; circle(c, ex, ey, 1.4); c.fill(); c.restore();
    }
    c.fillStyle = 'rgba(10,7,5,.18)'; c.fillRect(0, 0, 320, 170);
    c.restore();
  }

/* ============================================================================
 *  v2.0 독립 모듈 공개 API — window.IronhornForgeSpritesV2
 * ========================================================================== */
  var V2 = {
    VERSION: 'v2.0',
    WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES,
    Portraits: { draw: drawPortrait, WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES },
    Backgrounds: { draw: drawBackground, clearCache: clearBg2Cache, STORY_BG: STORY_BG },
    StoryBg: { draw: drawStoryBg, drawJournalBg: drawJournalBg, drawTrueScene: drawTrueScene, drawCinemaCard: drawCinemaCard, BG: STORY_BG },
    FX: { drawImpact: drawImpact, drawCutin: drawCutin, drawGuardFlash: drawGuardFlash, drawEmberShard: drawEmberShard, drawSlashInk: drawSlashInk, drawGlow: drawGlow, drawInkSplat: drawInkSplat, drawSpark: drawSpark, drawBrushRing: drawBrushRing },
    Scenes: { drawTitle: drawTitle, drawTrue: drawTrueScene, drawTrueCard: drawTrueCard },
    PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
    FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
    drawPortrait: drawPortrait, drawStoryBg: drawStoryBg, drawBackground: drawBackground, drawTitleScene: drawTitle,
    Legacy: S
  };
  global.IronhornForgeSpritesV2 = V2;
  if (!global.IronhornForgeSprites) global.IronhornForgeSprites = S;

})(typeof window !== 'undefined' ? window : this);
