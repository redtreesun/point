/* ============================================================================
 *  DiaDrillSprites — 다이아 브레이커: 보석 채굴 드릴 ULTRA 코드 아트 모듈
 *  (#017 다이아 정리 → 실시간 지하 드릴 굴착 액션 × 보석 광맥 연쇄 붕괴 RPG)
 *
 *  화풍: 네오지오 메탈슬러그풍 리벳·기계 도트 일러스트 × 광산 램프 명암 대비
 *        (굵은 잉크 외곽선 · 리벳 강판 · 베벨 금속 · 램프 불빛 대비 · 다면체 보석 광택)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 코드 에셋:
 *   · 갱도 타일 9종 (흙 · 암석 · 암반 · 보석 6색 · 산소 캡슐 · 희귀 광물 · 낙석 · 보스 해치)
 *   · 광부 루크 + 전동 드릴 4종 (DRILL-01 강철 · 02 코발트 · 03 빙하 · 04 다이아 피니셔) + 파트너 드론 '톱니'
 *   · 4개 심층 배경 (석영 갱도 / 에메랄드 용암층 / 사파이어 빙굴 / 다이아 코어 제단) + 목재·강철 지지대 + 램프
 *   · 지하 보스 4종 (석영 골렘 · 에메랄드 마그마 웜 · 사파이어 프로스트 타이탄 · 다이아 코어 리바이어던)
 *   · 광물 도감 12종 · 초상화 5종 · 연쇄 붕괴/파편/먼지/충격파/스파크 FX · 램프 명암 셰이더
 *
 *  POINT STUDIO 공용 에셋 — assets/code/dia-drill-sprites.js
 * ========================================================================== */
