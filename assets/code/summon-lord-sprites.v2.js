/*!
 * summon-lord-sprites.v2.js — [025] 소환군주 크로니클 ULTRA v2.0 코드 아트 모듈
 * 「황금 소환진의 여명 — 네 영웅과 다섯 번째 룬의 맹세」
 *   v1.0 assets/code/summon-lord-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/025-summon-lord-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · v1.0 아트 전체(소환군주 루안·안내자 세리스·4속성 영웅 4클래스·차원 보스 4종·마족 12종·4개 차원 전장·황금 마법진·스테인드글라스·SUMMON BURST)
 *   · Portraits  — 초상화 11인(루안·세리스·홍염 검사 카이·청뢰 궁수 리아·빙설 마법사 세라·성광 수호기사 가론·보스 4종·소환군주 연대기)
 *                  × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
 *   · StoryBg    — 10시퀀스 황금 소환진·차원 연대기 배경(집중선·마법진 워터마크·기(氣) 수치·부유 룬)
 *   · Manga      — 소년만화 컷 분할 패널(사선 컷 분할 + 장면 10종 + 화자 + 캡션 플레이트 + 인서트 컷 + 의성어 스탬프 + 레터박스 타임코드)
 *   · FX         — 집중선 임팩트 프레임 · 시네마 레터박스 컷인(황금 마법진) · 만화 그레인 · drawFieldAtmos(차원 입자·소환진 잔상)
 *   · Scenes     — 타이틀 v2(황금 인장) · 진엔딩 카드 「황금 소환진의 여명」
 *   · PaletteFX  — 필터 6종 실시간 스위처: none · neon · sepia · mono · ink · abyss
 * 사용: assets/code/summon-lord-sprites.v2.js 로드 → window.SummonLordSpritesV2
 *   예) SummonLordSpritesV2.Portraits.draw(ctx, 'luan', 'resolve', 144, {t: 1.2});
 *       SummonLordSpritesV2.Manga.drawPanel(ctx, 318, 300, cut, 'f0_in', t);
 *       SummonLordSpritesV2.StoryBg.draw(ctx, 'true_end', t);
 *       SummonLordSpritesV2.setFilter('ink'); SummonLordSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/summon-lord-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  var S = (function () {
  'use strict';

  var W = 390, H = 800, TAU = Math.PI * 2;
  var INK = '#0B0A1E', NIGHT = '#141033', NIGHT2 = '#1E1750';
  var GOLD = '#FFD447', GOLD2 = '#FFB020', GOLDH = '#FFF4B0';
  var CYAN = '#4DE8FF', VIOLET = '#8B5CF6', CRIMSON = '#FF3B6B', WHITE = '#FFFDF0';
  var ROSE = '#FF7AD9', TEAL = '#2FE0C0', AMBER = '#FFA63D', COBALT = '#3B6BFF';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  // ---------------------------------------------------------------------------
  //  공용 수학 · 광채 · 소년만화 유틸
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
  function glow(c, color, blur) { /* perf: shadowBlur 제거 — 가산 합성 광휘로 대체 */ }
  function noGlow(c) { c.shadowBlur = 0; c.shadowColor = 'transparent'; }

  // 소년만화 집중선 (방사형 속도선)
  function speedLines(c, cx, cy, r0, r1, n, color, alpha, seed) {
    c.save(); c.strokeStyle = color || GOLD; c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var h1 = hash((seed || 0) + i * 3.1), h2 = hash((seed || 0) + i * 7.7), h3 = hash((seed || 0) + i * 1.3);
      var a = (i / n) * TAU + h1 * 0.25;
      var inR = r0 + h2 * (r1 - r0) * 0.42, outR = r1;
      c.globalAlpha = (alpha == null ? 0.5 : alpha) * (0.35 + h3 * 0.65);
      c.lineWidth = 1 + h2 * 3.4;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * inR, cy + Math.sin(a) * inR); c.lineTo(cx + Math.cos(a) * outR, cy + Math.sin(a) * outR); c.stroke();
    }
    c.restore();
  }
  // 기(氣) 오라 불꽃 다발 — 위로 치솟는 베지에 혀
  function auraFlames(c, x, y, w, h, t, color, color2, n) {
    n = n || 6;
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < n; i++) {
      var ph = (t || 0) * (2.4 + i * 0.33) + i * 1.71;
      var fx = x + (hash(i * 4.7 + 1.3) - 0.5) * w * 0.9;
      var fh = h * (0.55 + 0.45 * Math.abs(Math.sin(ph * 0.7 + i)));
      var fw = w * (0.16 + 0.10 * hash(i * 2.1 + 0.5));
      var sway = Math.sin(ph) * w * 0.16;
      var g = c.createLinearGradient(fx, y + 6, fx + sway, y - fh);
      g.addColorStop(0, hexA(i % 2 ? (color2 || GOLD) : (color || CYAN), 0.62));
      g.addColorStop(0.55, hexA(color || CYAN, 0.34));
      g.addColorStop(1, hexA(color || CYAN, 0));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(fx - fw, y + 4);
      c.quadraticCurveTo(fx - fw * 1.15 + sway * 0.4, y - fh * 0.5, fx + sway, y - fh);
      c.quadraticCurveTo(fx + fw * 1.15 + sway * 0.4, y - fh * 0.5, fx + fw, y + 4);
      c.quadraticCurveTo(fx, y + 10, fx - fw, y + 4);
      c.fill();
    }
    // 중심 광휘
    var g2 = c.createRadialGradient(x, y - h * 0.2, 2, x, y - h * 0.2, Math.max(w, h) * 0.72);
    g2.addColorStop(0, hexA(color2 || GOLD, 0.34)); g2.addColorStop(0.5, hexA(color || CYAN, 0.14)); g2.addColorStop(1, hexA(color || CYAN, 0));
    c.fillStyle = g2; c.beginPath(); c.arc(x, y - h * 0.2, Math.max(w, h) * 0.72, 0, TAU); c.fill();
    c.restore();
  }
  // 반짝임 별가루
  function sparkle(c, x, y, r, rot, color, alpha) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.globalAlpha = alpha == null ? 0.95 : alpha;
    c.fillStyle = color || GOLDH; star(c, 0, 0, r, r * 0.3, 4, 0); c.fill();
    c.fillStyle = WHITE; star(c, 0, 0, r * 0.46, r * 0.14, 4, 0); c.fill();
    c.restore();
  }
  function roundGlow(c, x, y, r, color, a) {
    c.save(); c.globalCompositeOperation = 'lighter';
    var g = c.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, hexA(color || GOLD, a == null ? 0.6 : a)); g.addColorStop(0.5, hexA(color || GOLD, (a == null ? 0.6 : a) * 0.34)); g.addColorStop(1, hexA(color || GOLD, 0));
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
  }
  function eye(c, x, y, w, h, iris, opts) {
    opts = opts || {};
    c.save();
    // 흰자
    c.fillStyle = '#FFFDF4'; c.beginPath(); c.ellipse(x, y, w, h, 0, 0, TAU); c.fill();
    c.lineWidth = 1.4; c.strokeStyle = INK; c.stroke();
    // 홍채
    var g = c.createLinearGradient(x, y - h, x, y + h);
    g.addColorStop(0, iris || CYAN); g.addColorStop(1, opts.iris2 || '#14204A');
    c.fillStyle = g; c.beginPath(); c.ellipse(x + (opts.lookX || 0) * w * 0.22, y + 0.4, w * 0.68, h * 0.84, 0, 0, TAU); c.fill();
    // 동공
    c.fillStyle = 'rgba(8,6,24,.9)'; c.beginPath(); c.ellipse(x + (opts.lookX || 0) * w * 0.22, y + 0.6, w * 0.3, h * 0.44, 0, 0, TAU); c.fill();
    // 하이라이트
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x - w * 0.26, y - h * 0.34, Math.max(1.1, w * 0.24), 0, TAU); c.fill();
    c.beginPath(); c.arc(x + w * 0.3, y + h * 0.3, Math.max(0.8, w * 0.13), 0, TAU); c.fill();
    if (opts.angry) {
      c.strokeStyle = INK; c.lineWidth = Math.max(1.4, h * 0.28); c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - w * 1.05, y - h * 1.25); c.lineTo(x + w * 0.9, y - h * 0.62); c.stroke();
    }
    c.restore();
  }
  // 뾰족 소년만화 머리카락 (위·옆으로 뻗은 가시)
  function spikyHair(c, cx, cy, r, color, color2, seed, spikes, ink) {
    spikes = spikes || 9; seed = seed || 1;
    var pts = [];
    for (var i = 0; i < spikes * 2; i++) {
      var a = -Math.PI * 0.98 + (i / (spikes * 2 - 1)) * Math.PI * 1.96;
      var out = (i % 2 === 0) ? 1.42 + hash(seed + i * 2.3) * 0.5 : 0.92;
      pts.push([cx + Math.cos(a) * r * out, cy + Math.sin(a) * r * out * 0.96]);
    }
    poly(c, pts); c.fillStyle = lg(c, cx, cy - r * 1.8, cx, cy + r, [color || '#2B2A6B', color2 || '#11102E']); c.fill();
    inkStroke(c, ink || 2.2, INK);
    // 하이라이트 가닥
    c.save(); c.strokeStyle = hexA('#FFFFFF', 0.42); c.lineWidth = 1.5; c.lineCap = 'round';
    for (var k = 0; k < 3; k++) {
      var a2 = -Math.PI * 0.72 + k * 0.38, rr0 = r * 0.35, rr1 = r * 1.16;
      c.beginPath(); c.moveTo(cx + Math.cos(a2) * rr0, cy + Math.sin(a2) * rr0); c.lineTo(cx + Math.cos(a2 + 0.08) * rr1, cy + Math.sin(a2 + 0.08) * rr1); c.stroke();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  데이터: 4속성 · 4클래스 · 4전장 · 4보스 · 마족 12 · 강화 4 · 영웅 12
  // ---------------------------------------------------------------------------
  var ELEMENTS = [
    { id: 'flame',   name: '홍염', en: 'FLAME',   glyph: '🔥', color: '#FF5A36', color2: '#FFD447', deep: '#5A1408' },
    { id: 'thunder', name: '청뢰', en: 'THUNDER', glyph: '⚡', color: '#4DE8FF', color2: '#FFF07A', deep: '#0A2A4A' },
    { id: 'frost',   name: '빙설', en: 'FROST',   glyph: '❄️', color: '#7FD8FF', color2: '#EAFBFF', deep: '#12294A' },
    { id: 'holy',    name: '성광', en: 'HOLY',    glyph: '✨', color: '#FFE066', color2: '#FFF9D6', deep: '#4A3608' }
  ];

  var CLASSES = [
    { id: 'warrior',  no: 1, name: '홍염 검사',    short: '검사',   elementIdx: 0, element: 'flame',   icon: '⚔️', cost: 20, hp: 62,  atk: 9.0, range: 36,  interval: 0.62, speed: 132, r: 11, desc: '불꽃 검기로 2체를 베는 근접 딜러' },
    { id: 'archer',   no: 2, name: '청뢰 궁수',    short: '궁수',   elementIdx: 1, element: 'thunder', icon: '🏹', cost: 28, hp: 34,  atk: 8.4, range: 160, interval: 0.55, speed: 124, r: 10, desc: '번개 화살 — 4번째 화살이 연쇄 번개' },
    { id: 'mage',     no: 3, name: '빙설 마법사',  short: '마법사', elementIdx: 2, element: 'frost',   icon: '✦',  cost: 40, hp: 28,  atk: 13,  range: 140, interval: 1.05, speed: 114, r: 10, desc: '서리 폭발로 범위 피해 + 둔화' },
    { id: 'guardian', no: 4, name: '성광 수호기사', short: '수호기사', elementIdx: 3, element: 'holy',  icon: '🛡️', cost: 36, hp: 156, atk: 5.0, range: 38,  interval: 0.80, speed: 118, r: 13, desc: '적을 끌어들이는 성광 방패 전열' }
  ];

  var ENEMIES = [
    { id: 'e0a', field: 0, name: '황혼 임프',     kind: 'imp',    hp: 26,  atk: 4,  speed: 46, r: 10, weak: 0, colors: { body: '#7C4FB8', body2: '#3B1E6E', eye: '#FFD447', accent: '#FF9F3C' } },
    { id: 'e0b', field: 0, name: '황혼 늑대기사', kind: 'brute',  hp: 46,  atk: 7,  speed: 40, r: 12, weak: 1, colors: { body: '#5A3A8E', body2: '#2A1848', eye: '#FFE066', accent: '#FFB13C' } },
    { id: 'e0c', field: 0, name: '황혼 방패병',   kind: 'guard',  hp: 74,  atk: 6,  speed: 28, r: 13, weak: 2, colors: { body: '#463078', body2: '#1E1238', eye: '#FFD447', accent: '#FF9F3C' } },
    { id: 'e1a', field: 1, name: '서리 고블린',   kind: 'imp',    hp: 44,  atk: 6,  speed: 50, r: 10, weak: 0, colors: { body: '#5FA8D8', body2: '#1E4E7A', eye: '#EAFBFF', accent: '#9FE8FF' } },
    { id: 'e1b', field: 1, name: '빙갑 망령',     kind: 'wraith', hp: 58,  atk: 8,  speed: 42, r: 11, weak: 1, colors: { body: '#7FC4E8', body2: '#234E78', eye: '#FFFFFF', accent: '#4DE8FF' } },
    { id: 'e1c', field: 1, name: '설인 투사',     kind: 'brute',  hp: 96,  atk: 10, speed: 30, r: 14, weak: 0, colors: { body: '#BFE4F4', body2: '#5A8EB0', eye: '#4DE8FF', accent: '#EAFBFF' } },
    { id: 'e2a', field: 2, name: '용암 임프',     kind: 'imp',    hp: 66,  atk: 9,  speed: 52, r: 10, weak: 2, colors: { body: '#E0552C', body2: '#6E160C', eye: '#FFE066', accent: '#FF8A3C' } },
    { id: 'e2b', field: 2, name: '마그마 골렘',   kind: 'guard',  hp: 132, atk: 10, speed: 26, r: 15, weak: 2, colors: { body: '#8A2B18', body2: '#2A0C08', eye: '#FFC83C', accent: '#FF5A1E' } },
    { id: 'e2c', field: 2, name: '화염 악마검사', kind: 'brute',  hp: 104, atk: 13, speed: 44, r: 12, weak: 1, colors: { body: '#C23A24', body2: '#4E100A', eye: '#FFF07A', accent: '#FFB13C' } },
    { id: 'e3a', field: 3, name: '차원 망령',     kind: 'wraith', hp: 96,  atk: 12, speed: 48, r: 11, weak: 3, colors: { body: '#6E5AE0', body2: '#1E1458', eye: '#FFF6B0', accent: '#FFD447' } },
    { id: 'e3b', field: 3, name: '공허 추적자',   kind: 'imp',    hp: 112, atk: 14, speed: 56, r: 11, weak: 1, colors: { body: '#3E4CC8', body2: '#10164A', eye: '#4DE8FF', accent: '#8B5CF6' } },
    { id: 'e3c', field: 3, name: '대차원 파수꾼', kind: 'guard',  hp: 196, atk: 15, speed: 28, r: 16, weak: 3, colors: { body: '#4A3AA8', body2: '#160E44', eye: '#FFE066', accent: '#FFD447' } }
  ];

  var FIELDS = [
    { id: 'duskplain', no: 1, name: '황혼 평원', en: 'Dusk Plains', bossId: 'aguirak', accent: '#FFB13C', accent2: '#B07CFF',
      sky: ['#1B0F3E', '#5A2A72', '#FF8A4C'], ground: '#241636', ground2: '#3A2352', star: '#FFE066',
      tip: '해 질 녘 평원 — 마족이 차원문에서 쏟아진다. 탭으로 집결, 드래그로 돌격!', reward: 120,
      enemyIds: ['e0a', 'e0b', 'e0c'], waves: [[[0, 4]], [[0, 3], [1, 2]], [[0, 3], [1, 2], [2, 1]]] },
    { id: 'frostgorge', no: 2, name: '서리 협곡', en: 'Frost Gorge', bossId: 'bingark', accent: '#7FD8FF', accent2: '#2FE0C0',
      sky: ['#081A3A', '#1E4E7A', '#9FE8FF'], ground: '#122A44', ground2: '#1E4666', star: '#EAFBFF',
      tip: '얼어붙은 협곡 — 빙갑 마족은 둔화에 약하다. 마법사로 얼려라!', reward: 190,
      enemyIds: ['e1a', 'e1b', 'e1c'], waves: [[[0, 4], [1, 1]], [[0, 3], [1, 2], [2, 1]], [[1, 3], [2, 2]]] },
    { id: 'lavagate', no: 3, name: '붉은 용암 성문', en: 'Crimson Lava Gate', bossId: 'ignaros', accent: '#FF5A1E', accent2: '#FFC83C',
      sky: ['#2A0A08', '#7A1E10', '#FF8A3C'], ground: '#2A0E0A', ground2: '#4A1810', star: '#FFB13C',
      tip: '용암 성문 — 마그마 마족의 방패를 빙설 마법으로 녹여라!', reward: 280,
      enemyIds: ['e2a', 'e2b', 'e2c'], waves: [[[0, 5]], [[0, 3], [2, 2]], [[1, 2], [2, 3], [0, 2]]] },
    { id: 'skygate', no: 4, name: '천공 대차원문', en: 'Sky Great Gate', bossId: 'zenon', accent: '#FFD447', accent2: '#8B5CF6',
      sky: ['#070A2A', '#231A6E', '#6E4ED8'], ground: '#151040', ground2: '#2A2070', star: '#FFF6B0',
      tip: '천공 대차원문 피날레 — 대차원 마왕 제논 아르카가 기다린다!', reward: 420,
      enemyIds: ['e3a', 'e3b', 'e3c'], waves: [[[0, 4], [1, 1]], [[1, 3], [2, 2]], [[0, 3], [1, 2], [2, 2]]] }
  ];

  var BOSSES = [
    { id: 'aguirak', name: '황혼 거신 아귀락', title: '황혼 평원의 차원 대장군', fieldIdx: 0, hp: 1100, reward: 120, weakCls: 1,
      zoneEvery: 4.6, telegraph: 1.1, zoneR: 64, summonEvery: 8.5, summonCount: 2, zoneDmg: 16,
      colors: { armor: '#4B2E83', armor2: '#22123E', trim: '#FFB13C', skin: '#7C5BB8', eye: '#FFE066', aura: '#B07CFF', aura2: '#FF9F3C', blade: '#FFB13C' },
      quotes: ['평원의 황혼은 내 갑주가 물들인 것이다!', '네 소환진은 내 도끼 앞에서 부서진다!', '차원의 틈으로 사라져라, 소환군주!'] },
    { id: 'bingark', name: '서리 거신 빙아르크', title: '서리 협곡의 빙갑 거신', fieldIdx: 1, hp: 1700, reward: 190, weakCls: 0,
      zoneEvery: 4.2, telegraph: 1.05, zoneR: 68, summonEvery: 8.0, summonCount: 2, zoneDmg: 21,
      colors: { armor: '#3E7EA8', armor2: '#102A44', trim: '#9FE8FF', skin: '#BFE4F4', eye: '#4DE8FF', aura: '#7FD8FF', aura2: '#EAFBFF', blade: '#D8F4FF' },
      quotes: ['협곡의 모든 얼음은 내 숨결이다!', '불꽃 따위가 내 갑주를 녹일 수 있느냐!', '영원히 얼어붙어라, 소환군주!'] },
    { id: 'ignaros', name: '용암 마신 이그나로스', title: '붉은 용암 성문의 마신', fieldIdx: 2, hp: 2500, reward: 280, weakCls: 2,
      zoneEvery: 3.8, telegraph: 1.0, zoneR: 72, summonEvery: 7.5, summonCount: 3, zoneDmg: 26,
      colors: { armor: '#8A1E12', armor2: '#2A0806', trim: '#FFC83C', skin: '#E0552C', eye: '#FFF07A', aura: '#FF5A1E', aura2: '#FFC83C', blade: '#FF7A1A' },
      quotes: ['이 성문은 내 심장이다 — 불로 숨 쉰다!', '서리 따위, 내 마그마가 삼켜 버리겠다!', '재가 되어라, 소환군주!'] },
    { id: 'zenon', name: '대차원 마왕 제논 아르카', title: '천공 대차원문의 마왕', fieldIdx: 3, hp: 3600, reward: 420, weakCls: 3,
      zoneEvery: 3.4, telegraph: 0.95, zoneR: 76, summonEvery: 7.0, summonCount: 3, zoneDmg: 32,
      colors: { armor: '#2E1E6E', armor2: '#0E0A2A', trim: '#FFD447', skin: '#8B6EE0', eye: '#FF3B6B', aura: '#8B5CF6', aura2: '#FFD447', blade: '#FFD447' },
      quotes: ['천 개의 차원이 나의 왕좌다!', '소환군주… 네 기(氣)가 그대도록 탐났지!', '대차원문이 닫히는 순간, 모든 세계가 끝난다!'] }
  ];

  var UPGRADES = [
    { id: 'lord',  name: '소환군주',  icon: '👑', color: '#FFD447', desc: '최대 체력 +20 / Lv · 마나 상한 +15 / Lv', long: '소환군주 루안의 기운을 기른다 — 제단 체력과 마나 상한이 함께 오른다.', costs: [80, 160, 280, 420] },
    { id: 'altar', name: '차원 제단', icon: '⛩️', color: '#8B5CF6', desc: '소환 비용 −6% / Lv · 유닛 체력 +10% / Lv', long: '황금 마법진을 새겨 넣는다 — 소환에 드는 마나가 줄고 영웅들이 단단해진다.', costs: [80, 160, 280, 420] },
    { id: 'mana',  name: '마나 샘',   icon: '💧', color: '#4DE8FF', desc: '마나 재생 +1.6/s / Lv · BURST 게이지 획득 +10% / Lv', long: '차원의 마나가 솟는 샘 — 마나가 빨리 차고 SUMMON BURST 게이지도 빠르게 모인다.', costs: [80, 160, 280, 420] },
    { id: 'squad', name: '소환 분대', icon: '🚩', color: '#FF5A36', desc: '분대 최대 인원 +2 / Lv · 유닛 공격력 +10% / Lv', long: '분대의 대형을 넓힌다 — 동시에 부릴 수 있는 영웅 수와 공격력이 오른다.', costs: [80, 160, 280, 420] }
  ];

  var HEROES = [
    { id: 'h01', no: 1,  name: '홍염 군주 카이',     title: '불타는 검의 군주',     cls: 0, elementIdx: 0, effect: '검사 공격력 +20%',            bonus: { warriorAtk: 0.20 }, unlock: '1번 전장 클리어',        hint: '황혼 평원을 클리어하면 열린다.',                  cond: { type: 'clear', field: 0 } },
    { id: 'h02', no: 2,  name: '화룡 검성 레오',     title: '용의 검을 쥔 소년',    cls: 0, elementIdx: 0, effect: 'SUMMON BURST 위력 +20%',     bonus: { burst: 0.20 },      unlock: 'SUMMON BURST 3회',      hint: 'SUMMON BURST를 3번 터뜨리면 열린다.',            cond: { type: 'bursts', n: 3 } },
    { id: 'h03', no: 3,  name: '질풍 궁수 리아',     title: '번개를 꿰뚫는 화살',   cls: 1, elementIdx: 1, effect: '궁수 공격속도 +15%',          bonus: { archerSpd: 0.15 },  unlock: '궁수 30회 소환',        hint: '청뢰 궁수를 30번 소환하면 열린다.',               cond: { type: 'summons', cls: 1, n: 30 } },
    { id: 'h04', no: 4,  name: '천뢰 명사수 루카',   title: '천둥을 쏘는 저격수',   cls: 1, elementIdx: 1, effect: '궁수 공격력 +20%',            bonus: { archerAtk: 0.20 }, unlock: '2번 전장 클리어',        hint: '서리 협곡을 클리어하면 열린다.',                  cond: { type: 'clear', field: 1 } },
    { id: 'h05', no: 5,  name: '빙결 현자 세라',     title: '서리로 엮는 현자',     cls: 2, elementIdx: 2, effect: '마법사 공격력 +20%',          bonus: { mageAtk: 0.20 },   unlock: '마법사 25회 소환',      hint: '빙설 마법사를 25번 소환하면 열린다.',             cond: { type: 'summons', cls: 2, n: 25 } },
    { id: 'h06', no: 6,  name: '서리 여왕 아리아',   title: '협곡을 얼린 여왕',     cls: 2, elementIdx: 2, effect: '마법사 범위 +25%',            bonus: { mageRadius: 0.25 }, unlock: '2번 전장 S랭크',       hint: '서리 협곡을 S랭크로 클리어하면 열린다.',          cond: { type: 'srank', field: 1 } },
    { id: 'h07', no: 7,  name: '성광 수호기사 가론', title: '빛의 방패',           cls: 3, elementIdx: 3, effect: '수호기사 체력 +30%',          bonus: { guardHp: 0.30 },   unlock: '수호기사 20회 소환',    hint: '성광 수호기사를 20번 소환하면 열린다.',           cond: { type: 'summons', cls: 3, n: 20 } },
    { id: 'h08', no: 8,  name: '황금 기사단장 루퍼스', title: '제단을 지키는 기사', cls: 3, elementIdx: 3, effect: '제단(군주) 피해 −20%',       bonus: { lordGuard: 0.20 }, unlock: '3번 전장 클리어',        hint: '붉은 용암 성문을 클리어하면 열린다.',             cond: { type: 'clear', field: 2 } },
    { id: 'h09', no: 9,  name: '차원 마도사 니아',   title: '틈을 읽는 마도사',     cls: 2, elementIdx: 2, effect: '소환 비용 −10%',              bonus: { cost: 0.10 },      unlock: '총 100회 소환',         hint: '영웅을 총 100번 소환하면 열린다.',                cond: { type: 'summons', cls: -1, n: 100 } },
    { id: 'h10', no: 10, name: '용염 대장장 바르가', title: '화산의 검을 두드린 대장', cls: 0, elementIdx: 0, effect: '검사 공격력 +25%',         bonus: { warriorAtk: 0.25 }, unlock: '3번 전장 S랭크',       hint: '붉은 용암 성문을 S랭크로 클리어하면 열린다.',     cond: { type: 'srank', field: 2 } },
    { id: 'h11', no: 11, name: '천공 성기사 이슈타르', title: '하늘을 가르는 성창', cls: 3, elementIdx: 3, effect: '모든 유닛 공격력 +18%',      bonus: { atk: 0.18 },       unlock: '4번 전장 클리어',        hint: '천공 대차원문을 클리어하면 열린다.',              cond: { type: 'clear', field: 3 } },
    { id: 'h12', no: 12, name: '태초의 소환왕 아르카', title: '모든 차원을 부른 왕', cls: 0, elementIdx: 3, effect: 'BURST +25% · 마나 재생 +20%', bonus: { burst: 0.25, manaRegen: 0.20 }, unlock: '무한 차원 균열 도달', hint: '4개 전장을 모두 제패하고 무한 차원 균열에 도전하면 열린다.', cond: { type: 'endless' } }
  ];

  var CLASS_MAP = {}, ELEMENT_MAP = {}, FIELD_MAP = {}, BOSS_MAP = {}, ENEMY_MAP = {}, HERO_MAP = {}, UPGRADE_MAP = {};
  (function () {
    var i;
    for (i = 0; i < CLASSES.length; i++) CLASS_MAP[CLASSES[i].id] = CLASSES[i];
    for (i = 0; i < ELEMENTS.length; i++) ELEMENT_MAP[ELEMENTS[i].id] = ELEMENTS[i];
    for (i = 0; i < FIELDS.length; i++) FIELD_MAP[FIELDS[i].id] = FIELDS[i];
    for (i = 0; i < BOSSES.length; i++) BOSS_MAP[BOSSES[i].id] = BOSSES[i];
    for (i = 0; i < ENEMIES.length; i++) ENEMY_MAP[ENEMIES[i].id] = ENEMIES[i];
    for (i = 0; i < HEROES.length; i++) HERO_MAP[HEROES[i].id] = HEROES[i];
    for (i = 0; i < UPGRADES.length; i++) UPGRADE_MAP[UPGRADES[i].id] = UPGRADES[i];
  })();

  // 게임과 공유하는 무대 기하
  var FIELD = {
    W: W, H: H,
    arena: { x0: 14, x1: 376, y0: 130, y1: 604 },
    lordX: 195, lordY: 552, lordS: 0.74,
    portalX: 195, portalY: 178, portalR: 46,
    bossX: 195, bossY: 240, bossS: 0.82,
    rallyDefault: { x: 195, y: 402 }
  };

  // ---------------------------------------------------------------------------
  //  황금 마법진 · 스테인드글라스 문장 · 기(氣) 오라
  // ---------------------------------------------------------------------------
  function drawMagicCircle(c, x, y, r, t, color, opts) {
    opts = opts || {}; color = color || GOLD;
    var a = opts.alpha == null ? 0.85 : opts.alpha;
    var spin = (opts.spin == null ? 1 : opts.spin) * (t || 0);
    c.save(); c.translate(x, y); c.globalAlpha = a;
    if (opts.add !== false) c.globalCompositeOperation = 'lighter';
    if (opts.filled) {
      var g = rg(c, 0, 0, 2, 0, 0, r, [hexA(color, 0.26), hexA(color, 0.06), hexA(color, 0)]);
      c.fillStyle = g; circle(c, 0, 0, r); c.fill();
    }
    c.strokeStyle = color; c.lineJoin = 'round';
    // 값싼 광휘: 넓은 반투명 헤일로 패스 (shadowBlur 미사용)
    c.globalAlpha = a * 0.22; c.lineWidth = Math.max(1.3, r * 0.045) * 3.4;
    circle(c, 0, 0, r); c.stroke();
    c.globalAlpha = a * 0.95; c.lineWidth = Math.max(1.3, r * 0.045);
    circle(c, 0, 0, r); c.stroke();
    circle(c, 0, 0, r * 0.9); c.stroke();
    // 룬 눈금
    c.save(); c.rotate(spin);
    var n = opts.runes || 24;
    for (var i = 0; i < n; i++) {
      c.save(); c.rotate(i / n * TAU); c.translate(0, -r * 0.95);
      c.lineWidth = Math.max(1, r * 0.022); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * 0.075); c.stroke();
      if (i % 2 === 0) { circle(c, 0, -r * 0.045, Math.max(1, r * 0.02)); c.fillStyle = color; c.fill(); }
      c.restore();
    }
    c.restore();
    // 육망성(두 삼각형)
    c.save(); c.rotate(-spin * 0.7); c.lineWidth = Math.max(1.1, r * 0.032);
    c.globalAlpha = a * 0.3; c.lineWidth = Math.max(1.1, r * 0.032) * 2.6; star(c, 0, 0, r * 0.8, r * 0.8, 3, Math.PI / 2); c.stroke(); c.lineWidth = Math.max(1.1, r * 0.032); c.globalAlpha = a;
    star(c, 0, 0, r * 0.8, r * 0.8, 3, Math.PI / 2); c.stroke();
    star(c, 0, 0, r * 0.8, r * 0.8, 3, -Math.PI / 2); c.stroke();
    if (r > 30) { c.globalAlpha = a * 0.7; star(c, 0, 0, r * 0.58, r * 0.58, 4, Math.PI / 4); c.stroke(); }
    c.restore();
    c.globalAlpha = a * 0.9; c.lineWidth = Math.max(1.2, r * 0.04); circle(c, 0, 0, r * 0.42); c.stroke();
    circle(c, 0, 0, r * 0.07); c.fillStyle = color; c.fill();
    c.restore();
  }

  function drawStainedGlass(c, x, y, r, t, colors, opts) {
    opts = opts || {};
    colors = colors || [CRIMSON, AMBER, GOLD, TEAL, CYAN, COBALT, VIOLET, ROSE];
    var a = opts.alpha == null ? 0.9 : opts.alpha, n = opts.petals || 12;
    c.save(); c.translate(x, y); c.globalAlpha = a;
    var g = rg(c, 0, 0, 1, 0, 0, r, [hexA(NIGHT, 0.92), hexA('#0B0A2A', 0.94)]);
    circle(c, 0, 0, r); c.fillStyle = g; c.fill();
    c.save(); circle(c, 0, 0, r * 0.97); c.clip();
    for (var i = 0; i < n; i++) {
      var a0 = i / n * TAU + (t || 0) * 0.08, a1 = (i + 1) / n * TAU + (t || 0) * 0.08;
      var col = colors[i % colors.length];
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 1.05, a0, a1); c.closePath();
      var mx = Math.cos((a0 + a1) / 2) * r * 0.5, my = Math.sin((a0 + a1) / 2) * r * 0.5;
      c.fillStyle = rg(c, mx, my, 2, 0, 0, r, [hexA(col, 0.94), hexA(col, 0.46)]); c.fill();
      c.strokeStyle = hexA(INK, 0.95); c.lineWidth = Math.max(1.4, r * 0.035); c.stroke();
    }
    for (var k = 0; k < 6; k++) {
      var b0 = k / 6 * TAU - (t || 0) * 0.11, b1 = (k + 1) / 6 * TAU - (t || 0) * 0.11;
      var col2 = colors[(k * 3 + 2) % colors.length];
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 0.62, b0, b1); c.closePath();
      c.fillStyle = hexA(col2, 0.84); c.fill(); c.strokeStyle = hexA(INK, 0.95); c.lineWidth = Math.max(1.4, r * 0.038); c.stroke();
    }
    for (var j = 0; j < n; j++) {
      var aj = (j + 0.5) / n * TAU + (t || 0) * 0.08;
      circle(c, Math.cos(aj) * r * 0.86, Math.sin(aj) * r * 0.86, r * 0.055); c.fillStyle = hexA(WHITE, 0.78); c.fill();
      c.strokeStyle = hexA(INK, 0.9); c.lineWidth = Math.max(1, r * 0.02); c.stroke();
    }
    c.restore();
    var cg = rg(c, 0, 0, 1, 0, 0, r * 0.2, ['#FFF9D6', GOLD, GOLD2]);
    circle(c, 0, 0, r * 0.18); c.fillStyle = cg; c.fill(); inkStroke(c, Math.max(1.4, r * 0.03), INK);
    star(c, 0, 0, r * 0.13, r * 0.05, 8, (t || 0) * 0.3); c.fillStyle = hexA(WHITE, 0.95); c.fill();
    c.strokeStyle = GOLD; c.lineWidth = Math.max(2, r * 0.05); circle(c, 0, 0, r * 0.985); c.stroke();
    c.strokeStyle = hexA(GOLDH, 0.85); c.lineWidth = Math.max(1, r * 0.018); circle(c, 0, 0, r * 0.92); c.stroke();
    c.strokeStyle = INK; c.lineWidth = Math.max(1.4, r * 0.028); circle(c, 0, 0, r * 1.0); c.stroke();
    c.restore();
  }

  function drawAura(c, x, y, r, t, color, kind) {
    if (kind === 'burst') {
      auraFlames(c, x, y, r * 1.5, r * 2.6, t, color || GOLD, GOLDH, 10);
      speedLines(c, x, y - r * 0.4, r * 0.7, r * 2.2, 26, GOLDH, 0.6, (t || 0) * 9);
    } else {
      auraFlames(c, x, y, r, r * 2.0, t, color || CYAN, GOLD, 6);
    }
  }

  // ---------------------------------------------------------------------------
  //  클래스 문장(아이콘) — 소환 버튼 · 카드 · 허브
  // ---------------------------------------------------------------------------
  function drawClassGlyph(c, clsIdx, r, t, color, color2) {
    var i = clsIdx | 0, g = color || GOLD, g2 = color2 || GOLDH;
    c.save();
    glow(c, g, r * 0.5);
    c.strokeStyle = g; c.fillStyle = g; c.lineCap = 'round'; c.lineJoin = 'round';
    if (i === 0) {
      // 홍염 검사 — 불꽃 검
      c.save(); c.rotate(-Math.PI / 4);
      c.beginPath(); c.moveTo(0, -r * 0.66); c.lineTo(r * 0.11, -r * 0.44); c.lineTo(r * 0.09, r * 0.28); c.lineTo(-r * 0.09, r * 0.28); c.lineTo(-r * 0.11, -r * 0.44); c.closePath();
      c.fillStyle = lg(c, 0, -r * 0.66, 0, r * 0.28, [g2, g, '#FF3B1A']); c.fill(); inkStroke(c, Math.max(1.2, r * 0.06), INK);
      rr(c, -r * 0.28, r * 0.28, r * 0.56, r * 0.09, 2); c.fillStyle = GOLD; c.fill(); inkStroke(c, Math.max(1, r * 0.05), INK);
      rr(c, -r * 0.07, r * 0.37, r * 0.14, r * 0.24, 2); c.fillStyle = '#7A2410'; c.fill(); inkStroke(c, Math.max(1, r * 0.05), INK);
      // 불꽃 혀
      c.beginPath(); c.moveTo(r * 0.16, -r * 0.5); c.quadraticCurveTo(r * 0.42, -r * 0.78, r * 0.2, -r * 0.98); c.quadraticCurveTo(r * 0.3, -r * 0.7, r * 0.02, -r * 0.56); c.closePath();
      c.fillStyle = hexA(AMBER, 0.9); c.fill();
      c.restore();
    } else if (i === 1) {
      // 청뢰 궁수 — 번개 활과 화살
      c.lineWidth = Math.max(2, r * 0.11); c.strokeStyle = g2;
      c.beginPath(); c.arc(r * 0.2, 0, r * 0.62, Math.PI * 0.62, Math.PI * 1.38); c.stroke();
      c.lineWidth = Math.max(1, r * 0.035); c.strokeStyle = hexA(WHITE, 0.9);
      c.beginPath(); c.moveTo(r * 0.2 + Math.cos(Math.PI * 0.62) * r * 0.62, Math.sin(Math.PI * 0.62) * r * 0.62); c.lineTo(-r * 0.18, 0); c.lineTo(r * 0.2 + Math.cos(Math.PI * 1.38) * r * 0.62, Math.sin(Math.PI * 1.38) * r * 0.62); c.stroke();
      // 번개 화살
      c.strokeStyle = g; c.lineWidth = Math.max(2, r * 0.1);
      c.beginPath(); c.moveTo(-r * 0.55, 0); c.lineTo(r * 0.48, 0); c.stroke();
      poly(c, [[r * 0.64, 0], [r * 0.34, -r * 0.2], [r * 0.4, 0], [r * 0.34, r * 0.2]]); c.fillStyle = g2; c.fill(); inkStroke(c, Math.max(1, r * 0.05), INK);
      c.beginPath(); c.moveTo(-r * 0.3, 0); c.lineTo(-r * 0.52, -r * 0.2); c.moveTo(-r * 0.3, 0); c.lineTo(-r * 0.52, r * 0.2); c.stroke();
    } else if (i === 2) {
      // 빙설 마법사 — 지팡이와 눈결정
      c.save(); c.rotate(Math.PI / 5);
      c.lineWidth = Math.max(2, r * 0.09); c.strokeStyle = '#D8EFFF';
      c.beginPath(); c.moveTo(-r * 0.3, r * 0.62); c.lineTo(-r * 0.06, -r * 0.22); c.stroke();
      for (var k = 0; k < 6; k++) {
        c.save(); c.translate(r * 0.02, -r * 0.42); c.rotate(k * Math.PI / 3);
        c.lineWidth = Math.max(1.4, r * 0.065); c.strokeStyle = k % 2 ? g : g2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * 0.32); c.stroke();
        c.beginPath(); c.moveTo(0, -r * 0.2); c.lineTo(r * 0.09, -r * 0.28); c.moveTo(0, -r * 0.2); c.lineTo(-r * 0.09, -r * 0.28); c.stroke();
        c.restore();
      }
      circle(c, r * 0.02, -r * 0.42, r * 0.08); c.fillStyle = WHITE; c.fill();
      c.restore();
    } else {
      // 성광 수호기사 — 빛의 방패
      c.beginPath(); c.moveTo(0, -r * 0.68); c.lineTo(r * 0.5, -r * 0.44); c.lineTo(r * 0.42, r * 0.2); c.quadraticCurveTo(r * 0.2, r * 0.56, 0, r * 0.7); c.quadraticCurveTo(-r * 0.2, r * 0.56, -r * 0.42, r * 0.2); c.lineTo(-r * 0.5, -r * 0.44); c.closePath();
      c.fillStyle = lg(c, 0, -r * 0.68, 0, r * 0.7, [g2, g, GOLD2]); c.fill(); inkStroke(c, Math.max(1.2, r * 0.07), INK);
      star(c, 0, -r * 0.06, r * 0.3, r * 0.1, 4, 0); c.fillStyle = WHITE; c.fill(); inkStroke(c, Math.max(1, r * 0.03), hexA(INK, 0.7));
      c.beginPath(); c.moveTo(0, -r * 0.44); c.lineTo(0, r * 0.44); c.lineWidth = Math.max(1, r * 0.04); c.strokeStyle = hexA(INK, 0.5); c.stroke();
    }
    c.restore();
  }

  function drawSummonIcon(c, clsIdx, x, y, r, t, opts) {
    opts = opts || {};
    var cls = CLASSES[clsIdx] || CLASSES[0], el = ELEMENTS[cls.elementIdx];
    c.save(); c.translate(x, y);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    // 배지 원
    var g = rg(c, -r * 0.3, -r * 0.4, r * 0.1, 0, 0, r, [hexA(el.color, 0.95), el.deep, '#07061A']);
    circle(c, 0, 0, r); c.fillStyle = g; c.fill();
    c.save(); circle(c, 0, 0, r * 0.94); c.clip();
    speedLines(c, 0, 0, r * 0.55, r * 1.4, 12, el.color2, 0.34, 5 + clsIdx * 3 + Math.floor((t || 0) * 1.5));
    c.restore();
    c.strokeStyle = el.color2; c.lineWidth = Math.max(1.6, r * 0.09); circle(c, 0, 0, r * 0.94); c.stroke();
    c.strokeStyle = INK; c.lineWidth = Math.max(1.4, r * 0.07); circle(c, 0, 0, r); c.stroke();
    drawClassGlyph(c, clsIdx, r * 0.86, t, el.color2, WHITE);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  4속성 영웅 (검사·궁수·마법사·수호기사) — 소년만화 치비
  // ---------------------------------------------------------------------------
  function drawUnit(c, clsIdx, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var cls = CLASSES[clsIdx] || CLASSES[0], el = ELEMENTS[cls.elementIdx];
    var t2 = (t || 0) + (opts.seed || 0) * 1.7;
    var bob = Math.sin(t2 * 3.2) * 1.3;
    var pose = opts.pose || 'idle';
    var atk = pose === 'attack' ? 1 : 0;
    var col = clsIdx | 0;
    var SKIN = '#FFE2C8', SKIN2 = '#F0B890';
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    if (opts.hurt > 0) c.translate(Math.sin(t2 * 60) * 1.6, 0);
    // 그림자
    c.fillStyle = 'rgba(6,4,22,.5)'; c.beginPath(); c.ellipse(0, 23, 15, 4.6, 0, 0, TAU); c.fill();
    // 기 오라
    if (opts.aura !== false) auraFlames(c, 0, 13 + bob, 27, 46, t2, el.color, el.color2, 5);

    // 발/다리
    rr(c, -8, 11, 7, 12, 3); c.fillStyle = col === 2 ? '#3A2C7A' : '#232048'; c.fill(); inkStroke(c, 1.8, INK);
    rr(c, 1, 11, 7, 12, 3); c.fillStyle = col === 2 ? '#3A2C7A' : '#232048'; c.fill(); inkStroke(c, 1.8, INK);
    rr(c, -9.5, 19, 9.5, 4.5, 2); c.fillStyle = col === 3 ? GOLD2 : '#D8C8F0'; c.fill(); inkStroke(c, 1.6, INK);
    rr(c, 0.5, 19, 9.5, 4.5, 2); c.fillStyle = col === 3 ? GOLD2 : '#D8C8F0'; c.fill(); inkStroke(c, 1.6, INK);

    // 뒤쪽 망토/스카프
    if (col === 0) { c.beginPath(); c.moveTo(-8, -3); c.quadraticCurveTo(-22, 4, -18, 18); c.quadraticCurveTo(-10, 12, -3, 8); c.closePath(); c.fillStyle = hexA('#FF5A36', 0.9); c.fill(); inkStroke(c, 1.8, INK); }
    if (col === 2) { c.beginPath(); c.moveTo(-9, 2); c.lineTo(-15, 20); c.lineTo(15, 20); c.lineTo(9, 2); c.closePath(); c.fillStyle = lg(c, 0, 2, 0, 20, ['#5A4AD8', '#231A6E']); c.fill(); inkStroke(c, 1.8, INK); }
    if (col === 3) { c.beginPath(); c.moveTo(-10, -2); c.quadraticCurveTo(-20, 8, -16, 18); c.lineTo(0, 10); c.closePath(); c.fillStyle = hexA('#FFE066', 0.85); c.fill(); inkStroke(c, 1.8, INK); }

    // 몸통
    if (col === 0) {
      rr(c, -10, -4, 20, 17, 6); c.fillStyle = lg(c, 0, -4, 0, 13, ['#E24A2A', '#8A1E12']); c.fill(); inkStroke(c, 2, INK);
      c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath(); c.moveTo(-7, 12); c.lineTo(7, 12); c.stroke();
      star(c, 0, 3, 4.4, 1.8, 4, 0); c.fillStyle = GOLDH; c.fill();
    } else if (col === 1) {
      rr(c, -9, -4, 18, 16, 5); c.fillStyle = lg(c, 0, -4, 0, 12, ['#3AA8D8', '#16527E']); c.fill(); inkStroke(c, 2, INK);
      c.strokeStyle = GOLDH; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-6, 2); c.lineTo(6, 10); c.moveTo(6, 2); c.lineTo(-6, 10); c.stroke();
    } else if (col === 2) {
      rr(c, -9, -5, 18, 19, 6); c.fillStyle = lg(c, 0, -5, 0, 14, ['#7C6CF0', '#3A2C8E']); c.fill(); inkStroke(c, 2, INK);
      c.strokeStyle = CYAN; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -3); c.lineTo(0, 12); c.stroke();
      star(c, 0, 4, 3.6, 1.5, 4, 0); c.fillStyle = WHITE; c.fill();
    } else {
      rr(c, -12, -5, 24, 18, 6); c.fillStyle = lg(c, 0, -5, 0, 13, ['#FFE066', '#B8862A']); c.fill(); inkStroke(c, 2, INK);
      rr(c, -8, -3, 16, 9, 3); c.fillStyle = '#FFF7D0'; c.fill(); inkStroke(c, 1.4, hexA(INK, 0.7));
      star(c, 0, 1.5, 4.6, 1.9, 4, 0); c.fillStyle = COBALT; c.fill();
    }

    // 머리
    var hy = -14 + bob;
    circle(c, 0, hy, 11.5); c.fillStyle = SKIN; c.fill(); inkStroke(c, 2, INK);
    c.fillStyle = hexA(SKIN2, 0.55); c.beginPath(); c.ellipse(0, hy + 7, 8, 3.5, 0, 0, Math.PI); c.fill();

    // 머리카락·모자
    if (col === 0) {
      spikyHair(c, 0, hy - 3, 11.5, '#E24A2A', '#5A0D0A', 3, 9);
      c.strokeStyle = GOLD; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-11, hy - 5); c.quadraticCurveTo(0, hy - 8, 11, hy - 5); c.stroke();
    } else if (col === 1) {
      // 꼬리 머리
      c.beginPath(); c.moveTo(6, hy - 8); c.quadraticCurveTo(22, hy - 8, 19, hy + 10); c.quadraticCurveTo(14, hy + 2, 8, hy + 1); c.closePath();
      c.fillStyle = lg(c, 8, hy - 8, 20, hy + 10, ['#6EE8FF', '#0E5E8E']); c.fill(); inkStroke(c, 1.9, INK);
      spikyHair(c, 0, hy - 3, 11.3, '#5AD8F4', '#0E4E78', 7, 8);
    } else if (col === 2) {
      spikyHair(c, 0, hy - 2, 11.2, '#D8D0FF', '#6E5AC8', 11, 8);
      // 마법사 모자
      c.beginPath(); c.moveTo(-13, hy - 6); c.quadraticCurveTo(0, hy - 10, 13, hy - 6); c.quadraticCurveTo(4, hy - 11, 3, hy - 26); c.quadraticCurveTo(-2, hy - 14, -13, hy - 6); c.closePath();
      c.fillStyle = lg(c, 0, hy - 26, 0, hy - 6, ['#5A6AE8', '#231A6E']); c.fill(); inkStroke(c, 2, INK);
      star(c, 3, hy - 18, 3.4, 1.4, 4, 0.3); c.fillStyle = CYAN; c.fill();
      c.strokeStyle = CYAN; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-12, hy - 7); c.quadraticCurveTo(0, hy - 10.5, 12, hy - 7); c.stroke();
    } else {
      spikyHair(c, 0, hy - 3, 11.4, '#FFE066', '#8A5E10', 13, 8);
      // 얼굴 가리개(투구 앞판)
      c.beginPath(); c.moveTo(-11, hy - 4); c.lineTo(-8, hy + 3); c.lineTo(8, hy + 3); c.lineTo(11, hy - 4); c.closePath();
      c.fillStyle = '#FFE9A8'; c.fill(); inkStroke(c, 1.8, INK);
    }

    // 얼굴 (눈·입)
    eye(c, -4.4, hy + 1, 3.0, 3.7, el.color2, { iris2: el.color, angry: col === 0 || col === 3 });
    eye(c, 4.4, hy + 1, 3.0, 3.7, el.color2, { iris2: el.color, angry: col === 0 || col === 3 });
    if (col === 1 || col === 2) { c.strokeStyle = INK; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.arc(0, hy + 5.5, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
    else { c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-2.8, hy + 7.5); c.lineTo(2.8, hy + 6.5); c.stroke(); }

    // 무기·장비
    if (col === 0) {
      c.save(); c.translate(11, 1); c.rotate(atk ? -1.95 : -0.42);
      // 불꽃 검신
      c.beginPath(); c.moveTo(0, -2); c.lineTo(4.2, -8); c.lineTo(3.4, -34); c.lineTo(0, -40); c.lineTo(-3.4, -34); c.lineTo(-4.2, -8); c.closePath();
      c.fillStyle = lg(c, 0, -40, 0, 0, ['#FFF4B0', '#FF9F3C', '#FF4A1E']); c.fill(); inkStroke(c, 1.9, INK);
      if (atk) auraFlames(c, 0, -6, 12, 30, t2 * 2, '#FF5A36', GOLDH, 4);
      rr(c, -7, -6, 14, 4.5, 2); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.6, INK);
      rr(c, -2, -2, 4, 9, 2); c.fillStyle = '#7A2410'; c.fill(); inkStroke(c, 1.6, INK);
      c.restore();
      if (atk) drawSlashArc(c, 6, -2, 30, -1.1, 0.28, '#FFB13C');
    } else if (col === 1) {
      // 활
      c.save(); c.translate(-11, 1); c.rotate(atk ? -0.25 : 0);
      c.strokeStyle = '#6EE8FF'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.arc(3, 0, 15, Math.PI * 0.58, Math.PI * 1.42); c.stroke();
      c.strokeStyle = hexA(WHITE, 0.9); c.lineWidth = 1; c.beginPath(); c.moveTo(3 + Math.cos(Math.PI * 0.58) * 15, Math.sin(Math.PI * 0.58) * 15); c.lineTo(atk ? -8 : 0, 0); c.lineTo(3 + Math.cos(Math.PI * 1.42) * 15, Math.sin(Math.PI * 1.42) * 15); c.stroke();
      if (atk) {
        c.strokeStyle = GOLDH; c.lineWidth = 2; glow(c, CYAN, 8);
        c.beginPath(); c.moveTo(-8, 0); c.lineTo(14, 0); c.stroke(); noGlow(c);
        poly(c, [[18, 0], [11, -3.2], [12.5, 0], [11, 3.2]]); c.fillStyle = GOLDH; c.fill();
      }
      c.restore();
    } else if (col === 2) {
      // 지팡이
      c.save(); c.translate(13, 2); c.rotate(atk ? -0.5 : -0.08);
      c.strokeStyle = '#C8B8FF'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 10); c.lineTo(0, -18); c.stroke();
      glow(c, CYAN, 10); circle(c, 0, -22, 5); c.fillStyle = rg(c, -1.5, -24, 0.5, 0, -22, 5.5, [WHITE, CYAN, '#2A6AD8']); c.fill(); noGlow(c);
      inkStroke(c, 1.6, INK);
      star(c, 0, -22, 7.5, 2.4, 4, t2 * 2); c.fillStyle = hexA(WHITE, 0.9); c.fill();
      c.restore();
    } else {
      // 큰 성광 방패
      c.save(); c.translate(-2, 4);
      c.beginPath(); c.moveTo(0, -16); c.lineTo(13, -11); c.lineTo(11, 6); c.quadraticCurveTo(5, 15, 0, 18); c.quadraticCurveTo(-5, 15, -11, 6); c.lineTo(-13, -11); c.closePath();
      c.fillStyle = lg(c, -13, -16, 13, 18, ['#FFF9D6', GOLD, GOLD2]); c.fill(); inkStroke(c, 2.2, INK);
      c.beginPath(); c.moveTo(0, -11); c.lineTo(8, -8); c.lineTo(6.5, 4); c.quadraticCurveTo(3, 10, 0, 12); c.quadraticCurveTo(-3, 10, -6.5, 4); c.lineTo(-8, -8); c.closePath();
      c.fillStyle = lg(c, 0, -11, 0, 12, ['#4DE8FF', '#2A4EC8']); c.fill(); inkStroke(c, 1.4, hexA(INK, 0.75));
      star(c, 0, 0, 6.5, 2.4, 4, 0); c.fillStyle = WHITE; c.fill();
      c.restore();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  소환군주 루안 · 안내자 세리스
  // ---------------------------------------------------------------------------
  function drawHero(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var t2 = t || 0, bob = Math.sin(t2 * 2.4) * 1.8;
    var pose = opts.pose || 'idle';
    var SKIN = '#FFE4CC';
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    if (opts.hurt > 0) c.translate(Math.sin(t2 * 70) * 2.4, 0);
    // 그림자 + 마법진 발밑 광휘
    c.fillStyle = 'rgba(6,4,22,.45)'; c.beginPath(); c.ellipse(0, 44, 30, 8, 0, 0, TAU); c.fill();
    roundGlow(c, 0, 42, 52, GOLD, 0.35);
    // 기 오라 (금빛·청록)
    auraFlames(c, 0, 36 + bob, 62, 112, t2, GOLD, CYAN, 8);
    speedLines(c, 0, 4, 44, 120, 14, GOLDH, 0.26, t2 * 3);

    // 망토(황금 날개깃처럼 흩날림)
    var flap = Math.sin(t2 * 2.2) * 5;
    c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-58, 8 + flap, -66, 44 + flap); c.quadraticCurveTo(-42, 36, -30, 44); c.quadraticCurveTo(-22, 26, -12, 16); c.closePath();
    c.fillStyle = lg(c, -66, 0, -12, 44, ['#FFE066', '#FFB020', '#B0508A']); c.fill(); inkStroke(c, 2.8, INK);
    c.beginPath(); c.moveTo(16, 0); c.quadraticCurveTo(58, 8 - flap, 66, 44 - flap); c.quadraticCurveTo(42, 36, 30, 44); c.quadraticCurveTo(22, 26, 12, 16); c.closePath();
    c.fillStyle = lg(c, 66, 0, 12, 44, ['#FFE066', '#FFB020', '#B0508A']); c.fill(); inkStroke(c, 2.8, INK);

    // 다리·부츠
    rr(c, -13, 22, 11, 20, 4); c.fillStyle = '#1E2260'; c.fill(); inkStroke(c, 2.4, INK);
    rr(c, 2, 22, 11, 20, 4); c.fillStyle = '#1E2260'; c.fill(); inkStroke(c, 2.4, INK);
    rr(c, -14.5, 36, 13.5, 7, 3); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.2, INK);
    rr(c, 1, 36, 13.5, 7, 3); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.2, INK);

    // 코트 자락
    c.beginPath(); c.moveTo(-18, 2); c.lineTo(-26, 30); c.lineTo(-4, 24); c.lineTo(0, 8); c.closePath();
    c.fillStyle = lg(c, -26, 2, 0, 30, ['#2A3488', '#101340']); c.fill(); inkStroke(c, 2.4, INK);
    c.beginPath(); c.moveTo(18, 2); c.lineTo(26, 30); c.lineTo(4, 24); c.lineTo(0, 8); c.closePath();
    c.fillStyle = lg(c, 26, 2, 0, 30, ['#2A3488', '#101340']); c.fill(); inkStroke(c, 2.4, INK);

    // 몸통(제복 + 금장)
    rr(c, -17, -14, 34, 32, 10); c.fillStyle = lg(c, 0, -14, 0, 18, ['#303C9A', '#141858']); c.fill(); inkStroke(c, 2.8, INK);
    c.strokeStyle = GOLD; c.lineWidth = 3.2; c.beginPath(); c.moveTo(-12, -12); c.lineTo(0, 2); c.lineTo(12, -12); c.stroke();
    c.beginPath(); c.moveTo(0, 2); c.lineTo(0, 16); c.stroke();
    star(c, 0, 6, 6.5, 2.6, 4, 0); c.fillStyle = GOLDH; c.fill(); inkStroke(c, 1.4, INK);
    // 어깨 견갑
    rr(c, -27, -17, 15, 12, 5); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.4, INK);
    rr(c, 12, -17, 15, 12, 5); c.fillStyle = GOLD; c.fill(); inkStroke(c, 2.4, INK);

    // 왼팔 (내림)
    c.save(); c.translate(-22, -8); c.rotate(0.28);
    rr(c, -5, 0, 10, 24, 4); c.fillStyle = '#2A3488'; c.fill(); inkStroke(c, 2.4, INK);
    circle(c, 0, 26, 5.4); c.fillStyle = SKIN; c.fill(); inkStroke(c, 2.2, INK);
    c.restore();
    // 오른팔 (소환 자세 — 위로 뻗음)
    c.save(); c.translate(22, -8); c.rotate(pose === 'raise' ? -2.35 + Math.sin(t2 * 3) * 0.05 : -0.3);
    rr(c, -5, 0, 10, 24, 4); c.fillStyle = '#2A3488'; c.fill(); inkStroke(c, 2.4, INK);
    circle(c, 0, 27, 5.6); c.fillStyle = SKIN; c.fill(); inkStroke(c, 2.2, INK);
    if (pose === 'raise') {
      roundGlow(c, 0, 36, 22, GOLDH, 0.75);
      star(c, 0, 36, 11, 4, 4, t2 * 2); c.fillStyle = WHITE; c.fill();
      glow(c, GOLD, 10); circle(c, 0, 36, 5); c.fillStyle = GOLDH; c.fill(); noGlow(c);
    }
    c.restore();

    // 머리
    var hy = -36 + bob;
    circle(c, 0, hy, 20); c.fillStyle = SKIN; c.fill(); inkStroke(c, 2.8, INK);
    c.fillStyle = hexA('#F0B890', 0.5); c.beginPath(); c.ellipse(0, hy + 12, 13, 6, 0, 0, Math.PI); c.fill();
    // 머리카락 (남청 흑발, 청록 하이라이트)
    spikyHair(c, 0, hy - 6, 20, '#2E2E86', '#0C0B28', 21, 11);
    // 앞머리 가닥
    c.beginPath(); c.moveTo(-18, hy - 4); c.lineTo(-8, hy + 8); c.lineTo(-4, hy - 6); c.lineTo(2, hy + 9); c.lineTo(8, hy - 6); c.lineTo(14, hy + 7); c.lineTo(19, hy - 5); c.closePath();
    c.fillStyle = '#23236E'; c.fill(); inkStroke(c, 2, INK);
    c.strokeStyle = hexA(CYAN, 0.7); c.lineWidth = 2; c.beginPath(); c.moveTo(-9, hy - 15); c.quadraticCurveTo(0, hy - 22, 10, hy - 14); c.stroke();
    // 금빛 머리띠 + 보석
    c.strokeStyle = GOLD; c.lineWidth = 3.6; c.beginPath(); c.moveTo(-19, hy - 4); c.quadraticCurveTo(0, hy - 10, 19, hy - 4); c.stroke();
    poly(c, [[0, hy - 12], [5, hy - 8], [0, hy - 4], [-5, hy - 8]]); c.fillStyle = CYAN; c.fill(); inkStroke(c, 1.6, INK);
    // 눈 (금안)
    eye(c, -7.6, hy + 2, 5.2, 6.4, '#FFF07A', { iris2: '#D98A12', angry: true });
    eye(c, 7.6, hy + 2, 5.2, 6.4, '#FFF07A', { iris2: '#D98A12', angry: true });
    // 자신만만한 미소
    c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, hy + 12); c.quadraticCurveTo(0, hy + 15.5, 6, hy + 11.5); c.stroke();
    c.restore();
  }

  function drawMentor(c, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var t2 = t || 0, bob = Math.sin(t2 * 1.8) * 2.4;
    c.save(); c.translate(x, y); c.scale(s, s);
    // 아래 광휘
    roundGlow(c, 0, 34 + bob, 56, GOLDH, 0.4);
    // 스테인드글라스 날개 (좌우 3깃씩)
    var wingCols = [CRIMSON, AMBER, GOLD, TEAL, CYAN, VIOLET];
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 3; i++) {
        var ang = side * (0.35 + i * 0.32) + Math.sin(t2 * 1.6 + i) * 0.05;
        c.save(); c.translate(side * 12, -6); c.rotate(ang);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(side * 34, -14 - i * 4, side * 62, -4 + i * 6); c.quadraticCurveTo(side * 40, 12 + i * 4, 0, 12); c.closePath();
        c.fillStyle = lg(c, 0, 0, side * 62, 0, [hexA(GOLD, 0.9), hexA(wingCols[(i + (side > 0 ? 0 : 3)) % 6], 0.72)]);
        c.fill(); inkStroke(c, 2, INK);
        c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.2; c.beginPath(); c.moveTo(side * 8, 4); c.lineTo(side * 50, -2 + i * 6); c.stroke();
        c.restore();
      }
    }
    // 황금 후광
    c.save(); c.translate(0, -42 + bob); c.strokeStyle = GOLD; c.lineWidth = 3; glow(c, GOLD, 14);
    c.beginPath(); c.ellipse(0, 0, 30, 9, 0, 0, TAU); c.stroke(); noGlow(c);
    for (var k = 0; k < 8; k++) { var a = k / 8 * TAU + t2 * 0.4; sparkle(c, Math.cos(a) * 30, Math.sin(a) * 9, 3.4, a, GOLDH, 0.8); }
    c.restore();
    // 긴 금발
    c.beginPath(); c.moveTo(-22, -20 + bob); c.quadraticCurveTo(-34, 14, -20, 40); c.quadraticCurveTo(-8, 24, 0, 20); c.quadraticCurveTo(8, 24, 20, 40); c.quadraticCurveTo(34, 14, 22, -20 + bob); c.closePath();
    c.fillStyle = lg(c, 0, -30, 0, 40, ['#FFF0B0', '#E8B23C']); c.fill(); inkStroke(c, 2.4, INK);
    // 로브
    c.beginPath(); c.moveTo(-18, -6); c.quadraticCurveTo(-26, 18, -22, 36); c.lineTo(22, 36); c.quadraticCurveTo(26, 18, 18, -6); c.closePath();
    c.fillStyle = lg(c, 0, -6, 0, 36, ['#FFFDF0', '#FFE9A8', '#D8A83C']); c.fill(); inkStroke(c, 2.4, INK);
    c.strokeStyle = CYAN; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(0, 12, 14, 4); c.stroke();
    star(c, 0, 16, 7, 2.8, 4, 0); c.fillStyle = CYAN; c.fill(); inkStroke(c, 1.4, INK);
    // 얼굴
    var hy = -22 + bob;
    circle(c, 0, hy, 19); c.fillStyle = '#FFF0DC'; c.fill(); inkStroke(c, 2.6, INK);
    c.beginPath(); c.moveTo(-19, hy - 2); c.lineTo(-10, hy + 9); c.lineTo(-4, hy - 8); c.lineTo(2, hy + 10); c.lineTo(8, hy - 8); c.lineTo(15, hy + 8); c.lineTo(19, hy - 2); c.closePath();
    c.fillStyle = '#FFE28A'; c.fill(); inkStroke(c, 2, INK);
    // 감은 눈 (자애)
    c.strokeStyle = INK; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath(); c.arc(-7.5, hy + 3, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.beginPath(); c.arc(7.5, hy + 3, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.beginPath(); c.arc(0, hy + 8, 3.2, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  차원 보스 4종 — 머리(초상화 공용) + 전신
  // ---------------------------------------------------------------------------
  function drawBossHead(c, idx, t, opts) {
    opts = opts || {};
    var t2 = t || 0;
    if (idx === 0) {
      var col = BOSSES[0].colors;
      // 황혼 뿔
      c.save(); glow(c, col.trim, 8);
      [-1, 1].forEach(function (sd) {
        c.beginPath(); c.moveTo(sd * 13, -14); c.quadraticCurveTo(sd * 38, -30, sd * 48, -66); c.quadraticCurveTo(sd * 26, -46, sd * 5, -22); c.closePath();
        c.fillStyle = lg(c, sd * 13, -14, sd * 48, -66, ['#FFE9A8', col.trim, '#A85A1A']); c.fill(); inkStroke(c, 2.6, INK);
      });
      c.restore();
      // 투구
      circle(c, 0, 0, 25); c.fillStyle = lg(c, 0, -25, 0, 25, [col.armor, col.armor2]); c.fill(); inkStroke(c, 2.8, INK);
      // 눈썹 장식
      c.beginPath(); c.moveTo(-25, -5); c.lineTo(0, -16); c.lineTo(25, -5); c.lineTo(22, 1); c.lineTo(0, -8); c.lineTo(-22, 1); c.closePath();
      c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.2, INK);
      // 바이저 틈
      rr(c, -20, 1, 40, 12, 5); c.fillStyle = '#0A0618'; c.fill(); inkStroke(c, 2.2, INK);
      glow(c, col.eye, 12);
      [-8, 8].forEach(function (ex) {
        c.beginPath(); c.moveTo(ex - 6, 8); c.lineTo(ex + 5, 4.5); c.lineTo(ex + 4, 10.5); c.lineTo(ex - 4, 10.5); c.closePath(); c.fillStyle = col.eye; c.fill();
      });
      noGlow(c);
      // 턱 가리개
      c.beginPath(); c.moveTo(-20, 13); c.lineTo(0, 28); c.lineTo(20, 13); c.lineTo(15, 27); c.lineTo(0, 36); c.lineTo(-15, 27); c.closePath();
      c.fillStyle = col.armor2; c.fill(); inkStroke(c, 2.4, INK);
      // 이마 보석
      poly(c, [[0, -25], [6.5, -17], [0, -9], [-6.5, -17]]); c.fillStyle = col.eye; c.fill(); inkStroke(c, 1.8, INK);
    } else if (idx === 1) {
      var c1 = BOSSES[1].colors;
      // 얼음 왕관 가시
      c.save(); glow(c, c1.trim, 8);
      for (var i = -2; i <= 2; i++) {
        var hh = 46 - Math.abs(i) * 12, bx = i * 10;
        c.beginPath(); c.moveTo(bx - 7, -16); c.lineTo(bx + (i === 0 ? 0 : i * 2), -16 - hh); c.lineTo(bx + 7, -16); c.closePath();
        c.fillStyle = lg(c, bx, -16, bx, -16 - hh, ['#FFFFFF', c1.trim, '#3E8EC8']); c.fill(); inkStroke(c, 2.2, INK);
      }
      c.restore();
      // 얼굴
      circle(c, 0, 2, 23); c.fillStyle = lg(c, 0, -20, 0, 26, ['#E8F8FF', c1.skin, '#8EC8E4']); c.fill(); inkStroke(c, 2.8, INK);
      // 이마
      c.beginPath(); c.moveTo(-23, -6); c.lineTo(0, -20); c.lineTo(23, -6); c.lineTo(20, 0); c.lineTo(0, -11); c.lineTo(-20, 0); c.closePath(); c.fillStyle = c1.armor; c.fill(); inkStroke(c, 2, INK);
      // 눈
      glow(c, c1.eye, 12);
      [-9.5, 9.5].forEach(function (ex) {
        c.beginPath(); c.moveTo(ex - 6.5, -1); c.lineTo(ex + 6, -5); c.lineTo(ex + 5, 3); c.lineTo(ex - 5, 3); c.closePath(); c.fillStyle = c1.eye; c.fill(); inkStroke(c, 1.5, INK);
      });
      noGlow(c);
      // 콧대
      c.strokeStyle = hexA(INK, 0.5); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 2); c.lineTo(-2, 9); c.lineTo(3, 9); c.stroke();
      // 얼음 수염(고드름)
      var beard = [[-18, 12, 10, 22], [-9, 16, 10, 30], [0, 18, 12, 38], [9, 16, 10, 30], [18, 12, 10, 22]];
      beard.forEach(function (b) {
        c.beginPath(); c.moveTo(b[0] - b[2] / 2, b[1]); c.lineTo(b[0] + b[2] / 2, b[1]); c.lineTo(b[0], b[1] + b[3]); c.closePath();
        c.fillStyle = lg(c, b[0], b[1], b[0], b[1] + b[3], ['#FFFFFF', c1.trim, '#58A8D8']); c.fill(); inkStroke(c, 2, INK);
      });
    } else if (idx === 2) {
      var c2 = BOSSES[2].colors;
      // 흑요석 뿔
      [-1, 1].forEach(function (sd) {
        c.beginPath(); c.moveTo(sd * 12, -16); c.quadraticCurveTo(sd * 40, -30, sd * 42, -66); c.quadraticCurveTo(sd * 30, -42, sd * 6, -24); c.closePath();
        c.fillStyle = lg(c, sd * 12, -16, sd * 42, -66, ['#5A1A12', '#1A0606']); c.fill(); inkStroke(c, 2.6, INK);
        c.strokeStyle = hexA(c2.trim, 0.9); c.lineWidth = 2; glow(c, c2.trim, 8);
        c.beginPath(); c.moveTo(sd * 15, -22); c.quadraticCurveTo(sd * 32, -36, sd * 38, -56); c.stroke(); noGlow(c);
      });
      // 머리
      circle(c, 0, 2, 24); c.fillStyle = lg(c, 0, -22, 0, 26, [c2.skin, '#8A1E12', '#3A0A08']); c.fill(); inkStroke(c, 2.8, INK);
      // 이마 화염 문양
      c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(7, -12, 3, -4); c.quadraticCurveTo(0, -8, -3, -4); c.quadraticCurveTo(-7, -12, 0, -20); c.closePath(); c.fillStyle = c2.trim; c.fill(); glow(c, c2.trim, 8); c.fill(); noGlow(c);
      // 눈
      glow(c, c2.eye, 12);
      [-10, 10].forEach(function (ex) {
        c.beginPath(); c.moveTo(ex - 7, -1); c.lineTo(ex + 6, -6); c.lineTo(ex + 5, 2.5); c.lineTo(ex - 5, 2.5); c.closePath(); c.fillStyle = c2.eye; c.fill(); inkStroke(c, 1.5, INK);
        c.fillStyle = '#5A0A08'; c.beginPath(); c.ellipse(ex, -0.5, 1.5, 2.8, 0, 0, TAU); c.fill();
      });
      noGlow(c);
      // 찢어진 입 + 이빨
      c.beginPath(); c.moveTo(-15, 11); c.lineTo(-9, 8); c.lineTo(-4, 12); c.lineTo(1, 8); c.lineTo(6, 12); c.lineTo(11, 8); c.lineTo(15, 11); c.lineTo(10, 18); c.lineTo(0, 20); c.lineTo(-10, 18); c.closePath();
      c.fillStyle = '#1A0606'; c.fill(); inkStroke(c, 1.8, INK);
      c.fillStyle = '#FFF6D0';
      for (var ti = -2; ti <= 2; ti++) { c.beginPath(); c.moveTo(ti * 5 - 2, 11); c.lineTo(ti * 5 + 2, 11); c.lineTo(ti * 5, 16); c.closePath(); c.fill(); }
    } else {
      var c3 = BOSSES[3].colors;
      // 은보라 장발
      c.beginPath(); c.moveTo(-22, -10); c.quadraticCurveTo(-40, 20, -26, 50); c.quadraticCurveTo(-14, 30, 0, 24); c.quadraticCurveTo(14, 30, 26, 50); c.quadraticCurveTo(40, 20, 22, -10); c.closePath();
      c.fillStyle = lg(c, 0, -20, 0, 50, ['#F0E8FF', '#B8A0F0', '#5A48B0']); c.fill(); inkStroke(c, 2.4, INK);
      // 얼굴
      circle(c, 0, 2, 22); c.fillStyle = lg(c, 0, -20, 0, 24, ['#F4ECFF', c3.skin, '#B8A0F0']); c.fill(); inkStroke(c, 2.8, INK);
      // 앞머리
      c.beginPath(); c.moveTo(-22, -2); c.lineTo(-12, 8); c.lineTo(-6, -8); c.lineTo(0, 9); c.lineTo(7, -8); c.lineTo(13, 8); c.lineTo(22, -2); c.closePath();
      c.fillStyle = '#D8C8FF'; c.fill(); inkStroke(c, 2, INK);
      // 진홍 눈
      glow(c, c3.eye, 10);
      [-8, 8].forEach(function (ex) {
        c.beginPath(); c.moveTo(ex - 6, 0); c.lineTo(ex + 5, -3); c.lineTo(ex + 4, 4); c.lineTo(ex - 4, 4); c.closePath(); c.fillStyle = c3.eye; c.fill(); inkStroke(c, 1.5, INK);
        c.fillStyle = '#2A0614'; c.beginPath(); c.ellipse(ex, 0.8, 1.3, 2.6, 0, 0, TAU); c.fill();
      });
      noGlow(c);
      // 비웃는 입
      c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, 12); c.quadraticCurveTo(1, 15, 8, 10); c.stroke();
      // 황금 왕관
      c.save(); glow(c, GOLD, 10);
      c.beginPath(); c.moveTo(-24, -16); c.lineTo(-26, -40); c.lineTo(-14, -28); c.lineTo(-9, -46); c.lineTo(0, -30); c.lineTo(9, -48); c.lineTo(14, -28); c.lineTo(26, -42); c.lineTo(24, -16); c.closePath();
      c.fillStyle = lg(c, 0, -48, 0, -16, ['#FFF4B0', GOLD, GOLD2]); c.fill(); inkStroke(c, 2.4, INK);
      noGlow(c);
      poly(c, [[0, -34], [5, -27], [0, -20], [-5, -27]]); c.fillStyle = c3.eye; c.fill(); inkStroke(c, 1.4, INK);
      [-16, 16].forEach(function (cx) { circle(c, cx, -26, 2.6); c.fillStyle = CYAN; c.fill(); inkStroke(c, 1, INK); });
      c.restore();
    }
  }

  function drawBoss(c, bossIdx, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var b = BOSSES[bossIdx] || BOSSES[0], col = b.colors;
    var t2 = (t || 0), bob = Math.sin(t2 * 2) * 2.6;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.hurt > 0) c.translate(Math.sin(t2 * 80) * 3.5, 0);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    c.fillStyle = 'rgba(4,3,18,.5)'; c.beginPath(); c.ellipse(0, 92, 64, 14, 0, 0, TAU); c.fill();
    // 기 오라
    auraFlames(c, 0, 80 + bob, 118, 150, t2, col.aura, col.aura2, opts.rage ? 12 : 9);

    if (bossIdx === 0) {
      // 다리
      rr(c, -44, 46, 34, 44, 8); c.fillStyle = lg(c, 0, 46, 0, 90, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      rr(c, 10, 46, 34, 44, 8); c.fillStyle = lg(c, 0, 46, 0, 90, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      circle(c, -27, 56, 8); c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.2, INK);
      circle(c, 27, 56, 8); c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.2, INK);
      // 몸통
      poly(c, [[-40, -34], [40, -34], [52, 50], [-52, 50]]); c.fillStyle = lg(c, 0, -34, 0, 50, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      // 가슴 룬
      glow(c, col.trim, 12); circle(c, 0, 10, 13); c.strokeStyle = col.trim; c.lineWidth = 3.4; c.stroke();
      star(c, 0, 10, 9, 3.6, 4, t2 * 0.6); c.fillStyle = col.eye; c.fill(); noGlow(c);
      rr(c, -48, 40, 96, 12, 4); c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.4, INK);
      // 어깨 견갑
      rr(c, -82, -44, 46, 38, 11); c.fillStyle = lg(c, -82, -44, -36, -6, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      rr(c, 36, -44, 46, 38, 11); c.fillStyle = lg(c, 82, -44, 36, -6, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = col.trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-74, -36); c.lineTo(-42, -36); c.moveTo(42, -36); c.lineTo(74, -36); c.stroke();
      // 왼팔 주먹
      rr(c, -88, -4, 26, 44, 10); c.fillStyle = col.skin; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, -78, 48, 17); c.fillStyle = lg(c, -90, 36, -66, 60, [col.armor, col.armor2]); c.fill(); inkStroke(c, 2.8, INK);
      // 오른팔 + 거대 도끼
      rr(c, 62, -10, 24, 44, 10); c.fillStyle = col.skin; c.fill(); inkStroke(c, 2.8, INK);
      c.save(); c.translate(76, 34); c.rotate(0.12);
      c.strokeStyle = '#6B4A2A'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 30); c.lineTo(8, -112); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, 30); c.lineTo(4, -112); c.moveTo(4, 30); c.lineTo(12, -112); c.stroke();
      c.beginPath(); c.moveTo(8, -116); c.quadraticCurveTo(70, -108, 82, -58); c.quadraticCurveTo(44, -78, 8, -66); c.closePath();
      c.fillStyle = lg(c, 8, -116, 82, -58, [GOLDH, col.trim, '#B85A1A']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = hexA(WHITE, 0.7); c.lineWidth = 2; c.beginPath(); c.moveTo(16, -106); c.quadraticCurveTo(58, -98, 70, -66); c.stroke();
      c.restore();
      // 머리
      c.save(); c.translate(0, -60 + bob); c.scale(1.12, 1.12); drawBossHead(c, 0, t2, opts); c.restore();
    } else if (bossIdx === 1) {
      // 등 뒤 얼음 결정
      [[-58, -34, -86, -108, 26], [-28, -40, -44, -122, 24], [30, -40, 48, -124, 26], [60, -34, 88, -108, 24]].forEach(function (q) {
        c.beginPath(); c.moveTo(q[0] - q[4] / 2, q[1]); c.lineTo(q[2], q[3]); c.lineTo(q[0] + q[4] / 2, q[1]); c.closePath();
        c.fillStyle = lg(c, q[0], q[1], q[2], q[3], [hexA(WHITE, 0.9), hexA(col.trim, 0.8), hexA('#3E8EC8', 0.85)]); c.fill(); inkStroke(c, 2.6, INK);
      });
      // 다리
      rr(c, -42, 46, 34, 44, 7); c.fillStyle = lg(c, 0, 46, 0, 90, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      rr(c, 8, 46, 34, 44, 7); c.fillStyle = lg(c, 0, 46, 0, 90, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      // 몸통
      poly(c, [[-44, -34], [44, -34], [52, 52], [-52, 52]]); c.fillStyle = lg(c, 0, -34, 0, 52, ['#E8F8FF', col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      c.save(); c.strokeStyle = hexA(WHITE, 0.55); c.lineWidth = 2; c.beginPath(); c.moveTo(-30, -24); c.lineTo(-6, 12); c.lineTo(-20, 44); c.moveTo(26, -26); c.lineTo(10, 8); c.lineTo(30, 42); c.stroke(); c.restore();
      // 가슴 얼음 핵
      glow(c, col.eye, 14); poly(c, [[0, -12], [14, 10], [0, 34], [-14, 10]]); c.fillStyle = rg(c, 0, 8, 1, 0, 10, 24, [WHITE, col.eye, '#2A7AC8']); c.fill(); noGlow(c); inkStroke(c, 2.4, INK);
      // 어깨 icy
      rr(c, -86, -44, 44, 36, 9); c.fillStyle = lg(c, 0, -44, 0, -8, ['#E8F8FF', col.armor]); c.fill(); inkStroke(c, 3, INK);
      rr(c, 42, -44, 44, 36, 9); c.fillStyle = lg(c, 0, -44, 0, -8, ['#E8F8FF', col.armor]); c.fill(); inkStroke(c, 3, INK);
      [[-72, -44, -76, -74, 16], [-50, -44, -46, -70, 14], [50, -44, 46, -70, 14], [72, -44, 76, -74, 16]].forEach(function (q) {
        c.beginPath(); c.moveTo(q[0] - q[4] / 2, q[1]); c.lineTo(q[2], q[3]); c.lineTo(q[0] + q[4] / 2, q[1]); c.closePath(); c.fillStyle = hexA(col.trim, 0.92); c.fill(); inkStroke(c, 2.2, INK);
      });
      // 팔 주먹
      rr(c, -90, -4, 28, 46, 11); c.fillStyle = col.armor; c.fill(); inkStroke(c, 2.8, INK); circle(c, -78, 50, 18); c.fillStyle = lg(c, 0, 32, 0, 68, ['#E8F8FF', col.armor]); c.fill(); inkStroke(c, 2.8, INK);
      rr(c, 62, -4, 28, 46, 11); c.fillStyle = col.armor; c.fill(); inkStroke(c, 2.8, INK); circle(c, 78, 50, 18); c.fillStyle = lg(c, 0, 32, 0, 68, ['#E8F8FF', col.armor]); c.fill(); inkStroke(c, 2.8, INK);
      // 머리
      c.save(); c.translate(0, -60 + bob); c.scale(1.08, 1.08); drawBossHead(c, 1, t2, opts); c.restore();
    } else if (bossIdx === 2) {
      // 마그마 날개
      [-1, 1].forEach(function (sd) {
        c.beginPath(); c.moveTo(sd * 26, -26); c.lineTo(sd * 120, -78); c.lineTo(sd * 96, -18); c.lineTo(sd * 124, 20); c.lineTo(sd * 78, 14); c.lineTo(sd * 52, 44); c.lineTo(sd * 30, 8); c.closePath();
        c.fillStyle = lg(c, sd * 26, -30, sd * 120, 30, ['#FF6A2A', '#8A1E12', '#2A0806']); c.fill(); inkStroke(c, 3, INK);
        c.strokeStyle = hexA(col.trim, 0.85); c.lineWidth = 2.4; glow(c, col.trim, 8);
        c.beginPath(); c.moveTo(sd * 34, -16); c.lineTo(sd * 96, -56); c.moveTo(sd * 44, -4); c.lineTo(sd * 100, 8); c.stroke(); noGlow(c);
      });
      // 다리
      rr(c, -40, 46, 32, 44, 8); c.fillStyle = lg(c, 0, 46, 0, 90, ['#4A140E', '#200606']); c.fill(); inkStroke(c, 3, INK);
      rr(c, 8, 46, 32, 44, 8); c.fillStyle = lg(c, 0, 46, 0, 90, ['#4A140E', '#200606']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = col.trim; c.lineWidth = 2.4; glow(c, col.trim, 8); c.beginPath(); c.moveTo(-30, 54); c.lineTo(-20, 68); c.lineTo(-30, 82); c.moveTo(24, 52); c.lineTo(18, 66); c.lineTo(30, 80); c.stroke(); noGlow(c);
      // 몸통
      poly(c, [[-42, -34], [42, -34], [48, 50], [-48, 50]]); c.fillStyle = lg(c, 0, -34, 0, 50, [col.skin, col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      // 마그마 균열
      c.strokeStyle = col.trim; c.lineWidth = 3; glow(c, col.trim, 12);
      c.beginPath(); c.moveTo(-30, -16); c.lineTo(-14, 0); c.lineTo(-24, 16); c.lineTo(-10, 34); c.moveTo(28, -14); c.lineTo(14, 4); c.lineTo(26, 24); c.lineTo(12, 42); c.stroke(); noGlow(c);
      glow(c, col.eye, 14); circle(c, 0, 12, 11); c.fillStyle = rg(c, -2, 8, 1, 0, 12, 12, [WHITE, col.eye, '#C8401A']); c.fill(); noGlow(c); inkStroke(c, 2.4, INK);
      // 어깨(가시)
      [-1, 1].forEach(function (sd) {
        c.beginPath(); c.moveTo(sd * 38, -34); c.lineTo(sd * 82, -52); c.lineTo(sd * 76, -12); c.lineTo(sd * 50, -2); c.closePath();
        c.fillStyle = lg(c, sd * 38, -52, sd * 80, -6, ['#5A1A12', '#1A0606']); c.fill(); inkStroke(c, 2.8, INK);
        c.beginPath(); c.moveTo(sd * 52, -44); c.lineTo(sd * 66, -70); c.lineTo(sd * 68, -40); c.closePath(); c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.2, INK);
      });
      // 왼팔 발톱
      rr(c, -88, -6, 28, 44, 10); c.fillStyle = col.skin; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, -76, 46, 15); c.fillStyle = col.armor; c.fill(); inkStroke(c, 2.6, INK);
      for (var ci = -1; ci <= 1; ci++) { c.beginPath(); c.moveTo(-76 + ci * 9 - 4, 54); c.lineTo(-76 + ci * 9 + 4, 54); c.lineTo(-76 + ci * 9 + ci * 3, 72); c.closePath(); c.fillStyle = '#FFF0C0'; c.fill(); inkStroke(c, 1.8, INK); }
      // 오른팔 + 화염 대검
      rr(c, 60, -8, 28, 44, 10); c.fillStyle = col.skin; c.fill(); inkStroke(c, 2.8, INK);
      c.save(); c.translate(76, 18); c.rotate(0.16);
      c.beginPath(); c.moveTo(-12, 6); c.lineTo(12, 6); c.lineTo(20, -88); c.lineTo(4, -112); c.lineTo(-10, -92); c.closePath();
      c.fillStyle = lg(c, 0, -112, 0, 6, ['#2A0C0A', '#5A1A12', '#1A0606']); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = col.trim; c.lineWidth = 4; glow(c, col.trim, 14); c.beginPath(); c.moveTo(12, 0); c.lineTo(18, -86); c.lineTo(4, -108); c.stroke(); noGlow(c);
      auraFlames(c, 12, -30, 24, 76, t2 * 1.4, col.aura, col.aura2, 5);
      rr(c, -18, 0, 36, 8, 3); c.fillStyle = col.trim; c.fill(); inkStroke(c, 2.2, INK);
      c.restore();
      // 머리
      c.save(); c.translate(0, -60 + bob); c.scale(1.08, 1.08); drawBossHead(c, 2, t2, opts); c.restore();
    } else {
      // 스테인드글라스 날개 3쌍
      var jewel = [CRIMSON, GOLD, TEAL, CYAN, VIOLET, ROSE, AMBER, COBALT];
      for (var sd = -1; sd <= 1; sd += 2) {
        for (var k = 0; k < 3; k++) {
          var L = [154, 126, 98][k], wdt = [24, 21, 18][k], ang = -(0.26 + k * 0.40);
          c.save(); c.translate(sd * 16, -24); c.scale(sd, 1); c.rotate(ang);
          c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -wdt * 1.35, L, -wdt * 0.25); c.quadraticCurveTo(L * 0.55, wdt * 0.45, 0, wdt * 0.72); c.closePath();
          c.fillStyle = lg(c, 0, 0, L, 0, [hexA(GOLD, 0.95), hexA(jewel[(k + (sd > 0 ? 0 : 3)) % jewel.length], 0.85), hexA(VIOLET, 0.8)]);
          c.fill(); inkStroke(c, 2.6, INK);
          c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.6; c.beginPath(); c.moveTo(8, 2); c.lineTo(L * 0.86, -wdt * 0.12); c.stroke();
          c.fillStyle = hexA(WHITE, 0.8); circle(c, L * 0.82, -wdt * 0.3, 2.8); c.fill();
          c.restore();
        }
      }
      // 로브 하단
      c.beginPath(); c.moveTo(-34, -20); c.lineTo(-66, 92); c.lineTo(66, 92); c.lineTo(34, -20); c.closePath();
      c.fillStyle = lg(c, 0, -20, 0, 92, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = col.trim; c.lineWidth = 3.4; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 88); c.moveTo(-44, 86); c.lineTo(44, 86); c.stroke();
      star(c, 0, 68, 9, 3.6, 4, 0); c.fillStyle = col.trim; c.fill();
      // 상체 갑주
      rr(c, -30, -36, 60, 54, 15); c.fillStyle = lg(c, 0, -36, 0, 18, [col.armor, col.armor2]); c.fill(); inkStroke(c, 3, INK);
      c.strokeStyle = col.trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-22, -28); c.lineTo(0, -8); c.lineTo(22, -28); c.stroke();
      glow(c, col.eye, 12); circle(c, 0, 4, 11); c.strokeStyle = col.trim; c.lineWidth = 2.8; c.stroke();
      star(c, 0, 4, 7.5, 3, 4, t2 * 0.8); c.fillStyle = col.eye; c.fill(); noGlow(c);
      // 어깨
      rr(c, -62, -44, 34, 24, 8); c.fillStyle = col.armor2; c.fill(); inkStroke(c, 2.8, INK); rr(c, -58, -42, 26, 6, 3); c.fillStyle = col.trim; c.fill();
      rr(c, 28, -44, 34, 24, 8); c.fillStyle = col.armor2; c.fill(); inkStroke(c, 2.8, INK); rr(c, 32, -42, 26, 6, 3); c.fillStyle = col.trim; c.fill();
      // 왼팔 소매
      c.beginPath(); c.moveTo(-52, -18); c.lineTo(-74, 40); c.lineTo(-52, 44); c.lineTo(-38, -14); c.closePath(); c.fillStyle = col.armor; c.fill(); inkStroke(c, 2.8, INK);
      circle(c, -66, 48, 9); c.fillStyle = col.skin; c.fill(); inkStroke(c, 2.4, INK);
      // 오른팔 + 왕홀
      c.beginPath(); c.moveTo(52, -18); c.lineTo(72, 34); c.lineTo(50, 40); c.lineTo(38, -14); c.closePath(); c.fillStyle = col.armor; c.fill(); inkStroke(c, 2.8, INK);
      c.save(); c.translate(66, 36); c.rotate(0.08);
      c.strokeStyle = col.trim; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 34); c.lineTo(6, -108); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, 34); c.lineTo(2, -108); c.moveTo(4, 34); c.lineTo(10, -108); c.stroke();
      glow(c, col.aura, 16); circle(c, 6, -118, 15); c.fillStyle = rg(c, 1, -124, 1, 6, -118, 16, [WHITE, col.aura2, col.aura, '#2A1E6E']); c.fill(); noGlow(c); inkStroke(c, 2.6, INK);
      star(c, 6, -118, 10, 3.6, 4, t2); c.fillStyle = hexA(WHITE, 0.9); c.fill();
      c.restore();
      // 머리
      c.save(); c.translate(0, -64 + bob); c.scale(1.1, 1.1); drawBossHead(c, 3, t2, opts); c.restore();
    }
    c.restore();
  }

  function drawBossPortrait(c, bossIdx, x, y, r, t, opts) {
    opts = opts || {}; var b = BOSSES[bossIdx] || BOSSES[0], col = b.colors;
    c.save();
    circle(c, x, y, r); c.clip();
    c.fillStyle = rg(c, x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r * 1.15, [hexA(col.aura, 0.85), col.armor, '#07061A']);
    c.fillRect(x - r, y - r, r * 2, r * 2);
    c.save(); c.globalAlpha = 0.34;
    var jewels = [CRIMSON, AMBER, GOLD, TEAL, CYAN, VIOLET];
    for (var i = 0; i < 12; i++) {
      var a0 = i / 12 * TAU + (t || 0) * 0.08, a1 = (i + 1) / 12 * TAU + (t || 0) * 0.08;
      c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); c.fillStyle = hexA(jewels[i % 6], 0.6); c.fill();
    }
    c.restore();
    var sc = r / 33;
    c.save(); c.translate(x, y + r * 0.2); c.scale(sc, sc); drawBossHead(c, bossIdx, t, opts); c.restore();
    c.strokeStyle = col.trim || GOLD; c.lineWidth = Math.max(2, r * 0.085); circle(c, x, y, r * 0.93); c.stroke();
    c.strokeStyle = INK; c.lineWidth = Math.max(2.2, r * 0.075); circle(c, x, y, r); c.stroke();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  차원 마족 12종
  // ---------------------------------------------------------------------------
  function drawEnemy(c, enemyId, x, y, s, t, opts) {
    opts = opts || {}; s = s || 1;
    var e = ENEMY_MAP[enemyId] || ENEMIES[0], col = e.colors;
    var t2 = (t || 0) + (opts.seed || 0) * 1.3, bob = Math.sin(t2 * 3.4) * 1.4;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (opts.hurt > 0) c.translate(Math.sin(t2 * 70) * 1.8, 0);
    if (opts.alpha != null) c.globalAlpha = opts.alpha;
    if (e.kind !== 'wraith') { c.fillStyle = 'rgba(5,3,18,.45)'; c.beginPath(); c.ellipse(0, 17, 12, 3.8, 0, 0, TAU); c.fill(); }
    else roundGlow(c, 0, 4, 26, col.accent, 0.35);

    if (e.kind === 'imp') {
      // 작은 임프: 뿔·큰 귀·발톱
      c.beginPath(); c.moveTo(-11, -9); c.lineTo(-20, -15); c.lineTo(-13, -1); c.closePath(); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.7, INK);
      c.beginPath(); c.moveTo(11, -9); c.lineTo(20, -15); c.lineTo(13, -1); c.closePath(); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.7, INK);
      c.beginPath(); c.moveTo(-6, -11); c.lineTo(-8, -19); c.lineTo(-2, -13); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.5, INK);
      c.beginPath(); c.moveTo(6, -11); c.lineTo(8, -19); c.lineTo(2, -13); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.5, INK);
      circle(c, 0, 0 + bob, 11); c.fillStyle = rg(c, -3, -4 + bob, 1, 0, 0 + bob, 12, [col.body, col.body2]); c.fill(); inkStroke(c, 2.2, INK);
      // 발
      rr(c, -8, 8, 6, 8, 2); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.5, INK);
      rr(c, 2, 8, 6, 8, 2); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.5, INK);
      glow(c, col.eye, 6);
      c.fillStyle = col.eye; c.beginPath(); c.ellipse(-4, -1 + bob, 2.6, 3, 0.2, 0, TAU); c.fill(); c.beginPath(); c.ellipse(4, -1 + bob, 2.6, 3, -0.2, 0, TAU); c.fill(); noGlow(c);
      c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-4, 5 + bob); c.lineTo(-1, 3.5 + bob); c.lineTo(1, 5.5 + bob); c.lineTo(4, 3.5 + bob); c.stroke();
    } else if (e.kind === 'brute') {
      // 덩치 큰 전사: 뿔·큰 어깨·몽둥이
      c.beginPath(); c.moveTo(-13, -14); c.lineTo(-24, -26); c.lineTo(-8, -18); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.8, INK);
      c.beginPath(); c.moveTo(13, -14); c.lineTo(24, -26); c.lineTo(8, -18); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.8, INK);
      rr(c, -15, 6, 11, 14, 4); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.9, INK);
      rr(c, 4, 6, 11, 14, 4); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.9, INK);
      rr(c, -13, -8 + bob, 26, 20, 7); c.fillStyle = lg(c, 0, -8, 0, 12, [col.body, col.body2]); c.fill(); inkStroke(c, 2.3, INK);
      rr(c, -18, -10 + bob, 8, 12, 3); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.7, INK);
      rr(c, 10, -10 + bob, 8, 12, 3); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.7, INK);
      circle(c, 0, -11 + bob, 9); c.fillStyle = col.body; c.fill(); inkStroke(c, 2, INK);
      glow(c, col.eye, 6); c.fillStyle = col.eye; c.beginPath(); c.ellipse(-3.4, -12 + bob, 2, 2.4, 0.2, 0, TAU); c.fill(); c.beginPath(); c.ellipse(3.4, -12 + bob, 2, 2.4, -0.2, 0, TAU); c.fill(); noGlow(c);
      c.fillStyle = '#FFF6D0'; c.beginPath(); c.moveTo(-3, -8 + bob); c.lineTo(-1, -5 + bob); c.lineTo(0, -8 + bob); c.moveTo(3, -8 + bob); c.lineTo(1, -5 + bob); c.lineTo(0, -8 + bob); c.fill();
      // 몽둥이
      c.save(); c.translate(16, 0 + bob); c.rotate(0.3 + Math.sin(t2 * 2) * 0.08);
      c.strokeStyle = '#6B4A2A'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 10); c.lineTo(6, -16); c.stroke();
      circle(c, 7, -19, 6.5); c.fillStyle = col.accent; c.fill(); inkStroke(c, 2, INK);
      c.restore();
    } else if (e.kind === 'guard') {
      // 방패병: 투구 + 큰 방패
      c.beginPath(); c.moveTo(-12, -16); c.lineTo(-15, -26); c.lineTo(-6, -18); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.7, INK);
      c.beginPath(); c.moveTo(12, -16); c.lineTo(15, -26); c.lineTo(6, -18); c.closePath(); c.fillStyle = col.accent; c.fill(); inkStroke(c, 1.7, INK);
      rr(c, -14, 8, 12, 12, 4); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.8, INK);
      rr(c, 2, 8, 12, 12, 4); c.fillStyle = col.body2; c.fill(); inkStroke(c, 1.8, INK);
      rr(c, -13, -8 + bob, 26, 20, 8); c.fillStyle = lg(c, 0, -8, 0, 12, [col.body, col.body2]); c.fill(); inkStroke(c, 2.3, INK);
      circle(c, 0, -12 + bob, 9); c.fillStyle = col.body2; c.fill(); inkStroke(c, 2, INK);
      glow(c, col.eye, 6); c.fillStyle = col.eye; c.fillRect(-6, -14 + bob, 4, 2.4); c.fillRect(2, -14 + bob, 4, 2.4); noGlow(c);
      // 방패
      c.save(); c.translate(-2, 4 + bob * 0.4);
      c.beginPath(); c.moveTo(0, -14); c.lineTo(12, -10); c.lineTo(10, 6); c.quadraticCurveTo(5, 13, 0, 16); c.quadraticCurveTo(-5, 13, -10, 6); c.lineTo(-12, -10); c.closePath();
      c.fillStyle = lg(c, 0, -14, 0, 16, [col.body, col.body2]); c.fill(); inkStroke(c, 2.2, INK);
      c.strokeStyle = col.accent; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-9, -8); c.lineTo(9, -8); c.moveTo(0, -12); c.lineTo(0, 12); c.stroke();
      star(c, 0, -1, 4.6, 1.8, 4, 0); c.fillStyle = col.eye; c.fill();
      c.restore();
    } else {
      // 망령: 후드 망토 + 떠다니는 꼬리
      var base = 0 + bob;
      c.beginPath(); c.moveTo(-12, base - 6); c.quadraticCurveTo(-15, base + 8, -8 + Math.sin(t2 * 3) * 2, base + 18); c.quadraticCurveTo(0, base + 12, 8 + Math.sin(t2 * 3 + 1) * 2, base + 18); c.quadraticCurveTo(15, base + 8, 12, base - 6); c.quadraticCurveTo(0, base - 20, -12, base - 6); c.closePath();
      c.fillStyle = lg(c, 0, base - 18, 0, base + 18, [col.body, col.body2]); c.fill(); inkStroke(c, 2.2, INK);
      // 후드 안 어둠
      c.beginPath(); c.ellipse(0, base - 4, 8, 8.5, 0, 0, TAU); c.fillStyle = '#07061A'; c.fill();
      glow(c, col.eye, 8); c.fillStyle = col.eye;
      c.beginPath(); c.ellipse(-3.4, base - 4, 2.3, 3, 0.25, 0, TAU); c.fill(); c.beginPath(); c.ellipse(3.4, base - 4, 2.3, 3, -0.25, 0, TAU); c.fill(); noGlow(c);
      // 떠 있는 손
      c.fillStyle = col.body; circle(c, -13, base + 4 + Math.sin(t2 * 2.5) * 1.5, 3.4); c.fill(); inkStroke(c, 1.4, INK);
      circle(c, 13, base + 4 - Math.sin(t2 * 2.5) * 1.5, 3.4); c.fill(); inkStroke(c, 1.4, INK);
    }
    if (opts.slow > 0) {
      c.strokeStyle = hexA(CYAN, 0.85); c.lineWidth = 1.8; circle(c, 0, 0, 19 + Math.sin(t2 * 6) * 1.2); c.stroke();
      sparkle(c, -12, -10, 3, t2, CYAN, 0.9);
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  4개 차원 전장 배경 (정적 레이어 캐시 + 애니메이션 오버레이) · 차원문
  // ---------------------------------------------------------------------------
  var bgCache = {};
  function clearBgCache() { bgCache = {}; }

  function buildFieldBg(idx) {
    var f = FIELDS[idx] || FIELDS[0];
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), i;
    // 하늘
    c.fillStyle = lg(c, 0, 0, 0, 560, [f.sky[0], f.sky[1], f.sky[2]]);
    c.fillRect(0, 0, W, H);
    // 별
    for (i = 0; i < 64; i++) {
      var sx = hash(i * 3.7 + idx) * W, sy = hash(i * 5.3 + idx * 2) * 330;
      c.globalAlpha = 0.22 + hash(i * 7.1) * 0.6; c.fillStyle = f.star;
      c.beginPath(); c.arc(sx, sy, 0.7 + hash(i * 1.9) * 1.5, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;

    if (idx === 0) {
      // 황혼의 해
      c.fillStyle = rg(c, 286, 150, 4, 286, 150, 96, [hexA('#FFF0B0', 0.95), hexA(f.accent, 0.8), hexA(f.accent, 0)]);
      c.beginPath(); c.arc(286, 150, 96, 0, TAU); c.fill();
      circle(c, 286, 150, 44); c.fillStyle = lg(c, 0, 106, 0, 194, ['#FFF4C0', '#FFB13C']); c.fill();
      // 원경 산맥
      poly(c, [[0, 412], [40, 350], [86, 386], [132, 322], [188, 390], [240, 340], [292, 394], [344, 352], [390, 396], [390, 470], [0, 470]]);
      c.fillStyle = hexA('#2A1650', 0.88); c.fill(); inkStroke(c, 2, hexA(INK, 0.6));
      poly(c, [[0, 440], [58, 392], [120, 432], [192, 398], [262, 438], [330, 404], [390, 436], [390, 480], [0, 480]]);
      c.fillStyle = hexA('#1C0F3A', 0.95); c.fill();
      // 고대 기둥 유적
      [[34, 386, 16, 78], [344, 372, 18, 92], [84, 402, 12, 56]].forEach(function (p) {
        rr(c, p[0], p[1], p[2], p[3], 3); c.fillStyle = lg(c, p[0], 0, p[0] + p[2], 0, ['#5A3E86', '#2A1A4A']); c.fill(); inkStroke(c, 2, INK);
        rr(c, p[0] - 4, p[1] - 6, p[2] + 8, 8, 2); c.fillStyle = '#6A4A9A'; c.fill(); inkStroke(c, 2, INK);
      });
      // 평원 풀숲
      for (i = 0; i < 26; i++) {
        var gx = hash(i * 2.9) * W, gy = 452 + hash(i * 4.3) * 140;
        c.strokeStyle = hexA(i % 2 ? '#7A4AA8' : '#4A2A72', 0.7); c.lineWidth = 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx - 4, gy - 8, gx - 6, gy - 14); c.moveTo(gx, gy); c.quadraticCurveTo(gx + 3, gy - 9, gx + 7, gy - 12); c.stroke();
      }
    } else if (idx === 1) {
      // 오로라
      c.save(); c.globalCompositeOperation = 'lighter';
      for (i = 0; i < 4; i++) {
        var ay = 120 + i * 34;
        c.strokeStyle = hexA(i % 2 ? f.accent2 : f.accent, 0.28); c.lineWidth = 18 - i * 2;
        c.beginPath(); c.moveTo(-20, ay + 30);
        for (var ax = 0; ax <= W + 20; ax += 30) c.lineTo(ax, ay + Math.sin(ax * 0.02 + i * 1.4) * 26);
        c.stroke();
      }
      c.restore();
      // 좌우 빙벽 협곡
      poly(c, [[0, 100], [58, 130], [92, 260], [70, 410], [0, 470]]); c.fillStyle = lg(c, 0, 100, 70, 470, ['#2E5E8E', '#12283E']); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.75));
      poly(c, [[390, 90], [326, 128], [292, 270], [318, 420], [390, 470]]); c.fillStyle = lg(c, 390, 90, 320, 470, ['#2E5E8E', '#12283E']); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.75));
      // 고드름
      for (i = 0; i < 7; i++) {
        var ix = 8 + i * 11, ih = 18 + hash(i * 3.3) * 30;
        c.beginPath(); c.moveTo(ix - 5, 130 + i * 26); c.lineTo(ix + 5, 130 + i * 26); c.lineTo(ix, 130 + i * 26 + ih); c.closePath();
        c.fillStyle = hexA('#D8F4FF', 0.85); c.fill(); inkStroke(c, 1.5, hexA(INK, 0.6));
      }
      for (i = 0; i < 6; i++) {
        var ix2 = 372 - i * 10, ih2 = 18 + hash(i * 5.3 + 2) * 28;
        c.beginPath(); c.moveTo(ix2 - 5, 128 + i * 28); c.lineTo(ix2 + 5, 128 + i * 28); c.lineTo(ix2, 128 + i * 28 + ih2); c.closePath();
        c.fillStyle = hexA('#D8F4FF', 0.85); c.fill(); inkStroke(c, 1.5, hexA(INK, 0.6));
      }
      // 눈언덕
      c.fillStyle = hexA('#BFE4F4', 0.2);
      for (i = 0; i < 9; i++) { c.beginPath(); c.ellipse(hash(i * 3.1) * W, 470 + hash(i * 4.7) * 120, 40 + hash(i * 2.3) * 40, 10, 0, 0, TAU); c.fill(); }
    } else if (idx === 2) {
      // 화산 성문 실루엣
      poly(c, [[0, 460], [0, 150], [54, 120], [70, 250], [96, 250], [96, 460]]); c.fillStyle = lg(c, 0, 120, 0, 460, ['#3A1210', '#1A0808']); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.8));
      poly(c, [[390, 460], [390, 150], [336, 120], [320, 250], [294, 250], [294, 460]]); c.fillStyle = lg(c, 0, 120, 0, 460, ['#3A1210', '#1A0808']); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.8));
      // 성문 아치
      c.beginPath(); c.moveTo(96, 300); c.quadraticCurveTo(195, 170, 294, 300); c.lineTo(294, 460); c.lineTo(96, 460); c.closePath();
      c.fillStyle = lg(c, 0, 180, 0, 460, ['#5A1A12', '#220808']); c.fill(); inkStroke(c, 2.6, hexA(INK, 0.85));
      // 용암 폭포
      c.fillStyle = lg(c, 0, 250, 0, 470, [hexA('#FFF0B0', 0.9), hexA('#FF7A1A', 0.85), hexA('#FF3B1A', 0.6)]);
      c.beginPath(); c.moveTo(178, 286); c.quadraticCurveTo(195, 256, 212, 286); c.lineTo(220, 470); c.lineTo(170, 470); c.closePath(); c.fill();
      // 마그마 균열
      c.strokeStyle = hexA('#FF7A1A', 0.8); c.lineWidth = 3; c.lineCap = 'round'; glow(c, '#FF5A1E', 10);
      [[24, 520, 70, 544, 40, 590], [340, 512, 310, 548, 350, 590], [120, 610, 160, 630, 140, 660]].forEach(function (p) {
        c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.stroke();
      });
      noGlow(c);
      // 불티
      for (i = 0; i < 26; i++) { c.fillStyle = hexA(i % 3 ? '#FFB13C' : '#FFE066', 0.7); c.beginPath(); c.arc(hash(i * 4.1) * W, 200 + hash(i * 6.3) * 360, 1 + hash(i * 2.7) * 2, 0, TAU); c.fill(); }
    } else {
      // 천공 대차원문 — 거대한 황금 아치 + 떠 있는 섬 + 고리 행성
      c.save(); c.globalCompositeOperation = 'lighter';
      c.fillStyle = rg(c, 195, 150, 5, 195, 150, 120, [hexA('#FFF6B0', 0.55), hexA('#8B5CF6', 0.25), hexA('#8B5CF6', 0)]);
      c.beginPath(); c.arc(195, 150, 120, 0, TAU); c.fill(); c.restore();
      // 고리 행성
      circle(c, 96, 116, 26); c.fillStyle = rg(c, 90, 108, 2, 96, 116, 27, ['#FFF6B0', '#C8A8FF', '#4A3AA8']); c.fill(); inkStroke(c, 2, hexA(INK, 0.7));
      c.save(); c.translate(96, 116); c.rotate(-0.4); c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 3.4; c.beginPath(); c.ellipse(0, 0, 44, 11, 0, 0, TAU); c.stroke(); c.restore();
      // 구름 바다
      for (i = 0; i < 12; i++) {
        c.fillStyle = hexA(i % 2 ? '#6A5AE0' : '#4A3AB0', 0.32);
        c.beginPath(); c.ellipse(hash(i * 2.7 + 1) * W, 390 + hash(i * 3.9) * 60, 46 + hash(i * 5.1) * 46, 11 + hash(i * 1.3) * 6, 0, 0, TAU); c.fill();
      }
      // 거대 아치 기둥
      [[0, 120, 44, 380], [346, 120, 44, 380]].forEach(function (p) {
        rr(c, p[0], p[1], p[2], p[3], 8); c.fillStyle = lg(c, p[0], 0, p[0] + p[2], 0, ['#3A2E8E', '#181040']); c.fill(); inkStroke(c, 2.4, INK);
        c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 3; c.beginPath(); c.moveTo(p[0] + 8, p[1] + 16); c.lineTo(p[0] + 8, p[1] + p[3] - 16); c.stroke();
        star(c, p[0] + p[2] / 2, p[1] + 30, 9, 3.4, 4, 0); c.fillStyle = GOLD; c.fill();
      });
      // 떠 있는 섬
      [[64, 300, 40], [322, 330, 34], [110, 366, 22]].forEach(function (q) {
        c.beginPath(); c.moveTo(q[0] - q[2], q[1]); c.lineTo(q[0] + q[2], q[1]); c.lineTo(q[0] + q[2] * 0.3, q[1] + q[2] * 0.8); c.lineTo(q[0] - q[2] * 0.2, q[1] + q[2] * 1.1); c.closePath();
        c.fillStyle = lg(c, 0, q[1], 0, q[1] + q[2], ['#5A48C0', '#241A5E']); c.fill(); inkStroke(c, 2, hexA(INK, 0.8));
        c.fillStyle = hexA('#8B5CF6', 0.5); c.beginPath(); c.ellipse(q[0], q[1] - 2, q[2], 5, 0, 0, TAU); c.fill();
      });
      // 별가루 빛줄기
      c.save(); c.globalCompositeOperation = 'lighter';
      for (i = 0; i < 8; i++) { c.fillStyle = hexA(i % 2 ? GOLD : CYAN, 0.06); c.beginPath(); c.moveTo(195, 300); c.lineTo(40 + i * 44, 0); c.lineTo(70 + i * 44, 0); c.closePath(); c.fill(); }
      c.restore();
    }

    // 공통: 지면 + 황금 마법진 흔적
    c.fillStyle = lg(c, 0, 448, 0, 800, [hexA(f.ground2, 0.96), f.ground, '#090720']);
    c.fillRect(0, 452, W, 348);
    c.strokeStyle = hexA(f.accent, 0.55); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 452); c.lineTo(W, 452); c.stroke();
    c.strokeStyle = hexA(f.accent2, 0.28); c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, 458); c.lineTo(W, 458); c.stroke();
    // 제단 마법진 (정적)
    c.save(); c.globalAlpha = 0.5;
    c.strokeStyle = hexA(GOLD, 0.75); c.lineWidth = 2.4; c.beginPath(); c.ellipse(FIELD.lordX, FIELD.lordY + 14, 62, 20, 0, 0, TAU); c.stroke();
    c.strokeStyle = hexA(CYAN, 0.5); c.lineWidth = 1.6; c.beginPath(); c.ellipse(FIELD.lordX, FIELD.lordY + 14, 46, 14, 0, 0, TAU); c.stroke();
    c.restore();
    // 가장자리 비네트
    c.fillStyle = rg(c, 195, 380, 190, 195, 380, 470, ['rgba(0,0,0,0)', 'rgba(4,3,18,.72)']);
    c.fillRect(0, 0, W, H);
    return cv;
  }

  function drawPortal(c, x, y, r, t, f) {
    f = f || FIELDS[0]; var t2 = t || 0;
    c.save(); c.translate(x, y);
    roundGlow(c, 0, 0, r * 1.75, f.accent, 0.42);
    // 소용돌이 고리
    for (var k = 0; k < 3; k++) {
      c.save(); c.rotate(t2 * (0.55 + k * 0.25) * (k % 2 ? -1 : 1));
      c.strokeStyle = hexA(k % 2 ? f.accent2 : f.accent, 0.8); c.lineWidth = Math.max(2, r * 0.075);
      c.beginPath(); c.ellipse(0, 0, r * (0.94 - k * 0.17), r * (0.62 - k * 0.11), 0, 0, TAU); c.stroke(); c.restore();
    }
    // 소용돌이 원반
    circle(c, 0, 0, r * 0.84);
    c.fillStyle = rg(c, 0, 0, 1, 0, 0, r * 0.86, [hexA(WHITE, 0.9), hexA(f.accent2, 0.7), hexA('#0B0A2E', 0.95), '#05040F']); c.fill();
    // 나선 팔
    c.save(); c.globalCompositeOperation = 'lighter';
    for (var a = 0; a < 3; a++) {
      c.strokeStyle = hexA(WHITE, 0.55); c.lineWidth = 2.2; c.beginPath();
      for (var s = 0; s <= 24; s++) {
        var th = a * TAU / 3 + s * 0.24 + t2 * 1.3, rr0 = s / 24 * r * 0.78;
        var px = Math.cos(th) * rr0, py = Math.sin(th) * rr0 * 0.82;
        if (s === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    }
    c.restore();
    // 테두리
    c.strokeStyle = GOLD; c.lineWidth = Math.max(2.4, r * 0.1); circle(c, 0, 0, r); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2.2; circle(c, 0, 0, r + 2.4); c.stroke();
    c.restore();
  }

  function drawFieldBg(c, fieldIdx, t, opts) {
    var f = FIELDS[fieldIdx] || FIELDS[0];
    if (!bgCache[fieldIdx]) bgCache[fieldIdx] = buildFieldBg(fieldIdx);
    var t2 = t || 0, i;
    c.save();
    c.drawImage(bgCache[fieldIdx], 0, 0);
    // 장면별 애니메이션
    if (fieldIdx === 1) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (i = 0; i < 3; i++) {
        c.strokeStyle = hexA(i % 2 ? f.accent2 : f.accent, 0.16); c.lineWidth = 14;
        c.beginPath(); c.moveTo(-20, 140 + i * 36);
        for (var ax = 0; ax <= W + 20; ax += 30) c.lineTo(ax, 140 + i * 36 + Math.sin(ax * 0.02 + t2 * 0.8 + i * 1.4) * 24);
        c.stroke();
      }
      c.restore();
    } else if (fieldIdx === 2) {
      roundGlow(c, 195, 470, 200, '#FF5A1E', 0.16 + 0.06 * Math.sin(t2 * 2.2));
      roundGlow(c, 195, 300, 70, '#FFB13C', 0.18 + 0.08 * Math.sin(t2 * 3.1));
    } else if (fieldIdx === 3) {
      c.save(); c.globalCompositeOperation = 'lighter';
      c.strokeStyle = hexA(GOLD, 0.14); c.lineWidth = 2;
      for (i = 0; i < 5; i++) {
        var bx = 60 + i * 68 + Math.sin(t2 * 0.5 + i) * 12;
        c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx + Math.sin(t2 * 0.3 + i) * 20, 440); c.stroke();
      }
      c.restore();
    }
    // 차원문 포탈
    drawPortal(c, FIELD.portalX, FIELD.portalY, FIELD.portalR, t2, f);
    // 떠도는 빛가루
    c.save(); c.globalCompositeOperation = 'lighter';
    for (i = 0; i < 22; i++) {
      var sp = 12 + hash(i * 3.1) * 26;
      var yy = ((hash(i * 7.3) * 640 + 640 - (t2 * sp) % 640) % 640) + 112;
      var xx = 12 + hash(i * 5.9) * 366 + Math.sin(t2 * 1.3 + i) * 14;
      var rr0 = 1.2 + hash(i * 2.2) * 2.3;
      c.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(t2 * 1.7 + i)); c.fillStyle = f.star;
      c.beginPath(); c.arc(xx, yy, rr0, 0, TAU); c.fill();
    }
    c.restore();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  타이틀 · 허브 · 영웅 도감 카드
  // ---------------------------------------------------------------------------
  function drawTitleScene(c, t) {
    var t2 = t || 0, i;
    c.save();
    c.fillStyle = lg(c, 0, 0, 0, H, ['#070622', '#171048', '#3A1E7E', '#0A0824']);
    c.fillRect(0, 0, W, H);
    for (i = 0; i < 80; i++) {
      c.globalAlpha = 0.25 + hash(i * 7.1) * 0.6; c.fillStyle = i % 3 ? '#FFF6B0' : '#8FE8FF';
      c.beginPath(); c.arc(hash(i * 3.7) * W, hash(i * 5.3) * 400, 0.7 + hash(i * 1.9) * 1.6, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
    // 빛줄기
    c.save(); c.globalCompositeOperation = 'lighter';
    for (i = 0; i < 10; i++) {
      var bx = 24 + i * 38 + Math.sin(t2 * 0.4 + i) * 8;
      c.fillStyle = hexA(i % 2 ? CYAN : VIOLET, 0.07);
      c.beginPath(); c.moveTo(195, 300); c.lineTo(bx - 14, 0); c.lineTo(bx + 14, 0); c.closePath(); c.fill();
    }
    c.restore();
    // 스테인드글라스 장미창 + 황금 마법진
    drawStainedGlass(c, 195, 284, 110, t2, null, { alpha: 0.94 });
    drawMagicCircle(c, 195, 284, 150, t2, GOLD, { alpha: 0.5, spin: 0.55, runes: 32 });
    drawMagicCircle(c, 195, 512, 122, -t2, CYAN, { alpha: 0.4, spin: 0.75, runes: 24 });
    speedLines(c, 195, 300, 150, 330, 28, GOLDH, 0.22, t2 * 2.5);
    // 주인공 소환군주
    drawHero(c, 195, 484, 1.58, t2, { pose: 'raise' });
    // 좌우 영웅 4클래스
    drawUnit(c, 0, 66, 560, 0.95, t2, { seed: 1 });
    drawUnit(c, 1, 320, 566, 0.95, t2, { seed: 2 });
    drawUnit(c, 2, 108, 590, 0.9, t2, { seed: 3 });
    drawUnit(c, 3, 286, 592, 0.9, t2, { seed: 4 });
    // 비네트
    c.fillStyle = rg(c, 195, 400, 210, 195, 400, 475, ['rgba(0,0,0,0)', 'rgba(4,3,18,.78)']);
    c.fillRect(0, 0, W, H);
    c.restore();
  }

  function drawHubScene(c, w, h, t) {
    w = w || 284; h = h || 168; var t2 = t || 0, i;
    c.save();
    rr(c, 0, 0, w, h, 10); c.clip();
    c.fillStyle = lg(c, 0, 0, 0, h, ['#120C3A', '#2A1A6E', '#5A2A8E']); c.fillRect(0, 0, w, h);
    for (i = 0; i < 24; i++) { c.globalAlpha = 0.3 + hash(i * 5.1) * 0.5; c.fillStyle = i % 2 ? GOLDH : CYAN; c.beginPath(); c.arc(hash(i * 3.3) * w, hash(i * 4.1) * h * 0.7, 0.8 + hash(i * 1.7) * 1.2, 0, TAU); c.fill(); }
    c.globalAlpha = 1;
    drawStainedGlass(c, w * 0.5, h * 0.5, 46, t2, null, { alpha: 0.72 });
    drawMagicCircle(c, w * 0.5, h * 0.8, 62, t2, GOLD, { alpha: 0.5, spin: 0.7 });
    drawHero(c, w * 0.5, h * 0.62, 0.56, t2, { pose: 'raise' });
    for (i = 0; i < 4; i++) drawSummonIcon(c, i, 20 + i * 20, 22 + (i % 2) * 9, 11, t2);
    drawPortal(c, w - 36, 36, 19, t2, FIELDS[3]);
    c.fillStyle = rg(c, w / 2, h / 2, 50, w / 2, h / 2, Math.max(w, h) * 0.7, ['rgba(0,0,0,0)', 'rgba(4,3,18,.6)']);
    c.fillRect(0, 0, w, h);
    c.restore();
  }

  function drawHeroCard(c, heroIdx, x, y, w, h, t, opts) {
    opts = opts || {};
    var hero = HEROES[heroIdx] || HEROES[0], el = ELEMENTS[hero.elementIdx], t2 = t || 0, i;
    c.save(); c.translate(x, y);
    c.save(); rr(c, 0, 0, w, h, 7); c.clip();
    c.fillStyle = lg(c, 0, 0, w, h, [el.deep, '#0B0A24']); c.fillRect(0, 0, w, h);
    c.save(); c.globalCompositeOperation = 'lighter';
    for (i = 0; i < 12; i++) {
      var a = i / 12 * TAU + 0.2, cxx = w * 0.3, cyy = h * 0.54;
      c.fillStyle = hexA(i % 2 ? el.color : el.color2, 0.09);
      c.beginPath(); c.moveTo(cxx, cyy); c.lineTo(cxx + Math.cos(a) * w, cyy + Math.sin(a) * w); c.lineTo(cxx + Math.cos(a + 0.22) * w, cyy + Math.sin(a + 0.22) * w); c.closePath(); c.fill();
    }
    c.restore();
    drawStainedGlass(c, w * 0.86, h * 0.16, h * 0.42, t2, null, { alpha: 0.42 });
    if (hero.cls === 3 || hero.cls >= 0) {
      // 미니 영웅
      c.save(); c.globalAlpha = opts.locked ? 0.55 : 1;
      drawUnit(c, hero.cls, w * 0.74, h * 0.6, h / 84, t2, { aura: true, seed: hero.no });
      c.restore();
    }
    drawSummonIcon(c, hero.cls, w * 0.28, h * 0.54, h * 0.33, t2, { alpha: opts.locked ? 0.6 : 1 });
    c.restore();
    // 테두리
    rr(c, 1.5, 1.5, w - 3, h - 3, 7);
    c.strokeStyle = opts.locked ? '#5A5470' : el.color2; c.lineWidth = 2; c.stroke();
    if (opts.locked) {
      c.fillStyle = 'rgba(6,4,20,.5)'; rr(c, 0, 0, w, h, 7); c.fill();
      c.save(); c.translate(w / 2, h / 2);
      c.fillStyle = GOLD; rr(c, -7, -2, 14, 12, 3); c.fill(); inkStroke(c, 1.6, INK);
      c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.arc(0, -2, 5.5, Math.PI, 0); c.stroke();
      c.restore();
    } else {
      sparkle(c, w - 9, 9, 3.6, t2 * 1.2, GOLDH, 0.85);
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  전투 FX 드로잉 — 화살·서리구·참격·서리폭발·성광방패·번개·버스트
  // ---------------------------------------------------------------------------
  function drawProjectile(c, kind, x, y, ang, t, color) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    if (kind === 'frost') {
      roundGlow(c, 0, 0, 16, color || CYAN, 0.75);
      circle(c, 0, 0, 6.5); c.fillStyle = rg(c, -2, -2, 0.5, 0, 0, 7, [WHITE, color || CYAN, '#2A6AD8']); c.fill(); inkStroke(c, 1.4, INK);
      c.strokeStyle = hexA(WHITE, 0.85); c.lineWidth = 1.6;
      for (var i = 0; i < 3; i++) { c.save(); c.rotate((t || 0) * 4 + i * TAU / 3); c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 12); c.stroke(); c.restore(); }
    } else {
      glow(c, color || CYAN, 8);
      c.strokeStyle = color || CYAN; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-15, 0); c.lineTo(8, 0); c.stroke();
      c.strokeStyle = hexA(WHITE, 0.9); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-12, 0); c.lineTo(6, 0); c.stroke();
      poly(c, [[13, 0], [6, -4], [8, 0], [6, 4]]); c.fillStyle = GOLDH; c.fill();
      noGlow(c);
    }
    c.restore();
  }

  function drawSlashArc(c, x, y, r, ang, p, color) {
    r = r || 36; p = clamp(p == null ? 0.3 : p, 0, 1); ang = ang || 0;
    c.save(); c.translate(x, y); c.rotate(ang);
    c.globalAlpha = clamp(1 - p * 0.85, 0, 1);
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    var sweep = 1.9;
    for (var k = 0; k < 3; k++) {
      c.strokeStyle = k === 0 ? (color || GOLD) : (k === 1 ? GOLDH : WHITE);
      c.lineWidth = Math.max(1.6, (12 - k * 4.2) * (1 - p * 0.4));
      c.beginPath(); c.arc(0, 0, r * (1 - k * 0.1) + p * 8, -sweep / 2 + (p - 0.3) * 0.5, sweep / 2 + (p - 0.3) * 0.5); c.stroke();
    }
    star(c, Math.cos(sweep / 2) * r, Math.sin(sweep / 2) * r, 6 * (1 - p), 2, 4, p * 3); c.fillStyle = WHITE; c.fill();
    c.restore();
  }

  function drawFrostNova(c, x, y, r, p, t, color) {
    p = clamp(p == null ? 0 : p, 0, 1);
    c.save(); c.translate(x, y); c.globalAlpha = clamp(1 - p * 0.9, 0, 1);
    c.strokeStyle = color || '#9FE8FF'; c.lineWidth = Math.max(1.5, 4 * (1 - p));
    circle(c, 0, 0, r * (0.4 + p * 0.6)); c.stroke();
    c.strokeStyle = hexA(WHITE, 0.8); c.lineWidth = 1.6; circle(c, 0, 0, r * (0.25 + p * 0.45)); c.stroke();
    c.fillStyle = hexA(color || '#9FE8FF', 0.15); circle(c, 0, 0, r * (0.4 + p * 0.6)); c.fill();
    var n = 7;
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU + p * 0.8 + (t || 0);
      var d0 = r * (0.3 + p * 0.45), d1 = r * (0.55 + p * 0.55);
      c.save(); c.rotate(a);
      c.beginPath(); c.moveTo(d0, -4); c.lineTo(d1, 0); c.lineTo(d0, 4); c.closePath(); c.fillStyle = hexA('#EAFBFF', 0.85); c.fill();
      c.restore();
    }
    c.restore();
  }

  function drawGuardShield(c, x, y, r, t, color) {
    c.save(); c.translate(x, y); c.globalCompositeOperation = 'lighter';
    var g = rg(c, 0, 0, r * 0.2, 0, 0, r, [hexA(color || GOLD, 0.32), hexA(color || GOLD, 0.1), hexA(color || GOLD, 0)]);
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, Math.PI, TAU); c.lineTo(-r, r * 0.25); c.lineTo(r, r * 0.25); c.closePath(); c.fill();
    c.strokeStyle = color || GOLD; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, Math.PI, TAU); c.stroke();
    c.strokeStyle = hexA(WHITE, 0.85); c.lineWidth = 2; c.beginPath(); c.moveTo(0, -r * 0.62); c.lineTo(0, r * 0.16); c.moveTo(-r * 0.3, -r * 0.3); c.lineTo(r * 0.3, -r * 0.3); c.stroke();
    sparkle(c, Math.sin((t || 0) * 3) * r * 0.5, -r * 0.5, 5, (t || 0), GOLDH, 0.85);
    c.restore();
  }

  function drawLightning(c, x0, y0, x1, y1, seed, tt, color) {
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
    var col = color || CYAN, segs = 6, pts = [[x0, y0]];
    for (var i = 1; i < segs; i++) {
      var t = i / segs, jx = (hash((seed || 0) + i * 3.7 + (tt || 0) * 5) - 0.5) * 22, jy = (hash((seed || 0) + i * 5.1) - 0.5) * 22;
      pts.push([lerp(x0, x1, t) + jx, lerp(y0, y1, t) + jy]);
    }
    pts.push([x1, y1]);
    for (var pass = 0; pass < 2; pass++) {
      c.strokeStyle = pass === 0 ? hexA(col, 0.5) : WHITE; c.lineWidth = pass === 0 ? 8 : 2.4;
      c.beginPath(); pts.forEach(function (p, k) { if (k === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); }); c.stroke();
    }
    c.restore();
  }

  function drawBurstScene(c, t, p) {
    p = clamp(p == null ? 0 : p, 0, 1); var t2 = t || 0, i;
    var cx = 195, cy = 372;
    c.save();
    c.fillStyle = 'rgba(5,4,22,' + (0.52 * Math.sin(Math.PI * p)).toFixed(3) + ')'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    // 방사 빛살
    roundGlow(c, cx, cy, 280, GOLD, 0.46 * (1 - p * 0.6));
    for (i = 0; i < 22; i++) {
      var a = i / 22 * TAU + t2 * 0.9;
      c.fillStyle = hexA(i % 2 ? GOLDH : CYAN, 0.2 * (1 - p * 0.7));
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a - 0.045) * 520, cy + Math.sin(a - 0.045) * 520); c.lineTo(cx + Math.cos(a + 0.045) * 520, cy + Math.sin(a + 0.045) * 520); c.closePath(); c.fill();
    }
    // 거대 마법진
    drawMagicCircle(c, cx, cy, 92 + p * 150, t2 * 2, GOLD, { alpha: 0.95 * (1 - p * 0.5), spin: 2.4, runes: 40, filled: true });
    drawMagicCircle(c, cx, cy, 150 + p * 120, -t2 * 1.6, CYAN, { alpha: 0.8 * (1 - p * 0.6), spin: 1.6, runes: 28 });
    // 스테인드글라스 문장 (가산 합성 해제 — 색을 또렷하게)
    c.save(); c.globalAlpha = clamp(1 - p * 0.8, 0, 1); c.globalCompositeOperation = 'source-over';
    drawStainedGlass(c, cx, cy, 84 + p * 34, t2, null, { alpha: 0.98 });
    c.restore();
    // 충격파 고리
    c.strokeStyle = hexA(WHITE, 0.9 * (1 - p)); c.lineWidth = 6 * (1 - p) + 1.5;
    circle(c, cx, cy, 60 + p * 300); c.stroke();
    c.strokeStyle = hexA(GOLD, 0.8 * (1 - p)); c.lineWidth = 3;
    circle(c, cx, cy, 34 + p * 250); c.stroke();
    speedLines(c, cx, cy, 120, 360, 34, GOLDH, 0.55 * (1 - p * 0.8), t2 * 6);
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  공개 API
  // ---------------------------------------------------------------------------
  var API = {
    W: W, H: H, FONT: FONT, SERIF: SERIF, TAU: TAU,
    ELEMENTS: ELEMENTS, CLASSES: CLASSES, ENEMIES: ENEMIES, FIELDS: FIELDS, BOSSES: BOSSES, UPGRADES: UPGRADES, HEROES: HEROES,
    FIELD: FIELD,
    classById: function (id) { return CLASS_MAP[id] || CLASSES[0]; },
    elementById: function (id) { return ELEMENT_MAP[id] || ELEMENTS[0]; },
    fieldById: function (id) { return FIELD_MAP[id] || FIELDS[0]; },
    bossById: function (id) { return BOSS_MAP[id] || BOSSES[0]; },
    enemyById: function (id) { return ENEMY_MAP[id] || ENEMIES[0]; },
    heroById: function (id) { return HERO_MAP[id] || HEROES[0]; },
    upgradeById: function (id) { return UPGRADE_MAP[id] || UPGRADES[0]; },
    clamp: clamp, lerp: lerp, hash: hash, hexA: hexA,
    drawMagicCircle: drawMagicCircle, drawStainedGlass: drawStainedGlass, drawAura: drawAura,
    drawSummonIcon: drawSummonIcon, drawClassGlyph: drawClassGlyph,
    drawUnit: drawUnit, drawHero: drawHero, drawMentor: drawMentor,
    drawBoss: drawBoss, drawBossPortrait: drawBossPortrait, drawEnemy: drawEnemy,
    drawPortal: drawPortal, drawFieldBg: drawFieldBg, clearBgCache: clearBgCache,
    drawTitleScene: drawTitleScene, drawHubScene: drawHubScene, drawHeroCard: drawHeroCard,
    drawProjectile: drawProjectile, drawSlashArc: drawSlashArc, drawFrostNova: drawFrostNova,
    drawGuardShield: drawGuardShield, drawLightning: drawLightning, drawBurstScene: drawBurstScene
  };
  API.fns = ['drawMagicCircle', 'drawStainedGlass', 'drawAura', 'drawSummonIcon', 'drawClassGlyph', 'drawUnit', 'drawHero', 'drawMentor',
    'drawBoss', 'drawBossPortrait', 'drawEnemy', 'drawPortal', 'drawFieldBg', 'clearBgCache', 'drawTitleScene', 'drawHubScene',
    'drawHeroCard', 'drawProjectile', 'drawSlashArc', 'drawFrostNova', 'drawGuardShield', 'drawLightning', 'drawBurstScene'];
  return API;
})();



  /* ==========================================================================
   *  [025] 소환군주 크로니클 ULTRA v2.0 확장 코드 아트 — V2
   *  「황금 소환진의 여명 — 네 영웅과 다섯 번째 룬의 맹세」
   *   · 소년만화 기(氣) 오라 × 컷 분할 만화 패널 × 황금 마법진·스테인드글라스
   *   · Portraits   — 초상화 11인 × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
   *   · StoryBg     — 10시퀀스 황금 소환진·차원 연대기 배경
   *   · Manga       — 소년만화 컷 분할 패널(컷 테두리 + 장면 10종 + 화자 + 캡션 플레이트 + 의성어 스탬프)
   *   · FX          — 집중선 임팩트 프레임 · 시네마 레터박스 컷인(황금 마법진) · 만화 그레인 · 차원 아트모스
   *   · Scenes      — 타이틀 v2(황금 인장) · 진엔딩 「황금 소환진의 여명」 카드
   *   · PaletteFX   — 필터 6종: none · neon · sepia · mono · ink · abyss
   *  v1.0 모듈(summon-lord-sprites.js)은 그대로 보존(덮어쓰기 금지).
   * ======================================================================== */
  var V2 = (function () {
    'use strict';
    var TAU = Math.PI * 2;
    var INK = '#0B0A1E', NIGHT = '#141033', NIGHT2 = '#1E1750', NIGHT3 = '#2A1E6E';
    var GOLD = '#FFD447', GOLD2 = '#FFB020', GOLDH = '#FFF4B0', WHITE = '#FFFDF0';
    var CYAN = '#4DE8FF', VIOLET = '#8B5CF6', CRIMSON = '#FF3B6B', ROSE = '#FF7AD9', TEAL = '#2FE0C0', AMBER = '#FFA63D', COBALT = '#3B6BFF';
    var PAPER = '#FFF6E0', PAPER2 = '#EAD9B4', SKY = '#BFE6FF';
    var FONT = S.FONT, SERIF = S.SERIF;

    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function hexA(hex, a) {
      hex = String(hex || '#000').replace('#', '');
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      var n = parseInt(hex, 16);
      if (isNaN(n)) return 'rgba(0,0,0,' + a + ')';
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
    function sparkle(c, x, y, r, color, alpha, t) {
      c.save(); c.translate(x, y); c.globalAlpha = alpha == null ? 1 : alpha;
      var sc = 0.8 + Math.sin((t || 0) * 6 + x) * 0.2;
      star(c, 0, 0, r * sc, r * 0.34 * sc, 4, (t || 0) * 0.8); c.fillStyle = color || GOLDH; c.fill();
      c.restore();
    }
    function focusLines(c, cx, cy, r0, r1, n, color, alpha, seed) {
      c.save(); c.strokeStyle = color || INK; c.globalAlpha = alpha == null ? 0.5 : alpha; c.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var a = (i / n) * TAU + (seed || 0) * 0.13, k = 0.8 + ((i * 37 + Math.floor((seed || 0) * 10)) % 7) * 0.07;
        c.lineWidth = 1.2 + (i % 4) * 0.9;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0 * k, cy + Math.sin(a) * r0 * k); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  인물(11인) · 감정 8종 · 시퀀스 메타
    // -------------------------------------------------------------------------
    var WHO = [
      { id: 'luan',     name: '소환군주 루안',            tag: '황금 소환진의 계승자',          col: '#FFD447' },
      { id: 'seris',    name: '안내자 세리스',            tag: '별의 서기관',                 col: '#4DE8FF' },
      { id: 'sword',    name: '홍염 검사 · 카이',          tag: '4속성 영웅 · ⚔️ 홍염',          col: '#FF6B3A' },
      { id: 'archer',   name: '청뢰 궁수 · 리아',          tag: '4속성 영웅 · 🏹 청뢰',          col: '#4DE8FF' },
      { id: 'mage',     name: '빙설 마법사 · 세라',        tag: '4속성 영웅 · ✦ 빙설',          col: '#9FE8FF' },
      { id: 'guard',    name: '성광 수호기사 · 가론',      tag: '4속성 영웅 · 🛡️ 성광',         col: '#FFE066' },
      { id: 'aguirak',  name: '황혼 거신 아귀락',          tag: '제1차원 · 황혼 평원의 대장군',   col: '#FFB020' },
      { id: 'bingark',  name: '서리 거신 빙아르크',        tag: '제2차원 · 서리 협곡의 빙갑 거신', col: '#7FD8FF' },
      { id: 'ignaros',  name: '용암 마신 이그나로스',      tag: '제3차원 · 붉은 용암 성문의 마신', col: '#FF5A2A' },
      { id: 'zenon',    name: '대차원 마왕 제논 아르카',   tag: '제4차원 · 천공 대차원문의 마왕',  col: '#B38BFF' },
      { id: 'narrator', name: '소환군주 연대기',           tag: '황금 소환진이 기록한 문장',      col: '#FFF4B0' }
    ];
    var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
    var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '장쾌', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };
    var EMO_COL = { calm: '#4DE8FF', smile: '#FFE066', laugh: '#FF7AD9', angry: '#FF3B6B', shock: '#B8ECFF', sad: '#7FA8FF', resolve: '#FFD447', tear: '#8FD8FF' };
    var WHO_MAP = {};
    (function () { for (var i = 0; i < WHO.length; i++) WHO_MAP[WHO[i].id] = WHO[i]; })();
    var CLASS_OF = { sword: 0, archer: 1, mage: 2, guard: 3 };
    var BOSS_OF = { aguirak: 0, bingark: 1, ignaros: 2, zenon: 3 };

    var STORY_META = {
      prologue: { pl: 'I',    short: '열리지 않은 소환진',  label: '프롤로그 · 열리지 않은 소환진', ki: 4,   ch: 'DIM 00',          time: '00:00', field: -1, scene: 'gate',     accent: '#FFD447' },
      f0_in:    { pl: 'II',   short: '황혼 평원',           label: '제1차원 · 황혼 평원',         ki: 18,  ch: 'DIM 01 · 황혼',    time: '00:40', field: 0,  scene: 'dusk',     accent: '#FFB020' },
      f0_out:   { pl: 'III',  short: '황혼이 걷힌 자리',     label: '제1차원 · 황혼이 걷힌 자리',   ki: 28,  ch: 'DIM 01',          time: '01:05', field: 0,  scene: 'dusk_win', accent: '#FFD447', bright: true },
      f1_in:    { pl: 'IV',   short: '서리 협곡',           label: '제2차원 · 서리 협곡',         ki: 40,  ch: 'DIM 02 · 서리',    time: '01:30', field: 1,  scene: 'frost',    accent: '#7FD8FF' },
      f1_out:   { pl: 'V',    short: '봄이 들지 않는 협곡',   label: '제2차원 · 봄이 들지 않는 협곡', ki: 52,  ch: 'DIM 02',          time: '01:52', field: 1,  scene: 'frost_win', accent: '#2FE0C0', bright: true },
      f2_in:    { pl: 'VI',   short: '붉은 용암 성문',        label: '제3차원 · 붉은 용암 성문',     ki: 66,  ch: 'DIM 03 · 용암',    time: '02:20', field: 2,  scene: 'lava',     accent: '#FF5A2A' },
      f2_out:   { pl: 'VII',  short: '식어 가는 심장',        label: '제3차원 · 식어 가는 심장',     ki: 78,  ch: 'DIM 03',          time: '02:44', field: 2,  scene: 'lava_win', accent: '#FFC83C', bright: true },
      f3_in:    { pl: 'VIII', short: '천공 대차원문',         label: '제4차원 · 천공 대차원문',     ki: 90,  ch: 'DIM 04 · 천공',    time: '03:10', field: 3,  scene: 'sky',      accent: '#B38BFF' },
      f3_out:   { pl: 'IX',   short: '대차원문 봉인',         label: '제4차원 · 대차원문 봉인',     ki: 100, ch: 'DIM 04',          time: '03:38', field: 3,  scene: 'sky_win',  accent: '#FFD447', bright: true },
      true_end: { pl: 'X',    short: '황금 소환진의 여명',    label: '진엔딩 · 황금 소환진의 여명',  ki: 100, ch: 'RIFT ∞',          time: '05:00', field: 3,  scene: 'dawn',     accent: '#FFD447', bright: true, trueEnd: true }
    };
    var STORY_BG_KEYS = ['prologue', 'f0_in', 'f0_out', 'f1_in', 'f1_out', 'f2_in', 'f2_out', 'f3_in', 'f3_out', 'true_end'];

    var CACHE = {};
    function clearCache() { CACHE = {}; }

    // -------------------------------------------------------------------------
    //  만화 용지 · 그레인 캐시
    // -------------------------------------------------------------------------
    function makePaper(w, h) {
      var k = 'paper_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = Math.max(1, w | 0); cv.height = Math.max(1, h | 0);
      var c = cv.getContext('2d');
      c.fillStyle = lg(c, 0, 0, w, h, ['#FFFAEC', '#FFF6E0', '#F4E6C6']); c.fillRect(0, 0, w, h);
      dots(c, 0, 0, w, h, 9, '#C8A870', 0.07, 1.1);
      for (var i = 0; i < 150; i++) { var x = (i * 137 + 29) % w, y = (i * 89 + 17) % h; c.fillStyle = hexA('#8A6A3A', 0.05 + (i % 4) * 0.012); c.fillRect(x, y, 1.6 + (i % 3), 1.2); }
      var g = rg(c, w / 2, h / 2, w * 0.34, w / 2, h / 2, w * 0.86, [hexA('#8A6A3A', 0), hexA('#8A6A3A', 0.16)]);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function makeGrain(w, h) {
      var k = 'grain_' + w + 'x' + h; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d');
      dots(c, 0, 0, w, h, 10, INK, 0.05, 1.2);
      hatch(c, 0, 0, w, h, 15, GOLD, 1.1, 0.03, true);
      for (var i = 0; i < 220; i++) { var x = (i * 89 + 7) % w, y = (i * 53 + 11) % h; c.fillStyle = hexA(INK, 0.07); c.fillRect(x, y, 1.5, 1.5); }
      var vg = c.createRadialGradient(w / 2, h / 2, h * 0.38, w / 2, h / 2, w * 0.8);
      vg.addColorStop(0, hexA(INK, 0)); vg.addColorStop(1, hexA(INK, 0.32));
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
      CACHE[k] = cv; return cv;
    }
    function drawGrain(c, w, h) {
      w = w || 390; h = h || 800;
      var g = makeGrain(390, 800); if (!g) return;
      c.save(); c.drawImage(g, 0, 0, 390, 800, 0, 0, w, h); c.restore();
    }

    // -------------------------------------------------------------------------
    //  감정 표정 레이어 (잉크 선화 · 96 좌표계 기준 절대 px)
    // -------------------------------------------------------------------------
    function emoFace(c, emo, cx, eyeY, dx, mouthY, mw) {
      var L = cx - dx, R = cx + dx;
      c.save(); c.strokeStyle = INK; c.fillStyle = INK; c.lineWidth = 1.8; c.lineCap = 'round'; c.lineJoin = 'round';
      if (emo === 'calm') {
        circle(c, L, eyeY, 1.7); c.fill(); circle(c, R, eyeY, 1.7); c.fill();
        c.beginPath(); c.moveTo(cx - mw * 0.42, mouthY); c.lineTo(cx + mw * 0.42, mouthY); c.stroke();
      } else if (emo === 'smile') {
        c.beginPath(); c.arc(L, eyeY + 1, 2.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1, 2.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(cx, mouthY - 2, mw * 0.6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      } else if (emo === 'laugh') {
        c.beginPath(); c.arc(L, eyeY + 1.4, 2.3, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1.4, 2.3, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
        c.beginPath(); c.arc(cx, mouthY - 2, mw * 0.76, 0, Math.PI); c.closePath(); c.fillStyle = '#3A1E14'; c.fill(); c.stroke();
        c.fillStyle = hexA(CRIMSON, 0.4); circle(c, cx - dx - 5, eyeY + 6, 2.1); c.fill(); circle(c, cx + dx + 5, eyeY + 6, 2.1); c.fill();
      } else if (emo === 'angry') {
        circle(c, L, eyeY, 1.8); c.fill(); circle(c, R, eyeY, 1.8); c.fill();
        c.beginPath(); c.moveTo(L - 3.3, eyeY - 4.4); c.lineTo(L + 2.5, eyeY - 2.1); c.moveTo(R + 3.3, eyeY - 4.4); c.lineTo(R - 2.5, eyeY - 2.1); c.stroke();
        c.beginPath(); c.arc(cx, mouthY + 2.5, mw * 0.58, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        c.strokeStyle = CRIMSON; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx + dx + 9, eyeY - 11); c.lineTo(cx + dx + 14, eyeY - 10); c.moveTo(cx + dx + 11.5, eyeY - 13.5); c.lineTo(cx + dx + 11.5, eyeY - 7.5); c.stroke();
      } else if (emo === 'shock') {
        c.fillStyle = WHITE; circle(c, L, eyeY, 3.0); c.fill(); c.stroke();
        circle(c, R, eyeY, 3.0); c.fill(); c.stroke();
        c.fillStyle = INK; circle(c, L, eyeY, 1.1); c.fill(); circle(c, R, eyeY, 1.1); c.fill();
        ellipse(c, cx, mouthY + 1, mw * 0.4, mw * 0.56, 0); c.fillStyle = '#2A1610'; c.fill(); c.stroke();
        c.strokeStyle = hexA(INK, 0.8); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(cx - dx - 8, eyeY - 7); c.lineTo(cx - dx - 11, eyeY - 1); c.moveTo(cx + dx + 8, eyeY - 7); c.lineTo(cx + dx + 11, eyeY - 1); c.stroke();
      } else if (emo === 'sad') {
        circle(c, L, eyeY + 0.6, 1.7); c.fill(); circle(c, R, eyeY + 0.6, 1.7); c.fill();
        c.beginPath(); c.moveTo(L - 3, eyeY - 2.3); c.lineTo(L + 2.3, eyeY - 4.3); c.moveTo(R + 3, eyeY - 2.3); c.lineTo(R - 2.3, eyeY - 4.3); c.stroke();
        c.beginPath(); c.arc(cx, mouthY + 3.2, mw * 0.58, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      } else if (emo === 'resolve') {
        circle(c, L, eyeY, 1.9); c.fill(); circle(c, R, eyeY, 1.9); c.fill();
        c.fillStyle = WHITE; circle(c, L - 0.7, eyeY - 0.7, 0.7); c.fill(); circle(c, R - 0.7, eyeY - 0.7, 0.7); c.fill();
        c.beginPath(); c.moveTo(L - 3.5, eyeY - 4); c.lineTo(L + 2.7, eyeY - 2.9); c.moveTo(R + 3.5, eyeY - 4); c.lineTo(R - 2.7, eyeY - 2.9); c.stroke();
        c.beginPath(); c.moveTo(cx - mw * 0.48, mouthY); c.lineTo(cx + mw * 0.48, mouthY); c.stroke();
        sparkle(c, cx + dx + 10, eyeY - 9, 3.3, GOLD, 0.95, 0);
      } else if (emo === 'tear') {
        c.beginPath(); c.arc(L, eyeY + 0.4, 2.3, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 0.4, 2.3, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
        c.beginPath(); c.moveTo(cx - mw * 0.48, mouthY + 1); c.quadraticCurveTo(cx, mouthY + 3.4, cx + mw * 0.48, mouthY + 1); c.stroke();
        c.strokeStyle = CYAN; c.lineWidth = 1.9;
        c.beginPath(); c.moveTo(L, eyeY + 2.4); c.quadraticCurveTo(L - 1.2, eyeY + 7, L, eyeY + 10); c.stroke();
        c.beginPath(); c.moveTo(R, eyeY + 2.4); c.quadraticCurveTo(R + 1.2, eyeY + 7, R, eyeY + 10); c.stroke();
      }
      c.restore();
    }
    function emoBadge(c, emo, x, y, r) {
      circle(c, x, y, r); c.fillStyle = WHITE; c.fill(); inkStroke(c, 2, INK);
      circle(c, x, y, r - 1.2); c.fillStyle = hexA(EMO_COL[emo] || CYAN, 0.38); c.fill();
      emoFace(c, emo, x, y - 1, r * 0.28, y + r * 0.4, r * 0.42);
    }
    function emoMarks(c, emo, t) {
      c.save();
      if (emo === 'angry') {
        c.strokeStyle = CRIMSON; c.lineWidth = 2.2; c.lineCap = 'round';
        var vx = 19, vy = 27;
        c.beginPath(); c.moveTo(vx - 4, vy - 2); c.lineTo(vx - 1, vy - 1); c.moveTo(vx + 4, vy - 2); c.lineTo(vx + 1, vy - 1);
        c.moveTo(vx - 2, vy - 4); c.lineTo(vx - 1, vy - 1); c.moveTo(vx + 2, vy - 4); c.lineTo(vx + 1, vy - 1); c.moveTo(vx, vy + 3); c.lineTo(vx, vy + 1); c.stroke();
      } else if (emo === 'shock') {
        c.strokeStyle = WHITE; c.lineWidth = 1.8; c.lineCap = 'round';
        for (var i = 0; i < 4; i++) { var a = -0.9 + i * 0.32; c.beginPath(); c.moveTo(74 + Math.cos(a) * 12, 21 + Math.sin(a) * 12); c.lineTo(74 + Math.cos(a) * 18, 21 + Math.sin(a) * 18); c.stroke(); }
      } else if (emo === 'tear' || emo === 'sad') {
        c.fillStyle = hexA(CYAN, 0.9);
        for (var k = 0; k < 3; k++) { var dy = 36 + k * 7 + ((t || 0) * 9 % 7); c.beginPath(); c.ellipse(22 + k * 3, dy, 1.6, 2.6, 0, 0, TAU); c.fill(); }
      } else if (emo === 'laugh' || emo === 'smile') {
        c.fillStyle = hexA(ROSE, 0.5); circle(c, 24, 52, 3.2); c.fill(); circle(c, 72, 52, 3.2); c.fill();
        if (emo === 'laugh') { sparkle(c, 76, 24, 4, GOLDH, 0.9, t); sparkle(c, 20, 24, 3, GOLDH, 0.8, t + 1); }
      } else if (emo === 'resolve') {
        sparkle(c, 24, 24, 4.4, GOLD, 0.95, t); sparkle(c, 74, 30, 3.2, GOLDH, 0.85, t + 1.2);
        c.strokeStyle = hexA(GOLD, 0.7); c.lineWidth = 1.6; circle(c, 48, 48, 40 + Math.sin((t || 0) * 3) * 1.2); c.stroke();
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  초상화 11인 × 감정 8종 (96×96 좌표계 · 소년만화 문장 메달리온)
    // -------------------------------------------------------------------------
    function drawPortrait(c, who, emo, size, opts) {
      opts = opts || {}; size = size || 120; var t = opts.t || 0;
      var wdef = WHO_MAP[who] || WHO_MAP.narrator;
      emo = EMOTION_NAMES[emo] ? emo : 'calm';
      var ec = EMO_COL[emo] || CYAN;
      var s = size / 96;
      c.save(); c.translate(opts.x || 0, opts.y || 0); c.scale(s, s);
      circle(c, 48, 48, 47); c.fillStyle = lg(c, 0, 0, 96, 96, ['#2A2070', '#1A1450', '#0B0A1E']); c.fill();
      c.save(); circle(c, 48, 48, 45); c.clip();
      // 스테인드글라스 문장 배경
      for (var i = 0; i < 10; i++) {
        var a0 = i / 10 * TAU + t * 0.05, a1 = (i + 1) / 10 * TAU + t * 0.05;
        c.beginPath(); c.moveTo(48, 48); c.arc(48, 48, 60, a0, a1); c.closePath();
        c.fillStyle = hexA(i % 2 ? wdef.col : ec, 0.16 + (i % 3) * 0.04); c.fill();
      }
      dots(c, 0, 0, 96, 96, 6, wdef.col, 0.14, 1.1);
      S.drawMagicCircle(c, 48, 48, 39, t, wdef.col, { alpha: 0.35, spin: 0.5, runes: 18 });
      c.restore();
      c.strokeStyle = hexA(ec, 0.9); c.lineWidth = 1.6; circle(c, 48, 48, 43.5); c.stroke();
      circle(c, 48, 48, 46.5); inkStroke(c, 3.2, INK);

      c.save(); circle(c, 48, 48, 41.5); c.clip();
      if (who === 'luan') {
        S.drawHero(c, 48, 74, 0.56, t, { pose: (emo === 'resolve' || emo === 'angry' || emo === 'laugh') ? 'raise' : 'idle' });
        emoBadge(c, emo, 78, 76, 10.5);
      } else if (who === 'seris') {
        S.drawMentor(c, 48, 68, 0.5, t, {});
        emoBadge(c, emo, 78, 76, 10.5);
      } else if (CLASS_OF[who] != null) {
        var ci = CLASS_OF[who];
        c.save(); c.globalAlpha = 0.9;
        S.drawUnit(c, ci, 48, 64, 1.06, t, { pose: (emo === 'angry' || emo === 'resolve' || emo === 'laugh') ? 'attack' : 'idle', seed: ci });
        c.restore();
        emoBadge(c, emo, 78, 76, 10.5);
      } else if (BOSS_OF[who] != null) {
        S.drawBossPortrait(c, BOSS_OF[who], 48, 46, 35, t, { rage: emo === 'angry' });
        emoBadge(c, emo, 78, 76, 10.5);
      } else {
        // 소환군주 연대기 — 황금 소환진 + 연대기 두루마리
        S.drawMagicCircle(c, 48, 42, 28, t, GOLD, { alpha: 0.95, spin: 0.6, runes: 20, filled: true });
        star(c, 48, 42, 12, 5, 5, t * 0.4); c.fillStyle = GOLDH; c.fill(); inkStroke(c, 1.6, INK);
        rr(c, 22, 68, 52, 20, 3); c.fillStyle = PAPER; c.fill(); inkStroke(c, 2, INK);
        c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.2;
        for (var ln = 0; ln < 2; ln++) { c.beginPath(); c.moveTo(27, 74 + ln * 6); c.lineTo(69, 74 + ln * 6); c.stroke(); }
        emoBadge(c, emo, 78, 76, 10);
      }
      if (who !== 'narrator') emoMarks(c, emo, t);
      // 만화 톤 그라디언트
      c.fillStyle = lg(c, 0, 60, 0, 96, [hexA(INK, 0), hexA(INK, 0.34)]); c.fillRect(0, 60, 96, 36);
      c.restore();
      circle(c, 48, 48, 46); inkStroke(c, 3.4, INK);
      circle(c, 48, 48, 49); c.strokeStyle = hexA(wdef.col, 0.85); c.lineWidth = 1.8; c.stroke();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  연대기 배경 (10시퀀스 · 소년만화 표지)
    // -------------------------------------------------------------------------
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
      c.fillStyle = lg(c, 0, 0, 0, H, ['#171244', '#141033', '#0C0A2A', '#06051A']); c.fillRect(0, 0, W, H);
      // 집중선 (표지 배경)
      focusLines(c, W * 0.5, H * 0.34, 150, 620, 46, meta.accent, 0.12, t * 0.25);
      // 황금 소환진 워터마크
      c.save(); c.globalAlpha = 0.2;
      S.drawMagicCircle(c, W * 0.78, H * 0.22, 120, t, meta.accent, { alpha: 0.9, spin: 0.25, runes: 28 });
      S.drawMagicCircle(c, W * 0.14, H * 0.74, 86, -t, GOLD, { alpha: 0.6, spin: 0.4, runes: 20 });
      c.restore();
      // 만화 톤 도트 (상·하단)
      dots(c, 0, 0, W, 130, 8, meta.accent, 0.12, 1.4);
      dots(c, 0, H - 150, W, 150, 8, meta.accent, 0.1, 1.4);
      // 기(氣) 수치 워터마크
      c.save(); c.globalAlpha = 0.1; txt(c, '기 ' + meta.ki + '%', W / 2, H * 0.5, 108, meta.accent, null, 0, 'center', SERIF); c.restore();
      // 상단 띠 + 부유 룬
      c.fillStyle = hexA(meta.accent, 0.16); c.fillRect(0, 74, W, 3);
      for (var b = 0; b < 16; b++) {
        var bx = (b * 79 + 13 + Math.sin(t * 0.5 + b) * 12 + W * 4) % W;
        var by = H - ((b * 131 + t * (14 + (b % 4) * 8)) % (H + 40));
        c.save(); c.translate(bx, by); c.rotate(t * 0.5 + b); c.globalAlpha = 0.3 + 0.25 * Math.abs(Math.sin(t * 1.3 + b * 1.1));
        star(c, 0, 0, 4 + (b % 3) * 1.6, 1.6, 4, 0); c.fillStyle = b % 3 === 0 ? meta.accent : GOLDH; c.fill(); c.restore();
      }
      // 이중 규칙 프레임 + 룬 모서리
      c.strokeStyle = hexA(PAPER, 0.32); c.lineWidth = 2; c.strokeRect(7.5, 7.5, W - 15, H - 15);
      c.strokeStyle = hexA(meta.accent, 0.32); c.lineWidth = 1; c.strokeRect(12.5, 12.5, W - 25, H - 25);
      runeCorners(c, 16, 16, W - 32, H - 32, meta.accent);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  소년만화 컷 장면 부품
    // -------------------------------------------------------------------------
    function portalRing(c, x, y, r, t, col, col2) {
      c.save();
      c.fillStyle = rg(c, x, y, r * 0.1, x, y, r * 1.2, [hexA(col2 || '#8B5CF6', 0.7), hexA(col || GOLD, 0.35), hexA(INK, 0)]);
      circle(c, x, y, r * 1.25); c.fill();
      for (var i = 0; i < 3; i++) {
        c.strokeStyle = hexA(i === 1 ? GOLDH : col || GOLD, 0.85 - i * 0.2); c.lineWidth = 2.6 - i * 0.5;
        c.beginPath(); c.ellipse(x, y, r * (0.72 + i * 0.2), r * (0.9 + i * 0.24), Math.sin(t * 0.6 + i) * 0.2, 0, TAU); c.stroke();
      }
      c.fillStyle = hexA('#0B0A1E', 0.76); ellipse(c, x, y, r * 0.6, r * 0.78, 0); c.fill();
      c.strokeStyle = col || GOLD; c.lineWidth = 2; ellipse(c, x, y, r * 0.6, r * 0.78, 0); c.stroke();
      c.restore();
    }
    function pillar(c, x, base, w, h, col, broken) {
      c.save();
      if (broken) {
        poly(c, [[x - w / 2, base], [x - w / 2, base - h], [x - w * 0.1, base - h * 0.82], [x + w * 0.2, base - h * 0.95], [x + w / 2, base - h * 0.66], [x + w / 2, base]]);
      } else {
        poly(c, [[x - w / 2, base], [x - w / 2, base - h], [x + w / 2, base - h], [x + w / 2, base]]);
      }
      c.fillStyle = lg(c, x - w, 0, x + w, 0, [hexA(INK, 0.55), col || '#3A2E6E', hexA(INK, 0.55)]); c.fill(); inkStroke(c, 2.2, INK);
      c.fillStyle = hexA(GOLD, 0.5); c.fillRect(x - w * 0.32, base - h * 0.52, w * 0.64, 3);
      c.restore();
    }
    function mountain(c, pts, topCol, botCol) {
      poly(c, pts);
      var y0 = pts[0][1], y1 = pts[pts.length - 1][1];
      c.fillStyle = lg(c, 0, Math.min(y0, y1) - 60, 0, y1, [topCol, botCol]); c.fill(); inkStroke(c, 2.4, hexA(INK, 0.8));
    }
    function drawMangaScene(c, w, h, meta, t) {
      var sky = meta.scene, i;
      if (sky === 'gate') {
        c.fillStyle = lg(c, 0, 0, 0, h, ['#141038', '#2A1E6E', '#5A3AB0', '#1A1450']); c.fillRect(0, 0, w, h);
        dots(c, 0, 0, w, h * 0.5, 8, GOLD, 0.14, 1.2);
        portalRing(c, w * 0.5, h * 0.46, 58, t, GOLD, VIOLET);
        focusLines(c, w * 0.5, h * 0.46, 70, 260, 26, GOLDH, 0.22, t * 0.3);
        // 깨진 소환진 조각
        for (i = 0; i < 6; i++) { c.save(); c.translate(w * (0.16 + (i % 3) * 0.32), h * (0.74 + (i > 2 ? 0.08 : 0))); c.rotate(i * 0.7 + t * 0.2); poly(c, [[-12, 0], [0, -10], [12, 0], [0, 10]]); c.fillStyle = hexA(GOLD, 0.5); c.fill(); inkStroke(c, 1.6, INK); c.restore(); }
      } else if (sky === 'dusk' || sky === 'dusk_win') {
        var win = sky === 'dusk_win';
        c.fillStyle = lg(c, 0, 0, 0, h, win ? ['#3A2A80', '#FF9A4C', '#FFD447', '#7A4A9E'] : ['#1B0F3E', '#5A2A72', '#FF8A4C', '#3A2352']); c.fillRect(0, 0, w, h);
        // 해
        var sx = w * 0.72, sy = h * 0.36;
        c.fillStyle = rg(c, sx, sy, 4, sx, sy, 80, [hexA(GOLDH, 0.95), hexA(GOLD, 0.6), hexA(GOLD, 0)]); circle(c, sx, sy, 80); c.fill();
        circle(c, sx, sy, 24); c.fillStyle = win ? GOLDH : '#FFE29A'; c.fill(); inkStroke(c, 2.2, INK);
        focusLines(c, sx, sy, 30, 170, 20, GOLDH, 0.24, t * 0.2);
        // 산맥
        mountain(c, [[0, h * 0.72], [w * 0.22, h * 0.52], [w * 0.42, h * 0.68], [w * 0.62, h * 0.5], [w * 0.85, h * 0.7], [w, h * 0.58], [w, h], [0, h]], '#4A2C7A', '#241636');
        // 고대 기둥 (win: 되살아난 기둥)
        pillar(c, w * 0.14, h * 0.86, 18, win ? 120 : 70, '#3A2E6E', !win ? false : false);
        pillar(c, w * 0.86, h * 0.86, 16, win ? 96 : 54, '#3A2E6E', !win);
        if (win) { c.save(); c.globalAlpha = 0.8; S.drawMagicCircle(c, w * 0.5, h * 0.8, 54, t, GOLD, { alpha: 0.8, spin: 0.6, runes: 22 }); c.restore(); }
        else portalRing(c, w * 0.5, h * 0.52, 44, t, '#FFB020', VIOLET);
        c.fillStyle = lg(c, 0, h * 0.84, 0, h, [hexA(INK, 0.2), hexA(INK, 0.75)]); c.fillRect(0, h * 0.84, w, h * 0.16);
        dots(c, 0, h * 0.78, w, h * 0.22, 7, win ? GOLD : '#FF9F3C', 0.18, 1.3);
      } else if (sky === 'frost' || sky === 'frost_win') {
        var wf = sky === 'frost_win';
        c.fillStyle = lg(c, 0, 0, 0, h, wf ? ['#0E2E4E', '#1E7A7A', '#9FE8C0', '#BFE4F4'] : ['#081A3A', '#1E4E7A', '#7FD8FF', '#122A44']); c.fillRect(0, 0, w, h);
        // 오로라
        c.save(); c.strokeStyle = hexA(wf ? TEAL : CYAN, 0.5); c.lineWidth = 6; c.lineCap = 'round';
        for (i = 0; i < 3; i++) { c.beginPath(); for (var x = 10; x <= w - 10; x += 14) { var yy = h * (0.14 + i * 0.07) + Math.sin(x * 0.03 + t * 0.8 + i * 1.4) * 12; if (x === 10) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
        c.restore();
        // 빙벽
        poly(c, [[0, h], [0, h * 0.34], [w * 0.2, h * 0.24], [w * 0.34, h * 0.46], [w * 0.4, h]]); c.fillStyle = lg(c, 0, h * 0.2, 0, h, ['#BFE4F4', '#3E7EA8', '#102A44']); c.fill(); inkStroke(c, 2.4, INK);
        poly(c, [[w, h], [w, h * 0.28], [w * 0.82, h * 0.2], [w * 0.68, h * 0.44], [w * 0.6, h]]); c.fillStyle = lg(c, 0, h * 0.2, 0, h, ['#BFE4F4', '#3E7EA8', '#102A44']); c.fill(); inkStroke(c, 2.4, INK);
        // 고드름
        for (i = 0; i < 7; i++) { var ix = w * (0.08 + i * 0.14), ih = 18 + (i % 3) * 12; poly(c, [[ix - 6, h * 0.42], [ix + 6, h * 0.42], [ix, h * 0.42 + ih]]); c.fillStyle = wf ? hexA(TEAL, 0.8) : hexA('#D8F4FF', 0.9); c.fill(); inkStroke(c, 1.6, hexA(INK, 0.7)); }
        if (wf) { S.drawMagicCircle(c, w * 0.5, h * 0.78, 50, t, TEAL, { alpha: 0.8, spin: 0.5, runes: 20 }); }
        else portalRing(c, w * 0.52, h * 0.5, 40, t, CYAN, VIOLET);
        c.fillStyle = lg(c, 0, h * 0.84, 0, h, [hexA(INK, 0), hexA(INK, 0.6)]); c.fillRect(0, h * 0.84, w, h * 0.16);
      } else if (sky === 'lava' || sky === 'lava_win') {
        var wl = sky === 'lava_win';
        c.fillStyle = lg(c, 0, 0, 0, h, wl ? ['#1E0E1E', '#3A2A4E', '#7A5A6E', '#241636'] : ['#2A0A08', '#7A1E10', '#FF8A3C', '#2A0E0A']); c.fillRect(0, 0, w, h);
        // 성문 아치
        c.beginPath(); c.moveTo(w * 0.18, h); c.lineTo(w * 0.18, h * 0.46); c.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.82, h * 0.46); c.lineTo(w * 0.82, h); c.closePath();
        c.fillStyle = lg(c, 0, h * 0.2, 0, h, wl ? ['#3A2A3A', '#140C1A'] : ['#5A1A12', '#220808']); c.fill(); inkStroke(c, 3, INK);
        // 성문 룬
        for (i = 0; i < 5; i++) { var ra = Math.PI + (i + 0.5) / 5 * Math.PI; circle(c, w * 0.5 + Math.cos(ra) * w * 0.26, h * 0.5 + Math.sin(ra) * h * 0.24, 4.2); c.fillStyle = wl ? hexA(GOLD, 0.55) : hexA(GOLD, 0.9); c.fill(); inkStroke(c, 1.4, INK); }
        if (!wl) {
          // 용암 폭포
          c.fillStyle = lg(c, 0, h * 0.3, 0, h * 0.9, [hexA(GOLDH, 0.95), hexA('#FF7A1A', 0.9), hexA('#FF3B1A', 0.75)]);
          c.beginPath(); c.moveTo(w * 0.42, h * 0.34); c.quadraticCurveTo(w * 0.5, h * 0.24, w * 0.58, h * 0.34); c.lineTo(w * 0.64, h * 0.9); c.lineTo(w * 0.36, h * 0.9); c.closePath(); c.fill(); inkStroke(c, 1.8, hexA(INK, 0.6));
          for (i = 0; i < 5; i++) { var lx = w * (0.12 + i * 0.19); c.beginPath(); c.moveTo(lx, h * 0.88); c.lineTo(lx + 14, h * (0.8 + (i % 2) * 0.04)); c.lineTo(lx + 28, h * 0.88); c.closePath(); c.fillStyle = hexA('#FF7A1A', 0.85); c.fill(); inkStroke(c, 1.4, INK); }
          c.fillStyle = rg(c, w * 0.5, h * 0.86, 6, w * 0.5, h * 0.86, 110, [hexA(GOLDH, 0.55), hexA('#FF3B1A', 0.2), hexA('#FF3B1A', 0)]); c.fillRect(0, h * 0.6, w, h * 0.4);
        } else {
          // 식은 마그마 + 재
          for (i = 0; i < 6; i++) { var ex = w * (0.1 + i * 0.16), ey = h * (0.82 + (i % 2) * 0.06); ellipse(c, ex, ey, 22, 7, 0); c.fillStyle = hexA('#3A2A3A', 0.9); c.fill(); inkStroke(c, 1.6, INK); }
          S.drawMagicCircle(c, w * 0.5, h * 0.78, 48, t, GOLD, { alpha: 0.8, spin: 0.5, runes: 20 });
          c.fillStyle = hexA('#B8B0D0', 0.25); for (i = 0; i < 14; i++) { circle(c, (i * 53 + 20) % w, h * (0.2 + (i % 5) * 0.1) + Math.sin(t + i) * 4, 1.6); c.fill(); }
        }
      } else if (sky === 'sky' || sky === 'sky_win' || sky === 'dawn') {
        var wd = sky === 'dawn', ws = sky === 'sky_win';
        c.fillStyle = lg(c, 0, 0, 0, h, wd ? ['#1E1750', '#6A3EA0', '#FF9A5C', '#FFD447'] : (ws ? ['#0A0828', '#3A2A80', '#FFD447', '#8B5CF6'] : ['#070A2A', '#231A6E', '#6E4ED8', '#1A1450'])); c.fillRect(0, 0, w, h);
        dots(c, 0, 0, w, h * 0.42, 9, GOLDH, 0.14, 1.2);
        // 고리 행성
        circle(c, w * 0.76, h * 0.2, 20); c.fillStyle = lg(c, w * 0.68, h * 0.12, w * 0.84, h * 0.28, ['#FFD447', '#FF7AD9', '#8B5CF6']); c.fill(); inkStroke(c, 2, INK);
        c.strokeStyle = hexA(GOLDH, 0.85); c.lineWidth = 2.4; ellipse(c, w * 0.76, h * 0.2, 34, 9, -0.35); c.stroke();
        // 구름 바다
        for (i = 0; i < 5; i++) { ellipse(c, w * (0.12 + i * 0.2), h * (0.76 + (i % 2) * 0.05), 46, 16, 0); c.fillStyle = hexA(wd ? GOLDH : '#D8D0FF', 0.42); c.fill(); inkStroke(c, 1.6, hexA(INK, 0.35)); }
        if (wd) {
          var sunX = w * 0.5, sunY = h * 0.56;
          c.fillStyle = rg(c, sunX, sunY, 4, sunX, sunY, 130, [hexA(WHITE, 1), hexA(GOLDH, 0.9), hexA(GOLD, 0.3), hexA(GOLD, 0)]); circle(c, sunX, sunY, 130); c.fill();
          focusLines(c, sunX, sunY, 26, 240, 24, GOLDH, 0.34, t * 0.2);
          S.drawMagicCircle(c, sunX, sunY, 60, t, GOLD, { alpha: 0.95, spin: 0.55, runes: 26, filled: true });
          star(c, sunX, sunY, 24, 10, 5, t * 0.3); c.fillStyle = WHITE; c.fill(); inkStroke(c, 2, INK);
        } else if (ws) {
          // 접히는 천 개의 문 + 봉인 룬
          for (i = 0; i < 6; i++) { var gx = w * (0.18 + i * 0.13), gh = 70 - Math.abs(i - 2.5) * 12; rr(c, gx - 10, h * 0.46 - gh / 2, 20, gh, 10); c.fillStyle = hexA(VIOLET, 0.5); c.fill(); inkStroke(c, 2, INK); }
          S.drawMagicCircle(c, w * 0.5, h * 0.52, 58, t, GOLD, { alpha: 0.95, spin: 0.6, runes: 26, filled: true });
        } else {
          // 부러진 계단 + 겹친 대차원문
          for (i = 0; i < 5; i++) { rr(c, w * (0.34 + i * 0.06), h * (0.82 - i * 0.09), 28, 8, 2); c.fillStyle = hexA('#8B7AE0', 0.8); c.fill(); inkStroke(c, 1.8, INK); }
          portalRing(c, w * 0.56, h * 0.42, 54, t, GOLD, VIOLET);
        }
        c.fillStyle = lg(c, 0, h * 0.86, 0, h, [hexA(INK, 0), hexA(INK, 0.55)]); c.fillRect(0, h * 0.86, w, h * 0.14);
      }
    }
    function drawMangaActor(c, w, h, who, emo, t) {
      var pose = (emo === 'angry' || emo === 'resolve' || emo === 'laugh') ? 'raise' : 'idle';
      c.save();
      if (who === 'luan') { S.drawHero(c, w * 0.5, h * 0.7, 1.02, t, { pose: pose }); }
      else if (who === 'seris') { S.drawMentor(c, w * 0.5, h * 0.64, 0.9, t, {}); }
      else if (CLASS_OF[who] != null) { S.drawUnit(c, CLASS_OF[who], w * 0.5, h * 0.68, 1.95, t, { pose: (emo === 'angry' || emo === 'resolve' || emo === 'laugh') ? 'attack' : 'idle', seed: CLASS_OF[who] }); }
      else if (BOSS_OF[who] != null) { S.drawBoss(c, BOSS_OF[who], w * 0.5, h * 0.64, 0.62, t, { rage: emo === 'angry' }); }
      c.restore();
    }
    function drawSfxStamp(c, text, x, y, size, color, rot, alpha) {
      if (!text) return;
      c.save(); c.translate(x, y); c.rotate(rot || 0); if (alpha != null) c.globalAlpha = alpha;
      star(c, 0, 0, size * 1.55, size * 0.72, 12, 0.2); c.fillStyle = hexA(WHITE, 0.94); c.fill(); inkStroke(c, 2.4, INK);
      star(c, 0, 0, size * 1.3, size * 0.58, 12, 0.42); c.fillStyle = hexA(color || CRIMSON, 0.3); c.fill();
      c.font = '900 ' + size + 'px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = Math.max(5, size * 0.26); c.strokeStyle = INK; c.strokeText(text, 0, 0);
      c.fillStyle = color || CRIMSON; c.fillText(text, 0, 0);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  소년만화 컷 분할 패널 (318×300 좌표계)
    // -------------------------------------------------------------------------
    function drawMangaPanel(c, w, h, cut, seqKey, t, opts) {
      opts = opts || {}; t = t || 0;
      var meta = STORY_META[seqKey] || STORY_META.prologue;
      var who = (cut && cut.who) || 'narrator';
      var emo = (cut && cut.emo) || 'calm';
      c.save();
      rr(c, 0, 0, w, h, 3); c.clip();
      var pp = makePaper(Math.round(w), Math.round(h));
      if (pp) c.drawImage(pp, 0, 0, w, h); else { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); }
      // 메인 컷 (하단 사선 분할)
      c.save();
      c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * 0.82); c.lineTo(0, h * 0.9); c.closePath(); c.clip();
      drawMangaScene(c, w, h, meta, t);
      // 화자 배경 집중선 + 액터
      if (who !== 'narrator' && who !== 'seris') focusLines(c, w * 0.5, h * 0.6, 52, 190, 22, meta.bright ? GOLDH : WHITE, 0.3, t * 0.4);
      drawMangaActor(c, w, h, who, emo, t);
      // 만화 톤 (모서리 도트 + 하단 베타)
      dots(c, w * 0.72, 6, w * 0.28, 46, 6, meta.bright ? GOLD : INK, 0.24, 1.2);
      c.fillStyle = lg(c, 0, h * 0.56, 0, h * 0.9, [hexA(INK, 0), hexA(INK, 0.34)]); c.fillRect(0, h * 0.56, w, h * 0.36);
      c.restore();
      // 메인 컷 잉크 테두리
      c.strokeStyle = INK; c.lineWidth = 4.2; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * 0.82); c.lineTo(0, h * 0.9); c.closePath(); c.stroke();

      // 인서트 컷 1 (우상단 — 소환진/문양 클로즈업)
      var ix = w * 0.7, iy = 8, iw = w * 0.26, ih = h * 0.24;
      c.save();
      c.beginPath(); c.rect(ix, iy, iw, ih); c.clip();
      c.fillStyle = lg(c, ix, iy, ix + iw, iy + ih, ['#231A6E', '#0B0A1E']); c.fillRect(ix, iy, iw, ih);
      dots(c, ix, iy, iw, ih, 6, meta.accent, 0.3, 1.1);
      S.drawMagicCircle(c, ix + iw / 2, iy + ih / 2, iw * 0.42, t, meta.accent, { alpha: 0.95, spin: 0.7, runes: 16, filled: true });
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 3.2; c.strokeRect(ix, iy, iw, ih);

      // 인서트 컷 2 (좌하단 — 기(氣) 게이지 / 의성어 스탬프)
      var jx = 8, jy = h * 0.83, jw = w * 0.34, jh = h * 0.1;
      c.save(); c.beginPath(); c.rect(jx, jy, jw, jh); c.clip();
      c.fillStyle = hexA(INK, 0.92); c.fillRect(jx, jy, jw, jh);
      c.fillStyle = meta.accent; c.fillRect(jx, jy, jw * clamp(meta.ki / 100, 0, 1), 3);
      txt(c, '기(氣) ' + meta.ki + '%', jx + jw / 2, jy + jh * 0.56, 9, GOLDH, null, 0, 'center', FONT);
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 2.6; c.strokeRect(jx, jy, jw, jh);

      // 컷 분할 사선 (검정 굵은 선)
      c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, h * 0.9); c.lineTo(w, h * 0.82); c.stroke();

      // 캡션 플레이트 (좌상단)
      var cap = 'CUT. ' + meta.pl + ' · ' + meta.short;
      c.save(); c.font = '900 10px ' + FONT;
      var cw = Math.min(w * 0.64, c.measureText(cap).width + 20);
      rr(c, 8, 8, cw, 21, 4); c.fillStyle = hexA(INK, 0.92); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 1.6; c.stroke();
      c.fillStyle = GOLD; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(cap, 17, 19);
      c.restore();

      // 하단 레터박스 타임코드
      c.fillStyle = hexA(INK, 0.9); c.fillRect(w * 0.36, h * 0.9, w * 0.64, h * 0.1);
      txt(c, 'SUMMON LORD CHRONICLE · ' + meta.time + ' · ' + meta.ch, w * 0.68, h * 0.95, 7.6, PAPER, null, 0, 'center', FONT);

      // 의성어 스탬프
      if (cut && cut.sfx) drawSfxStamp(c, cut.sfx, w * 0.3, h * 0.32, Math.min(26, w * 0.085), CRIMSON, -0.12, 1);

      // 판 테두리 (만화 원고 테두리)
      c.strokeStyle = INK; c.lineWidth = 4.5; c.strokeRect(2.25, 2.25, w - 4.5, h - 4.5);
      c.strokeStyle = hexA(INK, 0.7); c.lineWidth = 1.2; c.strokeRect(7.5, 7.5, w - 15, h - 15);
      [[w - 14, 14], [14, h - 14], [w - 14, h - 14]].forEach(function (p) { circle(c, p[0], p[1], 2.6); c.fillStyle = GOLD; c.fill(); inkStroke(c, 1.3, INK); });
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  FX — 집중선 임팩트 프레임 · 시네마 레터박스 컷인 · 만화 그레인 · 차원 아트모스
    // -------------------------------------------------------------------------
    function drawImpactFrame(c, w, h, alpha, color) {
      if (!(alpha > 0)) return;
      c.save(); c.globalAlpha = clamp(alpha, 0, 1);
      var cx = w / 2, cy = h * 0.42, n = 28;
      c.strokeStyle = color || GOLDH; c.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var a = i * TAU / n + (i % 2) * 0.07, r0 = 150 + (i % 3) * 26, r1 = r0 + 72 + (i % 4) * 22;
        c.lineWidth = 1.6 + (i % 4) * 0.8;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      }
      dots(c, 4, 4, w * 0.34, 70, 7, GOLD, 0.3, 1.3);
      dots(c, w - w * 0.34 - 4, h - 78, w * 0.34, 74, 7, GOLD, 0.3, 1.3);
      c.restore();
    }
    function drawCutin(c, text, sub, color, p, w, h) {
      if (!text || p == null) return;
      var a = clamp(Math.min(p / 0.12, (1 - p) / 0.2), 0, 1);
      if (a <= 0) return;
      var cy = h * 0.36, band = 86;
      c.save(); c.globalAlpha = a;
      // 시네마 레터박스 (위아래 검은 바)
      var slide = (1 - clamp(p / 0.18, 0, 1)) * band;
      c.fillStyle = 'rgba(6,5,22,.94)';
      c.fillRect(0, cy - band - slide, w, band + 12);
      c.fillRect(0, cy + slide, w, band + 12);
      c.fillStyle = color || GOLD; c.fillRect(0, cy - band + 10 - slide, w, 4); c.fillRect(0, cy + band - 14 + slide, w, 4);
      // 황금 마법진 (컷인 배경)
      c.save(); c.globalAlpha = a * 0.55;
      S.drawMagicCircle(c, w / 2, cy, 74, p * 3, color || GOLD, { alpha: 0.9, spin: 1.2, runes: 26, filled: true });
      c.restore();
      focusLines(c, w / 2, cy, 90, 260, 20, color || GOLD, 0.4, p * 4);
      // 사선 타이틀
      c.translate(w / 2, cy); c.rotate(-0.075);
      var tx = (1 - clamp(p / 0.16, 0, 1)) * -w * 0.9; c.translate(tx, 0);
      c.font = '900 38px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText(text, 0, -7);
      c.fillStyle = color || GOLD; c.fillText(text, 0, -7);
      c.lineWidth = 2; c.strokeStyle = GOLDH; c.strokeText(text, 0, -7);
      if (sub) { c.font = '900 11px ' + FONT; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(sub, 0, 25); c.fillStyle = PAPER; c.fillText(sub, 0, 25); }
      c.restore();
    }
    function drawFieldAtmos(c, idx, t, w, h) {
      w = w || 390; h = h || 800; idx = clamp(idx | 0, 0, 3); t = t || 0;
      var cols = ['#FFB020', '#7FD8FF', '#FF5A2A', '#B38BFF'];
      var ac = cols[idx];
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, 250, [hexA(ac, 0.14), hexA(ac, 0)]); c.fillRect(0, 0, w, 250);
      // 소환진 여린 잔상 (하단)
      c.save(); c.globalAlpha = 0.12; S.drawMagicCircle(c, w * 0.5, h * 0.72, 150, t * 0.3, ac, { alpha: 0.6, spin: 0.25, runes: 28 }); c.restore();
      // 기(氣) 파티클
      for (var i = 0; i < 14; i++) {
        var sp = 10 + (i % 5) * 5;
        var x = (i * 61 + Math.sin(t * 0.7 + i * 1.3) * 18 + w) % w;
        var y = h - ((i * 97 + t * sp) % (h + 40));
        c.save(); c.globalAlpha = 0.34 + 0.22 * Math.abs(Math.sin(t * 1.6 + i));
        c.fillStyle = i % 4 === 0 ? ac : GOLDH;
        circle(c, x, y, 1.3 + (i % 3) * 0.8); c.fill();
        if (i % 5 === 0) { circle(c, x, y, 4.5); c.strokeStyle = hexA(ac, 0.5); c.lineWidth = 1; c.stroke(); }
        c.restore();
      }
      c.restore();
      drawGrain(c, w, h);
    }

    // -------------------------------------------------------------------------
    //  타이틀 v2 · 진엔딩 카드 「황금 소환진의 여명」
    // -------------------------------------------------------------------------
    function drawTitleV2(c, w, h, t) {
      S.drawTitleScene(c, t);
      c.save();
      c.fillStyle = lg(c, 0, 0, 0, 140, [hexA(NIGHT, 0.55), hexA(NIGHT, 0)]); c.fillRect(0, 0, w, 140);
      c.fillStyle = lg(c, 0, h - 220, 0, h, [hexA(NIGHT, 0), hexA(NIGHT, 0.82)]); c.fillRect(0, h - 220, w, 220);
      dots(c, 0, 0, w, 100, 9, GOLD, 0.1, 1.2);
      dots(c, 8, h - 84, 110, 74, 7, GOLD, 0.16, 1.2);
      focusLines(c, w / 2, 300, 170, 420, 26, GOLDH, 0.14, t * 0.3);
      c.strokeStyle = hexA(GOLD, 0.55); c.lineWidth = 3; c.strokeRect(3, 3, w - 6, h - 6);
      c.strokeStyle = hexA(CYAN, 0.35); c.lineWidth = 1.2; c.strokeRect(9, 9, w - 18, h - 18);
      // 황금 인장 (v2.0)
      var sx = w - 42, sy = 432;
      star(c, sx, sy, 26, 22, 6, Math.PI / 6); c.fillStyle = lg(c, sx - 16, sy - 18, sx + 16, sy + 18, ['#FFE066', '#FFB020', '#8B5CF6']); c.fill(); inkStroke(c, 2.4, INK);
      star(c, sx, sy, 20, 17, 6, Math.PI / 6); c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.4; c.stroke();
      txt(c, 'v2.0', sx, sy + 0.5, 11, INK, null, 0, 'center', SERIF);
      c.restore();
    }
    function drawTrueEndingCard(c, w, h, t) {
      w = w || 320; h = h || 168; t = t || 0;
      c.save(); rr(c, 0, 0, w, h, 6); c.clip();
      // 여명 하늘
      c.fillStyle = lg(c, 0, 0, 0, h, ['#1E1750', '#4A2E8E', '#FF8A5C', '#FFD447', '#FFF4B0']); c.fillRect(0, 0, w, h);
      dots(c, 0, 0, w, 60, 7, GOLDH, 0.16, 1.1);
      // 해
      var sx = w * 0.5, sy = h * 0.66;
      c.fillStyle = rg(c, sx, sy, 4, sx, sy, 110, [hexA(WHITE, 1), hexA(GOLDH, 0.9), hexA(GOLD, 0.4), hexA(GOLD, 0)]); circle(c, sx, sy, 110); c.fill();
      focusLines(c, sx, sy, 22, 190, 22, GOLDH, 0.4, t * 0.3);
      // 지평선 + 네 차원 산맥 실루엣
      c.fillStyle = lg(c, 0, h * 0.7, 0, h, ['#4A2E7E', '#241636']); c.fillRect(0, h * 0.7, w, h * 0.3);
      c.beginPath(); c.moveTo(0, h * 0.72); c.lineTo(w * 0.14, h * 0.58); c.lineTo(w * 0.28, h * 0.7); c.lineTo(w * 0.42, h * 0.6); c.lineTo(w * 0.58, h * 0.72); c.lineTo(w * 0.72, h * 0.6); c.lineTo(w * 0.86, h * 0.7); c.lineTo(w, h * 0.62); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fillStyle = hexA('#241636', 0.92); c.fill(); inkStroke(c, 1.8, hexA(INK, 0.7));
      // 다섯 번째 룬 — 황금 소환진
      c.save(); c.globalAlpha = 0.95;
      S.drawMagicCircle(c, sx, h * 0.42, 34, t, GOLD, { alpha: 0.95, spin: 0.55, runes: 22, filled: true });
      c.restore();
      star(c, sx, h * 0.42, 13, 5.5, 5, t * 0.3); c.fillStyle = WHITE; c.fill(); inkStroke(c, 1.6, INK);
      // 네 영웅 + 루안 (작게)
      var cols = ['#FF5A36', '#4DE8FF', '#9FE8FF', '#FFE066'];
      for (var i = 0; i < 4; i++) {
        var ux = w * (0.24 + i * 0.07), uy = h * 0.86, bob = Math.sin(t * 2 + i) * 1.5;
        S.drawUnit(c, i, ux, uy + bob * 0.3, 0.5, t, { seed: i, pose: 'idle' });
        c.fillStyle = rg(c, ux, uy - 12, 1, ux, uy - 12, 16, [hexA(cols[i], 0.5), hexA(cols[i], 0)]); circle(c, ux, uy - 12, 16); c.fill();
      }
      S.drawHero(c, w * 0.72, h * 0.92, 0.46, t, { pose: 'raise' });
      S.drawMentor(c, w * 0.86, h * 0.84, 0.34, t, {});
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 4.5; rr(c, 2.5, 2.5, w - 5, h - 5, 5); c.stroke();
      c.strokeStyle = hexA(GOLD, 0.9); c.lineWidth = 1.6; rr(c, 7.5, 7.5, w - 15, h - 15, 3); c.stroke();
    }

    // -------------------------------------------------------------------------
    //  팔레트 / 필터 6종 — none · neon · sepia · mono · ink · abyss
    // -------------------------------------------------------------------------
    var FILTERS = [
      { id: 'none',  name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '소년만화 기 오라 원색 그대로' },
      { id: 'neon',  name: '기오라', en: 'AURA',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.08) hue-rotate(-8deg)', note: '황금 기(氣) 오라 폭발 · 고채도' },
      { id: 'sepia', name: '만화지', en: 'MANGA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 단행본 만화 용지' },
      { id: 'mono',  name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 만화 원고' },
      { id: 'ink',   name: '먹선',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 잉크 인쇄' },
      { id: 'abyss', name: '차원',   en: 'RIFT',     glyph: '🌌', css: 'saturate(1.3) hue-rotate(150deg) contrast(1.16) brightness(.95)', note: '보랏빛 차원 균열' }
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
        g1.addColorStop(0, 'rgba(255,212,71,.10)'); g1.addColorStop(.5, 'rgba(255,122,217,.06)'); g1.addColorStop(1, 'rgba(255,180,32,.12)');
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
    //  공개 API — window.SummonLordSpritesV2
    // -------------------------------------------------------------------------
    var API = {
      version: '2.0.0',
      WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES, STORY_META: STORY_META, STORY_BG_KEYS: STORY_BG_KEYS,
      WHO_MAP: WHO_MAP, whoById: function (id) { return WHO_MAP[id] || WHO_MAP.narrator; },
      FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
      PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
      Portraits: { draw: drawPortrait, list: WHO, emotions: EMOTIONS, names: EMOTION_NAMES },
      StoryBg: { draw: drawStoryBg, keys: STORY_BG_KEYS, meta: STORY_META },
      Manga: { drawPanel: drawMangaPanel, drawSfxStamp: drawSfxStamp },
      FX: { drawImpactFrame: drawImpactFrame, drawCutin: drawCutin, drawGrain: drawGrain },
      Scenes: { drawTitle: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard },
      drawPortrait: drawPortrait, drawStoryBg: drawStoryBg, drawMangaPanel: drawMangaPanel,
      drawSfxStamp: drawSfxStamp, drawImpactFrame: drawImpactFrame, drawCutin: drawCutin,
      drawGrain: drawGrain, drawFieldAtmos: drawFieldAtmos, drawTitleV2: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard,
      clearCache: clearCache
    };
    return API;
  })();

  global.SummonLordSpritesV2 = V2;
  if (!global.SummonLordSprites) global.SummonLordSprites = S;
})(typeof window !== 'undefined' ? window : this);
