/* ============================================================================
 *  MacaronSprites — 마카롱 브레이커: 파티시에 핀볼 ULTRA 코드 아트 모듈
 *  (#015 마카롱 타워 → 2D 아케이드 핀볼 × 디저트 보스 오븐 타워 격파 RPG)
 *
 *  화풍: 파스텔 디즈니 동화책풍 × 팝아트 말풍선
 *   (부드러운 베이커리 광택 · 크림 스플래시 · 스쿼시&스트레치 · 굵은 잉크 외곽선)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 공용 코드 에셋:
 *   · 파티시에 마들렌 + 크림 고양이 몽쉘 / 디저트 보스 오븐 4종(샤를로트·타르트·밀푀유·퐁당)
 *   · 마카롱 범퍼 6색 · 진주 펙 · 마카롱 구슬 · 버터 플리퍼 · 슬링샷 · 짜는주머니 플런저
 *   · 4층 베이커리 타워(바닐라 공방 → 딸기 온실 → 말차 다원 → 로열 쇼콜라) 배경 4종
 *   · 타이틀 장면 · 아틀리에 장면 · 레시피 마카롱 12종 · 팝아트 말풍선 · 초상화
 *
 *  POINT STUDIO 공용 에셋 — assets/code/macaron-pinball-sprites.js
 * ========================================================================== */