window.DiaDrillSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#120D0A';
  var CREAM = '#FFF6E0';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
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
  function fillInk(c, fill, w, icol) { c.fillStyle = fill; c.fill(); ink(c, w, icol); c.stroke(); }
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
  function glow(c, x, y, r, col, a) {
    c.save();
    c.fillStyle = rg(c, x, y, 0, r, [[0, hexA(col, a == null ? 0.6 : a)], [0.55, hexA(col, (a == null ? 0.6 : a) * 0.32)], [1, hexA(col, 0)]]);
    circ(c, x, y, r); c.fill();
    c.restore();
  }

  // ==========================================================================
  //  데이터 — 4개 심층 (석영 갱도 → 에메랄드 용암층 → 사파이어 빙굴 → 다이아 코어 제단)
  // ==========================================================================
  var DEPTHS = [
    {
      id: 'quartz', no: 1, name: '석영 갱도', short: '석영 갱도', sub: '촛불이 흔들리는 첫 번째 갱도', emoji: '💎',
      desc: '리벳 강철 지지대가 늘어선 첫 갱도. 부드러운 흙과 석영 광맥, 같은 색 보석 3개 이상이 닿은 층을 깨면 광맥이 연쇄 붕괴한다.',
      bossIdx: 0, bossName: '석영 골렘', bossTitle: '석영 결정으로 빚어진 갱도의 파수꾼',
      length: 64, o2: 1.00, ore: [0, 1, 2], gemCols: [0, 1, 2, 3, 4], boulder: 0.55,
      pal: { top: '#3A2416', bot: '#140C07', soil: '#8A5830', soil2: '#B57A44', soilHi: '#E0A868', soilDark: '#553420', speck: '#3E2414',
        rock: '#6A7686', rock2: '#9FB0C2', rockDark: '#35404E', bedrock: '#3A3F4B', bedrock2: '#727C8E', beam: '#7A4E28', beamHi: '#C98A4A',
        mist: '#FFB84A', lamp: '#FFD27A', bg: '#4A2E1A', accent: '#FFB020' }
    },
    {
      id: 'emerald', no: 2, name: '에메랄드 용암층', short: '에메랄드 용암층', sub: '마그마가 숨 쉬는 초록빛 동굴', emoji: '🌋',
      desc: '바닥 틈새마다 주황 마그마가 숨 쉬는 용암층. 흙이 단단해지고 단단한 암석과 낙석이 늘어난다. 에메랄드 광맥이 초록빛으로 빛난다.',
      bossIdx: 1, bossName: '에메랄드 마그마 웜', bossTitle: '용암을 삼킨 초록 비늘의 지룡',
      length: 74, o2: 1.06, ore: [1, 2, 7], gemCols: [0, 1, 2, 4, 5], boulder: 0.72,
      pal: { top: '#1E100B', bot: '#0B0605', soil: '#3E2A22', soil2: '#5E3E2E', soilHi: '#8E5E3C', soilDark: '#24150F', speck: '#1C0F0A',
        rock: '#4E443A', rock2: '#7E6E5A', rockDark: '#241C16', bedrock: '#2E2A2A', bedrock2: '#5C5454', beam: '#5A3A22', beamHi: '#9A6A3A',
        mist: '#FF6A2E', lamp: '#FFC06A', bg: '#3A1A10', accent: '#25D97A', lava: '#FF5A1E', ember: '#7CFF6A' }
    },
    {
      id: 'sapphire', no: 3, name: '사파이어 빙굴', short: '사파이어 빙굴', sub: '얼음기둥이 자라는 지하 빙굴', emoji: '❄️',
      desc: '영하의 지하 빙굴. 단단한 암석이 많고 낙석이 자주 떨어진다. 사파이어와 아쿠아마린 광맥이 얼음 속에서 푸른빛을 낸다.',
      bossIdx: 2, bossName: '사파이어 프로스트 타이탄', bossTitle: '만년 빙굴을 지키는 얼음 거신',
      length: 84, o2: 1.12, ore: [0, 8, 9], gemCols: [0, 2, 3, 4, 5], boulder: 0.86,
      pal: { top: '#16263E', bot: '#070D18', soil: '#3E5678', soil2: '#5E7CA4', soilHi: '#A6C8EC', soilDark: '#22344C', speck: '#1A2A40',
        rock: '#5C7090', rock2: '#9AB4D8', rockDark: '#2A3A54', bedrock: '#2C3A52', bedrock2: '#647CA0', beam: '#3E5878', beamHi: '#8FB6E0',
        mist: '#9BE7FF', lamp: '#BFE9FF', bg: '#1A3050', accent: '#3B7DFF', ice: '#BFEFFF' }
    },
    {
      id: 'core', no: 4, name: '다이아 코어 제단', short: '다이아 코어 제단', sub: '지하 가장 깊은 곳, 다이아가 잠든 제단', emoji: '👑',
      desc: '지하 가장 깊은 다이아 코어 제단. 황금 지지대와 보랏빛 암반 사이로 다이아몬드 광맥이 눈부시게 빛난다 — 최종 보스가 기다린다.',
      bossIdx: 3, bossName: '다이아 코어 리바이어던', bossTitle: '다이아 코어를 삼킨 지하의 왕',
      length: 94, o2: 1.20, ore: [2, 7, 10], gemCols: [0, 1, 2, 3, 4, 5], boulder: 1.0,
      pal: { top: '#1B1030', bot: '#080410', soil: '#3A2A56', soil2: '#5A427E', soilHi: '#9A7ACC', soilDark: '#20153A', speck: '#150C28',
        rock: '#4A4468', rock2: '#8A80B8', rockDark: '#241E3C', bedrock: '#2A2440', bedrock2: '#6A5E98', beam: '#4A3A2A', beamHi: '#E0B454',
        mist: '#C58BFF', lamp: '#FFE08A', bg: '#241544', accent: '#FFD24A', gold: '#FFD24A' }
    }
  ];

  // ==========================================================================
  //  데이터 — 보석 6색 · 광물 도감 12종 · 드릴 4종 · 강화 4계열 · 보스 4종
  // ==========================================================================
  var GEMS = [
    { id: 'ruby', name: '루비', col: '#FF3D55', col2: '#FF9AA6', dark: '#8C1024', mineral: 3 },
    { id: 'emerald', name: '에메랄드', col: '#17C56A', col2: '#80FFB4', dark: '#0A6638', mineral: 4 },
    { id: 'topaz', name: '토파즈', col: '#FFC22E', col2: '#FFEB9A', dark: '#946400', mineral: 5 },
    { id: 'amethyst', name: '자수정', col: '#A55CF2', col2: '#DCB6FF', dark: '#52208C', mineral: 6 },
    { id: 'sapphire', name: '사파이어', col: '#3B7DFF', col2: '#9CC2FF', dark: '#123A9C', mineral: 8 },
    { id: 'diamond', name: '다이아몬드', col: '#5FEFFF', col2: '#E6FDFF', dark: '#16748F', mineral: 11 }
  ];

  var MINERALS = [
    { id: 'quartz', no: 1, name: '석영', en: 'QUARTZ', emoji: '🔹', col: '#E8F4FF', col2: '#9BD8FF', depth: 0, value: 30, rarity: '흔함',
      lore: '유리처럼 맑은 육각 기둥 결정. 갱도 램프 불빛을 받으면 은은하게 속에서 빛난다.' },
    { id: 'biotite', no: 2, name: '흑운모', en: 'BIOTITE', emoji: '⬛', col: '#4A4F60', col2: '#98A2BC', depth: 0, value: 45, rarity: '흔함',
      lore: '검은 비늘처럼 겹겹이 쌓인 운모. 광부 장인들이 드릴날을 벼리는 데 쓴다.' },
    { id: 'pyrite', no: 3, name: '황철석', en: 'PYRITE', emoji: '🟨', col: '#E8B21E', col2: '#FFF07A', depth: 0, value: 60, rarity: '보통',
      lore: '‘바보의 금’이라 불리는 황금빛 정육면체. 루크는 초보 시절 이걸 금으로 착각했다.' },
    { id: 'ruby', no: 4, name: '루비', en: 'RUBY', emoji: '🔴', col: '#FF3D55', col2: '#FF9AA6', depth: 0, value: 90, rarity: '보통',
      lore: '붉은 심장처럼 빛나는 보석. 루비 광맥 세 알이 닿으면 광맥 전체가 무너져 내린다.' },
    { id: 'emerald', no: 5, name: '에메랄드', en: 'EMERALD', emoji: '🟢', col: '#17C56A', col2: '#80FFB4', depth: 1, value: 110, rarity: '보통',
      lore: '용암층의 열기를 먹고 자란 초록 보석. 마그마 웜의 비늘과 똑같은 색이다.' },
    { id: 'topaz', no: 6, name: '토파즈', en: 'TOPAZ', emoji: '🟡', col: '#FFC22E', col2: '#FFEB9A', depth: 0, value: 100, rarity: '보통',
      lore: '갱도 램프 빛과 구분이 안 갈 만큼 따뜻한 노란 보석. 램프를 든 광부의 로망.' },
    { id: 'amethyst', no: 7, name: '자수정', en: 'AMETHYST', emoji: '🟣', col: '#A55CF2', col2: '#DCB6FF', depth: 1, value: 120, rarity: '희귀',
      lore: '보랏빛 결정 군집. 광맥이 무너질 때 유독 환한 빛을 뿜는다.' },
    { id: 'obsidian', no: 8, name: '마그마 옵시디언', en: 'OBSIDIAN', emoji: '🌋', col: '#1B1B26', col2: '#FF7A2E', depth: 1, value: 140, rarity: '희귀',
      lore: '용암이 식어 만든 검은 유리. 깨진 틈으로 아직 주황빛 열기가 남아 있다.' },
    { id: 'sapphire', no: 9, name: '사파이어', en: 'SAPPHIRE', emoji: '🔵', col: '#3B7DFF', col2: '#9CC2FF', depth: 2, value: 160, rarity: '희귀',
      lore: '빙굴 깊은 곳의 푸른 보석. 만지면 손끝이 얼얼할 만큼 차갑다.' },
    { id: 'aquamarine', no: 10, name: '아쿠아마린', en: 'AQUAMARINE', emoji: '🧊', col: '#3EE8D0', col2: '#C8FFF8', depth: 2, value: 150, rarity: '희귀',
      lore: '얼음 기둥 속에 갇혀 있던 바닷빛 결정. 빛을 통과시키면 물결이 일렁인다.' },
    { id: 'moonstone', no: 11, name: '문스톤', en: 'MOONSTONE', emoji: '🌙', col: '#C8D8FF', col2: '#FFFFFF', depth: 3, value: 190, rarity: '전설',
      lore: '달빛을 머금은 듯 은은한 무지갯빛 구슬. 제단 깊은 곳에서만 모습을 보인다.' },
    { id: 'diamond', no: 12, name: '다이아몬드', en: 'DIAMOND', emoji: '💠', col: '#5FEFFF', col2: '#FFFFFF', depth: 3, value: 260, rarity: '전설',
      lore: '지하 모든 광물의 왕. 다이아 코어 제단의 광맥에서만 빛난다.' }
  ];

  var DRILLS = [
    { id: 'steel', no: 1, en: 'DRILL-01', name: '강철 드릴', role: '균형형', emoji: '⛏️',
      desc: '리벳 강판으로 단단히 조인 기본 전동 드릴. 굴착·연쇄·열풍이 모두 무난한 올라운더.',
      drillMul: 1.00, chainMul: 1.00, megMul: 1.00, durBonus: 0, col: '#9FB0C2', col2: '#FFB020', unlock: null },
    { id: 'cobalt', no: 2, en: 'DRILL-02', name: '코발트 쾌속 드릴', role: '속공형', emoji: '⚡',
      desc: '이중 나선 코발트 비트를 단 경량 드릴. 굴착 속도가 가장 빠르다.',
      drillMul: 1.30, chainMul: 0.95, megMul: 1.05, durBonus: 0.2, col: '#3B7DFF', col2: '#7FE8FF', unlock: { depth: 0, cost: 320 } },
    { id: 'glacier', no: 3, en: 'DRILL-03', name: '빙하 크리스털 드릴', role: '연쇄형', emoji: '❄️',
      desc: '얼음 결정 날을 박은 드릴. 광맥 연쇄 붕괴의 충격 피해가 1.32배.',
      drillMul: 1.06, chainMul: 1.32, megMul: 0.95, durBonus: 0.4, col: '#8FE8FF', col2: '#FFFFFF', unlock: { depth: 1, cost: 560 } },
    { id: 'diamond', no: 4, en: 'DRILL-04', name: '다이아 피니셔', role: '열풍형', emoji: '💠',
      desc: '금테 두른 다이아몬드 멀티 비트. MEGA DRILL 열풍 돌파 지속과 위력이 1.35배.',
      drillMul: 1.18, chainMul: 1.15, megMul: 1.35, durBonus: 0.9, col: '#FFD24A', col2: '#5FEFFF', unlock: { depth: 2, cost: 880 } }
  ];

  var UPGRADES = [
    { id: 'drill', no: 1, name: '드릴', emoji: '⛏️', base: 140, max: 5, desc: '굴착 속도 +14% / Lv · 연쇄 충격 피해 +12% / Lv' },
    { id: 'tank', no: 2, name: '산소통', emoji: '🫧', base: 130, max: 5, desc: '최대 산소 +22 / Lv · 산소 소모 −9% / Lv' },
    { id: 'booster', no: 3, name: '부스터', emoji: '⚡', base: 120, max: 5, desc: '이동 속도 +8% / Lv · MEGA 게이지 +12% / Lv · 지속 +0.5초 / Lv' },
    { id: 'lamp', no: 4, name: '램프', emoji: '🔦', base: 150, max: 5, desc: '시야 반경 +20px / Lv · 보석 점수 +10% / Lv · 코인 +8% / Lv' }
  ];

  var BOSSES = [
    { id: 'golem', no: 1, name: '석영 골렘', short: '석영 골렘', title: '석영 결정으로 빚어진 갱도의 파수꾼', emoji: '🗿',
      hp: 300, phases: [0.5], col: '#FFD24A', col2: '#9BD8FF', speed: 1.0,
      desc: '석영 결정이 통째로 박힌 거대 골렘. 양팔을 내려쳐 낙석을 떨어뜨리고 지면을 울린다.',
      attacks: ['rockfall', 'shock', 'rockfall'], rage: ['rockfall2', 'shock', 'rockfall2'] },
    { id: 'magmaworm', no: 2, name: '에메랄드 마그마 웜', short: '마그마 웜', title: '용암을 삼킨 초록 비늘의 지룡', emoji: '🐉',
      hp: 450, phases: [0.5], col: '#25D97A', col2: '#FF5A1E', speed: 1.15,
      desc: '용암층을 파고다니는 거대 지룡. 입에서 마그마 덩어리를 뿌려 바닥을 태운다.',
      attacks: ['lava', 'rockfall', 'lava'], rage: ['lava2', 'rockfall2', 'lava2'] },
    { id: 'frosttitan', no: 3, name: '사파이어 프로스트 타이탄', short: '프로스트 타이탄', title: '만년 빙굴을 지키는 얼음 거신', emoji: '🧊',
      hp: 620, phases: [0.5], col: '#8FE8FF', col2: '#3B7DFF', speed: 1.2,
      desc: '빙굴의 얼음기둥이 깨어난 거신. 고드름을 쏟아내고 드릴 날을 얼려 느리게 만든다.',
      attacks: ['icicle', 'rockfall', 'shock'], rage: ['icicle2', 'rockfall2', 'icicle2'] },
    { id: 'leviathan', no: 4, name: '다이아 코어 리바이어던', short: '다이아 리바이어던', title: '다이아 코어를 삼킨 지하의 왕', emoji: '👑',
      hp: 860, phases: [0.62, 0.30], col: '#C58BFF', col2: '#FFD24A', speed: 1.25,
      desc: '다이아 코어를 심장으로 삼킨 지하의 왕. 세 개의 눈이 빛나며 3페이즈로 격노한다.',
      attacks: ['rockfall', 'lava', 'shock'], rage: ['beam', 'rockfall3', 'lava2', 'beam'] }
  ];

  // ==========================================================================
  //  배경 (심층별 동굴 + 지지대 + 램프)
  // ==========================================================================
  function drawCaveBackground(c, W, H, depthIdx, camPix, t) {
    var d = DEPTHS[clamp(depthIdx | 0, 0, 3)], pal = d.pal;
    c.save();
    c.fillStyle = lg(c, 0, 0, 0, H, [[0, pal.top], [0.55, pal.bg], [1, pal.bot]]);
    c.fillRect(0, 0, W, H);

    // 먼 지층 단면 (패럴랙스)
    var off = (camPix || 0) * 0.35;
    for (var b = 0; b < 7; b++) {
      var y0 = ((b * 150 - off) % 1050 + 1050) % 1050 - 130;
      c.fillStyle = hexA(pal.bot === '#0B0605' ? '#FF5A1E' : pal.soilDark, 0.28);
      c.beginPath();
      c.moveTo(0, y0 + 40);
      for (var x = 0; x <= W; x += 30) c.lineTo(x, y0 + Math.sin((x + b * 90) * 0.03) * 14 + (x % 60 === 0 ? 20 : 0));
      c.lineTo(W, y0 + 150); c.lineTo(0, y0 + 150); c.closePath(); c.fill();
      c.fillStyle = hexA(pal.accent, 0.07); c.fillRect(0, y0 + 2, W, 3);
    }
    // 배경 크리스털 실루엣
    for (var i = 0; i < 9; i++) {
      var gx = (i * 97 + 23) % W, gy = ((i * 173 - off * 0.6) % 900 + 900) % 900 - 60;
      var gr = 10 + rng(i * 7.3) * 14;
      c.fillStyle = hexA(pal.accent, 0.10 + 0.05 * Math.sin(t * 1.4 + i));
      poly(c, [[gx, gy - gr * 2.1], [gx + gr, gy - gr * 0.4], [gx + gr * 0.6, gy + gr], [gx - gr * 0.6, gy + gr], [gx - gr, gy - gr * 0.4]]);
      c.fill();
    }
    // 용암층/빙굴 특수 배경 빛
    if (d.id === 'emerald') {
      for (var k = 0; k < 3; k++) {
        var ly = ((k * 260 - off * 0.5) % 780 + 780) % 780 - 20;
        c.fillStyle = lg(c, 0, ly, 0, ly + 90, [[0, 'rgba(255,90,30,0)'], [1, 'rgba(255,120,40,' + (0.16 + 0.05 * Math.sin(t * 2 + k)) + ')']]);
        c.fillRect(0, ly, W, 90);
      }
    } else if (d.id === 'sapphire') {
      for (var s = 0; s < 6; s++) {
        var sx = (s * 71 + 15) % W, sy = ((s * 131 - off * 0.7) % 820 + 820) % 820 - 40;
        c.fillStyle = hexA('#BFEFFF', 0.10);
        poly(c, [[sx - 9, sy + 60], [sx, sy], [sx + 9, sy + 60]]); c.fill();
      }
    } else if (d.id === 'core') {
      for (var g = 0; g < 8; g++) {
        var cx2 = (g * 53 + 11) % W, cy2 = ((g * 149 - off * 0.5) % 880 + 880) % 880 - 40;
        glow(c, cx2, cy2, 34, '#FFD24A', 0.12 + 0.05 * Math.sin(t * 1.6 + g));
      }
    }
    c.restore();
  }

  // 지지대 (게임에서 타일 뒤에 그림) — 목재/강철 빔 + 램프
  function drawSupports(c, W, H, depthIdx, camPix, t) {
    var d = DEPTHS[clamp(depthIdx | 0, 0, 3)], pal = d.pal;
    var period = 168;
    var first = Math.floor((camPix - H) / period) * period;
    for (var wy = first; wy < camPix + H + period; wy += period) {
      var y = wy - camPix;
      // 가로 빔
      c.fillStyle = lg(c, 0, y - 9, 0, y + 9, [[0, pal.beamHi], [0.45, pal.beam], [1, hexA('#000', 0.55)]]);
      c.fillRect(10, y - 8, W - 20, 16);
      c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(10, y - 8, W - 20, 16);
      // 리벳
      for (var x = 26; x < W - 20; x += 44) { circ(c, x, y, 2.6); c.fillStyle = hexA('#FFE9C0', 0.75); c.fill(); circ(c, x - 0.8, y - 0.8, 1.1); c.fillStyle = '#FFF'; c.fill(); }
      // 좌우 포스트
      [4, W - 16].forEach(function (px) {
        c.fillStyle = lg(c, px, 0, px + 12, 0, [[0, pal.beamHi], [0.5, pal.beam], [1, hexA('#000', 0.5)]]);
        c.fillRect(px, y - 8, 12, period);
        c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(px, y - 8, 12, period);
        for (var ry = y + 14; ry < y + period; ry += 40) { circ(c, px + 6, ry, 2.2); c.fillStyle = '#FFE9C0'; c.fill(); }
      });
      // 램프 (좌측 기둥에 매단 등불)
      var lx = 22, ly = y + 24;
      var fl = 0.82 + 0.18 * Math.sin(t * 9 + wy * 0.03) * Math.sin(t * 3.3 + wy);
      glow(c, lx, ly, 46, pal.lamp, 0.42 * fl);
      rr(c, lx - 7, ly - 9, 14, 18, 4); fillInk(c, lg(c, lx, ly - 9, lx, ly + 9, [[0, '#FFF3C4'], [0.6, pal.lamp], [1, '#FF8A1E']]), 2, INK);
      c.beginPath(); c.moveTo(lx - 9, ly - 9); c.lineTo(lx + 9, ly - 9); ink(c, 2.4, INK); c.stroke();
      c.beginPath(); c.moveTo(lx, ly - 18); c.lineTo(lx, ly - 9); ink(c, 2, INK); c.stroke();
    }
  }

  // 광산 램프 명암 셰이더 — 플레이어 주변만 밝고 가장자리는 어둡게
  function drawLampShade(c, px, py, radius, W, y0, y1) {
    var g = c.createRadialGradient(px, py, radius * 0.34, px, py, radius);
    g.addColorStop(0, 'rgba(8,5,2,0)');
    g.addColorStop(0.52, 'rgba(8,5,2,0.16)');
    g.addColorStop(0.82, 'rgba(8,5,2,0.52)');
    g.addColorStop(1, 'rgba(8,5,2,0.80)');
    c.save(); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); c.restore();
  }
  function drawLampGlow(c, px, py, radius, col, a) {
    c.save(); c.globalCompositeOperation = 'lighter';
    var g = c.createRadialGradient(px, py, 0, px, py, radius);
    g.addColorStop(0, hexA(col || '#FFD27A', 0.20 * (a == null ? 1 : a)));
    g.addColorStop(0.5, hexA(col || '#FFD27A', 0.07 * (a == null ? 1 : a)));
    g.addColorStop(1, hexA(col || '#FFD27A', 0));
    c.fillStyle = g; c.beginPath(); c.arc(px, py, radius, 0, TAU); c.fill();
    c.restore();
  }

  // ==========================================================================
  //  타일 — 흙 · 암석 · 암반 · 보석 · 산소 캡슐 · 희귀 광물 · 낙석 · 보스 해치
  // ==========================================================================
  function drawGem(c, cx, cy, size, colorIdx, t, seed) {
    var g = GEMS[colorIdx % GEMS.length], r = size * 0.42;
    c.save(); c.translate(cx, cy);
    // 광채
    glow(c, 0, 0, r * 1.75, g.col, 0.34 + 0.10 * Math.sin(t * 3 + (seed || 0)));
    // 팔각 다면체
    var pts = [];
    for (var i = 0; i < 8; i++) { var a = Math.PI / 8 + i * TAU / 8; var rad = (i % 2 === 0) ? r : r * 0.86; pts.push([Math.cos(a) * rad, Math.sin(a) * rad * 1.06]); }
    poly(c, pts);
    c.fillStyle = lg(c, -r, -r, r, r, [[0, g.col2], [0.42, g.col], [1, g.dark]]);
    c.fill(); ink(c, Math.max(2, size * 0.065), INK); c.stroke();
    // 상단면 하이라이트
    poly(c, [[0, -r * 0.98], [r * 0.62, -r * 0.34], [0, -r * 0.1], [-r * 0.62, -r * 0.34]]);
    c.fillStyle = hexA('#FFFFFF', 0.42); c.fill();
    // 좌우 어두운 면
    poly(c, [[-r * 0.86, 0], [-r * 0.3, r * 0.5], [-r * 0.52, r * 0.95]]); c.fillStyle = hexA('#000000', 0.22); c.fill();
    poly(c, [[r * 0.86, 0], [r * 0.3, r * 0.5], [r * 0.52, r * 0.95]]); c.fillStyle = hexA('#000000', 0.16); c.fill();
    // 글린트 스파클
    var tw = 0.55 + 0.45 * Math.sin(t * 5 + (seed || 0) * 1.7);
    c.strokeStyle = hexA('#FFFFFF', 0.85 * tw); c.lineWidth = Math.max(1.2, size * 0.035); c.lineCap = 'round';
    var sx = -r * 0.34, sy = -r * 0.42, sl = r * 0.38 * tw;
    c.beginPath(); c.moveTo(sx - sl, sy); c.lineTo(sx + sl, sy); c.moveTo(sx, sy - sl); c.lineTo(sx, sy + sl); c.stroke();
    c.restore();
  }

  function drawBoulder(c, cx, cy, s, t, warn) {
    var r = s * 0.44;
    c.save(); c.translate(cx, cy);
    if (warn) glow(c, 0, 0, r * 1.9, '#FF4D2E', 0.45 + 0.3 * Math.sin(t * 14));
    // 그림자
    ell(c, 1, r * 0.82, r * 0.86, r * 0.2); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill();
    circ(c, 0, 0, r);
    c.fillStyle = rg(c, -r * 0.35, -r * 0.4, r * 0.1, r * 1.25, [[0, '#C6D2E0'], [0.45, '#7C8BA0'], [1, '#39455A']]);
    c.fill(); ink(c, 2.8, INK); c.stroke();
    // 균열
    c.beginPath(); c.moveTo(-r * 0.5, -r * 0.1); c.lineTo(-r * 0.12, 0.04 * r); c.lineTo(r * 0.05, r * 0.34); c.lineTo(r * 0.46, r * 0.3);
    ink(c, 2, hexA('#1B2333', 0.85)); c.stroke();
    c.beginPath(); c.moveTo(-r * 0.12, 0.04 * r); c.lineTo(-r * 0.2, -r * 0.5); ink(c, 1.8, hexA('#1B2333', 0.7)); c.stroke();
    // 금속 밴드 + 리벳
    c.save(); circ(c, 0, 0, r); c.clip();
    c.fillStyle = lg(c, 0, -r * 0.2, 0, r * 0.3, [[0, '#E0B060'], [1, '#8A5A20']]);
    c.fillRect(-r, -r * 0.08, r * 2, r * 0.24);
    c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(-r, -r * 0.08, r * 2, r * 0.24);
    for (var i = -2; i <= 2; i++) { circ(c, i * r * 0.36, r * 0.04, r * 0.06); c.fillStyle = '#FFF0C0'; c.fill(); }
    c.restore();
    // 하이라이트
    ell(c, -r * 0.34, -r * 0.42, r * 0.24, r * 0.14, -0.5); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
    if (warn) {
      c.font = '900 ' + Math.round(s * 0.34) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#FF4D2E'; c.fillText('!', 0, -r * 1.28);
    }
    c.restore();
  }

  function drawCapsule(c, cx, cy, s, t) {
    var pulse = 0.72 + 0.28 * Math.sin(t * 4);
    c.save(); c.translate(cx, cy);
    glow(c, 0, 0, s * 0.86, '#4FE3FF', 0.46 * pulse);
    // 탱크 몸통
    rr(c, -s * 0.22, -s * 0.32, s * 0.44, s * 0.64, s * 0.2);
    c.fillStyle = lg(c, -s * 0.22, 0, s * 0.22, 0, [[0, '#E8FDFF'], [0.45, '#63E4FF'], [1, '#127CA8']]);
    c.fill(); ink(c, 2.4, INK); c.stroke();
    // 금속 캡
    rr(c, -s * 0.17, -s * 0.4, s * 0.34, s * 0.14, 4); fillInk(c, '#C8D4E2', 2, INK);
    rr(c, -s * 0.17, s * 0.26, s * 0.34, s * 0.14, 4); fillInk(c, '#C8D4E2', 2, INK);
    // 하이라이트
    rr(c, -s * 0.15, -s * 0.2, s * 0.09, s * 0.34, 3); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
    // O2 라벨
    c.font = '900 ' + Math.round(s * 0.2) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#083048'; c.fillText('O₂', 0, s * 0.03);
    // 기포
    for (var i = 0; i < 3; i++) {
      var by = s * 0.42 - ((t * 26 + i * 17) % (s * 0.5));
      circ(c, -s * 0.34 + i * s * 0.1, by, 2 + (i % 2) * 1.2); c.fillStyle = hexA('#BFF4FF', 0.75 * (1 - (s * 0.42 - by) / (s * 0.5))); c.fill();
    }
    c.restore();
  }

  function drawTile(c, x, y, s, cell, depthIdx, t, opts) {
    if (!cell) return;
    opts = opts || {};
    var d = DEPTHS[clamp(depthIdx | 0, 0, 3)], pal = d.pal;
    var cx = x + s / 2, cy = y + s / 2;
    var ty = cell.t;
    c.save();
    if (ty === 'soil') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, pal.soil2], [0.5, pal.soil], [1, pal.soilDark]]);
      c.fillRect(x, y, s, s);
      c.fillStyle = hexA(pal.soilHi, 0.45); c.fillRect(x + 2, y + 2, s - 4, 3);
      c.fillStyle = 'rgba(0,0,0,0.26)'; c.fillRect(x, y + s - 4, s, 4);
      // 자갈 speckle
      for (var i = 0; i < 6; i++) {
        var r1 = rng(x * 0.17 + y * 0.31 + i * 3.7), r2 = rng(x * 0.41 + y * 0.13 + i * 7.1), r3 = rng(x * 0.07 + y * 0.53 + i);
        c.fillStyle = i % 3 === 0 ? hexA(pal.soilHi, 0.55) : hexA(pal.speck, 0.7);
        circ(c, x + 4 + r1 * (s - 8), y + 5 + r2 * (s - 10), 1.4 + r3 * 2.2); c.fill();
      }
      c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1.2; c.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
    } else if (ty === 'rock') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, pal.rock2], [0.5, pal.rock], [1, pal.rockDark]]);
      c.fillRect(x, y, s, s);
      rr(c, x + 3, y + 3, s - 6, s - 6, 5);
      c.fillStyle = lg(c, x + 3, y + 3, x + s - 3, y + s - 3, [[0, hexA('#FFFFFF', 0.22)], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.28)']]);
      c.fill(); ink(c, 1.6, hexA(pal.rockDark, 0.9)); c.stroke();
      // 모서리 리벳
      [[6, 6], [s - 6, 6], [6, s - 6], [s - 6, s - 6]].forEach(function (p) {
        circ(c, x + p[0], y + p[1], 2.1); c.fillStyle = '#E8EEF6'; c.fill(); ink(c, 1, INK); c.stroke();
      });
      c.strokeStyle = hexA(pal.rockDark, 0.8); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x + 8, y + s * 0.62); c.lineTo(x + s * 0.4, y + s * 0.42); c.lineTo(x + s * 0.66, y + s * 0.56); c.stroke();
    } else if (ty === 'rubble') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, '#7A6450'], [0.5, '#5A4638'], [1, '#2E241C']]);
      c.fillRect(x, y, s, s);
      for (var rb = 0; rb < 5; rb++) {
        var rx1 = rng(x * 0.3 + rb * 5.1), ry1 = rng(y * 0.2 + rb * 3.7);
        rr(c, x + 3 + rx1 * (s - 14), y + 3 + ry1 * (s - 14), 6 + rx1 * 6, 5 + ry1 * 5, 2);
        c.fillStyle = hexA(pal.rock2, 0.55); c.fill(); c.strokeStyle = hexA(INK, 0.7); c.lineWidth = 1.4; c.stroke();
      }
      c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(x + 0.8, y + 0.8, s - 1.6, s - 1.6);
    } else if (ty === 'bedrock') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, pal.bedrock2], [0.45, pal.bedrock], [1, '#16181E']]);
      c.fillRect(x, y, s, s);
      c.save(); c.beginPath(); c.rect(x, y, s, s); c.clip();
      c.strokeStyle = hexA('#FFB020', 0.16); c.lineWidth = 5;
      for (var q = -s; q < s * 2; q += 14) { c.beginPath(); c.moveTo(x + q, y + s); c.lineTo(x + q + s, y); c.stroke(); }
      c.restore();
      [[7, 7], [s - 7, 7], [7, s - 7], [s - 7, s - 7]].forEach(function (p) {
        circ(c, x + p[0], y + p[1], 2.5); c.fillStyle = '#E0E8F2'; c.fill(); ink(c, 1.1, INK); c.stroke();
      });
      c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(x + 0.8, y + 0.8, s - 1.6, s - 1.6);
    } else if (ty === 'gem') {
      // 보석 소켓 (어두운 흙)
      c.fillStyle = lg(c, x, y, x, y + s, [[0, hexA(pal.soilDark, 0.85)], [1, hexA('#000000', 0.6)]]);
      c.fillRect(x, y, s, s);
      c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1.2; c.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
      drawGem(c, cx, cy, s, cell.c, t, (cell.seed || (x * 0.1 + y * 0.07)));
    } else if (ty === 'cap') {
      c.fillStyle = hexA(pal.soilDark, 0.8); c.fillRect(x, y, s, s);
      drawCapsule(c, cx, cy, s, t);
    } else if (ty === 'ore') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, hexA(pal.soilDark, 0.9)], [1, hexA('#000000', 0.65)]]);
      c.fillRect(x, y, s, s);
      drawMineral(c, cx, cy, s * 0.36, cell.m, t);
      var tw2 = 0.5 + 0.5 * Math.sin(t * 6 + (cell.seed || 1));
      c.strokeStyle = hexA('#FFFFFF', 0.7 * tw2); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx + s * 0.2, cy - s * 0.28); c.lineTo(cx + s * 0.4, cy - s * 0.28); c.moveTo(cx + s * 0.3, cy - s * 0.38); c.lineTo(cx + s * 0.3, cy - s * 0.18); c.stroke();
    } else if (ty === 'boulder') {
      drawBoulder(c, cx, cy, s, t, !!cell.warn);
    } else if (ty === 'gate') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, '#2A2F3A'], [1, '#0E1118']]); c.fillRect(x, y, s, s);
      circ(c, cx, cy, s * 0.36); fillInk(c, lg(c, cx, cy - 14, cx, cy + 14, [[0, '#FFE08A'], [0.6, '#FF8A1E'], [1, '#7A2A00']]), 2.6, INK);
      circ(c, cx, cy, s * 0.2); c.fillStyle = hexA('#FFF6D0', 0.6 + 0.3 * Math.sin(t * 5)); c.fill();
      for (var g2 = 0; g2 < 4; g2++) { var ga = g2 * Math.PI / 2 + t * 0.6; circ(c, cx + Math.cos(ga) * s * 0.3, cy + Math.sin(ga) * s * 0.3, 2.4); c.fillStyle = '#FFB020'; c.fill(); }
    } else if (ty === 'lava') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, '#FFE066'], [0.45, '#FF7A1E'], [1, '#B8240A']]);
      c.fillRect(x, y, s, s);
      c.fillStyle = hexA('#FFF6C0', 0.5 + 0.3 * Math.sin(t * 6 + x)); c.beginPath(); c.ellipse(cx, cy + 2, s * 0.26, s * 0.12, 0, 0, TAU); c.fill();
      c.strokeStyle = INK; c.lineWidth = 1.4; c.strokeRect(x + 0.7, y + 0.7, s - 1.4, s - 1.4);
    } else if (ty === 'ice') {
      c.fillStyle = lg(c, x, y, x, y + s, [[0, '#D8F6FF'], [0.5, '#7FD4F2'], [1, '#3A86B8']]); c.fillRect(x, y, s, s);
      c.strokeStyle = hexA('#FFFFFF', 0.8); c.lineWidth = 2; c.beginPath(); c.moveTo(x + 6, y + s * 0.4); c.lineTo(x + s * 0.5, y + 8); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 1.4; c.strokeRect(x + 0.7, y + 0.7, s - 1.4, s - 1.4);
    }
    c.restore();
  }

  // ==========================================================================
  //  광물 도감 12종 아이콘
  // ==========================================================================
  function drawMineral(c, cx, cy, r, idx, t) {
    var m = MINERALS[clamp(idx | 0, 0, 11)];
    c.save(); c.translate(cx, cy);
    glow(c, 0, 0, r * 1.5, m.col2, 0.28 + 0.08 * Math.sin(t * 3 + idx));
    var i, a, pts;
    var inkW = Math.max(1.8, r * 0.16);
    if (m.id === 'quartz') {
      [[-0.45, 0.1, 0.52, 1.0], [0.15, -0.05, 0.6, 1.25], [0.6, 0.2, 0.46, 0.86]].forEach(function (q, k) {
        c.save(); c.translate(q[0] * r, q[1] * r); c.rotate(k * 0.14 - 0.1);
        poly(c, [[0, -q[3] * r], [q[2] * r * 0.62, -q[3] * r * 0.5], [q[2] * r * 0.62, q[3] * r * 0.5], [0, q[3] * r], [-q[2] * r * 0.62, q[3] * r * 0.5], [-q[2] * r * 0.62, -q[3] * r * 0.5]]);
        fillInk(c, lg(c, -r * 0.5, -r, r * 0.5, r, [[0, '#FFFFFF'], [0.5, m.col], [1, m.col2]]), inkW, INK);
        c.beginPath(); c.moveTo(-q[2] * r * 0.32, -q[3] * r * 0.4); c.lineTo(0, -q[3] * r * 0.84); ink(c, inkW * 0.6, hexA('#FFFFFF', 0.85)); c.stroke();
        c.restore();
      });
    } else if (m.id === 'biotite') {
      for (i = 3; i >= 0; i--) {
        ell(c, -i * r * 0.12 + r * 0.1, i * r * 0.22 - r * 0.2, r * 0.66, r * 0.34, -0.32);
        fillInk(c, lg(c, -r, -r, r, r, [[0, '#8B93AA'], [0.5, m.col], [1, '#20222C']]), inkW, INK);
        c.beginPath(); c.moveTo(-r * 0.4, i * r * 0.22 - r * 0.28); c.lineTo(r * 0.2, i * r * 0.22 - r * 0.44); ink(c, inkW * 0.55, hexA('#FFFFFF', 0.6)); c.stroke();
      }
    } else if (m.id === 'pyrite') {
      [[-0.4, 0.28, 0.42], [0.28, 0.14, 0.56], [-0.05, -0.44, 0.38]].forEach(function (q) {
        var s = q[2] * r;
        c.save(); c.translate(q[0] * r, q[1] * r); c.rotate(0.12);
        rr(c, -s, -s, s * 2, s * 2, s * 0.16); fillInk(c, lg(c, -s, -s, s, s, [[0, '#FFF6A8'], [0.45, m.col], [1, '#9A6A00']]), inkW, INK);
        rr(c, -s * 0.62, -s * 0.62, s * 1.24, s * 1.24, s * 0.1); ink(c, inkW * 0.55, hexA('#7A5200', 0.8)); c.stroke();
        c.restore();
      });
    } else if (m.id === 'ruby') {
      pts = []; for (i = 0; i < 6; i++) { a = Math.PI / 6 + i * TAU / 6; pts.push([Math.cos(a) * r, Math.sin(a) * r * 1.08]); }
      poly(c, pts); fillInk(c, lg(c, -r, -r, r, r, [[0, m.col2], [0.45, m.col], [1, m.dark || '#50081A']]), inkW, INK);
      poly(c, [[0, -r * 1.02], [r * 0.66, -r * 0.3], [0, -r * 0.06], [-r * 0.66, -r * 0.3]]); c.fillStyle = hexA('#FFFFFF', 0.4); c.fill();
    } else if (m.id === 'emerald') {
      rr(c, -r * 0.78, -r * 0.92, r * 1.56, r * 1.84, r * 0.26); fillInk(c, lg(c, -r, -r, r, r, [[0, m.col2], [0.45, m.col], [1, '#074C28']]), inkW, INK);
      rr(c, -r * 0.46, -r * 0.58, r * 0.92, r * 1.16, r * 0.12); ink(c, inkW * 0.55, hexA('#FFFFFF', 0.65)); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.3, -r * 0.72); c.lineTo(-r * 0.3, r * 0.72); ink(c, inkW * 0.5, hexA('#FFFFFF', 0.35)); c.stroke();
    } else if (m.id === 'topaz') {
      poly(c, [[0, -r * 1.06], [r * 0.92, r * 0.66], [-r * 0.92, r * 0.66]]); fillInk(c, lg(c, -r, -r, r, r, [[0, '#FFF7C0'], [0.4, m.col], [1, '#A87200']]), inkW, INK);
      poly(c, [[0, -r * 0.6], [r * 0.36, r * 0.5], [-r * 0.36, r * 0.5]]); ink(c, inkW * 0.55, hexA('#FFFFFF', 0.6)); c.stroke();
    } else if (m.id === 'amethyst') {
      circ(c, 0, r * 0.1, r * 0.86); fillInk(c, lg(c, -r, -r, r, r, [[0, '#6B3AC0'], [1, '#2A1050']]), inkW, INK);
      for (i = 0; i < 5; i++) {
        a = -Math.PI + i * Math.PI / 4;
        c.save(); c.translate(Math.cos(a) * r * 0.34, r * 0.1 + Math.sin(a) * r * 0.2); c.rotate(a + Math.PI / 2);
        poly(c, [[0, -r * 0.42], [r * 0.19, 0], [0, r * 0.18], [-r * 0.19, 0]]);
        fillInk(c, lg(c, 0, -r * 0.4, 0, r * 0.2, [[0, '#F0D4FF'], [0.5, m.col], [1, '#5A2AA0']]), inkW * 0.8, INK);
        c.restore();
      }
    } else if (m.id === 'obsidian') {
      poly(c, [[-r * 0.2, -r * 1.02], [r * 0.62, -r * 0.28], [r * 0.3, r * 0.5], [r * 0.44, r * 1.0], [-r * 0.4, r * 0.72], [-r * 0.66, -r * 0.1]]);
      fillInk(c, lg(c, -r, -r, r, r, [[0, '#4A4A66'], [0.4, m.col], [1, '#0A0A12']]), inkW, INK);
      c.beginPath(); c.moveTo(r * 0.62, -r * 0.28); c.lineTo(r * 0.24, r * 0.36); c.lineTo(r * 0.4, r * 0.86); ink(c, inkW * 0.8, m.col2); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.2, -r * 1.02); c.lineTo(-r * 0.26, -r * 0.2); ink(c, inkW * 0.6, hexA('#FFFFFF', 0.55)); c.stroke();
    } else if (m.id === 'sapphire') {
      ell(c, 0, 0, r * 0.86, r * 1.0); fillInk(c, lg(c, -r, -r, r, r, [[0, m.col2], [0.45, m.col], [1, '#0E2C80']]), inkW, INK);
      ell(c, 0, 0, r * 0.46, r * 0.56); ink(c, inkW * 0.55, hexA('#FFFFFF', 0.65)); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.5, -r * 0.3); c.lineTo(-r * 0.2, -r * 0.62); ink(c, inkW * 0.7, hexA('#FFFFFF', 0.8)); c.stroke();
    } else if (m.id === 'aquamarine') {
      poly(c, [[0, -r * 1.1], [r * 0.44, -r * 0.6], [r * 0.44, r * 0.7], [0, r * 1.0], [-r * 0.44, r * 0.7], [-r * 0.44, -r * 0.6]]);
      fillInk(c, lg(c, -r, -r, r, r, [[0, '#E0FFFA'], [0.4, m.col], [1, '#0E8A84']]), inkW, INK);
      c.beginPath(); c.moveTo(-r * 0.2, -r * 0.8); c.lineTo(-r * 0.2, r * 0.74); ink(c, inkW * 0.55, hexA('#FFFFFF', 0.75)); c.stroke();
      c.beginPath(); c.moveTo(r * 0.1, -r * 0.9); c.lineTo(r * 0.1, r * 0.8); ink(c, inkW * 0.4, hexA('#FFFFFF', 0.4)); c.stroke();
    } else if (m.id === 'moonstone') {
      circ(c, 0, 0, r * 0.9); fillInk(c, rg(c, -r * 0.3, -r * 0.34, r * 0.1, r * 1.2, [[0, '#FFFFFF'], [0.45, m.col], [1, '#6E7EB8']]), inkW, INK);
      c.beginPath(); c.arc(0, 0, r * 0.5, Math.PI * 0.9, Math.PI * 1.7); ink(c, inkW * 0.6, hexA('#FFFFFF', 0.9)); c.stroke();
      poly(c, [[r * 0.2, -r * 0.56], [r * 0.44, -r * 0.24], [r * 0.16, -r * 0.06], [r * 0.34, -r * 0.36]]); c.fillStyle = hexA('#FFFFFF', 0.8); c.fill();
    } else {
      // diamond (brilliant cut)
      poly(c, [[-r * 0.62, -r * 0.5], [r * 0.62, -r * 0.5], [r * 0.98, -r * 0.06], [0, r * 1.04], [-r * 0.98, -r * 0.06]]);
      fillInk(c, lg(c, -r, -r, r, r, [[0, '#FFFFFF'], [0.4, m.col], [1, '#1788A8']]), inkW, INK);
      c.beginPath(); c.moveTo(-r * 0.62, -r * 0.5); c.lineTo(-r * 0.98, -r * 0.06); c.lineTo(r * 0.98, -r * 0.06); c.lineTo(r * 0.62, -r * 0.5); c.closePath();
      ink(c, inkW * 0.55, hexA('#0B4A60', 0.7)); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.32, -r * 0.06); c.lineTo(0, r * 1.0); c.moveTo(r * 0.32, -r * 0.06); c.lineTo(0, r * 1.0); c.moveTo(-r * 0.32, -r * 0.06); c.lineTo(0, -r * 0.5); c.lineTo(r * 0.32, -r * 0.06);
      ink(c, inkW * 0.5, hexA('#0B4A60', 0.6)); c.stroke();
    }
    c.restore();
  }

  // ==========================================================================
  //  드릴 4종 (허브 카드 · 타이틀 · 파트너 일러스트)
  // ==========================================================================
  function drawDrillBit(c, x, y, len, w, col, col2, spin, mega) {
    // ─ x 방향(+x)으로 뻗는 드릴 비트. x,y = 베이스 중심
    c.save(); c.translate(x, y);
    if (mega) glow(c, len * 0.5, 0, len * 1.5, '#FF8A1E', 0.5);
    // 축
    rr(c, 0, -w * 0.34, len * 0.3, w * 0.68, w * 0.14); fillInk(c, '#8A96A8', 2.2, INK);
    // 콘
    poly(c, [[len * 0.26, -w * 0.5], [len, 0], [len * 0.26, w * 0.5]]);
    fillInk(c, lg(c, len * 0.26, -w * 0.5, len, w * 0.5, [[0, col2], [0.5, col], [1, '#4A5260']]), 2.4, INK);
    // 나선 플루트 (spin 애니메이션)
    c.save(); poly(c, [[len * 0.26, -w * 0.5], [len, 0], [len * 0.26, w * 0.5]]); c.clip();
    for (var i = 0; i < 4; i++) {
      var fx = len * (0.28 + i * 0.18) + ((spin || 0) % 1) * len * 0.08;
      c.beginPath(); c.moveTo(fx, -w * 0.6); c.lineTo(fx + len * 0.16, w * 0.6); ink(c, Math.max(1.6, w * 0.16), hexA('#1B222E', 0.75)); c.stroke();
    }
    c.restore();
    // 금속 링
    rr(c, len * 0.2, -w * 0.62, len * 0.08, w * 1.24, 3); fillInk(c, '#E0B060', 2, INK);
    c.restore();
  }

  function drawDrillModel(c, cx, cy, s, idx, t) {
    var dr = DRILLS[clamp(idx | 0, 0, 3)];
    c.save(); c.translate(cx, cy);
    c.scale(s / 100, s / 100);
    // 배경 원형 배지
    circ(c, 0, 0, 62); fillInk(c, rg(c, -16, -20, 4, 76, [[0, hexA(dr.col2, 0.9)], [0.5, '#2A2E3A'], [1, '#101218']]), 3.4, INK);
    // 코그 문양
    c.save(); c.rotate(t * 0.5);
    for (var i = 0; i < 10; i++) {
      var a = i * TAU / 10;
      c.save(); c.rotate(a); rr(c, -6, -58, 12, 12, 3); fillInk(c, hexA(dr.col, 0.35), 1.6, hexA('#000', 0.5)); c.restore();
    }
    c.restore();
    // 드릴 (대각선으로 45°)
    c.save(); c.rotate(-0.42);
    drawDrillBit(c, -40, 0, 92, 40, dr.col, dr.col2, t * 2.4, true);
    // 핸들 그립
    rr(c, -58, -17, 24, 34, 8); fillInk(c, lg(c, -58, -17, -34, 17, [[0, '#FFE08A'], [0.5, '#FFB020'], [1, '#8A4A00']]), 3, INK);
    rr(c, -52, -5, 12, 10, 3); fillInk(c, '#FFF6D0', 1.6, INK);
    c.restore();
    // 스파크
    for (var k = 0; k < 4; k++) {
      var sa = -0.42 + (k - 1.5) * 0.34 + Math.sin(t * 9 + k) * 0.1;
      c.beginPath(); c.moveTo(44 * Math.cos(sa), 44 * Math.sin(sa)); c.lineTo(60 * Math.cos(sa), 60 * Math.sin(sa));
      ink(c, 3, hexA('#FFE066', 0.65 + 0.3 * Math.sin(t * 12 + k))); c.stroke();
    }
    // 등급 별
    c.font = '900 15px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = INK; c.fillText(dr.en, 0, 48); c.fillStyle = '#FFD24A'; c.fillText(dr.en, 0, 46.5);
    c.restore();
  }

  // ==========================================================================
  //  주인공 루크 · 파트너 드론 톱니
  // ==========================================================================
  function drawDriller(c, x, y, s, t, opt) {
    opt = opt || {};
    var k = s / 44;
    var face = opt.face === -1 ? -1 : 1;
    var drilling = clamp(opt.drill || 0, 0, 1);
    var mega = !!opt.mega;
    var air = !!opt.air;
    c.save(); c.translate(x, y); c.scale(k, k);
    // 그림자
    ell(c, 0, 19, 15, 4.4); c.fillStyle = 'rgba(0,0,0,0.4)'; c.fill();
    if (mega) { glow(c, 0, 0, 34, '#FF8A1E', 0.6 + 0.25 * Math.sin(t * 20)); glow(c, 0, 0, 22, '#FFE066', 0.55); }
    c.save();
    if (face === -1) c.scale(-1, 1);
    var bob = drilling > 0 ? Math.sin(t * 28) * 0.9 : Math.sin(t * 3.2) * 0.7;
    var jy = air ? -6 : 0;
    c.translate(0, bob + jy);

    // 부츠
    rr(c, -11, 11, 11, 8, 3); fillInk(c, '#3A2A1E', 2.6, INK);
    rr(c, 2, 11, 12, 8, 3); fillInk(c, '#3A2A1E', 2.6, INK);
    // 멜빵 바지 (주황)
    rr(c, -10, -3, 21, 16, 5); fillInk(c, lg(c, -10, -3, 10, 13, [[0, '#FFB24A'], [0.6, '#F07A1E'], [1, '#9A4208']]), 2.8, INK);
    // 멜빵 끈 + 버클
    c.beginPath(); c.moveTo(-7, -3); c.lineTo(-3, 2); c.moveTo(7, -3); c.lineTo(3, 2); ink(c, 2.4, INK); c.stroke();
    rr(c, -2.4, 1.4, 5, 4.4, 1.6); fillInk(c, '#FFE066', 1.4, INK);
    // 벨트
    rr(c, -10, 7, 21, 4, 2); fillInk(c, '#4A3220', 2, INK);
    rr(c, -2, 7.4, 4.4, 3.2, 1); fillInk(c, '#FFD24A', 1.2, INK);

    // 팔 (뒤쪽)
    rr(c, -14, -1, 7, 12, 3.5); fillInk(c, '#E8C89A', 2.2, INK);

    // 머리
    circ(c, 0, -13, 12.6); fillInk(c, lg(c, -10, -24, 8, -2, [[0, '#FFE2BC'], [1, '#F0B37A']]), 2.8, INK);
    // 헬멧 (노란 안전모)
    c.beginPath(); c.arc(0, -15, 14.6, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(12, -15); c.lineTo(-12, -15); c.closePath();
    fillInk(c, lg(c, -14, -30, 12, -14, [[0, '#FFE45C'], [0.55, '#FFC01E'], [1, '#B86A00']]), 2.8, INK);
    // 헬멧 챙
    rr(c, -16, -17.4, 34, 5.2, 2.6); fillInk(c, '#FFB020', 2.4, INK);
    // 램프
    circ(c, 9.5, -20, 5.2); fillInk(c, '#3A3F4A', 2, INK);
    circ(c, 9.5, -20, 3.1); c.fillStyle = '#FFF8C8'; c.fill();
    glow(c, 9.5, -20, 13, '#FFF2A8', 0.75);
    // 머리카락 (갈색 삐죽)
    poly(c, [[-12, -9], [-16, -4], [-9, -7], [-7, -4], [-2, -8]]); fillInk(c, '#6B3E1E', 1.8, INK);
    // 눈 (고글 위로 올림 → 맨눈)
    if (opt.goggles) { rr(c, -56, -9, 9, 7, 3.4); fillInk(c, '#4FE3FF', 2, INK); }
    circ(c, 2.6, -11.4, 2.3); c.fillStyle = INK; c.fill(); circ(c, 9.6, -11.4, 2.3); c.fillStyle = INK; c.fill();
    circ(c, 3.3, -12.3, 0.9); c.fillStyle = '#FFF'; c.fill(); circ(c, 10.3, -12.3, 0.9); c.fillStyle = '#FFF'; c.fill();
    c.beginPath(); c.moveTo(-0.4, -15.4); c.lineTo(5.4, -15.8); c.moveTo(7.6, -15.8); c.lineTo(12.6, -15.2); ink(c, 2, INK); c.stroke();
    // 미소
    c.beginPath(); c.arc(6.4, -6.8, 3.6, 0.15, Math.PI - 0.4); ink(c, 1.9, INK); c.stroke();
    // 볼 그을음
    ell(c, 12.4, -7.4, 2.6, 1.8, 0.3); c.fillStyle = 'rgba(40,24,10,0.55)'; c.fill();

    // 드릴 팔 (앞쪽): 어깨 → 드릴
    var ext = drilling > 0 ? 1.6 + Math.sin(t * 30) * 1.2 : 0;
    c.save(); c.translate(10 + ext, -1);
    // 어깨 소매
    rr(c, -5, -4, 10, 9, 4); fillInk(c, '#F07A1E', 2.2, INK);
    // 드릴 본체
    var dr = window.__DIA_DRILL_ID ? 0 : 0;
    rr(c, 4, -5.4, 9, 10.8, 3); fillInk(c, '#A8B6C8', 2.2, INK);
    rr(c, 5.4, 2, 6, 2.4, 1); fillInk(c, '#FFD24A', 1.2, INK);
    // 비트 (회전)
    c.save(); c.translate(12, 0);
    if (drilling > 0 || mega) {
      glow(c, mega ? 18 : 10, 0, mega ? 22 : 12, mega ? '#FF8A1E' : '#FFE066', 0.6);
      for (var sp = 0; sp < 3; sp++) {
        var sa = Math.sin(t * 40 + sp * 2.1) * 0.6;
        c.beginPath(); c.moveTo(8, 0); c.lineTo(8 + 9 + sp * 3, sa * 8); ink(c, 1.6, hexA('#FFE066', 0.9)); c.stroke();
      }
      var flut = (t * 6) % 1;
      poly(c, [[0, -6], [14, 0], [0, 6]]); fillInk(c, mega ? '#FFD24A' : '#C8D4E2', 2, INK);
      c.beginPath(); c.moveTo(2, -5 + flut * 2); c.lineTo(9, 5 - flut * 2); ink(c, 1.8, hexA('#1B222E', 0.7)); c.stroke();
    } else {
      poly(c, [[0, -6], [13, 0], [0, 6]]); fillInk(c, lg(c, 0, -6, 13, 6, [[0, '#E8F0FA'], [1, '#7A8AA0']]), 2, INK);
    }
    c.restore();
    c.restore();
    c.restore();

    // 피격 번쩍임
    if (opt.hurt) { c.globalAlpha = 0.55; circ(c, 0, -4, 18); c.fillStyle = '#FF4D2E'; c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  function drawTonni(c, x, y, s, t) {
    var k = s / 30;
    c.save(); c.translate(x, y); c.scale(k, k);
    var bob = Math.sin(t * 4.2) * 2.2;
    c.translate(0, bob);
    glow(c, 0, 0, 20, '#4FE3FF', 0.30);
    // 프로펠러
    c.save(); c.translate(0, -14); c.rotate(t * 16);
    ell(c, 0, 0, 13, 3, 0); fillInk(c, '#8FE8FF', 1.8, INK);
    c.restore();
    c.beginPath(); c.moveTo(0, -13); c.lineTo(0, -8); ink(c, 2.4, INK); c.stroke();
    // 몸통 (강철 구)
    circ(c, 0, 0, 11); fillInk(c, rg(c, -3, -4, 1, 14, [[0, '#FFFFFF'], [0.5, '#C8D4E2'], [1, '#62708A']]), 2.4, INK);
    // 눈 (LED)
    circ(c, 0, -1, 4.6); fillInk(c, '#14202C', 1.6, INK);
    circ(c, 1.2, -1.4, 1.8); c.fillStyle = '#4FE3FF'; c.fill();
    // 리벳
    circ(c, -7, 4, 1.5); c.fillStyle = '#FFD24A'; c.fill();
    circ(c, 7, 4, 1.5); c.fillStyle = '#FFD24A'; c.fill();
    // 집게 팔
    c.beginPath(); c.moveTo(-10, 3); c.lineTo(-15, 6); c.moveTo(10, 3); c.lineTo(15, 6); ink(c, 2, INK); c.stroke();
    circ(c, -15.4, 6.4, 1.8); fillInk(c, '#FFB020', 1.2, INK);
    circ(c, 15.4, 6.4, 1.8); fillInk(c, '#FFB020', 1.2, INK);
    c.restore();
  }

  // ==========================================================================
  //  지하 보스 4종
  // ==========================================================================
  function drawBoss(c, idx, cx, cy, k, t, st) {
    st = st || {};
    var b = BOSSES[clamp(idx | 0, 0, 3)];
    var enraged = !!st.enraged, expose = !!st.expose, phase = st.phase || 1;
    c.save(); c.translate(cx, cy); c.scale(k, k);
    if (st.dead) c.globalAlpha = 0.35;
    if (enraged) glow(c, 0, 0, 150, '#FF3D1E', 0.30 + 0.14 * Math.sin(t * 8));
    if (expose) glow(c, 0, 14, 120, '#FFF2A8', 0.42 + 0.2 * Math.sin(t * 12));

    if (idx === 0) {
      // ── 석영 골렘 ──
      // 어깨 석영 결정
      [[-86, -34, 0.5, -1], [-66, -54, 0.8, -1], [86, -34, 0.5, 1], [68, -54, 0.8, 1], [0, -70, 0.9, 0]].forEach(function (q, i) {
        c.save(); c.translate(q[0], q[1]); c.rotate(q[2] * q[3] + Math.sin(t * 1.3 + i) * 0.03);
        poly(c, [[0, -40], [13, -22], [10, 20], [-10, 20], [-13, -22]]);
        fillInk(c, lg(c, -12, -40, 12, 20, [[0, '#FFFFFF'], [0.4, '#9BD8FF'], [1, '#2E5B8A']]), 3.2, INK);
        c.beginPath(); c.moveTo(-4, -30); c.lineTo(-4, 14); ink(c, 2.4, hexA('#FFE066', 0.7)); c.stroke();
        c.restore();
      });
      // 앞팔 (바위 주먹)
      [[-96, 22, 34], [96, 22, 34]].forEach(function (q, i) {
        var sw = Math.sin(t * 1.8 + i * 2) * 5;
        circ(c, q[0], q[1] + sw, q[2]); fillInk(c, rg(c, q[0] - 10, q[1] - 12 + sw, 2, 42, [[0, '#9FB0C2'], [0.55, '#5E6E82'], [1, '#2A3444']]), 3.4, INK);
        circ(c, q[0] - 8, q[1] - 8 + sw, 6); c.fillStyle = hexA('#FFFFFF', 0.3); c.fill();
        circ(c, q[0] + 8, q[1] + 8 + sw, 3); c.fillStyle = '#FFD24A'; c.fill();
      });
      // 몸통 (거대 암석)
      rr(c, -76, -44, 152, 104, 26);
      fillInk(c, lg(c, -70, -44, 70, 60, [[0, '#B4C2D2'], [0.4, '#6E7E92'], [1, '#2E3848']]), 3.8, INK);
      // 강철 흉갑판 + 리벳
      rr(c, -52, -22, 104, 46, 10); fillInk(c, lg(c, 0, -22, 0, 24, [[0, '#FFD98A'], [0.5, '#C8862A'], [1, '#6A4210']]), 3, INK);
      for (var rv = -40; rv <= 40; rv += 20) { circ(c, rv, -14, 3.2); c.fillStyle = '#FFF2C0'; c.fill(); ink(c, 1, INK); c.stroke(); circ(c, rv, 16, 3.2); c.fillStyle = '#FFF2C0'; c.fill(); ink(c, 1, INK); c.stroke(); }
      // 가슴 석영 코어
      poly(c, [[0, -12], [15, 2], [0, 18], [-15, 2]]); fillInk(c, lg(c, -15, -12, 15, 18, [[0, '#FFFFFF'], [0.5, '#FFE066'], [1, '#FF8A1E']]), 3, INK);
      glow(c, 0, 2, 34, '#FFE066', expose ? 0.9 : 0.4 + 0.15 * Math.sin(t * 5));
      // 눈 소켓 + 노란 눈
      rr(c, -52, -54, 104, 20, 8); fillInk(c, '#1A1410', 3, INK);
      [[-24, 0], [24, 0]].forEach(function (e, i) {
        poly(c, [[e[0] - 12, -46], [e[0] + 12, -46], [e[0] + 6, -36 + (enraged ? 4 : 0)], [e[0] - 6, -36 + (enraged ? 4 : 0)]]);
        fillInk(c, enraged ? '#FF4D2E' : '#FFD24A', 2.4, INK);
        glow(c, e[0], -41, 18, enraged ? '#FF4D2E' : '#FFD24A', 0.7);
      });
      // 이빨 강철 턱
      rr(c, -30, 24, 60, 12, 4); fillInk(c, '#3A4454', 2.6, INK);
      for (var tv = -24; tv <= 24; tv += 12) { poly(c, [[tv - 4, 24], [tv + 4, 24], [tv, 34]]); fillInk(c, '#E8F2FF', 1.8, INK); }
    } else if (idx === 1) {
      // ── 에메랄드 마그마 웜 ──
      // 몸통 마디 5개 (아치형)
      for (var sg = 4; sg >= 0; sg--) {
        var sx = -104 + sg * 44, sy = -14 + Math.pow(sg - 1.6, 2) * 7 + Math.sin(t * 2.6 + sg * 0.9) * 5;
        circ(c, sx, sy, 32 - sg * 1.5);
        fillInk(c, rg(c, sx - 10, sy - 12, 2, 40, [[0, '#9CFFB8'], [0.4, '#1FC46A'], [1, '#0A4A28']]), 3.4, INK);
        // 비늘 결정 스파이크
        poly(c, [[sx - 8, sy - 26], [sx, sy - 46 - sg], [sx + 8, sy - 26]]); fillInk(c, '#7CFFB0', 2.6, INK);
        // 마그마 균열
        c.beginPath(); c.moveTo(sx - 10, sy + 4); c.lineTo(sx - 2, sy + 10); c.lineTo(sx + 8, sy + 6); ink(c, 2.6, enraged ? '#FFE066' : '#FF7A1E'); c.stroke();
      }
      // 머리
      var hx = 62, hy = -6 + Math.sin(t * 2.6) * 4;
      circ(c, hx, hy, 46); fillInk(c, rg(c, hx - 14, hy - 16, 2, 56, [[0, '#B4FFC8'], [0.4, '#22CE72'], [1, '#083C20']]), 3.8, INK);
      // 아가리 (원형 마그마 목구멍)
      circ(c, hx + 22, hy + 8, 26); fillInk(c, '#1A0806', 3, INK);
      glow(c, hx + 22, hy + 8, 36, '#FF5A1E', 0.8);
      circ(c, hx + 22, hy + 8, 16); c.fillStyle = rg(c, hx + 22, hy + 8, 2, 18, [[0, '#FFF6A0'], [0.5, '#FF8A1E'], [1, '#B8240A']]); c.fill();
      // 이빨 고리
      for (var tt = 0; tt < 8; tt++) { var ta = tt * TAU / 8 + t * 0.4; poly(c, [[hx + 22 + Math.cos(ta) * 22, hy + 8 + Math.sin(ta) * 22], [hx + 22 + Math.cos(ta + 0.22) * 22, hy + 8 + Math.sin(ta + 0.22) * 22], [hx + 22 + Math.cos(ta + 0.11) * 12, hy + 8 + Math.sin(ta + 0.11) * 12]]); fillInk(c, '#FFF6D0', 1.8, INK); }
      // 눈 2개
      [[hx - 8, hy - 22], [hx + 16, hy - 26]].forEach(function (e) { circ(c, e[0], e[1], 8); fillInk(c, '#FFE066', 2.4, INK); circ(c, e[0] + 1.5, e[1], 2.6); c.fillStyle = INK; c.fill(); glow(c, e[0], e[1], 14, '#FFE066', 0.5); });
      // 뿔
      poly(c, [[hx - 24, hy - 40], [hx - 36, hy - 66], [hx - 4, hy - 46]]); fillInk(c, '#FFD24A', 2.6, INK);
      poly(c, [[hx + 6, hy - 44], [hx + 16, hy - 70], [hx + 28, hy - 40]]); fillInk(c, '#FFD24A', 2.6, INK);
    } else if (idx === 2) {
      // ── 사파이어 프로스트 타이탄 ──
      // 얼음 고드름 (어깨)
      [[-92, -40, -1], [-70, -62, -1], [92, -40, 1], [70, -62, 1], [-30, -70, -1], [30, -70, 1]].forEach(function (q, i) {
        poly(c, [[q[0] - 10, q[1] + 20], [q[0] + q[2] * 2, q[1] - 34], [q[0] + 10, q[1] + 20]]);
        fillInk(c, lg(c, q[0], q[1] - 34, q[0], q[1] + 20, [[0, '#FFFFFF'], [0.5, '#8FE8FF'], [1, '#1E5EA0']]), 3, INK);
      });
      // 팔 (얼음 주먹)
      [[-98, 24], [98, 24]].forEach(function (q, i) {
        var sw = Math.sin(t * 1.6 + i * 2.4) * 4;
        rr(c, q[0] - 26, q[1] - 24 + sw, 52, 56, 16); fillInk(c, lg(c, q[0] - 26, q[1] - 24, q[0] + 26, q[1] + 32, [[0, '#E8FBFF'], [0.45, '#7FD8F8'], [1, '#1C5E98']]), 3.4, INK);
        c.beginPath(); c.moveTo(q[0] - 12, q[1] - 6 + sw); c.lineTo(q[0], q[1] + 4 + sw); c.lineTo(q[0] + 12, q[1] - 8 + sw); ink(c, 2.4, '#1C5E98'); c.stroke();
      });
      // 몸통
      rr(c, -72, -46, 144, 108, 24); fillInk(c, lg(c, -70, -46, 70, 62, [[0, '#D8F6FF'], [0.45, '#5EB6E8'], [1, '#163E72']]), 3.8, INK);
      // 얼음 갑옷 판
      poly(c, [[-56, -30], [0, -44], [56, -30], [46, 22], [0, 40], [-46, 22]]);
      fillInk(c, lg(c, 0, -44, 0, 40, [[0, '#FFFFFF'], [0.4, '#9FE0FF'], [1, '#2A70B8']]), 3, INK);
      // 가슴 용광로 (푸른 불)
      circ(c, 0, 4, 20); fillInk(c, '#0C1A2C', 3, INK);
      glow(c, 0, 4, 34, '#4FE3FF', expose ? 0.95 : 0.55 + 0.2 * Math.sin(t * 6));
      circ(c, 0, 4, 11); c.fillStyle = rg(c, 0, 4, 1, 12, [[0, '#FFFFFF'], [0.5, '#7FE8FF'], [1, '#1E6ED0']]); c.fill();
      for (var gr2 = -1; gr2 <= 1; gr2++) { c.beginPath(); c.moveTo(gr2 * 9, -12); c.lineTo(gr2 * 9, 20); ink(c, 2.4, '#0C1A2C'); c.stroke(); }
      // 눈 (차가운 시안)
      rr(c, -50, -52, 100, 18, 7); fillInk(c, '#0C1A2C', 3, INK);
      [[-22, 0], [22, 0]].forEach(function (e) {
        rr(c, e[0] - 13, -48, 26, 9, 4); fillInk(c, enraged ? '#FF4D2E' : '#4FE3FF', 2.2, INK);
        glow(c, e[0], -43, 20, enraged ? '#FF4D2E' : '#4FE3FF', 0.7);
      });
      // 왕관 뿔
      poly(c, [[-26, -64], [-34, -88], [-12, -72], [0, -94], [12, -72], [34, -88], [26, -64]]); fillInk(c, lg(c, 0, -94, 0, -64, [[0, '#FFFFFF'], [1, '#5EB6E8']]), 2.8, INK);
      // 서리 입김
      for (var fb = 0; fb < 3; fb++) { circ(c, (fb - 1) * 14 + Math.sin(t * 3 + fb) * 4, 40 + fb * 3, 5); c.fillStyle = hexA('#D8F6FF', 0.5); c.fill(); }
    } else {
      // ── 다이아 코어 리바이어던 ──
      // 뒤쪽 floating 다이아 파편
      for (var fs = 0; fs < 6; fs++) {
        var fa = t * 0.9 + fs * TAU / 6, fr = 104 + Math.sin(t * 2 + fs) * 8;
        c.save(); c.translate(Math.cos(fa) * fr, Math.sin(fa) * 0.6 * 40 - 10); c.rotate(t + fs);
        poly(c, [[0, -13], [10, 0], [0, 13], [-10, 0]]); fillInk(c, fs % 2 ? '#C58BFF' : '#5FEFFF', 2.4, INK);
        c.restore();
      }
      // 어깨 갑주
      [[-92, 6], [92, 6]].forEach(function (q) {
        rr(c, q[0] - 28, q[1] - 30, 56, 66, 14); fillInk(c, lg(c, q[0] - 28, q[1] - 30, q[0] + 28, q[1] + 36, [[0, '#7A5AC8'], [0.5, '#3A2470'], [1, '#140A30']]), 3.4, INK);
        poly(c, [[q[0] - 16, q[1] - 30], [q[0], q[1] - 54], [q[0] + 16, q[1] - 30]]); fillInk(c, '#FFD24A', 2.6, INK);
        circ(c, q[0], q[1] + 10, 5); c.fillStyle = '#5FEFFF'; c.fill(); ink(c, 1.6, INK); c.stroke();
      });
      // 머리 (거대한 흑요석 용두)
      poly(c, [[-66, -34], [-40, -58], [40, -58], [66, -34], [58, 30], [24, 58], [-24, 58], [-58, 30]]);
      fillInk(c, lg(c, -60, -58, 60, 58, [[0, '#8A68D8'], [0.4, '#3E2878'], [1, '#120A2A']]), 4, INK);
      // 금테 이마 판
      rr(c, -42, -54, 84, 20, 8); fillInk(c, lg(c, 0, -54, 0, -34, [[0, '#FFF0A8'], [0.5, '#FFC22E'], [1, '#8A5A00']]), 3, INK);
      for (var rv2 = -30; rv2 <= 30; rv2 += 15) { circ(c, rv2, -44, 2.6); c.fillStyle = '#FFF6D0'; c.fill(); }
      // 이마의 거대 다이아 코어
      poly(c, [[0, -46], [26, -18], [16, 22], [0, 34], [-16, 22], [-26, -18]]);
      fillInk(c, lg(c, -26, -46, 26, 34, [[0, '#FFFFFF'], [0.4, '#5FEFFF'], [1, '#1A4A9A']]), 3.2, INK);
      poly(c, [[0, -44], [18, -18], [0, -8], [-18, -18]]); c.fillStyle = hexA('#FFFFFF', 0.5); c.fill();
      glow(c, 0, -8, 56, expose ? '#FFF6C0' : '#5FEFFF', expose ? 0.95 : 0.55 + 0.2 * Math.sin(t * 5));
      // 세 개의 눈
      [[-42, -12], [42, -12]].forEach(function (e, i) {
        poly(c, [[e[0] - 12, e[1] - 6], [e[0] + 12, e[1] - 6], [e[0] + (i ? -6 : 6), e[1] + 8], [e[0] + (i ? 6 : -6), e[1] + 8]]);
        fillInk(c, enraged ? '#FF4D2E' : (phase >= 3 ? '#FFD24A' : '#C58BFF'), 2.4, INK);
        glow(c, e[0], e[1], 18, enraged ? '#FF4D2E' : '#C58BFF', 0.75);
      });
      // 이빨 달린 아가리
      rr(c, -40, 16, 80, 34, 12); fillInk(c, '#0E0618', 3, INK);
      glow(c, 0, 34, 42, '#FF8A1E', 0.5 + 0.15 * Math.sin(t * 7));
      for (var th = 0; th < 7; th++) {
        var tx = -34 + th * 11.3;
        poly(c, [[tx - 4, 18], [tx + 4, 18], [tx, 32]]); fillInk(c, '#E6FDFF', 1.8, INK);
        poly(c, [[tx - 4, 48], [tx + 4, 48], [tx, 36]]); fillInk(c, '#E6FDFF', 1.8, INK);
      }
      // 뿔
      poly(c, [[-58, -44], [-82, -78], [-40, -60]]); fillInk(c, '#FFD24A', 2.8, INK);
      poly(c, [[58, -44], [82, -78], [40, -60]]); fillInk(c, '#FFD24A', 2.8, INK);
    }
    c.restore();
  }

  // ==========================================================================
  //  초상화 5종 (루크 · 톱니 · 골드비어드 대장 · 보스 · 나레이션) + 엠블럼
  // ==========================================================================
  function drawEmblem(c, x, y, r, t) {
    c.save(); c.translate(x, y);
    circ(c, 0, 0, r); fillInk(c, rg(c, -r * 0.3, -r * 0.35, 2, r * 1.3, [[0, '#6E7E92'], [0.5, '#2E3848'], [1, '#0E1218']]), Math.max(3, r * 0.1), INK);
    c.save(); circ(c, 0, 0, r * 0.9); c.clip();
    // 다이아몬드 + 드릴
    poly(c, [[0, -r * 0.72], [r * 0.5, -r * 0.22], [r * 0.28, r * 0.42], [0, r * 0.62], [-r * 0.28, r * 0.42], [-r * 0.5, -r * 0.22]]);
    fillInk(c, lg(c, -r * 0.5, -r * 0.7, r * 0.5, r * 0.6, [[0, '#FFFFFF'], [0.4, '#5FEFFF'], [1, '#1A4A9A']]), Math.max(2.4, r * 0.09), INK);
    poly(c, [[0, -r * 0.7], [r * 0.44, -r * 0.22], [0, -r * 0.06], [-r * 0.44, -r * 0.22]]); c.fillStyle = hexA('#FFFFFF', 0.45); c.fill();
    glow(c, 0, 0, r * 1.1, '#FFD24A', 0.35 + 0.12 * Math.sin(t * 3));
    c.restore();
    // 리벳 링
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; circ(c, Math.cos(a) * r * 0.94, Math.sin(a) * r * 0.94, Math.max(1.6, r * 0.055)); c.fillStyle = '#FFD24A'; c.fill(); ink(c, 1, INK); c.stroke(); }
    c.restore();
  }

  function drawPortrait(c, who, x, y, r, t, opt) {
    opt = opt || {};
    c.save(); c.translate(x, y);
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip();
    var bgc = who === 'luke' ? ['#FFE7A8', '#E07A1E'] : who === 'tonni' ? ['#9BF3E6', '#0E5F9E'] : who === 'foreman' ? ['#DFC9A8', '#7A4E28'] : ['#7A5AC8', '#160A2E'];
    c.fillStyle = lg(c, 0, -r, 0, r, [[0, bgc[0]], [1, bgc[1]]]); c.fillRect(-r, -r, r * 2, r * 2);
    // 배경 리벳 강판 줄무늬
    c.globalAlpha = 0.22; c.strokeStyle = '#FFF6E0'; c.lineWidth = Math.max(2, r * 0.05);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-r, i * r * 0.4); c.lineTo(r, i * r * 0.4); c.stroke(); }
    c.globalAlpha = 1;
    var k = r / 84;
    c.scale(k, k);
    if (who === 'luke') {
      // 어깨 (멜빵)
      c.beginPath(); c.moveTo(-58, 88); c.quadraticCurveTo(-50, 34, 0, 30); c.quadraticCurveTo(50, 34, 58, 88); c.closePath(); fillInk(c, '#F07A1E', 5, INK);
      c.beginPath(); c.moveTo(-24, 36); c.lineTo(-10, 84); c.moveTo(24, 36); c.lineTo(10, 84); ink(c, 8, '#FFD24A'); c.stroke();
      c.beginPath(); c.moveTo(-24, 36); c.lineTo(-10, 84); c.moveTo(24, 36); c.lineTo(10, 84); ink(c, 4.6, INK); c.stroke();
      // 목
      rr(c, -11, 12, 22, 24, 6); fillInk(c, '#F0B37A', 4.2, INK);
      // 얼굴
      circ(c, 0, -14, 36); fillInk(c, lg(c, -20, -40, 20, 20, [[0, '#FFE2BC'], [1, '#F2B47C']]), 5.2, INK);
      // 헬멧
      c.beginPath(); c.arc(0, -18, 42, Math.PI * 1.0, Math.PI * 2.0); c.lineTo(36, -18); c.lineTo(-36, -18); c.closePath();
      fillInk(c, lg(c, -36, -60, 30, -18, [[0, '#FFE45C'], [0.5, '#FFC01E'], [1, '#B86A00']]), 5.2, INK);
      rr(c, -46, -24, 96, 15, 7.5); fillInk(c, '#FFB020', 4.6, INK);
      // 램프
      circ(c, 26, -32, 13); fillInk(c, '#3A3F4A', 4.2, INK);
      circ(c, 26, -32, 7.6); c.fillStyle = '#FFF8C8'; c.fill(); glow(c, 26, -32, 30, '#FFF2A8', 0.85);
      // 고글 (헬멧 위로 올림)
      rr(c, -34, -44, 28, 11, 5); fillInk(c, '#4FE3FF', 3.4, INK);
      rr(c, -4, -44, 28, 11, 5); fillInk(c, '#4FE3FF', 3.4, INK);
      c.beginPath(); c.moveTo(-6, -39); c.lineTo(-4, -39); ink(c, 3.4, INK); c.stroke();
      // 머리카락
      poly(c, [[-36, -4], [-46, 8], [-28, 0], [-22, 10], [-10, -2], [0, 8], [10, -4]]); fillInk(c, '#6B3E1E', 3.6, INK);
      // 눈 (자신감)
      ell(c, -13, -12, 6.5, 8.6); c.fillStyle = INK; c.fill(); ell(c, 14, -12, 6.5, 8.6); c.fillStyle = INK; c.fill();
      circ(c, -11, -16, 2.8); c.fillStyle = '#FFF6E0'; c.fill(); circ(c, 16, -16, 2.8); c.fillStyle = '#FFF6E0'; c.fill();
      c.beginPath(); c.moveTo(-25, -28); c.lineTo(-6, -23); c.moveTo(25, -28); c.lineTo(6, -23); ink(c, 5.2, INK); c.stroke();
      // 미소
      c.beginPath(); c.arc(1, 2, 15, 0.18, Math.PI - 0.22); ink(c, 5.2, INK); c.stroke();
      // 그을음
      ell(c, -24, 4, 8, 5, 0.3); c.fillStyle = 'rgba(40,24,10,0.45)'; c.fill();
      ell(c, 26, 0, 6, 4, -0.2); c.fillStyle = 'rgba(40,24,10,0.4)'; c.fill();
    } else if (who === 'tonni') {
      // 파트너 드론 톱니
      c.save(); c.translate(0, -6); c.scale(3.2, 3.2);
      c.save(); c.translate(0, -14); c.rotate(t * 10); ell(c, 0, 0, 13, 3, 0); fillInk(c, '#8FE8FF', 1.8, INK); c.restore();
      c.beginPath(); c.moveTo(0, -13); c.lineTo(0, -8); ink(c, 2.6, INK); c.stroke();
      circ(c, 0, 0, 11); fillInk(c, rg(c, -3, -4, 1, 14, [[0, '#FFFFFF'], [0.5, '#C8D4E2'], [1, '#62708A']]), 2.6, INK);
      circ(c, 0, -1, 4.8); fillInk(c, '#14202C', 1.6, INK);
      // 웃는 LED 눈
      c.beginPath(); c.arc(-1.8, -1.2, 1.9, Math.PI * 1.1, Math.PI * 1.9); ink(c, 1.4, '#4FE3FF'); c.stroke();
      c.beginPath(); c.arc(1.8, -1.2, 1.9, Math.PI * 1.1, Math.PI * 1.9); ink(c, 1.4, '#4FE3FF'); c.stroke();
      circ(c, -7, 5, 1.6); c.fillStyle = '#FFD24A'; c.fill(); circ(c, 7, 5, 1.6); c.fillStyle = '#FFD24A'; c.fill();
      c.restore();
    } else if (who === 'foreman') {
      // 골드비어드 대장
      c.beginPath(); c.moveTo(-58, 88); c.quadraticCurveTo(-50, 32, 0, 28); c.quadraticCurveTo(50, 32, 58, 88); c.closePath(); fillInk(c, '#3E5678', 5, INK);
      rr(c, -10, 14, 20, 22, 6); fillInk(c, '#E8B888', 4.2, INK);
      circ(c, 0, -12, 35); fillInk(c, '#F2C49B', 5.2, INK);
      // 흰 수염 (거대)
      c.beginPath(); c.moveTo(-34, 4); c.quadraticCurveTo(-30, 46, 0, 62); c.quadraticCurveTo(30, 46, 34, 4); c.quadraticCurveTo(14, 22, 0, 18); c.quadraticCurveTo(-14, 22, -34, 4); c.closePath(); fillInk(c, '#F2F0E8', 4.8, INK);
      // 콧수염
      c.beginPath(); c.moveTo(-26, 6); c.quadraticCurveTo(-10, -2, 0, 8); c.quadraticCurveTo(10, -2, 26, 6); c.quadraticCurveTo(10, 20, 0, 14); c.quadraticCurveTo(-10, 20, -26, 6); c.closePath(); fillInk(c, '#FFFFFF', 4.2, INK);
      // 안경
      circ(c, -14, -14, 12); ink(c, 5, INK); c.stroke(); circ(c, 14, -14, 12); ink(c, 5, INK); c.stroke();
      c.beginPath(); c.moveTo(-2, -14); c.lineTo(2, -14); ink(c, 5, INK); c.stroke();
      circ(c, -14, -14, 4.6); c.fillStyle = INK; c.fill(); circ(c, 14, -14, 4.6); c.fillStyle = INK; c.fill();
      // 흰 눈썹
      c.beginPath(); c.moveTo(-30, -32); c.lineTo(-4, -26); c.moveTo(30, -32); c.lineTo(4, -26); ink(c, 7, '#F2F0E8'); c.stroke();
      // 헬멧 + 촛불 램프
      c.beginPath(); c.arc(0, -18, 40, Math.PI * 1.0, Math.PI * 2.0); c.lineTo(34, -18); c.lineTo(-34, -18); c.closePath(); fillInk(c, lg(c, -34, -58, 26, -18, [[0, '#C8D4E2'], [0.5, '#7A8AA0'], [1, '#3A4454']]), 5.2, INK);
      rr(c, -44, -24, 92, 14, 7); fillInk(c, '#5E6E82', 4.6, INK);
      rr(c, 4, -64, 16, 26, 5); fillInk(c, '#FFB020', 4, INK);
      c.beginPath(); c.moveTo(12, -70); c.quadraticCurveTo(2, -82, 12, -94); c.quadraticCurveTo(22, -82, 12, -70); c.closePath(); fillInk(c, '#FFE066', 3.6, INK);
      glow(c, 12, -84, 30, '#FFE066', 0.8);
    } else if (who === 'boss') {
      var bi = opt.bossIdx || 0;
      c.save(); c.translate(0, 6); c.scale(0.62, 0.62); drawBoss(c, bi, 0, 0, 0.72, t, { phase: 2, enraged: true, expose: false }); c.restore();
    } else {
      drawEmblem(c, 0, 0, 62, t);
    }
    c.restore();
    c.beginPath(); c.arc(0, 0, r, 0, TAU); ink(c, Math.max(4, r * 0.09), INK); c.stroke();
    c.restore();
  }

  // ==========================================================================
  //  FX — 파편 · 먼지 · 충격파 · 연쇄 번개 · 스파크 · 스피드 라인
  // ==========================================================================
  function drawShardBurst(c, x, y, s, colorIdx, t01) {
    var g = GEMS[clamp(colorIdx | 0, 0, 5)];
    var p = clamp(t01, 0, 1), e = 1 - Math.pow(1 - p, 3);
    c.save(); c.globalAlpha = 1 - p * 0.85;
    for (var i = 0; i < 7; i++) {
      var a = i * TAU / 7 + 0.4, dist = s * (0.3 + 1.15 * e) * (0.7 + 0.5 * rng(i * 3.3));
      var r = s * 0.17 * (1 - p * 0.45);
      c.save(); c.translate(x + Math.cos(a) * dist, y + Math.sin(a) * dist - e * 6); c.rotate(a + e * 2.4);
      poly(c, [[0, -r * 1.25], [r, 0], [r * 0.3, r], [-r * 0.8, r * 0.5]]);
      fillInk(c, g.col2, 1.8, INK);
      c.restore();
    }
    circ(c, x, y, s * 0.55 * e); c.strokeStyle = hexA(g.col2, 1 - p); c.lineWidth = 3 * (1 - p) + 1; c.stroke();
    c.restore();
  }

  function drawDustPuff(c, x, y, s, t01, col) {
    var p = clamp(t01, 0, 1);
    c.save();
    for (var i = 0; i < 5; i++) {
      var a = i * TAU / 5 + 0.7, d = s * (0.25 + 0.7 * p) * (0.7 + 0.4 * rng(i * 5.1));
      circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, s * (0.16 + 0.2 * p));
      c.fillStyle = hexA(col || '#D8B48A', 0.65 * (1 - p)); c.fill();
    }
    c.restore();
  }

  function drawShockRing(c, x, y, r, t01, col, w) {
    var p = clamp(t01, 0, 1);
    c.save(); c.globalAlpha = 1 - p;
    c.strokeStyle = col || '#FFD24A'; c.lineWidth = (w || 5) * (1 - p * 0.6);
    c.beginPath(); c.arc(x, y, Math.max(1, r * (0.2 + 0.9 * p)), 0, TAU); c.stroke();
    c.restore();
  }

  function drawChainBolt(c, x1, y1, x2, y2, t, col) {
    c.save();
    c.strokeStyle = col || '#FFE066'; c.lineWidth = 3; c.lineCap = 'round';
    if (c.setLineDash) c.setLineDash([6, 4]);
    c.lineDashOffset = -t * 40;
    c.beginPath(); c.moveTo(x1, y1);
    var seg = 3, dx = (x2 - x1) / seg, dy = (y2 - y1) / seg;
    for (var i = 1; i < seg; i++) c.lineTo(x1 + dx * i + Math.sin(t * 30 + i) * 6, y1 + dy * i + Math.cos(t * 26 + i) * 6);
    c.lineTo(x2, y2); c.stroke();
    if (c.setLineDash) c.setLineDash([]);
    c.restore();
  }

  function drawSpark(c, x, y, r, col, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 1 : alpha;
    c.strokeStyle = col || '#FFE066'; c.lineWidth = Math.max(1.4, r * 0.32); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.moveTo(x, y - r); c.lineTo(x, y + r); c.stroke();
    c.restore();
  }

  function drawSpeedLines(c, W, y0, h, t, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 0.5 : alpha; c.strokeStyle = '#FFE066'; c.lineWidth = 2; c.lineCap = 'round';
    for (var i = 0; i < 14; i++) {
      var x = (i * 37 + 13) % W, len = 26 + rng(i * 1.7) * 44, off = ((t * (900 + i * 90)) % (h + 120));
      c.beginPath(); c.moveTo(x, y0 - 60 + off); c.lineTo(x, y0 - 60 + off + len); c.stroke();
    }
    c.restore();
  }

  return {
    DEPTHS: DEPTHS, GEMS: GEMS, MINERALS: MINERALS, DRILLS: DRILLS, UPGRADES: UPGRADES, BOSSES: BOSSES,
    drawCaveBackground: drawCaveBackground, drawSupports: drawSupports,
    drawLampShade: drawLampShade, drawLampGlow: drawLampGlow,
    drawTile: drawTile, drawGem: drawGem, drawBoulder: drawBoulder, drawCapsule: drawCapsule,
    drawMineral: drawMineral, drawDrillBit: drawDrillBit, drawDrillModel: drawDrillModel,
    drawDriller: drawDriller, drawTonni: drawTonni, drawBoss: drawBoss,
    drawPortrait: drawPortrait, drawEmblem: drawEmblem,
    drawShardBurst: drawShardBurst, drawDustPuff: drawDustPuff, drawShockRing: drawShockRing,
    drawChainBolt: drawChainBolt, drawSpark: drawSpark, drawSpeedLines: drawSpeedLines
  };
})();
