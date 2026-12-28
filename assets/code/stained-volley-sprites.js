/* ============================================================================
 *  StainedVolleySprites — 색빛 발리: 스테인드글라스 컵 ULTRA 코드 아트 모듈
 *  (#012 유리 공방 → 아케이드 스파이크 배구 스포츠 액션 × 성벽 브레이커 RPG)
 *
 *  화풍: 한국 민화(오방색 · 한지 질감 · 해학적 호랑이/까치/구름) × 스테인드글라스 빛줄기
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 공용 코드 에셋:
 *   · 선수 단비 + 유리 고양이 두리 / 라이벌 4팀(호랑이 콤비·까치 형제·봉황 쌍둥이·유리 장인)
 *   · 색빛 공(오방색 유리 공) · 스테인드글라스 성벽(파편·빛줄기) · 4개 공방 배경
 *   · 네트·코트·유리 파편·집중선·초상화·공방 창
 *
 *  POINT STUDIO 공용 에셋 — assets/code/stained-volley-sprites.js
 * ========================================================================== */
window.StainedVolleySprites = (function () {
  'use strict';

  var W = 390, H = 800, FLOOR = 545, NET_X = 195, NET_TOP = 412, CEIL = 96, TAU = Math.PI * 2;
  var INK = '#231a1a';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';
  var WALL = { x: 204, y: 88, w: 182, h: 388 };
  var PANE = { x0: 216, y0: 116, w: 158, h: 350 };
  var OBANG = ['#E8483C', '#F2B233', '#2E6FD9', '#FFF3D6', '#2F8F6B'];

  // ---------------------------------------------------------------------------
  //  공용 데이터 — 라이벌 4팀 · 4개 공방 토너먼트 · 장비 4계열 · 기술 도감 12종
  // ---------------------------------------------------------------------------
  var TEAMS = [
    {
      id: 'tiger', name: '호랑이 콤비', short: '호랑이', members: ['깜돌', '범순'], motif: 'tiger',
      palette: ['#E8483C', '#F2B233', '#2E6FD9', '#FFF3D6', '#2F8F6B', '#EA7A32'],
      coat: '#F08A3C', accent: '#E8483C',
      lore: '오방색 마을 광장을 지키는 해학 가득한 호랑이 형제. 힘은 장사지만 발은 느리다.',
      line: '“어흥! 마을 광장 성벽은 우리 호랑이 콤비 꺼야!”'
    },
    {
      id: 'magpie', name: '까치 형제', short: '까치', members: ['때깔', '도당'], motif: 'magpie',
      palette: ['#2E6FD9', '#2F8F6B', '#7FD3C9', '#FFF3D6', '#1F2A44', '#E8483C'],
      coat: '#1F2A44', accent: '#2E6FD9',
      lore: '청자 해안의 소문을 나르는 까치 형제. 날갯짝처럼 빠른 발과 재치로 공을 툭툭 받아 넘긴다.',
      line: '“까악- 소문보다 공이 빠르다니, 한번 받아 보시지!”'
    },
    {
      id: 'phoenix', name: '봉황 쌍둥이', short: '봉황', members: ['봉아', '황아'], motif: 'phoenix',
      palette: ['#E8483C', '#F2B233', '#B23A8C', '#FFF3D6', '#EA7A32', '#6A3FB5'],
      coat: '#D93A3A', accent: '#F2B233',
      lore: '단청 산사의 불꽃을 지키는 봉황 쌍둥이. 높이 날아올라 불꽃 스파이크를 내리꽂는다.',
      line: '“우리는 둘이 함께 날개를 편다. 네 라켓이 불꽃을 견딜 수 있을까?”'
    },
    {
      id: 'master', name: '유리 장인', short: '장인', members: ['백유리'], motif: 'glass',
      palette: ['#6A3FB5', '#2E6FD9', '#F2B233', '#FFF3D6', '#E8483C', '#7FD3C9'],
      coat: '#EDE6FA', accent: '#6A3FB5',
      lore: '색빛 잔을 처음 구운 전설의 유리 장인. 왕실 유리궁의 스무 조각 성벽으로 막내 단비를 시험한다.',
      line: '“정점을 외면하는 스파이크는 통하지 않는다. 와라, 단비야.”'
    }
  ];

  var TOURNAMENTS = [
    { no: '01', id: 't0', name: '오방색 마을', sub: '마을 광장 · 첫 번째 성벽', rival: 0, cols: 4, rows: 3,
      desc: '한지 지붕과 등불이 걸린 마을 광장. 호랑이 콤비가 첫 성벽을 지킨다.',
      diff: '★☆☆☆', diffCfg: { speed: 128, react: 0.30, err: 32, spike: 0.22, dig: 0.55 }, reward: 180 },
    { no: '02', id: 't1', name: '청자 해안', sub: '청자 물결 · 두 번째 성벽', rival: 1, cols: 5, rows: 3,
      desc: '청자빛 파도가 치는 해안. 까치 형제의 발이 유난히 빠르다.',
      diff: '★★☆☆', diffCfg: { speed: 148, react: 0.24, err: 25, spike: 0.32, dig: 0.60 }, reward: 250 },
    { no: '03', id: 't2', name: '단청 산사', sub: '산사 마당 · 세 번째 성벽', rival: 2, cols: 4, rows: 4,
      desc: '단청 처마와 소나무가 우거진 산사. 봉황 쌍둥이가 불꽃 스파이크를 쏟는다.',
      diff: '★★★☆', diffCfg: { speed: 168, react: 0.19, err: 19, spike: 0.42, dig: 0.68 }, reward: 340 },
    { no: '04', id: 't3', name: '왕실 유리궁', sub: '왕실 홀 · 마지막 성벽', rival: 3, cols: 5, rows: 4,
      desc: '황금 기둥과 장미창이 빛나는 왕실 홀. 유리 장인 백유리가 스무 조각 성벽을 지킨다.',
      diff: '★★★★', diffCfg: { speed: 188, react: 0.15, err: 14, spike: 0.52, dig: 0.74 }, reward: 470 }
  ];

  var EQUIP = [
    { id: 'ball', name: '색빛 공', emoji: '🔮', stat: '스파이크·서브 위력',
      desc: '오방색 유리로 구운 공. 스파이크와 서브가 더 무겁게 날아간다.',
      per: '스파이크·서브 위력 +8%', costs: [0, 90, 220, 480, 900], maxLv: 5 },
    { id: 'racket', name: '무지개 라켓', emoji: '🎾', stat: '메테오 판정 · 스파이크 사거리',
      desc: '유리 조각을 이어 만든 라켓. 정점 판정이 넓어지고 손이 더 뻗는다.',
      per: '스파이크 사거리 +4 · 메테오 판정 +10%', costs: [0, 110, 260, 560, 1040], maxLv: 5 },
    { id: 'shoes', name: '구름 신발', emoji: '👟', stat: '이동속도 · 점프력 · 디그',
      desc: '한지 구름을 깐 유리 신발. 발이 가볍고 점프와 디그가 길어진다.',
      per: '이동속도 +5.5% · 점프 +4% · 디그 사거리 +3', costs: [0, 80, 200, 440, 820], maxLv: 5 },
    { id: 'glove', name: '한지 장갑', emoji: '🧤', stat: '리시브 범위 · 게이지 획득',
      desc: '닥나무 한지로 짠 장갑. 리시브가 넓어지고 색빛 게이지가 빨리 찬다.',
      per: '리시브 범위 +3.5 · 게이지 획득 +12%', costs: [0, 85, 210, 460, 860], maxLv: 5 }
  ];

  var CODEX = [
    { id: 'meteor', name: '메테오 스파이크', emoji: '☄️', cond: { stat: 'meteors', n: 1 }, condText: '메테오 스파이크 1회 명중',
      desc: '점프 정점에서 내리꽂는 불꽃 스파이크. 50ms 히트스톱과 함께 성벽을 가른다.', bonus: '스파이크 위력 +8%', bonusKey: 'spikePow', val: 0.08 },
    { id: 'rainbow', name: '무지개 서브', emoji: '🌈', cond: { stat: 'rainbow', n: 1 }, condText: '색빛 필살 서브 1회 성공',
      desc: '색빛 게이지 100%에서 터지는 무지개 필살 서브.', bonus: '서브 위력 +12%', bonusKey: 'servePow', val: 0.12 },
    { id: 'dig', name: '달빛 디그', emoji: '🌙', cond: { stat: 'digs', n: 10 }, condText: '슬라이딩 디그 누적 10회',
      desc: '미끄러지듯 낮은 공을 건져 올리는 수비 기술.', bonus: '디그 쿨다운 -15%', bonusKey: 'digCd', val: -0.15 },
    { id: 'rally', name: '불꽃 랠리', emoji: '🔥', cond: { stat: 'maxRally', n: 8 }, condText: '한 랠리에서 8번 이상 주고받기',
      desc: '공이 식지 않는 뜨거운 랠리의 증표.', bonus: '게이지 획득 +15%', bonusKey: 'gaugeMul', val: 0.15 },
    { id: 'touch', name: '바람 터치', emoji: '🍃', cond: { stat: 'touches', n: 60 }, condText: '터치·스파이크 누적 60회',
      desc: '바람처럼 가벼운 손끝 리시브.', bonus: '리시브 범위 +5', bonusKey: 'bumpReach', val: 5 },
    { id: 'wall', name: '성벽 격파자', emoji: '💥', cond: { stat: 'wallBreaks', n: 1 }, condText: '성벽 완전 격파 1회',
      desc: '스테인드글라스 성벽을 산산조각낸 자.', bonus: '유리구슬 획득 +10%', bonusKey: 'goldMul', val: 0.10 },
    { id: 'perfect', name: '무결점 세트', emoji: '✨', cond: { stat: 'perfectWins', n: 1 }, condText: '실점 0으로 경기 승리',
      desc: '단 한 점도 내주지 않은 완벽한 경기.', bonus: '이동속도 +5%', bonusKey: 'speed', val: 0.05 },
    { id: 'c1', name: '제1공방 챔피언', emoji: '🏅', cond: { clear: 0 }, condText: '오방색 마을 우승',
      desc: '호랑이 콤비를 꺾고 첫 성벽을 밝혔다.', bonus: '점프력 +5%', bonusKey: 'jump', val: 0.05 },
    { id: 'c2', name: '청자 해안 챔피언', emoji: '🏄', cond: { clear: 1 }, condText: '청자 해안 우승',
      desc: '까치 형제의 바람을 가르고 우승했다.', bonus: '유리구슬 획득 +10%', bonusKey: 'goldMul', val: 0.10 },
    { id: 'c3', name: '단청 산사 챔피언', emoji: '🏔️', cond: { clear: 2 }, condText: '단청 산사 우승',
      desc: '봉황 쌍둥이의 불꽃을 넘어 우승했다.', bonus: '스파이크 위력 +8%', bonusKey: 'spikePow', val: 0.08 },
    { id: 'c4', name: '왕실 유리궁 챔피언', emoji: '👑', cond: { clear: 3 }, condText: '왕실 유리궁 우승',
      desc: '유리 장인을 이기고 색빛 잔을 되찾았다.', bonus: '메테오 판정 +15%', bonusKey: 'meteorWin', val: 0.15 },
    { id: 'world', name: '월드 챔피언', emoji: '🌍', cond: { endless: 1 }, condText: '월드 챔피언 무한 1승',
      desc: '세계 각지의 유리 공방을 맞아 싸우는 무한 도전.', bonus: '모든 능력 +5%', bonusKey: 'all', val: 0.05 }
  ];

  // ---------------------------------------------------------------------------
  //  드로잉 기본기
  // ---------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mod(v, m) { return ((v % m) + m) % m; }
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
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU); c.closePath(); }
  function poly(c, pts) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i) c.lineTo(pts[i][0], pts[i][1]); else c.moveTo(pts[i][0], pts[i][1]); }
    c.closePath();
  }
  function ink(c, w, col) { c.strokeStyle = col || INK; c.lineWidth = w == null ? 3 : w; c.lineJoin = 'round'; c.lineCap = 'round'; }
  function inkFill(c, fill, w, icol) { c.fillStyle = fill; c.fill(); ink(c, w, icol); c.stroke(); }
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
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hexA(col, a == null ? 0.55 : a)); g.addColorStop(1, hexA(col, 0));
    c.fillStyle = g; circ(c, x, y, r); c.fill();
  }
  function lg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function archPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x, y + h); c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + w / 2, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h); c.closePath();
  }
  function hanji(c, x, y, w, h, seed) {
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    var s = seed || 1;
    for (var i = 0; i < 90; i++) {
      var px = x + rng(i * 1.31 + s) * w, py = y + rng(i * 2.77 + s * 3.1) * h;
      var l = 6 + rng(i * 3.17 + s) * 22, a = rng(i * 4.93 + s) * Math.PI;
      c.strokeStyle = i % 3 === 0 ? 'rgba(150,108,60,.16)' : 'rgba(255,255,255,.34)';
      c.lineWidth = 1;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); c.stroke();
    }
    for (var j = 0; j < 40; j++) {
      c.fillStyle = 'rgba(120,80,40,.10)';
      circ(c, x + rng(j * 7.3 + s) * w, y + rng(j * 9.1 + s) * h, 0.8 + rng(j * 5.3 + s) * 1.4); c.fill();
    }
    c.restore();
  }

  // 민화 구름 — 둥근 소용돌이 구름
  function cloud(c, x, y, s, col, ln) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath();
    c.moveTo(-42, 9); c.bezierCurveTo(-52, -10, -28, -22, -13, -12);
    c.bezierCurveTo(-9, -33, 21, -35, 25, -12);
    c.bezierCurveTo(43, -19, 54, 2, 37, 10);
    c.bezierCurveTo(20, 17, -30, 17, -42, 9); c.closePath();
    c.fillStyle = col || '#FFF7E4'; c.fill(); ink(c, ln == null ? 2.4 : ln, '#8a6a4a'); c.stroke();
    c.lineWidth = 1.8; c.strokeStyle = 'rgba(160,110,70,.75)';
    c.beginPath(); c.arc(-11, -1, 8, 0.4, 5.5); c.stroke();
    c.beginPath(); c.arc(11, -1, 7, 3.4, 8.5); c.stroke();
    c.restore();
  }

  function rainbow(c, cx, cy, r1, r0, a0, a1, alpha) {
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#6A3FB5'];
    c.save(); c.globalAlpha = alpha == null ? 0.6 : alpha; c.lineCap = 'butt';
    for (var i = 0; i < cols.length; i++) {
      var r = r1 - (r1 - r0) * (i / cols.length);
      c.strokeStyle = cols[i]; c.lineWidth = (r1 - r0) / cols.length - 1.5;
      c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    }
    c.restore();
  }

  function sunDisc(c, x, y, r, col, halo) {
    glow(c, x, y, r * 2.7, col || '#F26B3A', 0.35);
    c.fillStyle = col || '#E8483C'; circ(c, x, y, r); c.fill(); ink(c, 3); c.stroke();
    c.fillStyle = 'rgba(255,240,190,.38)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.42); c.fill();
    if (halo) { c.strokeStyle = hexA(halo, 0.55); c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r + 8, 0, TAU); c.stroke(); }
  }

  // 우리 처마가 있는 한옥
  function hanok(c, x, y, w, h) {
    // wall
    c.fillStyle = '#F7E9CB'; c.fillRect(x + 6, y, w - 12, h);
    c.strokeStyle = INK; c.lineWidth = 2.6; c.strokeRect(x + 6, y, w - 12, h);
    // wooden pillars
    c.fillStyle = '#9A5B33';
    c.fillRect(x + 6, y, 8, h); c.fillRect(x + w - 14, y, 8, h); c.fillRect(x + w / 2 - 4, y + 14, 8, h - 14);
    c.strokeStyle = INK; c.lineWidth = 1.8;
    c.strokeRect(x + 6, y, 8, h); c.strokeRect(x + w - 14, y, 8, h);
    // door / window
    c.fillStyle = '#CDEAF2'; c.fillRect(x + w / 2 - 30, y + 22, 52, h - 22);
    c.strokeRect(x + w / 2 - 30, y + 22, 52, h - 22);
    c.beginPath(); c.moveTo(x + w / 2 - 4, y + 22); c.lineTo(x + w / 2 - 4, y + h); c.stroke();
    c.beginPath(); c.moveTo(x + w / 2 - 30, y + 22 + (h - 22) / 2); c.lineTo(x + w / 2 + 22, y + 22 + (h - 22) / 2); c.stroke();
    // dancheong eave band
    var ey = y - 16;
    c.fillStyle = '#1F6E63'; c.fillRect(x - 10, ey, w + 20, 16);
    c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(x - 10, ey, w + 20, 16);
    for (var i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? '#F2B233' : '#E8483C';
      c.fillRect(x - 4 + i * (w + 8) / 7, ey + 3, (w + 8) / 14, 10);
    }
    // curved tile roof
    c.beginPath();
    c.moveTo(x - 26, ey + 2); c.quadraticCurveTo(x - 12, ey - 34, x + w * 0.2, ey - 38);
    c.lineTo(x + w * 0.8, ey - 38); c.quadraticCurveTo(x + w + 12, ey - 34, x + w + 26, ey + 2);
    c.closePath();
    c.fillStyle = '#2B3448'; c.fill(); ink(c, 3); c.stroke();
    // roof tile ridges
    c.strokeStyle = 'rgba(255,246,224,.32)'; c.lineWidth = 1.8;
    for (var k = 1; k < 7; k++) {
      var rx = x - 16 + k * (w + 32) / 7;
      c.beginPath(); c.moveTo(rx, ey - 4); c.quadraticCurveTo(rx + 2, ey - 24, rx + 6, ey - 36); c.stroke();
    }
  }

  function mountain(c, baseY, h, col, seed) {
    c.beginPath(); c.moveTo(-20, baseY + 60);
    var n = 7;
    for (var i = 0; i <= n; i++) {
      var x = -20 + i * (W + 40) / n;
      var y = baseY - (i % 2 ? h * (0.62 + rng(i + seed * 7) * 0.38) : h * 0.18 * rng(i * 2 + seed));
      c.lineTo(x, y);
    }
    c.lineTo(W + 20, baseY + 60); c.closePath();
    c.fillStyle = col; c.fill(); ink(c, 2.2, 'rgba(35,26,26,.55)'); c.stroke();
  }

  function waveScales(c, y0, y1, col, alpha) {
    var rows = Math.ceil((y1 - y0) / 16), step = 22;
    c.save(); c.globalAlpha = alpha == null ? 0.4 : alpha; c.strokeStyle = col; c.lineWidth = 2;
    for (var r = 0; r < rows; r++) {
      var y = y0 + r * 16;
      for (var x = (r % 2 ? step / 2 : 0) - step; x < W + step; x += step) {
        c.beginPath(); c.arc(x, y, step / 2, 0.15, Math.PI - 0.15); c.stroke();
      }
    }
    c.restore();
  }

  function boat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(0, 16, 30, 0); c.lineTo(22, 0); c.lineTo(-22, 0); c.closePath();
    c.fillStyle = '#8A4B2A'; c.fill(); ink(c, 2.4); c.stroke();
    c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -38); c.lineTo(24, -8); c.closePath();
    c.fillStyle = '#FFF3D6'; c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-2, -4); c.lineTo(-2, -30); c.lineTo(-18, -8); c.closePath(); c.fillStyle = '#F2B233'; c.fill(); c.stroke();
    c.restore();
  }

  function pine(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = '#5A3A22'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-4, -20, 2, -36); c.stroke();
    c.fillStyle = col || '#1F5B4A';
    var pads = [[-14, -34, 15, 8], [14, -30, 16, 8], [0, -48, 20, 10], [2, -62, 14, 8]];
    for (var i = 0; i < pads.length; i++) { ell(c, pads[i][0], pads[i][1], pads[i][2], pads[i][3]); c.fill(); ink(c, 2); c.stroke(); }
    c.restore();
  }

  function temple(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // stairs
    c.fillStyle = '#CDB892';
    for (var i = 0; i < 3; i++) { c.fillRect(-56 + i * 6, -i * 8, 112 - i * 12, 9); }
    c.strokeStyle = INK; c.lineWidth = 2; for (i = 0; i < 3; i++) c.strokeRect(-56 + i * 6, -i * 8, 112 - i * 12, 9);
    // pillars
    c.fillStyle = '#B23A32'; c.fillRect(-40, -72, 9, 54); c.fillRect(31, -72, 9, 54); c.fillRect(-5, -72, 9, 54);
    c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-40, -72, 9, 54); c.strokeRect(31, -72, 9, 54); c.strokeRect(-5, -72, 9, 54);
    // wall
    c.fillStyle = '#EAD9B4'; c.fillRect(-32, -66, 64, 44); c.strokeRect(-32, -66, 64, 44);
    // dancheong band
    c.fillStyle = '#1F6E63'; c.fillRect(-48, -86, 96, 14); c.strokeRect(-48, -86, 96, 14);
    for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#F2B233' : '#E8483C'; c.fillRect(-44 + i * 15, -83, 9, 8); }
    // roof curves
    c.beginPath(); c.moveTo(-72, -84); c.quadraticCurveTo(-46, -112, -20, -112); c.lineTo(20, -112);
    c.quadraticCurveTo(46, -112, 72, -84); c.closePath();
    c.fillStyle = '#2B3448'; c.fill(); ink(c, 3); c.stroke();
    c.strokeStyle = 'rgba(255,246,224,.35)'; c.lineWidth = 2;
    for (i = 0; i < 6; i++) { var rx = -52 + i * 21; c.beginPath(); c.moveTo(rx, -86); c.quadraticCurveTo(rx + 6, -100, rx + 10, -110); c.stroke(); }
    c.restore();
  }

  function crane(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = col || '#FFF8E6'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-6, -12, 0, -2); c.quadraticCurveTo(8, -12, 18, -1); c.stroke();
    c.fillStyle = col || '#FFF8E6'; circ(c, 0, 1, 3.4); c.fill();
    c.restore();
  }

  function blossom(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    for (var i = 0; i < 5; i++) {
      var a = i * TAU / 5 - Math.PI / 2;
      c.fillStyle = col || '#F27A8A'; ell(c, Math.cos(a) * 9, Math.sin(a) * 9, 7.5, 5.5); c.fill(); ink(c, 1.6); c.stroke();
    }
    c.fillStyle = '#F2B233'; circ(c, 0, 0, 4); c.fill(); ink(c, 1.4); c.stroke();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  배경 4종 (정적 레이어 — 2× 오프스크린 캐시)
  // ---------------------------------------------------------------------------
  function bgVillage(c) {
    c.fillStyle = lg(c, 0, 0, 0, 545, [[0, '#FCEBC2'], [0.5, '#F8D89C'], [1, '#F2BC7C']]);
    c.fillRect(0, 0, W, H);
    hanji(c, 0, 0, W, 545, 1);
    rainbow(c, 196, 430, 330, 300, Math.PI * 1.1, Math.PI * 1.9, 0.55);
    sunDisc(c, 78, 150, 42, '#E8483C', '#F2B233');
    cloud(c, 296, 170, 1.0, '#FFF7E4');
    cloud(c, 172, 92, 0.74, '#FFF3DA');
    cloud(c, 28, 268, 0.68, '#FFF7E4');
    mountain(c, 372, 150, '#8FB3CE', 1);
    mountain(c, 396, 100, '#5C8FBD', 4);
    // green hills
    c.beginPath(); c.moveTo(-10, 410); c.bezierCurveTo(70, 356, 150, 380, 220, 402);
    c.bezierCurveTo(290, 424, 340, 366, 400, 390); c.lineTo(400, 545); c.lineTo(-10, 545); c.closePath();
    c.fillStyle = '#3E9B76'; c.fill(); ink(c, 3, 'rgba(35,26,26,.6)'); c.stroke();
    // village hanok
    hanok(c, 12, 400, 104, 88);
    hanok(c, 252, 420, 112, 70);
    hanok(c, 126, 436, 84, 58);
    // lantern string
    c.strokeStyle = '#6B4A2E'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 86); c.quadraticCurveTo(W / 2, 112, W, 78); c.stroke();
    var lcols = ['#E8483C', '#F2B233', '#2E6FD9', '#2F8F6B', '#E8483C'];
    for (var i = 0; i < 5; i++) {
      var lx = 34 + i * 80, ly = 96 + Math.sin(i * 1.1) * 5;
      c.strokeStyle = '#6B4A2E'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(lx, ly - 8); c.lineTo(lx, ly); c.stroke();
      ell(c, lx, ly + 8, 8, 9.5); c.fillStyle = lcols[i]; c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = 'rgba(255,245,200,.5)'; ell(c, lx - 2, ly + 5, 2.5, 3.5); c.fill();
    }
    blossom(c, 22, 506, 1.05); blossom(c, 186, 508, 0.85); blossom(c, 168, 486, 0.62, '#FFF3D6');
    // base below floor
    c.fillStyle = '#E4C58F'; c.fillRect(0, 545, W, 255);
    hanji(c, 0, 545, W, 255, 7);
  }

  function bgCoast(c) {
    c.fillStyle = lg(c, 0, 0, 0, 360, [[0, '#E3F3EA'], [0.55, '#C4E6DE'], [1, '#9AD6CB']]);
    c.fillRect(0, 0, W, H);
    hanji(c, 0, 0, W, 360, 11);
    glow(c, 300, 140, 110, '#FFF3C4', 0.55);
    sunDisc(c, 300, 140, 30, '#FFF0B8', '#F2B233');
    cloud(c, 84, 108, 0.8, '#FFFFFF');
    cloud(c, 220, 78, 0.62, '#F7FFFB');
    cloud(c, 356, 196, 0.66, '#FFFFFF');
    mountain(c, 352, 96, '#6FA8A0', 3);
    mountain(c, 366, 54, '#4E8E8A', 6);
    // celadon sea
    c.fillStyle = lg(c, 0, 352, 0, 545, [[0, '#57B2A6'], [0.5, '#2C8F8A'], [1, '#1C6E70']]);
    c.fillRect(0, 352, W, 193);
    waveScales(c, 360, 545, '#D6F5EE', 0.34);
    // horizon shimmer
    c.fillStyle = 'rgba(255,246,214,.35)'; c.fillRect(0, 352, W, 4);
    boat(c, 72, 372, 0.95); boat(c, 322, 388, 0.72);
    // gulls
    crane(c, 146, 210, 0.8, '#21505A'); crane(c, 186, 188, 0.62, '#21505A'); crane(c, 64, 176, 0.55, '#21505A');
    // celadon glass rocks at left
    c.fillStyle = '#7FD3C9';
    poly(c, [[-8, 545], [6, 452], [34, 470], [52, 430], [80, 478], [104, 508], [112, 545]]);
    c.fill(); ink(c, 3); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; poly(c, [[10, 470], [30, 482], [20, 520], [2, 512]]); c.fill();
    // base below floor
    c.fillStyle = '#D8C79A'; c.fillRect(0, 545, W, 255);
    hanji(c, 0, 545, W, 255, 13);
  }

  function bgTemple(c) {
    c.fillStyle = lg(c, 0, 0, 0, 470, [[0, '#191B4E'], [0.38, '#4B2A6C'], [0.68, '#B0443C'], [0.9, '#EC8A3C'], [1, '#F6B85C']]);
    c.fillRect(0, 0, W, H);
    hanji(c, 0, 0, W, 470, 17);
    // stars
    for (var i = 0; i < 46; i++) {
      var sx = rng(i * 2.3) * W, sy = rng(i * 4.1 + 2) * 250;
      c.fillStyle = 'rgba(255,240,200,' + (0.25 + rng(i * 6.7) * 0.6) + ')';
      circ(c, sx, sy, 0.7 + rng(i * 5.1) * 1.2); c.fill();
    }
    // moon
    glow(c, 86, 132, 96, '#FFF2C4', 0.42);
    c.fillStyle = '#FFF2C4'; circ(c, 86, 132, 30); c.fill(); ink(c, 2.6, '#B78A4B'); c.stroke();
    c.fillStyle = 'rgba(230,190,120,.4)'; circ(c, 96, 124, 6); c.fill(); circ(c, 76, 140, 4); c.fill();
    cloud(c, 262, 150, 0.86, '#F6D8B0'); cloud(c, 344, 82, 0.6, '#EEC79B');
    mountain(c, 420, 210, '#3A2B62', 2);
    mountain(c, 452, 150, '#2A2148', 5);
    mountain(c, 486, 96, '#191532', 8);
    // pines on ridge
    pine(c, 24, 492, 1.0); pine(c, 178, 500, 0.85); pine(c, 320, 470, 0.8);
    // temple on the hill
    temple(c, 118, 512, 0.94);
    // cranes
    crane(c, 288, 220, 1.0, '#FFF8E6'); crane(c, 322, 248, 0.72, '#FFF8E6'); crane(c, 250, 252, 0.6, '#FFF8E6');
    c.fillStyle = '#16132C'; c.fillRect(0, 545, W, 255);
    hanji(c, 0, 545, W, 255, 19);
  }

  function bgPalace(c) {
    c.fillStyle = lg(c, 0, 0, 0, 470, [[0, '#161042'], [0.45, '#2A1C60'], [0.85, '#4A2A7C'], [1, '#6B3F96']]);
    c.fillRect(0, 0, W, H);
    hanji(c, 0, 0, W, 470, 23);
    for (var i = 0; i < 60; i++) {
      var sx = rng(i * 2.9) * W, sy = rng(i * 4.7 + 1) * 430;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(i * 1.7));
      c.fillStyle = 'rgba(255,236,170,' + (0.2 + rng(i * 5.3) * 0.5) + ')';
      star(c, sx, sy, 2.2 * tw + 0.6, 0.7, 4, i); c.fill();
    }
    // giant rose window aura behind the wall
    glow(c, 296, 190, 200, '#8A6BFF', 0.3);
    glow(c, 296, 190, 120, '#FFD86B', 0.35);
    // palace pillars (left and far edges)
    for (var p = 0; p < 2; p++) {
      var px = p === 0 ? 4 : 40;
      c.fillStyle = lg(c, px, 0, px + 26, 0, [[0, '#F2D27C'], [0.5, '#FFF0B8'], [1, '#C79A3C']]);
      c.fillRect(px, 150, 26, 400); ink(c, 2.6); c.strokeRect(px, 150, 26, 400);
      c.fillStyle = '#2A1C60';
      for (var q = 0; q < 8; q++) { c.beginPath(); c.moveTo(px + 3, 172 + q * 46); c.quadraticCurveTo(px + 13, 186 + q * 46, px + 23, 172 + q * 46); c.lineWidth = 2; c.strokeStyle = 'rgba(120,80,20,.5)'; c.stroke(); }
      c.fillStyle = '#F2B233'; c.fillRect(px - 6, 136, 38, 16); ink(c, 2.4); c.strokeRect(px - 6, 136, 38, 16);
    }
    // hanging obangsaek banners on the left
    for (var b = 0; b < 2; b++) {
      var bx = 86 + b * 44;
      c.strokeStyle = '#F2B233'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(bx + 12, 150); c.lineTo(bx + 12, 170); c.stroke();
      for (var k = 0; k < 5; k++) { c.fillStyle = OBANG[k]; c.fillRect(bx, 170 + k * 16, 24, 16); }
      c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(bx, 170, 24, 80);
      poly(c, [[bx, 250], [bx + 12, 264], [bx + 24, 250]]); c.fillStyle = '#F2B233'; c.fill(); c.stroke();
    }
    // golden lanterns
    for (var l = 0; l < 3; l++) {
      var lx = 30 + l * 168, ly = 96 + (l % 2) * 14;
      glow(c, lx, ly + 16, 28, '#FFD86B', 0.35);
      c.fillStyle = '#FFD86B'; ell(c, lx, ly + 12, 8, 10); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#E8483C'; c.fillRect(lx - 5, ly, 10, 3); c.fillRect(lx - 5, ly + 21, 10, 3);
    }
    // floating glass orbs
    var orbs = [[120, 330, 9, '#7FD3C9'], [168, 260, 6, '#F2B233'], [58, 392, 7, '#E8483C'], [190, 420, 5, '#6A3FB5']];
    for (var o = 0; o < orbs.length; o++) {
      glow(c, orbs[o][0], orbs[o][1], orbs[o][2] * 2.6, orbs[o][3], 0.35);
      c.fillStyle = orbs[o][3]; circ(c, orbs[o][0], orbs[o][1], orbs[o][2]); c.fill(); ink(c, 1.8); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.65)'; circ(c, orbs[o][0] - orbs[o][2] * 0.3, orbs[o][1] - orbs[o][2] * 0.3, orbs[o][2] * 0.28); c.fill();
    }
    c.fillStyle = '#1B1440'; c.fillRect(0, 545, W, 255);
    hanji(c, 0, 545, W, 255, 29);
  }

  var bgCache = {};
  function getBg(tier) {
    tier = mod(tier | 0, 4);
    if (bgCache[tier]) return bgCache[tier];
    var cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
    var g = cv.getContext('2d'); g.scale(2, 2);
    if (tier === 0) bgVillage(g);
    else if (tier === 1) bgCoast(g);
    else if (tier === 2) bgTemple(g);
    else bgPalace(g);
    bgCache[tier] = cv;
    return cv;
  }

  // 빛줄기 + 부유하는 유리 가루 (동적 레이어)
  function drawRays(c, t, tier) {
    var cols = tier === 2 ? ['#FFE9A8', '#FFB46B'] : (tier === 3 ? ['#C9B6FF', '#FFE9A8'] : (tier === 1 ? ['#D8FFF4', '#FFF6C4'] : ['#FFF3C0', '#FFD08A']));
    c.save();
    c.globalCompositeOperation = 'lighter';
    var cx = 300, cy = 20;
    for (var i = 0; i < 5; i++) {
      var a = 0.55 + i * 0.16 + Math.sin(t * 0.35 + i * 1.7) * 0.05;
      var sp = 0.055;
      var x1 = cx + Math.cos(a - sp) * 620, y1 = cy + Math.sin(a - sp) * 620;
      var x2 = cx + Math.cos(a + sp) * 620, y2 = cy + Math.sin(a + sp) * 620;
      var grad = c.createLinearGradient(cx, cy, (x1 + x2) / 2, (y1 + y2) / 2);
      grad.addColorStop(0, hexA(cols[i % 2], 0.22 + 0.05 * Math.sin(t * 0.9 + i)));
      grad.addColorStop(1, hexA(cols[i % 2], 0));
      c.fillStyle = grad;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(x1, y1); c.lineTo(x2, y2); c.closePath(); c.fill();
    }
    c.restore();
    // motes
    c.save();
    for (var m = 0; m < 16; m++) {
      var mx = mod(rng(m * 3.1) * W + Math.sin(t * 0.6 + m) * 14, W);
      var my = mod(rng(m * 7.7 + 3) * 520 + t * (8 + rng(m * 2.2) * 12), 520) + 10;
      var al = 0.25 + 0.45 * Math.abs(Math.sin(t * 1.4 + m * 2.1));
      c.fillStyle = hexA(OBANG[m % 5], al);
      circ(c, mx, my, 1.2 + rng(m * 4.4) * 1.6); c.fill();
    }
    c.restore();
  }
  // ---------------------------------------------------------------------------
  //  스테인드글라스 성벽 · 유리 파편
  // ---------------------------------------------------------------------------
  function shade(hex, amt) {
    var h = String(hex || '#888888').slice(1);
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var n = parseInt(h, 16) || 0, r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
  }

  function makePanes(cols, rows, teamIdx) {
    var team = TEAMS[teamIdx || 0], panes = [];
    for (var r = 0; r < rows; r++) {
      for (var cc = 0; cc < cols; cc++) {
        var ci = (cc * 3 + r * 5 + cc * r + 1) % team.palette.length;
        panes.push({ col: cc, row: r, color: team.palette[ci], alive: true });
      }
    }
    return panes;
  }
  function paneCenter(col, row, cols, rows) {
    return { x: PANE.x0 + (col + 0.5) * PANE.w / cols, y: PANE.y0 + (row + 0.5) * PANE.h / rows };
  }

  function drawMotif(c, motif, x, y, r, idx) {
    c.save(); c.translate(x, y);
    var light = 'rgba(255,250,230,.62)', dark = 'rgba(40,26,30,.5)';
    if (motif === 'tiger') {
      c.strokeStyle = dark; c.lineWidth = Math.max(2.2, r * 0.3); c.lineCap = 'round';
      for (var i = -1; i <= 1; i++) {
        c.beginPath(); c.moveTo(-r * 0.8, i * r * 0.5 - r * 0.15);
        c.quadraticCurveTo(0, i * r * 0.5 + r * 0.32, r * 0.8, i * r * 0.5 - r * 0.15); c.stroke();
      }
      c.strokeStyle = light; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-r * 0.7, -r * 0.95); c.quadraticCurveTo(0, -r * 0.55, r * 0.7, -r * 0.95); c.stroke();
    } else if (motif === 'magpie') {
      c.fillStyle = light; c.beginPath(); c.moveTo(-r * 0.85, r * 0.5); c.quadraticCurveTo(-r * 0.3, -r * 0.9, r * 0.7, -r * 0.55);
      c.quadraticCurveTo(r * 0.2, r * 0.1, -r * 0.2, r * 0.75); c.closePath(); c.fill();
      c.strokeStyle = dark; c.lineWidth = 2; c.beginPath(); c.moveTo(-r * 0.85, r * 0.5); c.lineTo(r * 0.62, -r * 0.5); c.stroke();
      for (var k = 1; k <= 3; k++) { c.beginPath(); c.moveTo(-r * 0.4 + k * r * 0.22, r * 0.2 - k * r * 0.18); c.lineTo(r * 0.05 + k * r * 0.16, r * 0.42 - k * r * 0.16); c.stroke(); }
    } else if (motif === 'phoenix') {
      c.fillStyle = light;
      c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(r * 0.8, -r * 0.1, r * 0.25, r * 0.9);
      c.quadraticCurveTo(0, r * 0.4, -r * 0.25, r * 0.9); c.quadraticCurveTo(-r * 0.8, -r * 0.1, 0, -r); c.closePath(); c.fill();
      c.strokeStyle = dark; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.moveTo(0, -r * 0.8); c.quadraticCurveTo(r * 0.15, 0, 0, r * 0.6); c.stroke();
    } else {
      // glass flower (stained rose)
      c.fillStyle = light;
      for (var p = 0; p < 4; p++) {
        var a = p * Math.PI / 2 + (idx % 2) * Math.PI / 4;
        c.beginPath(); c.ellipse(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.42, r * 0.24, a, 0, TAU); c.fill();
      }
      circ(c, 0, 0, r * 0.28); c.fillStyle = 'rgba(255,220,120,.85)'; c.fill();
      c.strokeStyle = dark; c.lineWidth = 1.8; circ(c, 0, 0, r * 0.28); c.stroke();
    }
    c.restore();
  }

  function drawGlassPane(c, x, y, w, h, col, motif, t, idx) {
    c.fillStyle = lg(c, x, y, x + w, y + h, [[0, shade(col, 0.42)], [0.5, col], [1, shade(col, -0.38)]]);
    rr(c, x, y, w, h, 4); c.fill();
    drawMotif(c, motif, x + w / 2, y + h / 2, Math.min(w, h) * 0.36, idx);
    // inner bevel
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.6; rr(c, x + 2.2, y + 2.2, w - 4.4, h - 4.4, 3); c.stroke();
    // shimmering sheen
    var sh = 0.08 + 0.14 * (0.5 + 0.5 * Math.sin(t * 1.2 + idx * 1.7));
    c.fillStyle = 'rgba(255,255,255,' + sh + ')';
    c.beginPath(); c.moveTo(x + w * 0.08, y + h); c.lineTo(x + w * 0.52, y); c.lineTo(x + w * 0.76, y); c.lineTo(x + w * 0.32, y + h); c.closePath(); c.fill();
  }

  function drawBrokenPane(c, x, y, w, h, col, t, idx) {
    c.fillStyle = '#150F1C'; c.fillRect(x, y, w, h);
    // 남은 유리 파편 (모서리)
    c.fillStyle = shade(col, 0.1);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.42, y); c.lineTo(x + w * 0.16, y + h * 0.34); c.lineTo(x, y + h * 0.2); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + w, y + h); c.lineTo(x + w * 0.55, y + h); c.lineTo(x + w * 0.82, y + h * 0.62); c.lineTo(x + w, y + h * 0.74); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w, y + h * 0.3); c.lineTo(x + w * 0.74, y + h * 0.12); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.4; c.strokeRect(x + 0.7, y + 0.7, w - 1.4, h - 1.4);
    // 빛줄기 (뚫린 구멍으로 스며드는 빛)
    var a = 0.2 + 0.08 * Math.sin(t * 2 + idx);
    var g = c.createLinearGradient(x + w * 0.5, y + h * 0.5, x + w * 0.1, y + h * 1.9);
    g.addColorStop(0, 'rgba(255,244,200,' + a + ')'); g.addColorStop(1, 'rgba(255,244,200,0)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(x + w * 0.2, y + h * 0.1); c.lineTo(x + w * 0.8, y + h * 0.5); c.lineTo(x - w * 0.5, y + h * 1.9); c.lineTo(x - w * 1.4, y + h * 1.4); c.closePath(); c.fill();
    // 유리 가루
    for (var k = 0; k < 3; k++) {
      var mx = x + w * (0.3 + rng(idx * 3.7 + k) * 0.5), my = y + mod(t * (10 + k * 4) + rng(idx + k) * h, h);
      c.fillStyle = hexA(col, 0.6); circ(c, mx, my, 1.4); c.fill();
    }
  }

  function drawWall(c, wall, tier, t) {
    var x = WALL.x, y = WALL.y, w = WALL.w, h = WALL.h;
    var teamIdx = (wall && wall.teamIdx != null) ? wall.teamIdx : (TOURNAMENTS[tier] ? TOURNAMENTS[tier].rival : 3);
    var team = TEAMS[teamIdx];
    var cols = wall ? wall.cols : 4, rows = wall ? wall.rows : 3;
    var panes = wall ? wall.panes : makePanes(cols, rows, teamIdx);
    glow(c, x + w / 2, y + h / 2, 210, team.palette[0], 0.2);

    // outer frame
    archPath(c, x, y, w, h, 82);
    c.fillStyle = '#2B1D22'; c.fill();
    ink(c, 4.5, '#140d10'); c.stroke();
    archPath(c, x + 5.5, y + 5.5, w - 11, h - 11, 77);
    c.strokeStyle = '#E8B84B'; c.lineWidth = 4.5; c.stroke();
    archPath(c, x + 11, y + 11, w - 22, h - 22, 72);
    c.strokeStyle = 'rgba(255,238,170,.5)'; c.lineWidth = 1.5; c.stroke();

    // glass area
    c.save();
    archPath(c, x + 12, y + 12, w - 24, h - 24, 71); c.clip();
    c.fillStyle = '#140E1B'; c.fillRect(x, y, w, h);
    var cw = PANE.w / cols, ch = PANE.h / rows;
    for (var i = 0; i < panes.length; i++) {
      var pn = panes[i];
      var px = PANE.x0 + pn.col * cw, py = PANE.y0 + pn.row * ch;
      if (pn.alive) drawGlassPane(c, px + 1.5, py + 1.5, cw - 3, ch - 3, pn.color, team.motif, t, i);
      else drawBrokenPane(c, px + 1.5, py + 1.5, cw - 3, ch - 3, pn.color, t, i);
    }
    // lead came grid
    c.strokeStyle = '#1a1218'; c.lineWidth = 3.4; c.lineCap = 'butt';
    for (var gx = 1; gx < cols; gx++) { c.beginPath(); c.moveTo(PANE.x0 + gx * cw, y); c.lineTo(PANE.x0 + gx * cw, y + h); c.stroke(); }
    for (var gy = 1; gy < rows; gy++) { c.beginPath(); c.moveTo(x, PANE.y0 + gy * ch); c.lineTo(x + w, PANE.y0 + gy * ch); c.stroke(); }
    c.strokeStyle = '#1a1218'; c.lineWidth = 4; c.strokeRect(PANE.x0, PANE.y0, PANE.w, PANE.h);
    // glass sheen
    c.fillStyle = lg(c, x, y, x + w, y + h, [[0, 'rgba(255,255,255,.16)'], [0.3, 'rgba(255,255,255,0)'], [0.72, 'rgba(255,255,255,.06)'], [1, 'rgba(255,255,255,0)']]);
    c.fillRect(x, y, w, h);
    // 남은 빛 반짝임 (alive panes twinkle)
    for (var s = 0; s < 3; s++) {
      var tw = 0.5 + 0.5 * Math.sin(t * 2.2 + s * 2.1);
      var tx = PANE.x0 + 10 + rng(s * 3.1 + 2) * (PANE.w - 20), ty = PANE.y0 + 12 + rng(s * 5.7) * (PANE.h - 24);
      c.fillStyle = 'rgba(255,255,255,' + (tw * 0.55) + ')'; star(c, tx, ty, 5 + tw * 3, 1.2, 4, 0); c.fill();
    }
    c.restore();

    // keystone emblem
    c.save();
    glow(c, x + w / 2, y + 22, 30, '#FFE9A8', 0.6);
    c.fillStyle = '#E8B84B'; circ(c, x + w / 2, y + 22, 12); c.fill(); ink(c, 2.6); c.stroke();
    c.fillStyle = '#FFF3D6'; star(c, x + w / 2, y + 22, 7.5, 3, 5, -Math.PI / 2); c.fill(); ink(c, 1.5); c.stroke();
    c.restore();
  }

  function drawShard(c, x, y, r, rot, col, alpha) {
    c.save();
    c.globalAlpha = alpha == null ? 1 : alpha;
    c.translate(x, y); c.rotate(rot);
    c.beginPath(); c.moveTo(-r, r * 0.4); c.lineTo(r * 0.2, -r); c.lineTo(r, r * 0.1); c.lineTo(r * 0.1, r * 0.9); c.closePath();
    c.fillStyle = lg(c, -r, -r, r, r, [[0, shade(col, 0.55)], [0.5, col], [1, shade(col, -0.3)]]);
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.4; c.stroke();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  코트 · 네트 · 관중(유리 고양이 두리)
  // ---------------------------------------------------------------------------
  function drawCourt(c, tier, t) {
    // court surface
    c.fillStyle = lg(c, 0, FLOOR, 0, 612, [[0, '#F7E6BF'], [1, '#E2C48E']]);
    c.fillRect(0, FLOOR, W, 67);
    c.strokeStyle = 'rgba(140,100,50,.16)'; c.lineWidth = 1;
    for (var i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, FLOOR + 9 + i * 8); c.lineTo(W, FLOOR + 9 + i * 8); c.stroke(); }
    // court boundary + center + attack lines
    c.strokeStyle = '#FFF9EC'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(70, FLOOR + 3); c.lineTo(70, 607); c.stroke();
    c.beginPath(); c.moveTo(320, FLOOR + 3); c.lineTo(320, 607); c.stroke();
    c.beginPath(); c.moveTo(0, FLOOR + 3); c.lineTo(W, FLOOR + 3); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(NET_X, FLOOR + 3); c.lineTo(NET_X, 610); c.stroke();
    c.strokeStyle = 'rgba(35,26,26,.6)'; c.lineWidth = 1.6; c.strokeRect(-2, FLOOR, W + 4, 64);
    // obangsaek border band
    for (var k = 0; k < 5; k++) { c.fillStyle = OBANG[k]; c.fillRect(k * W / 5, 608, W / 5 + 1, 12); }
    c.fillStyle = 'rgba(35,26,26,.75)'; c.fillRect(0, 606, W, 2.4); c.fillRect(0, 620, W, 2.4);
    // apron
    c.fillStyle = lg(c, 0, 620, 0, H, [[0, '#D2AE77'], [1, '#8C6A40']]);
    c.fillRect(0, 620, W, H - 620);
    hanji(c, 0, 620, W, H - 620, 37 + (tier || 0) * 7);
    // apron pattern — circles row
    c.strokeStyle = 'rgba(255,240,200,.22)'; c.lineWidth = 2;
    for (var p = 0; p < 8; p++) { c.beginPath(); c.arc(20 + p * 52, 660, 14, 0, TAU); c.stroke(); }
    // trophy cups on a bench
    for (var u = 0; u < 4; u++) {
      var ux = 28 + u * 34, uy = 736;
      c.fillStyle = '#8A5A32'; c.fillRect(ux - 14, uy + 14, 28, 7); ink(c, 1.8); c.strokeRect(ux - 14, uy + 14, 28, 7);
      c.fillStyle = OBANG[u % 5]; rr(c, ux - 7, uy - 8, 14, 20, 4); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(ux - 4, uy - 5, 3, 12);
    }
    // 유리 고양이 두리 (관중)
    drawDuri(c, 196, 706, 0.92, t, { cheer: 0.5 + 0.5 * Math.sin(t * 2.4) });
  }

  function drawNet(c, t) {
    var x = NET_X, top = NET_TOP, bot = FLOOR;
    // net band
    c.fillStyle = 'rgba(255,249,236,.9)'; c.fillRect(x - 4, top, 8, bot - top);
    // mesh
    c.strokeStyle = 'rgba(70,55,45,.55)'; c.lineWidth = 1.2;
    for (var y = top + 8; y < bot - 2; y += 9) {
      c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y + 6); c.stroke();
      c.beginPath(); c.moveTo(x + 4, y); c.lineTo(x - 4, y + 6); c.stroke();
    }
    // top tape (obangsaek)
    for (var k = 0; k < 5; k++) { c.fillStyle = OBANG[k]; c.fillRect(x - 5.5, top - 5 + k * 2, 11, 2.2); }
    c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(x - 4.5, top - 5, 9, bot - top + 5);
    // top pole cap
    c.fillStyle = '#E8B84B'; rr(c, x - 6, top - 20, 12, 16, 4); c.fill(); ink(c, 2.4); c.stroke();
    // pennant flag
    poly(c, [[x + 5, top - 19], [x + 25, top - 14], [x + 5, top - 8]]); c.fillStyle = '#E8483C'; c.fill(); ink(c, 1.8); c.stroke();
    c.fillStyle = '#FFF3D6'; circ(c, x + 11, top - 14, 2.4); c.fill();
    // floor anchor
    c.fillStyle = '#8A6A3B'; rr(c, x - 10, bot - 6, 20, 9, 3); c.fill(); ink(c, 2); c.stroke();
  }

  // ---------------------------------------------------------------------------
  //  캐릭터 — 공통 chibi 스켈레톤 + 팀별 헤드/바디
  // ---------------------------------------------------------------------------
  function limb(c, x0, y0, x1, y1, w, col) {
    c.lineCap = 'round';
    c.strokeStyle = INK; c.lineWidth = w + 3.6; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  }

  function drawRacket(c, hx, hy, ang, s) {
    c.save(); c.translate(hx, hy); c.rotate(ang == null ? -0.4 : ang); c.scale(s || 1, s || 1);
    // handle
    limb(c, 0, 0, 0, 15, 3.6, '#C79A3C');
    // ring frame
    circ(c, 0, -13, 13); c.fillStyle = '#FFF3D6'; c.fill(); ink(c, 3); c.stroke();
    // glass wedges
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#B23A8C'];
    c.save(); circ(c, 0, -13, 10); c.clip();
    for (var i = 0; i < 5; i++) {
      c.beginPath(); c.moveTo(0, -13); c.arc(0, -13, 11, i * TAU / 5 + 0.3, (i + 1) * TAU / 5 + 0.3); c.closePath();
      c.fillStyle = cols[i]; c.fill();
    }
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-7, -19); c.lineTo(7, -7); c.stroke(); c.beginPath(); c.moveTo(7, -19); c.lineTo(-7, -7); c.stroke();
    c.restore();
  }

  // 단비 · 두리 · 라이벌의 머리 (cx, cy 중심, s 배율)
  function drawHead(c, kind, cx, cy, s, t, o) {
    o = o || {};
    c.save(); c.translate(cx, cy); c.scale(s, s);
    if (kind === 'danbi') {
      // 머리카락 뒤
      c.fillStyle = '#2C2233'; circ(c, 0, -1, 17.5); c.fill(); ink(c, 2.6); c.stroke();
      // 얼굴
      c.fillStyle = '#FFE2C4'; circ(c, 0, 2, 14.2); c.fill(); ink(c, 2.2); c.stroke();
      // 앞머리
      c.fillStyle = '#2C2233';
      c.beginPath(); c.moveTo(-15, -1); c.quadraticCurveTo(-14, -17, 0, -17.5); c.quadraticCurveTo(14, -17, 15, -1);
      c.quadraticCurveTo(8, -9, 2, -5); c.quadraticCurveTo(-4, -11, -15, -1); c.closePath(); c.fill();
      // 오방색 머리띠 + 매듭
      var band = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9'];
      for (var i = 0; i < 4; i++) { c.fillStyle = band[i]; c.fillRect(-14 + i * 7, -13.5 + Math.abs(i - 1.5) * 0.6, 7.2, 4); }
      c.strokeStyle = INK; c.lineWidth = 1.4; c.strokeRect(-14, -13.8, 28, 4.4);
      poly(c, [[13, -13], [22, -18], [20, -9]]); c.fillStyle = '#E8483C'; c.fill(); ink(c, 1.6); c.stroke();
      // 눈
      var blink = o.blink ? 0.15 : 1;
      c.fillStyle = '#231a1a'; ell(c, -5.5, 3, 2.5, 3.4 * blink); c.fill(); ell(c, 5.5, 3, 2.5, 3.4 * blink); c.fill();
      c.fillStyle = '#FFF'; circ(c, -6.4, 1.8, 1.1); c.fill(); circ(c, 4.6, 1.8, 1.1); c.fill();
      // 볼 · 입
      c.fillStyle = 'rgba(240,120,120,.5)'; circ(c, -9.5, 7.5, 2.8); c.fill(); circ(c, 9.5, 7.5, 2.8); c.fill();
      c.strokeStyle = '#231a1a'; c.lineWidth = 1.8; c.beginPath(); c.arc(0, 7.5, 4.2, 0.25, Math.PI - 0.25); c.stroke();
    } else if (kind === 'tiger') {
      // 귀
      c.fillStyle = '#F08A3C'; circ(c, -12, -13, 6.5); c.fill(); ink(c, 2.2); c.stroke(); circ(c, 12, -13, 6.5); c.fill(); c.stroke();
      c.fillStyle = '#FFF3D6'; circ(c, -12, -13, 3); c.fill(); circ(c, 12, -13, 3); c.fill();
      // 얼굴
      c.fillStyle = '#F08A3C'; circ(c, 0, 0, 17); c.fill(); ink(c, 2.6); c.stroke();
      // 이마 줄무늬
      c.strokeStyle = '#231a1a'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-4, -13); c.lineTo(-4, -8); c.stroke(); c.beginPath(); c.moveTo(0, -15); c.lineTo(0, -8); c.stroke(); c.beginPath(); c.moveTo(4, -13); c.lineTo(4, -8); c.stroke();
      // 볼 줄무늬
      c.beginPath(); c.moveTo(-16, 1); c.lineTo(-10, 1); c.stroke(); c.beginPath(); c.moveTo(16, 1); c.lineTo(10, 1); c.stroke();
      // 흰 주둥이
      c.fillStyle = '#FFF6E4'; ell(c, 0, 6, 9.5, 7); c.fill(); ink(c, 1.8); c.stroke();
      // 눈
      var bt = o.blink ? 0.2 : 1;
      c.fillStyle = '#231a1a'; ell(c, -6.5, -2, 2.2, 2.8 * bt); c.fill(); ell(c, 6.5, -2, 2.2, 2.8 * bt); c.fill();
      // 코 · 입 (해학적 활짝 웃음)
      poly(c, [[-2.6, 2], [2.6, 2], [0, 5]]); c.fillStyle = '#E8483C'; c.fill();
      c.strokeStyle = '#231a1a'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-4, 10, -7, 7); c.stroke();
      c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(4, 10, 7, 7); c.stroke();
      c.fillStyle = '#FFF'; poly(c, [[-4, 8], [-2.5, 11], [-1, 8]]); c.fill(); poly(c, [[4, 8], [2.5, 11], [1, 8]]); c.fill();
      // 수염
      c.strokeStyle = 'rgba(35,26,26,.75)'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(-10, 5); c.lineTo(-18, 3); c.stroke(); c.beginPath(); c.moveTo(-10, 7); c.lineTo(-18, 9); c.stroke();
      c.beginPath(); c.moveTo(10, 5); c.lineTo(18, 3); c.stroke(); c.beginPath(); c.moveTo(10, 7); c.lineTo(18, 9); c.stroke();
      if (o.partner) { c.fillStyle = '#2E6FD9'; c.beginPath(); c.moveTo(-14, -10); c.lineTo(14, -10); c.lineTo(9, 6); c.lineTo(0, -2); c.lineTo(-9, 6); c.closePath(); c.fill(); ink(c, 1.8); c.stroke(); }
    } else if (kind === 'magpie') {
      // 깃털 꼬리 (뒤)
      c.strokeStyle = '#1F2A44'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-10, 2); c.quadraticCurveTo(-26, 8, -30, 20); c.stroke();
      c.strokeStyle = '#2E6FD9'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-12, 4); c.quadraticCurveTo(-24, 10, -28, 20); c.stroke();
      // 머리
      c.fillStyle = '#FFF8EC'; circ(c, 0, 0, 16); c.fill(); ink(c, 2.6); c.stroke();
      // 검은 두건
      c.fillStyle = '#1F2A44'; c.beginPath(); c.arc(0, 0, 16, Math.PI, TAU); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
      c.fillStyle = '#2E6FD9'; ell(c, 0, -9, 9, 3.4); c.fill();
      // 눈
      var mb = o.blink ? 0.2 : 1;
      c.fillStyle = '#FFF'; circ(c, -6, 1, 3.6); c.fill(); circ(c, 6, 1, 3.6); c.fill();
      c.fillStyle = '#231a1a'; circ(c, -5.4, 1, 2 * mb); c.fill(); circ(c, 6.6, 1, 2 * mb); c.fill();
      c.fillStyle = '#FFF'; circ(c, -6, 0.2, 0.7); c.fill(); circ(c, 6, 0.2, 0.7); c.fill();
      // 부리
      poly(c, [[0, 4], [5.5, 8], [0, 13], [-5.5, 8]]); c.fillStyle = '#F2B233'; c.fill(); ink(c, 2); c.stroke();
      c.beginPath(); c.moveTo(-5.5, 8); c.lineTo(5.5, 8); c.stroke();
      // 볼터치
      c.fillStyle = 'rgba(232,72,60,.4)'; circ(c, -10.5, 7, 2.6); c.fill(); circ(c, 10.5, 7, 2.6); c.fill();
      if (o.partner) { c.fillStyle = '#2F8F6B'; c.beginPath(); c.moveTo(-9, -13); c.lineTo(9, -13); c.lineTo(0, -22); c.closePath(); c.fill(); ink(c, 1.8); c.stroke(); }
    } else if (kind === 'phoenix') {
      // 불꽃 관우
      for (var f = -1; f <= 1; f++) {
        c.fillStyle = f === 0 ? '#F2B233' : '#E8483C';
        c.beginPath(); c.moveTo(f * 6, -12); c.quadraticCurveTo(f * 14, -28, f * 10, -36 - Math.abs(f) * -2);
        c.quadraticCurveTo(f * 4, -24, f * 1, -12); c.closePath(); c.fill(); ink(c, 1.8); c.stroke();
      }
      // 얼굴
      c.fillStyle = '#D93A3A'; circ(c, 0, 0, 16.5); c.fill(); ink(c, 2.6); c.stroke();
      c.fillStyle = '#FFD9A0'; ell(c, 0, 5, 10, 8); c.fill(); ink(c, 1.8); c.stroke();
      // 눈 (날카로운 매의 눈)
      var pb = o.blink ? 0.2 : 1;
      c.fillStyle = '#FFF'; poly(c, [[-11, -3], [-3, -5], [-4, 1], [-10, 2]]); c.fill(); ink(c, 1.4); c.stroke();
      poly(c, [[11, -3], [3, -5], [4, 1], [10, 2]]); c.fill(); c.stroke();
      c.fillStyle = '#231a1a'; circ(c, -6.5, -1.4, 1.9 * pb); c.fill(); circ(c, 6.5, -1.4, 1.9 * pb); c.fill();
      // 부리
      poly(c, [[-4.5, 4], [4.5, 4], [0, 13]]); c.fillStyle = '#F2B233'; c.fill(); ink(c, 2); c.stroke();
      // 볼 깃
      c.strokeStyle = '#F2B233'; c.lineWidth = 2; c.beginPath(); c.moveTo(-15, 2); c.lineTo(-19, -2); c.stroke();
      c.beginPath(); c.moveTo(15, 2); c.lineTo(19, -2); c.stroke();
      if (o.partner) { c.fillStyle = '#FFF3D6'; circ(c, 0, 12, 2.6); c.fill(); }
    } else if (kind === 'master') {
      // 흰 수염 (뒤)
      c.fillStyle = '#F6F1FF'; c.beginPath(); c.moveTo(-11, 8); c.quadraticCurveTo(0, 40, 11, 8); c.quadraticCurveTo(6, 16, 0, 14); c.quadraticCurveTo(-6, 16, -11, 8); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
      // 얼굴
      c.fillStyle = '#FFE6CC'; circ(c, 0, 0, 15.5); c.fill(); ink(c, 2.4); c.stroke();
      // 백발
      c.fillStyle = '#F6F1FF'; c.beginPath(); c.arc(0, -2, 16.5, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(10, -8); c.quadraticCurveTo(0, -14, -10, -8); c.closePath(); c.fill(); ink(c, 2.2); c.stroke();
      // 안경
      c.strokeStyle = '#6A3FB5'; c.lineWidth = 2.2; circ(c, -6.5, 0.5, 5.4); c.stroke(); circ(c, 6.5, 0.5, 5.4); c.stroke();
      c.beginPath(); c.moveTo(-1.2, 0.5); c.lineTo(1.2, 0.5); c.stroke();
      c.fillStyle = 'rgba(200,230,255,.5)'; circ(c, -6.5, 0.5, 4.4); c.fill(); circ(c, 6.5, 0.5, 4.4); c.fill();
      var xb = o.blink ? 0.2 : 1;
      c.fillStyle = '#231a1a'; circ(c, -6.5, 0.5, 1.8 * xb); c.fill(); circ(c, 6.5, 0.5, 1.8 * xb); c.fill();
      // 콧수염 + 눈썹
      c.fillStyle = '#F6F1FF'; c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-10, 5, -13, 10); c.quadraticCurveTo(-5, 10, 0, 7); c.quadraticCurveTo(5, 10, 13, 10); c.quadraticCurveTo(10, 5, 0, 5); c.closePath(); c.fill(); ink(c, 1.8); c.stroke();
      c.strokeStyle = '#DDD6EE'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-11, -7); c.lineTo(-4, -9); c.stroke(); c.beginPath(); c.moveTo(11, -7); c.lineTo(4, -9); c.stroke();
      // 관
      c.fillStyle = '#6A3FB5'; rr(c, -10, -22, 20, 8, 3); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#F2B233'; circ(c, 0, -18, 2.4); c.fill();
    }
    c.restore();
  }

  function drawDuri(c, x, y, s, t, o) {
    o = o || {};
    c.save(); c.translate(x, y + Math.sin(t * 2.2 + x * 0.01) * (o.cheer ? 2.5 : 1.2)); c.scale(s, s);
    // 꼬리
    c.strokeStyle = 'rgba(127,211,201,.9)'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-16, 2); c.quadraticCurveTo(-36, -2 + Math.sin(t * 3) * 5, -32, -20); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-15, 5); c.quadraticCurveTo(-38, 2 + Math.sin(t * 3) * 5, -34, -19); c.stroke();
    // 몸통 (유리 고양이)
    c.fillStyle = '#BFEFE8'; ell(c, 0, 6, 17, 18); c.fill(); ink(c, 2.6); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -5, 0, 5, 9); c.fill();
    c.fillStyle = '#7FD3C9'; ell(c, 0, 9, 9, 10); c.fill();
    // 오방색 무늬
    var oc = ['#E8483C', '#F2B233', '#2E6FD9', '#2F8F6B'];
    for (var i = 0; i < 4; i++) { c.fillStyle = oc[i]; circ(c, -9 + i * 6, 18, 2.6); c.fill(); }
    // 머리
    c.fillStyle = '#DFF6F2'; circ(c, 0, -18, 15); c.fill(); ink(c, 2.6); c.stroke();
    // 귀
    poly(c, [[-14, -26], [-9, -43], [-1, -31]]); c.fill(); ink(c, 2.2); c.stroke();
    poly(c, [[14, -26], [9, -43], [1, -31]]); c.fill(); c.stroke();
    c.fillStyle = '#F2A0B0'; poly(c, [[-11, -29], [-9, -37], [-4, -30]]); c.fill(); poly(c, [[11, -29], [9, -37], [4, -30]]); c.fill();
    // 눈
    c.fillStyle = '#231a1a'; ell(c, -5.5, -19, 2.6, 3.6); c.fill(); ell(c, 5.5, -19, 2.6, 3.6); c.fill();
    c.fillStyle = '#FFF'; circ(c, -6.4, -20.4, 1.1); c.fill(); circ(c, 4.6, -20.4, 1.1); c.fill();
    // 코 · 입
    poly(c, [[-2, -14], [2, -14], [0, -11.5]]); c.fillStyle = '#E8483C'; c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -11.5); c.quadraticCurveTo(-3, -8, -6, -10); c.stroke();
    c.beginPath(); c.moveTo(0, -11.5); c.quadraticCurveTo(3, -8, 6, -10); c.stroke();
    // 수염
    c.strokeStyle = 'rgba(35,26,26,.6)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-10, -13); c.lineTo(-20, -15); c.stroke(); c.beginPath(); c.moveTo(-10, -11); c.lineTo(-20, -9); c.stroke();
    c.beginPath(); c.moveTo(10, -13); c.lineTo(20, -15); c.stroke(); c.beginPath(); c.moveTo(10, -11); c.lineTo(20, -9); c.stroke();
    c.restore();
  }

  function drawActor(c, x, y, o, kind) {
    o = o || {};
    var t = o.t || 0, pose = o.pose || 'idle', facing = o.facing == null ? 1 : o.facing, anim = o.anim || 0;
    var isBird = (kind === 'magpie' || kind === 'phoenix');
    var isTiger = (kind === 'tiger');
    var isMaster = (kind === 'master');

    // 그림자
    c.save();
    c.fillStyle = 'rgba(40,25,15,.22)'; ell(c, x, y + 3, 21, 5.5); c.fill();
    c.restore();

    c.save();
    if (o.flash > 0) c.globalAlpha = 0.98;
    c.translate(x, y); c.scale(facing, 1);

    // pose 파라미터
    var lean = 0, bob = 0, bodyY = -36, headY = -64, headX = 0;
    var armFx = 9, armFy = -40, armBx = -8, armBy = -38, racketAng = -0.35, racketS = 1, showRacket = true;
    var legAx = -5, legBx = 5, crouch = 0, lie = false, armFup = false;
    var run = Math.sin(anim * 15);
    if (pose === 'idle' || pose === 'ready') {
      bob = Math.sin(t * 2.6) * 1.2;
      armFx = 14; armFy = -31; racketAng = 0.55;
      if (pose === 'ready') { armFx = 12; armFy = -70; racketAng = -0.1; }
    } else if (pose === 'run') {
      legAx = -6 + run * 8; legBx = 6 - run * 8; bob = -Math.abs(run) * 2 + 1.5; lean = 0.08;
      armBx = -8 - run * 4; armFx = 14; armFy = -32; racketAng = 0.6;
    } else if (pose === 'jump') {
      legAx = -4; legBx = 6; armFx = 10; armFy = -86; armBx = -11; armBy = -50; racketAng = -0.6;
    } else if (pose === 'spike') {
      legAx = -9; legBx = 7; lean = 0.14; armFx = 22; armFy = -84; armBx = -12; armBy = -50; racketAng = 1.15;
    } else if (pose === 'serve') {
      legAx = -6; legBx = 6; armFx = -6; armFy = -94; armBx = 10; armBy = -58; racketAng = -1.3;
    } else if (pose === 'hit') {
      crouch = 10; headY = -52; bodyY = -28; armFx = 15; armFy = -30; armBx = 10; armBy = -30; racketAng = 0.4; legAx = -9; legBx = 9; showRacket = false;
    } else if (pose === 'dive') {
      lie = true;
    } else if (pose === 'cheer') {
      bob = Math.sin(t * 8) * 3; armFx = 12; armFy = -80; armBx = -12; armBy = -80; racketAng = -0.2;
    }

    if (lie) {
      // 슬라이딩 디그: 몸을 수평으로 눕힌다
      c.translate(4, -15); c.rotate(-1.18);
      c.translate(0, 18);
      bodyY = -34; headY = -58; armFx = 20; armFy = -72; armBx = -6; armBy = -36; legAx = -6; legBx = 6; racketAng = 0.15;
    }

    if (o.partner) c.globalAlpha = (c.globalAlpha || 1) * 0.9;
    if (o.partner) { c.translate(-4, 0); c.scale(0.92, 0.92); }

    // ---- 뒷팔 ----
    if (isBird) limb(c, -8, bodyY - 6, armBx - 6, armBy - 4, 6, kind === 'phoenix' ? '#C7332F' : '#1F2A44');
    else if (isTiger) limb(c, -10, bodyY - 2, armBx - 6, armBy + 2, 8, '#E07A2E');
    else limb(c, -8, bodyY - 6, armBx, armBy, 5.5, kind === 'master' ? '#D8CEF5' : '#FFF6E6');

    // ---- 다리 ----
    if (isBird) {
      limb(c, -5, bodyY + 20, legAx * 0.6 - 2, -3, 2.6, '#E08A2E');
      limb(c, 5, bodyY + 20, legBx * 0.6 + 2, -3, 2.6, '#E08A2E');
      c.strokeStyle = '#E08A2E'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(legAx * 0.6 - 2, -3); c.lineTo(legAx * 0.6 - 8, 0); c.stroke();
      c.beginPath(); c.moveTo(legBx * 0.6 + 2, -3); c.lineTo(legBx * 0.6 + 8, 0); c.stroke();
    } else if (isTiger) {
      // 짧은 다리 + 발바닥
      limb(c, -9, bodyY + 18, legAx, -5, 8, '#E07A2E');
      limb(c, 9, bodyY + 18, legBx, -5, 8, '#E07A2E');
      c.fillStyle = '#FFF3D6'; ell(c, legAx + 2, -3, 8, 4.5); c.fill(); ink(c, 2); c.stroke();
      ell(c, legBx + 2, -3, 8, 4.5); c.fill(); c.stroke();
    } else {
      var pantCol = kind === 'master' ? '#B9A6EA' : '#2E6FD9';
      limb(c, -5, bodyY + 17 - crouch * 0.3, legAx, -5, 6, pantCol);
      limb(c, 5, bodyY + 17 - crouch * 0.3, legBx, -5, 6, pantCol);
      // 신발 (흰색 + 오방색 밑창)
      c.fillStyle = kind === 'master' ? '#EDE6FA' : '#FFF8E8'; ell(c, legAx + 2, -3, 9, 4.6); c.fill(); ink(c, 2.2); c.stroke();
      ell(c, legBx + 2, -3, 9, 4.6); c.fill(); c.stroke();
      c.fillStyle = '#E8483C'; c.fillRect(legAx - 5, 0.2, 14, 2); c.fillRect(legBx - 3, 0.2, 14, 2);
    }

    // ---- 몸통 ----
    var bx = 0, by = bodyY + bob;
    if (kind === 'danbi') {
      c.fillStyle = '#FFF8EA'; rr(c, bx - 13, by - 14, 26, 31, 10); c.fill(); ink(c, 2.6); c.stroke();
      // 오방색 띠 (사선)
      var sash = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#B23A8C'];
      c.save(); rr(c, bx - 13, by - 14, 26, 31, 10); c.clip();
      for (var si = 0; si < 5; si++) { c.fillStyle = sash[si]; c.beginPath(); c.moveTo(-15, 4 + si * 3.2); c.lineTo(15, -6 + si * 3.2); c.lineTo(15, -4.4 + si * 3.2); c.lineTo(-15, 5.6 + si * 3.2); c.closePath(); c.fill(); }
      c.restore();
      rr(c, bx - 13, by - 14, 26, 31, 10); ink(c, 2.6); c.stroke();
      // 깃 (오방색 3줄)
      c.fillStyle = '#F2B233'; c.fillRect(-6, by - 14, 3.4, 7); c.fillStyle = '#E8483C'; c.fillRect(-1.6, by - 14, 3.4, 7); c.fillStyle = '#2F8F6B'; c.fillRect(2.8, by - 14, 3.4, 7);
      // 치마 단
      c.fillStyle = '#2E6FD9'; rr(c, -12, by + 12, 24, 8, 4); c.fill(); ink(c, 2.2); c.stroke();
    } else if (kind === 'tiger') {
      c.fillStyle = '#F08A3C'; ell(c, 0, by + 2, 20, 22); c.fill(); ink(c, 2.8); c.stroke();
      c.fillStyle = '#FFF3D6'; ell(c, 0, by + 6, 11.5, 14); c.fill();
      c.strokeStyle = '#231a1a'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-19, by - 4); c.lineTo(-12, by - 2); c.stroke();
      c.beginPath(); c.moveTo(-20, by + 5); c.lineTo(-13, by + 5); c.stroke();
      c.beginPath(); c.moveTo(19, by - 4); c.lineTo(12, by - 2); c.stroke();
      c.beginPath(); c.moveTo(20, by + 5); c.lineTo(13, by + 5); c.stroke();
      // 꼬리
      c.strokeStyle = '#F08A3C'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-17, by + 6); c.quadraticCurveTo(-36, by + 2 + Math.sin(t * 3) * 5, -30, by - 14); c.stroke();
      c.strokeStyle = '#231a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-30, by - 8); c.lineTo(-24, by - 10); c.stroke();
      c.beginPath(); c.moveTo(-33, by - 1); c.lineTo(-27, by - 2); c.stroke();
      if (o.partner) { c.fillStyle = '#2E6FD9'; c.fillRect(-19, by + 4, 38, 5); }
    } else if (kind === 'magpie') {
      c.fillStyle = '#1F2A44'; ell(c, 0, by + 2, 16, 20); c.fill(); ink(c, 2.8); c.stroke();
      c.fillStyle = '#FFF8EC'; ell(c, 0, by + 6, 9, 13); c.fill();
      c.fillStyle = 'rgba(46,111,217,.55)'; ell(c, -4, by - 2, 6, 8); c.fill();
      // 꽁무니 깃
      c.strokeStyle = '#1F2A44'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-12, by + 14); c.quadraticCurveTo(-30, by + 20 + Math.sin(t * 4) * 3, -34, by + 30); c.stroke();
      if (o.partner) { c.fillStyle = '#2F8F6B'; c.fillRect(-15, by - 2, 30, 4); }
    } else if (kind === 'phoenix') {
      glow(c, 0, by, 46, '#FFD86B', 0.4);
      c.fillStyle = '#D93A3A'; ell(c, 0, by + 2, 17, 21); c.fill(); ink(c, 2.8); c.stroke();
      c.fillStyle = '#FFD9A0'; ell(c, 0, by + 6, 9, 13); c.fill();
      // 꽁지 불꽃 3갈래
      for (var tf = 0; tf < 3; tf++) {
        var sw = Math.sin(t * 5 + tf) * 4;
        c.fillStyle = tf === 1 ? '#F2B233' : '#E8483C';
        c.beginPath(); c.moveTo(-10, by + 14); c.quadraticCurveTo(-26 - tf * 4, by + 2 + sw, -34 - tf * 3, by + 16 - tf * 6 - sw);
        c.quadraticCurveTo(-24, by + 10, -8, by + 18); c.closePath(); c.fill(); ink(c, 1.8); c.stroke();
      }
      if (o.partner) { c.fillStyle = '#FFF3D6'; ell(c, 0, by + 2, 5, 7); c.fill(); }
    } else if (kind === 'master') {
      glow(c, 0, by, 44, '#B9A6EA', 0.35);
      c.fillStyle = '#EDE6FA'; c.beginPath(); c.moveTo(-15, by - 12); c.quadraticCurveTo(0, by - 20, 15, by - 12);
      c.lineTo(21, by + 20); c.quadraticCurveTo(0, by + 26, -21, by + 20); c.closePath(); c.fill(); ink(c, 2.8); c.stroke();
      // 금띠
      c.fillStyle = '#F2B233'; c.fillRect(-15, by + 4, 30, 5); c.strokeStyle = INK; c.lineWidth = 1.8; c.strokeRect(-15, by + 4, 30, 5);
      // 소매 자락
      c.fillStyle = '#D8CEF5'; rr(c, -19, by - 8, 12, 20, 5); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#6A3FB5'; rr(c, 7, by - 8, 12, 20, 5); c.fill(); ink(c, 2); c.stroke();
    }

    // ---- 앞팔 + 라켓 (idle/run은 머리 뒤에, 점프·스파이크·서브는 머리 앞에) ----
    var hy = headY + bob + (crouch ? crouch * 0.5 : 0);
    var afy = armFy + bob, afx = armFx;
    var racketFront = (pose === 'spike' || pose === 'jump' || pose === 'serve' || pose === 'ready' || lie);
    var drawArmRacket = function () {
      if (isBird) limb(c, 8, bodyY + bob - 4, afx, afy, 6, kind === 'phoenix' ? '#E8483C' : '#2E6FD9');
      else if (isTiger) limb(c, 10, bodyY + bob - 2, afx, afy, 8, '#F08A3C');
      else limb(c, 8, bodyY + bob - 6, afx, afy, 5.5, kind === 'master' ? '#EDE6FA' : '#FFF6E6');
      if (showRacket && !o.partner) drawRacket(c, afx + 2, afy, racketAng, racketS);
    };
    if (!racketFront) drawArmRacket();
    drawHead(c, kind === 'danbi' ? 'danbi' : kind, headX, hy, 1, t, { blink: o.blink, partner: o.partner });
    if (racketFront) drawArmRacket();
    // 스윙 잔상
    if (o.swing > 0) {
      c.save(); c.globalAlpha = Math.min(1, o.swing) * 0.8;
      c.strokeStyle = '#FFF8E0'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.arc(8, bodyY - 8, 46, -1.9, -0.5); c.stroke();
      c.restore();
    }
    c.restore();
  }

  function drawPlayer(c, x, y, o) { drawActor(c, x, y, o, 'danbi'); }
  function drawRival(c, teamId, x, y, o) {
    o = o || {};
    // 2인 팀은 파트너를 뒤에 세운다
    if (teamId !== 'master') {
      var po = {}; for (var k in o) po[k] = o[k];
      po.partner = true; po.pose = (o.pose === 'dive' ? 'idle' : o.pose);
      drawActor(c, x - (o.facing == null ? -1 : o.facing) * 25, y, po, teamId);
    }
    drawActor(c, x, y, o, teamId);
  }

  // ---------------------------------------------------------------------------
  //  색빛 공 · 이펙트
  // ---------------------------------------------------------------------------
  function drawBall(c, x, y, r, t, o) {
    o = o || {};
    var spin = o.spin || 0;
    if (o.special) glow(c, x, y, r * 3.8, '#FFD86B', 0.55);
    else glow(c, x, y, r * 2.2, '#FFF3C4', 0.3);
    c.save(); c.translate(x, y);
    circ(c, 0, 0, r); c.clip();
    c.rotate(spin);
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#FFF3D6'];
    for (var i = 0; i < 5; i++) {
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, i * TAU / 5, (i + 1) * TAU / 5); c.closePath();
      c.fillStyle = cols[i]; c.fill();
    }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, r * 0.56, 0.4, 4.3); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, -r * 0.34, -r * 0.36, r * 0.3); c.fill();
    c.restore();
    circ(c, x, y, r); ink(c, 2.8); c.stroke();
    if (o.special) {
      c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.2; c.setLineDash([5, 5]);
      c.beginPath(); c.arc(x, y, r + 5 + Math.sin(t * 10) * 1.6, t * 4, t * 4 + 5); c.stroke(); c.restore();
    }
  }

  function drawFocusLines(c, x, y, r0, r1, n, col, t, alpha) {
    c.save(); c.globalAlpha = alpha == null ? 0.8 : alpha;
    c.strokeStyle = col || '#FFF3C4'; c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * TAU + rng(i * 3.1) * 0.3 + (t || 0) * 0.6;
      var ra = r0 + rng(i * 5.7) * 8, rb = r0 + (r1 - r0) * (0.55 + rng(i * 7.3) * 0.45);
      c.lineWidth = 1.5 + rng(i * 2.9) * 2.2;
      c.beginPath(); c.moveTo(x + Math.cos(a) * ra, y + Math.sin(a) * ra); c.lineTo(x + Math.cos(a) * rb, y + Math.sin(a) * rb); c.stroke();
    }
    c.restore();
  }

  // 왼쪽 위에 매다는 작은 스테인드글라스 부적
  function drawLeftBadge(c, t) {
    c.save();
    c.translate(42, 108);
    c.rotate(Math.sin(t * 1.3) * 0.06);
    c.strokeStyle = '#6B4A2E'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -22); c.lineTo(0, 0); c.stroke();
    archPath(c, -21, 0, 42, 52, 18); c.fillStyle = '#2B1D22'; c.fill(); ink(c, 2.6); c.stroke();
    archPath(c, -17, 4, 34, 44, 15); c.fillStyle = '#E8B84B'; c.fill(); ink(c, 1.6); c.stroke();
    c.save(); archPath(c, -15, 6, 30, 40, 14); c.clip();
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9'];
    for (var i = 0; i < 4; i++) {
      c.fillStyle = cols[i];
      c.fillRect(-15 + (i % 2) * 15, 6 + Math.floor(i / 2) * 20, 15, 20);
    }
    c.strokeStyle = '#1a1218'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 46); c.stroke(); c.beginPath(); c.moveTo(-15, 26); c.lineTo(15, 26); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(-15, 46); c.lineTo(6, 6); c.lineTo(14, 6); c.lineTo(-7, 46); c.closePath(); c.fill();
    c.restore();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  초상화 (스토리·라이벌 탭)
  // ---------------------------------------------------------------------------
  function drawPortrait(c, id, sz) {
    var s = sz / 168;
    c.save();
    c.clearRect(0, 0, sz, sz);
    var bgs = {
      danbi: ['#FFF3D6', '#F2B233'], duri: ['#DFF6F2', '#7FD3C9'], narrator: ['#F6E7C8', '#C9A46B'],
      tiger: ['#FFE1B8', '#EA7A32'], magpie: ['#DCEBFA', '#2E6FD9'], phoenix: ['#FFD9C4', '#D93A3A'], master: ['#E8E0FB', '#6A3FB5']
    };
    var bg = bgs[id] || bgs.narrator;
    c.save();
    circ(c, sz / 2, sz / 2, sz / 2 - 1); c.clip();
    var g = c.createRadialGradient(sz / 2, sz * 0.42, 4, sz / 2, sz / 2, sz * 0.72);
    g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
    c.fillStyle = g; c.fillRect(0, 0, sz, sz);
    // 방사형 빛줄기
    c.save(); c.translate(sz / 2, sz / 2); c.globalAlpha = 0.25;
    for (var i = 0; i < 12; i++) {
      c.rotate(TAU / 12); c.fillStyle = i % 2 ? '#FFFFFF' : bg[1];
      c.beginPath(); c.moveTo(0, 0); c.lineTo(sz, -sz * 0.12); c.lineTo(sz, sz * 0.12); c.closePath(); c.fill();
    }
    c.restore();
    if (id === 'danbi') {
      c.save(); c.translate(sz / 2, sz * 0.62); c.scale(s * 2.15, s * 2.15);
      c.fillStyle = '#FFF8EA'; rr(c, -17, 14, 34, 26, 10); c.fill(); ink(c, 2.6); c.stroke();
      c.fillStyle = '#E8483C'; c.fillRect(-10, 14, 20, 4);
      drawHead(c, 'danbi', 0, 0, 1, 0, {});
      c.restore();
    } else if (id === 'duri') {
      c.save(); c.translate(sz / 2, sz * 0.6); c.scale(s * 2.0, s * 2.0);
      drawDuri(c, 0, 0, 1.0, 0, {});
      c.restore();
    } else if (id === 'narrator') {
      c.save(); c.translate(sz / 2, sz * 0.5); c.scale(s, s);
      c.fillStyle = '#8C4B2C'; ell(c, 0, 30, 40, 26); c.fill(); ink(c, 3); c.stroke();
      c.fillStyle = '#FFF8EA'; rr(c, -42, 20, 84, 40, 12); c.fill(); ink(c, 3); c.stroke();
      c.strokeStyle = '#8C4B2C'; c.lineWidth = 2.5;
      for (var l = 0; l < 4; l++) { c.beginPath(); c.moveTo(-28, 30 + l * 7); c.lineTo(28, 30 + l * 7); c.stroke(); }
      c.fillStyle = '#F2B233'; star(c, 30, -22, 12, 5, 5, 0); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = '#E8483C'; circ(c, -26, -26, 7); c.fill(); ink(c, 2); c.stroke();
      c.restore();
    } else {
      c.save(); c.translate(sz / 2, sz * 0.66); c.scale(s * 2.25, s * 2.25);
      if (id === 'tiger') { c.fillStyle = '#F08A3C'; ell(c, 0, 24, 21, 12); c.fill(); ink(c, 2.4); c.stroke(); }
      if (id === 'magpie') { c.fillStyle = '#1F2A44'; ell(c, 0, 26, 15, 11); c.fill(); ink(c, 2.4); c.stroke(); }
      if (id === 'phoenix') { c.fillStyle = '#D93A3A'; ell(c, 0, 26, 17, 12); c.fill(); ink(c, 2.4); c.stroke(); }
      if (id === 'master') { c.fillStyle = '#EDE6FA'; ell(c, 0, 30, 24, 18); c.fill(); ink(c, 2.4); c.stroke(); c.fillStyle = '#F2B233'; c.fillRect(-14, 20, 28, 4); }
      drawHead(c, id, 0, 0, 1, 0, {});
      c.restore();
    }
    c.restore();
    circ(c, sz / 2, sz / 2, sz / 2 - 2); ink(c, 3.2, INK); c.stroke();
    circ(c, sz / 2, sz / 2, sz / 2 - 6); c.strokeStyle = 'rgba(255,247,224,.7)'; c.lineWidth = 1.6; c.stroke();
    c.restore();
  }

  // ---------------------------------------------------------------------------
  //  공방 미니 창 · 타이틀 장면
  // ---------------------------------------------------------------------------
  function drawWorkshop(c, w, h, t) {
    c.save();
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFF3D6'); g.addColorStop(1, '#F2B233');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // 바닥
    c.fillStyle = '#C99A5B'; c.fillRect(0, h * 0.78, w, h * 0.22);
    // 아치 창
    var aw = w * 0.44, ah = h * 0.78, ax = w * 0.5 - aw / 2, ay = h * 0.08;
    archPath(c, ax, ay, aw, ah, aw / 2); c.fillStyle = '#2B1D22'; c.fill(); ink(c, 3); c.stroke();
    c.save(); archPath(c, ax + 5, ay + 5, aw - 10, ah - 5, aw / 2 - 5); c.clip();
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#B23A8C', '#FFF3D6'];
    for (var r = 0; r < 3; r++) for (var k = 0; k < 2; k++) {
      c.fillStyle = cols[(r * 2 + k) % cols.length];
      c.fillRect(ax + 5 + k * (aw - 10) / 2, ay + 5 + r * (ah - 5) / 3, (aw - 10) / 2, (ah - 5) / 3);
    }
    c.strokeStyle = '#1a1218'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(ax + aw / 2, ay); c.lineTo(ax + aw / 2, ay + ah); c.stroke();
    for (var r2 = 1; r2 < 3; r2++) { c.beginPath(); c.moveTo(ax, ay + r2 * ah / 3); c.lineTo(ax + aw, ay + r2 * ah / 3); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,' + (0.16 + 0.1 * Math.sin(t * 1.5)) + ')';
    c.beginPath(); c.moveTo(ax, ay + ah); c.lineTo(ax + aw * 0.6, ay); c.lineTo(ax + aw * 0.85, ay); c.lineTo(ax + aw * 0.25, ay + ah); c.closePath(); c.fill();
    c.restore();
    // 컵 · 라켓 소품
    c.fillStyle = '#FFF3D6'; rr(c, w * 0.1, h * 0.6, w * 0.12, h * 0.2, 4); c.fill(); ink(c, 2); c.stroke();
    c.fillStyle = '#E8483C'; c.fillRect(w * 0.1, h * 0.66, w * 0.12, h * 0.03);
    c.strokeStyle = '#C79A3C'; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.83, h * 0.82); c.lineTo(w * 0.88, h * 0.55); c.stroke();
    circ(c, w * 0.89, h * 0.48, h * 0.1); c.fillStyle = '#FFF3D6'; c.fill(); ink(c, 2.4); c.stroke();
    c.fillStyle = '#2E6FD9'; circ(c, w * 0.89, h * 0.48, h * 0.05); c.fill();
    glow(c, w * 0.5, h * 0.4, h * 0.7, '#FFF3C4', 0.25);
    c.restore();
  }

  function drawTitleScene(c, t) {
    drawBackground(c, 0, t);
    var panes = makePanes(4, 3, 0);
    drawWall(c, { cols: 4, rows: 3, panes: panes, teamIdx: 0 }, 0, t);
    drawLeftBadge(c, t);
    drawCourt(c, 0, t);
    drawNet(c, t);
    // 선수 idle · 라이벌 idle · 공 떠 있음
    drawPlayer(c, 96, FLOOR, { t: t, pose: 'ready', facing: 1, anim: t });
    drawRival(c, 'tiger', 302, FLOOR, { t: t, pose: 'idle', facing: -1, anim: t });
    var bx = 195 + Math.sin(t * 0.9) * 26, by = 250 + Math.sin(t * 1.7) * 12;
    drawBall(c, bx, by, 12, t, { spin: t * 1.4 });
    // 비네트 (타이틀 텍스트 가독성)
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(20,12,16,.62)'); g.addColorStop(0.28, 'rgba(20,12,16,.12)'); g.addColorStop(0.68, 'rgba(20,12,16,.1)'); g.addColorStop(1, 'rgba(14,8,12,.86)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  function drawBackground(c, tier, t) {
    c.drawImage(getBg(tier), 0, 0, W, H);
    drawRays(c, t, mod(tier | 0, 4));
  }

  // ---------------------------------------------------------------------------
  return {
    W: W, H: H, FLOOR: FLOOR, NET_X: NET_X, NET_TOP: NET_TOP, CEIL: CEIL,
    WALL: WALL, PANE: PANE, OBANG: OBANG,
    TEAMS: TEAMS, TOURNAMENTS: TOURNAMENTS, EQUIP: EQUIP, CODEX: CODEX,
    makePanes: makePanes, paneCenter: paneCenter, shade: shade, hexA: hexA,
    drawBackground: drawBackground, drawRays: drawRays, drawWall: drawWall, drawCourt: drawCourt,
    drawNet: drawNet, drawPlayer: drawPlayer, drawRival: drawRival, drawBall: drawBall,
    drawShard: drawShard, drawFocusLines: drawFocusLines, drawLeftBadge: drawLeftBadge,
    drawPortrait: drawPortrait, drawDuri: drawDuri, drawWorkshop: drawWorkshop, drawTitleScene: drawTitleScene
  };
})();