window.MacaronSprites = (function () {
  'use strict';

  var W = 390, H = 800, TAU = Math.PI * 2;
  var INK = '#3b2436';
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
    } else if (typeof stops[1] === 'number') {
      for (var j = 0; j + 1 < stops.length; j += 2) g.addColorStop(clamp(+stops[j + 1] || 0, 0, 1), stops[j]);
    } else {
      for (var k = 0; k < stops.length; k++) g.addColorStop(stops.length === 1 ? 0 : k / (stops.length - 1), stops[k]);
    }
  }
  function lg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    applyStops(g, stops);
    return g;
  }
  function rg(c, x0, y0, r0, x1, y1, r1, stops) {
    var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    applyStops(g, stops);
    return g;
  }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
  function ink(c, w) { c.strokeStyle = INK; c.lineWidth = w || 2.4; c.lineJoin = 'round'; c.lineCap = 'round'; }
  function starPath(c, x, y, r1, r2, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = (rot || 0) - Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1;
      var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }
  function sparkle(c, x, y, r, color, a) {
    c.save(); c.globalAlpha = a == null ? 1 : a; c.fillStyle = color || '#FFF6C8';
    starPath(c, x, y, r, r * 0.28, 4, 0); c.fill(); c.restore();
  }
  function creamCloud(c, x, y, s, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 1 : alpha; c.fillStyle = '#FFFDF8';
    circle(c, x - 26 * s, y + 4 * s, 16 * s); c.fill();
    circle(c, x - 8 * s, y - 8 * s, 21 * s); c.fill();
    circle(c, x + 14 * s, y - 3 * s, 18 * s); c.fill();
    circle(c, x + 30 * s, y + 6 * s, 13 * s); c.fill();
    rr(c, x - 34 * s, y + 2 * s, 76 * s, 18 * s, 9 * s); c.fill();
    c.fillStyle = 'rgba(255,196,214,.42)';
    rr(c, x - 28 * s, y + 12 * s, 66 * s, 7 * s, 3.5 * s); c.fill();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  데이터 — 마카롱 색 6+1 · 튜닝 3 · 보스 4 · 타워 4층 · 레시피 12
  // ---------------------------------------------------------------------------
  var KIND = {
    vanilla: { a: '#FFF1CF', b: '#EFC26A', c: '#FFF9EC', glow: '#FFD86B', name: '바닐라' },
    strawberry: { a: '#FFC4D4', b: '#EF6F8A', c: '#FFF0F5', glow: '#FF7FA0', name: '딸기' },
    matcha: { a: '#D6EBB3', b: '#7AAE66', c: '#F4F9E4', glow: '#9BD17F', name: '말차' },
    chocolate: { a: '#D3A283', b: '#84503A', c: '#F4DFD1', glow: '#C8855C', name: '쇼콜라' },
    lemon: { a: '#FFF3AC', b: '#F0C448', c: '#FFFBE0', glow: '#FFE066', name: '레몬' },
    rose: { a: '#FAC9DD', b: '#E57BA5', c: '#FFF0F7', glow: '#FF9CC4', name: '로즈' },
    blueberry: { a: '#CDD4FA', b: '#6B79D6', c: '#F0F2FF', glow: '#8E9BF0', name: '블루베리' }
  };

  var TUNING = [
    { id: 'flipper', name: '버터 플리퍼', icon: '🧈', color: '#F2C94C', desc: '플리퍼 탄력 +10% / Lv', long: '플리퍼가 튕겨내는 힘이 단계마다 +10% 강해진다.', costs: [80, 140, 220, 320] },
    { id: 'ball', name: '마카롱 구슬', icon: '🍬', color: '#F272A0', desc: '보스 직격 데미지 +2.2 / Lv', long: '보스 오븐에 직접 맞힐 때마다 데미지가 +2.2 오른다.', costs: [80, 140, 220, 320] },
    { id: 'oven', name: '오븐 스매시', icon: '💥', color: '#8FB8F2', desc: 'SLAM 데미지 +4 · 게이지 +8% / Lv', long: 'TILT SLAM!의 충격 데미지 +4, 게이지 충전 속도 +8%.', costs: [80, 140, 220, 320] }
  ];

  var BOSSES = [
    { id: 'charlotte', name: '샤를로트 오븐', title: '1층 바닐라 공방의 주인', hp: 150, r: 64, shield: 1, sway: 0.55, swayAmp: 44, hop: 0, pattern: '느린 스웨이 · 슈가 갑옷 1',
      body: '#F7D9A8', body2: '#D9A969', frost: '#FFF6E4', crown: '#F2B233', accent: '#F2728C', glass: '#5A3A46',
      quote: ['어서 와, 달콤한 손님!', '내 크림을 맞혀 보시지!', '아직 층이 남았어~'] },
    { id: 'tarte', name: '타르트 오븐', title: '2층 딸기 온실의 주인', hp: 230, r: 64, shield: 2, sway: 1.15, swayAmp: 58, hop: 12, pattern: '통통 점프 · 슈가 갑옷 2',
      body: '#F6BFC8', body2: '#D8869A', frost: '#FFE9F0', crown: '#E63950', accent: '#7FBF7A', glass: '#5A2C3C',
      quote: ['딸기가 통통하잖아!', '폴짝! 맞히겠어?', '시럽처럼 흘러버릴걸?'] },
    { id: 'mille', name: '밀푀유 오븐', title: '3층 말차 다원의 주인', hp: 320, r: 64, shield: 2, sway: 1.85, swayAmp: 52, hop: 0, pattern: '빠른 스웨이 · 쓴 안개(중력↑)',
      body: '#B8D69A', body2: '#7FA465', frost: '#F1F7E0', crown: '#6C9E55', accent: '#E9C46A', glass: '#35452E',
      quote: ['쌉싸름한 맛을 보여 주지.', '겹겹이 쌓인 결계다!', '말차 향에 취했나?'] },
    { id: 'fondant', name: '퐁당 오븐', title: '4층 로열 쇼콜라의 주인', hp: 450, r: 66, shield: 3, sway: 2.25, swayAmp: 60, hop: 0, pattern: '3단 격노 · 슈가 갑옷 3',
      body: '#6A3B50', body2: '#432334', frost: '#9A5672', crown: '#E9C46A', accent: '#E85D75', glass: '#22101C',
      quote: ['황금 마카롱은 내 것이다!', '녹아내려라, 초콜릿처럼!', '이 오븐은 꺼지지 않는다!'] }
  ];

  var FLOORS = [
    {
      id: 'vanilla', no: 1, name: '바닐라 공방', en: 'Vanilla Atelier', bossId: 'charlotte',
      accent: '#F2B233', accent2: '#F2728C', wall: '#FFE7BC', trim: '#F2B233',
      tip: '크림처럼 부드러운 첫 층 — 마카롱 범퍼를 튕겨 콤보를 쌓자!',
      bumpers: [
        { x: 92, y: 332, r: 25, kind: 'vanilla' }, { x: 177, y: 356, r: 25, kind: 'lemon' }, { x: 262, y: 332, r: 25, kind: 'strawberry' },
        { x: 132, y: 438, r: 25, kind: 'vanilla' }, { x: 222, y: 438, r: 25, kind: 'rose' }
      ],
      pegs: [
        { x: 50, y: 288, kind: 'lemon' }, { x: 304, y: 288, kind: 'strawberry' }, { x: 66, y: 404, kind: 'rose' }, { x: 288, y: 404, kind: 'vanilla' },
        { x: 177, y: 384, kind: 'lemon' }, { x: 46, y: 472, kind: 'strawberry' }, { x: 308, y: 472, kind: 'lemon' },
        { x: 90, y: 522, kind: 'lemon' }, { x: 264, y: 522, kind: 'rose' }, { x: 177, y: 534, kind: 'vanilla' }
      ]
    },
    {
      id: 'strawberry', no: 2, name: '딸기 온실', en: 'Strawberry Greenhouse', bossId: 'tarte',
      accent: '#E63950', accent2: '#7FBF7A', wall: '#FFD6E0', trim: '#E63950',
      tip: '유리 돔 사이로 딸기 향이 솔솔 — 타르트 오븐은 통통 점프한다!',
      bumpers: [
        { x: 74, y: 318, r: 25, kind: 'strawberry' }, { x: 148, y: 360, r: 25, kind: 'vanilla' }, { x: 242, y: 360, r: 25, kind: 'rose' },
        { x: 306, y: 300, r: 25, kind: 'strawberry' }, { x: 110, y: 468, r: 25, kind: 'lemon' }, { x: 268, y: 486, r: 25, kind: 'strawberry' }
      ],
      pegs: [
        { x: 50, y: 282, kind: 'lemon' }, { x: 300, y: 280, kind: 'rose' }, { x: 184, y: 292, kind: 'vanilla' }, { x: 120, y: 292, kind: 'strawberry' },
        { x: 232, y: 292, kind: 'strawberry' }, { x: 54, y: 398, kind: 'rose' }, { x: 310, y: 398, kind: 'lemon' }, { x: 196, y: 420, kind: 'vanilla' },
        { x: 70, y: 540, kind: 'strawberry' }, { x: 300, y: 548, kind: 'lemon' }, { x: 130, y: 540, kind: 'rose' }, { x: 244, y: 548, kind: 'strawberry' }
      ]
    },
    {
      id: 'matcha', no: 3, name: '말차 다원', en: 'Matcha Tea Garden', bossId: 'mille',
      accent: '#6C9E55', accent2: '#E9C46A', wall: '#DCEBC2', trim: '#6C9E55',
      tip: '겹겹이 쌓인 퍼프 결계 — 격노하면 쓴 안개가 중력을 키운다!',
      bumpers: [
        { x: 177, y: 344, r: 25, kind: 'matcha' }, { x: 86, y: 356, r: 25, kind: 'matcha' }, { x: 268, y: 356, r: 25, kind: 'lemon' },
        { x: 177, y: 448, r: 25, kind: 'matcha' }, { x: 100, y: 500, r: 25, kind: 'vanilla' }, { x: 254, y: 500, r: 25, kind: 'matcha' }
      ],
      pegs: [
        { x: 46, y: 272, kind: 'matcha' }, { x: 308, y: 272, kind: 'matcha' }, { x: 116, y: 268, kind: 'lemon' }, { x: 238, y: 268, kind: 'lemon' },
        { x: 54, y: 420, kind: 'matcha' }, { x: 300, y: 420, kind: 'matcha' }, { x: 132, y: 404, kind: 'vanilla' }, { x: 222, y: 404, kind: 'vanilla' },
        { x: 46, y: 566, kind: 'lemon' }, { x: 308, y: 566, kind: 'lemon' }, { x: 128, y: 566, kind: 'matcha' }, { x: 226, y: 566, kind: 'matcha' },
        { x: 177, y: 372, kind: 'matcha' }, { x: 177, y: 540, kind: 'lemon' }
      ]
    },
    {
      id: 'royal', no: 4, name: '로열 쇼콜라', en: 'Royal Chocolat', bossId: 'fondant',
      accent: '#E9C46A', accent2: '#E85D75', wall: '#5A334A', trim: '#E9C46A',
      tip: '황금 마카롱이 잠든 마지막 층 — 퐁당 오븐은 세 번 격노한다!',
      bumpers: [
        { x: 78, y: 306, r: 25, kind: 'chocolate' }, { x: 276, y: 306, r: 25, kind: 'rose' }, { x: 177, y: 352, r: 25, kind: 'lemon' },
        { x: 120, y: 420, r: 25, kind: 'chocolate' }, { x: 234, y: 420, r: 25, kind: 'rose' }, { x: 177, y: 508, r: 25, kind: 'chocolate' },
        { x: 68, y: 500, r: 23, kind: 'lemon' }, { x: 286, y: 500, r: 23, kind: 'lemon' }
      ],
      pegs: [
        { x: 46, y: 268, kind: 'chocolate' }, { x: 308, y: 268, kind: 'rose' }, { x: 128, y: 272, kind: 'lemon' }, { x: 226, y: 272, kind: 'lemon' },
        { x: 86, y: 394, kind: 'rose' }, { x: 268, y: 394, kind: 'chocolate' }, { x: 50, y: 440, kind: 'lemon' }, { x: 304, y: 440, kind: 'rose' },
        { x: 54, y: 556, kind: 'chocolate' }, { x: 300, y: 556, kind: 'lemon' }, { x: 132, y: 552, kind: 'rose' }, { x: 222, y: 552, kind: 'chocolate' },
        { x: 177, y: 410, kind: 'lemon' }, { x: 177, y: 270, kind: 'chocolate' }
      ]
    }
  ];

  var RECIPES = [
    { id: 'vanilla', name: '바닐라 마카롱', kind: 'vanilla', effect: '시작 생명 +1', bonus: { lives: 1 }, unlock: '1층 클리어', hint: '바닐라 공방의 오븐을 부수면 레시피를 얻는다.' },
    { id: 'strawberry', name: '딸기 마카롱', kind: 'strawberry', effect: '콤보 유지 시간 +0.4초', bonus: { comboWindow: 0.4 }, unlock: '2층 클리어', hint: '딸기 온실의 오븐을 부수면 레시피를 얻는다.' },
    { id: 'matcha', name: '말차 마카롱', kind: 'matcha', effect: '슬램 게이지 충전 +15%', bonus: { slamCharge: 0.15 }, unlock: '3층 클리어', hint: '말차 다원의 오븐을 부수면 레시피를 얻는다.' },
    { id: 'chocolat', name: '초코 마카롱', kind: 'chocolate', effect: '보스 직격 데미지 +15%', bonus: { dmg: 0.15 }, unlock: '4층 클리어', hint: '로열 쇼콜라의 오븐을 부수면 레시피를 얻는다.' },
    { id: 'lemon', name: '레몬 마카롱', kind: 'lemon', effect: '크리스탈 획득 +20%', bonus: { crystal: 0.20 }, unlock: '최고 콤보 20', hint: '한 번의 랠리에서 콤보 20을 쌓아 보자.' },
    { id: 'raspberry', name: '라즈베리 마카롱', kind: 'rose', effect: 'TILT SLAM 데미지 +20%', bonus: { slam: 0.20 }, unlock: '한 발사에 범퍼 12회', hint: '구슬 한 번으로 범퍼를 12번 튕기면 열린다.' },
    { id: 'pistachio', name: '피스타치오 마카롱', kind: 'matcha', effect: '시작 슬램 게이지 +50%', bonus: { slamStart: 50 }, unlock: '퍼펙트 펙 클리어 1회', hint: '한 층의 진주 펙을 모두 밝히면 열린다.' },
    { id: 'salted', name: '솔티드 카라멜 마카롱', kind: 'vanilla', effect: '최대 생명 +1', bonus: { lives: 1 }, unlock: '하트 1개 남기고 클리어', hint: '생명 1개로 아슬아슬하게 층을 깨면 열린다.' },
    { id: 'rose', name: '로즈 마카롱', kind: 'rose', effect: '콤보 배율 +10%', bonus: { comboMult: 0.10 }, unlock: '최고 콤보 35', hint: '한 번의 랠리에서 콤보 35를 노려 보자.' },
    { id: 'blueberry', name: '블루베리 마카롱', kind: 'blueberry', effect: '실드 격파 데미지 +6', bonus: { shieldDmg: 6 }, unlock: '실드 10회 격파', hint: '보스의 슈가 갑옷을 모두 합쳐 10번 부수자.' },
    { id: 'golden', name: '골든 마카롱', kind: 'lemon', effect: '모든 데미지 +10%', bonus: { dmgAll: 0.10 }, unlock: '무한 연회 도달', hint: '4층을 모두 깨고 무한 연회를 시작하면 열린다.' },
    { id: 'royal', name: '로열 쇼콜라 마카롱', kind: 'chocolate', effect: '슬램 게이지 자동 충전 2배', bonus: { slamAuto: 2 }, unlock: '무한 연회 2라운드', hint: '무한 연회에서 2라운드에 도달하면 열린다.' }
  ];

  // 필드 기하 상수 (게임과 공유)
  var FIELD = {
    left: 12, right: 342, laneX: 344, outerRight: 382, top: 78, drainY: 742, bottom: 700,
    cx: 177, flipY: 622, flipDX: 60, flipLen: 52, flipRest: 0.45, flipUp: -0.52, flipR: 6.5,
    laneCX: 363, laneRestY: 650, laneFloor: 662,
    slings: {
      left: [[16, 548], [16, 614], [92, 614]],
      right: [[338, 548], [338, 614], [262, 614]]
    },
    bossY: 176
  };

  var BOSS_MAP = {};
  for (var bi = 0; bi < BOSSES.length; bi++) BOSS_MAP[BOSSES[bi].id] = BOSSES[bi];
  var FLOOR_MAP = {};
  for (var fi = 0; fi < FLOORS.length; fi++) FLOOR_MAP[FLOORS[fi].id] = FLOORS[fi];

  // ===========================================================================
  //  마카롱 · 범퍼 · 펙 · 구슬 · 플리퍼 · 슬링샷 · 플런저
  // ===========================================================================
  function drawMacaron(c, x, y, r, kind, t, opts) {
    opts = opts || {};
    var K = KIND[kind] || KIND.vanilla;
    var squash = opts.squash || 0, lit = opts.lit == null ? 1 : opts.lit;
    var sx = 1 + squash * 0.16, sy = 1 - squash * 0.12;
    c.save();
    c.translate(x, y);
    c.scale(sx, sy);
    c.globalAlpha = lit;

    // 아래 꼬끄(아래쪽 껍질)
    c.fillStyle = lg(c, 0, r * 0.02, 0, r * 0.94, [0, K.b, 0.55, K.a, 1, K.b]);
    ell(c, 0, r * 0.2, r * 0.96, r * 0.68); c.fill();
    ink(c, Math.max(2, r * 0.11)); c.stroke();

    // 크림 필링 (물결 가장자리)
    c.fillStyle = K.c;
    c.beginPath();
    c.moveTo(-r * 0.9, -r * 0.06);
    for (var i = 0; i <= 8; i++) {
      var fx = -r * 0.9 + (i / 8) * r * 1.8;
      c.quadraticCurveTo(fx - r * 0.11, r * (i % 2 ? 0.34 : 0.18), fx, r * 0.14);
    }
    c.lineTo(r * 0.9, -r * 0.06); c.closePath(); c.fill();
    ink(c, Math.max(1.6, r * 0.08)); c.stroke();

    // 위 꼬끄(윗쪽 돔)
    c.fillStyle = rg(c, -r * 0.3, -r * 0.55, r * 0.1, 0, -r * 0.12, r * 1.05, [0, '#FFFFFF', 0.16, K.a, 0.72, K.a, 1, K.b]);
    ell(c, 0, -r * 0.16, r * 1.0, r * 0.72); c.fill();
    ink(c, Math.max(2, r * 0.11)); c.stroke();

    // 윤기 하이라이트
    c.fillStyle = 'rgba(255,255,255,.72)';
    ell(c, -r * 0.38, -r * 0.44, r * 0.3, r * 0.15, -0.5); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)';
    ell(c, -r * 0.08, -r * 0.56, r * 0.16, r * 0.07, -0.3); c.fill();

    // 스프링클
    if (r >= 16) {
      var sp = [[0.34, -0.36, 0.05], [-0.22, 0.42, -0.05], [0.5, 0.1, 0.04], [-0.56, -0.02, -0.04]];
      for (var s = 0; s < sp.length; s++) {
        c.save(); c.translate(sp[s][0] * r, sp[s][1] * r); c.rotate(sp[s][2] * 9 + Math.sin(t * 2 + s) * 0.05);
        c.fillStyle = s % 2 ? '#FFFFFF' : K.b; rr(c, -r * 0.12, -r * 0.045, r * 0.24, r * 0.09, r * 0.045); c.fill();
        c.restore();
      }
    }
    c.restore();
  }

  function drawBumper(c, x, y, r, kind, t, pop) {
    var p = clamp(pop || 0, 0, 1);
    var K = KIND[kind] || KIND.vanilla;
    c.save();
    // 글로우 링
    if (p > 0.02) {
      c.globalAlpha = p * 0.55;
      c.fillStyle = K.glow; circle(c, x, y, r + 6 + 18 * (1 - p)); c.fill();
      c.globalAlpha = p * 0.9; c.strokeStyle = '#FFFFFF'; c.lineWidth = 2 + 3 * p;
      circle(c, x, y, r + 4 + 14 * (1 - p)); c.stroke();
      c.globalAlpha = 1;
    }
    // 바닥 그림자
    c.fillStyle = 'rgba(59,36,54,.10)'; ell(c, x, y + r * 0.6, r * 0.8, r * 0.18); c.fill();
    drawMacaron(c, x, y - r * 0.95 + 2 * p - (pop ? 0 : 0), r, kind, t, { squash: p });
    c.restore();
  }

  function drawPeg(c, x, y, r, kind, lit, t, pop) {
    var K = KIND[kind] || KIND.lemon;
    var p = clamp(pop || 0, 0, 1);
    c.save();
    if (lit) {
      c.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3 + x * 0.1);
      c.fillStyle = K.glow; circle(c, x, y, r * (1.75 + 0.5 * p)); c.fill(); c.globalAlpha = 1;
    }
    c.translate(x, y); c.scale(1 + 0.3 * p, 1 + 0.3 * p);
    if (lit) {
      c.fillStyle = rg(c, -r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.1, [0, '#FFFFFF', 0.35, K.a, 1, K.b]);
    } else {
      c.fillStyle = rg(c, -r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.1, [0, '#FFFDF6', 0.45, '#FFF0DC', 1, '#E9D3BB']);
    }
    circle(c, 0, 0, r); c.fill();
    ink(c, Math.max(1.4, r * 0.2)); c.stroke();
    if (lit) {
      c.fillStyle = hexA(K.b, 0.5); circle(c, 0, r * 0.1, r * 0.42); c.fill();
      c.fillStyle = 'rgba(255,255,255,.9)'; circle(c, -r * 0.3, -r * 0.32, r * 0.26); c.fill();
    } else {
      c.fillStyle = 'rgba(255,255,255,.8)'; circle(c, -r * 0.3, -r * 0.32, r * 0.22); c.fill();
    }
    c.restore();
  }

  function drawBall(c, x, y, r, t, opts) {
    opts = opts || {};
    c.save();
    c.translate(x, y);
    // 잔상 글로우
    c.globalAlpha = 0.4; c.fillStyle = '#FFD3E4'; circle(c, 0, 0, r * 1.8); c.fill(); c.globalAlpha = 1;
    c.fillStyle = rg(c, -r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05, [0, '#FFFFFF', 0.1, '#FFE3EF', 0.55, '#FFB2CC', 1, '#E86A93']);
    circle(c, 0, 0, r); c.fill();
    // 마카롱 크림 띠
    c.strokeStyle = 'rgba(255,249,236,.9)'; c.lineWidth = r * 0.3; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, r * 0.52, 0.35 + (opts.spin || 0) * 0.15, 2.1 + (opts.spin || 0) * 0.15); c.stroke();
    ink(c, Math.max(1.6, r * 0.2)); circle(c, 0, 0, r); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.92)'; ell(c, -r * 0.34, -r * 0.38, r * 0.32, r * 0.2, -0.6); c.fill();
    c.restore();
  }

  function drawFlipper(c, px, py, angle, len, side, t, active) {
    c.save();
    c.translate(px, py);
    c.rotate(angle);
    // 잔상
    if (active) {
      c.globalAlpha = 0.35; c.strokeStyle = '#FFE7A8'; c.lineWidth = 4; c.lineCap = 'round';
      for (var i = 0; i < 3; i++) {
        c.beginPath(); c.arc(0, 0, len * (0.45 + 0.2 * i), 0.32, 0.52); c.stroke();
      }
      c.globalAlpha = 1;
    }
    // 버터 쿠키 몸통 (캡슐)
    var w = 14;
    c.fillStyle = lg(c, 0, -w, 0, w, [0, active ? '#FFF2C4' : '#FFE6AD', 0.5, '#F6CB74', 1, '#D89A45']);
    rr(c, -w * 0.55, -w * 0.62, len + w * 0.55, w * 1.24, w * 0.62); c.fill();
    ink(c, 2.6); c.stroke();
    // 크림 필링 줄무늬
    c.fillStyle = active ? '#FFFFFF' : '#FFF6E6';
    rr(c, 8, -w * 0.24, len - 16, w * 0.48, w * 0.24); c.fill();
    c.strokeStyle = 'rgba(59,36,54,.35)'; c.lineWidth = 1.2; c.stroke();
    // 끝단 글로우
    c.fillStyle = active ? '#FFFFFF' : 'rgba(255,255,255,.65)';
    ell(c, len - w * 0.5, -w * 0.28, w * 0.34, w * 0.16, -0.4); c.fill();
    // 피벗 나사
    c.fillStyle = rg(c, -2, -2, 0.5, 0, 0, w * 0.7, ['#FFF6E6', '#E8B45E', '#B47431']);
    circle(c, 0, 0, w * 0.68); c.fill(); ink(c, 2.2); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.arc(0, 0, w * 0.3, 0.3, 5.4); c.stroke();
    c.restore();
  }

  // 슬링샷 (고정 삼각형) — side: 'left' | 'right'
  function slingPts(side) { var P = FIELD.slings[side]; return P; }
  function drawSling(c, side, t, pulse) {
    var P = slingPts(side), p = clamp(pulse || 0, 0, 1);
    c.save();
    c.beginPath(); c.moveTo(P[0][0], P[0][1]); c.lineTo(P[1][0], P[1][1]); c.lineTo(P[2][0], P[2][1]); c.closePath();
    c.fillStyle = lg(c, P[0][0], P[0][1], P[2][0], P[2][1], [0, p > 0.05 ? '#FFE9A8' : '#FFD98E', 1, '#F29A6C']);
    c.fill();
    if (p > 0.02) { c.globalAlpha = 0.8; c.fillStyle = '#FFF4C2'; c.fill(); c.globalAlpha = 1; }
    ink(c, 3); c.stroke();
    // 사탕 줄무늬
    c.save();
    c.beginPath(); c.moveTo(P[0][0], P[0][1]); c.lineTo(P[1][0], P[1][1]); c.lineTo(P[2][0], P[2][1]); c.closePath(); c.clip();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5;
    for (var i = -3; i < 8; i++) { c.beginPath(); c.moveTo(P[0][0] + i * 18 - 30, P[2][1]); c.lineTo(P[0][0] + i * 18 + 30, P[0][1]); c.stroke(); }
    c.restore();
    // 별 마크
    var mx = (P[0][0] + P[1][0] + P[2][0]) / 3, my = (P[0][1] + P[1][1] + P[2][1]) / 3;
    c.fillStyle = '#FFF7DC'; starPath(c, mx, my - 4, 11 + 2 * p, 5, 5, t * 0.4); c.fill(); ink(c, 2); c.stroke();
    c.restore();
  }

  // 짜는주머니 플런저 (x=363 레인) — charge 0..1
  function drawPlunger(c, x, y, charge, t, ready) {
    var ch = clamp(charge || 0, 0, 1);
    c.save();
    c.translate(x, y);
    // 레인 가이드 화살표
    c.globalAlpha = ready ? 0.75 + 0.2 * Math.sin(t * 5) : 0.25;
    c.fillStyle = '#FFF3D8';
    for (var i = 0; i < 3; i++) {
      var ay = -110 + i * 26;
      c.beginPath(); c.moveTo(0, ay - 9); c.lineTo(7, ay); c.lineTo(-7, ay); c.closePath(); c.fill();
    }
    c.globalAlpha = 1;
    // 주머니 몸통 (누르면 납작해짐)
    var sy = 1 - 0.32 * ch, top = -74 * sy, wTop = 10 + 4 * ch, wBot = 26;
    c.fillStyle = lg(c, -wBot, 0, wBot, 0, [0, '#FFE7EE', 0.5, '#FFFFFF', 1, '#F7B7CD']);
    c.beginPath();
    c.moveTo(-wTop, top); c.lineTo(wTop, top);
    c.quadraticCurveTo(wBot * 0.95, -24, wBot * 0.8, -2);
    c.quadraticCurveTo(0, 10, -wBot * 0.8, -2);
    c.quadraticCurveTo(-wBot * 0.95, -24, -wTop, top);
    c.closePath(); c.fill(); ink(c, 2.8); c.stroke();
    // 크림 줄무늬
    c.strokeStyle = '#F58FB0'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, -18); c.lineTo(10, -18); c.stroke();
    c.beginPath(); c.moveTo(-15, -34); c.lineTo(15, -34); c.stroke();
    // 금속 노즐
    c.fillStyle = lg(c, -6, 0, 6, 0, [0, '#DDE4EE', 0.5, '#FFFFFF', 1, '#9AA7B8']);
    c.beginPath(); c.moveTo(-6, top); c.lineTo(6, top); c.lineTo(3.5, top - 16); c.lineTo(-3.5, top - 16); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
    // 충전 별가루
    if (ch > 0.05) {
      c.globalAlpha = ch;
      sparkle(c, -16 - 8 * ch, top - 26, 5 + 5 * ch, '#FFE066', ch);
      sparkle(c, 14 + 8 * ch, top - 40 - 10 * ch, 4 + 4 * ch, '#FF9CC4', ch);
    }
    c.restore();
  }

  // ===========================================================================
  //  보스 오븐 4종
  // ===========================================================================
  function drawBoss(c, bossId, x, y, r, t, o) {
    o = o || {};
    var B = BOSS_MAP[bossId] || BOSSES[0];
    var sx = o.sx || 1, sy = o.sy || 1;
    var hurt = clamp(o.hurt || 0, 0, 1);
    var enrage = !!o.enrage;
    var hpRatio = o.hpRatio == null ? 1 : clamp(o.hpRatio, 0, 1);
    var look = o.look || { x: 0, y: 0 };
    var wob = Math.sin(t * 2.3) * 0.025;

    c.save();
    c.translate(x, y);
    c.scale(sx, sy);

    // 격노 오라
    if (enrage) {
      var au = 0.26 + 0.12 * Math.sin(t * 6);
      c.fillStyle = rg(c, 0, 0, r * 0.6, 0, 0, r * 1.6, [hexA(B.accent, au), hexA(B.accent, 0)]);
      circle(c, 0, 0, r * 1.6); c.fill();
    }

    // ---- 왕관 디저트 (몸통 뒤/위) ----
    c.save();
    c.translate(0, -r * 0.74);
    if (bossId === 'charlotte') {
      // 샤를로트: 레이디핑거 쿠키 울타리 + 딸기 크림
      for (var i = -4; i <= 4; i++) {
        c.save(); c.translate(i * r * 0.155, -Math.abs(i) * r * 0.02); c.rotate(i * 0.13);
        c.fillStyle = '#F6D79C'; rr(c, -r * 0.075, -r * 0.34, r * 0.15, r * 0.42, r * 0.07); c.fill(); ink(c, 2.2); c.stroke();
        c.restore();
      }
      c.fillStyle = '#FFF7EA'; circle(c, 0, -r * 0.38, r * 0.2); c.fill(); ink(c, 2.2); c.stroke();
      c.fillStyle = '#F2728C'; circle(c, 0, -r * 0.42, r * 0.12); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#7FBF7A'; ell(c, r * 0.06, -r * 0.53, r * 0.07, r * 0.035, -0.6); c.fill();
    } else if (bossId === 'tarte') {
      // 타르트: 커다란 딸기 왕관
      c.fillStyle = '#F9D79A'; rr(c, -r * 0.5, -r * 0.16, r * 1.0, r * 0.2, r * 0.08); c.fill(); ink(c, 2.4); c.stroke();
      c.fillStyle = lg(c, -r * 0.3, -r * 0.6, r * 0.3, -r * 0.1, [0, '#FF8AA0', 0.5, '#E63950', 1, '#B7223A']);
      c.beginPath(); c.moveTo(0, -r * 0.6);
      c.quadraticCurveTo(r * 0.36, -r * 0.46, r * 0.22, -r * 0.14);
      c.lineTo(-r * 0.22, -r * 0.14);
      c.quadraticCurveTo(-r * 0.36, -r * 0.46, 0, -r * 0.6); c.closePath(); c.fill(); ink(c, 2.6); c.stroke();
      c.fillStyle = '#FFE7B0';
      for (var s2 = 0; s2 < 5; s2++) { circle(c, -r * 0.14 + s2 * r * 0.07, -r * 0.34 - (s2 % 2) * r * 0.06, r * 0.018); c.fill(); }
      c.fillStyle = '#6BAE63'; starPath(c, 0, -r * 0.6, r * 0.15, r * 0.055, 5, 0.3 + wob); c.fill(); ink(c, 2); c.stroke();
    } else if (bossId === 'mille') {
      // 밀푀유: 겹겹 퍼프 + 말차 크림 + 찻잎
      for (var L = 0; L < 3; L++) {
        c.fillStyle = L % 2 ? '#F1E3B8' : '#D8B678';
        rr(c, -r * 0.5 + L * r * 0.03, -r * 0.16 - L * r * 0.16, r * 1.0 - L * r * 0.06, r * 0.11, r * 0.04); c.fill(); ink(c, 2.2); c.stroke();
        c.fillStyle = '#BFD898';
        rr(c, -r * 0.46 + L * r * 0.03, -r * 0.2 - L * r * 0.16, r * 0.92 - L * r * 0.06, r * 0.07, r * 0.03); c.fill();
      }
      c.fillStyle = '#6C9E55'; starPath(c, 0, -r * 0.72, r * 0.18, r * 0.07, 6, t * 0.5); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#E9C46A'; circle(c, 0, -r * 0.72, r * 0.05); c.fill();
    } else {
      // 퐁당: 초코 돔 + 금박 + 체리
      c.fillStyle = rg(c, -r * 0.18, -r * 0.42, r * 0.05, 0, -r * 0.26, r * 0.56, [0, '#A86A83', 0.4, '#6A3B50', 1, '#3D1F30']);
      c.beginPath(); c.arc(0, -r * 0.14, r * 0.42, Math.PI, 0); c.closePath(); c.fill(); ink(c, 2.8); c.stroke();
      // 흘러내리는 초코 드립
      c.fillStyle = '#6A3B50';
      for (var d = -2; d <= 2; d++) { var dl = r * (0.12 + (d === 0 ? 0.1 : 0.04 * Math.abs(d))); rr(c, d * r * 0.17 - r * 0.05, -r * 0.16, r * 0.1, dl, r * 0.05); c.fill(); }
      c.fillStyle = '#F2D27A'; starPath(c, -r * 0.18, -r * 0.44, r * 0.07, r * 0.025, 4, 0.4); c.fill();
      starPath(c, r * 0.2, -r * 0.36, r * 0.05, r * 0.02, 4, 1.1); c.fill();
      c.fillStyle = '#E85D75'; circle(c, 0, -r * 0.62, r * 0.11); c.fill(); ink(c, 2); c.stroke();
      c.strokeStyle = '#6C9E55'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -r * 0.72); c.quadraticCurveTo(r * 0.08, -r * 0.8, r * 0.16, -r * 0.76); c.stroke();
    }
    c.restore();

    // ---- 오븐 몸통 ----
    c.fillStyle = rg(c, -r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.08, [0, B.frost, 0.25, B.body, 0.85, B.body2, 1, B.body2]);
    circle(c, 0, 0, r); c.fill(); ink(c, 4.2); c.stroke();

    // 아래 베이스 받침
    c.fillStyle = B.body2; rr(c, -r * 0.62, r * 0.74, r * 1.24, r * 0.2, r * 0.1); c.fill(); ink(c, 3.4); c.stroke();
    c.fillStyle = '#FFE9B8'; rr(c, -r * 0.5, r * 0.79, r * 0.24, r * 0.1, r * 0.05); c.fill(); ink(c, 2); c.stroke();
    c.fillStyle = '#FFE9B8'; rr(c, r * 0.26, r * 0.79, r * 0.24, r * 0.1, r * 0.05); c.fill(); ink(c, 2); c.stroke();
    // 발
    c.fillStyle = B.body2; circle(c, -r * 0.52, r * 0.9, r * 0.1); c.fill(); ink(c, 2.6); c.stroke();
    circle(c, r * 0.52, r * 0.9, r * 0.1); c.fill(); ink(c, 2.6); c.stroke();

    // 손잡이 (오른쪽 파이프)
    c.fillStyle = '#E9C46A'; rr(c, r * 0.82, -r * 0.24, r * 0.42, r * 0.16, r * 0.08); c.fill(); ink(c, 3); c.stroke();
    c.fillStyle = '#E9C46A'; rr(c, r * 1.08, -r * 0.24, r * 0.16, r * 0.42, r * 0.08); c.fill(); ink(c, 3); c.stroke();

    // 노브 2개
    for (var k = 0; k < 2; k++) {
      var kx = (k ? 1 : -1) * r * 0.52, ky = r * 0.5;
      c.fillStyle = rg(c, kx - 3, ky - 3, 1, kx, ky, r * 0.2, ['#FFF4D8', '#E9C46A', '#A9792C']);
      circle(c, kx, ky, r * 0.16); c.fill(); ink(c, 2.6); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + Math.cos(t * (k ? -1 : 1) * 0.6 + k) * r * 0.11, ky + Math.sin(t * (k ? -1 : 1) * 0.6 + k) * r * 0.11); c.stroke();
    }

    // ---- 오븐 유리창 (얼굴) ----
    var wy = r * 0.1, wr = r * 0.5;
    c.fillStyle = rg(c, -wr * 0.3, wy - wr * 0.4, wr * 0.1, 0, wy, wr * 1.05, [0, hexA(B.frost, 0.95), 0.38, B.glass, 1, '#2a1822']);
    circle(c, 0, wy, wr); c.fill(); ink(c, 3.6); c.stroke();
    // 따뜻한 오븐 불빛
    c.fillStyle = rg(c, 0, wy + wr * 0.35, 2, 0, wy + wr * 0.3, wr * 0.95, [hexA(B.crown, 0.5), hexA(B.crown, 0)]);
    circle(c, 0, wy, wr); c.fill();
    // 오븐 도어 테 (금속 링)
    c.strokeStyle = B.body2; c.lineWidth = r * 0.09; c.beginPath(); c.arc(0, wy, wr + r * 0.06, 0, TAU); c.stroke();
    ink(c, 1.8); c.beginPath(); c.arc(0, wy, wr + r * 0.11, 0, TAU); c.stroke();
    // 유리 반사
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.arc(0, wy, wr * 0.78, -2.5, -1.6); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, wy, wr * 0.86, -2.3, -1.95); c.stroke();

    // 얼굴
    var ex = wr * 0.34, ey = wy - wr * 0.06;
    var lookX = clamp(look.x || 0, -1, 1) * wr * 0.05, lookY = clamp(look.y || 0, -1, 1) * wr * 0.04;
    for (var e = 0; e < 2; e++) {
      var exx = e ? ex : -ex;
      if (hurt > 0.25) {
        c.strokeStyle = '#FFF6E8'; c.lineWidth = 4.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(exx - 7, ey - 2); c.lineTo(exx + 7, ey - 8); c.moveTo(exx - 7, ey - 8); c.lineTo(exx + 7, ey - 2); c.stroke();
      } else {
        c.fillStyle = '#FFFDF8'; ell(c, exx, ey, wr * 0.19, wr * 0.23); c.fill(); ink(c, 2.2); c.stroke();
        c.fillStyle = '#2c1a28'; circle(c, exx + lookX, ey + lookY + 1, wr * 0.095); c.fill();
        c.fillStyle = '#FFFFFF'; circle(c, exx + lookX - 3, ey + lookY - 3, wr * 0.036); c.fill();
        if (enrage) {
          c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round';
          c.beginPath(); c.moveTo(exx - (e ? -1 : 1) * 10, ey - wr * 0.3); c.lineTo(exx + (e ? -1 : 1) * 9, ey - wr * 0.2); c.stroke();
        }
      }
    }
    // 볼터치
    c.fillStyle = 'rgba(255,127,160,.55)';
    ell(c, -wr * 0.52, wy + wr * 0.2, wr * 0.13, wr * 0.08); c.fill();
    ell(c, wr * 0.52, wy + wr * 0.2, wr * 0.13, wr * 0.08); c.fill();
    // 입
    c.strokeStyle = '#FFF6E8'; c.lineWidth = 3.4; c.lineCap = 'round';
    if (enrage) {
      c.fillStyle = '#2c1a28'; c.beginPath(); c.ellipse(0, wy + wr * 0.36, wr * 0.22, wr * 0.15, 0, 0, TAU); c.fill();
      c.fillStyle = '#FFF6E8';
      for (var tt = -1; tt <= 1; tt++) {
        c.beginPath(); c.moveTo(tt * wr * 0.11 - 4, wy + wr * 0.25); c.lineTo(tt * wr * 0.11 + 4, wy + wr * 0.25); c.lineTo(tt * wr * 0.11, wy + wr * 0.33); c.closePath(); c.fill();
      }
    } else if (hurt > 0.25) {
      c.beginPath(); c.arc(0, wy + wr * 0.42, wr * 0.12, 0, TAU); c.stroke();
    } else {
      c.beginPath(); c.arc(0, wy + wr * 0.24, wr * 0.2, 0.35, Math.PI - 0.35); c.stroke();
    }

    // ---- 균열 (체력이 줄면) ----
    if (hpRatio < 0.68) {
      c.save(); c.globalAlpha = clamp((0.68 - hpRatio) * 3.2, 0.25, 0.95); c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = 'round';
      var cr = [[-0.7, -0.5, -0.52, -0.3, -0.62, -0.12, -0.48, 0.04], [0.62, -0.62, 0.5, -0.42, 0.66, -0.3, 0.56, -0.12]];
      for (var ci = 0; ci < cr.length; ci++) {
        c.beginPath(); c.moveTo(cr[ci][0] * r, cr[ci][1] * r);
        for (var pj = 2; pj < cr[ci].length; pj += 2) c.lineTo(cr[ci][pj] * r, cr[ci][pj + 1] * r);
        c.stroke();
      }
      c.restore();
    }
    if (hpRatio < 0.34) {
      c.save(); c.globalAlpha = 0.8; c.strokeStyle = INK; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0.2 * r, 0.68 * r); c.lineTo(0.06 * r, 0.82 * r); c.lineTo(0.22 * r, 0.9 * r); c.stroke();
      c.restore();
    }

    // ---- 피격 플래시 ----
    if (hurt > 0.02) {
      c.save(); c.globalAlpha = hurt * 0.65; c.fillStyle = '#FFFFFF'; circle(c, 0, 0, r); c.fill(); c.restore();
    }

    // ---- 김 모락모락 ----
    for (var st = 0; st < 2; st++) {
      var ph = (t * (0.5 + st * 0.15) + st * 0.5) % 1;
      var px = (st ? 1 : -1) * (r * 0.62 + ph * r * 0.3), py = -r * 0.42 - ph * r * 0.5;
      c.save(); c.globalAlpha = (1 - ph) * 0.65; c.fillStyle = '#FFFFFF';
      circle(c, px, py, r * (0.09 + 0.08 * ph)); c.fill();
      circle(c, px + r * 0.08, py - r * 0.1, r * (0.06 + 0.06 * ph)); c.fill();
      c.restore();
    }
    c.restore();
  }

  // 슈가 갑옷 수정 (보스 하단 아크에 붙는다)
  function drawShield(c, x, y, r, t, idx) {
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(t * 2 + idx) * 0.08);
    var pulse = 0.55 + 0.2 * Math.sin(t * 4 + idx * 1.3);
    c.globalAlpha = pulse * 0.6; c.fillStyle = '#B9E6FF'; circle(c, 0, 0, r * 1.7); c.fill(); c.globalAlpha = 1;
    // 육각 수정
    c.beginPath();
    c.moveTo(0, -r); c.lineTo(r * 0.72, -r * 0.42); c.lineTo(r * 0.56, r * 0.5); c.lineTo(0, r); c.lineTo(-r * 0.56, r * 0.5); c.lineTo(-r * 0.72, -r * 0.42); c.closePath();
    c.fillStyle = lg(c, -r, -r, r, r, [0, '#FFFFFF', 0.35, '#CDEBFF', 0.7, '#8FC9F2', 1, '#6B9EE0']);
    c.fill(); ink(c, 2.8); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -r); c.lineTo(0, r); c.moveTo(0, -r * 0.1); c.lineTo(-r * 0.72, -r * 0.42); c.moveTo(0, -r * 0.1); c.lineTo(r * 0.72, -r * 0.42); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, -r * 0.26, -r * 0.3, r * 0.16, r * 0.3, -0.5); c.fill();
    c.restore();
  }

  // ===========================================================================
  //  4층 베이커리 타워 · 배경 · 타이틀/아틀리에 장면
  // ===========================================================================
  var TOWER = [
    { wall: '#FFE6B8', trim: '#F2B233', roof: '#F2728C', icon: 'cupcake' },
    { wall: '#FFD2DE', trim: '#E63950', roof: '#7FBF7A', icon: 'berry' },
    { wall: '#D9EBBE', trim: '#6C9E55', roof: '#E9C46A', icon: 'leaf' },
    { wall: '#6B3B54', trim: '#E9C46A', roof: '#E85D75', icon: 'choco' }
  ];

  function drawTowerIcon(c, kind, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (kind === 'cupcake') {
      c.fillStyle = '#F6D38C'; c.beginPath(); c.moveTo(-9, 0); c.lineTo(9, 0); c.lineTo(6, 12); c.lineTo(-6, 12); c.closePath(); c.fill(); ink(c, 1.8); c.stroke();
      c.fillStyle = '#FFB6CB'; circle(c, 0, -2, 8); c.fill(); ink(c, 1.8); c.stroke();
      c.fillStyle = '#E63950'; circle(c, 0, -9, 3); c.fill();
    } else if (kind === 'berry') {
      c.fillStyle = '#E63950'; c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(11, 0, 7, -7); c.quadraticCurveTo(0, -11, -7, -7); c.quadraticCurveTo(-11, 0, 0, 12); c.fill(); ink(c, 1.8); c.stroke();
      c.fillStyle = '#6BAE63'; starPath(c, 0, -8, 6, 2.4, 5, 0.2); c.fill(); ink(c, 1.4); c.stroke();
    } else if (kind === 'leaf') {
      c.fillStyle = '#6C9E55'; c.beginPath(); c.moveTo(-9, 8); c.quadraticCurveTo(-6, -10, 10, -10); c.quadraticCurveTo(8, 6, -9, 8); c.fill(); ink(c, 1.8); c.stroke();
      c.strokeStyle = '#EAF4D8'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-8, 7); c.lineTo(8, -8); c.stroke();
    } else {
      c.fillStyle = '#4A2638'; rr(c, -9, -8, 18, 20, 4); c.fill(); ink(c, 1.8); c.stroke();
      c.fillStyle = '#8A5170'; rr(c, -9, -8, 18, 6, 3); c.fill();
      c.fillStyle = '#E9C46A'; rr(c, -5, 4, 10, 5, 2); c.fill();
    }
    c.restore();
  }

  // 타워 모델 — cx 기준 중심, baseY 가 맨 아래층 바닥, s=1이면 높이 약 430
  function drawTower(c, cx, baseY, s, t, opts) {
    opts = opts || {};
    c.save();
    c.translate(cx, baseY);
    c.scale(s, s);
    var storyH = 84, storyW = [230, 204, 178, 152];
    var y = 0;
    // 그림자
    c.fillStyle = 'rgba(59,36,54,.2)'; ell(c, 0, 4, 140, 16); c.fill();
    for (var i = 0; i < 4; i++) {
      var w = storyW[i], h = storyH, T = TOWER[i];
      // 층 몸통
      c.fillStyle = lg(c, -w / 2, 0, w / 2, 0, [0, T.wall, 0.5, '#FFFFFF', 0.62, T.wall, 1, T.wall]);
      rr(c, -w / 2, y - h, w, h, 14); c.fill(); ink(c, 4); c.stroke();
      c.fillStyle = hexA(T.trim, 0.75); rr(c, -w / 2 + 4, y - 10, w - 8, 8, 4); c.fill();
      // 지붕 차양 (각 층 사이)
      c.fillStyle = T.roof;
      for (var a = 0; a < 9; a++) {
        var aw = (w + 16) / 9, ax = -w / 2 - 8 + a * aw;
        c.beginPath(); c.moveTo(ax, y - h + 2); c.quadraticCurveTo(ax + aw / 2, y - h + 14, ax + aw, y - h + 2); c.lineTo(ax + aw, y - h - 6); c.lineTo(ax, y - h - 6); c.closePath();
        c.fillStyle = a % 2 ? '#FFF7EA' : T.roof; c.fill();
      }
      ink(c, 2.6); c.stroke();
      // 창문 2개
      for (var wi = 0; wi < 2; wi++) {
        var wx = (wi ? 1 : -1) * w * 0.2, wy = y - h * 0.58;
        c.fillStyle = lg(c, 0, wy - 18, 0, wy + 16, [0, '#FFF9E8', 1, hexA(T.trim, 0.85)]);
        c.beginPath(); c.moveTo(wx - 15, wy + 14); c.lineTo(wx - 15, wy - 4); c.quadraticCurveTo(wx, wy - 22, wx + 15, wy - 4); c.lineTo(wx + 15, wy + 14); c.closePath(); c.fill(); ink(c, 2.6); c.stroke();
        c.strokeStyle = hexA(INK, 0.4); c.lineWidth = 1.6; c.beginPath(); c.moveTo(wx, wy - 16); c.lineTo(wx, wy + 14); c.moveTo(wx - 15, wy + 2); c.lineTo(wx + 15, wy + 2); c.stroke();
        // 불 켜진 창
        if (opts.glow === i) { c.fillStyle = 'rgba(255,236,150,.5)'; c.fill(); }
      }
      // 가운데 아이콘 문패
      c.fillStyle = '#FFF7EA'; circle(c, 0, y - h * 0.5, 15); c.fill(); ink(c, 2.6); c.stroke();
      drawTowerIcon(c, T.icon, 0, y - h * 0.5 - 1, 0.95);
      if (opts.glow === i) {
        c.save(); c.globalAlpha = 0.55 + 0.25 * Math.sin(t * 4); c.strokeStyle = '#FFE066'; c.lineWidth = 6;
        rr(c, -w / 2 - 4, y - h - 8, w + 8, h + 12, 18); c.stroke(); c.restore();
      }
      y -= h;
    }
    // 꼭대기 지붕 + 황금 마카롱
    c.fillStyle = '#F2728C';
    c.beginPath(); c.moveTo(-96, y + 4); c.quadraticCurveTo(-40, y - 36, 0, y - 62); c.quadraticCurveTo(40, y - 36, 96, y + 4); c.closePath(); c.fill(); ink(c, 4); c.stroke();
    c.fillStyle = '#FFE066';
    for (var d = 0; d < 5; d++) { circle(c, -60 + d * 30, y - 8 - Math.abs(d - 2) * 4, 5); c.fill(); }
    // 황금 마카롱
    c.save(); c.translate(0, y - 76 + Math.sin(t * 2) * 3);
    c.globalAlpha = 0.4 + 0.15 * Math.sin(t * 3); c.fillStyle = '#FFE066'; circle(c, 0, 0, 44); c.fill(); c.globalAlpha = 1;
    drawMacaron(c, 0, 0, 24, 'lemon', t, { squash: 0.08 * Math.sin(t * 2.4) });
    c.restore();
    // 깃발
    c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, y - 104); c.lineTo(0, y - 128); c.stroke();
    c.fillStyle = '#7FD3C9'; c.beginPath(); c.moveTo(0, y - 128); c.lineTo(22, y - 121); c.lineTo(0, y - 113); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
    c.restore();
  }

  // ---- 층별 배경 (390×800 오프스크린 캐시) ----
  var BG_CACHE = {};
  var BG_PAL = [
    { top: '#FFFCF6', mid: '#FFF3E2', bot: '#FFE6CB', wall: '#FFFBF2', stripe: '#FFF0DC', trim: '#F2B233', winA: '#FFFDF6', winB: '#FFF0C4', floor: '#F6DCB8', floor2: '#E0B583' },
    { top: '#FFF7FA', mid: '#FFE6EE', bot: '#FFD2DF', wall: '#FFF3F7', stripe: '#FFE6EE', trim: '#E63950', winA: '#FFFDF6', winB: '#E8F8E0', floor: '#F2CBD6', floor2: '#D9A2B0' },
    { top: '#FBFCF4', mid: '#F0F7E2', bot: '#DCEBC4', wall: '#F8FBEF', stripe: '#EAF3D9', trim: '#6C9E55', winA: '#FFFDF2', winB: '#E4F2C8', floor: '#C9DDAE', floor2: '#A2BC86' },
    { top: '#6B465C', mid: '#4E2B3E', bot: '#33192A', wall: '#5A334A', stripe: '#4F2B40', trim: '#E9C46A', winA: '#FFE9B8', winB: '#8A4B65', floor: '#412434', floor2: '#2B1422' }
  ];

  function buildBg(idx) {
    var pal = BG_PAL[idx] || BG_PAL[0];
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    // 벽 그라데이션
    c.fillStyle = lg(c, 0, 0, 0, H, [0, pal.top, 0.45, pal.mid, 1, pal.bot]); c.fillRect(0, 0, W, H);
    // 벽지 세로 줄무늬
    c.fillStyle = hexA(pal.stripe, 0.42);
    for (var x = 0; x < W; x += 46) c.fillRect(x, 0, 20, H);
    // 큰 아치 창 (보스 뒤)
    var wx = 177, wy = 190;
    c.save();
    c.fillStyle = rg(c, wx, wy - 20, 10, wx, wy, 150, [pal.winA, pal.winB]);
    c.beginPath(); c.moveTo(wx - 104, wy + 84); c.lineTo(wx - 104, wy - 12); c.quadraticCurveTo(wx, wy - 106, wx + 104, wy - 12); c.lineTo(wx + 104, wy + 84); c.closePath(); c.fill();
    ink(c, 5); c.strokeStyle = hexA(pal.trim, 0.85); c.stroke();
    ink(c, 2); c.stroke();
    // 창살 + 빛살
    c.save(); c.beginPath(); c.moveTo(wx - 104, wy + 84); c.lineTo(wx - 104, wy - 12); c.quadraticCurveTo(wx, wy - 106, wx + 104, wy - 12); c.lineTo(wx + 104, wy + 84); c.closePath(); c.clip();
    c.strokeStyle = hexA(pal.trim, 0.3); c.lineWidth = 2.5;
    for (var r = 0; r < 7; r++) {
      var a = -Math.PI + r * Math.PI / 6;
      c.beginPath(); c.moveTo(wx, wy + 26); c.lineTo(wx + Math.cos(a) * 170, wy + 26 + Math.sin(a) * 170); c.stroke();
    }
    c.beginPath(); c.moveTo(wx, wy - 106); c.lineTo(wx, wy + 84); c.stroke();
    c.beginPath(); c.moveTo(wx - 104, wy + 26); c.lineTo(wx + 104, wy + 26); c.stroke();
    c.restore();
    c.restore();

    // 층별 장식
    if (idx === 0) {
      for (var s = 0; s < 2; s++) {
        var sx0 = s ? 310 : 28;
        c.fillStyle = '#EBC08A'; rr(c, sx0, 300, s ? 52 : 50, 8, 3); c.fill(); c.fillStyle = hexA('#8B5A2B', 0.35); rr(c, sx0, 308, s ? 52 : 50, 4, 2); c.fill();
        c.fillStyle = '#F29BB1'; rr(c, sx0 + 8, 276, 14, 24, 6); c.fill(); ink(c, 2); c.stroke();
        c.fillStyle = '#FFE7A0'; rr(c, sx0 + 26, 280, 12, 20, 5); c.fill(); ink(c, 2); c.stroke();
        drawMacaron(c, sx0 + 24, 402 + s * 76, 10, s ? 'rose' : 'strawberry', 0, {});
      }
    } else if (idx === 1) {
      // 유리온실 격자
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4;
      for (var gx = -200; gx < 600; gx += 110) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx + 300, H); c.stroke(); }
      // 딸기 넝쿨
      for (var v = 0; v < 5; v++) {
        var vx = 24 + v * 86, vy = 240 + (v % 2) * 22;
        c.strokeStyle = '#6BAE63'; c.lineWidth = 3; c.beginPath(); c.moveTo(vx, 96); c.quadraticCurveTo(vx + 14, vy - 80, vx + 4, vy); c.stroke();
        c.fillStyle = '#E63950'; c.beginPath(); c.arc(vx + 4, vy + 8, 6, 0, TAU); c.fill(); ink(c, 1.6); c.stroke();
        c.fillStyle = '#6BAE63'; ell(c, vx + 2, vy + 1, 9, 4, 0.4); c.fill();
      }
    } else if (idx === 2) {
      // 대나무
      for (var b = 0; b < 2; b++) {
        var bx = b ? 322 : 26;
        c.strokeStyle = '#7FAE68'; c.lineWidth = 11; c.lineCap = 'round';
        for (var seg = 0; seg < 6; seg++) { c.beginPath(); c.moveTo(bx + (seg % 2) * 3, 110 + seg * 104); c.lineTo(bx + ((seg + 1) % 2) * 3, 110 + seg * 104 + 98); c.stroke(); }
        c.fillStyle = '#9CCB80';
        for (var lf = 0; lf < 4; lf++) { ell(c, bx + (lf % 2 ? 16 : -16), 180 + lf * 112, 16, 5, lf % 2 ? 0.5 : -0.5); c.fill(); }
      }
      // 다다미 바닥 결
      c.strokeStyle = 'rgba(90,120,60,.26)'; c.lineWidth = 2;
      for (var ty = 700; ty < 800; ty += 22) { c.beginPath(); c.moveTo(0, ty); c.lineTo(W, ty); c.stroke(); }
    } else {
      // 왕실 커튼 + 샹들리에 + 금장식
      for (var cu = 0; cu < 2; cu++) {
        var cx0 = cu ? W : 0, dir = cu ? -1 : 1;
        c.fillStyle = lg(c, cx0, 0, cx0 + dir * 66, 0, [0, '#8C2F4C', 1, '#5D1D34']);
        c.beginPath(); c.moveTo(cx0, 90); c.quadraticCurveTo(cx0 + dir * 52, 300, cx0 + dir * 16, 470); c.quadraticCurveTo(cx0 + dir * 44, 500, cx0 + dir * 20, 560); c.lineTo(cx0, 560); c.closePath(); c.fill(); ink(c, 3);
        c.strokeStyle = '#E9C46A'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx0 + dir * 6, 130); c.quadraticCurveTo(cx0 + dir * 44, 320, cx0 + dir * 16, 466); c.stroke();
      }
      c.fillStyle = '#E9C46A'; c.beginPath(); c.moveTo(177, 84); c.lineTo(190, 96); c.lineTo(177, 108); c.lineTo(164, 96); c.closePath(); c.fill(); ink(c, 2);
      for (var ch = 0; ch < 5; ch++) { c.fillStyle = '#FFE9A8'; circle(c, 120 + ch * 28, 84 + Math.abs(ch - 2) * 7 + 10, 3.6); c.fill(); }
      c.fillStyle = 'rgba(233,196,106,.35)';
      for (var st4 = 0; st4 < 12; st4++) sparkle(c, 26 + (st4 * 83) % 340, 240 + (st4 * 59) % 300, 4 + (st4 % 3) * 2, '#FFE9A8', 0.5);
    }

    // 바닥
    c.fillStyle = lg(c, 0, 690, 0, H, [0, pal.floor, 1, pal.floor2]); c.fillRect(0, 700, W, H - 700);
    c.strokeStyle = hexA(pal.floor2, 0.7); c.lineWidth = 2;
    for (var tx = -40; tx < W + 60; tx += 48) { c.beginPath(); c.moveTo(tx, 700); c.lineTo(tx + 26, H); c.stroke(); }
    c.beginPath(); c.moveTo(0, 700); c.lineTo(W, 700); c.stroke();

    // 필드 프레임 (좌우 벽 · 천장 · 레인 칸막이 · 바깥 벽)
    c.fillStyle = lg(c, 0, 0, 12, 0, [0, pal.floor2, 0.5, pal.trim, 1, pal.floor2]); c.fillRect(0, 0, 12, H);
    c.fillStyle = lg(c, 382, 0, 390, 0, [0, pal.floor2, 0.5, pal.trim, 1, pal.floor2]); c.fillRect(382, 0, 8, H);
    c.fillStyle = lg(c, 0, 0, 0, 88, [0, pal.floor2, 0.55, pal.trim, 1, pal.floor2]); c.fillRect(0, 0, W, 88);
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 88); c.lineTo(W, 88); c.stroke();
    c.beginPath(); c.moveTo(0, 88); c.lineTo(0, H); c.moveTo(390, 88); c.lineTo(390, H); c.moveTo(12, 88); c.lineTo(12, 700); c.moveTo(382, 88); c.lineTo(382, 700); c.stroke();
    // 레인
    c.fillStyle = hexA(pal.winB, 0.55); c.fillRect(348, 132, 34, 592);
    c.fillStyle = lg(c, 344, 0, 348, 0, [0, pal.floor2, 1, pal.trim]); c.fillRect(344, 132, 4, 592);
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(344, 132); c.lineTo(344, 724); c.moveTo(382, 88); c.lineTo(382, 724); c.stroke();
    c.fillStyle = pal.floor2; rr(c, 348, 690, 34, 12, 4); c.fill(); ink(c, 2.4); c.stroke();
    // 레인 상단 가이드 아치 (발사 후 좌회전)
    c.save();
    c.strokeStyle = hexA(pal.floor2, 1); c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(352, 158); c.quadraticCurveTo(352, 104, 306, 98); c.stroke();
    c.strokeStyle = pal.trim; c.lineWidth = 8;
    c.beginPath(); c.moveTo(352, 158); c.quadraticCurveTo(352, 104, 306, 98); c.stroke();
    c.strokeStyle = hexA('#FFFFFF', 0.5); c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(350, 152); c.quadraticCurveTo(350, 106, 308, 101); c.stroke();
    c.fillStyle = pal.trim;
    c.beginPath(); c.moveTo(300, 98); c.lineTo(316, 86); c.lineTo(318, 106); c.closePath(); c.fill(); ink(c, 2); c.stroke();
    c.restore();

    // 가장자리 비네트
    c.fillStyle = rg(c, 177, 420, 150, 177, 420, 420, ['rgba(0,0,0,0)', 'rgba(60,30,50,.16)']); c.fillRect(0, 0, W, H);
    return cv;
  }

  function getBg(idx) {
    idx = ((idx % BG_PAL.length) + BG_PAL.length) % BG_PAL.length;
    if (!BG_CACHE[idx]) BG_CACHE[idx] = buildBg(idx);
    return BG_CACHE[idx];
  }
  function clearBgCache() { BG_CACHE = {}; }

  function drawBackground(c, floorIdx, t) {
    var idx = ((floorIdx | 0) % 4 + 4) % 4;
    c.drawImage(getBg(idx), 0, 0, W, H);
    // 반짝이는 가루 (살아있는 배경)
    c.save();
    for (var i = 0; i < 10; i++) {
      var sx = 24 + ((i * 97 + idx * 31) % 336), sy = 110 + ((i * 61 + idx * 47) % 460);
      var a = 0.18 + 0.22 * Math.sin(t * 1.6 + i * 1.7);
      if (a > 0.05) sparkle(c, sx, sy, 3 + (i % 3) * 1.6, idx === 3 ? '#FFE9A8' : '#FFFFFF', a);
    }
    c.restore();
  }

  // ---- 타이틀 장면 (390×800) ----
  function drawTitleScene(c, t) {
    // 하늘
    c.fillStyle = lg(c, 0, 0, 0, H, [0, '#FFE3EE', 0.28, '#FFD2C4', 0.6, '#F7C4DA', 0.85, '#E9C7F0', 1, '#D9B8EE']);
    c.fillRect(0, 0, W, H);
    // 부드러운 빛살
    c.save(); c.translate(195, -40); c.rotate(Math.sin(t * 0.15) * 0.06);
    for (var i = 0; i < 7; i++) {
      c.rotate(TAU / 7);
      c.fillStyle = 'rgba(255,255,255,.14)';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(60, 760); c.lineTo(130, 760); c.closePath(); c.fill();
    }
    c.restore();
    // 크림 구름
    creamCloud(c, 52, 236, 1.05, 0.92);
    creamCloud(c, 336, 286, 0.95, 0.88);
    creamCloud(c, 60, 420, 0.8, 0.72);
    // 별가루
    for (var s = 0; s < 18; s++) {
      var sx = (s * 83 + 20) % 370 + 8, sy = 120 + (s * 57) % 380;
      sparkle(c, sx, sy, 3 + (s % 3) * 2, s % 3 === 0 ? '#FFF6C8' : '#FFFFFF', 0.45 + 0.3 * Math.sin(t * 2 + s));
    }
    // 타워
    drawTower(c, 195, 516, 0.63, t, { glow: Math.floor((t * 0.35) % 4) });

    // 마카롱 구슬 궤적 (짜는주머니 → 타워 꼭대기)
    var p0 = { x: 80, y: 420 }, p2 = { x: 195, y: 286 }, p1 = { x: 122, y: 268 };
    c.save();
    c.setLineDash([3, 7]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(p0.x, p0.y); c.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y); c.stroke();
    c.setLineDash([]);
    for (var b = 0; b < 3; b++) {
      var u = ((t * 0.42 + b * 0.33) % 1), iu = 1 - u;
      var bx = iu * iu * p0.x + 2 * iu * u * p1.x + u * u * p2.x;
      var by = iu * iu * p0.y + 2 * iu * u * p1.y + u * u * p2.y;
      c.globalAlpha = 0.55 + 0.45 * Math.sin(u * Math.PI);
      drawBall(c, bx, by, 8 + 2 * Math.sin(u * Math.PI), t, { spin: u * 6 });
    }
    c.restore();

    // 히어로 마들렌 (왼쪽 구름 위)
    creamCloud(c, 58, 492, 0.72, 0.95);
    drawHero(c, 56, 488, 0.62, t, {});
    // 고양이 몽쉘 (오른쪽 구름 위)
    creamCloud(c, 332, 496, 0.66, 0.9);
    drawCat(c, 332, 494, 0.7, t, {});

    // 팝아트 말풍선
    drawBubble(c, 96, 336, 'READY?', { fill: '#FFFDF6', accent: '#F2728C', scale: 0.92, rot: -0.08, tail: -0.6 });
    drawBubble(c, 300, 372, 'SLAM!', { fill: '#FFE066', accent: '#E85D75', scale: 0.95, rot: 0.07, tail: 0.5 });
    drawBubble(c, 300, 246, 'CRUNCH!', { fill: '#FFD3E4', accent: '#6C9E55', scale: 0.82, rot: 0.05, tail: -0.2 });

    // 대각선 광택
    c.save(); c.globalAlpha = 0.08; c.fillStyle = '#FFFFFF';
    c.beginPath(); c.moveTo(-40, 260); c.lineTo(200, 60); c.lineTo(280, 60); c.lineTo(-40, 400); c.closePath(); c.fill();
    c.restore();
    // 위아래 비네트 (DOM 타이틀 가독성)
    c.fillStyle = lg(c, 0, 0, 0, H, [0, 'rgba(58,28,52,.62)', 0.26, 'rgba(58,28,52,.1)', 0.52, 'rgba(58,28,52,0)', 0.66, 'rgba(58,28,52,.55)', 1, 'rgba(40,18,40,.95)']);
    c.fillRect(0, 0, W, H);
  }

  // ---- 아틀리에(허브) 장면 284×168 ----
  function drawAtelierScene(c, w, h, t) {
    w = w || 284; h = h || 168;
    c.save();
    c.fillStyle = lg(c, 0, 0, 0, h, [0, '#FFF3DE', 0.6, '#FFD9E2', 1, '#F6B9CC']); c.fillRect(0, 0, w, h);
    // 창문
    c.fillStyle = '#FFF9E8'; rr(c, 14, 14, 84, 62, 12); c.fill(); ink(c, 3); c.stroke();
    c.fillStyle = '#FFE066'; circle(c, 56, 40, 16); c.fill();
    c.fillStyle = '#FFFFFF'; for (var k = 0; k < 3; k++) { circle(c, 28 + k * 22, 62, 12); c.fill(); }
    // 선반 + 마카롱
    c.fillStyle = '#E2B581'; rr(c, 112, 44, 158, 7, 3); c.fill();
    var cols = ['vanilla', 'strawberry', 'matcha', 'chocolate', 'lemon', 'rose'];
    for (var m = 0; m < 6; m++) drawMacaron(c, 126 + m * 25, 36, 9.5, cols[m], t, { squash: 0.06 * Math.sin(t * 2 + m) });
    // 탑 미니어처
    drawTower(c, 62, h - 12, 0.3, t, { glow: Math.floor((t * 0.5) % 4) });
    // 마들렌 + 몽쉘
    drawHero(c, 138, h - 12, 0.46, t, {});
    drawCat(c, 178, h - 12, 0.55, t, {});
    // 팝아트 별
    sparkle(c, 226, 78, 9, '#FFF6C8', 0.8 + 0.2 * Math.sin(t * 3));
    sparkle(c, 262, 104, 6, '#FFFFFF', 0.7);
    ink(c, 3); c.strokeStyle = INK; c.strokeRect(1.5, 1.5, w - 3, h - 3);
    c.restore();
  }

  // ===========================================================================
  //  캐릭터 — 파티시에 마들렌 · 고양이 몽쉘 · 초상화
  // ===========================================================================
  function drawHero(c, x, y, s, t, o) {
    o = o || {};
    var bob = Math.sin(t * 2.2) * 1.5;
    c.save(); c.translate(x, y + bob); c.scale(s * (o.flip ? -1 : 1), s);
    // 그림자
    c.fillStyle = 'rgba(59,36,54,.16)'; ell(c, 0, 2, 26, 6); c.fill();
    // 다리 · 신발
    c.fillStyle = '#FFE3CF'; rr(c, -11, -22, 8, 16, 4); c.fill(); ink(c, 2); c.stroke();
    rr(c, 3, -22, 8, 16, 4); c.fill(); ink(c, 2); c.stroke();
    c.fillStyle = '#B5685A'; ell(c, -8, -4, 8, 5); c.fill(); ink(c, 2); c.stroke();
    ell(c, 8, -4, 8, 5); c.fill(); ink(c, 2); c.stroke();
    // 원피스 (크림) + 핑크 앞치마
    c.fillStyle = lg(c, -22, -58, 22, -16, [0, '#FFFDF6', 1, '#FFE9DC']);
    c.beginPath(); c.moveTo(-13, -58); c.lineTo(13, -58); c.lineTo(24, -18); c.quadraticCurveTo(0, -10, -24, -18); c.closePath(); c.fill(); ink(c, 2.6); c.stroke();
    c.fillStyle = '#F79DB9';
    c.beginPath(); c.moveTo(-10, -52); c.lineTo(10, -52); c.lineTo(14, -20); c.quadraticCurveTo(0, -15, -14, -20); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
    c.fillStyle = '#FFF3F7'; rr(c, -6, -36, 12, 9, 3); c.fill(); ink(c, 1.6); c.stroke();
    // 왼팔 (허리)
    c.fillStyle = '#FFE3CF'; rr(c, -22, -50, 8, 22, 4); c.fill(); ink(c, 2); c.stroke();
    // 오른팔 (짜는주머니를 든)
    c.save(); c.translate(15, -45); c.rotate(-0.5);
    c.fillStyle = '#FFE3CF'; rr(c, -3, -2, 8, 20, 4); c.fill(); ink(c, 2); c.stroke();
    // 짜는주머니
    c.fillStyle = lg(c, -8, 0, 8, 0, [0, '#FFE7EE', 0.5, '#FFFFFF', 1, '#F7B7CD']);
    c.beginPath(); c.moveTo(-7, -14); c.lineTo(7, -14); c.quadraticCurveTo(10, -2, 0, -22); c.quadraticCurveTo(-10, -2, -7, -14); c.closePath();
    c.beginPath(); c.moveTo(-6, -12); c.lineTo(6, -12); c.lineTo(2, -30); c.lineTo(-2, -30); c.closePath(); c.fill(); ink(c, 2); c.stroke();
    c.fillStyle = '#F58FB0'; circle(c, 0, -31, 3.4); c.fill();
    c.restore();
    // 머리
    c.fillStyle = '#FFE3CF'; circle(c, 0, -80, 21); c.fill(); ink(c, 2.8); c.stroke();
    // 머리카락 (밤색 번 + 앞머리)
    c.fillStyle = '#A85C4E';
    circle(c, -20, -92, 10); c.fill(); ink(c, 2.2); c.stroke();
    circle(c, 20, -92, 10); c.fill(); ink(c, 2.2); c.stroke();
    c.beginPath(); c.moveTo(-21, -82); c.quadraticCurveTo(-18, -104, 0, -102); c.quadraticCurveTo(18, -104, 21, -82); c.quadraticCurveTo(8, -92, 0, -86); c.quadraticCurveTo(-8, -92, -21, -82); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
    // 눈 · 볼 · 입
    c.fillStyle = '#3B2436'; ell(c, -7.5, -78, 3.2, 4.6); c.fill(); ell(c, 7.5, -78, 3.2, 4.6); c.fill();
    c.fillStyle = '#FFFFFF'; circle(c, -8.4, -80, 1.6); c.fill(); circle(c, 6.6, -80, 1.6); c.fill();
    c.fillStyle = 'rgba(247,143,176,.6)'; circle(c, -12.5, -72, 3.6); c.fill(); circle(c, 12.5, -72, 3.6); c.fill();
    c.strokeStyle = '#B5455F'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.arc(0, -71, 4, 0.3, Math.PI - 0.3); c.stroke();
    // 셰프 모자
    c.fillStyle = '#FFFDF8';
    circle(c, -11, -104, 9); c.fill(); circle(c, 0, -110, 11); c.fill(); circle(c, 11, -104, 9); c.fill();
    rr(c, -14, -104, 28, 9, 4); c.fill(); ink(c, 2.4); c.stroke();
    c.strokeStyle = '#F2728C'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-13, -99); c.lineTo(13, -99); c.stroke();
    c.restore();
  }

  function drawCat(c, x, y, s, t, o) {
    var bob = Math.sin(t * 1.8 + 1) * 1.2;
    c.save(); c.translate(x, y + bob); c.scale(s * (o && o.flip ? -1 : 1), s);
    c.fillStyle = 'rgba(59,36,54,.15)'; ell(c, 0, 2, 20, 5); c.fill();
    // 꼬리
    c.strokeStyle = '#FFF0D6'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(14, -12); c.quadraticCurveTo(32, -18, 28 + Math.sin(t * 3) * 3, -36); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2;
    // 몸통
    c.fillStyle = '#FFF3DC'; ell(c, 0, -20, 17, 21); c.fill(); ink(c, 2.6); c.stroke();
    // 앞발
    c.fillStyle = '#FFF9EC'; ell(c, -8, -3, 6, 4); c.fill(); ink(c, 2); c.stroke(); ell(c, 8, -3, 6, 4); c.fill(); ink(c, 2); c.stroke();
    // 목수건
    c.fillStyle = '#8FD6C4'; c.beginPath(); c.moveTo(-14, -34); c.lineTo(14, -34); c.lineTo(4, -24); c.lineTo(-4, -24); c.closePath(); c.fill(); ink(c, 2); c.stroke();
    // 머리
    c.fillStyle = '#FFF3DC'; circle(c, 0, -46, 16); c.fill(); ink(c, 2.6); c.stroke();
    // 귀
    c.fillStyle = '#FFF3DC'; c.beginPath(); c.moveTo(-14, -54); c.lineTo(-9, -68); c.lineTo(-2, -58); c.closePath(); c.fill(); ink(c, 2.4); c.stroke();
    c.beginPath(); c.moveTo(14, -54); c.lineTo(9, -68); c.lineTo(2, -58); c.closePath(); c.fill(); ink(c, 2.4); c.stroke();
    c.fillStyle = '#F7A8BC'; circle(c, -9, -58, 2.4); c.fill(); circle(c, 9, -58, 2.4); c.fill();
    // 눈 (윙크)
    c.strokeStyle = '#3B2436'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.arc(-6, -47, 3.4, 0.2, Math.PI - 0.2); c.stroke();
    c.beginPath(); c.arc(6, -47, 3.4, 0.2, Math.PI - 0.2); c.stroke();
    c.fillStyle = '#3B2436'; circle(c, 0, -42, 1.8); c.fill();
    c.strokeStyle = '#B5455F'; c.lineWidth = 1.8; c.beginPath(); c.arc(-2.6, -40.5, 2.6, 0.2, Math.PI - 0.2); c.stroke(); c.beginPath(); c.arc(2.6, -40.5, 2.6, 0.2, Math.PI - 0.2); c.stroke();
    c.strokeStyle = 'rgba(59,36,54,.6)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-16, -42); c.lineTo(-25, -44); c.moveTo(-16, -39); c.lineTo(-25, -38); c.moveTo(16, -42); c.lineTo(25, -44); c.moveTo(16, -39); c.lineTo(25, -38); c.stroke();
    // 미니 셰프 모자
    c.fillStyle = '#FFFDF8'; circle(c, -5, -64, 5); c.fill(); circle(c, 5, -64, 5); c.fill(); circle(c, 0, -68, 6); c.fill();
    rr(c, -8, -64, 16, 6, 3); c.fill(); ink(c, 1.8); c.stroke();
    c.restore();
  }

  // ---- 초상화 (스토리) — size×size 정사각 캔버스에 원형 프레임 ----
  function drawPortrait(c, who, size, t) {
    var s = size, cx = s / 2, cy = s / 2, r = s * 0.46;
    c.save();
    c.clearRect(0, 0, s, s);
    var pal = { madeleine: ['#FFF1E0', '#FFD1A8'], cat: ['#EFFFF9', '#BDEBDD'], golden: ['#FFF8DC', '#FFE066'] };
    var bossId = null;
    if (who && who.indexOf('boss:') === 0) bossId = who.slice(5);
    var p = bossId ? (function () { var B = BOSS_MAP[bossId]; return [hexA(B.frost, 1), hexA(B.body, 1)]; })() : (pal[who] || pal.madeleine);
    // 배경 원
    c.fillStyle = rg(c, cx - r * 0.3, cy - r * 0.35, 4, cx, cy, r, [p[0], p[1]]); circle(c, cx, cy, r); c.fill();
    // 배경 무늬
    c.save(); circle(c, cx, cy, r); c.clip();
    c.globalAlpha = 0.2; c.fillStyle = '#FFFFFF';
    for (var i = 0; i < 6; i++) { circle(c, cx - r + i * r * 0.42, cy + r * 0.7, r * 0.3); c.fill(); }
    c.restore();
    // 인물
    if (bossId) {
      drawBoss(c, bossId, cx, cy + s * 0.03, s * 0.31, t, { look: { x: 0, y: 0.1 } });
    } else if (who === 'cat') {
      drawCat(c, cx, cy + s * 0.4, s * 0.0125, t, {});
    } else if (who === 'golden') {
      drawMacaron(c, cx, cy + 2, s * 0.24, 'lemon', t, { squash: 0.08 * Math.sin(t * 2) });
      sparkle(c, cx - s * 0.26, cy - s * 0.24, s * 0.05, '#FFFFFF', 0.9);
      sparkle(c, cx + s * 0.27, cy + s * 0.1, s * 0.04, '#FFF6C8', 0.8);
    } else {
      drawHero(c, cx, cy + s * 0.42, s * 0.0118, t, {});
    }
    // 프레임
    ink(c, s * 0.035); circle(c, cx, cy, r); c.stroke();
    c.strokeStyle = '#FFF7E2'; c.lineWidth = s * 0.015; circle(c, cx, cy, r * 0.93); c.stroke();
    c.restore();
  }

  // ---- 팝아트 말풍선 ----
  function drawBubble(c, x, y, text, opts) {
    opts = opts || {};
    var sc = opts.scale || 1;
    var fs = 15 * sc;
    c.save();
    c.translate(x, y); c.rotate(opts.rot || 0);
    c.font = '900 ' + fs + 'px ' + FONT;
    var tw = c.measureText(text).width;
    var pw = tw + 24 * sc, ph = 30 * sc;
    // 그림자 (팝아트 오프셋)
    c.fillStyle = opts.accent || '#F2728C';
    rr(c, -pw / 2 + 4 * sc, -ph / 2 + 4 * sc, pw, ph, 12 * sc); c.fill();
    // 꼬리
    var tail = opts.tail == null ? 0 : opts.tail;
    if (tail) {
      c.beginPath(); c.moveTo(tail * pw * 0.28 - 8 * sc, ph / 2 - 2); c.lineTo(tail * pw * 0.42, ph / 2 + 13 * sc); c.lineTo(tail * pw * 0.28 + 10 * sc, ph / 2 - 2); c.closePath();
      c.fillStyle = opts.fill || '#FFFDF6'; c.fill(); ink(c, 3 * sc); c.stroke();
    }
    c.fillStyle = opts.fill || '#FFFDF6';
    rr(c, -pw / 2, -ph / 2, pw, ph, 12 * sc); c.fill();
    ink(c, 3 * sc); c.stroke();
    // 안쪽 강조선
    c.strokeStyle = hexA(opts.accent || '#F2728C', 0.55); c.lineWidth = 2 * sc;
    rr(c, -pw / 2 + 4 * sc, -ph / 2 + 4 * sc, pw - 8 * sc, ph - 8 * sc, 8 * sc); c.stroke();
    c.fillStyle = opts.color || INK; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, 0, 1 * sc);
    c.restore();
  }

  // ---- 아이콘 · 효과 ----
  function drawHeart(c, x, y, r, filled, t) {
    c.save(); c.translate(x, y);
    var sc = filled ? 1 + 0.06 * Math.sin((t || 0) * 4 + x) : 1;
    c.scale(sc, sc);
    c.beginPath();
    c.moveTo(0, r * 0.9);
    c.bezierCurveTo(-r * 1.3, 0, -r * 0.7, -r * 1.05, 0, -r * 0.35);
    c.bezierCurveTo(r * 0.7, -r * 1.05, r * 1.3, 0, 0, r * 0.9);
    c.closePath();
    c.fillStyle = filled ? rg(c, -r * 0.3, -r * 0.35, 1, 0, 0, r * 1.2, ['#FF9DBB', '#F05A82', '#C93A63']) : 'rgba(255,255,255,.35)';
    c.fill(); ink(c, Math.max(1.6, r * 0.28)); c.stroke();
    if (filled) { c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, -r * 0.38, -r * 0.34, r * 0.24, r * 0.14, -0.6); c.fill(); }
    c.restore();
  }

  function drawCrystal(c, x, y, r, t) {
    c.save(); c.translate(x, y); c.rotate(Math.sin((t || 0) * 1.5) * 0.08);
    c.globalAlpha = 0.35; c.fillStyle = '#FFE58A'; circle(c, 0, 0, r * 1.6); c.fill(); c.globalAlpha = 1;
    c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.7, -r * 0.2); c.lineTo(r * 0.45, r * 0.8); c.lineTo(-r * 0.45, r * 0.8); c.lineTo(-r * 0.7, -r * 0.2); c.closePath();
    c.fillStyle = lg(c, -r, -r, r, r, [0, '#FFFDF0', 0.4, '#FFE066', 1, '#F0A93C']); c.fill(); ink(c, Math.max(1.6, r * 0.22)); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = Math.max(1.2, r * 0.16); c.beginPath(); c.moveTo(-r * 0.2, -r * 0.55); c.lineTo(-r * 0.38, r * 0.2); c.stroke();
    c.restore();
  }

  function drawCreamSplash(c, x, y, p, color) {
    // p: 0..1 퍼짐
    var a = (1 - p) * 0.95, rad = 12 + 52 * p;
    c.save(); c.globalAlpha = a; c.fillStyle = color || '#FFF7EA';
    circle(c, x, y, rad * 0.55); c.fill();
    for (var i = 0; i < 7; i++) {
      var ang = i * 0.9 + 0.3, d = rad * (0.6 + (i % 3) * 0.22);
      circle(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d, rad * (0.14 + (i % 2) * 0.09)); c.fill();
    }
    c.restore();
  }

  // ---- 레시피 마카롱 (도감 카드용) ----
  function drawRecipe(c, recipe, x, y, r, t, unlocked) {
    var rec = recipe;
    if (typeof recipe === 'string') { for (var i = 0; i < RECIPES.length; i++) if (RECIPES[i].id === recipe) rec = RECIPES[i]; }
    rec = rec || RECIPES[0];
    var K = KIND[rec.kind] || KIND.vanilla;
    c.save();
    // 접시
    c.fillStyle = unlocked ? 'rgba(255,255,255,.65)' : 'rgba(255,255,255,.25)';
    ell(c, x, y + r * 0.85, r * 1.28, r * 0.36); c.fill();
    if (unlocked) {
      drawMacaron(c, x, y, r, rec.kind, t || 0, { squash: 0.06 * Math.sin((t || 0) * 2.4 + x * 0.1) });
      sparkle(c, x - r * 0.95, y - r * 0.75, r * 0.22, '#FFFFFF', 0.85);
      sparkle(c, x + r * 0.9, y - r * 0.35, r * 0.16, '#FFF6C8', 0.8);
    } else {
      drawMacaron(c, x, y, r, rec.kind, 0, { lit: 0.35 });
      c.fillStyle = 'rgba(59,36,54,.5)'; circle(c, x, y, r * 0.62); c.fill();
      // 자물쇠
      c.fillStyle = '#FFF7E2'; rr(c, x - r * 0.34, y - r * 0.12, r * 0.68, r * 0.56, r * 0.1); c.fill(); ink(c, Math.max(1.6, r * 0.09)); c.stroke();
      c.strokeStyle = '#FFF7E2'; c.lineWidth = Math.max(2, r * 0.12); c.beginPath(); c.arc(x, y - r * 0.12, r * 0.22, Math.PI, 0); c.stroke();
      c.fillStyle = INK; circle(c, x, y + r * 0.14, r * 0.07); c.fill();
    }
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  내보내기
  // ---------------------------------------------------------------------------
  var API = {
    W: W, H: H, INK: INK, FONT: FONT, SERIF: SERIF,
    KIND: KIND, TUNING: TUNING, BOSSES: BOSSES, FLOORS: FLOORS, RECIPES: RECIPES, FIELD: FIELD,
    bossById: function (id) { return BOSS_MAP[id] || BOSSES[0]; },
    floorById: function (id) { return FLOOR_MAP[id] || FLOORS[0]; },
    drawMacaron: drawMacaron, drawBumper: drawBumper, drawPeg: drawPeg, drawBall: drawBall,
    drawFlipper: drawFlipper, drawSling: drawSling, drawPlunger: drawPlunger,
    drawBoss: drawBoss, drawShield: drawShield,
    drawTower: drawTower, drawBackground: drawBackground, clearBgCache: clearBgCache,
    drawTitleScene: drawTitleScene, drawAtelierScene: drawAtelierScene,
    drawHero: drawHero, drawCat: drawCat, drawPortrait: drawPortrait,
    drawBubble: drawBubble, drawHeart: drawHeart, drawCrystal: drawCrystal,
    drawCreamSplash: drawCreamSplash, drawRecipe: drawRecipe, sparkle: sparkle, creamCloud: creamCloud
  };
  API.fns = ['drawMacaron', 'drawBumper', 'drawPeg', 'drawBall', 'drawFlipper', 'drawSling', 'drawPlunger', 'drawBoss', 'drawShield', 'drawTower', 'drawBackground', 'drawTitleScene', 'drawAtelierScene', 'drawHero', 'drawCat', 'drawPortrait', 'drawBubble', 'drawHeart', 'drawCrystal', 'drawCreamSplash', 'drawRecipe'];
  return API;
})();
