/* ============================================================================
 *  SpellSprites — 📖 스펠 셰ルフ: 금서 탄도 연금술 ULTRA 공용 코드 아트 모듈
 *  따뜻한 수채화 판타지 × 지브리 고서점 황금빛 조명
 *  Canvas 2D 절차 드로잉: 서고 배경 4종 · 서가 블록 7종 · 원소 골렘 4종 ·
 *  마도서 · 탄도 슬링 · 원소 잔향 · 타이틀/미니 장면 · 초상화 7종 · 데이터
 *  window.SpellSprites (+ window.GameSprites 별칭)
 * ========================================================================== */
(function () {
  'use strict';
  var SPR = {};
  var TAU = Math.PI * 2;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hexA(hex, a) {
    if (!hex) return 'rgba(0,0,0,' + a + ')';
    if (hex.charAt(0) !== '#') return hex;
    var h = hex.slice(1);
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // ==========================================================================
  //  데이터
  // ==========================================================================
  SPR.PALETTE = {
    paper: '#FBF4E2', paper2: '#EFE3C8', ink: '#2A1C10', ink2: '#5A4632',
    gold: '#C98A2B', goldLight: '#F2B84B', ember: '#E4572E', teal: '#2E7D7B',
    plum: '#6B4A9C', cream: '#FFE9B8', moss: '#4FA87A'
  };

  SPR.ELEMENTS = {
    fire: { id: 'fire', name: '불', tome: '불의 마도서', icon: '🔥\uFE0F', main: '#E4572E', light: '#FFC06A', dark: '#7E2A10', glow: '#FFB347', rune: 'ᚠ' },
    ice: { id: 'ice', name: '얼음', tome: '얼음의 마도서', icon: '❄️', main: '#3F94BE', light: '#C6EEFA', dark: '#1B5470', glow: '#9FE4FF', rune: 'ᛁ' },
    bolt: { id: 'bolt', name: '번개', tome: '번개의 마도서', icon: '⚡\uFE0F', main: '#D9A51E', light: '#FFF0A0', dark: '#6E4E0A', glow: '#FFE066', rune: 'ᛋ' },
    wind: { id: 'wind', name: '바람', tome: '바람의 마도서', icon: '🌪️', main: '#4FA87A', light: '#CDEFD8', dark: '#255C3F', glow: '#A8E6C0', rune: 'ᚨ' },
    water: { id: 'water', name: '물', tome: '물의 잔향', icon: '💧', main: '#3F7FD0', light: '#B9D9FF', dark: '#1C3F78', glow: '#8FBFFF', rune: 'ᛚ' }
  };
  SPR.ELEMENT_ORDER = ['fire', 'ice', 'bolt', 'wind'];

  SPR.ARCHIVES = [
    {
      id: 'candle', no: 1, name: '양초 서실', en: 'CANDLE SCRIPTORIUM', emoji: '🕯️',
      desc: '촛농이 흐르는 첫 번째 서실. 밀랍 서가가 촛불에 약하다.',
      sky: ['#F9E8BC', '#ECBC70', '#B06C33', '#5E3317'], light: '#FFE7A8', glow: '#FFC95E',
      shelf: '#7C4E28', shelfDark: '#4E2F16', books: ['#B5482B', '#7C8C4A', '#8E6B3C', '#C99A4B', '#5B6E7A', '#E4C98A', '#9C3F26'],
      floor: ['#8B5A2E', '#3A2412'], frame: '#3B2412', accent: '#E8A33D'
    },
    {
      id: 'glacier', no: 2, name: '빙하 기록관', en: 'GLACIER ARCHIVE', emoji: '🧊',
      desc: '서리가 내려앉은 푸른 서고. 성에 갑옷은 열충격 앞에서 갈라진다.',
      sky: ['#E2F3F8', '#A6D0E2', '#538CAC', '#1E4A64'], light: '#ECFBFF', glow: '#9FE4FF',
      shelf: '#4F7388', shelfDark: '#2A4A5C', books: ['#2F6F8F', '#B8E4F2', '#5B7FA6', '#8FB8CC', '#3E5A7A', '#DDEEF5', '#6A9EB5'],
      floor: ['#5D8DA3', '#182E3C'], frame: '#1D3B4D', accent: '#7FC4E0'
    },
    {
      id: 'spire', no: 3, name: '뇌운 첨탑', en: 'THUNDERCLOUD SPIRE', emoji: '⚡',
      desc: '뇌운이 감도는 자줏빛 첨탑. 쇠울타리가 번개를 끌어당긴다.',
      sky: ['#565B9C', '#31356C', '#1C1F47', '#0B0D24'], light: '#C3CBFF', glow: '#FFE066',
      shelf: '#3A3D6A', shelfDark: '#1D1F3C', books: ['#7C6BC4', '#E0C34E', '#4E5BB0', '#9B8FE0', '#59608F', '#D7D9FF', '#B58AE0'],
      floor: ['#34376A', '#0E1026'], frame: '#14162E', accent: '#8E96F0'
    },
    {
      id: 'alchemy', no: 4, name: '연금 대도서관', en: 'ALCHEMY GRAND LIBRARY', emoji: '👑',
      desc: '황금 천체의창이 빛나는 최후의 대서고. 사원소가 하나로 순환한다.',
      sky: ['#F6DFA4', '#C68B49', '#744D8E', '#2C1D48'], light: '#FFE49A', glow: '#FFD75E',
      shelf: '#6A4526', shelfDark: '#3B2414', books: ['#D9A441', '#7B52A8', '#B2443C', '#E5C777', '#4C3B74', '#F0DDB0', '#9C6BD0'],
      floor: ['#7A5330', '#211536'], frame: '#2B1A3B', accent: '#D9A441'
    }
  ];

  SPR.BOSSES = [
    { id: 'wax', name: '왁스퀴', title: '밀랍 서고의 골렘', emoji: '🕯️', main: '#E9B96D', light: '#FFF3C4', dark: '#8A5A1E', eye: '#FF8A2A',
      weak: 'fire', lore: '촛농이 뭉쳐 깨어난 밀랍 골렘. 불을 만나면 걷잡을 수 없이 녹아내린다.' },
    { id: 'frost', name: '프로스트', title: '빙갑 기록관의 골렘', emoji: '🧊', main: '#7FC4E0', light: '#E9FAFF', dark: '#245C78', eye: '#7FF0FF',
      weak: 'fire', lore: '빙판 갑옷을 두른 냉기 골렘. 열충격 앞에서 단단한 갑옷이 갈라진다.' },
    { id: 'volt', name: '볼타', title: '뇌운 첨탑의 골렘', emoji: '⚡', main: '#8E96F0', light: '#EBEDFF', dark: '#2A2E6E', eye: '#FFE95A',
      weak: 'water', lore: '낙뢰를 저장한 뇌옥 골렘. 물 웅덩이 위에서 감전 연쇄에 무너진다.' },
    { id: 'aurum', name: '아우룸', title: '현자의 골렘', emoji: '👑', main: '#E8C25A', light: '#FFF3C4', dark: '#5B3B7A', eye: '#FFF3C4',
      weak: 'combo', lore: '사원소를 모두 익힌 연금 대도서관의 마지막 수호자. 같은 원소에는 곧 적응한다.' }
  ];

  SPR.MINION_NAMES = [
    { name: '촛농 임프', icon: '🕯️' }, { name: '성에 임프', icon: '❄️' },
    { name: '전류 임프', icon: '⚡' }, { name: '깃펜 파수꾼', icon: '🪶' }
  ];

  SPR.UPGRADES = [
    { id: 'launcher', name: '스펠 런처', icon: '🪄', en: 'LAUNCHER',
      desc: '던지기 위력과 마도서 직접 타격 피해가 오른다.',
      per: '위력 +5% · 직접 타격 +12%', costs: [60, 140, 260, 440] },
    { id: 'ink', name: '진홍 잉크', icon: '🖋️', en: 'INK',
      desc: '탄약과 최대 집중력, 기폭 반경이 오른다.',
      per: '탄약 +1 · 최대 HP +8 · 기폭 반경 +5%', costs: [60, 140, 260, 440] },
    { id: 'vial', name: '연금 비약', icon: '⚗️', en: 'VIAL',
      desc: '원소 조합 반응 피해와 상태 지속이 오른다.',
      per: '반응 피해 +12% · 상태 지속 +8%', costs: [60, 140, 260, 440] }
  ];

  SPR.CODEX = [
    { id: 'thaw', name: '해빙 폭발', icon: '❄️', with: '🔥', pair: ['ice', 'fire'], tri: false,
      desc: '얼음 자국에 불이 닿으면 열충격으로 터지며, 얼음이 녹아 물 웅덩이를 남긴다.',
      passive: { stat: 'impactMul', add: 0.10, text: '물리 충격 피해 +10%' } },
    { id: 'firestorm', name: '화염 폭풍', icon: '🔥', with: '🌪️', pair: ['fire', 'wind'], tri: false,
      desc: '불길이 바람을 타고 넓게 휘몰아쳐 닿는 모든 것을 태운다.',
      passive: { stat: 'radiusMul', add: 0.06, text: '기폭 반경 +6%' } },
    { id: 'frostbolt', name: '빙뢰', icon: '❄️', with: '⚡', pair: ['ice', 'bolt'], tri: false,
      desc: '얼어붙은 자국을 따라 냉기 번개가 튀어 두 대상을 더 연쇄한다.',
      passive: { stat: 'reactMul', add: 0.08, text: '원소 반응 피해 +8%' } },
    { id: 'blizzard', name: '눈보라', icon: '❄️', with: '🌪️', pair: ['ice', 'wind'], tri: false,
      desc: '눈보라가 휘몰아쳐 범위 안의 모든 수호자를 동결하고 밀쳐낸다.',
      passive: { stat: 'statusMul', add: 0.15, text: '상태 지속 +15%' } },
    { id: 'plasma', name: '플라즈마', icon: '🔥', with: '⚡', pair: ['fire', 'bolt'], tri: false,
      desc: '불타는 자국 위로 번개가 튀어 폭발하고, 가까운 대상으로 불꽃이 옮겨붙는다.',
      passive: { stat: 'reactMul', add: 0.08, text: '원소 반응 피해 +8%' } },
    { id: 'electrochain', name: '감전 연쇄', icon: '💧', with: '⚡', pair: ['water', 'bolt'], tri: false,
      desc: '물 웅덩이 전체로 번개가 흘러 젖은 수호자들이 연쇄 감전된다.',
      passive: { stat: 'chainMul', add: 1, text: '번개 연쇄 대상 +1' } },
    { id: 'steam', name: '증기 폭발', icon: '💧', with: '🔥', pair: ['water', 'fire'], tri: false,
      desc: '물이 순식간에 끓어오르며 증기와 함께 서가를 밀쳐낸다.',
      passive: { stat: 'knockMul', add: 0.15, text: '넉백 +15%' } },
    { id: 'deepfreeze', name: '빙결 확산', icon: '💧', with: '❄️', pair: ['water', 'ice'], tri: false,
      desc: '웅덩이가 통째로 얼어붙으며 넓은 범위를 깊게 동결한다.',
      passive: { stat: 'statusMul', add: 0.15, text: '상태 지속 +15%' } },
    { id: 'tidal', name: '해일', icon: '💧', with: '🌪️', pair: ['water', 'wind'], tri: false,
      desc: '물벽이 솟구쳐 서가를 쓸어버리고 모든 수호자를 적신다.',
      passive: { stat: 'knockMul', add: 0.15, text: '넉백 +15%' } },
    { id: 'thunderstorm', name: '뇌우', icon: '🌪️', with: '⚡', pair: ['wind', 'bolt'], tri: false,
      desc: '바람 자국에 뇌운이 깃들어 여러 번의 낙뢰가 내리친다.',
      passive: { stat: 'strikeBonus', add: 1, text: '뇌우 낙뢰 +1회' } },
    { id: 'alchemic', name: '연금 폭발', icon: '⚗️', with: '', pair: null, tri: true,
      desc: '한 번의 연쇄 안에서 서로 다른 세 원소가 이어지면 황금빛 연금진이 터진다.',
      passive: { stat: 'reactMul', add: 0.10, text: '원소 반응 피해 +10%' } },
    { id: 'grandalchemy', name: '대연금진', icon: '✨', with: '', pair: null, tri: false, quad: true,
      desc: '불·얼음·번개·바람 사원소가 한 연쇄로 순환하면 서고가 황금빛으로 정화된다.',
      passive: { stat: 'allMul', add: 0.08, text: '모든 피해 +8%' } }
  ];

  SPR.BLOCKS = {
    wood: { name: '나무 서가', hp: 30, mass: 1.25, color: '#A9713A', dark: '#6E4520', edge: '#4F3014' },
    stone: { name: '석조 서가', hp: 62, mass: 2.2, color: '#9AA3A8', dark: '#6E787E', edge: '#3A4348' },
    ice: { name: '빙판', hp: 26, mass: 1.1, color: '#BFE8F7', dark: '#6FB4D4', edge: '#2E6B85' },
    candle: { name: '밀랍 촛대', hp: 10, mass: 0.6, color: '#F7E7B8', dark: '#D9BA6E', edge: '#8A6524' },
    metal: { name: '쇠울타리', hp: 78, mass: 2.4, color: '#7A8494', dark: '#3E4654', edge: '#1F2530' },
    crystal: { name: '수정 서판', hp: 22, mass: 1.0, color: '#C3A6F2', dark: '#7A5AC0', edge: '#3D2A6E' },
    cache: { name: '여분 마도서 더미', hp: 8, mass: 0.5, color: '#E4C98A', dark: '#A9793B', edge: '#5E3F1C' }
  };

  SPR.archiveIndex = function (id) {
    if (typeof id === 'number') return clamp(id | 0, 0, 3);
    for (var i = 0; i < SPR.ARCHIVES.length; i++) if (SPR.ARCHIVES[i].id === id) return i;
    return 0;
  };

  // ==========================================================================
  //  배경 (정적 백드롭 캐시 + 애니메이션 레이어)
  // ==========================================================================
  var _bgCache = {};

  function fillShelfRow(x, x0, x1, yTop, rowH, colors, rnd) {
    var cx = x0 + 2;
    while (cx < x1 - 8) {
      var bw = 5 + rnd() * 9;
      if (rnd() < 0.07) { cx += bw + 2; continue; }
      var bh = rowH * (0.6 + rnd() * 0.34);
      var col = colors[(rnd() * colors.length) | 0];
      var top = yTop + rowH - bh;
      x.globalAlpha = 0.86; x.fillStyle = col;
      x.fillRect(cx, top, bw, bh);
      x.globalAlpha = 0.28; x.fillStyle = '#000'; x.fillRect(cx, top, 1.3, bh);
      x.globalAlpha = 0.34; x.fillStyle = '#fff'; x.fillRect(cx + bw - 1.4, top + 1, 1.3, bh - 2);
      if (rnd() < 0.42) {
        x.globalAlpha = 0.6; x.fillStyle = '#F4D27A';
        x.fillRect(cx + 0.4, top + bh * (0.2 + rnd() * 0.5), bw - 0.8, 1.5);
      }
      cx += bw + 0.8 + rnd() * 1.4;
    }
    x.globalAlpha = 1;
  }

  function buildBackdrop(idx) {
    var A = SPR.ARCHIVES[idx];
    var c = document.createElement('canvas');
    c.width = 780; c.height = 1600;
    var x = c.getContext('2d'); x.scale(2, 2);
    var W = 390, H = 800;
    var rnd = mulberry32(101 + idx * 97);

    // 1) 벽 그라디언트
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, A.sky[0]); g.addColorStop(0.32, A.sky[1]); g.addColorStop(0.63, A.sky[2]);
    g.addColorStop(0.85, A.sky[3]); g.addColorStop(1, '#140E09');
    x.fillStyle = g; x.fillRect(0, 0, W, H);

    // 2) 아치 창문 (중앙 오른쪽)
    var wcx = 240, whw = 74, wTop = 148, wBot = 512, wArc = wTop + whw;
    x.save();
    x.beginPath();
    x.moveTo(wcx - whw, wBot); x.lineTo(wcx - whw, wArc);
    x.arc(wcx, wArc, whw, Math.PI, 0);
    x.lineTo(wcx + whw, wBot); x.closePath();
    var wg = x.createLinearGradient(0, wTop, 0, wBot);
    wg.addColorStop(0, hexA(A.light, 0.98)); wg.addColorStop(0.55, hexA(A.light, 0.8)); wg.addColorStop(1, hexA(A.glow, 0.5));
    x.fillStyle = wg; x.fill();
    x.save(); x.clip();
    if (idx === 1) { // 빙하 창 밖 눈과 얼음 스테인드글라스
      x.fillStyle = hexA('#FFFFFF', 0.5);
      for (var i = 0; i < 28; i++) { x.beginPath(); x.arc(wcx - whw + rnd() * whw * 2, wTop + rnd() * (wBot - wTop), 1 + rnd() * 2.4, 0, TAU); x.fill(); }
    } else if (idx === 2) { // 뇌운 창
      x.fillStyle = 'rgba(17,19,48,0.55)';
      for (var j = 0; j < 7; j++) { x.beginPath(); x.ellipse(wcx - whw + rnd() * whw * 2, wTop + 40 + rnd() * 150, 38 + rnd() * 30, 16 + rnd() * 12, 0, 0, TAU); x.fill(); }
      x.strokeStyle = 'rgba(240,245,255,0.85)'; x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(wcx + 10, wTop + 70); x.lineTo(wcx - 8, wTop + 128); x.lineTo(wcx + 10, wTop + 122); x.lineTo(wcx - 14, wTop + 190); x.stroke();
    } else if (idx === 3) { // 천체의창: 원형 링 + 룬
      x.strokeStyle = hexA('#FFE9A8', 0.9); x.lineWidth = 2;
      x.beginPath(); x.arc(wcx, wTop + 130, 46, 0, TAU); x.stroke();
      x.beginPath(); x.arc(wcx, wTop + 130, 30, 0, TAU); x.stroke();
      for (var k = 0; k < 8; k++) { var a = k * TAU / 8; x.beginPath(); x.moveTo(wcx + Math.cos(a) * 30, wTop + 130 + Math.sin(a) * 30); x.lineTo(wcx + Math.cos(a) * 46, wTop + 130 + Math.sin(a) * 46); x.stroke(); }
    } else { // 양초: 따뜻한 스테인드글라스 격자
      x.fillStyle = hexA('#FFF0C0', 0.35); x.fillRect(wcx - whw, wTop, whw, wBot - wTop);
      x.fillStyle = hexA('#FFC95E', 0.22); x.fillRect(wcx, wTop, whw, wBot - wTop);
    }
    // 창살
    x.strokeStyle = hexA(A.frame, 0.85); x.lineWidth = 4;
    x.beginPath(); x.moveTo(wcx, wTop); x.lineTo(wcx, wBot); x.stroke();
    x.lineWidth = 3;
    for (var yy = wTop + 64; yy < wBot; yy += 64) { x.beginPath(); x.moveTo(wcx - whw, yy); x.lineTo(wcx + whw, yy); x.stroke(); }
    x.beginPath(); x.arc(wcx, wArc, whw * 0.5, Math.PI, 0); x.stroke();
    x.restore();
    // 창틀 테두리
    x.strokeStyle = A.frame; x.lineWidth = 7;
    x.beginPath(); x.moveTo(wcx - whw, wBot); x.lineTo(wcx - whw, wArc); x.arc(wcx, wArc, whw, Math.PI, 0); x.lineTo(wcx + whw, wBot); x.stroke();
    x.fillStyle = A.frame; x.fillRect(wcx - whw - 9, wBot - 2, whw * 2 + 18, 9);
    x.restore();

    // 3) 책장 (왼쪽 단 · 오른쪽 단)
    function shelfUnit(x0, x1, yTop, yBot) {
      x.fillStyle = A.shelfDark; x.fillRect(x0, yTop, x1 - x0, yBot - yTop);
      var rows = 5, rowH = (yBot - yTop) / rows;
      for (var r = 0; r < rows; r++) {
        var ry = yTop + r * rowH;
        x.fillStyle = hexA('#1a1008', 0.5); x.fillRect(x0 + 2, ry, x1 - x0 - 4, rowH - 6);
        fillShelfRow(x, x0 + 2, x1 - 2, ry + 2, rowH - 8, A.books, rnd);
        x.fillStyle = A.shelf; x.fillRect(x0, ry + rowH - 7, x1 - x0, 7);
        x.fillStyle = hexA('#ffffff', 0.16); x.fillRect(x0, ry + rowH - 7, x1 - x0, 1.5);
        x.fillStyle = hexA('#000000', 0.35); x.fillRect(x0, ry + rowH, x1 - x0, 3);
      }
      x.fillStyle = A.shelf; x.fillRect(x0, yTop, 5, yBot - yTop); x.fillRect(x1 - 5, yTop, 5, yBot - yTop);
      x.fillStyle = hexA('#ffffff', 0.12); x.fillRect(x0 + 1, yTop, 1.5, yBot - yTop);
    }
    shelfUnit(2, 158, 162, 692);
    shelfUnit(326, 388, 162, 692);
    // 창 아래 낮은 책장
    x.fillStyle = A.shelfDark; x.fillRect(158, 524, 168, 168);
    for (var r2 = 0; r2 < 2; r2++) {
      var ry2 = 530 + r2 * 80;
      x.fillStyle = hexA('#1a1008', 0.5); x.fillRect(162, ry2, 160, 66);
      fillShelfRow(x, 164, 320, ry2 + 2, 62, A.books, rnd);
      x.fillStyle = A.shelf; x.fillRect(158, ry2 + 66, 168, 7);
    }

    // 4) 서고 고유 장식
    if (idx === 0) { // 양초 샹들리에 둘
      [[84, 86, 1], [306, 70, 0.85]].forEach(function (ch) {
        var cx = ch[0], cy = ch[1], s = ch[2];
        x.strokeStyle = A.frame; x.lineWidth = 2;
        x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, cy - 14 * s); x.stroke();
        x.beginPath(); x.ellipse(cx, cy, 46 * s, 9 * s, 0, 0, TAU);
        x.fillStyle = hexA('#6E4520', 0.92); x.fill(); x.stroke();
        for (var i = 0; i < 5; i++) {
          var a = -1.15 + i * 0.575, px = cx + Math.sin(a) * 44 * s, py = cy + Math.cos(a) * 7 * s;
          x.fillStyle = '#F7E7B8'; x.fillRect(px - 3.2 * s, py - 15 * s, 6.4 * s, 15 * s);
          x.fillStyle = hexA('#FFB347', 0.9);
          x.beginPath(); x.ellipse(px, py - 20 * s, 3 * s, 5.5 * s, 0, 0, TAU); x.fill();
          var gl = x.createRadialGradient(px, py - 20 * s, 1, px, py - 20 * s, 26 * s);
          gl.addColorStop(0, 'rgba(255,210,120,0.5)'); gl.addColorStop(1, 'rgba(255,210,120,0)');
          x.fillStyle = gl; x.beginPath(); x.arc(px, py - 20 * s, 26 * s, 0, TAU); x.fill();
        }
      });
    } else if (idx === 1) { // 고드름 + 서리
      x.fillStyle = hexA('#E9FBFF', 0.85);
      for (var i1 = 0; i1 < 12; i1++) {
        var ix = rnd() * W, il = 12 + rnd() * 36;
        x.beginPath(); x.moveTo(ix - 4, 0); x.lineTo(ix + 4, 0); x.lineTo(ix, il); x.closePath(); x.fill();
      }
      for (var i2 = 0; i2 < 6; i2++) {
        var fx = rnd() * W, fy = 180 + rnd() * 480, fr = 30 + rnd() * 50;
        var fg = x.createRadialGradient(fx, fy, 1, fx, fy, fr);
        fg.addColorStop(0, 'rgba(230,250,255,0.35)'); fg.addColorStop(1, 'rgba(230,250,255,0)');
        x.fillStyle = fg; x.beginPath(); x.arc(fx, fy, fr, 0, TAU); x.fill();
      }
    } else if (idx === 2) { // 쇠사슬 + 전류 구체
      [[40, 60], [350, 90], [196, 40]].forEach(function (p) {
        x.strokeStyle = hexA('#1A1D40', 0.9); x.lineWidth = 2.4;
        x.beginPath(); x.moveTo(p[0], 0); x.lineTo(p[0], p[1]); x.stroke();
        var gl2 = x.createRadialGradient(p[0], p[1] + 8, 1, p[0], p[1] + 8, 30);
        gl2.addColorStop(0, 'rgba(190,200,255,0.55)'); gl2.addColorStop(1, 'rgba(190,200,255,0)');
        x.fillStyle = gl2; x.beginPath(); x.arc(p[0], p[1] + 8, 30, 0, TAU); x.fill();
        x.fillStyle = '#C9D0FF'; x.beginPath(); x.arc(p[0], p[1] + 8, 5, 0, TAU); x.fill();
      });
    } else { // 연금: 금빛 커튼 + 행성 궤도
      x.fillStyle = hexA('#3B2453', 0.85);
      x.beginPath(); x.moveTo(0, 0); x.lineTo(52, 0); x.quadraticCurveTo(28, 60, 34, 150); x.quadraticCurveTo(16, 210, 0, 230); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(W, 0); x.lineTo(W - 52, 0); x.quadraticCurveTo(W - 28, 60, W - 34, 150); x.quadraticCurveTo(W - 16, 210, W, 230); x.closePath(); x.fill();
      x.strokeStyle = hexA('#FFE08A', 0.55); x.lineWidth = 1.2;
      x.beginPath(); x.ellipse(240, 360, 120, 34, -0.4, 0, TAU); x.stroke();
      x.beginPath(); x.ellipse(240, 360, 150, 46, 0.5, 0, TAU); x.stroke();
    }

    // 5) 창 빛줄기
    x.save(); x.globalCompositeOperation = 'lighter';
    var shaft = x.createLinearGradient(240, 500, 240, 700);
    shaft.addColorStop(0, hexA(A.light, 0.30)); shaft.addColorStop(1, hexA(A.light, 0));
    x.fillStyle = shaft;
    x.beginPath(); x.moveTo(wcx - whw, wBot); x.lineTo(wcx + whw, wBot); x.lineTo(wcx + whw + 120, 692); x.lineTo(wcx - whw - 96, 692); x.closePath(); x.fill();
    x.restore();

    // 6) 바닥
    var fg = x.createLinearGradient(0, 692, 0, H);
    fg.addColorStop(0, A.floor[0]); fg.addColorStop(1, A.floor[1]);
    x.fillStyle = fg; x.fillRect(0, 692, W, H - 692);
    x.fillStyle = hexA('#000000', 0.3); x.fillRect(0, 692, W, 4);
    x.fillStyle = hexA('#ffffff', 0.14); x.fillRect(0, 696, W, 1.5);
    x.strokeStyle = hexA('#000000', 0.25); x.lineWidth = 1.4;
    for (var fy2 = 722; fy2 < H; fy2 += 34) { x.beginPath(); x.moveTo(0, fy2); x.lineTo(W, fy2); x.stroke(); }
    for (var k1 = 0; k1 < 14; k1++) {
      var jx = (k1 * 47 + (k1 % 2) * 22) % W;
      x.beginPath(); x.moveTo(jx, 698 + (k1 % 3) * 34); x.lineTo(jx - 4, 730 + (k1 % 3) * 34); x.stroke();
    }
    // 바닥 빛 웅덩이
    var pool = x.createRadialGradient(236, 726, 8, 236, 726, 190);
    pool.addColorStop(0, hexA(A.light, 0.34)); pool.addColorStop(1, hexA(A.light, 0));
    x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = pool;
    x.beginPath(); x.ellipse(236, 726, 190, 42, 0, 0, TAU); x.fill(); x.restore();

    // 7) 측면 원근 프레임 + 비네트
    var lg = x.createLinearGradient(0, 0, 22, 0);
    lg.addColorStop(0, hexA(A.frame, 0.92)); lg.addColorStop(1, hexA(A.frame, 0));
    x.fillStyle = lg; x.fillRect(0, 0, 22, H);
    var rg = x.createLinearGradient(W, 0, W - 22, 0);
    rg.addColorStop(0, hexA(A.frame, 0.92)); rg.addColorStop(1, hexA(A.frame, 0));
    x.fillStyle = rg; x.fillRect(W - 22, 0, 22, H);
    var vg = x.createRadialGradient(W / 2, H * 0.42, 120, W / 2, H * 0.42, 520);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(12,7,4,0.56)');
    x.fillStyle = vg; x.fillRect(0, 0, W, H);
    // 종이 질감 점묘
    x.globalAlpha = 0.05; x.fillStyle = '#fff';
    for (var d = 0; d < 220; d++) x.fillRect(rnd() * W, rnd() * H, 1.2, 1.2);
    x.globalAlpha = 1;
    return c;
  }

  SPR.getBackdrop = function (archId) {
    var key = typeof archId === 'number' ? SPR.ARCHIVES[clamp(archId | 0, 0, 3)].id : archId;
    if (!_bgCache[key]) _bgCache[key] = buildBackdrop(SPR.archiveIndex(key));
    return _bgCache[key];
  };

  SPR.drawArchiveBg = function (ctx, archId, t, W, H) {
    var idx = SPR.archiveIndex(archId), A = SPR.ARCHIVES[idx];
    ctx.drawImage(SPR.getBackdrop(archId), 0, 0, W, H);

    // 창문 빛 호흡
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var pulse = 0.045 + 0.04 * Math.sin(t * 1.15 + idx * 1.7);
    var gl = ctx.createRadialGradient(240, 350, 10, 240, 350, 290);
    gl.addColorStop(0, hexA(A.light, 0.30 + pulse)); gl.addColorStop(1, hexA(A.light, 0));
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // 떠도는 먼지·등불 입자
    var rnd = mulberry32(31 + idx * 7);
    for (var i = 0; i < 26; i++) {
      var bx = rnd() * W, by = rnd() * 660, sp = 0.25 + rnd() * 0.55, ph = rnd() * TAU, sz = 1 + rnd() * 2.1;
      var px = bx + Math.sin(t * sp + ph) * 16;
      var py = 690 - ((by + t * (7 + 10 * sp) + 1000) % 690);
      ctx.fillStyle = hexA(A.light, 0.28 + 0.24 * Math.sin(t * sp * 2 + ph));
      ctx.beginPath(); ctx.arc(px, py, sz, 0, TAU); ctx.fill();
    }
    // 떠다니는 낱장 (3장)
    var r2 = mulberry32(71 + idx);
    for (var p = 0; p < 3; p++) {
      var p0x = r2() * W, p0y = r2() * 500, psp = 0.35 + r2() * 0.35, pph = r2() * TAU, psz = 5 + r2() * 4;
      var qx = p0x + Math.sin(t * psp + pph) * 40 + Math.cos(t * 0.21 + pph) * 18;
      var qy = 140 + ((p0y + t * (9 + 6 * psp)) % 520);
      ctx.save(); ctx.translate(qx, qy); ctx.rotate(Math.sin(t * psp + pph) * 0.8 + pph);
      ctx.fillStyle = hexA('#FFF7E0', 0.42); ctx.beginPath();
      ctx.moveTo(-psz, -psz * 0.7); ctx.lineTo(psz, -psz * 0.55); ctx.lineTo(psz * 0.85, psz * 0.7); ctx.lineTo(-psz * 0.9, psz * 0.55); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // 서고별 동적 연출
    if (idx === 0) { // 촛불 글로우 일렁임
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      [[84, 74, 30], [306, 58, 26]].forEach(function (c, k) {
        var fl = 0.16 + 0.09 * Math.sin(t * 7.3 + k * 2) + 0.05 * Math.sin(t * 13.1 + k);
        var gg = ctx.createRadialGradient(c[0], c[1], 2, c[0], c[1], c[2]);
        gg.addColorStop(0, 'rgba(255,208,120,' + (fl + 0.25) + ')'); gg.addColorStop(1, 'rgba(255,208,120,0)');
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, TAU); ctx.fill();
      });
      ctx.restore();
    } else if (idx === 1) { // 눈송이
      var rs = mulberry32(151);
      for (var s = 0; s < 22; s++) {
        var sx = (rs() * W + Math.sin(t * 0.4 + s) * 14 + W) % W;
        var sy = ((rs() * 700 + t * (12 + rs() * 18)) % 700);
        ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.3 * Math.sin(t + s)) + ')';
        ctx.beginPath(); ctx.arc(sx, sy, 1.3 + (s % 3) * 0.5, 0, TAU); ctx.fill();
      }
    } else if (idx === 2) { // 번개 섬광
      var cyc = (t * 0.31) % 1;
      var flashI = cyc < 0.05 ? (1 - cyc / 0.05) : 0;
      flashI += ((t * 0.13) % 1) < 0.025 ? 0.7 : 0;
      if (flashI > 0.02) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(200,210,255,' + (0.20 * flashI) + ')'; ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    } else { // 연금 금가루
      var rg2 = mulberry32(171);
      for (var a2 = 0; a2 < 14; a2++) {
        var ax = rg2() * W, ay = 140 + ((rg2() * 560 + t * (10 + rg2() * 12)) % 560), tw = 0.35 + 0.35 * Math.sin(t * 2.2 + a2 * 1.9);
        ctx.fillStyle = 'rgba(255,224,138,' + tw + ')';
        ctx.beginPath(); ctx.arc(ax + Math.sin(t * 0.6 + a2) * 8, ay, 1.6 + (a2 % 2), 0, TAU); ctx.fill();
      }
    }
  };

  // ==========================================================================
  //  블록 (서가 부품)
  // ==========================================================================
  SPR.drawBlock = function (ctx, mat, x, y, w, h, hpRatio, t, o) {
    o = o || {};
    var B = SPR.BLOCKS[mat] || SPR.BLOCKS.wood;
    var lx = x - w / 2, ty = y - h / 2;
    ctx.save();
    if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.translate(-x, -y); }
    if (mat === 'candle') {
      // 밀랍 촛대: 위에 촛불
      var g = ctx.createLinearGradient(lx, 0, lx + w, 0);
      g.addColorStop(0, '#FFF3CE'); g.addColorStop(0.5, B.color); g.addColorStop(1, B.dark);
      ctx.fillStyle = g; rr(ctx, lx, ty, w, h, Math.min(4, w / 2)); ctx.fill();
      ctx.strokeStyle = B.edge; ctx.lineWidth = 1.4; ctx.stroke();
      // 촛농 방울
      ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); ctx.ellipse(x, ty + 1, w * 0.42, 2.4, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = B.color; ctx.beginPath(); ctx.ellipse(x - w * 0.2, ty + 3, 2, 4, 0, 0, TAU); ctx.fill();
      // 심지 + 불꽃
      var fx = x, fy = ty - 3, fl = 1 + 0.14 * Math.sin(t * 11 + x * 0.3);
      ctx.strokeStyle = '#4A3416'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(fx, ty); ctx.lineTo(fx, fy); ctx.stroke();
      var fg = ctx.createRadialGradient(fx, fy - 4, 1, fx, fy - 4, 14);
      fg.addColorStop(0, 'rgba(255,200,90,0.55)'); fg.addColorStop(1, 'rgba(255,200,90,0)');
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy - 4, 14, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FF9A2E'; ctx.beginPath(); ctx.moveTo(fx, fy + 1); ctx.quadraticCurveTo(fx - 4 * fl, fy - 4, fx, fy - 11 * fl); ctx.quadraticCurveTo(fx + 4 * fl, fy - 4, fx, fy + 1); ctx.fill();
      ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.moveTo(fx, fy - 1); ctx.quadraticCurveTo(fx - 2 * fl, fy - 5, fx, fy - 8 * fl); ctx.quadraticCurveTo(fx + 2 * fl, fy - 5, fx, fy - 1); ctx.fill();
    } else if (mat === 'cache') {
      // 여분 마도서 더미 (책 3권)
      var cols = ['#B5482B', '#4F7A8C', '#C99A4B'];
      for (var i = 0; i < 3; i++) {
        var bh = h / 3, by = ty + i * bh;
        ctx.fillStyle = cols[(i + ((x | 0) % 3)) % 3];
        rr(ctx, lx + (i % 2) * 1.5, by + 0.5, w - (i % 2) * 3, bh - 1.5, 2.5); ctx.fill();
        ctx.fillStyle = 'rgba(255,244,214,0.85)'; ctx.fillRect(lx + 2.5 + (i % 2) * 1.5, by + 1.5, w - 8, bh - 4);
        ctx.strokeStyle = 'rgba(60,40,20,0.55)'; ctx.lineWidth = 1; rr(ctx, lx + (i % 2) * 1.5, by + 0.5, w - (i % 2) * 3, bh - 1.5, 2.5); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(lx + w * 0.58, by + 2, 1.4, bh - 5);
      }
      if (o.glow) { ctx.strokeStyle = 'rgba(255,225,140,' + (0.5 + 0.35 * Math.sin(t * 4)) + ')'; ctx.lineWidth = 2; rr(ctx, lx - 2, ty - 2, w + 4, h + 4, 5); ctx.stroke(); }
    } else if (mat === 'ice' || mat === 'crystal') {
      var gg = ctx.createLinearGradient(lx, ty, lx + w, ty + h);
      if (mat === 'ice') { gg.addColorStop(0, '#E4F8FF'); gg.addColorStop(0.5, B.color); gg.addColorStop(1, B.dark); }
      else { gg.addColorStop(0, '#E7D6FF'); gg.addColorStop(0.5, B.color); gg.addColorStop(1, B.dark); }
      ctx.globalAlpha = 0.94; ctx.fillStyle = gg; rr(ctx, lx, ty, w, h, Math.min(4, w / 3)); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = B.edge; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(lx + w * 0.2, ty + h * 0.15); ctx.lineTo(lx + w * 0.62, ty + h * 0.55); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx + w * 0.42, ty + h * 0.72); ctx.lineTo(lx + w * 0.8, ty + h * 0.3); ctx.stroke();
      // 반짝임
      var tw = 0.5 + 0.5 * Math.sin(t * 3 + x * 0.2 + y * 0.1);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.35 + 0.5 * tw) + ')';
      var sx2 = lx + w * 0.7, sy2 = ty + h * 0.25;
      ctx.beginPath(); ctx.moveTo(sx2, sy2 - 3.4); ctx.lineTo(sx2 + 1, sy2 - 1); ctx.lineTo(sx2 + 3.4, sy2); ctx.lineTo(sx2 + 1, sy2 + 1); ctx.lineTo(sx2, sy2 + 3.4); ctx.lineTo(sx2 - 1, sy2 + 1); ctx.lineTo(sx2 - 3.4, sy2); ctx.lineTo(sx2 - 1, sy2 - 1); ctx.closePath(); ctx.fill();
    } else if (mat === 'metal') {
      var mg = ctx.createLinearGradient(lx, ty, lx + w, ty + h);
      mg.addColorStop(0, '#A9B4C6'); mg.addColorStop(0.45, B.color); mg.addColorStop(1, B.dark);
      ctx.fillStyle = mg; rr(ctx, lx, ty, w, h, 3); ctx.fill();
      ctx.strokeStyle = B.edge; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#E8C25A'; ctx.fillRect(lx + w * 0.1, ty + h * 0.44, w * 0.8, Math.min(4, h * 0.16));
      ctx.fillStyle = '#2A2F3A';
      var rv = Math.max(1, Math.floor(w / 16));
      for (var rr2 = 0; rr2 < rv; rr2++) { ctx.beginPath(); ctx.arc(lx + 6 + rr2 * 14, ty + 5, 1.6, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(lx + 6 + rr2 * 14, ty + h - 5, 1.6, 0, TAU); ctx.fill(); }
    } else if (mat === 'stone') {
      var sg = ctx.createLinearGradient(lx, ty, lx, ty + h);
      sg.addColorStop(0, '#B7C0C4'); sg.addColorStop(0.5, B.color); sg.addColorStop(1, B.dark);
      ctx.fillStyle = sg; rr(ctx, lx, ty, w, h, 3); ctx.fill();
      ctx.strokeStyle = B.edge; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(50,60,66,0.4)'; ctx.lineWidth = 1.1;
      if (w > 30) { ctx.beginPath(); ctx.moveTo(lx + w * 0.5, ty + 1); ctx.lineTo(lx + w * 0.5, ty + h - 1); ctx.stroke(); }
      if (h > 24) { ctx.beginPath(); ctx.moveTo(lx + 1, ty + h * 0.5); ctx.lineTo(lx + w - 1, ty + h * 0.5); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(lx + 2, ty + 2, w - 4, 2);
      ctx.fillStyle = 'rgba(40,48,52,0.3)';
      ctx.beginPath(); ctx.arc(lx + w * 0.3, ty + h * 0.35, 1.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(lx + w * 0.7, ty + h * 0.65, 1.5, 0, TAU); ctx.fill();
    } else { // wood
      var wg2 = ctx.createLinearGradient(lx, ty, lx, ty + h);
      wg2.addColorStop(0, '#C58A4C'); wg2.addColorStop(0.45, B.color); wg2.addColorStop(1, B.dark);
      ctx.fillStyle = wg2; rr(ctx, lx, ty, w, h, 3); ctx.fill();
      ctx.strokeStyle = B.edge; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(70,42,18,0.4)'; ctx.lineWidth = 1.1;
      if (h > 18) { for (var k2 = 1; k2 <= 2; k2++) { ctx.beginPath(); ctx.moveTo(lx + 2, ty + h * k2 / 3); ctx.lineTo(lx + w - 2, ty + h * k2 / 3); ctx.stroke(); } }
      else { ctx.beginPath(); ctx.moveTo(lx + w * 0.34, ty + 1); ctx.lineTo(lx + w * 0.34, ty + h - 1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(lx + w * 0.68, ty + 1); ctx.lineTo(lx + w * 0.68, ty + h - 1); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,232,190,0.32)'; ctx.fillRect(lx + 2, ty + 1.6, w - 4, 1.8);
      // 금장 모서리
      ctx.fillStyle = '#E8C25A'; ctx.fillRect(lx + 1.5, ty + 1.5, 3.5, 3.5); ctx.fillRect(lx + w - 5, ty + 1.5, 3.5, 3.5);
    }
    // 균열 (내구도)
    if (hpRatio < 0.82) {
      ctx.strokeStyle = 'rgba(30,18,10,' + (0.35 + (1 - hpRatio) * 0.45) + ')'; ctx.lineWidth = 1.2;
      var sd = ((x * 13 + y * 7) | 0) % 97;
      ctx.beginPath(); ctx.moveTo(lx + w * 0.3, ty + 2); ctx.lineTo(lx + w * (0.45 + (sd % 10) / 40), ty + h * 0.45); ctx.lineTo(lx + w * 0.35, ty + h - 3); ctx.stroke();
      if (hpRatio < 0.5) {
        ctx.beginPath(); ctx.moveTo(lx + w * 0.7, ty + 2); ctx.lineTo(lx + w * 0.6, ty + h * 0.5); ctx.lineTo(lx + w * 0.78, ty + h - 3); ctx.stroke();
      }
      if (hpRatio < 0.28) { ctx.fillStyle = 'rgba(20,10,5,0.18)'; rr(ctx, lx, ty, w, h, 3); ctx.fill(); }
    }
    if (o.flash > 0) { ctx.fillStyle = 'rgba(255,250,230,' + (0.55 * o.flash) + ')'; rr(ctx, lx, ty, w, h, 3); ctx.fill(); }
    ctx.restore();
  };

  // ==========================================================================
  //  원소 골렘 (보스/수호자 공용)
  // ==========================================================================
  SPR.drawGolem = function (ctx, type, x, y, r, t, o) {
    o = o || {};
    var B = null;
    for (var i = 0; i < SPR.BOSSES.length; i++) if (SPR.BOSSES[i].id === type) B = SPR.BOSSES[i];
    if (!B) B = SPR.BOSSES[0];
    var boss = !!o.boss;
    var seed = (x * 0.013 + y * 0.017);
    var bob = Math.sin(t * 2.1 + seed * 9) * (boss ? 2.2 : 1.6);
    var cx = x, cy = y + bob;
    var atk = o.state === 'attack' ? 1 : 0;
    var lean = atk ? Math.sin(t * 22) * 0.06 : 0;
    var hurt = o.state === 'hit' ? 1 : 0;
    var hpRatio = o.hpRatio == null ? 1 : o.hpRatio;

    ctx.save();
    // 그림자
    ctx.fillStyle = 'rgba(20,10,5,0.32)';
    ctx.beginPath(); ctx.ellipse(x, y + r * 0.98, r * 0.95, r * 0.26, 0, 0, TAU); ctx.fill();

    ctx.translate(cx, cy); ctx.rotate(lean);
    if (hurt) ctx.translate(Math.sin(t * 70) * 3, 0);

    // 보스 오라
    if (boss) {
      var aura = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.7);
      aura.addColorStop(0, hexA(B.main, 0.26 + 0.08 * Math.sin(t * 2.4))); aura.addColorStop(1, hexA(B.main, 0));
      ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, r * 1.7, 0, TAU); ctx.fill();
      if (type === 'aurum') { // 천체 고리
        ctx.save(); ctx.rotate(t * 0.7);
        ctx.strokeStyle = 'rgba(255,230,150,0.8)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, r * 1.52, r * 0.42, 0.35, 0, TAU); ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        for (var k = 0; k < 4; k++) { var a = k * TAU / 4; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.45, Math.sin(a) * r * 0.42, 2.2, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
      if (type === 'volt') { // 몸 주위 번개 호
        ctx.strokeStyle = 'rgba(255,236,120,' + (0.5 + 0.4 * Math.sin(t * 9)) + ')'; ctx.lineWidth = 1.6;
        for (var b = 0; b < 3; b++) {
          var ba = t * 1.6 + b * 2.1;
          ctx.beginPath(); ctx.moveTo(Math.cos(ba) * r * 1.15, Math.sin(ba) * r * 1.05);
          ctx.lineTo(Math.cos(ba + 0.15) * r * 1.38, Math.sin(ba + 0.12) * r * 1.3);
          ctx.lineTo(Math.cos(ba + 0.24) * r * 1.2, Math.sin(ba + 0.22) * r * 1.42); ctx.stroke();
        }
      }
    }

    // 몸체 (둥근 사각 블롭)
    var bw = r * 1.72, bh = r * 1.78;
    var bg = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
    bg.addColorStop(0, B.light); bg.addColorStop(0.45, B.main); bg.addColorStop(1, B.dark);
    ctx.fillStyle = bg;
    if (type === 'frost') {
      // 빙갑: 각진 육각형 몸체
      ctx.beginPath();
      var pts = [[-bw * 0.5, -bh * 0.18], [-bw * 0.32, -bh * 0.5], [bw * 0.32, -bh * 0.5], [bw * 0.5, -bh * 0.18], [bw * 0.44, bh * 0.42], [0, bh * 0.52], [-bw * 0.44, bh * 0.42]];
      ctx.moveTo(pts[0][0], pts[0][1]); for (var p = 1; p < pts.length; p++) ctx.lineTo(pts[p][0], pts[p][1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = B.dark; ctx.lineWidth = 2; ctx.stroke();
      // 어깨 고드름
      ctx.fillStyle = B.light;
      [[-bw * 0.42, -bh * 0.38, -1], [bw * 0.42, -bh * 0.38, 1]].forEach(function (s) {
        ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[0] + s[2] * r * 0.34, s[1] - r * 0.44); ctx.lineTo(s[0] + s[2] * r * 0.2, s[1] + r * 0.2); ctx.closePath(); ctx.fill();
      });
      // 가슴 균열
      ctx.strokeStyle = hexA('#FFFFFF', 0.75); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-r * 0.2, bh * 0.12); ctx.lineTo(r * 0.05, -bh * 0.06); ctx.lineTo(r * 0.28, bh * 0.1); ctx.stroke();
    } else {
      rr(ctx, -bw / 2, -bh / 2, bw, bh, r * 0.62); ctx.fill();
      ctx.strokeStyle = B.dark; ctx.lineWidth = 2; ctx.stroke();
      if (type === 'wax') {
        // 촛농 흘림
        ctx.fillStyle = B.light;
        [-0.34, -0.06, 0.3].forEach(function (fx, i) {
          var dx = fx * r, dl = r * (0.34 + 0.12 * Math.sin(t * 1.6 + i * 2));
          ctx.beginPath(); ctx.ellipse(dx, bh * 0.42 + dl * 0.4, r * 0.15, dl * 0.62, 0, 0, TAU); ctx.fill();
        });
        // 머리 위 심지 불꽃
        var fl = 1 + 0.16 * Math.sin(t * 12 + seed * 5);
        ctx.strokeStyle = '#5A3A14'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -bh * 0.5); ctx.lineTo(0, -bh * 0.5 - r * 0.16); ctx.stroke();
        var fg = ctx.createRadialGradient(0, -bh * 0.5 - r * 0.3, 1, 0, -bh * 0.5 - r * 0.3, r * (boss ? 0.9 : 0.6));
        fg.addColorStop(0, 'rgba(255,200,100,0.6)'); fg.addColorStop(1, 'rgba(255,200,100,0)');
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, -bh * 0.5 - r * 0.3, r * 0.9, 0, TAU); ctx.fill();
        ctx.fillStyle = '#FF9A2E';
        ctx.beginPath(); ctx.moveTo(0, -bh * 0.5 - r * 0.1); ctx.quadraticCurveTo(-r * 0.2 * fl, -bh * 0.5 - r * 0.3, 0, -bh * 0.5 - r * 0.56 * fl); ctx.quadraticCurveTo(r * 0.2 * fl, -bh * 0.5 - r * 0.3, 0, -bh * 0.5 - r * 0.1); ctx.fill();
        ctx.fillStyle = '#FFE9A8';
        ctx.beginPath(); ctx.moveTo(0, -bh * 0.5 - r * 0.16); ctx.quadraticCurveTo(-r * 0.1 * fl, -bh * 0.5 - r * 0.32, 0, -bh * 0.5 - r * 0.44 * fl); ctx.quadraticCurveTo(r * 0.1 * fl, -bh * 0.5 - r * 0.32, 0, -bh * 0.5 - r * 0.16); ctx.fill();
      } else if (type === 'volt') {
        // 몸통 전류 균열
        ctx.strokeStyle = hexA('#FFE95A', 0.55 + 0.4 * Math.sin(t * 8));
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.5); ctx.lineTo(-r * 0.22, -r * 0.1); ctx.lineTo(-r * 0.42, r * 0.1); ctx.lineTo(-r * 0.12, r * 0.55); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 0.5, -r * 0.4); ctx.lineTo(r * 0.26, 0); ctx.lineTo(r * 0.46, r * 0.2); ctx.lineTo(r * 0.2, r * 0.56); ctx.stroke();
        // 머리 위 번개 안테나
        ctx.fillStyle = '#E0C34E';
        ctx.beginPath(); ctx.moveTo(-r * 0.12, -bh * 0.5); ctx.lineTo(r * 0.02, -bh * 0.5 - r * 0.34); ctx.lineTo(r * 0.14, -bh * 0.5 - r * 0.16); ctx.lineTo(r * 0.28, -bh * 0.5 - r * 0.42); ctx.lineTo(r * 0.2, -bh * 0.5); ctx.closePath(); ctx.fill();
      } else if (type === 'aurum') {
        // 가슴 보석 + 금장
        var gem = ctx.createRadialGradient(-r * 0.06, -r * 0.04, 1, 0, 0, r * 0.42);
        gem.addColorStop(0, '#EBD4FF'); gem.addColorStop(0.5, '#9C6BD0'); gem.addColorStop(1, '#4C2B7E');
        ctx.fillStyle = gem; ctx.beginPath();
        ctx.moveTo(0, -r * 0.36); ctx.lineTo(r * 0.24, 0); ctx.lineTo(0, r * 0.36); ctx.lineTo(-r * 0.24, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.strokeStyle = hexA('#FFE08A', 0.8); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-bw * 0.42, bh * 0.24); ctx.quadraticCurveTo(0, bh * 0.42, bw * 0.42, bh * 0.24); ctx.stroke();
      }
    }

    // 팔
    ctx.fillStyle = B.main; ctx.strokeStyle = B.dark; ctx.lineWidth = 1.8;
    var swing = Math.sin(t * 2.1 + seed * 9 + 1) * 0.12 + (atk ? -0.6 : 0);
    [[-1, swing], [1, -swing]].forEach(function (arm) {
      ctx.save(); ctx.translate(arm[0] * bw * 0.5, -bh * 0.06); ctx.rotate(arm[1] * arm[0]);
      rr(ctx, arm[0] < 0 ? -r * 0.42 : 0, -r * 0.16, r * 0.42, r * 0.36, r * 0.16); ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    // 얼굴: 눈
    var ey = -bh * 0.1, ex = r * 0.3, er = r * (boss ? 0.15 : 0.17);
    var blink = (Math.sin(t * 0.7 + seed * 14) > 0.965) ? 0.15 : 1;
    ctx.save();
    ctx.shadowColor = B.eye; ctx.shadowBlur = r * 0.35;
    ctx.fillStyle = B.eye;
    ctx.beginPath(); ctx.ellipse(-ex, ey, er, er * blink, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ex, ey, er, er * blink, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(-ex - er * 0.25, ey - er * 0.28, er * 0.34, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(ex - er * 0.25, ey - er * 0.28, er * 0.34, 0, TAU); ctx.fill();
    // 눈썹 (보스는 사나운 눈썹)
    ctx.strokeStyle = B.dark; ctx.lineWidth = boss ? 2.6 : 1.8; ctx.lineCap = 'round';
    var browTilt = atk ? 0.5 : 0.22;
    ctx.beginPath(); ctx.moveTo(-ex - er * 1.2, ey - er * 1.1); ctx.lineTo(-ex + er * 0.9, ey - er * (1.1 + browTilt)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex + er * 1.2, ey - er * 1.1); ctx.lineTo(ex - er * 0.9, ey - er * (1.1 + browTilt)); ctx.stroke();
    // 입
    ctx.lineWidth = 1.8; ctx.beginPath();
    if (atk) { ctx.fillStyle = B.dark; ctx.ellipse(0, bh * 0.16, r * 0.2, r * 0.14, 0, 0, TAU); ctx.fill(); }
    else { ctx.arc(0, bh * 0.1, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }

    // 보스 왕관 / 수호자 표식
    if (boss) {
      ctx.fillStyle = type === 'aurum' ? '#FFD75E' : '#E8C25A';
      ctx.strokeStyle = '#5A3B10'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, -bh * 0.5); ctx.lineTo(-r * 0.46, -bh * 0.5 - r * 0.34); ctx.lineTo(-r * 0.2, -bh * 0.5 - r * 0.16);
      ctx.lineTo(0, -bh * 0.5 - r * 0.44); ctx.lineTo(r * 0.2, -bh * 0.5 - r * 0.16); ctx.lineTo(r * 0.46, -bh * 0.5 - r * 0.34); ctx.lineTo(r * 0.42, -bh * 0.5);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E4572E'; ctx.beginPath(); ctx.arc(0, -bh * 0.5 - r * 0.14, r * 0.07, 0, TAU); ctx.fill();
    } else {
      ctx.fillStyle = hexA(B.light, 0.95); ctx.strokeStyle = B.dark; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(0, -bh * 0.5 - r * 0.34); ctx.lineTo(r * 0.14, -bh * 0.5 - r * 0.14); ctx.lineTo(0, -bh * 0.5); ctx.lineTo(-r * 0.14, -bh * 0.5 - r * 0.14); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // 피격 플래시
    if (o.flash > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255,250,230,' + (0.65 * o.flash) + ')';
      ctx.beginPath(); ctx.arc(0, 0, r * 1.05, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    // 동결 상태
    if (o.frozen) {
      ctx.globalAlpha = 0.62;
      var ig = ctx.createLinearGradient(-r, -r, r, r);
      ig.addColorStop(0, 'rgba(230,250,255,0.95)'); ig.addColorStop(1, 'rgba(110,180,215,0.85)');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.2); ctx.lineTo(r * 0.95, -r * 0.5); ctx.lineTo(r * 0.8, r * 0.62); ctx.lineTo(0, r * 1.16); ctx.lineTo(-r * 0.8, r * 0.62); ctx.lineTo(-r * 0.95, -r * 0.5); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.9; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.2); ctx.lineTo(r * 0.2, r * 0.1); ctx.lineTo(r * 0.5, -r * 0.4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.3, r * 0.5); ctx.lineTo(r * 0.1, r * 0.2); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold ' + Math.round(r * 0.9) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('❄', 0, 0);
    }
    ctx.restore();

    // 수호자 체력 게이지 (작은 원형 바)
    if (!boss && hpRatio < 0.999 && hpRatio > 0) {
      var wr = r * 1.1, wy = y - r * 1.5;
      ctx.save();
      ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(30,18,10,0.55)';
      ctx.beginPath(); ctx.moveTo(x - wr, wy); ctx.lineTo(x + wr, wy); ctx.stroke();
      var hc = hpRatio > 0.5 ? '#5DBB63' : hpRatio > 0.25 ? '#E8A33D' : '#E4572E';
      ctx.strokeStyle = hc;
      ctx.beginPath(); ctx.moveTo(x - wr, wy); ctx.lineTo(x - wr + wr * 2 * hpRatio, wy); ctx.stroke();
      ctx.restore();
    }
    // 상태 아이콘 (화상/젖음/동결)
    if (o.status) {
      var sx = x - (o.status.length - 1) * 8, sy = y - r - 20;
      ctx.save(); ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      o.status.forEach(function (st, i) { ctx.fillText(st, sx + i * 16, sy); });
      ctx.restore();
    }
  };

  // ==========================================================================
  //  마도서 · 탄도 슬링 · 원소 잔향
  // ==========================================================================
  SPR.drawTome = function (ctx, el, x, y, r, t, angle, o) {
    o = o || {};
    var E = SPR.ELEMENTS[el] || SPR.ELEMENTS.fire;
    ctx.save();
    // 글로우
    var gl = ctx.createRadialGradient(x, y, 1, x, y, r * 3.2);
    gl.addColorStop(0, hexA(E.glow, 0.55)); gl.addColorStop(0.45, hexA(E.main, 0.24)); gl.addColorStop(1, hexA(E.main, 0));
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, TAU); ctx.fill();
    ctx.translate(x, y); ctx.rotate(angle || 0);
    // 뒤 커버
    ctx.fillStyle = E.dark;
    rr(ctx, -r * 1.08, -r * 0.8, r * 2.16, r * 1.6, r * 0.28); ctx.fill();
    // 페이지
    var pg = ctx.createLinearGradient(-r, -r * 0.6, r, r * 0.6);
    pg.addColorStop(0, '#FFFDF5'); pg.addColorStop(0.5, E.light); pg.addColorStop(1, '#FFF7E4');
    ctx.fillStyle = pg;
    rr(ctx, -r * 0.9, -r * 0.64, r * 1.8, r * 1.28, r * 0.18); ctx.fill();
    // 책등
    ctx.strokeStyle = E.dark; ctx.lineWidth = Math.max(1.2, r * 0.12);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.64); ctx.lineTo(0, r * 0.64); ctx.stroke();
    ctx.strokeStyle = hexA(E.dark, 0.35); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.28); ctx.lineTo(-r * 0.16, -r * 0.28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.62, r * 0.02); ctx.lineTo(-r * 0.16, r * 0.02); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.16, -r * 0.28); ctx.lineTo(r * 0.62, -r * 0.28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.16, r * 0.02); ctx.lineTo(r * 0.62, r * 0.02); ctx.stroke();
    // 원소 문장
    ctx.fillStyle = E.dark; ctx.font = 'bold ' + Math.round(r * 1.1) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(E.rune, 0, -r * 0.02);
    // 꼬리 리본
    ctx.strokeStyle = E.main; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-r * 0.95, r * 0.5); ctx.quadraticCurveTo(-r * 1.5, r * 0.7 + Math.sin(t * 10) * 3, -r * 1.9, r * 0.48); ctx.stroke();
    ctx.restore();
    // 반짝이
    for (var i = 0; i < 3; i++) {
      var a = t * 3 + i * 2.1, rad = r * (1.6 + 0.2 * Math.sin(t * 5 + i));
      ctx.fillStyle = hexA(E.light, 0.75);
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.8, 1.4, 0, TAU); ctx.fill();
    }
  };

  SPR.drawSlinger = function (ctx, sx, sy, t, o) {
    o = o || {};
    var groundY = o.groundY || 692;
    ctx.save();
    // 받침 기둥 (책상 다리 + 놋쇠 받침)
    ctx.fillStyle = 'rgba(20,10,5,0.35)';
    ctx.beginPath(); ctx.ellipse(sx, groundY + 4, 34, 8, 0, 0, TAU); ctx.fill();
    var pg = ctx.createLinearGradient(sx - 18, 0, sx + 18, 0);
    pg.addColorStop(0, '#8A5A2E'); pg.addColorStop(0.5, '#C58A4C'); pg.addColorStop(1, '#6E4520');
    ctx.fillStyle = pg; rr(ctx, sx - 9, sy + 12, 18, groundY - sy - 12, 4); ctx.fill();
    ctx.strokeStyle = '#4F3014'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#E8C25A'; ctx.fillRect(sx - 9, sy + 30, 18, 4); ctx.fillRect(sx - 9, groundY - 22, 18, 4);
    // 놋쇠 주춧돌
    ctx.fillStyle = '#B9852F'; ctx.beginPath(); ctx.ellipse(sx, groundY - 2, 26, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8C25A'; ctx.beginPath(); ctx.ellipse(sx, groundY - 5, 18, 4.4, 0, 0, TAU); ctx.fill();

    // 포크 (Y자 슬링)
    var pull = o.pull || null;
    var px = pull ? pull.x : sx, py = pull ? pull.y : sy - 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#5E3D1C'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(sx, sy + 14); ctx.lineTo(sx - 14, sy - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx, sy + 14); ctx.lineTo(sx + 14, sy - 12); ctx.stroke();
    ctx.strokeStyle = '#C58A4C'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(sx, sy + 12); ctx.lineTo(sx - 13, sy - 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx, sy + 12); ctx.lineTo(sx + 13, sy - 11); ctx.stroke();
    // 고무줄 (슬링 밴드)
    ctx.strokeStyle = o.bandColor || '#E4572E'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(sx - 13, sy - 11); ctx.lineTo(px, py); ctx.lineTo(sx + 13, sy - 11); ctx.stroke();
    // 룬 원
    ctx.save();
    ctx.translate(sx, sy + 10); ctx.scale(1, 0.42);
    ctx.strokeStyle = hexA('#FFD75E', 0.55 + 0.2 * Math.sin(t * 2));
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.stroke();
    ctx.restore();
    ctx.restore();
  };

  SPR.drawResidue = function (ctx, el, x, y, r, lifeRatio, t) {
    var E = SPR.ELEMENTS[el] || SPR.ELEMENTS.fire;
    var a = clamp(lifeRatio * 2.2, 0, 1);
    ctx.save();
    ctx.globalAlpha = a;
    if (el === 'water') {
      // 웅덩이 타원
      var wg = ctx.createRadialGradient(x, y + 6, 2, x, y + 6, r);
      wg.addColorStop(0, hexA('#7FB4F0', 0.55)); wg.addColorStop(0.7, hexA('#3F7FD0', 0.4)); wg.addColorStop(1, hexA('#3F7FD0', 0));
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.ellipse(x, y + 6, r, r * 0.34, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = hexA('#CFE8FF', 0.7); ctx.lineWidth = 1.4;
      var rp = (t * 0.9) % 1;
      ctx.globalAlpha = a * (1 - rp);
      ctx.beginPath(); ctx.ellipse(x, y + 6, r * (0.3 + 0.6 * rp), r * 0.34 * (0.3 + 0.6 * rp), 0, 0, TAU); ctx.stroke();
      ctx.globalAlpha = a * 0.8;
      ctx.beginPath(); ctx.ellipse(x - r * 0.3, y + 1, r * 0.22, r * 0.05, 0, 0, TAU); ctx.stroke();
    } else {
      var g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, hexA(E.glow, 0.5)); g.addColorStop(0.55, hexA(E.main, 0.3)); g.addColorStop(1, hexA(E.main, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = hexA(E.light, 0.8); ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 22;
      ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
      if (el === 'fire') {
        for (var i = 0; i < 6; i++) {
          var fa = i * TAU / 6 + t * 0.6, fx = x + Math.cos(fa) * r * 0.56, fy = y + Math.sin(fa) * r * 0.56;
          var fl = 1 + 0.24 * Math.sin(t * 11 + i * 1.7);
          ctx.fillStyle = hexA('#FF9A2E', 0.75);
          ctx.beginPath(); ctx.moveTo(fx, fy + 4); ctx.quadraticCurveTo(fx - 4 * fl, fy - 2, fx, fy - 9 * fl); ctx.quadraticCurveTo(fx + 4 * fl, fy - 2, fx, fy + 4); ctx.fill();
        }
      } else if (el === 'ice') {
        for (var j = 0; j < 6; j++) {
          var ja = j * TAU / 6 + t * 0.3, jx = x + Math.cos(ja) * r * 0.6, jy = y + Math.sin(ja) * r * 0.6;
          ctx.fillStyle = hexA('#E4F8FF', 0.8);
          ctx.beginPath(); ctx.moveTo(jx, jy - 5); ctx.lineTo(jx + 3.4, jy); ctx.lineTo(jx, jy + 5); ctx.lineTo(jx - 3.4, jy); ctx.closePath(); ctx.fill();
        }
      } else if (el === 'bolt') {
        ctx.strokeStyle = hexA('#FFF0A0', 0.6 + 0.35 * Math.sin(t * 14));
        ctx.lineWidth = 1.5;
        for (var k = 0; k < 4; k++) {
          var ka = k * TAU / 4 + t * 1.3, kx = x + Math.cos(ka) * r * 0.8, ky = y + Math.sin(ka) * r * 0.8;
          ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.cos(ka + 1.2) * 8, ky + Math.sin(ka + 1.2) * 8); ctx.lineTo(kx + Math.cos(ka + 0.4) * 14, ky + Math.sin(ka + 0.4) * 14); ctx.stroke();
        }
      } else if (el === 'wind') {
        ctx.strokeStyle = hexA('#CDEFD8', 0.75); ctx.lineWidth = 2;
        for (var w = 0; w < 2; w++) {
          ctx.beginPath();
          for (var q = 0; q <= 20; q++) {
            var qa = q * 0.42 + t * (2.1 + w * 1.2) + w * 3, qr = r * (0.22 + q * 0.03);
            var xq = x + Math.cos(qa) * qr, yq = y + Math.sin(qa) * qr;
            if (q === 0) ctx.moveTo(xq, yq); else ctx.lineTo(xq, yq);
          }
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  };

  // 번개 줄기 (재그드 폴리라인)
  SPR.drawLightning = function (ctx, x1, y1, x2, y2, seed, t, color, width, alpha) {
    var rnd = mulberry32(Math.floor(seed * 9973) + 5);
    ctx.save();
    ctx.globalAlpha = alpha == null ? 0.9 : alpha;
    ctx.strokeStyle = color || '#FFF0A0';
    ctx.lineWidth = (width || 2.4) + 3.2; ctx.globalAlpha *= 0.28; ctx.lineCap = 'round';
    var pts = [[x1, y1]];
    var seg = 7;
    for (var i = 1; i < seg; i++) {
      var f = i / seg;
      pts.push([lerp(x1, x2, f) + (rnd() - 0.5) * 24, lerp(y1, y2, f) + (rnd() - 0.5) * 24]);
    }
    pts.push([x2, y2]);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0], pts[j][1]);
    ctx.stroke();
    ctx.globalAlpha = alpha == null ? 0.95 : alpha; ctx.lineWidth = width || 2.4; ctx.strokeStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke();
    ctx.restore();
  };

  // ==========================================================================
  //  타이틀 · 허브 미니 · 초상화
  // ==========================================================================
  SPR.drawTitleScene = function (ctx, t, W, H) {
    SPR.drawArchiveBg(ctx, 'alchemy', t, W, H);
    // 가운데 어둡게 (글자 가독성)
    var vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, 'rgba(18,10,8,0.86)'); vg.addColorStop(0.24, 'rgba(18,10,8,0.42)');
    vg.addColorStop(0.5, 'rgba(18,10,8,0.12)'); vg.addColorStop(0.68, 'rgba(18,10,8,0.52)');
    vg.addColorStop(1, 'rgba(12,7,5,0.97)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

    // 금서 대마도서 (열린 책) + 사원소 리본
    var bx = W / 2, by = 438;
    ctx.save();
    var glow = ctx.createRadialGradient(bx, by, 10, bx, by, 190);
    glow.addColorStop(0, 'rgba(255,224,138,0.55)'); glow.addColorStop(0.5, 'rgba(255,190,80,0.22)'); glow.addColorStop(1, 'rgba(255,190,80,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(bx, by, 190, 0, TAU); ctx.fill();
    // 책
    ctx.translate(bx, by + Math.sin(t * 1.4) * 4);
    var spread = 1 + 0.06 * Math.sin(t * 1.8);
    // 왼쪽 날개
    ctx.fillStyle = '#6B4220';
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(-52 * spread, -40, -96 * spread, -30); ctx.lineTo(-96 * spread, 34); ctx.quadraticCurveTo(-52 * spread, 24, 0, 44); ctx.closePath(); ctx.fill();
    // 오른쪽 날개
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(52 * spread, -40, 96 * spread, -30); ctx.lineTo(96 * spread, 34); ctx.quadraticCurveTo(52 * spread, 24, 0, 44); ctx.closePath(); ctx.fill();
    // 페이지
    var pg = ctx.createLinearGradient(-90, -30, 90, 30);
    pg.addColorStop(0, '#FFF8E4'); pg.addColorStop(0.5, '#FFE9B8'); pg.addColorStop(1, '#FFF3D2');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.moveTo(-2, -2); ctx.quadraticCurveTo(-48 * spread, -32, -88 * spread, -24); ctx.lineTo(-88 * spread, 28); ctx.quadraticCurveTo(-48 * spread, 20, -2, 38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, -2); ctx.quadraticCurveTo(48 * spread, -32, 88 * spread, -24); ctx.lineTo(88 * spread, 28); ctx.quadraticCurveTo(48 * spread, 20, 2, 38); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,30,0.5)'; ctx.lineWidth = 1.2;
    for (var l = 0; l < 4; l++) {
      ctx.beginPath(); ctx.moveTo(-14 - l * 4, 6 + l * 7); ctx.quadraticCurveTo(-44, l * 7 - 8, -72 - l * 2, l * 7 - 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14 + l * 4, 6 + l * 7); ctx.quadraticCurveTo(44, l * 7 - 8, 72 + l * 2, l * 7 - 2); ctx.stroke();
    }
    // 중심 문장
    ctx.fillStyle = '#C9741F'; ctx.font = 'bold 26px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('✦', 0, 14);
    ctx.restore();

    // 사원소 리본 (불·얼음·번개·바람)
    var els = ['fire', 'ice', 'bolt', 'wind'];
    els.forEach(function (el, i) {
      var E = SPR.ELEMENTS[el];
      var ph = t * 0.55 + i * 1.57;
      var ex = bx + Math.cos(ph) * 112, ey = by - 96 + Math.sin(ph * 1.3 + i) * 46 - i * 4;
      ctx.save();
      ctx.strokeStyle = hexA(E.main, 0.65); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx + (i < 2 ? -30 : 30) * 0.5, by - 8);
      ctx.bezierCurveTo(bx + (i < 2 ? -110 : 110), by - 60 + Math.sin(t + i) * 10, ex + (i < 2 ? 40 : -40), ey + 50, ex, ey);
      ctx.stroke();
      ctx.strokeStyle = hexA(E.light, 0.85); ctx.lineWidth = 2; ctx.stroke();
      var eg = ctx.createRadialGradient(ex, ey, 2, ex, ey, 30);
      eg.addColorStop(0, hexA(E.glow, 0.8)); eg.addColorStop(1, hexA(E.glow, 0));
      ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, 30, 0, TAU); ctx.fill();
      ctx.fillStyle = E.dark; ctx.beginPath(); ctx.arc(ex, ey, 15, 0, TAU); ctx.fill();
      ctx.strokeStyle = E.light; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 15, 0, TAU); ctx.stroke();
      ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(E.icon, ex, ey + 1);
      ctx.restore();
    });

    // 떠도는 책들
    var rnd = mulberry32(909);
    for (var b = 0; b < 5; b++) {
      var a = t * 0.3 + b * 1.26, rad = 120 + b * 18;
      var ox = bx + Math.cos(a) * rad, oy = by - 140 + Math.sin(a * 1.4) * 30 - b * 6;
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(Math.sin(t * 0.8 + b) * 0.5);
      ctx.fillStyle = ['#B5482B', '#3F7690', '#C99A4B', '#6B4A9C', '#4F8A5E'][b];
      rr(ctx, -11, -8, 22, 16, 3); ctx.fill();
      ctx.fillStyle = '#FFF3D6'; ctx.fillRect(-8, -6, 16, 12);
      ctx.restore();
    }
  };

  SPR.drawMiniScene = function (ctx, archId, t, w, h) {
    var idx = SPR.archiveIndex(archId), A = SPR.ARCHIVES[idx], B = SPR.BOSSES[idx];
    ctx.save();
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, A.sky[0]); g.addColorStop(0.5, A.sky[1]); g.addColorStop(1, A.sky[3]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // 아치 창
    var wcx = w * 0.42, wtop = h * 0.1, wr = h * 0.3;
    ctx.fillStyle = hexA(A.light, 0.85);
    ctx.beginPath(); ctx.moveTo(wcx - wr, h); ctx.lineTo(wcx - wr, wtop + wr); ctx.arc(wcx, wtop + wr, wr, Math.PI, 0); ctx.lineTo(wcx + wr, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = A.frame; ctx.lineWidth = 2.4; ctx.stroke();
    // 서가 블록 실루엣
    ctx.fillStyle = A.shelfDark;
    for (var i = 0; i < 5; i++) ctx.fillRect(i * w / 5, h * 0.55 + (i % 2) * 8, w / 5 - 2, h * 0.45);
    // 골렘
    SPR.drawGolem(ctx, B.id, w * 0.72, h * 0.58, h * 0.24, t, { boss: true, hpRatio: 1 });
    // 어둠 오버레이
    var vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,6,4,0.45)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
    ctx.restore();
  };

  SPR.drawPortrait = function (ctx, who, t, s) {
    s = s || 84;
    var r = s / 2;
    ctx.save();
    ctx.beginPath(); ctx.arc(r, r, r - 1, 0, TAU); ctx.clip();
    // 배경
    var bgc = { liv: ['#F6E3B4', '#D9A45C'], quill: ['#EFE3C8', '#C9A26B'], elder: ['#E4D4F0', '#8A6BB8'],
      wax: ['#FFE3A8', '#D99A3E'], frost: ['#D6F0FA', '#5FA3C4'], volt: ['#B9BFFF', '#3A3F8A'], aurum: ['#FFE9A8', '#A9793B'] }[who] || ['#EFE3C8', '#B08A52'];
    var g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, bgc[0]); g.addColorStop(1, bgc[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    var c = r, cy = r + 2;
    if (who === 'liv') {
      // 사서 리브: 밤색 머리 · 둥근 안경 · 초록 망토
      ctx.fillStyle = '#4F8A5E'; ctx.beginPath(); ctx.ellipse(c, s * 1.02, s * 0.42, s * 0.4, 0, 0, TAU); ctx.fill(); // 망토
      ctx.fillStyle = '#8A4B2A'; ctx.beginPath(); ctx.ellipse(c, s * 0.42, s * 0.3, s * 0.32, 0, 0, TAU); ctx.fill(); // 머리
      ctx.fillStyle = '#F6D7B8'; ctx.beginPath(); ctx.ellipse(c, s * 0.5, s * 0.21, s * 0.24, 0, 0, TAU); ctx.fill(); // 얼굴
      ctx.fillStyle = '#8A4B2A'; ctx.beginPath(); ctx.ellipse(c - s * 0.18, s * 0.42, s * 0.11, s * 0.2, 0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(c + s * 0.18, s * 0.42, s * 0.11, s * 0.2, -0.3, 0, TAU); ctx.fill();
      // 안경
      ctx.strokeStyle = '#3B2A1A'; ctx.lineWidth = s * 0.03;
      ctx.beginPath(); ctx.arc(c - s * 0.085, s * 0.5, s * 0.075, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(c + s * 0.085, s * 0.5, s * 0.075, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(c - s * 0.01, s * 0.5); ctx.lineTo(c + s * 0.01, s * 0.5); ctx.stroke();
      ctx.fillStyle = '#2A1C10';
      ctx.beginPath(); ctx.arc(c - s * 0.085, s * 0.5, s * 0.022, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(c + s * 0.085, s * 0.5, s * 0.022, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#8A4B2A'; ctx.lineWidth = s * 0.025; ctx.beginPath(); ctx.arc(c, s * 0.6, s * 0.06, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else if (who === 'quill') {
      // 말하는 깃펜 퀼
      ctx.save(); ctx.translate(c, cy); ctx.rotate(-0.5 + Math.sin(t * 1.6) * 0.05);
      ctx.fillStyle = '#FFFDF5'; ctx.beginPath(); ctx.ellipse(0, -s * 0.02, s * 0.16, s * 0.34, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#6B5334'; ctx.lineWidth = s * 0.025; ctx.beginPath(); ctx.moveTo(0, s * 0.3); ctx.lineTo(0, -s * 0.34); ctx.stroke();
      ctx.fillStyle = '#2E3A5C'; ctx.beginPath(); ctx.ellipse(0, s * 0.3, s * 0.07, s * 0.11, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2A1C10';
      ctx.beginPath(); ctx.arc(-s * 0.055, -s * 0.08, s * 0.028, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.055, -s * 0.08, s * 0.028, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#2A1C10'; ctx.lineWidth = s * 0.022; ctx.beginPath(); ctx.arc(0, -s * 0.02, s * 0.05, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
      ctx.restore();
    } else if (who === 'elder') {
      // 원로 사서 아르카
      ctx.fillStyle = '#5B3B7A'; ctx.beginPath(); ctx.ellipse(c, s * 1.0, s * 0.42, s * 0.38, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#F0D7BD'; ctx.beginPath(); ctx.ellipse(c, s * 0.48, s * 0.2, s * 0.23, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D9D4CC'; ctx.beginPath(); ctx.ellipse(c, s * 0.66, s * 0.22, s * 0.2, 0, 0, TAU); ctx.fill(); // 수염
      ctx.fillStyle = '#D9D4CC'; ctx.beginPath(); ctx.ellipse(c, s * 0.33, s * 0.24, s * 0.14, 0, Math.PI, TAU); ctx.fill();
      ctx.strokeStyle = '#3B2A1A'; ctx.lineWidth = s * 0.025;
      ctx.beginPath(); ctx.arc(c - s * 0.075, s * 0.47, s * 0.06, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(c + s * 0.075, s * 0.47, s * 0.06, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#2A1C10';
      ctx.beginPath(); ctx.arc(c - s * 0.075, s * 0.47, s * 0.02, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(c + s * 0.075, s * 0.47, s * 0.02, 0, TAU); ctx.fill();
    } else {
      SPR.drawGolem(ctx, who, c, cy + s * 0.02, s * 0.24, t, { boss: true, hpRatio: 1 });
    }
    ctx.restore();
  };

  SPR.hexA = hexA;
  SPR.roundRect = rr;
  SPR.mulberry32 = mulberry32;

  window.SpellSprites = SPR;
  window.GameSprites = SPR;
})();
