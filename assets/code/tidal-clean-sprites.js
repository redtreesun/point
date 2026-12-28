/* ============================================================================
 *  TidalCleanSprites — 타이달 클린: 파도 서핑 레이싱 ULTRA 코드 아트 모듈
 *  (#013 파도 정리 → 2D 물리 웨이브 서핑 스턴트 × 해양 정화 타임어택 액션 RPG)
 *
 *  화풍: 90s 세가/소닉 아케이드 원색 × 우키요에 목판화 파도풍
 *        (굵은 먹선 파도 마루 · 흰 포말 claw · 청록/황금/주홍 대비 · 크롬 광택 스피드 라인)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 코드 에셋:
 *   · 서퍼 마린 + 서핑보드 4종 (CORAL-01 / TEMPEST-02 / TIDE-03 / KRAKEN-04)
 *   · 우키요에 파도 셰이더 (파동 함수 + 먹선 파도면 + claw 포말 + 세이가이하 문양 배경)
 *   · 부유 쓰레기 6종 · 오염 괴물 4종
 *   · 해양 보스 4종 (폐기물 크라켄 / 오일 탱커 메카 / 그물 거북 / 마이크로 리바이어던)
 *   · 바다 생물 구출 도감 16종 · 구출 케이지 · 체크포인트 부표 게이트
 *   · 폭발/물보라/충격파 링/스피드 라인/초상화 5종
 *
 *  POINT STUDIO 공용 에셋 — assets/code/tidal-clean-sprites.js
 * ========================================================================== */
window.TidalCleanSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#0B1B2B';
  var FOAM = '#FFFDF4';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mod(v, m) { return ((v % m) + m) % m; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rng(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hexA(hex, a) {
    if (!hex || hex.charAt(0) !== '#') return 'rgba(255,255,255,' + a + ')';
    var h = hex.length === 4 ? hex.replace(/(.)/g, '$1$1') : hex.slice(1);
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); c.closePath(); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); c.closePath(); }
  function poly(c, pts) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i) c.lineTo(pts[i][0], pts[i][1]); else c.moveTo(pts[i][0], pts[i][1]); }
    c.closePath();
  }
  function ink(c, w, col) { c.strokeStyle = col || INK; c.lineWidth = w == null ? 3 : w; c.lineJoin = 'round'; c.lineCap = 'round'; }
  function inkFill(c, fill, w, icol) { c.fillStyle = fill; c.fill(); ink(c, w, icol); c.stroke(); }
  function lg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function rg(c, x, y, r0, r1, stops) {
    var g = c.createRadialGradient(x, y, r0, x, y, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function star(c, x, y, ro, ri, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = (rot || 0) + i * Math.PI / n, r = i % 2 ? ri : ro;
      if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    c.closePath();
  }
  function glow(c, x, y, r, col, a) {
    if (r <= 0) return;
    c.fillStyle = rg(c, x, y, 0, r, [[0, hexA(col, a == null ? 0.55 : a)], [1, hexA(col, 0)]]);
    circ(c, x, y, r); c.fill();
  }
  function textOutlined(c, txt, x, y, size, fill, strk, align, family) {
    c.font = '900 ' + size + 'px ' + (family || FONT);
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    if (strk) { c.lineWidth = Math.max(3, size * 0.28); c.strokeStyle = strk; c.lineJoin = 'round'; c.strokeText(txt, x, y); }
    c.fillStyle = fill; c.fillText(txt, x, y);
  }

  // --------------------------------------------------------------------------
  //  데이터 — 4개 해역 (청량 산호해 → 태풍 암초 → 오일 유출 만 → 플라스틱 소용돌이)
  // --------------------------------------------------------------------------
  var CHAPTERS = [
    {
      id: 'coral', no: 1, name: '청량 산호해', short: '산호해', sub: '에메랄드 산호의 첫 물결', emoji: '🐠',
      desc: '햇살이 부서지는 에메랄드 산호초 해역. 떠다니는 페트병과 비닐봉지를 슬램으로 분쇄하며 첫 정화 레이스를 시작한다.',
      bossIdx: 0, bossName: '폐기물 크라켄', bossTitle: '쓰레기를 뱉는 심해 청소부',
      length: 10000, timeLimit: 46, timeAdd: 6,
      wave: { base: 556, amp: 54, k1: 0.0120, k2: 0.0255, k3: 0.0500, w1: 1.25, w2: 1.95, w3: 2.75, swell: 0.10, vortex: 0, vk: 0.0045 },
      pal: { sky: ['#FFF3C4', '#FFC857', '#FF8C42'], sun: '#FFF9E0', cloud: '#FFFDF4', cloudSh: '#FFE0B0',
        sea: ['#8BF2E2', '#1FC8DB', '#0E86C9', '#0A4C93'], deep: '#062B5E', foam: '#FFFDF4', ink: '#0B1B2B',
        accent: '#FF5A36', gold: '#FFD23F', mist: '#BDEEFF', hill: '#2B6CB0', hill2: '#1B4F8F', farSea: ['#5AD9E8', '#2AA8D8'] },
      trash: ['bottle', 'can', 'bag', 'bottle', 'can', 'bag', 'tire'],
      monsters: ['crab', 'jelly'], hazard: null, creatures: [0, 1, 2, 3], music: 0
    },
    {
      id: 'typhoon', no: 2, name: '태풍 암초', short: '태풍 암초', sub: '번개가 치는 거대 파도의 협곡', emoji: '⛈️',
      desc: '몸집만 한 파도가 몰아치는 태풍 암초 지대. 날카로운 암초를 점프로 넘고, 파도 마루에서 더 높이 솟구쳐라.',
      bossIdx: 1, bossName: '오일 탱커 메카', bossTitle: '폭풍을 삼킨 강철 유조선',
      length: 12400, timeLimit: 50, timeAdd: 6,
      wave: { base: 566, amp: 78, k1: 0.0112, k2: 0.0240, k3: 0.0480, w1: 1.48, w2: 2.2, w3: 3.0, swell: 0.12, vortex: 0, vk: 0.0045 },
      pal: { sky: ['#4B3F9E', '#2C2A6E', '#141B41'], sun: '#DCEBFF', cloud: '#7C88D6', cloudSh: '#4E58A8',
        sea: ['#6FE8EC', '#1F98B4', '#124E78', '#0A2D4F'], deep: '#061A30', foam: '#F4FBFF', ink: '#070F1C',
        accent: '#FFD23F', gold: '#FFD23F', mist: '#9AD9FF', hill: '#1A2A5C', hill2: '#101C44', farSea: ['#3FA8C8', '#1A6C98'] },
      trash: ['can', 'bag', 'tire', 'bottle', 'tire'],
      monsters: ['crab', 'jelly', 'octo'], hazard: 'reef', creatures: [4, 5, 6, 7], music: 1
    },
    {
      id: 'oil', no: 3, name: '오일 유출 만', short: '오일 만', sub: '무지갯빛 기름막이 덮인 만', emoji: '🛢️',
      desc: '검은 기름막이 무지갯빛으로 번지는 오일 유출 만. 기름 웅덩이에 속도를 뺏기니 다이브로 뚫고 지나가라.',
      bossIdx: 2, bossName: '그물 거북', bossTitle: '폐어망을 두른 거대 거북',
      length: 14800, timeLimit: 54, timeAdd: 6,
      wave: { base: 560, amp: 66, k1: 0.0126, k2: 0.0265, k3: 0.0520, w1: 1.36, w2: 2.05, w3: 2.85, swell: 0.10, vortex: 0, vk: 0.0045 },
      pal: { sky: ['#FF9A8B', '#C052A0', '#4B1D6B'], sun: '#FFE08A', cloud: '#8A4FA8', cloudSh: '#5C2E80',
        sea: ['#C07AD0', '#6B42A8', '#2E1C5C', '#140B2B'], deep: '#0A0517', foam: '#FBE9FF', ink: '#12061F',
        accent: '#B6FF3C', gold: '#FFE45C', mist: '#E0A8FF', hill: '#3C1E5C', hill2: '#27113D', farSea: ['#7E56B8', '#4A2A82'] },
      trash: ['barrel', 'tire', 'net', 'bag', 'barrel'],
      monsters: ['octo', 'jelly', 'crab'], hazard: 'oil', creatures: [8, 9, 10, 11], music: 2
    },
    {
      id: 'vortex', no: 4, name: '플라스틱 소용돌이', short: '플라스틱 소용돌이', sub: '하늘까지 솟은 플라스틱 대소용돌이', emoji: '🌀',
      desc: '바다 한가운데 하늘로 치솟은 플라스틱 대소용돌이. 모든 쓰레기와 괴물이 이곳으로 빨려 든다 — 최종 보스가 기다린다.',
      bossIdx: 3, bossName: '마이크로 리바이어던', bossTitle: '미세 플라스틱이 뭉쳐 태어난 바다의 재앙',
      length: 17600, timeLimit: 58, timeAdd: 6,
      wave: { base: 572, amp: 88, k1: 0.0110, k2: 0.0230, k3: 0.0470, w1: 1.56, w2: 2.3, w3: 3.1, swell: 0.13, vortex: 16, vk: 0.0048 },
      pal: { sky: ['#FFE066', '#FF5A36', '#7B1FA2'], sun: '#FFF4C2', cloud: '#FFD9C2', cloudSh: '#F2A27A',
        sea: ['#6FE9FF', '#2C7BE5', '#5B2EA6', '#2A0F5C'], deep: '#150833', foam: '#FFFFFF', ink: '#160A2E',
        accent: '#FF3D7F', gold: '#FFD23F', mist: '#B7F4FF', hill: '#31146B', hill2: '#200C4A', farSea: ['#4D8CF0', '#6B36C8'] },
      trash: ['bottle', 'bag', 'net', 'barrel', 'can', 'tire'],
      monsters: ['shark', 'octo', 'jelly', 'crab'], hazard: 'whirl', creatures: [12, 13, 14, 15], music: 3
    }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 서핑보드 4종 · 강화 4계열 · 쓰레기/괴물 · 보스 4종 · 생물 16종
  // --------------------------------------------------------------------------
  var BOARDS = [
    { id: 'coral', no: 1, en: 'CORAL-01', name: '산호 글라이더', role: '균형형', emoji: '🏄',
      desc: '산호 무늬가 새겨진 롱보드. 모든 파도에 무난하게 붙는 올라운더.',
      cruise: 300, boostMul: 1.00, slamMul: 1.00, flipMul: 1.00, jumpMul: 1.00,
      col: '#FF5A36', col2: '#FFD23F', col3: '#FFF3D6', unlock: null },
    { id: 'tempest', no: 2, en: 'TEMPEST-02', name: '태풍 커터', role: '속공형', emoji: '⚡',
      desc: '번개 문양의 제비꼬리 스피드 보드. 최고 속도가 가장 빠르다.',
      cruise: 342, boostMul: 0.94, slamMul: 1.00, flipMul: 1.04, jumpMul: 0.96,
      col: '#E63946', col2: '#FFD23F', col3: '#141B41', unlock: { chapter: 0, cost: 320 } },
    { id: 'tide', no: 3, en: 'TIDE-03', name: '조수 세이버', role: '점프형', emoji: '🌊',
      desc: '물고기 꼬리 모양의 제비꼬리 보드. 공중 회전과 SPLASH BOOST가 강하다.',
      cruise: 286, boostMul: 1.12, slamMul: 0.95, flipMul: 1.20, jumpMul: 1.10,
      col: '#12B5B0', col2: '#FFD23F', col3: '#FFFDF4', unlock: { chapter: 1, cost: 560 } },
    { id: 'kraken', no: 4, en: 'KRAKEN-04', name: '크라켄 헌터', role: 'SLAM 특화', emoji: '🐙',
      desc: '해골 작살 문양의 톱니 노즈 보드. 하강 SLAM 데미지가 1.45배.',
      cruise: 314, boostMul: 0.96, slamMul: 1.45, flipMul: 0.95, jumpMul: 1.02,
      col: '#6A3DE8', col2: '#B6FF3C', col3: '#160A2E', unlock: { chapter: 2, cost: 880 } }
  ];

  var UPGRADES = [
    { id: 'board', no: 1, name: '서핑보드', emoji: '🏄', base: 140, max: 5, desc: '최고 속도 +6% / Lv · TURBO 지속 +0.12초 / Lv' },
    { id: 'suit', no: 2, name: '웻슈트', emoji: '🦺', base: 130, max: 5, desc: '최대 체력 +14 / Lv · 받는 피해 −6% / Lv' },
    { id: 'fins', no: 3, name: '오리발 핀', emoji: '🐾', base: 120, max: 5, desc: '다이브 가속 +14% / Lv · 공중 회전 +5% / Lv · 점프 +5% / Lv' },
    { id: 'drone', no: 4, name: '정화 드론', emoji: '🤖', base: 150, max: 5, desc: '자석 반경 +18px / Lv · 정화 점수 +8% / Lv (Lv.2부터 주변 쓰레기 자동 흡수)' }
  ];

  var TRASH = {
    bottle: { id: 'bottle', name: '페트병', r: 13, score: 40, coins: 2, col: '#8FE9FF' },
    can: { id: 'can', name: '알루미늄 캔', r: 13, score: 50, coins: 2, col: '#FF6B6B' },
    bag: { id: 'bag', name: '비닐봉지', r: 15, score: 60, coins: 3, col: '#FFE066' },
    tire: { id: 'tire', name: '폐타이어', r: 17, score: 90, coins: 4, col: '#4A4A55' },
    barrel: { id: 'barrel', name: '독성 드럼통', r: 19, score: 130, coins: 6, col: '#B6FF3C' },
    net: { id: 'net', name: '폐어망', r: 17, score: 80, coins: 4, col: '#2EC4B6' },
    crab: { id: 'crab', name: '오염 게', r: 20, score: 140, coins: 6, monster: true, col: '#FF5A36' },
    jelly: { id: 'jelly', name: '독성 해파리', r: 20, score: 130, coins: 6, monster: true, col: '#C77DFF' },
    octo: { id: 'octo', name: '기름 문어', r: 22, score: 170, coins: 8, monster: true, col: '#3A2A55' },
    shark: { id: 'shark', name: '플라스틱 상어', r: 24, score: 220, coins: 10, monster: true, col: '#59E3FF' }
  };
  var TRASH_KINDS = ['bottle', 'can', 'bag', 'tire', 'barrel', 'net', 'crab', 'jelly', 'octo', 'shark'];

  var BOSSES = [
    { id: 'kraken', no: 1, name: '폐기물 크라켄', short: '크라켄', title: '쓰레기를 뱉는 심해 청소부', emoji: '🐙',
      hp: 300, r: 52, phases: [0.5], col: '#8E5BFF', col2: '#FF3D9A',
      desc: '페트병과 캔을 빨아들여 덩치를 키운 심해 크라켄. 8개의 촉수로 플라스틱을 쏟아낸다.',
      attacks: ['rain', 'orb', 'summon'], rage: ['rain2', 'wave', 'orb'] },
    { id: 'tanker', no: 2, name: '오일 탱커 메카', short: '탱커 메카', title: '폭풍을 삼킨 강철 유조선', emoji: '🤖',
      hp: 460, r: 58, phases: [0.5], col: '#FF8A00', col2: '#3A2A55',
      desc: '태풍에 침몰한 유조선이 기계로 되살아났다. 기름 포탄을 퍼붓고 배수구로 오일 웨이브를 쏜다.',
      attacks: ['rain', 'wave', 'orb'], rage: ['rain2', 'wave2', 'summon'] },
    { id: 'turtle', no: 3, name: '그물 거북', short: '그물 거북', title: '폐어망을 두른 거대 거북', emoji: '🐢',
      hp: 640, r: 58, phases: [0.5], col: '#2EC4B6', col2: '#FFD23F',
      desc: '온몸에 폐어망이 감긴 초대형 거북. 그물을 뿌려 바다를 묶어버린다.',
      attacks: ['rain', 'wave', 'summon'], rage: ['rain2', 'orb2', 'wave2'] },
    { id: 'leviathan', no: 4, name: '마이크로 리바이어던', short: '리바이어던', title: '미세 플라스틱이 뭉쳐 태어난 바다의 재앙', emoji: '🐉',
      hp: 880, r: 62, phases: [0.62, 0.30], col: '#FF3D7F', col2: '#59E3FF',
      desc: '수억 조각의 미세 플라스틱이 뭉쳐 깨어난 최종 재앙. 3개의 눈이 번뜩이며 3페이즈로 격노한다.',
      attacks: ['rain', 'orb', 'summon'], rage: ['rain2', 'wave2', 'orb2', 'rain3'] }
  ];

  var CREATURES = [
    { id: 'seahorse', ch: 0, name: '아기 해마 코랄', kind: 'seahorse', emoji: '🦄', col: '#FF8A65', col2: '#FFD23F',
      lore: '산호 틈에 숨던 아기 해마. 비닐봉지에 휘감겨 꼼짝 못 하고 있었다.' },
    { id: 'manta', ch: 0, name: '무지개 만타', kind: 'manta', emoji: '🪁', col: '#4CC9F0', col2: '#FF6BD6',
      lore: '날개를 펼치면 무지개빛이 번지는 아기 쥐가오리. 페트병 고리에 꼬리가 걸려 있었다.' },
    { id: 'butterflyfish', ch: 0, name: '노랑 나비고기', kind: 'fish', emoji: '🐠', col: '#FFD23F', col2: '#FF5A36',
      lore: '노란 물결무늬가 예쁜 산호해의 마스코트. 캔 뚜껑에 지느러미가 베여 있었다.' },
    { id: 'coralocto', ch: 0, name: '보석 산호문어', kind: 'octopus', emoji: '🐙', col: '#FF6B9D', col2: '#FFE066',
      lore: '몸에 보석 같은 반점이 박힌 아기 문어. 폐어망에 둥지를 빼앗겼다.' },
    { id: 'dolphin', ch: 1, name: '파도 돌고래', kind: 'dolphin', emoji: '🐬', col: '#59C8FF', col2: '#FFFDF4',
      lore: '태풍 암초의 파도를 타고 노는 장난꾸러기 돌고래.' },
    { id: 'penguin', ch: 1, name: '폭풍 펭귄', kind: 'penguin', emoji: '🐧', col: '#1B2A5C', col2: '#FFD23F',
      lore: '떠내려온 남극 펭귄. 태풍 암초에 표류해 울고 있었다.' },
    { id: 'starfish', ch: 1, name: '암초 불가사리', kind: 'star', emoji: '⭐', col: '#FF7A3D', col2: '#FFD23F',
      lore: '암초를 지키는 다섯 팔 불가사리. 깨진 유리병 조각이 박혀 있었다.' },
    { id: 'lighthousejelly', ch: 1, name: '등대 해파리', kind: 'jelly', emoji: '🏮', col: '#9BE7FF', col2: '#FFE066',
      lore: '밤바다를 밝히는 등대 해파리. 살짝 만져도 은은하게 빛난다.' },
    { id: 'oilseal', ch: 2, name: '기름때 물범', kind: 'seal', emoji: '🦭', col: '#9AA7C7', col2: '#3A2A55',
      lore: '온몸이 기름으로 검게 덮인 아기 물범. 정화 드론이 반짝이는 눈으로 빤히 본다.' },
    { id: 'cleanershrimp', ch: 2, name: '청소 새우', kind: 'shrimp', emoji: '🦐', col: '#FF9A8B', col2: '#FFD23F',
      lore: '바다의 청소부. 오일 만에서 가장 부지런한 친구.' },
    { id: 'oilpelican', ch: 2, name: '오일 펠리컨', kind: 'pelican', emoji: '🐦', col: '#FFF3D6', col2: '#FF8A00',
      lore: '날개가 기름에 젖어 날지 못하던 펠리컨. 이제 날 수 있게 되었다.' },
    { id: 'angler', ch: 2, name: '심해 아귀', kind: 'angler', emoji: '🐟', col: '#4B1D6B', col2: '#B6FF3C',
      lore: '오일 만 깊은 곳의 아귀. 유혹의 불빛이 초록빛으로 반짝인다.' },
    { id: 'babyturtle', ch: 3, name: '아기 거북', kind: 'turtle', emoji: '🐢', col: '#2EC4B6', col2: '#FFD23F',
      lore: '플라스틱 소용돌이에서 태어난 아기 거북. 비닐을 먹을 뻔했다.' },
    { id: 'recycleocto', ch: 3, name: '재활용 문어', kind: 'octopus', emoji: '♻️', col: '#2EC4B6', col2: '#59E3FF',
      lore: '온몸에 재활용 마크가 그려진 문어. 머리 위에 분리수거함을 얹고 다닌다.' },
    { id: 'glasswhale', ch: 3, name: '유리 고래', kind: 'whale', emoji: '🐋', col: '#7FE8FF', col2: '#FF6BD6',
      lore: '몸이 반투명한 유리빛 아기 고래. 뱃속에서 별이 반짝인다.' },
    { id: 'goldendolphin', ch: 3, name: '황금 참돌고래', kind: 'dolphin', emoji: '🌟', col: '#FFD23F', col2: '#FF5A36',
      lore: '전설의 황금 참돌고래. 모든 바다를 정화한 자에게 모습을 보여준다고 한다.' }
  ];

  // --------------------------------------------------------------------------
  //  파도 물리 함수 (게임과 데모가 함께 쓰는 우키요에 파도 셰이더의 수식)
  // --------------------------------------------------------------------------
  function waveN(chIdx, x, t) {
    var w = CHAPTERS[chIdx].wave;
    return Math.sin(x * w.k1 + t * w.w1) * 0.56
      + Math.sin(x * w.k2 - t * w.w2 + 1.7) * 0.29
      + Math.sin(x * w.k3 + t * w.w3 + 0.6) * 0.15;
  }
  function waveY(chIdx, x, t) {
    var w = CHAPTERS[chIdx].wave;
    var sw = 1 + w.swell * Math.sin(t * 0.5 + chIdx * 1.3);
    var y = w.base + waveN(chIdx, x, t) * w.amp * sw;
    if (w.vortex) y += Math.sin(x * w.vk - t * 0.9) * w.vortex;
    return y;
  }
  function waveInfo(chIdx, x, t) {
    var y = waveY(chIdx, x, t);
    var sl = (waveY(chIdx, x + 3, t) - waveY(chIdx, x - 3, t)) / 6;
    var w = CHAPTERS[chIdx].wave;
    return { y: y, slope: sl, h01: clamp(-waveN(chIdx, x, t), 0, 1) };
  }

  // --------------------------------------------------------------------------
  //  배경 — 우키요에 목판화 원색 하늘 · 해 · 구름 · 섬 · 세이가이하 바다
  // --------------------------------------------------------------------------
  function drawSunDisc(c, x, y, r, col) {
    glow(c, x, y, r * 2.4, col, 0.4);
    circ(c, x, y, r); c.fillStyle = col; c.fill(); ink(c, 3, INK); c.stroke();
    c.beginPath(); c.arc(x, y, r * 0.72, 0, TAU); ink(c, 2, hexA(INK, 0.55)); c.stroke();
  }
  function drawCloudBand(c, x, y, w, h, col, sh) {
    // 우키요에 스타일의 납작한 구름 띠 (둥근 로젠지 + 먹선)
    c.save();
    rr(c, x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = col; c.fill(); ink(c, 2.5, INK); c.stroke();
    rr(c, x - w * 0.34, y + h * 0.12, w * 0.72, h * 0.55, h * 0.3); c.fillStyle = sh || col; c.fill(); ink(c, 2, INK); c.stroke();
    c.beginPath(); c.moveTo(x - w * 0.26, y - h * 0.12); c.quadraticCurveTo(x, y - h * 0.28, x + w * 0.26, y - h * 0.12); ink(c, 1.6, hexA(INK, 0.5)); c.stroke();
    c.restore();
  }
  function drawSeigaihaBand(c, x0, y0, x1, y1, t, camX, speed, col1, col2, inkCol, spacing) {
    // 세이가이하(청해파) 물결 문양 띠
    var sp = spacing || 46;
    var off = mod(camX * speed, sp);
    var rows = Math.ceil((y1 - y0) / (sp * 0.42));
    c.save();
    c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
    c.fillStyle = col1; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    var r = sp * 0.58;
    for (var row = 0; row < rows + 1; row++) {
      var cy = y0 + row * sp * 0.42;
      var shift = (row % 2) ? sp / 2 : 0;
      for (var x = x0 - sp * 1.5 - off + shift; x < x1 + sp; x += sp) {
        var wob = Math.sin(t * 0.9 + x * 0.02 + row) * 1.6;
        circ(c, x, cy + wob, r); c.fillStyle = (row % 3 === 1) ? col2 : col1; c.fill();
        circ(c, x, cy + wob, r * 0.72); c.fillStyle = col1; c.fill(); ink(c, 1.8, inkCol); c.stroke();
        circ(c, x, cy + wob, r * 0.42); c.fillStyle = col2; c.fill(); ink(c, 1.5, inkCol); c.stroke();
        circ(c, x, cy + wob, r * 0.16); c.fillStyle = col1; c.fill();
      }
    }
    c.restore();
  }
  function drawIsland(c, cx, gy, s, pal, chIdx, t) {
    c.save(); c.translate(cx, gy); c.scale(s, s);
    if (chIdx === 0) {
      // 산호 섬 + 야자수
      c.beginPath(); c.moveTo(-110, 0); c.quadraticCurveTo(-70, -52, -20, -40); c.quadraticCurveTo(10, -62, 44, -34); c.quadraticCurveTo(90, -40, 120, 0); c.closePath();
      inkFill(c, pal.hill, 3.5, INK);
      c.beginPath(); c.moveTo(-84, 0); c.quadraticCurveTo(-56, -24, -30, -18); c.quadraticCurveTo(-52, -8, -70, 0); c.closePath(); inkFill(c, pal.hill2, 2.2, INK);
      // 야자수
      c.save(); c.translate(20, -48);
      c.beginPath(); c.moveTo(-3, 0); c.quadraticCurveTo(-6, -28, 8, -46); c.lineTo(13, -45); c.quadraticCurveTo(2, -26, 4, 0); c.closePath(); inkFill(c, '#7A4B23', 2.4, INK);
      for (var i = 0; i < 5; i++) {
        var a = -2.5 + i * 0.62 + Math.sin(t * 1.2 + i) * 0.06;
        c.save(); c.translate(10, -46); c.rotate(a);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -12, 36, 2); c.quadraticCurveTo(18, -2, 0, 5); c.closePath(); inkFill(c, '#1F9E5A', 2.2, INK);
        c.restore();
      }
      c.restore();
    } else if (chIdx === 1) {
      // 태풍 암초 + 등대
      c.beginPath(); c.moveTo(-120, 0); c.lineTo(-84, -44); c.lineTo(-58, -30); c.lineTo(-30, -66); c.lineTo(-4, -34); c.lineTo(26, -52); c.lineTo(56, -22); c.lineTo(90, -36); c.lineTo(124, 0); c.closePath();
      inkFill(c, pal.hill, 3.5, INK);
      c.beginPath(); c.moveTo(-30, -66); c.lineTo(-18, -36); c.lineTo(-4, -34); c.closePath(); inkFill(c, pal.hill2, 2.2, INK);
      // 등대
      c.save(); c.translate(72, -34);
      poly(c, [[-9, 0], [-5, -50], [5, -50], [9, 0]]); inkFill(c, '#FFFDF4', 2.6, INK);
      c.fillStyle = '#E63946'; c.fillRect(-6.4, -36, 12.8, 10); c.fillRect(-5.2, -20, 10.4, 8);
      rr(c, -8, -62, 16, 12, 3); inkFill(c, '#FFD23F', 2.4, INK);
      c.beginPath(); c.moveTo(-10, -62); c.lineTo(0, -74); c.lineTo(10, -62); c.closePath(); inkFill(c, '#E63946', 2.4, INK);
      var beam = (Math.sin(t * 2.2) > 0.7) ? 0.5 : 0.18;
      c.fillStyle = rg(c, 0, -56, 0, 70, [[0, 'rgba(255,235,150,' + beam + ')'], [1, 'rgba(255,235,150,0)']]);
      c.beginPath(); c.moveTo(0, -56); c.lineTo(90, -84); c.lineTo(90, -30); c.closePath(); c.fill();
      c.restore();
    } else if (chIdx === 2) {
      // 오일 유출 시추선 실루엣
      poly(c, [[-100, 0], [-84, -16], [84, -16], [100, 0]]); inkFill(c, pal.hill, 3.2, INK);
      for (var k = 0; k < 4; k++) {
        var lx = -64 + k * 36;
        c.beginPath(); c.moveTo(lx - 4, -16); c.lineTo(lx, -58); c.lineTo(lx + 4, -16); c.closePath(); inkFill(c, pal.hill2, 2.2, INK);
        c.beginPath(); c.moveTo(lx - 14, -28); c.lineTo(lx, -40); c.lineTo(lx + 14, -28); ink(c, 2, INK); c.stroke();
      }
      rr(c, 26, -86, 26, 70, 3); inkFill(c, pal.hill2, 2.8, INK);
      c.beginPath(); c.moveTo(39, -86); c.lineTo(39, -112); ink(c, 3, INK); c.stroke();
      circ(c, 39, -114, 5); inkFill(c, '#FF8A00', 2, INK);
      // 기름 번짐
      ell(c, -30, -4, 34, 6); c.fillStyle = 'rgba(182,255,60,.35)'; c.fill();
    } else {
      // 플라스틱 대소용돌이 (하늘로 솟은 소용돌이 깔때기)
      var swirl = (t * 0.5) % TAU;
      c.save(); c.translate(0, -10);
      for (var s2 = 0; s2 < 6; s2++) {
        var ww = 120 - s2 * 17, yy = -s2 * 26;
        ell(c, Math.sin(swirl + s2) * 8, yy, ww, 13, 0);
        inkFill(c, s2 % 2 ? pal.hill2 : pal.hill, 2.8, INK);
      }
      for (var p = 0; p < 9; p++) {
        var pa = swirl + p * 0.7, pr = 30 + (p % 3) * 24;
        c.save(); c.translate(Math.cos(pa) * pr, -44 - (p % 4) * 26 + Math.sin(pa * 1.3) * 10); c.rotate(pa);
        rr(c, -7, -3, 14, 6, 2); inkFill(c, ['#FFD23F', '#59E3FF', '#FF3D7F', '#B6FF3C'][p % 4], 2, INK);
        c.restore();
      }
      c.restore();
    }
    c.restore();
  }
  function drawBackground(c, chIdx, W, H, t, camX) {
    var ch = CHAPTERS[chIdx % 4], pal = ch.pal;
    // 하늘: 원색 3단 목판 그라데이션
    c.fillStyle = lg(c, 0, 0, 0, H * 0.72, [[0, pal.sky[0]], [0.52, pal.sky[1]], [1, pal.sky[2]]]);
    c.fillRect(0, 0, W, H);
    // 목판 결(가로 결)
    c.save(); c.globalAlpha = 0.06; c.strokeStyle = INK; c.lineWidth = 1;
    for (var gy = 0; gy < H * 0.7; gy += 7) { c.beginPath(); c.moveTo(0, gy + (gy % 3)); c.lineTo(W, gy); c.stroke(); }
    c.restore();
    // 해 / 달 원반
    var sunX = W * 0.74, sunY = 186 + Math.sin(t * 0.4) * 4;
    drawSunDisc(c, sunX, sunY, 46, pal.sun);
    // 방사형 원색 광선 (우키요에 + 세가 팝)
    c.save(); c.globalAlpha = 0.16; c.translate(sunX, sunY); c.rotate(t * 0.05);
    for (var i = 0; i < 10; i++) {
      c.rotate(TAU / 10); c.beginPath(); c.moveTo(54, -9); c.lineTo(W * 1.3, -40); c.lineTo(W * 1.3, 40); c.lineTo(54, 9); c.closePath();
      c.fillStyle = pal.sun; c.fill();
    }
    c.restore();
    // 구름 띠 (패럴랙스)
    var cl = mod(camX * 0.05 + t * 6, 620);
    drawCloudBand(c, 90 - cl + 620, 228, 120, 24, pal.cloud, pal.cloudSh);
    drawCloudBand(c, 320 - cl, 196, 96, 20, pal.cloud, pal.cloudSh);
    drawCloudBand(c, 210 - cl * 0.6 + 300, 292, 150, 26, pal.cloud, pal.cloudSh);
    drawCloudBand(c, 420 - cl * 0.6, 140, 84, 18, pal.cloud, pal.cloudSh);
    // 지평선 먼 바다 (세이가이하)
    var horizon = 372;
    drawSeigaihaBand(c, 0, horizon, W, 470, t, camX, 0.22, pal.farSea[0], pal.farSea[1], INK, 46);
    // 구름 아래 섬 실루엣
    var islX = 250 - mod(camX * 0.10, 760) + 380;
    drawIsland(c, mod(islX, 900) - 250, horizon + 4, 0.9, pal, chIdx % 4, t);
    // 먼 바다 두 번째 띠
    drawSeigaihaBand(c, 0, 424, W, 690, t, camX, 0.5, pal.sea[1], pal.sea[0], INK, 54);
    // 바람/번개/포말 안개
    if (chIdx % 4 === 1) {
      var fl = Math.sin(t * 3.1) * Math.sin(t * 1.3);
      if (fl > 0.86) {
        c.save(); c.globalAlpha = 0.85; c.strokeStyle = '#FFF7B0'; c.lineWidth = 4; c.lineJoin = 'miter';
        c.beginPath(); c.moveTo(64, 60); c.lineTo(96, 128); c.lineTo(70, 132); c.lineTo(104, 210); c.lineTo(78, 212); c.lineTo(100, 268);
        c.stroke(); c.restore();
      }
    }
    // 갈매기
    for (var g2 = 0; g2 < 4; g2++) {
      var gx = mod(40 + g2 * 118 - camX * 0.18 + t * (12 + g2 * 4), 520) - 60;
      var gy2 = 120 + g2 * 34 + Math.sin(t * 1.6 + g2) * 8;
      var flap = Math.sin(t * 7 + g2 * 2) * 5;
      c.beginPath(); c.moveTo(gx - 11, gy2 - flap); c.quadraticCurveTo(gx - 4, gy2 - 4, gx, gy2); c.quadraticCurveTo(gx + 4, gy2 - 4, gx + 11, gy2 - flap);
      ink(c, 2.4, INK); c.stroke();
    }
    // 수평선 물안개
    c.fillStyle = lg(c, 0, 440, 0, 540, [[0, hexA(pal.mist, 0)], [0.7, hexA(pal.mist, 0.22)], [1, hexA(pal.mist, 0)]]);
    c.fillRect(0, 440, W, 100);
  }

  // --------------------------------------------------------------------------
  //  우키요에 파도면 — 먹선 파도 마루 + 흰 포말 claw + 목판 음영
  // --------------------------------------------------------------------------
  function foamFinger(c, ox, oy, len, curl, w, dir, pal) {
    c.beginPath();
    c.moveTo(ox, oy);
    c.quadraticCurveTo(ox + dir * len * 0.85, oy - len * 0.34, ox + dir * len, oy + curl * 0.18);
    c.quadraticCurveTo(ox + dir * len * 1.18, oy + curl * 0.72, ox + dir * len * 0.70, oy + curl * 0.58);
    c.quadraticCurveTo(ox + dir * len * 0.42, oy + curl * 0.16, ox, oy + w);
    c.closePath();
    c.fillStyle = pal.foam; c.fill(); ink(c, 2.4, pal.ink); c.stroke();
  }
  function drawFoamClaw(c, x, y, s, dir, pal, t, seed) {
    c.save(); c.translate(x, y); c.scale(dir * s, s);
    // 손가락 3~4개가 부채꼴로 말려 들어가는 호쿠사이 풍 claw
    foamFinger(c, -2, 2, 30, 22, 7, 1, pal);
    foamFinger(c, -8, 4, 42, 30, 9, 1, pal);
    foamFinger(c, -14, 5, 34, 20, 8, 1, pal);
    // 포말 방울
    for (var i = 0; i < 4; i++) {
      var bx = 38 + i * 9 + Math.sin(t * 3 + i + (seed || 0)) * 3, by = -6 - i * 7 + Math.cos(t * 2.4 + i) * 3;
      circ(c, bx, by, 4.2 - i * 0.7); c.fillStyle = pal.foam; c.fill(); ink(c, 1.8, pal.ink); c.stroke();
    }
    c.restore();
  }
  function drawWaveSurface(c, pts, pal, opts) {
    opts = opts || {};
    var n = pts.length; if (n < 3) return;
    var W = opts.W || 390, H = opts.H || 800, t = opts.t || 0;
    var bottom = H + 10;
    var minY = 1e9, maxY = -1e9;
    for (var i = 0; i < n; i++) { if (pts[i].y < minY) minY = pts[i].y; if (pts[i].y > maxY) maxY = pts[i].y; }
    // 파도 몸통
    c.save();
    c.beginPath(); c.moveTo(pts[0].x, bottom);
    for (i = 0; i < n; i++) c.lineTo(pts[i].x, pts[i].y);
    c.lineTo(pts[n - 1].x, bottom); c.closePath();
    c.fillStyle = lg(c, 0, minY - 6, 0, bottom, [[0, pal.sea[0]], [0.16, pal.sea[1]], [0.46, pal.sea[2]], [0.82, pal.sea[3]], [1, pal.deep]]);
    c.fill();
    // 목판 음영 스트라이프 (파도 단면 3겹)
    c.save(); c.clip();
    for (var k = 1; k <= 4; k++) {
      var off = k * 34;
      c.beginPath();
      for (i = 0; i < n; i++) { var yy = pts[i].y + off + Math.sin(i * 0.55 + k * 1.3 + t) * 5; if (i) c.lineTo(pts[i].x, yy); else c.moveTo(pts[i].x, yy); }
      c.strokeStyle = k % 2 ? hexA(pal.foam, 0.20) : hexA(pal.ink, 0.16); c.lineWidth = k === 1 ? 5 : 2.4; c.stroke();
    }
    // 깊은 바다 세이가이하 희미한 무늬
    c.globalAlpha = 0.10;
    drawSeigaihaBand(c, 0, maxY + 46, W, bottom, t, (opts.camX || 0) * 1, 1.0, pal.sea[3], pal.sea[2], pal.ink, 58);
    c.globalAlpha = 1;
    c.restore();
    // 굵은 먹선 파도 마루
    c.beginPath();
    for (i = 0; i < n; i++) { if (i) c.lineTo(pts[i].x, pts[i].y); else c.moveTo(pts[i].x, pts[i].y); }
    ink(c, 5, pal.ink); c.stroke();
    // 먹선 바로 위 흰 하이라이트
    c.beginPath();
    for (i = 0; i < n; i++) { if (i) c.lineTo(pts[i].x, pts[i].y + 4.5); else c.moveTo(pts[i].x, pts[i].y + 4.5); }
    c.strokeStyle = hexA(pal.foam, 0.55); c.lineWidth = 1.8; c.stroke();
    // 포말 띠 + crest claw
    for (i = 2; i < n - 2; i++) {
      var a = pts[i - 2].y, b = pts[i].y, d = pts[i + 2].y;
      var isCrest = b <= a && b <= d;
      if (isCrest) {
        var sl = opts.slopes ? Math.abs(opts.slopes[i]) : 0.1;
        if (sl < 0.42 || opts.forceFoam) {
          // 마루 포말 덩어리
          c.beginPath();
          c.moveTo(pts[i].x - 26, pts[i].y + 9);
          c.quadraticCurveTo(pts[i].x - 14, pts[i].y - 13, pts[i].x, pts[i].y - 12);
          c.quadraticCurveTo(pts[i].x + 16, pts[i].y - 12, pts[i].x + 27, pts[i].y + 8);
          c.quadraticCurveTo(pts[i].x + 14, pts[i].y + 2, pts[i].x + 6, pts[i].y + 9);
          c.quadraticCurveTo(pts[i].x - 4, pts[i].y + 2, pts[i].x - 12, pts[i].y + 10);
          c.quadraticCurveTo(pts[i].x - 18, pts[i].y + 4, pts[i].x - 26, pts[i].y + 9);
          c.closePath();
          c.fillStyle = pal.foam; c.fill(); ink(c, 2.6, pal.ink); c.stroke();
          // claw 말림
          if (opts.claws !== false) drawFoamClaw(c, pts[i].x + 6, pts[i].y - 8, opts.clawScale || 0.72, 1, pal, t, i);
        }
      } else {
        // 마루가 아닌 구간의 작은 포말 점선
        if ((i + Math.floor((opts.seed || 0))) % 3 === 0) {
          c.beginPath(); c.arc(pts[i].x, pts[i].y - 1, 3.2 + Math.sin(t * 4 + i) * 0.8, 0, TAU);
          c.fillStyle = hexA(pal.foam, 0.92); c.fill();
        }
      }
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  이펙트 — 집중선 폭발 · 물보라 · 충격파 링 · 크롬 스피드 라인
  // --------------------------------------------------------------------------
  function drawFocusBurst(c, x, y, r, col, t) {
    c.save(); c.translate(x, y);
    var n = 14;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * TAU + (t || 0) * 0.6, ro = r * (1.05 + 0.35 * ((i * 37) % 10) / 10);
      c.beginPath(); c.moveTo(Math.cos(a) * r * 0.22, Math.sin(a) * r * 0.22); c.lineTo(Math.cos(a + 0.06) * ro, Math.sin(a + 0.06) * ro); c.lineTo(Math.cos(a - 0.06) * ro, Math.sin(a - 0.06) * ro); c.closePath();
      c.fillStyle = (i % 2) ? col : '#FFFDF4'; c.globalAlpha = 0.82; c.fill();
    }
    c.globalAlpha = 1;
    star(c, 0, 0, r * 0.62, r * 0.24, 8, (t || 0) * 1.4); inkFill(c, '#FFFDF4', 3.5, INK);
    star(c, 0, 0, r * 0.36, r * 0.14, 8, -(t || 0) * 1.8); inkFill(c, col, 2.5, INK);
    c.restore();
  }
  function drawSplashBurst(c, x, y, s, t, pal, seed) {
    // 물보라가 부채처럼 솟는 이펙트
    c.save(); c.translate(x, y);
    for (var i = 0; i < 7; i++) {
      var p = (i / 6 - 0.5) * 2;
      var len = s * (0.55 + 0.45 * Math.cos(p * 1.25)) * (0.75 + 0.25 * rng(i + (seed || 0)));
      var sway = Math.sin(t * 4 + i * 1.7) * s * 0.09;
      c.beginPath();
      c.moveTo(p * s * 0.5, 0);
      c.quadraticCurveTo(p * s * 0.8 + sway, -len * 0.72, p * s * 0.95 + sway * 1.4, -len);
      c.quadraticCurveTo(p * s * 0.5 + sway, -len * 0.5, p * s * 0.16, 0);
      c.closePath();
      inkFill(c, i % 2 ? pal.foam : pal.mist, 2.4, pal.ink);
    }
    for (var d = 0; d < 6; d++) {
      var dx = (rng(d * 3.3 + (seed || 0)) - 0.5) * s * 1.9, dy = -s * (0.5 + rng(d + 9) * 0.9) + Math.sin(t * 5 + d) * 4;
      circ(c, dx, dy, 3 + rng(d + 3) * 3); inkFill(c, pal.foam, 1.6, pal.ink);
    }
    c.restore();
  }
  function drawShockRing(c, x, y, r, col, a, w) {
    if (r <= 0 || a <= 0) return;
    c.save(); c.globalAlpha = clamp(a, 0, 1);
    circ(c, x, y, r); c.strokeStyle = INK; c.lineWidth = (w || 6) + 3; c.stroke();
    circ(c, x, y, r); c.strokeStyle = col || '#FFD23F'; c.lineWidth = w || 6; c.stroke();
    circ(c, x, y, r * 0.72); c.strokeStyle = hexA('#FFFDF4', 0.8); c.lineWidth = 2; c.stroke();
    c.restore();
  }
  function drawSpeedLines(c, W, H, t, a, cols) {
    if (a <= 0) return;
    var col = cols || ['#FFFDF4', '#FFD23F', '#59E3FF'];
    c.save();
    for (var i = 0; i < 18; i++) {
      var y = mod(i * 97.3 + t * (240 + (i % 5) * 90), H + 80) - 40;
      var x = mod(i * 151.7 + rng(i) * W + t * (600 + (i % 3) * 260), W + 260) - 200;
      var len = 60 + rng(i + 9) * 150;
      c.globalAlpha = a * (0.28 + rng(i + 4) * 0.5);
      c.strokeStyle = col[i % col.length]; c.lineWidth = 2 + (i % 3) * 1.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - len, y + (i % 2 ? 2 : -2)); c.stroke();
    }
    c.restore();
  }

  // 남은 함수(서퍼·보드·쓰레기·괴물·보스·생물·케이지·게이트·탄환·초상화)는 sprites2.js 에서 이어 쓴다.
  var __tail = null;

  // --------------------------------------------------------------------------
  //  서핑보드 4종 · 서퍼 마린
  // --------------------------------------------------------------------------
  function drawBoardLocal(c, b, o) {
    o = o || {};
    var t = o.t || 0;
    if (o.turbo) glow(c, -6, 2, 76, b.col2, 0.55);
    // 핀
    poly(c, [[-34, 6], [-46, 22], [-20, 9]]); inkFill(c, b.col2, 2.6, INK);
    // 보드 바디
    c.beginPath();
    c.moveTo(-42, 1);
    c.quadraticCurveTo(-34, -11, 2, -9.5);
    c.quadraticCurveTo(34, -8.5, 47, -2);
    c.quadraticCurveTo(42, 7, 12, 9.5);
    c.quadraticCurveTo(-24, 11.5, -42, 1);
    c.closePath();
    c.fillStyle = lg(c, 0, -10, 0, 11, [[0, b.col3 === '#FFFDF4' ? '#FFFFFF' : '#FFF6E0'], [0.32, b.col], [0.8, b.col], [1, hexA('#000000', 0.25)]]);
    c.fill(); ink(c, 3.2, INK); c.stroke();
    // 데크 스트라이프
    c.beginPath(); c.moveTo(-36, -1); c.quadraticCurveTo(0, -6.5, 42, -2.4);
    ink(c, 4.2, b.col2); c.stroke();
    c.beginPath(); c.moveTo(-36, -1); c.quadraticCurveTo(0, -6.5, 42, -2.4);
    ink(c, 1.2, hexA('#FFFFFF', 0.7)); c.stroke();
    // 크롬 하이라이트
    c.beginPath(); c.moveTo(-28, -6.5); c.quadraticCurveTo(2, -11, 32, -7.2); ink(c, 2.2, hexA('#FFFFFF', 0.85)); c.stroke();
    // 보드별 엠블럼
    c.save(); c.translate(4, 1.5);
    if (b.id === 'coral') {
      // 산호 가지
      ink(c, 2.6, '#FFFDF4'); c.beginPath(); c.moveTo(0, 5); c.lineTo(0, -3); c.moveTo(0, 1); c.lineTo(-6, -4); c.moveTo(0, -1); c.lineTo(6, -5); c.moveTo(0, -3); c.lineTo(0, -7); c.stroke();
    } else if (b.id === 'tempest') {
      poly(c, [[2, -7], [-5, 1], [-0.5, 1], [-3, 7], [5, -1.5], [0.5, -1.5]]); inkFill(c, '#FFD23F', 1.8, INK);
    } else if (b.id === 'tide') {
      for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(-6 + i * 6, 2, 4.2, Math.PI * 1.05, Math.PI * 1.95); ink(c, 2.2, '#FFFDF4'); c.stroke(); }
    } else {
      // 크라켄 헌터: 해골 X 작살
      circ(c, 0, 0, 5.2); inkFill(c, '#FFFDF4', 1.8, INK);
      c.fillStyle = INK; circ(c, -1.8, -0.6, 1.3); c.fill(); circ(c, 1.8, -0.6, 1.3); c.fill();
      c.beginPath(); c.moveTo(-8, 5.5); c.lineTo(8, -5); ink(c, 1.8, '#B6FF3C'); c.stroke();
    }
    c.restore();
    if (o.turbo) {
      // 터보 꼬리 불꽃
      for (var f = 0; f < 3; f++) {
        var fl = 26 + Math.sin(t * 26 + f) * 8;
        c.beginPath(); c.moveTo(-40, -2 + f * 4); c.quadraticCurveTo(-40 - fl * 0.6, -6 + f * 5, -40 - fl, 2 + f * 3); c.quadraticCurveTo(-40 - fl * 0.5, 4 + f * 3, -40, 3 + f * 4); c.closePath();
        inkFill(c, f % 2 ? '#FFD23F' : '#59E3FF', 2, INK);
      }
    }
  }
  function drawBoard(c, boardId, x, y, rot, o) {
    var b = BOARDS[0];
    for (var i = 0; i < BOARDS.length; i++) if (BOARDS[i].id === boardId) b = BOARDS[i];
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    drawBoardLocal(c, b, o || {});
    c.restore();
  }
  function drawSurfer(c, x, y, rot, o) {
    o = o || {};
    var t = o.t || 0, pose = o.pose || (o.diving ? 'dive' : 'ride');
    var bob = Math.sin(t * 6) * 1.2;
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    if (o.turbo) glow(c, 0, -30, 62, '#FFD23F', 0.4);
    var skin = '#FFD2A6', suit = '#FF6A2B', suitD = '#D8450F', stripe = '#FFFDF4', hair = '#11305E', hairHi = '#35C6E8', gold = '#FFD23F';
    var crouch = pose === 'dive' ? 12 : pose === 'air' ? 9 : 4;
    var lean = pose === 'dive' ? 0.34 : pose === 'air' ? -0.16 : 0.16;
    // 뒷팔 (먼저 뒤쪽으로)
    c.save(); c.translate(0, -44 + crouch + bob); c.rotate(lean);
    // 몸통 (웻슈트)
    rr(c, -11, 0, 22, 24, 8); c.fillStyle = lg(c, -11, 0, 11, 24, [[0, suit], [1, suitD]]); c.fill(); ink(c, 3, INK); c.stroke();
    // 가슴 흰 스트라이프
    rr(c, -3, 1, 6, 20, 3); c.fillStyle = stripe; c.fill(); ink(c, 1.6, INK); c.stroke();
    // 등 뒤 지느러미(작은 날개)
    poly(c, [[-11, 8], [-24, 2], [-11, 16]]); inkFill(c, gold, 2.4, INK);
    // 팔 (앞)
    if (pose === 'dive') {
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-24, 10, -30, 2); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-24, 10, -30, 2); ink(c, 4, suit); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(22, 12, 30, 4); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(22, 12, 30, 4); ink(c, 4, suit); c.stroke();
    } else if (pose === 'air') {
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-18, 14, -12, 22); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-18, 14, -12, 22); ink(c, 4, suit); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(20, 2, 26, -6); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(20, 2, 26, -6); ink(c, 4, suit); c.stroke();
    } else {
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-22, 12, -28, 4 + Math.sin(t * 7) * 3); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(-22, 12, -28, 4 + Math.sin(t * 7) * 3); ink(c, 4, suit); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(22, 14, 30, 6 + Math.sin(t * 7 + 1) * 3); ink(c, 7.5, INK); c.stroke();
      c.beginPath(); c.moveTo(9, 6); c.quadraticCurveTo(22, 14, 30, 6 + Math.sin(t * 7 + 1) * 3); ink(c, 4, suit); c.stroke();
    }
    // 장갑
    circ(c, pose === 'dive' ? -30 : pose === 'air' ? 26 : 30, pose === 'dive' ? 2 : pose === 'air' ? -6 : 6, 4.5); inkFill(c, '#FFFDF4', 2.2, INK);
    // 목 + 머리
    var hy = -15 + Math.sin(t * 5) * 0.8;
    rr(c, -3, -4, 6, 8, 2); inkFill(c, skin, 2.2, INK);
    circ(c, 1, hy - 9, 12); inkFill(c, skin, 3, INK);
    // 헤어 스파이크 (소닉풍)
    poly(c, [[-12, hy - 10], [-17, hy - 24], [-6, hy - 18], [-3, hy - 28], [5, hy - 19], [13, hy - 27], [11, hy - 14], [4, hy - 19], [-5, hy - 17], [-9, hy - 6]]);
    inkFill(c, hair, 2.8, INK);
    // 머리 하이라이트 크롬 광택
    c.beginPath(); c.moveTo(-9, hy - 18); c.quadraticCurveTo(-2, hy - 24, 6, hy - 19); ink(c, 2.4, hairHi); c.stroke();
    // 눈 (터보/평소)
    if (o.turbo) {
      rr(c, 1, hy - 13, 12, 7, 3.5); inkFill(c, '#59E3FF', 2.2, INK);
      c.beginPath(); c.moveTo(3, hy - 11); c.lineTo(8, hy - 12.5); ink(c, 1.6, '#FFFDF4'); c.stroke();
    } else {
      ell(c, 6, hy - 9, 2.2, 3.2); c.fillStyle = INK; c.fill();
      ell(c, 6.6, hy - 10.2, 0.8, 1); c.fillStyle = '#FFFDF4'; c.fill();
      c.beginPath(); c.moveTo(2, hy - 14); c.lineTo(10, hy - 15); ink(c, 2.2, INK); c.stroke();
      c.beginPath(); c.arc(6, hy - 5, 4, 0.15, 1.25); ink(c, 2, INK); c.stroke();
    }
    // 스카프 자락 (바람에 날림)
    c.beginPath(); c.moveTo(-9, -2); c.quadraticCurveTo(-24, -4 + Math.sin(t * 12) * 4, -36, 2 + Math.sin(t * 12 + 1) * 5); c.quadraticCurveTo(-24, 4, -9, 4); c.closePath();
    inkFill(c, '#FFD23F', 2.4, INK);
    c.restore();
    // 다리 (보드 위로 굴곡)
    var hipY = -22 + crouch + bob;
    c.beginPath(); c.moveTo(-5, hipY); c.quadraticCurveTo(-14, hipY + 8, -12, -5); ink(c, 9, INK); c.stroke();
    c.beginPath(); c.moveTo(-5, hipY); c.quadraticCurveTo(-14, hipY + 8, -12, -5); ink(c, 5.2, suitD); c.stroke();
    c.beginPath(); c.moveTo(5, hipY); c.quadraticCurveTo(14, hipY + 8, 11, -5); ink(c, 9, INK); c.stroke();
    c.beginPath(); c.moveTo(5, hipY); c.quadraticCurveTo(14, hipY + 8, 11, -5); ink(c, 5.2, suit); c.stroke();
    // 부츠
    rr(c, -19, -8, 14, 7, 3); inkFill(c, '#FFFDF4', 2.2, INK);
    rr(c, 5, -8, 14, 7, 3); inkFill(c, '#FFFDF4', 2.2, INK);
    c.restore();
  }
  function drawRider(c, x, y, rot, o) {
    o = o || {};
    drawBoard(c, o.boardId || 'coral', x, y, rot, o);
    drawSurfer(c, x, y, rot, o);
  }

  // --------------------------------------------------------------------------
  //  부유 쓰레기 6종 · 오염 괴물 4종
  // --------------------------------------------------------------------------
  function drawTrash(c, kind, x, y, s, t, o) {
    o = o || {};
    var ph = o.phase || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.rotate((o.rot != null ? o.rot : Math.sin(t * 1.8 + ph) * 0.16));
    if (kind === 'bottle') {
      // 페트병
      rr(c, -8, -10, 16, 27, 6); c.fillStyle = 'rgba(170,240,255,0.9)'; c.fill(); ink(c, 2.6, INK); c.stroke();
      rr(c, -4, -19, 8, 10, 2); inkFill(c, '#BFF4FF', 2.4, INK);
      rr(c, -4.5, -22, 9, 4, 2); inkFill(c, '#2C7BE5', 2.2, INK);
      rr(c, -8, -2, 16, 8, 1.5); inkFill(c, '#FF5A36', 1.8, INK);
      c.beginPath(); c.moveTo(-4.5, 3); c.lineTo(4.5, 3); ink(c, 1.4, '#FFFDF4'); c.stroke();
      c.beginPath(); c.moveTo(-4, -8); c.lineTo(-4, 12); ink(c, 2, 'rgba(255,255,255,0.85)'); c.stroke();
    } else if (kind === 'can') {
      // 알루미늄 캔
      rr(c, -9, -13, 18, 27, 4); c.fillStyle = lg(c, -9, 0, 9, 0, [[0, '#C9D6E3'], [0.35, '#FFF7F0'], [0.65, '#E63946'], [1, '#9E1B26']]); c.fill(); ink(c, 2.6, INK); c.stroke();
      ell(c, 0, -13, 9, 3.4); inkFill(c, '#DCE6F0', 2.2, INK);
      ell(c, 0, 14, 9, 3.4); inkFill(c, '#AEBBCB', 2.2, INK);
      circ(c, 2, -13, 2); inkFill(c, '#7E8DA0', 1.6, INK);
      c.beginPath(); c.moveTo(-6, -6); c.lineTo(-6, 10); ink(c, 2.2, 'rgba(255,255,255,0.8)'); c.stroke();
      textOutlined(c, '♻', 1, 1, 11, '#FFFDF4', null);
    } else if (kind === 'bag') {
      // 비닐봉지 (유령 모양)
      c.beginPath();
      c.moveTo(-15, -8); c.quadraticCurveTo(-17, 4, -12, 14); c.quadraticCurveTo(-6, 10, -2, 15); c.quadraticCurveTo(3, 10, 8, 15); c.quadraticCurveTo(13, 10, 16, 14); c.quadraticCurveTo(19, 2, 15, -8); c.quadraticCurveTo(9, -12, 5, -9); c.quadraticCurveTo(0, -13, -5, -9); c.quadraticCurveTo(-10, -12, -15, -8); c.closePath();
      c.fillStyle = 'rgba(255,246,214,0.92)'; c.fill(); ink(c, 2.6, INK); c.stroke();
      c.beginPath(); c.moveTo(-8, -9); c.quadraticCurveTo(-9, -20, -2, -12); ink(c, 2.6, INK); c.stroke();
      c.beginPath(); c.moveTo(3, -11); c.quadraticCurveTo(9, -20, 9, -9); ink(c, 2.6, INK); c.stroke();
      c.beginPath(); c.moveTo(-8, -2); c.quadraticCurveTo(-2, -7, 4, -2); ink(c, 1.8, hexA(INK, 0.55)); c.stroke();
      circ(c, -5, 4, 2); inkFill(c, INK, 0); circ(c, 5, 4, 2); inkFill(c, INK, 0);
    } else if (kind === 'tire') {
      // 폐타이어
      circ(c, 0, 0, 16); c.fillStyle = '#3A3A46'; c.fill(); ink(c, 3, INK); c.stroke();
      circ(c, 0, 0, 7); c.fillStyle = '#0B1B2B'; c.fill(); ink(c, 2.4, INK); c.stroke();
      for (var i = 0; i < 8; i++) { var a = i * TAU / 8; c.beginPath(); c.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); c.lineTo(Math.cos(a) * 15.5, Math.sin(a) * 15.5); ink(c, 2.4, '#FFD23F'); c.stroke(); }
      c.beginPath(); c.arc(0, 0, 12.5, -2.2, -1.3); ink(c, 2, 'rgba(255,255,255,0.7)'); c.stroke();
      ell(c, 0, 15, 12, 4); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill();
    } else if (kind === 'barrel') {
      // 독성 드럼통
      rr(c, -12, -15, 24, 31, 5); c.fillStyle = lg(c, -12, 0, 12, 0, [[0, '#C1121F'], [0.4, '#FF5A36'], [1, '#8B1220']]); c.fill(); ink(c, 3, INK); c.stroke();
      ell(c, 0, -15, 12, 4); inkFill(c, '#FF9A8B', 2.4, INK);
      rr(c, -12, -4, 24, 8, 1); inkFill(c, '#FFD23F', 2, INK);
      poly(c, [[0, -4], [4, 2], [1, 2], [3, 4 + 1], [-1, 4], [-4, 2], [-1, 2]]); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(-6, -12); c.lineTo(-6, 12); ink(c, 2.2, 'rgba(255,255,255,0.5)'); c.stroke();
      // 독성 액체
      c.beginPath(); c.moveTo(-12, 15); c.quadraticCurveTo(-8, 22 + Math.sin(t * 4 + ph) * 2, -4, 15); c.quadraticCurveTo(0, 23, 4, 15); c.quadraticCurveTo(8, 21, 12, 15); c.closePath(); inkFill(c, '#B6FF3C', 2, INK);
      circ(c, 15, -6, 2.4); inkFill(c, '#B6FF3C', 1.6, INK);
    } else if (kind === 'net') {
      // 폐어망 뭉치
      circ(c, 0, 0, 15); c.fillStyle = 'rgba(46,196,182,0.35)'; c.fill(); ink(c, 2.6, INK); c.stroke();
      for (var a2 = -12; a2 <= 12; a2 += 6) {
        c.beginPath(); c.moveTo(a2, -13 + Math.abs(a2) * 0.3); c.lineTo(a2, 13 - Math.abs(a2) * 0.3); ink(c, 1.6, '#0B6E64'); c.stroke();
        c.beginPath(); c.moveTo(-13 + Math.abs(a2) * 0.3, a2); c.lineTo(13 - Math.abs(a2) * 0.3, a2); ink(c, 1.6, '#0B6E64'); c.stroke();
      }
      circ(c, -13, -10, 5); inkFill(c, '#FF8A00', 2.2, INK);
      circ(c, 12, 9, 4.4); inkFill(c, '#FFFDF4', 2.2, INK);
    }
    c.restore();
  }
  function drawMonster(c, kind, x, y, s, t, o) {
    o = o || {};
    var ph = o.phase || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (kind === 'crab') {
      var sn = Math.sin(t * 6 + ph) * 3;
      // 다리
      for (var i = 0; i < 3; i++) {
        c.beginPath(); c.moveTo(-14 + i * 2, 6); c.lineTo(-26 + i * 3, 14 + Math.sin(t * 8 + i) * 2); ink(c, 5.5, INK); c.stroke();
        c.beginPath(); c.moveTo(-14 + i * 2, 6); c.lineTo(-26 + i * 3, 14 + Math.sin(t * 8 + i) * 2); ink(c, 2.6, '#FF8A65'); c.stroke();
        c.beginPath(); c.moveTo(14 - i * 2, 6); c.lineTo(26 - i * 3, 14 + Math.sin(t * 8 + i + 1) * 2); ink(c, 5.5, INK); c.stroke();
        c.beginPath(); c.moveTo(14 - i * 2, 6); c.lineTo(26 - i * 3, 14 + Math.sin(t * 8 + i + 1) * 2); ink(c, 2.6, '#FF8A65'); c.stroke();
      }
      // 집게발
      c.save(); c.translate(-22, -6 - sn); c.rotate(-0.5 - sn * 0.04);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, -14); ink(c, 6.5, INK); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, -14); ink(c, 3, '#FF6A2B'); c.stroke();
      ell(c, -12, -18, 9, 7, -0.5); inkFill(c, '#FF5A36', 2.6, INK);
      poly(c, [[-20, -22], [-8, -14], [-15, -9]]); inkFill(c, '#FFD23F', 2.2, INK);
      c.restore();
      c.save(); c.translate(22, -6 - sn); c.rotate(0.5 + sn * 0.04);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(10, -14); ink(c, 6.5, INK); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(10, -14); ink(c, 3, '#FF6A2B'); c.stroke();
      ell(c, 12, -18, 9, 7, 0.5); inkFill(c, '#FF5A36', 2.6, INK);
      poly(c, [[20, -22], [8, -14], [15, -9]]); inkFill(c, '#FFD23F', 2.2, INK);
      c.restore();
      // 몸통 (기름 묻은 껍질)
      ell(c, 0, 2, 21, 14); c.fillStyle = lg(c, 0, -12, 0, 16, [[0, '#FF7A3D'], [0.6, '#FF5A36'], [1, '#8B2A1A']]); c.fill(); ink(c, 3, INK); c.stroke();
      ell(c, -6, -2, 7, 4, -0.4); c.fillStyle = 'rgba(20,10,40,0.75)'; c.fill();
      ell(c, 8, 4, 5, 3, 0.3); c.fillStyle = 'rgba(20,10,40,0.6)'; c.fill();
      // 눈
      circ(c, -7, -8, 5); inkFill(c, '#FFFDF4', 2.2, INK); circ(c, 7, -8, 5); inkFill(c, '#FFFDF4', 2.2, INK);
      circ(c, -6, -7.5, 2.2); c.fillStyle = INK; c.fill(); circ(c, 8, -7.5, 2.2); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(-13, -15); c.lineTo(-3, -12); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.moveTo(13, -15); c.lineTo(3, -12); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.arc(0, 4, 6, 0.2, 1.3); ink(c, 2.2, INK); c.stroke();
    } else if (kind === 'jelly') {
      // 독성 해파리
      var wob = Math.sin(t * 3 + ph) * 2;
      for (var k = 0; k < 4; k++) {
        c.beginPath(); c.moveTo(-12 + k * 8, 4);
        c.quadraticCurveTo(-16 + k * 9 + Math.sin(t * 4 + k) * 5, 18, -10 + k * 8 + Math.sin(t * 4 + k + 1) * 7, 30);
        ink(c, 5.5, INK); c.stroke(); c.beginPath(); c.moveTo(-12 + k * 8, 4);
        c.quadraticCurveTo(-16 + k * 9 + Math.sin(t * 4 + k) * 5, 18, -10 + k * 8 + Math.sin(t * 4 + k + 1) * 7, 30);
        ink(c, 2.6, '#C77DFF'); c.stroke();
      }
      ell(c, 0, -2 + wob * 0.4, 22 + wob, 17); c.fillStyle = lg(c, 0, -18, 0, 14, [[0, '#F0B6FF'], [0.55, '#C77DFF'], [1, '#7B2CBF']]); c.fill(); ink(c, 3, INK); c.stroke();
      // 독성 마크
      circ(c, 0, -2 + wob * 0.4, 8); inkFill(c, '#B6FF3C', 2, INK);
      poly(c, [[0, -8 + wob * 0.4], [3, -2 + wob * 0.4], [0, -2 + wob * 0.4], [2, 4 + wob * 0.4], [-3, -2 + wob * 0.4], [0, -2 + wob * 0.4]]); c.fillStyle = INK; c.fill();
      c.beginPath(); c.arc(-8, -6, 7, -2.6, -1.2); ink(c, 2.2, 'rgba(255,255,255,0.8)'); c.stroke();
      for (var b = 0; b < 3; b++) circ(c, 16 + b * 5, -14 - b * 6 + Math.sin(t * 5 + b) * 2, 2.6); c.fillStyle = '#B6FF3C'; c.fill();
    } else if (kind === 'octo') {
      // 기름 문어
      for (var q = 0; q < 4; q++) {
        var bx = -15 + q * 10;
        c.beginPath(); c.moveTo(bx, 6);
        c.bezierCurveTo(bx - 6 + Math.sin(t * 3 + q) * 4, 20, bx + 8 + Math.cos(t * 3 + q) * 5, 26, bx + Math.sin(t * 3 + q * 1.7) * 8, 36);
        ink(c, 6, INK); c.stroke(); c.beginPath(); c.moveTo(bx, 6);
        c.bezierCurveTo(bx - 6 + Math.sin(t * 3 + q) * 4, 20, bx + 8 + Math.cos(t * 3 + q) * 5, 26, bx + Math.sin(t * 3 + q * 1.7) * 8, 36);
        ink(c, 3, '#3E2A66'); c.stroke();
        circ(c, bx + Math.sin(t * 3 + q * 1.7) * 8 - 1, 30, 2.2); inkFill(c, '#B6FF3C', 1.2, INK);
      }
      ell(c, 0, -3, 20, 19); c.fillStyle = lg(c, -10, -20, 12, 14, [[0, '#6A4AA8'], [0.5, '#3A2A55'], [1, '#160C2E']]); c.fill(); ink(c, 3, INK); c.stroke();
      // 무지갯빛 기름 막
      c.beginPath(); c.arc(0, -3, 14, -2.5, -1.4); ink(c, 2.4, '#59E3FF'); c.stroke();
      c.beginPath(); c.arc(0, -3, 14, -1.1, -0.2); ink(c, 2.4, '#FF6BD6'); c.stroke();
      c.beginPath(); c.arc(0, -3, 14, 0.45, 1.2); ink(c, 2.2, '#B6FF3C'); c.stroke();
      ell(c, 0, -1, 9, 7); c.fillStyle = '#B6FF3C'; c.fill(); ink(c, 2, INK); c.stroke();
      ell(c, 0, -1, 3, 4.5); c.fillStyle = INK; c.fill();
    } else if (kind === 'shark') {
      // 플라스틱 상어 (페트병 조각으로 만든 몸)
      c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(-6, -18, 22, -6); c.quadraticCurveTo(32, -2, 24, 6); c.quadraticCurveTo(4, 16, -22, 2); c.closePath();
      c.fillStyle = lg(c, 0, -14, 0, 14, [[0, '#9BEBFF'], [0.5, '#3FB8F0'], [1, '#1D6FB8']]); c.fill(); ink(c, 3, INK); c.stroke();
      // 꼬리
      poly(c, [[-22, 0], [-34, -12], [-28, 0], [-34, 12]]); inkFill(c, '#3FB8F0', 2.6, INK);
      // 등지느러미
      poly(c, [[-4, -12], [0, -26], [10, -9]]); inkFill(c, '#FF5A36', 2.6, INK);
      // 입 + 이빨
      c.beginPath(); c.moveTo(6, 6); c.lineTo(26, 2); ink(c, 2.4, INK); c.stroke();
      for (var w = 0; w < 4; w++) { poly(c, [[9 + w * 4.4, 5.4 - w * 0.5], [11.2 + w * 4.4, 1.4 - w * 0.5], [13.4 + w * 4.4, 4.6 - w * 0.5]]); inkFill(c, '#FFFDF4', 1.4, INK); }
      // 눈
      circ(c, 12, -6, 4.4); inkFill(c, '#FFFDF4', 2, INK); circ(c, 13, -6, 2); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(6, -11); c.lineTo(18, -8); ink(c, 2.6, INK); c.stroke();
      // 플라스틱 라벨
      rr(c, -14, -8, 12, 6, 2); inkFill(c, '#FFD23F', 1.6, INK);
      ell(c, -2, 10, 14, 3.5); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fill();
    }
    if (o.hitFlash) { c.globalAlpha = o.hitFlash * 0.7; circ(c, 0, 0, 24); c.fillStyle = '#FFFFFF'; c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  해양 보스 4종
  // --------------------------------------------------------------------------
  function drawBoss(c, idx, x, y, s, t, o) {
    o = o || {};
    var B = BOSSES[idx % 4], ph = o.phase || 1, flash = o.hitFlash || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin(t * 1.7) * 5;
    c.translate(0, bob);
    if (idx === 0) {
      // 폐기물 크라켄 — 쓰레기 더미 머리 + 페트병 촉수
      for (var a = 0; a < 6; a++) {
        var ax = -55 + a * 22, wob = Math.sin(t * 2.4 + a * 0.9) * 12;
        c.beginPath(); c.moveTo(ax, 24);
        c.bezierCurveTo(ax - 14 + wob, 56, ax + 16 - wob, 74, ax + wob * 1.2, 96);
        ink(c, 15, INK); c.stroke();
        c.beginPath(); c.moveTo(ax, 24); c.bezierCurveTo(ax - 14 + wob, 56, ax + 16 - wob, 74, ax + wob * 1.2, 96);
        ink(c, 9, a % 2 ? '#8E5BFF' : '#FF3D9A'); c.stroke();
        // 빨판 (병뚜껑)
        for (var k = 1; k <= 2; k++) { circ(c, ax + wob * (0.3 + k * 0.35), 24 + k * 24, 4.2); inkFill(c, '#FFD23F', 1.8, INK); }
      }
      // 머리 (자루)
      ell(c, 0, -18, 62, 50); c.fillStyle = lg(c, -30, -60, 30, 30, [[0, '#B388FF'], [0.5, '#8E5BFF'], [1, '#4B1D9E']]); c.fill(); ink(c, 5, INK); c.stroke();
      // 머리에 박힌 쓰레기
      drawTrash(c, 'bottle', -36, -52, 0.7, t, { phase: 1, rot: -0.5 });
      drawTrash(c, 'can', 34, -56, 0.62, t, { phase: 2, rot: 0.4 });
      drawTrash(c, 'bag', 2, -64, 0.6, t, { phase: 3, rot: 0.1 });
      // 눈 2개 + 화난 눈썹
      for (var e = 0; e < 2; e++) {
        var ex = -22 + e * 44, ey = -20;
        circ(c, ex, ey, 15); inkFill(c, '#FFFDF4', 3.5, INK);
        circ(c, ex + (e ? -3 : 3), ey + 2, 7 + (ph > 1 ? 1.2 : 0)); c.fillStyle = ph > 1 ? '#FF3D3D' : INK; c.fill();
        circ(c, ex + (e ? -5 : 1), ey - 1, 2.2); c.fillStyle = '#FFFDF4'; c.fill();
        c.beginPath(); c.moveTo(ex + (e ? 16 : -16), ey - 22); c.lineTo(ex + (e ? -10 : 10), ey - 12); ink(c, 6, INK); c.stroke();
      }
      // 입 + 부리
      ell(c, 0, 12, 22, 14); inkFill(c, '#2B0F4A', 3.5, INK);
      poly(c, [[-8, 8], [0, 20], [8, 8]]); inkFill(c, '#FFD23F', 2.4, INK);
      for (var tt = 0; tt < 5; tt++) { poly(c, [[-18 + tt * 8, 5], [-15 + tt * 8, 12], [-12 + tt * 8, 5]]); inkFill(c, '#FFFDF4', 1.4, INK); }
    } else if (idx === 1) {
      // 오일 탱커 메카 — 유조선 로봇
      // 추진 화염
      for (var f = 0; f < 3; f++) {
        var fx = -44 + f * 44, fl = 22 + Math.sin(t * 18 + f * 2) * 9;
        poly(c, [[fx - 12, 40], [fx, 40 + fl], [fx + 12, 40]]); inkFill(c, f % 2 ? '#FFD23F' : '#FF8A00', 2.8, INK);
      }
      // 하체 (선체)
      c.beginPath(); c.moveTo(-66, 14); c.lineTo(-54, -18); c.lineTo(54, -18); c.lineTo(66, 14); c.lineTo(46, 40); c.lineTo(-46, 40); c.closePath();
      c.fillStyle = lg(c, 0, -18, 0, 40, [[0, '#FFB347'], [0.5, '#FF8A00'], [1, '#A84A00']]); c.fill(); ink(c, 5, INK); c.stroke();
      // 선체 줄무늬
      rr(c, -52, 2, 104, 12, 3); inkFill(c, '#2B1B3D', 2.6, INK);
      for (var st = 0; st < 6; st++) { rr(c, -46 + st * 16, 5, 8, 6, 1.5); inkFill(c, st % 2 ? '#FFD23F' : '#FF5A36', 1.4, INK); }
      // 머리 (선교탑) + 바이저
      rr(c, -34, -58, 68, 42, 10); c.fillStyle = lg(c, 0, -58, 0, -16, [[0, '#FFD9A0'], [1, '#FF9A2E']]); c.fill(); ink(c, 5, INK); c.stroke();
      rr(c, -24, -46, 48, 18, 8); inkFill(c, '#141B41', 3.2, INK);
      rr(c, -16, -42, 14 + Math.sin(t * 5) * 2, 8, 4); c.fillStyle = ph > 1 ? '#FF3D3D' : '#59E3FF'; c.fill();
      rr(c, 6, -42, 10, 8, 4); c.fillStyle = ph > 1 ? '#FF3D3D' : '#59E3FF'; c.fill(); ink(c, 1.8, INK); c.stroke();
      // 굴뚝
      rr(c, 24, -76, 14, 22, 4); inkFill(c, '#3A2A55', 3.2, INK);
      circ(c, 32 + Math.sin(t * 2) * 5, -84 - (t * 12 % 16), 6); c.fillStyle = 'rgba(80,70,100,0.55)'; c.fill();
      // 크레인 캐논 (왼쪽 겨냥)
      c.save(); c.translate(-52, -4); c.rotate(0.32 + Math.sin(t * 1.6) * 0.06);
      rr(c, -36, -11, 44, 22, 7); inkFill(c, '#FF5A36', 3.2, INK);
      rr(c, -44, -6, 12, 12, 3); inkFill(c, '#FFD23F', 2.6, INK);
      circ(c, 0, 0, 6); inkFill(c, '#FFFDF4', 2.2, INK);
      c.restore();
      // 오일 코어 (가슴)
      circ(c, 0, 10, 12 + Math.sin(t * 4) * 1.5); inkFill(c, ph > 1 ? '#FF3D3D' : '#B6FF3C', 3, INK);
      circ(c, 0, 10, 5); c.fillStyle = INK; c.fill();
      // 기름 방울
      for (var d = 0; d < 3; d++) { var dy = ((t * 30 + d * 22) % 50); circ(c, -30 + d * 30, 42 + dy, 4 - dy * 0.05); inkFill(c, '#221433', 1.6, '#59E3FF'); }
    } else if (idx === 2) {
      // 그물 거북 — 폐어망을 두른 거대 거북
      // 뒷지느러미
      ell(c, 54, 30, 20, 10, 0.5); inkFill(c, '#1F9E8F', 3.6, INK);
      // 껍질 (돔)
      c.beginPath(); c.moveTo(-62, 22); c.quadraticCurveTo(-56, -66, 0, -66); c.quadraticCurveTo(58, -66, 64, 22); c.closePath();
      c.fillStyle = lg(c, 0, -66, 0, 22, [[0, '#4FE0C8'], [0.5, '#2EC4B6'], [1, '#136E6B']]); c.fill(); ink(c, 5, INK); c.stroke();
      // 껍질 무늬 (육각)
      for (var hx = -2; hx < 3; hx++) for (var hy = 0; hy < 3; hy++) {
        var cx2 = -36 + hx * 32 + (hy % 2) * 16, cy2 = -44 + hy * 24;
        c.beginPath(); for (var hh = 0; hh < 6; hh++) { var ha = hh * TAU / 6 + 0.52; var px2 = cx2 + Math.cos(ha) * 13, py2 = cy2 + Math.sin(ha) * 11; if (hh) c.lineTo(px2, py2); else c.moveTo(px2, py2); } c.closePath();
        inkFill(c, hy % 2 ? '#7BF0DC' : '#3DD6C2', 2.2, INK);
      }
      // 온몸을 두른 폐어망 (그리드)
      for (var ni = -4; ni <= 4; ni++) {
        c.beginPath(); c.moveTo(ni * 14, -60 + Math.abs(ni) * 5); c.quadraticCurveTo(ni * 16, -10, ni * 15, 24); ink(c, 2.2, '#FFD23F'); c.stroke();
        c.beginPath(); c.moveTo(-60, ni * 9 + 2); c.quadraticCurveTo(0, ni * 10 - 12 + Math.abs(ni) * 4, 62, ni * 9 + 2); ink(c, 2.2, '#FF8A00'); c.stroke();
      }
      // 머리 (왼쪽으로)
      ell(c, -74, 2, 26, 22); inkFill(c, '#3DD6A8', 4.2, INK);
      ell(c, -96, 4, 12, 8); inkFill(c, '#FFD23F', 3.2, INK); // 부리
      circ(c, -82, -6, 7.5); inkFill(c, '#FFFDF4', 2.6, INK); circ(c, -84, -5, 3.4); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(-90, -16); c.lineTo(-76, -11); ink(c, 4, INK); c.stroke();
      // 앞지느러미
      ell(c, -30, 34, 26, 11, -0.28 + Math.sin(t * 2) * 0.12); inkFill(c, '#1F9E8F', 4.2, INK);
      // 등 위 그물 캐논
      rr(c, -8, -88, 34, 26, 7); inkFill(c, '#8E5BFF', 3.4, INK);
      rr(c, -26, -84, 22, 14, 5); inkFill(c, '#FFD23F', 3, INK);
      circ(c, 8, -75, 5); inkFill(c, '#FF3D3D', 2, INK);
      // 꼬리
      poly(c, [[58, 6], [84, -6], [78, 8]]); inkFill(c, '#1F9E8F', 3.2, INK);
    } else {
      // 마이크로 리바이어던 — 미세 플라스틱 뱀 대왕
      // 소용돌이 고리
      for (var r2 = 0; r2 < 3; r2++) {
        c.save(); c.rotate(t * (0.5 + r2 * 0.2) * (r2 % 2 ? -1 : 1)); ell(c, 0, 0, 86 + r2 * 12, 28 + r2 * 6); ink(c, 3, ['#59E3FF', '#FF3D7F', '#FFD23F'][r2]); c.stroke(); c.restore();
      }
      // 몸통 고리 (뒤)
      for (var c2 = 0; c2 < 3; c2++) {
        ell(c, 44 + c2 * 22, 18 + c2 * 16, 30 - c2 * 4, 22 - c2 * 3, 0.4);
        inkFill(c, c2 % 2 ? '#5B2EA6' : '#2C7BE5', 4.4, INK);
      }
      // 대왕 머리
      c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-52, -58, 12, -54); c.quadraticCurveTo(66, -50, 72, -6); c.quadraticCurveTo(60, 40, 4, 42); c.quadraticCurveTo(-48, 42, -70, 0); c.closePath();
      c.fillStyle = lg(c, -40, -54, 40, 42, [[0, '#7FE8FF'], [0.35, '#3D6BFF'], [0.7, '#8E3DFF'], [1, '#FF3D7F']]); c.fill(); ink(c, 5.5, INK); c.stroke();
      // 미세 플라스틱 비늘 (색종이 모자이크)
      for (var ms = 0; ms < 26; ms++) {
        var mx = -56 + rng(ms * 1.7) * 116, my = -46 + rng(ms * 2.9) * 74;
        c.save(); c.translate(mx, my); c.rotate(rng(ms) * 3);
        rr(c, -5, -3.5, 10, 7, 1.5); inkFill(c, ['#FFD23F', '#59E3FF', '#FF3D7F', '#B6FF3C', '#FFFDF4', '#FF8A00'][ms % 6], 1.5, INK);
        c.restore();
      }
      // 눈 3개
      var eyes = [[-34, -20, 10], [0, -30, 12], [30, -18, 10]];
      for (var e3 = 0; e3 < 3; e3++) {
        circ(c, eyes[e3][0], eyes[e3][1], eyes[e3][2]); inkFill(c, '#FFFDF4', 3, INK);
        circ(c, eyes[e3][0] + 2, eyes[e3][1] + 1, eyes[e3][2] * 0.42); c.fillStyle = ph >= 3 ? '#FF3D3D' : ph === 2 ? '#FF8A00' : INK; c.fill();
      }
      // 아가리 + 이빨
      c.beginPath(); c.moveTo(-64, 12); c.quadraticCurveTo(-20, 44, 42, 20); c.quadraticCurveTo(-16, 30, -64, 12); c.closePath();
      c.fillStyle = '#2B0F4A'; c.fill(); ink(c, 3.4, INK); c.stroke();
      for (var th = 0; th < 6; th++) { var tx2 = -54 + th * 16; poly(c, [[tx2, 17 + th * 3.2], [tx2 + 6, 28 + th * 2.6], [tx2 + 12, 20 + th * 3]]); inkFill(c, '#FFFDF4', 1.8, INK); }
      // 왕관 지느러미
      poly(c, [[-6, -52], [4, -80], [18, -54], [32, -82], [40, -50]]); inkFill(c, '#FFD23F', 4, INK);
    }
    if (flash > 0) {
      c.globalAlpha = clamp(flash, 0, 1) * 0.55; circ(c, 0, 0, idx === 3 ? 84 : 70); c.fillStyle = '#FFFFFF'; c.fill(); c.globalAlpha = 1;
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  바다 생물 구출 도감 16종
  // --------------------------------------------------------------------------
  function face(c, x, y, r, happy) {
    circ(c, x - r * 0.55, y - r * 0.15, r * 0.24); c.fillStyle = INK; c.fill();
    circ(c, x + r * 0.55, y - r * 0.15, r * 0.24); c.fillStyle = INK; c.fill();
    circ(c, x - r * 0.45, y - r * 0.28, r * 0.09); c.fillStyle = '#FFFDF4'; c.fill();
    circ(c, x + r * 0.65, y - r * 0.28, r * 0.09); c.fillStyle = '#FFFDF4'; c.fill();
    c.beginPath(); c.arc(x, y + r * 0.15, r * 0.36, 0.2, Math.PI - 0.2); ink(c, 2.4, INK); c.stroke();
  }
  function drawCreature(c, idx, x, y, s, t, o) {
    o = o || {};
    var D = CREATURES[clamp(idx, 0, CREATURES.length - 1)];
    var col = D.col, col2 = D.col2, wob = Math.sin(t * 3 + idx) * 2.5;
    c.save(); c.translate(x, y + wob * 0.4); c.scale(s, s);
    if (D.kind === 'seahorse') {
      c.beginPath(); c.moveTo(4, -20); c.quadraticCurveTo(18, -4, 6, 12); c.quadraticCurveTo(-6, 26, -14, 14); c.quadraticCurveTo(-18, 6, -10, 6);
      ink(c, 20, INK); c.stroke(); c.beginPath(); c.moveTo(4, -20); c.quadraticCurveTo(18, -4, 6, 12); c.quadraticCurveTo(-6, 26, -14, 14); c.quadraticCurveTo(-18, 6, -10, 6);
      ink(c, 13, col); c.stroke();
      // 왕관 + 주둥이
      poly(c, [[0, -20], [4, -32], [8, -22], [14, -30], [15, -18]]); inkFill(c, col2, 2.4, INK);
      c.beginPath(); c.moveTo(10, -14); c.lineTo(26, -10); ink(c, 11, INK); c.stroke(); c.beginPath(); c.moveTo(10, -14); c.lineTo(26, -10); ink(c, 6, col); c.stroke();
      circ(c, -10, -8, 12); inkFill(c, col, 2.6, INK); face(c, -10, -8, 8);
      c.beginPath(); c.moveTo(-16, -18); c.lineTo(-8, -16); ink(c, 2.4, INK); c.stroke();
    } else if (D.kind === 'manta') {
      var fl = Math.sin(t * 3.2 + idx) * 0.22;
      c.save(); c.rotate(fl);
      c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(-34, -22, -40, 2); c.quadraticCurveTo(-22, 0, -6, 12); c.quadraticCurveTo(0, 8, 6, 12); c.quadraticCurveTo(22, 0, 40, 2); c.quadraticCurveTo(34, -22, 0, -6); c.closePath();
      c.fillStyle = lg(c, -36, 0, 36, 0, [[0, col2], [0.5, col], [1, col2]]); c.fill(); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.moveTo(0, 10); c.quadraticCurveTo(6 + wob, 30, -2, 36); ink(c, 4, INK); c.stroke();
      c.restore();
      face(c, 0, -2, 10);
    } else if (D.kind === 'fish') {
      var tw = Math.sin(t * 8 + idx) * 0.25;
      c.save(); c.translate(14, 0); c.rotate(tw); poly(c, [[0, 0], [18, -14], [14, 0], [18, 14]]); inkFill(c, col2, 2.6, INK); c.restore();
      ell(c, 0, 0, 24, 17); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      for (var st = 0; st < 3; st++) { c.beginPath(); c.moveTo(-10 + st * 9, -15); c.lineTo(-14 + st * 9, 15); ink(c, 3.4, col2); c.stroke(); }
      poly(c, [[-4, -14], [6, -26], [14, -12]]); inkFill(c, col2, 2.4, INK);
      face(c, 8, -2, 10);
    } else if (D.kind === 'octopus') {
      for (var q2 = 0; q2 < 5; q2++) {
        var ox = -20 + q2 * 10;
        c.beginPath(); c.moveTo(ox, 8); c.quadraticCurveTo(ox - 8 + Math.sin(t * 4 + q2) * 5, 24, ox + 4 + Math.sin(t * 4 + q2 * 1.5) * 6, 32); ink(c, 8, INK); c.stroke();
        c.beginPath(); c.moveTo(ox, 8); c.quadraticCurveTo(ox - 8 + Math.sin(t * 4 + q2) * 5, 24, ox + 4 + Math.sin(t * 4 + q2 * 1.5) * 6, 32); ink(c, 4.4, col); c.stroke();
      }
      ell(c, 0, -4, 24, 22); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      for (var sp = 0; sp < 5; sp++) { circ(c, -16 + sp * 8, -14 + (sp % 2) * 8, 3.2); inkFill(c, col2, 1.4, INK); }
      face(c, 0, -2, 11);
      if (D.id === 'recycleocto') { c.save(); c.translate(0, -26); poly(c, [[0, -6], [6, 3], [-6, 3]]); inkFill(c, '#2EC4B6', 2, INK); c.restore(); }
    } else if (D.kind === 'dolphin') {
      c.beginPath(); c.moveTo(-28, 0); c.quadraticCurveTo(-20, -20, 14, -14); c.quadraticCurveTo(30, -10, 34, 2); c.quadraticCurveTo(24, 14, -4, 14); c.quadraticCurveTo(-22, 12, -28, 0); c.closePath();
      c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.moveTo(-28, 0); c.lineTo(-40, -10); c.lineTo(-36, 0); c.lineTo(-40, 10); c.closePath(); inkFill(c, col, 2.4, INK);
      poly(c, [[-4, -15], [2, -30], [12, -13]]); inkFill(c, col, 2.4, INK);
      c.beginPath(); c.moveTo(-10, 8); c.quadraticCurveTo(8, 14, 26, 6); ink(c, 6, col2); c.stroke();
      face(c, 16, -2, 9);
    } else if (D.kind === 'penguin') {
      ell(c, 0, 0, 19, 26); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      ell(c, 0, 6, 11, 17); c.fillStyle = '#FFFDF4'; c.fill(); ink(c, 2, INK); c.stroke();
      c.beginPath(); c.ellipse(-19, 2, 5, 13, 0.3 + Math.sin(t * 5) * 0.2, 0, TAU); inkFill(c, col, 2.4, INK);
      c.beginPath(); c.ellipse(19, 2, 5, 13, -0.3 - Math.sin(t * 5) * 0.2, 0, TAU); inkFill(c, col, 2.4, INK);
      poly(c, [[-5, -2], [5, -2], [0, 6]]); inkFill(c, col2, 2, INK);
      face(c, 0, -10, 9);
      ell(c, -8, 27, 6, 3.4); inkFill(c, col2, 2, INK); ell(c, 8, 27, 6, 3.4); inkFill(c, col2, 2, INK);
    } else if (D.kind === 'star') {
      c.save(); c.rotate(Math.sin(t * 2 + idx) * 0.14);
      star(c, 0, 0, 28, 13, 5, -Math.PI / 2); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      for (var sd = 0; sd < 5; sd++) { var sa = -Math.PI / 2 + sd * TAU / 5; circ(c, Math.cos(sa) * 13, Math.sin(sa) * 13, 2.8); inkFill(c, col2, 1.2, INK); }
      c.restore();
      face(c, 0, 0, 10);
    } else if (D.kind === 'jelly') {
      for (var j = 0; j < 4; j++) {
        c.beginPath(); c.moveTo(-14 + j * 9, 8); c.quadraticCurveTo(-18 + j * 10 + Math.sin(t * 4 + j) * 5, 22, -10 + j * 9 + Math.sin(t * 4 + j + 1) * 6, 32); ink(c, 4.6, col2); c.stroke();
      }
      ell(c, 0, -2, 25, 19); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      glow(c, 0, -2, 40, col2, 0.45);
      face(c, 0, -2, 10);
      c.beginPath(); c.arc(-6, -12, 9, -2.6, -1.3); ink(c, 2.4, 'rgba(255,255,255,0.85)'); c.stroke();
    } else if (D.kind === 'seal') {
      ell(c, 0, 4, 26, 20); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      ell(c, 0, 10, 16, 11); c.fillStyle = '#E8EEF8'; c.fill();
      ell(c, -24, 18, 10, 5, 0.5 + Math.sin(t * 4) * 0.15); inkFill(c, col, 2.4, INK);
      ell(c, 24, 18, 10, 5, -0.5); inkFill(c, col, 2.4, INK);
      circ(c, 0, -8, 15); inkFill(c, col, 2.8, INK);
      face(c, 0, -8, 11);
      ell(c, 0, -2, 4, 3); inkFill(c, INK, 0);
      for (var ws = 0; ws < 3; ws++) { c.beginPath(); c.moveTo(-5, -1 + ws * 2); c.lineTo(-18, -4 + ws * 5); ink(c, 1.6, INK); c.stroke(); c.beginPath(); c.moveTo(5, -1 + ws * 2); c.lineTo(18, -4 + ws * 5); ink(c, 1.6, INK); c.stroke(); }
      ell(c, -10, 0, 9, 5, -0.4); c.fillStyle = 'rgba(20,10,40,0.55)'; c.fill();
    } else if (D.kind === 'shrimp') {
      c.beginPath(); c.moveTo(-20, 6); c.quadraticCurveTo(-24, -24, 4, -22); c.quadraticCurveTo(26, -20, 22, 2); c.quadraticCurveTo(16, 18, -4, 16); c.quadraticCurveTo(-18, 16, -20, 6); c.closePath();
      c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      for (var sg = 0; sg < 4; sg++) { c.beginPath(); c.arc(-8 + sg * 9, -4 + sg * 2, 8, 1.2 + sg * 0.5, 2.4 + sg * 0.4); ink(c, 2, col2); c.stroke(); }
      poly(c, [[-20, 6], [-32, 0], [-30, 12], [-34, 18]]); inkFill(c, col2, 2.4, INK);
      c.beginPath(); c.moveTo(18, -14); c.quadraticCurveTo(34, -26, 30, -36); ink(c, 2.4, INK); c.stroke();
      c.beginPath(); c.moveTo(14, -16); c.quadraticCurveTo(28, -32, 20, -38); ink(c, 2.4, INK); c.stroke();
      circ(c, 14, -14, 5); inkFill(c, '#FFFDF4', 2, INK); circ(c, 15, -14, 2.2); c.fillStyle = INK; c.fill();
    } else if (D.kind === 'pelican') {
      ell(c, 0, 4, 22, 22); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.ellipse(-18, 6, 9, 16, 0.3 + Math.sin(t * 4) * 0.15, 0, TAU); inkFill(c, '#E8DDC8', 2.4, INK);
      circ(c, 8, -16, 13); inkFill(c, col, 2.8, INK);
      // 큰 주둥이
      c.beginPath(); c.moveTo(16, -16); c.lineTo(46, -8); c.quadraticCurveTo(36, 14, 16, 4); c.closePath(); inkFill(c, col2, 2.6, INK);
      c.beginPath(); c.moveTo(18, -2); c.quadraticCurveTo(32, 2, 42, -6); ink(c, 2, INK); c.stroke();
      face(c, 6, -18, 8);
      poly(c, [[-4, 24], [-2, 18], [6, 24]]); inkFill(c, col2, 2, INK); poly(c, [[8, 24], [10, 18], [16, 24]]); inkFill(c, col2, 2, INK);
    } else if (D.kind === 'angler') {
      c.beginPath(); c.moveTo(-24, 0); c.quadraticCurveTo(-10, -22, 16, -16); c.quadraticCurveTo(34, -8, 26, 8); c.quadraticCurveTo(4, 22, -24, 0); c.closePath();
      inkFill(c, col, 2.8, INK);
      poly(c, [[-24, 0], [-36, -12], [-32, 0], [-36, 12]]); inkFill(c, col, 2.4, INK);
      // 유혹 불빛
      c.beginPath(); c.moveTo(6, -16); c.quadraticCurveTo(14, -36, 26, -30); ink(c, 3, INK); c.stroke();
      glow(c, 28, -30, 22, col2, 0.6); circ(c, 28, -30, 5.5); inkFill(c, col2, 2, INK);
      // 이빨
      for (var at = 0; at < 4; at++) { poly(c, [[8 + at * 4.6, 6 - at * 0.8], [10.4 + at * 4.6, 12 - at * 0.8], [12.8 + at * 4.6, 5.4 - at * 0.8]]); inkFill(c, '#FFFDF4', 1.4, INK); }
      face(c, 14, -6, 9);
    } else if (D.kind === 'turtle') {
      ell(c, 0, 4, 24, 19); c.fillStyle = col; c.fill(); ink(c, 2.8, INK); c.stroke();
      for (var hh2 = 0; hh2 < 3; hh2++) { circ(c, -10 + hh2 * 10, 2 + (hh2 % 2) * 8, 6.5); inkFill(c, col2, 1.8, INK); }
      circ(c, -26, -4, 11); inkFill(c, col, 2.6, INK);
      circ(c, -30, -6, 2.4); c.fillStyle = INK; c.fill(); circ(c, -29, -7, 0.9); c.fillStyle = '#FFFDF4'; c.fill();
      c.beginPath(); c.arc(-30, 0, 5, 0.2, 1.3); ink(c, 2, INK); c.stroke();
      ell(c, -14, 20, 10, 5, 0.5); inkFill(c, col, 2.4, INK); ell(c, 16, 20, 10, 5, -0.5); inkFill(c, col, 2.4, INK);
      ell(c, 22, -2, 8, 5, -0.7); inkFill(c, col, 2.4, INK);
    } else if (D.kind === 'whale') {
      c.beginPath(); c.moveTo(-30, 2); c.quadraticCurveTo(-26, -24, 10, -22); c.quadraticCurveTo(34, -18, 36, 2); c.quadraticCurveTo(30, 22, 0, 22); c.quadraticCurveTo(-22, 20, -30, 2); c.closePath();
      c.fillStyle = lg(c, 0, -22, 0, 22, [[0, col], [0.6, col], [1, col2]]); c.fill(); ink(c, 2.8, INK); c.stroke();
      c.beginPath(); c.moveTo(-30, 2); c.lineTo(-46, -10); c.lineTo(-40, 2); c.lineTo(-46, 14); c.closePath(); inkFill(c, col, 2.4, INK);
      ell(c, -2, 6, 20, 11); c.fillStyle = rg(c, 0, 6, 2, 22, [[0, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0.25)']]); c.fill();
      star(c, -6, 8, 6, 2.6, 4, 0.4); inkFill(c, '#FFD23F', 1.2, INK); star(c, 8, 10, 4.4, 2, 4, 0.9); inkFill(c, '#FF6BD6', 1.2, INK);
      face(c, 20, -2, 9);
      // 물줄기
      c.beginPath(); c.moveTo(4, -22); c.quadraticCurveTo(2, -40, 12, -44); ink(c, 3, '#59E3FF'); c.stroke();
      circ(c, 14, -46, 3.2); inkFill(c, '#59E3FF', 1.4, INK); circ(c, 2, -36, 2.4); inkFill(c, '#59E3FF', 1.2, INK);
    }
    if (D.id === 'goldendolphin') { glow(c, 0, 0, 44, '#FFD23F', 0.45); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  구출 케이지 · 체크포인트 게이트 · 보스 탄환
  // --------------------------------------------------------------------------
  function drawCage(c, x, y, t, cid) {
    c.save(); c.translate(x, y + Math.sin(t * 2.4 + cid) * 4);
    glow(c, 0, -18, 58, '#FFD23F', 0.35);
    // 부표 링
    ell(c, 0, 16, 26, 10); inkFill(c, '#FF5A36', 3, INK);
    for (var i = 0; i < 4; i++) { c.beginPath(); c.ellipse(0, 16, 26, 10, 0, i * TAU / 4, i * TAU / 4 + 0.45); ink(c, 7, '#FFFDF4'); c.stroke(); }
    // 그물 돔
    c.beginPath(); c.arc(0, 12, 24, Math.PI, 0); c.closePath(); c.fillStyle = 'rgba(133,244,255,0.28)'; c.fill(); ink(c, 2.8, INK); c.stroke();
    for (var g = -2; g <= 2; g++) { c.beginPath(); c.moveTo(g * 10, 12); c.lineTo(g * 4, -10); ink(c, 1.6, '#FFD23F'); c.stroke(); }
    c.beginPath(); c.moveTo(-23, 2); c.lineTo(23, 2); ink(c, 1.6, '#FFD23F'); c.stroke(); c.beginPath(); c.moveTo(-18, -7); c.lineTo(18, -7); ink(c, 1.6, '#FFD23F'); c.stroke();
    // 갇힌 생물
    drawCreature(c, cid, 0, -2, 0.56, t, {});
    // 구조 신호
    circ(c, 20, -30, 11); inkFill(c, '#FFFDF4', 2.6, INK);
    textOutlined(c, '!', 20, -29, 14, '#FF3D3D', null);
    c.restore();
  }
  function drawGate(c, x, y, t, o) {
    o = o || {};
    c.save(); c.translate(x, y);
    // 빛기둥
    var g = c.createLinearGradient(0, 0, 0, -190);
    g.addColorStop(0, 'rgba(255,210,63,0.55)'); g.addColorStop(1, 'rgba(255,210,63,0)');
    c.fillStyle = g; c.fillRect(-16, -190, 32, 190);
    // 기둥
    c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -160); ink(c, 7, INK); c.stroke();
    c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -160); ink(c, 3.4, '#FFFDF4'); c.stroke();
    // 깃발
    var fl = Math.sin(t * 7) * 4;
    poly(c, [[0, -158], [56, -148 + fl], [0, -134]]); inkFill(c, '#FF5A36', 2.8, INK);
    poly(c, [[0, -132], [44, -124 + fl], [0, -112]]); inkFill(c, '#FFD23F', 2.8, INK);
    // 부표
    circ(c, 0, 4, 14); inkFill(c, '#FF5A36', 3, INK);
    c.beginPath(); c.arc(0, 4, 14, -1.2, 1.2); ink(c, 7, '#FFFDF4'); c.stroke();
    circ(c, 0, -162, 9); inkFill(c, '#FFD23F', 2.8, INK);
    textOutlined(c, '+6s', 30, -148 + fl, 11, '#FFFDF4', INK);
    c.restore();
  }
  function drawProjectile(c, kind, x, y, r, t, o) {
    o = o || {};
    c.save(); c.translate(x, y);
    if (kind === 'garbage') {
      drawTrash(c, o.trashKind || 'bottle', 0, 0, (r || 14) / 14, t, { rot: o.rot || 0 });
    } else if (kind === 'wave') {
      // 오일 웨이브
      c.beginPath(); c.moveTo(-r, r * 0.6); c.quadraticCurveTo(-r * 0.4, -r * 0.9, r * 0.2, -r * 0.3); c.quadraticCurveTo(r * 0.7, 0, r, r * 0.6); c.closePath();
      inkFill(c, '#221433', 3, INK);
      c.beginPath(); c.arc(0, -r * 0.1, r * 0.7, -2.4, -0.9); ink(c, 2.4, '#59E3FF'); c.stroke();
      c.beginPath(); c.arc(0, -r * 0.1, r * 0.7, -0.5, 0.5); ink(c, 2.4, '#FF6BD6'); c.stroke();
    } else {
      // 오일 구체 / 탄환
      var col = kind === 'orb' ? '#FF3D9A' : '#221433';
      glow(c, 0, 0, r * 2.2, '#59E3FF', 0.35);
      circ(c, 0, 0, r); c.fillStyle = lg(c, -r, -r, r, r, [[0, kind === 'orb' ? '#FF9AD2' : '#4B3A78'], [0.6, col], [1, '#0B0518']]); c.fill(); ink(c, 3, INK); c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.68, -2.5, -1.2); ink(c, 2.2, '#59E3FF'); c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.68, -0.9, 0.1); ink(c, 2.2, '#FF6BD6'); c.stroke();
      circ(c, -r * 0.3, -r * 0.35, r * 0.2); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  초상화 5종 (마린 · 클리 · 박사 · 나레이터 · 보스) + 엠블럼
  // --------------------------------------------------------------------------
  function drawEmblem(c, x, y, r, t) {
    c.save(); c.translate(x, y);
    circ(c, 0, 0, r); c.fillStyle = lg(c, -r, -r, r, r, [[0, '#59E3FF'], [0.55, '#1D6FB8'], [1, '#0B2A5E']]); c.fill();
    c.save(); circ(c, 0, 0, r); c.clip();
    // 파도 claw
    c.beginPath(); c.moveTo(-r, r * 0.3); c.quadraticCurveTo(-r * 0.3, -r * 0.75, r * 0.35, -r * 0.2); c.quadraticCurveTo(r * 0.8, r * 0.1, r, r * 0.5); c.lineTo(r, r); c.lineTo(-r, r); c.closePath();
    c.fillStyle = lg(c, 0, -r, 0, r, [[0, '#8BF2E2'], [1, '#0E86C9']]); c.fill(); ink(c, Math.max(3, r * 0.08), '#0B1B2B'); c.stroke();
    c.beginPath(); c.arc(r * 0.1, -r * 0.16, r * 0.3, Math.PI * 0.9, Math.PI * 1.9); ink(c, Math.max(3, r * 0.09), '#0B1B2B'); c.stroke();
    c.restore();
    circ(c, 0, 0, r - 2); ink(c, Math.max(3, r * 0.08), '#0B1B2B'); c.stroke();
    c.restore();
  }
  function drawPortrait(c, who, x, y, r, t, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y);
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip();
    // 배경
    var bgc = who === 'marin' ? ['#FFE7A8', '#FF8C42'] : who === 'clea' ? ['#9BF3E6', '#0E86C9'] : who === 'doc' ? ['#FFD9E8', '#B05BB0'] : ['#B388FF', '#2B0F4A'];
    c.fillStyle = lg(c, 0, -r, 0, r, [[0, bgc[0]], [1, bgc[1]]]); c.fillRect(-r, -r, r * 2, r * 2);
    // 우키요에 물결 배경
    c.globalAlpha = 0.35; c.strokeStyle = '#FFFDF4'; c.lineWidth = Math.max(2, r * 0.06);
    for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(-r * 0.5 + i * r * 0.5, r * 0.72, r * 0.36, Math.PI, 0); c.stroke(); }
    c.globalAlpha = 1;
    var k = r / 84;
    c.scale(k, k);
    if (who === 'marin') {
      // 어깨 (웻슈트)
      c.beginPath(); c.moveTo(-58, 86); c.quadraticCurveTo(-52, 34, 0, 30); c.quadraticCurveTo(52, 34, 58, 86); c.closePath(); inkFill(c, '#FF6A2B', 5, INK);
      rr(c, -10, 30, 20, 54, 6); inkFill(c, '#FFFDF4', 3.4, INK);
      // 목
      rr(c, -11, 14, 22, 22, 6); inkFill(c, '#FFD2A6', 4, INK);
      // 얼굴
      circ(c, 0, -18, 34); inkFill(c, '#FFD2A6', 5, INK);
      // 헤어 스파이크
      poly(c, [[-36, -28], [-52, -66], [-22, -52], [-12, -78], [4, -54], [24, -80], [30, -48], [52, -58], [38, -26], [22, -44], [0, -40], [-20, -46]]); inkFill(c, '#11305E', 4.6, INK);
      c.beginPath(); c.moveTo(-26, -52); c.quadraticCurveTo(-8, -68, 14, -56); ink(c, 4.4, '#35C6E8'); c.stroke();
      c.beginPath(); c.moveTo(22, -56); c.quadraticCurveTo(32, -64, 40, -54); ink(c, 4, '#35C6E8'); c.stroke();
      // 눈 (자신만만한 미소)
      ell(c, -13, -16, 6.5, 9); c.fillStyle = INK; c.fill(); ell(c, 14, -16, 6.5, 9); c.fillStyle = INK; c.fill();
      circ(c, -11, -20, 2.6); c.fillStyle = '#FFFDF4'; c.fill(); circ(c, 16, -20, 2.6); c.fillStyle = '#FFFDF4'; c.fill();
      c.beginPath(); c.moveTo(-24, -32); c.lineTo(-6, -28); ink(c, 5, INK); c.stroke();
      c.beginPath(); c.moveTo(24, -32); c.lineTo(6, -28); ink(c, 5, INK); c.stroke();
      c.beginPath(); c.arc(0, 2, 13, 0.2, Math.PI - 0.2); ink(c, 5, INK); c.stroke();
      c.beginPath(); c.moveTo(-6, 10); c.quadraticCurveTo(0, 14, 6, 10); ink(c, 3, '#FFFDF4'); c.stroke();
      // 볼터치
      circ(c, -24, 2, 7); c.fillStyle = 'rgba(255,90,54,0.35)'; c.fill(); circ(c, 24, 2, 7); c.fillStyle = 'rgba(255,90,54,0.35)'; c.fill();
      // 이마 고글
      rr(c, -30, -46, 60, 14, 7); inkFill(c, '#FFD23F', 4, INK); rr(c, -20, -43, 18, 8, 4); inkFill(c, '#59E3FF', 2.2, INK); rr(c, 2, -43, 18, 8, 4); inkFill(c, '#59E3FF', 2.2, INK);
    } else if (who === 'clea') {
      // 정화 드론 AI 클리
      c.beginPath(); c.moveTo(-30, -36); c.lineTo(-46, -60); ink(c, 6, INK); c.stroke(); circ(c, -48, -62, 9); inkFill(c, '#FFD23F', 4, INK);
      circ(c, 0, 0, 46); c.fillStyle = lg(c, -30, -40, 30, 40, [[0, '#FFFDF4'], [0.6, '#BFE9F5'], [1, '#6FB6D8']]); c.fill(); ink(c, 5, INK); c.stroke();
      rr(c, -30, -16, 60, 30, 15); inkFill(c, '#141B41', 4, INK);
      // 웃는 LED 눈
      c.beginPath(); c.arc(-13, 0, 9, Math.PI * 1.1, Math.PI * 1.9); ink(c, 5, '#59E3FF'); c.stroke();
      c.beginPath(); c.arc(15, 0, 9, Math.PI * 1.1, Math.PI * 1.9); ink(c, 5, '#59E3FF'); c.stroke();
      circ(c, -24, 10, 4); inkFill(c, '#FF6BD6', 0); circ(c, 26, 10, 4); inkFill(c, '#FF6BD6', 0);
      // 안테나
      c.beginPath(); c.moveTo(0, -46); c.lineTo(0, -66); ink(c, 5, INK); c.stroke(); glow(c, 0, -70, 16, '#FFD23F', 0.7); circ(c, 0, -70, 7); inkFill(c, '#FFD23F', 3, INK);
      // 프로펠러
      c.save(); c.translate(-52, 26); c.rotate(t * 8); c.beginPath(); c.ellipse(0, 0, 22, 5, 0, 0, TAU); inkFill(c, '#59E3FF', 3, INK); c.restore();
      c.save(); c.translate(52, 26); c.rotate(-t * 8); c.beginPath(); c.ellipse(0, 0, 22, 5, 0, 0, TAU); inkFill(c, '#59E3FF', 3, INK); c.restore();
      rr(c, -18, 30, 36, 12, 5); inkFill(c, '#FFD23F', 3.4, INK);
    } else if (who === 'doc') {
      // 어깨 (연구 가운)
      c.beginPath(); c.moveTo(-58, 86); c.quadraticCurveTo(-50, 32, 0, 28); c.quadraticCurveTo(50, 32, 58, 86); c.closePath(); inkFill(c, '#FFFDF4', 5, INK);
      poly(c, [[-12, 30], [0, 60], [12, 30]]); inkFill(c, '#FF5A36', 3, INK);
      rr(c, -11, 12, 22, 22, 6); inkFill(c, '#F2C49B', 4, INK);
      circ(c, 0, -16, 34); inkFill(c, '#F7CFA5', 5, INK);
      // 흰 머리 + 수염
      c.beginPath(); c.moveTo(-36, -22); c.quadraticCurveTo(-44, -64, 0, -60); c.quadraticCurveTo(44, -64, 36, -22); c.quadraticCurveTo(26, -44, 0, -44); c.quadraticCurveTo(-26, -44, -36, -22); c.closePath(); inkFill(c, '#E8EEF5', 4.6, INK);
      // 수염
      c.beginPath(); c.moveTo(-22, 8); c.quadraticCurveTo(0, 30, 22, 8); c.quadraticCurveTo(0, 16, -22, 8); c.closePath(); inkFill(c, '#E8EEF5', 4, INK);
      // 안경
      circ(c, -14, -14, 13); ink(c, 5, INK); c.stroke(); circ(c, 14, -14, 13); ink(c, 5, INK); c.stroke();
      c.beginPath(); c.moveTo(-1, -14); c.lineTo(1, -14); ink(c, 5, INK); c.stroke();
      circ(c, -14, -14, 5); c.fillStyle = INK; c.fill(); circ(c, 14, -14, 5); c.fillStyle = INK; c.fill();
      circ(c, -12, -16, 2); c.fillStyle = '#FFFDF4'; c.fill(); circ(c, 16, -16, 2); c.fillStyle = '#FFFDF4'; c.fill();
      c.beginPath(); c.arc(0, 6, 9, 0.2, Math.PI - 0.2); ink(c, 4, INK); c.stroke();
    } else if (who === 'boss') {
      var bi = opt.bossIdx || 0;
      drawBoss(c, bi, 0, 8, 0.74, t, { phase: 2 });
    } else {
      // 나레이터 — 파도 엠블럼
      drawEmblem(c, 0, 0, 62, t);
    }
    c.restore();
    // 테두리
    c.beginPath(); c.arc(0, 0, r, 0, TAU); ink(c, Math.max(4, r * 0.09), INK); c.stroke();
    c.restore();
  }

  return {
    CHAPTERS: CHAPTERS, BOARDS: BOARDS, UPGRADES: UPGRADES, TRASH: TRASH, TRASH_KINDS: TRASH_KINDS,
    BOSSES: BOSSES, CREATURES: CREATURES,
    waveN: waveN, waveY: waveY, waveInfo: waveInfo,
    drawBackground: drawBackground, drawSeigaihaBand: drawSeigaihaBand, drawIsland: drawIsland,
    drawWaveSurface: drawWaveSurface, drawFoamClaw: drawFoamClaw, drawSunDisc: drawSunDisc,
    drawBoard: drawBoard, drawSurfer: drawSurfer, drawRider: drawRider,
    drawTrash: drawTrash, drawMonster: drawMonster, drawBoss: drawBoss, drawCreature: drawCreature,
    drawCage: drawCage, drawGate: drawGate, drawProjectile: drawProjectile,
    drawFocusBurst: drawFocusBurst, drawSplashBurst: drawSplashBurst, drawShockRing: drawShockRing, drawSpeedLines: drawSpeedLines,
    drawPortrait: drawPortrait, drawEmblem: drawEmblem
  };
})();
