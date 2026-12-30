/* ============================================================================
 * stained-volley-sprites.v2.js — [012] 색빛 발리: 스테인드글라스 컵 ULTRA v2.0 코드 아트 모듈
 * 「깨진 잔의 조각들 — 네 공방과 일곱 빛의 맹세」
 *   v1.0 assets/code/stained-volley-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/012-stained-volley-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · Portraits — 초상화 8인(단비·두리·깜돌·범순·때깔·봉아·백유리·아롱 + 나레이터)
 *                 × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear)
 *   · Players  — 선수 단비(포즈 8종·메테오 오라·스윙 글로우)·유리 고양이 두리·색빛 공
 *   · Rivals   — 라이벌 4팀(호랑이 콤비·까치 형제·봉황 쌍둥이·유리 장인) + 스윙 글로우
 *   · Walls    — 스테인드글라스 성벽(모티프·유리 조각) + v2 유리 굴절 스윕·모자이크 반짝임
 *   · Backgrounds — 4개 공방 오프스크린 베이크 다층 패럴랙스(베이스·중경·근경)
 *                   + 대각선 빛 굴절 리본·모자이크 반사광·알갱이(꽃잎/물보라/불티/유리)
 *   · StoryBg  — 시퀀스별 스토리 배경 12종 + 공방 작업실 + 진엔딩 「일곱 빛의 잔」
 *   · FX       — METEOR SPIKE 임팩트 프레임·의성어 컷인·유리 파편 회전/중력 꼬리·가산 글로우 캐시
 *   · Scenes   — 타이틀 씬 v2 · 진엔딩 씬/카드
 *   · PaletteFX — 팔레트/필터 6종 실시간 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/stained-volley-sprites.v2.js"></script> → window.StainedVolleySpritesV2
 *   예) StainedVolleySpritesV2.Portraits.draw(ctx, 'danbi', 'resolve', 168, {t: 1.2});
 *       StainedVolleySpritesV2.Backgrounds.draw(ctx, 0, t, {cam: 6});
 *       StainedVolleySpritesV2.setFilter('neon'); StainedVolleySpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/stained-volley-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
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
var S = (function () {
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
    drawPortrait: drawPortrait, drawDuri: drawDuri, drawWorkshop: drawWorkshop, drawTitleScene: drawTitleScene,
    _int: { rr: rr, circ: circ, ell: ell, poly: poly, ink: ink, inkFill: inkFill, star: star, glow: glow, lg: lg, archPath: archPath, hanji: hanji, cloud: cloud, rainbow: rainbow, sunDisc: sunDisc, hanok: hanok, mountain: mountain, waveScales: waveScales, boat: boat, pine: pine, temple: temple, crane: crane, blossom: blossom, getBg: getBg, drawRays: drawRays, shade: shade, makePanes: makePanes, paneCenter: paneCenter, drawMotif: drawMotif, drawGlassPane: drawGlassPane, drawBrokenPane: drawBrokenPane, drawWall: drawWall, drawShard: drawShard, drawCourt: drawCourt, drawNet: drawNet, limb: limb, drawRacket: drawRacket, drawHead: drawHead, drawDuri: drawDuri, drawActor: drawActor, drawPlayer: drawPlayer, drawRival: drawRival, drawBall: drawBall, drawFocusLines: drawFocusLines, drawLeftBadge: drawLeftBadge, drawPortrait: drawPortrait, drawWorkshop: drawWorkshop, drawTitleScene: drawTitleScene, drawBackground: drawBackground, rng: rng, mod: mod, clamp: clamp }
  };
})();

/* ============================================================================
 *  StainedVolleySpritesV2 — [012] 색빛 발리: 스테인드글라스 컵 ULTRA v2.0 확장 코드 아트
 *  「깨진 잔의 조각들 — 네 공방과 일곱 빛의 맹세」
 *    · 초상화 8인(단비·두리·깜돌·범순·때깔·봉아·백유리·아롱) × 감정 8종
 *    · 4개 공방 오프스크린 베이크 다층 패럴랙스 배경 + 대각선 빛 굴절/모자이크 반사광
 *    · 스테인드글라스 성벽 v2 (유리 굴절 스윕·모자이크 반짝임) · 유리 파편 v2 (회전·중력·꼬리)
 *    · 선수·라이벌 v2 래퍼(가산 림 글로우) · METEOR SPIKE 임팩트 프레임·의성어 컷인
 *    · 스토리 배경 12종 · 타이틀/진엔딩 씬 · 팔레트/필터 6종(none/neon/sepia/mono/ink/sunset)
 *  원본 게임: games/012-stained-volley-v2.html (같은 코드를 인라인으로 담음)
 *  v1.0 assets/code/stained-volley-sprites.js 는 그대로 보존(덮어쓰기 금지)
 * ========================================================================== */
  var TAU = Math.PI * 2;
  var VW = 390, VH = 800, VFLOOR = 545, VNET_X = 195, VNET_TOP = 412, VCEIL = 96;
  var VINK = '#231a1a';
  var VSERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';
  var VOBANG = ['#E8483C', '#F2B233', '#2E6FD9', '#FFF3D6', '#2F8F6B'];
  var VRAIN = ['#E8483C', '#EA7A32', '#F2B233', '#2F8F6B', '#2E6FD9', '#3F3FA8', '#9B3FB5'];
  var I = (S && S._int) ? S._int : {};

  function vClamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function vMod(v, m) { return ((v % m) + m) % m; }
  function vRng(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function vHexA(hex, a) {
    var h = String(hex || '#888888');
    if (h.charAt(0) !== '#') return h;
    h = h.length === 4 ? h.replace(/(.)/g, '$1$1') : h.slice(1);
    var n = parseInt(h, 16) || 0;
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function vRR(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  function vCirc(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); c.closePath(); }
  function vEll(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU); c.closePath(); }
  function vPoly(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
  function vInk(c, w, col) { c.strokeStyle = col || VINK; c.lineWidth = w == null ? 3 : w; c.lineJoin = 'round'; c.lineCap = 'round'; }
  function vFillInk(c, fill, w, col) { c.fillStyle = fill; c.fill(); vInk(c, w, col); c.stroke(); }
  function vStar(c, x, y, ro, ri, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) { var a = (rot || 0) + i * Math.PI / n, r = i % 2 ? ri : ro; if (i === 0) c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.closePath();
  }
  function vLg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function vRg(c, x, y, r0, r1, stops) {
    var g = c.createRadialGradient(x, y, r0, x, y, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function vShade(hex, amt) { return (I.shade ? I.shade(hex, amt) : hex); }
  function vHanji(c, x, y, w, h, seed) { if (I.hanji) I.hanji(c, x, y, w, h, seed); else { c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x, y, w, h); } }
  function vCloud(c, x, y, s, col, ln) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = col || '#FFF7E4'; c.strokeStyle = ln || 'rgba(140,100,60,.45)'; c.lineWidth = 2.4; c.lineJoin = 'round';
    c.beginPath(); c.arc(-20, 2, 11, Math.PI * 0.5, Math.PI * 1.7); c.arc(-4, -6, 15, Math.PI, Math.PI * 1.9);
    c.arc(16, -2, 12, Math.PI * 1.2, Math.PI * 0.3); c.arc(26, 6, 8, Math.PI * 1.4, Math.PI * 0.6);
    c.lineTo(-20, 12); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(160,110,60,.35)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(-6, 2, 6, 0.3, 2.3); c.stroke(); c.beginPath(); c.arc(12, 4, 5, 0.2, 2.5); c.stroke();
    c.restore();
  }
  function vGlowCache(col) {
    if (glowCache[col]) return glowCache[col];
    var cv = document.createElement('canvas'); cv.width = cv.height = 128;
    var g = cv.getContext('2d');
    var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, vHexA(col, 1)); gr.addColorStop(0.35, vHexA(col, 0.55)); gr.addColorStop(1, vHexA(col, 0));
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    glowCache[col] = cv; return cv;
  }
  var glowCache = {};
  function vGlow(c, x, y, r, col, a) {
    if (!c || !document) return;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = vClamp(a == null ? 1 : a, 0, 1);
    c.drawImage(vGlowCache(col || '#FFF3C4'), x - r, y - r, r * 2, r * 2);
    c.restore();
  }

/* ============================================================================
 *  팔레트/필터 스위처 — none · neon · sepia · mono · ink · sunset
 *  사용: setFilter('neon') → 매 프레임 마지막에 applyFilter(ctx, W, H)
 * ========================================================================== */
  var FILTERS = [
    { id: 'none',   name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '민화 오방색 원본 그대로' },
    { id: 'neon',   name: '네온',   en: 'NEON',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.06) hue-rotate(-14deg)', note: '채도 폭발 · 네온 스테인드글라스' },
    { id: 'sepia',  name: '세피아', en: 'SEPIA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 한지 고문서 · 옛 공방' },
    { id: 'mono',   name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 · 회색으로 굳은 유리 마을' },
    { id: 'ink',    name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 민화 목판화 인쇄' },
    { id: 'sunset', name: '선셋',   en: 'SUNSET',   glyph: '🌇', css: 'sepia(.4) saturate(1.65) hue-rotate(-22deg) contrast(1.1) brightness(1.05)', note: '노을빛 주황 · 단청 산사 물들임' }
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

/* ============================================================================
 *  Portraits — 초상화 8인 × 감정 8종 (Canvas 2D 벡터 · 민화 오방색 × 스테인드글라스 빛줄기)
 * ========================================================================== */
  var WHO = [
    { id: 'danbi',    name: '단비',   tag: '색빛 공방 막내 · 주인공',        col: '#F2B233' },
    { id: 'duri',     name: '두리',   tag: '유리 고양이 · 공방의 안내자',    col: '#7FD3C9' },
    { id: 'tiger',    name: '깜돌',   tag: '호랑이 콤비 형 · 제1공방',       col: '#F08A3C' },
    { id: 'beomsoon', name: '범순',   tag: '호랑이 콤비 동생 · 제1공방',     col: '#E8A03C' },
    { id: 'magpie',   name: '때깔',   tag: '까치 형제 · 제2공방',            col: '#2E6FD9' },
    { id: 'phoenix',  name: '봉아',   tag: '봉황 쌍둥이 · 제3공방',          col: '#D93A3A' },
    { id: 'master',   name: '백유리', tag: '유리 장인 · 제4공방',            col: '#6A3FB5' },
    { id: 'arong',    name: '아롱',   tag: '색빛 잔의 잔령 · 일곱 빛의 맹세', col: '#B23A8C' },
    { id: 'narrator', name: '나레이터', tag: '이야기꾼',                       col: '#C9A46B' }
  ];
  var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
  var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '해학', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };
  var MEDAL_BG = {
    danbi: ['#FFF3D6', '#F2B233'], duri: ['#DFF6F2', '#7FD3C9'], tiger: ['#FFE1B8', '#EA7A32'], beomsoon: ['#FFF0C8', '#E8A03C'],
    magpie: ['#DCEBFA', '#2E6FD9'], phoenix: ['#FFD9C4', '#D93A3A'], master: ['#E8E0FB', '#6A3FB5'], arong: ['#FFF8E0', '#B23A8C'], narrator: ['#F6E7C8', '#C9A46B']
  };

  function faceMouth(c, x, y, w, curve, lw) {
    vInk(c, lw || 1.7); c.beginPath(); c.moveTo(x - w, y);
    c.quadraticCurveTo(x, y + curve * 2.2, x + w, y); c.stroke();
  }
  function openMouth(c, x, y, w, h, fill) {
    c.fillStyle = fill || '#7A2B2B'; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - h * 0.3, x + w, y);
    c.quadraticCurveTo(x + w * 0.6, y + h, x, y + h); c.quadraticCurveTo(x - w * 0.6, y + h, x - w, y); c.closePath(); c.fill();
    vInk(c, 1.6); c.stroke();
    c.fillStyle = '#F28B8B'; vEll(c, x, y + h * 0.62, w * 0.45, h * 0.3); c.fill();
  }
  function roundEye(c, x, y, rx, ry, hi) {
    c.fillStyle = '#231a1a'; vEll(c, x, y, rx, ry); c.fill();
    if (hi !== false) { c.fillStyle = '#FFF'; vCirc(c, x - rx * 0.32, y - ry * 0.42, Math.max(0.7, rx * 0.4)); c.fill(); }
  }
  function happyEye(c, x, y, r) {
    vInk(c, 2.1); c.beginPath(); c.arc(x, y + r * 0.55, r, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
  }
  function wideEye(c, x, y, r) {
    c.fillStyle = '#FFF'; vCirc(c, x, y, r); c.fill(); vInk(c, 1.8); c.stroke();
    c.fillStyle = '#231a1a'; vCirc(c, x + r * 0.1, y, r * 0.32); c.fill();
    c.fillStyle = '#FFF'; vCirc(c, x - r * 0.12, y - r * 0.2, r * 0.14); c.fill();
  }
  function blush(c, x, y, r, a) { c.fillStyle = 'rgba(240,110,110,' + (a == null ? 0.46 : a) + ')'; vEll(c, x, y, r * 1.25, r * 0.8); c.fill(); }
  function sweat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#8FD8F5'; c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(5.5, 1, 0, 6); c.quadraticCurveTo(-5.5, 1, 0, -8); c.closePath(); c.fill();
    vInk(c, 1.4); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; vCirc(c, -1.4, 1.6, 1.3); c.fill(); c.restore();
  }
  function teardrop(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = col || '#7FD8F0'; c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(5, 2, 0, 6.5); c.quadraticCurveTo(-5, 2, 0, -7); c.closePath(); c.fill();
    vInk(c, 1.3, '#2b6f8a'); c.stroke(); c.fillStyle = 'rgba(255,255,255,.85)'; vCirc(c, -1.2, 2, 1.2); c.fill(); c.restore();
  }
  function angerVein(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col || '#E8483C'; c.lineWidth = 2.1; c.lineCap = 'round';
    for (var i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(4, -8); c.quadraticCurveTo(9, -4, 8, 0); c.stroke(); }
    c.restore();
  }
  function sparkle(c, x, y, s, col) {
    c.fillStyle = col || '#FFF6C4'; vStar(c, x, y, s, s * 0.28, 4, 0); c.fill();
  }
  function brows(c, lx, rx, y, inner, outer, lw) {
    vInk(c, lw || 2.2, '#231a1a');
    c.beginPath(); c.moveTo(lx - 4.2, y + outer); c.lineTo(lx + 3.6, y + inner); c.stroke();
    c.beginPath(); c.moveTo(rx + 4.2, y + outer); c.lineTo(rx - 3.6, y + inner); c.stroke();
  }
  function birdBeak(c, x, y, s, open) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (open) {
      vPoly(c, [[-5, -1], [5, -1], [0, 4]]); vFillInk(c, '#F2B233', 1.8);
      vPoly(c, [[-4, 4], [4, 4], [0, 9]]); vFillInk(c, '#D98A1E', 1.8);
      c.fillStyle = '#7A2B2B'; vEll(c, 0, 3.2, 2.6, 1.3); c.fill();
    } else {
      vPoly(c, [[-5, -1], [5, -1], [0, 8]]); vFillInk(c, '#F2B233', 1.9);
      vInk(c, 1.2); c.beginPath(); c.moveTo(-4.4, 1.4); c.lineTo(4.4, 1.4); c.stroke();
    }
    c.restore();
  }

  // ---------------------------------------------------------------- 단비
  function bustDanbi(c, emo, t) {
    // 한복 어깨
    c.fillStyle = '#FFF8EA'; vRR(c, -23, 14, 46, 34, 13); c.fill(); vInk(c, 2.5); c.stroke();
    c.fillStyle = '#E8483C'; c.fillRect(-13, 15, 26, 4);
    for (var ri = 0; ri < 5; ri++) { c.fillStyle = VRAIN[ri]; c.fillRect(-19 + ri * 7.6, 31, 7.6, 3.4); }
    c.strokeStyle = 'rgba(35,26,26,.6)'; c.lineWidth = 1.2; c.strokeRect(-19, 31, 38, 3.4);
    // 머리 뒤 + 옆머리
    c.fillStyle = '#2C2233'; vCirc(c, 0, -2, 18); c.fill(); vInk(c, 2.6); c.stroke();
    vEll(c, -16.5, 7, 4, 9); c.fillStyle = '#2C2233'; c.fill(); vInk(c, 2); c.stroke();
    vEll(c, 16.5, 7, 4, 9); c.fill(); c.stroke();
    // 얼굴
    c.fillStyle = '#FFE2C4'; vCirc(c, 0, 2, 14.2); c.fill(); vInk(c, 2.2); c.stroke();
    // 앞머리
    c.fillStyle = '#2C2233'; c.beginPath(); c.moveTo(-15, -1); c.quadraticCurveTo(-14, -17, 0, -17.5); c.quadraticCurveTo(14, -17, 15, -1);
    c.quadraticCurveTo(8, -9, 2, -5); c.quadraticCurveTo(-4, -11, -15, -1); c.closePath(); c.fill();
    // 오방색 머리띠
    var band = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9'];
    for (var i = 0; i < 4; i++) { c.fillStyle = band[i]; c.fillRect(-14 + i * 7, -13.4 + Math.abs(i - 1.5) * 0.5, 7.2, 4); }
    c.strokeStyle = VINK; c.lineWidth = 1.4; c.strokeRect(-14, -13.7, 28, 4.4);
    vPoly(c, [[13, -13], [23, -19 - Math.sin(t * 4) * 1.2], [20, -9]]); c.fillStyle = '#E8483C'; c.fill(); vInk(c, 1.6); c.stroke();
    // 감정별 얼굴
    var lx = -5.6, rx = 5.6, ey = 3;
    if (emo === 'smile') {
      happyEye(c, lx, ey, 3.2); happyEye(c, rx, ey, 3.2);
      faceMouth(c, 0, 8.6, 4.6, 1.2, 1.9); blush(c, -9.8, 7.6, 2.9); blush(c, 9.8, 7.6, 2.9);
    } else if (emo === 'laugh') {
      happyEye(c, lx, ey - 0.4, 3.6); happyEye(c, rx, ey - 0.4, 3.6);
      openMouth(c, 0, 7.2, 6.2, 7.2, '#7A2B2B'); blush(c, -10, 7.4, 3.1, 0.55); blush(c, 10, 7.4, 3.1, 0.55);
    } else if (emo === 'angry') {
      vInk(c, 2.6); c.beginPath(); c.moveTo(lx - 3.4, ey - 1); c.lineTo(lx + 2.4, ey + 0.6); c.stroke();
      c.beginPath(); c.moveTo(rx + 3.4, ey - 1); c.lineTo(rx - 2.4, ey + 0.6); c.stroke();
      roundEye(c, lx, ey + 0.8, 2.2, 1.9, false); roundEye(c, rx, ey + 0.8, 2.2, 1.9, false);
      brows(c, lx, rx, -4.4, 2.4, -1.2, 2.4);
      faceMouth(c, 0, 10.4, 4.2, -1.4, 1.9); angerVein(c, 15, -11, 0.9, '#E8483C');
    } else if (emo === 'shock') {
      wideEye(c, lx, ey, 4.3); wideEye(c, rx, ey, 4.3);
      c.fillStyle = '#5A2222'; vEll(c, 0, 10.2, 2.6, 3.2); c.fill(); vInk(c, 1.5); c.stroke();
      brows(c, lx, rx, -7, 0.4, -1.6, 2.1); sweat(c, 13.5, -6, 0.9);
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.8, 2.4, 2.8); roundEye(c, rx, ey + 0.8, 2.4, 2.8);
      vInk(c, 1.8); c.beginPath(); c.moveTo(lx - 3.6, ey - 0.4); c.lineTo(lx + 3.6, ey - 1.8); c.stroke();
      c.beginPath(); c.moveTo(rx + 3.6, ey - 0.4); c.lineTo(rx - 3.6, ey - 1.8); c.stroke();
      brows(c, lx, rx, -4.6, -2.2, 0.8, 2.1);
      faceMouth(c, 0, 10.8, 3.6, -1.6, 1.8);
    } else if (emo === 'resolve') {
      roundEye(c, lx, ey, 2.7, 3.3); roundEye(c, rx, ey, 2.7, 3.3);
      sparkle(c, lx - 0.8, ey - 1.2, 1.8, '#FFF6C4'); sparkle(c, rx - 0.8, ey - 1.2, 1.8, '#FFF6C4');
      brows(c, lx, rx, -4.6, 2.0, -1.6, 2.4);
      faceMouth(c, 0, 9.8, 4.4, 0.5, 1.9); blush(c, -10, 7.8, 2.4, 0.3); blush(c, 10, 7.8, 2.4, 0.3);
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.6, 2.4, 2.9); roundEye(c, rx, ey + 0.6, 2.4, 2.9);
      brows(c, lx, rx, -4.6, -2.2, 0.8, 2.1);
      teardrop(c, lx, ey + 7.4 + Math.sin(t * 5) * 0.6, 0.78); teardrop(c, rx, ey + 8.6 + Math.cos(t * 4) * 0.6, 0.66);
      vInk(c, 1.8); c.beginPath(); c.moveTo(-3.8, 10.8); c.quadraticCurveTo(-1.8, 9.6, 0, 10.8); c.quadraticCurveTo(1.8, 12, 3.8, 10.8); c.stroke();
    } else {
      roundEye(c, lx, ey, 2.5, 3.4); roundEye(c, rx, ey, 2.5, 3.4);
      brows(c, lx, rx, -4.8, -0.4, -1.0, 1.9);
      faceMouth(c, 0, 8.8, 4.2, 1.1, 1.8); blush(c, -9.6, 7.8, 2.6, 0.42); blush(c, 9.6, 7.8, 2.6, 0.42);
    }
  }

  // ---------------------------------------------------------------- 두리 (유리 고양이)
  function bustDuri(c, emo, t) {
    // 몸통
    c.fillStyle = '#BFEFE8'; vEll(c, 0, 26, 19, 20); c.fill(); vInk(c, 2.6); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; vEll(c, -6, 22, 5.4, 10); c.fill();
    var oc = ['#E8483C', '#F2B233', '#2E6FD9', '#2F8F6B'];
    for (var i = 0; i < 4; i++) { c.fillStyle = oc[i]; vCirc(c, -9 + i * 6, 36, 2.6); c.fill(); }
    // 꼬리
    vInk(c, 7.6, VINK); c.beginPath(); c.moveTo(-17, 18); c.quadraticCurveTo(-38, 14 + Math.sin(t * 3) * 4, -34, -10); c.stroke();
    vInk(c, 4.8, '#9FE2DA'); c.beginPath(); c.moveTo(-17, 18); c.quadraticCurveTo(-38, 14 + Math.sin(t * 3) * 4, -34, -10); c.stroke();
    // 귀 (감정에 따라 처짐)
    var droop = (emo === 'sad' || emo === 'tear') ? 6 : 0;
    vPoly(c, [[-15, -24], [-10 - droop, -44 + droop * 2], [0, -30]]); vFillInk(c, '#DFF6F2', 2.3);
    vPoly(c, [[15, -24], [10 + droop, -44 + droop * 2], [0, -30]]); vFillInk(c, '#DFF6F2', 2.3);
    c.fillStyle = '#F2A0B0'; vPoly(c, [[-11.5, -27], [-9.5 - droop * 0.6, -37 + droop * 1.4], [-4, -30]]); c.fill();
    vPoly(c, [[11.5, -27], [9.5 + droop * 0.6, -37 + droop * 1.4], [4, -30]]); c.fill();
    // 머리
    c.fillStyle = '#DFF6F2'; vCirc(c, 0, -17, 15.6); c.fill(); vInk(c, 2.6); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; vEll(c, -5.5, -24, 5, 3.2); c.fill();
    // 눈
    var lx = -5.8, rx = 5.8, ey = -18;
    if (emo === 'smile') { happyEye(c, lx, ey, 3.2); happyEye(c, rx, ey, 3.2); blush(c, -10.4, -12.4, 2.8); blush(c, 10.4, -12.4, 2.8); }
    else if (emo === 'laugh') { happyEye(c, lx, ey - 0.4, 3.6); happyEye(c, rx, ey - 0.4, 3.6); openMouth(c, 0, -11.4, 5, 5.6, '#7A2B2B'); sparkle(c, -16, -32, 3.4, '#FFF6C4'); sparkle(c, 17, -28, 2.6, '#FFF6C4'); }
    else if (emo === 'angry') {
      vInk(c, 2.4); c.beginPath(); c.moveTo(lx - 3.4, ey - 0.6); c.lineTo(lx + 2.2, ey + 0.6); c.stroke();
      c.beginPath(); c.moveTo(rx + 3.4, ey - 0.6); c.lineTo(rx - 2.2, ey + 0.6); c.stroke();
      roundEye(c, lx, ey + 0.9, 2.1, 1.8, false); roundEye(c, rx, ey + 0.9, 2.1, 1.8, false);
      brows(c, lx, rx, -25.4, 2.2, -1.4, 2.4); angerVein(c, 16, -30, 0.9);
      faceMouth(c, 0, -10.4, 3.6, -1.4, 1.8);
    } else if (emo === 'shock') {
      wideEye(c, lx, ey, 4.2); wideEye(c, rx, ey, 4.2);
      c.fillStyle = '#5A2222'; vEll(c, 0, -10.6, 2.4, 3); c.fill(); vInk(c, 1.5); c.stroke();
      vInk(c, 1.9); c.beginPath(); c.moveTo(-18, -36); c.lineTo(-15, -41); c.lineTo(-12, -36); c.lineTo(-9, -42); c.lineTo(-6, -36); c.stroke(); // 털 부풂
      sweat(c, 14, -29, 0.9);
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.8, 2.4, 2.8); roundEye(c, rx, ey + 0.8, 2.4, 2.8);
      brows(c, lx, rx, -25, -2, 0.8, 2);
      faceMouth(c, 0, -10.4, 3.4, -1.5, 1.8);
    } else if (emo === 'resolve') {
      roundEye(c, lx, ey, 2.6, 3.2); roundEye(c, rx, ey, 2.6, 3.2);
      sparkle(c, lx - 0.8, ey - 1.2, 1.8); sparkle(c, rx - 0.8, ey - 1.2, 1.8);
      brows(c, lx, rx, -25.2, 2.0, -1.4, 2.2); faceMouth(c, 0, -11.2, 4, 0.5, 1.8);
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.6, 2.4, 2.8); roundEye(c, rx, ey + 0.6, 2.4, 2.8);
      brows(c, lx, rx, -25, -2, 0.8, 2); teardrop(c, lx, ey + 7, 0.75); teardrop(c, rx, ey + 8, 0.64);
    } else {
      roundEye(c, lx, ey, 2.6, 3.6); roundEye(c, rx, ey, 2.6, 3.6);
      vPoly(c, [[-2.2, -13.6], [2.2, -13.6], [0, -11]]); c.fillStyle = '#E8483C'; c.fill();
      vInk(c, 1.6); c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(-3, -8, -5.6, -10); c.stroke(); c.beginPath(); c.moveTo(0, -11); c.quadraticCurveTo(3, -8, 5.6, -10); c.stroke();
      blush(c, -10.4, -12.4, 2.4, 0.34); blush(c, 10.4, -12.4, 2.4, 0.34);
    }
    // 수염
    vInk(c, 1.2, 'rgba(35,26,26,.55)');
    c.beginPath(); c.moveTo(-10, -13); c.lineTo(-20, -15); c.stroke(); c.beginPath(); c.moveTo(-10, -11); c.lineTo(-20, -9); c.stroke();
    c.beginPath(); c.moveTo(10, -13); c.lineTo(20, -15); c.stroke(); c.beginPath(); c.moveTo(10, -11); c.lineTo(20, -9); c.stroke();
    if (emo === 'calm' || emo === 'smile' || emo === 'laugh') { vPoly(c, [[-2.2, -13.6], [2.2, -13.6], [0, -11]]); c.fillStyle = '#E8483C'; c.fill(); }
  }

  // ---------------------------------------------------------------- 호랑이 (깜돌 · 범순)
  function bustTiger(c, emo, t, young) {
    var main = young ? '#F7A64B' : '#F08A3C', cream = '#FFF4E0', stripe = '#3A2418';
    // 어깨 + 조끼
    c.fillStyle = young ? '#2F8F6B' : '#2E6FD9'; vRR(c, -24, 14, 48, 34, 13); c.fill(); vInk(c, 2.5); c.stroke();
    c.fillStyle = young ? '#F2B233' : '#FFF3D6'; vRR(c, -7, 16, 14, 20, 4); c.fill(); vInk(c, 1.6); c.stroke();
    if (!young) { // 깜돌: 어깨 망토 + 금실
      c.fillStyle = '#E8483C'; vPoly(c, [[-25, 16], [25, 16], [18, 28], [0, 22], [-18, 28]]); c.fill(); vInk(c, 2); c.stroke();
    } else { // 범순: 방울 목걸이
      vInk(c, 2.4, '#8A5A2B'); c.beginPath(); c.moveTo(-10, 17); c.quadraticCurveTo(0, 25, 10, 17); c.stroke();
      c.fillStyle = '#F2B233'; vCirc(c, 0, 25, 5.2); c.fill(); vInk(c, 1.8); c.stroke();
      c.fillStyle = '#FFF3D6'; vCirc(c, -1.6, 23.4, 1.4); c.fill(); vInk(c, 1.2); c.beginPath(); c.moveTo(-3, 27); c.lineTo(3, 27); c.stroke();
    }
    // 귀
    vCirc(c, -12.5, -13, young ? 6.8 : 6.4); c.fillStyle = main; c.fill(); vInk(c, 2.3); c.stroke();
    vCirc(c, 12.5, -13, young ? 6.8 : 6.4); c.fillStyle = main; c.fill(); vInk(c, 2.3); c.stroke();
    c.fillStyle = '#FFF3D6'; vCirc(c, -12.5, -13, 3.1); c.fill(); vCirc(c, 12.5, -13, 3.1); c.fill();
    if (!young) { // 깜돌 왼쪽 귀 노치
      c.fillStyle = '#1E1638'; vPoly(c, [[-17.5, -16.5], [-14.5, -10.5], [-9.4, -15.6]]); c.fill();
    }
    // 얼굴
    c.fillStyle = main; vCirc(c, 0, 0, 17.4); c.fill(); vInk(c, 2.6); c.stroke();
    // 이마 호랑이 王 점무늬
    vInk(c, 2.4, stripe);
    c.beginPath(); c.moveTo(-4, -13.6); c.lineTo(-4, -8.4); c.stroke(); c.beginPath(); c.moveTo(0, -15); c.lineTo(0, -8); c.stroke(); c.beginPath(); c.moveTo(4, -13.6); c.lineTo(4, -8.4); c.stroke();
    c.beginPath(); c.moveTo(-5.4, -11); c.lineTo(5.4, -11); c.stroke();
    // 볼 줄무늬
    c.beginPath(); c.moveTo(-16.6, 0.4); c.lineTo(-10.6, 0.6); c.stroke(); c.beginPath(); c.moveTo(-16, 5); c.lineTo(-11.6, 4.4); c.stroke();
    c.beginPath(); c.moveTo(16.6, 0.4); c.lineTo(10.6, 0.6); c.stroke(); c.beginPath(); c.moveTo(16, 5); c.lineTo(11.6, 4.4); c.stroke();
    // 흰 주둥이
    c.fillStyle = cream; vEll(c, 0, 6.4, young ? 10 : 10.4, 7.6); c.fill(); vInk(c, 1.8); c.stroke();
    // 눈
    var lx = -6.6, rx = 6.6, ey = young ? -1.2 : -2;
    if (emo === 'smile') { happyEye(c, lx, ey, 3.1); happyEye(c, rx, ey, 3.1); blush(c, -11, 5.4, 2.8); blush(c, 11, 5.4, 2.8); }
    else if (emo === 'laugh') { happyEye(c, lx, ey - 0.4, 3.6); happyEye(c, rx, ey - 0.4, 3.6); openMouth(c, 0, 5.4, 7, 7.4, '#7A2B2B'); blush(c, -11.4, 5, 3, 0.5); blush(c, 11.4, 5, 3, 0.5); }
    else if (emo === 'angry') {
      brows(c, lx, rx, young ? -7.6 : -7.8, 2.6, -1.6, 2.6);
      roundEye(c, lx, ey + 1, 2.4, 2.1, false); roundEye(c, rx, ey + 1, 2.4, 2.1, false);
      // 이빨 낀 입
      c.fillStyle = '#FFF'; vPoly(c, [[-5, 7.4], [5, 7.4], [3, 11.4], [-3, 11.4]]); c.fill(); vInk(c, 1.6); c.stroke();
      c.beginPath(); c.moveTo(0, 7.4); c.lineTo(0, 11.4); c.stroke();
      angerVein(c, 15.6, -11, 0.95);
    } else if (emo === 'shock') {
      wideEye(c, lx, ey - 0.4, 4.2); wideEye(c, rx, ey - 0.4, 4.2);
      c.fillStyle = '#5A2222'; vEll(c, 0, 9.6, 2.4, 3); c.fill(); vInk(c, 1.5); c.stroke();
      sweat(c, 14, -6, 0.92);
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.6, 2.4, 2.8); roundEye(c, rx, ey + 0.6, 2.4, 2.8);
      brows(c, lx, rx, -7.4, -2.4, 0.8, 2.2);
      vInk(c, 1.6); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-4, 9.8, -7.4, 7.2); c.stroke(); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(4, 9.8, 7.4, 7.2); c.stroke();
    } else if (emo === 'resolve') {
      roundEye(c, lx, ey, 2.5, 3.0); roundEye(c, rx, ey, 2.5, 3.0);
      sparkle(c, lx - 0.8, ey - 1.2, 1.8); sparkle(c, rx - 0.8, ey - 1.2, 1.8);
      brows(c, lx, rx, -7.6, 2.2, -1.6, 2.5);
      vInk(c, 1.8); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-4, 9.4, -7, 7); c.stroke(); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(4, 9.4, 7, 7); c.stroke();
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.6, 2.4, 2.8); roundEye(c, rx, ey + 0.6, 2.4, 2.8);
      brows(c, lx, rx, -7.4, -2.4, 0.8, 2.2);
      teardrop(c, lx, ey + 7.4, 0.78); teardrop(c, rx, ey + 8.4, 0.66);
      vInk(c, 1.6); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-4, 9.6, -7, 7.4); c.stroke(); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(4, 9.6, 7, 7.4); c.stroke();
    } else {
      roundEye(c, lx, ey, 2.3, 2.9); roundEye(c, rx, ey, 2.3, 2.9);
      brows(c, lx, rx, young ? -7.6 : -7.8, -0.4, -1.4, 1.9);
      // 해학 웃음 입
      vInk(c, 1.8); c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-4, 9.6 - (young ? 0 : 0.6), -7.2, 7); c.stroke();
      c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(4, 9.6 - (young ? 0 : 0.6), 7.2, 7); c.stroke();
      if (!young) { c.fillStyle = '#FFF'; vPoly(c, [[-4.2, 8], [-2.6, 11], [-1, 8]]); c.fill(); vPoly(c, [[4.2, 8], [2.6, 11], [1, 8]]); c.fill(); }
      blush(c, -11, 5.2, 2.4, 0.32); blush(c, 11, 5.2, 2.4, 0.32);
    }
    // 코 (빨간 삼각)
    vPoly(c, [[-2.8, 2], [2.8, 2], [0, 5.2]]); c.fillStyle = '#E8483C'; c.fill(); vInk(c, 1.2); c.stroke();
    // 수염
    vInk(c, 1.3, 'rgba(35,26,26,.7)');
    c.beginPath(); c.moveTo(-10.6, 5); c.lineTo(-19.6, 3); c.stroke(); c.beginPath(); c.moveTo(-10.6, 7); c.lineTo(-19.6, 9); c.stroke();
    c.beginPath(); c.moveTo(10.6, 5); c.lineTo(19.6, 3); c.stroke(); c.beginPath(); c.moveTo(10.6, 7); c.lineTo(19.6, 9); c.stroke();
  }

  // ---------------------------------------------------------------- 까치 (때깔)
  function bustMagpie(c, emo, t) {
    // 깃옷 어깨
    c.fillStyle = '#1F2A44'; vRR(c, -22, 14, 44, 34, 13); c.fill(); vInk(c, 2.5); c.stroke();
    c.fillStyle = '#2E6FD9'; vPoly(c, [[-20, 16], [-4, 16], [-13, 36]]); c.fill(); vInk(c, 1.6); c.stroke(); // 파란 날개 깃
    c.fillStyle = '#FFF8EC'; vEll(c, 2, 30, 12, 9); c.fill(); vInk(c, 1.8); c.stroke();
    // 꼬리깃
    vInk(c, 5.4, '#1F2A44'); c.beginPath(); c.moveTo(14, 18); c.quadraticCurveTo(32, 22, 36, 38); c.stroke();
    vInk(c, 2.4, '#2E6FD9'); c.beginPath(); c.moveTo(14, 20); c.quadraticCurveTo(30, 24, 34, 38); c.stroke();
    // 머리
    c.fillStyle = '#FFF8EC'; vCirc(c, 0, 0, 16.2); c.fill(); vInk(c, 2.6); c.stroke();
    // 검은 두건 (민화 까치)
    c.fillStyle = '#1F2A44'; c.beginPath(); c.arc(0, 0, 16.2, Math.PI * 0.98, Math.PI * 2.02); c.closePath(); c.fill(); vInk(c, 2.2); c.stroke();
    c.fillStyle = '#2E6FD9'; vEll(c, 0, -9.4, 9.4, 3.6); c.fill();
    // 정수리 깃 뭉치
    vPoly(c, [[-4, -15.6], [-7, -24], [0, -18.4], [5, -24], [5.4, -15.2]]); c.fillStyle = '#1F2A44'; c.fill(); vInk(c, 1.8); c.stroke();
    // 눈
    var lx = -6, rx = 6, ey = 0.4;
    if (emo === 'smile') { happyEye(c, lx, ey, 3.1); happyEye(c, rx, ey, 3.1); blush(c, -10.8, 6.4, 2.7); blush(c, 10.8, 6.4, 2.7); }
    else if (emo === 'laugh') { happyEye(c, lx, ey - 0.4, 3.5); happyEye(c, rx, ey - 0.4, 3.5); blush(c, -11, 6.2, 2.9, 0.5); blush(c, 11, 6.2, 2.9, 0.5); }
    else if (emo === 'angry') {
      vInk(c, 2.4); c.beginPath(); c.moveTo(lx - 3.4, ey - 2); c.lineTo(lx + 2.4, ey - 0.4); c.stroke(); c.beginPath(); c.moveTo(rx + 3.4, ey - 2); c.lineTo(rx - 2.4, ey - 0.4); c.stroke();
      roundEye(c, lx, ey + 0.6, 2.0, 1.8, false); roundEye(c, rx, ey + 0.6, 2.0, 1.8, false); angerVein(c, 16, -10, 0.9);
    } else if (emo === 'shock') {
      wideEye(c, lx, ey, 4.4); wideEye(c, rx, ey, 4.4); sweat(c, 14, -5, 0.9);
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.6, 2.3, 2.6); roundEye(c, rx, ey + 0.6, 2.3, 2.6);
      brows(c, lx, rx, -5.4, -2, 0.8, 2);
    } else if (emo === 'resolve') {
      roundEye(c, lx, ey, 2.4, 2.9); roundEye(c, rx, ey, 2.4, 2.9); sparkle(c, lx - 0.8, ey - 1.2, 1.8); sparkle(c, rx - 0.8, ey - 1.2, 1.8);
      brows(c, lx, rx, -5.6, 2.0, -1.4, 2.2);
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.5, 2.2, 2.6); roundEye(c, rx, ey + 0.5, 2.2, 2.6); brows(c, lx, rx, -5.4, -2, 0.8, 2);
      teardrop(c, lx, ey + 6.8, 0.72);
    } else {
      c.fillStyle = '#FFF'; vCirc(c, lx, ey, 3.7); c.fill(); vInk(c, 1.5); c.stroke(); vCirc(c, rx, ey, 3.7); c.fill(); c.stroke();
      c.fillStyle = '#231a1a'; vCirc(c, lx - 0.4, ey, 2.1); c.fill(); vCirc(c, rx + 0.4, ey, 2.1); c.fill();
      c.fillStyle = '#FFF'; vCirc(c, lx - 0.6, ey - 0.8, 0.8); c.fill(); vCirc(c, rx + 0.2, ey - 0.8, 0.8); c.fill();
      blush(c, -10.8, 6.2, 2.5, 0.36); blush(c, 10.8, 6.2, 2.5, 0.36);
    }
    // 부리
    birdBeak(c, 0, 3.8, 1.0, emo === 'laugh' || emo === 'shock' || emo === 'angry');
  }

  // ---------------------------------------------------------------- 봉황 (봉아)
  function bustPhoenix(c, emo, t) {
    var crestCol = emo === 'angry' ? '#E8483C' : (emo === 'sad' || emo === 'tear' ? '#C7703A' : '#F2B233');
    var crestLen = (emo === 'angry' ? 1.22 : (emo === 'shock' ? 0.76 : (emo === 'sad' || emo === 'tear' ? 0.82 : 1)));
    var sway = Math.sin(t * 2.4) * 1.4;
    // 불꽃 관우 (다섯 깃)
    for (var f = -2; f <= 2; f++) {
      c.fillStyle = f === 0 ? '#F2B233' : (Math.abs(f) === 1 ? '#E8483C' : '#B23A8C');
      c.beginPath(); c.moveTo(f * 4.6, -12);
      c.quadraticCurveTo(f * 12 + sway, -26 * crestLen, f * 9 + sway, -35 * crestLen - (2 - Math.abs(f)) * 2);
      c.quadraticCurveTo(f * 3 + sway * 0.5, -23 * crestLen, f * 1.2, -12); c.closePath(); c.fill(); vInk(c, 1.7);
    }
    // 깃옷 어깨 (불꽃 망토)
    c.fillStyle = '#D93A3A'; vRR(c, -23, 14, 46, 34, 13); c.fill(); vInk(c, 2.5); c.stroke();
    c.fillStyle = '#F2B233'; vPoly(c, [[-22, 16], [-10, 16], [-17, 34]]); c.fill(); vInk(c, 1.6); c.stroke();
    c.fillStyle = '#FFF3D6'; vEll(c, 3, 30, 11, 9); c.fill(); vInk(c, 1.8); c.stroke();
    c.fillStyle = '#E8483C'; vCirc(c, 3, 30, 3); c.fill();
    // 날개 깃 장식 뒤
    c.fillStyle = '#F2B233'; vPoly(c, [[-18, 4], [-34, -4], [-30, 10], [-36, 18], [-18, 20]]); c.fill(); vInk(c, 2); c.stroke();
    c.fillStyle = '#E8483C'; vPoly(c, [[18, 4], [34, -4], [30, 10], [36, 18], [18, 20]]); c.fill(); c.stroke();
    // 얼굴
    c.fillStyle = '#D93A3A'; vCirc(c, 0, 0, 16.6); c.fill(); vInk(c, 2.6); c.stroke();
    c.fillStyle = '#FFD9A0'; vEll(c, 0, 5, 10.4, 8.2); c.fill(); vInk(c, 1.8); c.stroke();
    // 눈
    var lx = -6.6, rx = 6.6, ey = -1.6;
    if (emo === 'smile') { happyEye(c, lx, ey, 3.1); happyEye(c, rx, ey, 3.1); blush(c, -11, 4.4, 2.7); blush(c, 11, 4.4, 2.7); }
    else if (emo === 'laugh') { happyEye(c, lx, ey - 0.4, 3.5); happyEye(c, rx, ey - 0.4, 3.5); blush(c, -11, 4.4, 2.9, 0.5); blush(c, 11, 4.4, 2.9, 0.5); }
    else if (emo === 'angry') {
      vPoly(c, [[-11, -4.4], [-3, -6.4], [-4, -0.4], [-10.4, 0.8]]); vFillInk(c, '#FFF', 1.4);
      vPoly(c, [[11, -4.4], [3, -6.4], [4, -0.4], [10.4, 0.8]]); vFillInk(c, '#FFF', 1.4);
      c.fillStyle = '#231a1a'; vCirc(c, -6.6, -2.4, 1.9); c.fill(); vCirc(c, 6.6, -2.4, 1.9); c.fill();
      brows(c, lx, rx, -8.2, 2.8, -1.8, 2.5); angerVein(c, 15.6, -10, 0.95);
    } else if (emo === 'shock') {
      wideEye(c, lx, ey + 0.4, 4.0); wideEye(c, rx, ey + 0.4, 4.0); sweat(c, 14, -6, 0.9);
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.8, 2.3, 2.7); roundEye(c, rx, ey + 0.8, 2.3, 2.7); brows(c, lx, rx, -7.6, -2.2, 0.8, 2.1);
    } else if (emo === 'resolve') {
      vPoly(c, [[-11, -4.6], [-3, -6.4], [-4, -0.2], [-10.4, 1.2]]); vFillInk(c, '#FFF', 1.4);
      vPoly(c, [[11, -4.6], [3, -6.4], [4, -0.2], [10.4, 1.2]]); vFillInk(c, '#FFF', 1.4);
      c.fillStyle = '#231a1a'; vCirc(c, -6.6, -2.2, 1.9); c.fill(); vCirc(c, 6.6, -2.2, 1.9); c.fill();
      sparkle(c, -7.4, -3.4, 1.8); sparkle(c, 5.8, -3.4, 1.8);
      brows(c, lx, rx, -8.2, 2.4, -1.8, 2.4);
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.8, 2.3, 2.7); roundEye(c, rx, ey + 0.8, 2.3, 2.7); brows(c, lx, rx, -7.6, -2.2, 0.8, 2.1);
      teardrop(c, lx, ey + 7, 0.76); teardrop(c, rx, ey + 8, 0.64);
    } else {
      vPoly(c, [[-11, -4.4], [-3, -6.2], [-4, -0.4], [-10.4, 1]]); vFillInk(c, '#FFF', 1.4);
      vPoly(c, [[11, -4.4], [3, -6.2], [4, -0.4], [10.4, 1]]); vFillInk(c, '#FFF', 1.4);
      c.fillStyle = '#231a1a'; vCirc(c, -6.6, -2.2, 1.9); c.fill(); vCirc(c, 6.6, -2.2, 1.9); c.fill();
      c.fillStyle = '#FFF'; vCirc(c, -7.2, -2.9, 0.7); c.fill(); vCirc(c, 6, -2.9, 0.7); c.fill();
    }
    // 부리
    birdBeak(c, 0, 4.2, 0.95, emo === 'laugh' || emo === 'shock' || emo === 'angry');
    // 볼 깃
    vInk(c, 2, '#F2B233'); c.beginPath(); c.moveTo(-15, 2); c.lineTo(-20, -2); c.stroke(); c.beginPath(); c.moveTo(15, 2); c.lineTo(20, -2); c.stroke();
  }

  // ---------------------------------------------------------------- 백유리 (유리 장인)
  function bustMaster(c, emo, t) {
    // 유리 장인의 두루마기
    c.fillStyle = '#EDE6FA'; vRR(c, -25, 14, 50, 36, 14); c.fill(); vInk(c, 2.5); c.stroke();
    c.fillStyle = '#6A3FB5'; vPoly(c, [[-25, 16], [25, 16], [15, 40], [0, 26], [-15, 40]]); c.fill(); vInk(c, 2); c.stroke();
    c.fillStyle = '#F2B233'; vCirc(c, 0, 32, 4.6); c.fill(); vInk(c, 1.6); c.stroke();
    c.fillStyle = '#7FD3C9'; vCirc(c, -1.2, 30.8, 1.5); c.fill();
    // 흰 수염 (뒤)
    c.fillStyle = '#F6F1FF'; c.beginPath(); c.moveTo(-12, 8); c.quadraticCurveTo(0, 42, 12, 8); c.quadraticCurveTo(6, 17, 0, 15); c.quadraticCurveTo(-6, 17, -12, 8); c.closePath(); c.fill(); vInk(c, 2.2); c.stroke();
    // 얼굴
    c.fillStyle = '#FFE6CC'; vCirc(c, 0, 0, 15.6); c.fill(); vInk(c, 2.4); c.stroke();
    // 백발 + 관
    c.fillStyle = '#F6F1FF'; c.beginPath(); c.arc(0, -2, 16.8, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(10, -8); c.quadraticCurveTo(0, -14, -10, -8); c.closePath(); c.fill(); vInk(c, 2.2); c.stroke();
    c.fillStyle = '#6A3FB5'; vRR(c, -11, -24, 22, 9, 3.4); c.fill(); vInk(c, 2); c.stroke();
    c.fillStyle = '#F2B233'; vCirc(c, 0, -19.6, 2.5); c.fill(); vInk(c, 1.2); c.stroke();
    // 안경 렌즈 (감정에 따라 반짝)
    c.fillStyle = 'rgba(200,230,255,.5)'; vCirc(c, -6.6, 0.4, 4.5); c.fill(); vCirc(c, 6.6, 0.4, 4.5); c.fill();
    if (emo === 'shock' || emo === 'resolve') { c.fillStyle = 'rgba(255,255,255,.9)'; vPoly(c, [[-10, -1], [-7, -4.4], [-5, -4.2], [-9, 1.4]]); c.fill(); vPoly(c, [[3, -1], [6, -4.4], [8, -4.2], [4, 1.4]]); c.fill(); }
    // 눈 (안경 안)
    var lx = -6.6, rx = 6.6, ey = 0.4;
    if (emo === 'smile' || emo === 'laugh') { happyEye(c, lx, ey, 2.6); happyEye(c, rx, ey, 2.6); }
    else if (emo === 'angry') { vInk(c, 2.4); c.beginPath(); c.moveTo(lx - 3.4, ey - 2); c.lineTo(lx + 2.2, ey - 0.6); c.stroke(); c.beginPath(); c.moveTo(rx + 3.4, ey - 2); c.lineTo(rx - 2.2, ey - 0.6); c.stroke(); roundEye(c, lx, ey + 0.6, 2, 1.8, false); roundEye(c, rx, ey + 0.6, 2, 1.8, false); angerVein(c, 15.4, -11, 0.9); }
    else if (emo === 'shock') { roundEye(c, lx, ey, 2.6, 3.2, false); roundEye(c, rx, ey, 2.6, 3.2, false); }
    else if (emo === 'sad' || emo === 'tear') { roundEye(c, lx, ey + 0.5, 2.2, 2.6); roundEye(c, rx, ey + 0.5, 2.2, 2.6); brows(c, lx, rx, -5, -2, 0.8, 2.2, '#DDD6EE'); }
    else if (emo === 'resolve') { roundEye(c, lx, ey, 2.4, 2.8); roundEye(c, rx, ey, 2.4, 2.8); brows(c, lx, rx, -5.2, 2.0, -1.6, 2.3, '#DDD6EE'); }
    else { roundEye(c, lx, ey, 1.9, 2.3); roundEye(c, rx, ey, 1.9, 2.3); }
    // 안경테
    c.strokeStyle = '#6A3FB5'; c.lineWidth = 2.2; vCirc(c, -6.6, 0.4, 5.5); c.stroke(); vCirc(c, 6.6, 0.4, 5.5); c.stroke();
    c.beginPath(); c.moveTo(-1.2, 0.4); c.lineTo(1.2, 0.4); c.stroke();
    // 콧수염
    c.fillStyle = '#F6F1FF'; c.beginPath(); c.moveTo(0, 5); c.quadraticCurveTo(-10, 5, -13.4, 10.4); c.quadraticCurveTo(-5, 10.4, 0, 7.2); c.quadraticCurveTo(5, 10.4, 13.4, 10.4); c.quadraticCurveTo(10, 5, 0, 5); c.closePath(); c.fill(); vInk(c, 1.8); c.stroke();
    // 입 (수염 아래)
    if (emo === 'laugh') { openMouth(c, 0, 9.4, 4.6, 4.6, '#7A2B2B'); }
    else if (emo === 'angry') { faceMouth(c, 0, 11.6, 3.6, -1.3, 1.8); }
    else if (emo === 'shock') { c.fillStyle = '#5A2222'; vEll(c, 0, 10.8, 2.2, 2.8); c.fill(); }
    else if (emo === 'sad' || emo === 'tear') { faceMouth(c, 0, 11.2, 3.4, -1.4, 1.8); if (emo === 'tear') teardrop(c, -6.8, 6.6, 0.7); }
    else if (emo === 'resolve') { faceMouth(c, 0, 10.6, 4, 0.4, 1.8); }
    else if (emo === 'smile') { faceMouth(c, 0, 10.2, 4.2, 1.1, 1.8); }
    else { faceMouth(c, 0, 10.4, 3.6, 0.6, 1.7); }
  }

  // ---------------------------------------------------------------- 아롱 (색빛 잔의 잔령)
  function bustArong(c, emo, t) {
    var spin = t * 0.7;
    // 일곱 빛의 후광 고리
    for (var i = 0; i < 7; i++) {
      var a = spin + i * TAU / 7;
      c.strokeStyle = VRAIN[i]; c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.arc(Math.cos(a) * 2, Math.sin(a) * 2, 25, a - 0.36, a + 0.36); c.stroke();
    }
    // 후광 광채
    if (c.createRadialGradient) { /* noop */ }
    // 잔 모양 몸통
    c.fillStyle = 'rgba(255,248,230,.92)'; c.beginPath(); c.moveTo(-15, 16); c.quadraticCurveTo(-20, 38, 0, 42); c.quadraticCurveTo(20, 38, 15, 16); c.closePath(); c.fill(); vInk(c, 2.3);
    c.fillStyle = '#F2B233'; vRR(c, -3.5, 40, 7, 9, 2); c.fill(); vInk(c, 1.8); c.stroke(); vEll(c, 0, 52, 11, 3.4); c.fill(); c.stroke();
    for (var k = 0; k < 5; k++) { c.fillStyle = VRAIN[k]; vRR(c, -12 + k * 5, 22, 4.6, 12, 1.6); c.fill(); }
    // 얼굴 (유리 가면)
    c.fillStyle = '#FFFDF4'; vCirc(c, 0, 0, 16.2); c.fill(); vInk(c, 2.4, '#6A3FB5'); c.stroke();
    c.fillStyle = 'rgba(164,224,255,.5)'; vEll(c, -5, -7, 6, 4.2); c.fill();
    // 일곱 빛 왕관
    for (var q = 0; q < 7; q++) {
      var ca = -Math.PI / 2 + (q - 3) * 0.32;
      c.fillStyle = VRAIN[q];
      vPoly(c, [[Math.cos(ca - 0.08) * 14, Math.sin(ca - 0.08) * 14 - 0], [Math.cos(ca) * 25, Math.sin(ca) * 25], [Math.cos(ca + 0.08) * 14, Math.sin(ca + 0.08) * 14]]); c.fill();
    }
    // 눈 · 입
    var lx = -6, rx = 6, ey = 0;
    if (emo === 'smile') { happyEye(c, lx, ey, 3); happyEye(c, rx, ey, 3); faceMouth(c, 0, 7.4, 4, 1.1, 1.8); }
    else if (emo === 'laugh') { happyEye(c, lx, ey - 0.4, 3.4); happyEye(c, rx, ey - 0.4, 3.4); openMouth(c, 0, 6.2, 4.8, 5.4, '#7A2B2B'); sparkle(c, -18, -18, 3.4, '#FFF6C4'); sparkle(c, 18, -14, 2.8, '#FFF6C4'); }
    else if (emo === 'angry') {
      vInk(c, 2.2, '#E8483C'); c.beginPath(); c.moveTo(lx - 3.4, ey - 2); c.lineTo(lx + 2.4, ey - 0.4); c.stroke(); c.beginPath(); c.moveTo(rx + 3.4, ey - 2); c.lineTo(rx - 2.4, ey - 0.4); c.stroke();
      c.fillStyle = '#E8483C'; vEll(c, lx, ey + 0.8, 2.2, 1.8); c.fill(); vEll(c, rx, ey + 0.8, 2.2, 1.8); c.fill();
      faceMouth(c, 0, 8.4, 3.6, -1.3, 1.8); angerVein(c, 15.4, -10, 0.9);
    } else if (emo === 'shock') {
      wideEye(c, lx, ey, 4.0); wideEye(c, rx, ey, 4.0);
      c.fillStyle = '#5A2222'; vEll(c, 0, 8.4, 2.2, 2.8); c.fill();
    } else if (emo === 'sad') {
      roundEye(c, lx, ey + 0.6, 2.3, 2.7); roundEye(c, rx, ey + 0.6, 2.3, 2.7); brows(c, lx, rx, -5, -2, 0.8, 2, '#6A3FB5'); faceMouth(c, 0, 8.2, 3.4, -1.4, 1.7);
    } else if (emo === 'resolve') {
      roundEye(c, lx, ey, 2.4, 3); roundEye(c, rx, ey, 2.4, 3); sparkle(c, lx - 0.8, ey - 1.2, 1.8); sparkle(c, rx - 0.8, ey - 1.2, 1.8);
      brows(c, lx, rx, -5.2, 2.0, -1.4, 2.2, '#6A3FB5'); faceMouth(c, 0, 7.8, 4, 0.5, 1.8);
    } else if (emo === 'tear') {
      roundEye(c, lx, ey + 0.6, 2.3, 2.7); roundEye(c, rx, ey + 0.6, 2.3, 2.7); teardrop(c, lx, ey + 6.6, 0.72, '#B8EFFF'); teardrop(c, rx, ey + 7.6, 0.62, '#B8EFFF');
    } else {
      vInk(c, 2.1, '#6A3FB5'); c.beginPath(); c.arc(lx, ey + 1, 3.1, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(rx, ey + 1, 3.1, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      faceMouth(c, 0, 7.4, 3.8, 0.9, 1.8);
    }
    // 떠도는 일곱 빛 알갱이
    for (var p = 0; p < 7; p++) {
      var pa = spin * 1.6 + p * TAU / 7, px = Math.cos(pa) * 30, py = Math.sin(pa) * 12 + 26;
      c.fillStyle = VRAIN[p]; vCirc(c, px, py, 2.2 + 0.6 * Math.sin(t * 4 + p)); c.fill();
    }
  }

  function bustNarrator(c, emo, t) {
    // 두루마리 이야기꾼
    c.fillStyle = '#8C4B2C'; vEll(c, 0, 26, 40, 26); c.fill(); vInk(c, 3);
    c.fillStyle = '#FFF8EA'; vRR(c, -42, 16, 84, 34, 12); c.fill(); vInk(c, 3); c.stroke();
    c.strokeStyle = '#8C4B2C'; c.lineWidth = 2.5;
    for (var l = 0; l < 4; l++) { c.beginPath(); c.moveTo(-28, 24 + l * 6.5); c.lineTo(28 - (l === 3 ? 14 : 0), 24 + l * 6.5); c.stroke(); }
    c.fillStyle = '#F2B233'; vStar(c, 30, -20, 12, 5, 5, 0); c.fill(); vInk(c, 2); c.stroke();
    c.fillStyle = '#E8483C'; vCirc(c, -28, -24, 7); c.fill(); vInk(c, 2); c.stroke();
    // 작은 붓
    vInk(c, 5, '#6B4A2E'); c.beginPath(); c.moveTo(22, 24); c.lineTo(40, -4); c.stroke();
    c.fillStyle = '#231a1a'; vPoly(c, [[40, -4], [46, -14], [42, -2]]); c.fill();
  }

  function drawBust(c, id, emo, t) {
    if (id === 'danbi') bustDanbi(c, emo, t);
    else if (id === 'duri') bustDuri(c, emo, t);
    else if (id === 'beomsoon') bustTiger(c, emo, t, true);
    else if (id === 'tiger') bustTiger(c, emo, t, false);
    else if (id === 'magpie') bustMagpie(c, emo, t);
    else if (id === 'phoenix') bustPhoenix(c, emo, t);
    else if (id === 'master') bustMaster(c, emo, t);
    else if (id === 'arong') bustArong(c, emo, t);
    else bustNarrator(c, emo, t);
  }

  /* drawPortrait(c, id, emo, size, opts)
   *   opts: { x, y, t, plain, ring, emoBadge } — 기본은 (size/2, size/2) 중심의 원형 메달리온 */
  function drawPortrait(c, id, emo, size, opts) {
    opts = opts || {};
    if (!emo || EMOTIONS.indexOf(emo) < 0) emo = 'calm';
    if (!MEDAL_BG[id]) id = 'narrator';
    var sz = size || 168;
    var cx = opts.x == null ? sz / 2 : opts.x, cy = opts.y == null ? sz / 2 : opts.y;
    var t = opts.t || 0;
    var k = sz / 168, r = sz / 2;
    c.save();
    if (!opts.plain) {
      // 원형 메달리온
      c.save();
      vCirc(c, cx, cy, r - 1); c.clip();
      var bg = MEDAL_BG[id];
      c.fillStyle = vRg(c, cx, cy - r * 0.16, 4 * k, r * 1.08, [[0, bg[0]], [1, bg[1]]]);
      c.fillRect(cx - r, cy - r, sz, sz);
      // 스테인드글라스 방사형 빛살
      c.save(); c.translate(cx, cy); c.rotate(Math.sin(t * 0.25) * 0.05); c.globalAlpha = 0.22;
      for (var i = 0; i < 12; i++) {
        c.rotate(TAU / 12); c.fillStyle = i % 2 ? '#FFFFFF' : VRAIN[i % 7];
        c.beginPath(); c.moveTo(0, 0); c.lineTo(sz, -sz * 0.1); c.lineTo(sz, sz * 0.1); c.closePath(); c.fill();
      }
      c.restore();
      // 한지 섬유 점
      c.save(); c.globalAlpha = 0.35;
      for (var s = 0; s < 14; s++) {
        c.fillStyle = s % 2 ? 'rgba(255,255,255,.7)' : 'rgba(90,60,30,.35)';
        vCirc(c, cx - r + vRng(s * 2.3 + 1) * sz, cy - r + vRng(s * 4.7 + 2) * sz, 0.7 + vRng(s * 3.1) * 1.2); c.fill();
      }
      c.restore();
      // 캐릭터
      c.save(); c.translate(cx, cy + sz * 0.025); c.scale(k * 2.02, k * 2.02); drawBust(c, id, emo, t); c.restore();
      // 하단 감정 스크림
      var sg = c.createLinearGradient(0, cy + r * 0.45, 0, cy + r);
      sg.addColorStop(0, 'rgba(20,12,24,0)'); sg.addColorStop(1, 'rgba(20,12,24,.42)');
      c.fillStyle = sg; c.fillRect(cx - r, cy + r * 0.4, sz, r * 0.6);
      c.restore();
      // 테두리
      c.strokeStyle = VINK; c.lineWidth = Math.max(2, 3.2 * k); vCirc(c, cx, cy, r - 2 * k); c.stroke();
      c.strokeStyle = 'rgba(255,247,224,.72)'; c.lineWidth = Math.max(1, 1.5 * k); vCirc(c, cx, cy, r - 6.5 * k); c.stroke();
    } else {
      c.save(); c.translate(cx, cy + sz * 0.02); c.scale(k * 2.02, k * 2.02); drawBust(c, id, emo, t); c.restore();
    }
    if (opts.emoBadge) {
      var eb = EMOTION_NAMES[emo] || emo;
      c.save(); c.font = '900 ' + Math.max(9, 11 * k) + 'px "Noto Sans CJK KR",system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var tw = c.measureText(eb).width + 14 * k;
      vRR(c, cx - tw / 2, cy + r - 17 * k, tw, 15 * k, 7 * k); c.fillStyle = 'rgba(35,26,26,.86)'; c.fill();
      c.strokeStyle = '#F2B233'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#FFE9A8'; c.fillText(eb, cx, cy + r - 9.5 * k); c.restore();
    }
    c.restore();
  }

/* ============================================================================
 *  Backgrounds — 4개 공방 오프스크린 베이크 다층 패럴랙스 + 실시간 굴절/모자이크
 * ========================================================================== */
  var BPAD = 40, BLW = VW + BPAD * 2;
  var bgLayers = {};

  function drawLayerContent(c, tier, kind) {
    if (tier === 0) {
      if (kind === 'mid') {
        vCloud(c, 26, 138, 1.7, 'rgba(255,247,228,.95)', 'rgba(150,100,55,.35)');
        vCloud(c, 336, 148, 1.45, 'rgba(255,247,228,.92)', 'rgba(150,100,55,.32)');
        vCloud(c, 180, 96, 1.05, 'rgba(255,247,228,.85)', 'rgba(150,100,55,.28)');
        // 오방색 깃발 줄
        c.strokeStyle = '#6B4A2E'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-40, 30); c.quadraticCurveTo(190, 104, 430, 26); c.stroke();
        var fc = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#B23A8C', '#FFF3D6'];
        for (var f = 0; f < 14; f++) {
          var u = (f + 0.5) / 14;
          var fx = (1 - u) * (1 - u) * (-40) + 2 * (1 - u) * u * 190 + u * u * 430;
          var fy = (1 - u) * (1 - u) * 30 + 2 * (1 - u) * u * 104 + u * u * 26;
          c.fillStyle = fc[f % fc.length]; vPoly(c, [[fx - 8, fy], [fx + 8, fy], [fx, fy + 17]]); c.fill();
          vInk(c, 1.4); c.stroke();
        }
        // 방패연 두 대
        var kite = function (kx, ky, ks, col) {
          c.save(); c.translate(kx, ky); c.rotate(0.18); c.scale(ks, ks);
          vPoly(c, [[0, -15], [11, -3], [0, 14], [-11, -3]]); vFillInk(c, col, 2);
          c.fillStyle = '#FFF3D6'; vCirc(c, 0, -2, 3.4); c.fill(); c.strokeStyle = '#6B4A2E'; c.lineWidth = 1.3;
          c.beginPath(); c.moveTo(0, 14); c.quadraticCurveTo(10, 28, -4, 40); c.stroke();
          c.restore();
        };
        kite(64, 190, 1.0, '#E8483C'); kite(352, 152, 0.8, '#2E6FD9');
      } else {
        // 앞쪽 처마 두 쪽 (한옥 기와)
        var eave = function (x, y, dir) {
          c.save(); c.translate(x, y); c.scale(dir, 1);
          c.fillStyle = '#2B3448'; c.beginPath(); c.moveTo(0, 0); c.lineTo(136, 0); c.quadraticCurveTo(112, 22, 84, 30); c.lineTo(24, 52); c.quadraticCurveTo(8, 58, 0, 56); c.closePath(); c.fill();
          vInk(c, 3); c.stroke();
          c.strokeStyle = 'rgba(255,246,224,.4)'; c.lineWidth = 2.2;
          for (var r = 0; r < 6; r++) { c.beginPath(); c.moveTo(12 + r * 20, 4); c.quadraticCurveTo(8 + r * 19, 24, r * 15 + 2, 46); c.stroke(); }
          c.fillStyle = '#E8483C'; c.beginPath(); c.arc(8, 44, 7, 0, TAU); c.fill(); vInk(c, 1.8); c.stroke(); // 처마 망와
          c.fillStyle = '#F2B233'; c.fillRect(2, 4, 130, 4);
          c.restore();
        };
        eave(-8, -28, 1); eave(398, -28, -1);
        // 왼쪽 꽃가지 / 오른쪽 등불
        c.strokeStyle = '#6B4A2E'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-30, 500); c.quadraticCurveTo(10, 470, 44, 428); c.stroke();
        for (var b = 0; b < 5; b++) {
          c.save(); c.translate(4 + b * 8, 470 - b * 9); c.scale(0.75, 0.75);
          for (var p = 0; p < 5; p++) { var a = p * TAU / 5 - Math.PI / 2; c.fillStyle = '#F27A8A'; vEll(c, Math.cos(a) * 9, Math.sin(a) * 9, 7, 5); c.fill(); vInk(c, 1.4); c.stroke(); }
          c.fillStyle = '#F2B233'; vCirc(c, 0, 0, 3.6); c.fill(); c.restore();
        }
        // 오른쪽 모서리 등불 기둥
        c.fillStyle = '#6B4A2E'; c.fillRect(380, 250, 5, 295); vInk(c, 1.8); c.strokeRect(380, 250, 5, 295);
        vInk(c, 2, '#6B4A2E'); c.beginPath(); c.moveTo(382, 254); c.quadraticCurveTo(372, 262, 366, 270); c.stroke();
        c.fillStyle = '#F2B233'; vEll(c, 366, 282, 9, 12); c.fill(); vInk(c, 2); c.stroke();
        c.fillStyle = '#E8483C'; c.fillRect(358, 268, 16, 3); c.fillRect(358, 294, 16, 3);
      }
    } else if (tier === 1) {
      if (kind === 'mid') {
        // 청자 물결 큰 파도 두 겹 (파도송이)
        var wave = function (wx, wy, ws, col, foam) {
          c.save(); c.translate(wx, wy); c.scale(ws, ws);
          c.fillStyle = col; c.beginPath(); c.moveTo(-80, 60); c.quadraticCurveTo(-40, -10, 20, 4); c.quadraticCurveTo(52, 10, 60, -22);
          c.quadraticCurveTo(120, -4, 150, 60); c.closePath(); c.fill(); vInk(c, 3, '#184E56');
          c.fillStyle = foam || '#F2FFFA';
          for (var i = 0; i < 7; i++) { var fx = -6 + i * 10, fy = 2 - Math.sin(i * 0.5) * 10; vCirc(c, fx, fy, 4.6 - i * 0.25); c.fill(); vInk(c, 1.4, '#184E56'); c.stroke(); }
          c.restore();
        };
        wave(52, 386, 1.15, '#2C8F8A'); wave(150, 410, 0.85, '#3AA79C');
        // 먼 섬 + 정자
        c.fillStyle = '#4E8E8A'; c.beginPath(); c.moveTo(268, 372); c.quadraticCurveTo(300, 318, 344, 372); c.closePath(); c.fill(); vInk(c, 2.2, '#184E56');
        c.fillStyle = '#2B3448'; vPoly(c, [[290, 336], [322, 336], [332, 350], [280, 350]]); c.fill(); vInk(c, 1.8);
        c.fillStyle = '#B23A32'; c.fillRect(291, 350, 30, 14); c.fillRect(286, 350, 3, 18); c.fillRect(324, 350, 3, 18);
        // 갈매기
        vInk(c, 2.6, '#21505A'); c.beginPath(); c.moveTo(118, 246); c.quadraticCurveTo(126, 236, 133, 244); c.quadraticCurveTo(141, 234, 150, 244); c.stroke();
        c.beginPath(); c.moveTo(206, 210); c.quadraticCurveTo(212, 203, 218, 209); c.quadraticCurveTo(224, 202, 230, 210); c.stroke();
      } else {
        // 앞쪽 파도 마루 (왼쪽 아래)
        c.fillStyle = '#1C6E70'; c.beginPath(); c.moveTo(-40, 545); c.quadraticCurveTo(-10, 470, 44, 468); c.quadraticCurveTo(72, 468, 82, 448);
        c.quadraticCurveTo(112, 478, 130, 545); c.closePath(); c.fill(); vInk(c, 3, '#12464C');
        c.fillStyle = '#F2FFFA';
        for (var i = 0; i < 9; i++) { vCirc(c, 20 + i * 9.5, 462 - Math.sin(i * 0.6) * 8 + i * 1.2, 5.4 - i * 0.3); c.fill(); vInk(c, 1.4, '#12464C'); c.stroke(); }
        // 오른쪽 갈대
        vInk(c, 3, '#2A6B52');
        for (var r = 0; r < 6; r++) { c.beginPath(); c.moveTo(360 + r * 6, 545); c.quadraticCurveTo(356 + r * 7, 490 - r * 4, 348 + r * 9, 462 - r * 3); c.stroke(); }
        // 구름 소용돌이
        vCloud(c, 330, 86, 1.9, 'rgba(255,255,255,.9)', 'rgba(80,140,150,.35)');
      }
    } else if (tier === 2) {
      if (kind === 'mid') {
        // 안개 띠
        c.fillStyle = vLg(c, 0, 300, 0, 380, [[0, 'rgba(255,220,180,0)'], [0.5, 'rgba(255,220,180,.28)'], [1, 'rgba(255,220,180,0)']]);
        c.fillRect(-40, 300, 470, 80);
        // 5층 석탑 실루엣
        var px = 52, py = 392;
        c.fillStyle = '#1B1738';
        for (var tI = 0; tI < 5; tI++) {
          var w = 60 - tI * 8, yy = py - tI * 26;
          vPoly(c, [[px - w / 2 - 6, yy], [px + w / 2 + 6, yy], [px + w / 2, yy - 10], [px - w / 2, yy - 10]]); c.fill(); vInk(c, 2, '#0E0B20');
          c.fillRect(px - w / 2 + 8, yy - 25, w - 16, 15); c.strokeRect(px - w / 2 + 8, yy - 25, w - 16, 15);
          c.fillStyle = '#F2B233'; vCirc(c, px, yy - 27, 2.4); c.fill(); c.fillStyle = '#1B1738';
        }
        vInk(c, 3, '#1B1738'); c.beginPath(); c.moveTo(px, py - 5 * 26 - 10); c.lineTo(px, py - 5 * 26 - 30); c.stroke();
        // 학
        vInk(c, 2.8, '#FFF8E6'); c.beginPath(); c.moveTo(280, 120); c.quadraticCurveTo(292, 106, 304, 118); c.quadraticCurveTo(318, 104, 332, 118); c.stroke();
        c.beginPath(); c.moveTo(336, 96); c.quadraticCurveTo(344, 88, 352, 96); c.quadraticCurveTo(360, 88, 368, 96); c.stroke();
        // 홍등
        for (var lI = 0; lI < 2; lI++) {
          var lx = lI === 0 ? 330 : 370, ly = 132 + lI * 20;
          vGlow(c, lx, ly + 8, 26, '#FF8A5C', 0.5); c.fillStyle = '#E8483C'; vEll(c, lx, ly, 10, 13); c.fill(); vInk(c, 2); c.stroke();
          c.fillStyle = '#F2B233'; c.fillRect(lx - 6, ly - 15, 12, 3); c.fillRect(lx - 6, ly + 12, 12, 3);
        }
      } else {
        // 소나무 가지 (왼쪽 위)
        vInk(c, 6, '#241A18'); c.beginPath(); c.moveTo(-30, 40); c.quadraticCurveTo(30, 50, 78, 24); c.quadraticCurveTo(112, 6, 150, 14); c.stroke();
        var pn = [[26, 46, 18], [66, 38, 20], [108, 20, 18], [142, 16, 14], [60, 66, 15], [98, 44, 13]];
        for (var k = 0; k < pn.length; k++) {
          for (var j = 0; j < 12; j++) {
            var a = -Math.PI * 0.5 + (j - 5.5) * 0.3;
            vInk(c, 2, '#1E4A3C'); c.beginPath(); c.moveTo(pn[k][0], pn[k][1]); c.lineTo(pn[k][0] + Math.cos(a) * pn[k][2], pn[k][1] + Math.sin(a) * pn[k][2]); c.stroke();
          }
          c.fillStyle = '#2F6B52'; vEll(c, pn[k][0], pn[k][1], 9, 5); c.fill();
        }
        // 석등 (오른쪽 아래)
        c.fillStyle = '#3B3550'; vRR(c, 358, 500, 28, 12, 3); c.fill(); vInk(c, 2); c.stroke();
        c.fillStyle = '#4A4466'; c.fillRect(366, 466, 12, 36); vInk(c, 2); c.strokeRect(366, 466, 12, 36);
        c.fillStyle = '#5B547C'; vRR(c, 354, 444, 36, 24, 5); c.fill(); vInk(c, 2); c.stroke();
        vGlow(c, 372, 456, 30, '#FFD86B', 0.75);
        c.fillStyle = '#FFE9A0'; vRR(c, 362, 450, 20, 12, 3); c.fill();
        vPoly(c, [[348, 444], [372, 424], [396, 444]]); c.fillStyle = '#3B3550'; c.fill(); vInk(c, 2);
      }
    } else {
      if (kind === 'mid') {
        // 거대 장미창 (스테인드글라스 원형 창)
        var rx = 296, ry = 196, rr0 = 98;
        vGlow(c, rx, ry, 170, '#FFD86B', 0.35);
        c.fillStyle = '#241A3E'; vCirc(c, rx, ry, rr0); c.fill(); vInk(c, 5, '#0E0A1E'); c.stroke();
        c.strokeStyle = '#E8B84B'; c.lineWidth = 5; vCirc(c, rx, ry, rr0 - 4); c.stroke();
        for (var wI = 0; wI < 12; wI++) {
          var a0 = wI * TAU / 12, a1 = a0 + TAU / 12;
          c.beginPath(); c.moveTo(rx + Math.cos(a0 + 0.03) * 22, ry + Math.sin(a0 + 0.03) * 22);
          c.lineTo(rx + Math.cos(a0 + 0.03) * (rr0 - 10), ry + Math.sin(a0 + 0.03) * (rr0 - 10));
          c.lineTo(rx + Math.cos(a1 - 0.03) * (rr0 - 10), ry + Math.sin(a1 - 0.03) * (rr0 - 10));
          c.lineTo(rx + Math.cos(a1 - 0.03) * 22, ry + Math.sin(a1 - 0.03) * 22); c.closePath();
          c.fillStyle = vLg(c, rx, ry, rx + Math.cos(a0) * rr0, ry + Math.sin(a0) * rr0, [[0, vShade(VRAIN[wI % 7], 0.35)], [1, VRAIN[wI % 7]]]);
          c.fill(); c.strokeStyle = '#140E22'; c.lineWidth = 4; c.stroke();
          // 바깥 꽃잎
          c.beginPath(); c.arc(rx + Math.cos(a0) * (rr0 - 22), ry + Math.sin(a0) * (rr0 - 22), 10, 0, TAU); c.fillStyle = 'rgba(255,246,214,.5)'; c.fill();
        }
        c.fillStyle = '#FFF3D6'; vCirc(c, rx, ry, 22); c.fill(); vInk(c, 3, '#140E22'); c.stroke();
        c.fillStyle = '#F2B233'; vStar(c, rx, ry, 15, 6, 7, 0); c.fill(); vInk(c, 2); c.stroke();
        // 좌우 황금 아치 기둥
        c.fillStyle = vLg(c, 118, 0, 150, 0, [[0, '#C79A3C'], [0.5, '#FFF0B8'], [1, '#B8862A']]);
        c.fillRect(118, 0, 26, 300); vInk(c, 2.4); c.strokeRect(118, 0, 26, 300);
        c.fillStyle = '#F2B233'; c.fillRect(110, 284, 42, 16); vInk(c, 2.2); c.strokeRect(110, 284, 42, 16);
        c.beginPath(); c.moveTo(131, 0); c.quadraticCurveTo(150, 70, 250, 96); c.strokeStyle = '#E8B84B'; c.lineWidth = 12; c.stroke();
        c.strokeStyle = 'rgba(140,90,20,.5)'; c.lineWidth = 2; c.stroke();
        // 샹들리에 유리 구슬
        for (var ch = 0; ch < 5; ch++) {
          var cx2 = 232 + ch * 14, cy2 = 108 + Math.abs(ch - 2) * 6;
          vInk(c, 1.6, '#C79A3C'); c.beginPath(); c.moveTo(cx2, 60); c.lineTo(cx2, cy2); c.stroke();
          vGlow(c, cx2, cy2, 12, VRAIN[ch % 7], 0.7); c.fillStyle = VRAIN[ch % 7]; vCirc(c, cx2, cy2, 4.6); c.fill(); vInk(c, 1.4); c.stroke();
        }
      } else {
        // 좌우 황금 기둥 + 커튼 스웨그
        var pillar = function (x, w) {
          c.fillStyle = vLg(c, x, 0, x + w, 0, [[0, '#B8862A'], [0.4, '#FFF0B8'], [1, '#A9781E']]);
          c.fillRect(x, 0, w, 545); vInk(c, 2.6); c.strokeRect(x, 0, w, 545);
          for (var b = 0; b < 3; b++) { c.fillStyle = ['#2E6FD9', '#E8483C', '#2F8F6B'][b]; c.fillRect(x, 120 + b * 12, w, 10); c.strokeRect(x, 120 + b * 12, w, 10); }
        };
        pillar(-2, 18); pillar(374, 18);
        var drape = function (x, dir) {
          c.save(); c.translate(x, 0); c.scale(dir, 1);
          c.fillStyle = '#4B2A7C'; c.beginPath(); c.moveTo(0, 0); c.lineTo(120, 0); c.quadraticCurveTo(84, 54, 0, 86); c.closePath(); c.fill(); vInk(c, 3, '#241040');
          c.strokeStyle = 'rgba(255,220,140,.5)'; c.lineWidth = 2;
          for (var f = 0; f < 4; f++) { c.beginPath(); c.moveTo(14 + f * 24, 6); c.quadraticCurveTo(10 + f * 22, 40, 0, 66 - f * 12); c.stroke(); }
          c.fillStyle = '#F2B233'; c.beginPath(); c.arc(0, 86, 8, 0, TAU); c.fill(); vInk(c, 2); c.stroke();
          c.restore();
        };
        drape(-2, 1); drape(392, -1);
      }
    }
  }


  /* 전경 레이어의 알파 영역을 세로 구간으로 잘라 그 구간만 블렌딩 — 풀스크린 알파 합성 비용 절감 */
  function frontSegs(cv) {
    try {
      var g = cv.getContext('2d');
      var im = g.getImageData(0, 0, cv.width, cv.height).data;
      var segs = [], inSeg = false, start = 0;
      for (var y = 0; y < cv.height; y += 4) {
        var any = false;
        for (var x = 0; x < cv.width; x += 6) {
          if (im[(y * cv.width + x) * 4 + 3] > 8) { any = true; break; }
        }
        if (any && !inSeg) { inSeg = true; start = y; }
        else if (!any && inSeg) { inSeg = false; segs.push([Math.max(0, start - 10), Math.min(cv.height, y + 10)]); }
      }
      if (inSeg) segs.push([Math.max(0, start - 10), cv.height]);
      if (!segs.length) segs = [[0, cv.height]];
      return segs;
    } catch (e) { return [[0, cv.height]]; }
  }
  function bakeBg(tier) {
    tier = vMod(tier | 0, 4);
    if (bgLayers[tier]) return bgLayers[tier];
    var Sbase = S._int.getBg(tier);
    var mk = function (kind) {
      var cv = document.createElement('canvas'); cv.width = BLW * 2; cv.height = VH * 2;
      var g = cv.getContext('2d'); g.scale(2, 2); g.translate(BPAD, 0);
      drawLayerContent(g, tier, kind);
      return cv;
    };
    var mid = mk('mid'), near = mk('near');
    /* 중경+근경을 한 장으로 미리 합성 — drawImage 1회로 오버드로 절감(60fps) */
    var front = document.createElement('canvas'); front.width = BLW; front.height = VH;   /* 1× 베이크 — 배경 패럴랙스는 1× 로 충분(픽셀 1/4) */
    var fg = front.getContext('2d'); fg.drawImage(mid, 0, 0, BLW, VH); fg.drawImage(near, 0, 0, BLW, VH);
    bgLayers[tier] = { base: Sbase, mid: mid, near: near, front: front, segs: frontSegs(front) };
    return bgLayers[tier];
  }
  function prebakeAll() { for (var i = 0; i < 4; i++) bakeBg(i); }

  var TIER_PAL = [
    { ray: ['#FFF3C0', '#FFD08A'], mote: ['#FFF3D6', '#F2B233', '#E8483C', '#F27A8A', '#7FD3C9'], moteKind: 'petal' },
    { ray: ['#D8FFF4', '#FFF6C4'], mote: ['#F2FFFA', '#7FD3C9', '#FFF6C4', '#B8EFFF'], moteKind: 'spray' },
    { ray: ['#FFE9A8', '#FFB46B'], mote: ['#FFD86B', '#FF8A4C', '#FFF3D6', '#E8483C'], moteKind: 'ember' },
    { ray: ['#C9B6FF', '#FFE9A8'], mote: ['#FFF3D6', '#C9B6FF', '#7FD3C9', '#F2B233', '#FF9AD5'], moteKind: 'glass' }
  ];

  function drawRefraction(c, tier, t, camX) {
    var pal = TIER_PAL[tier] || TIER_PAL[0];
    var cx = camX || 0;
    c.save();
    c.globalCompositeOperation = 'lighter';
    // 대각선 빛 굴절 리본 3줄 (우상단 → 좌하단)
    for (var i = 0; i < 2; i++) {
      var phase = vMod(t * 26 + i * 240, 560) - 90;
      var bx = 330 - phase + cx * 0.4, bw = 34 + i * 10;
      var col = pal.ray[i % 2];
      var al = 0.18 + 0.07 * Math.sin(t * 0.9 + i * 2.1);
      var g = c.createLinearGradient(bx, 0, bx - 300, 560);
      g.addColorStop(0, vHexA(col, al)); g.addColorStop(0.5, vHexA(col, al * 0.6)); g.addColorStop(1, vHexA(col, 0));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx + bw, 0); c.lineTo(bx + bw - 300, 560); c.lineTo(bx - 300, 560); c.closePath(); c.fill();
    }
    c.restore();
    // 모자이크 반사광 (유리 조각 반짝임 다이아몬드)
    c.save();
    for (var m = 0; m < 12; m++) {
      var mx = 30 + vRng(m * 3.3 + 1.7) * 340 + cx * (0.3 + (m % 3) * 0.2);
      var my = 80 + vRng(m * 5.1 + 0.4) * 430;
      var tw = 0.5 + 0.5 * Math.sin(t * (1.1 + (m % 4) * 0.35) + m * 1.9);
      if (tw < 0.55) continue;
      var a = (tw - 0.55) / 0.45, sz = 3.2 + (m % 3) * 1.8;
      var col = VRAIN[m % 7];
      c.save(); c.translate(mx, my); c.rotate(Math.PI / 4 + Math.sin(t + m) * 0.12);
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * 0.85;
      c.fillStyle = vHexA('#FFFFFF', 0.9); c.fillRect(-sz * 0.38, -sz * 0.38, sz * 0.76, sz * 0.76);
      c.globalAlpha = a * 0.7; c.strokeStyle = vHexA(col, 0.9); c.lineWidth = 1.6; c.strokeRect(-sz, -sz, sz * 2, sz * 2);
      c.restore();
    }
    c.restore();
  }

  function drawMotes(c, tier, t) {
    var pal = TIER_PAL[tier] || TIER_PAL[0];
    c.save();
    for (var m = 0; m < 10; m++) {
      var mx = vMod(vRng(m * 3.1) * VW + Math.sin(t * 0.6 + m) * 16, VW);
      var spd = pal.moteKind === 'petal' ? 16 : (pal.moteKind === 'ember' ? -24 : 10);
      var my = vMod(vRng(m * 7.7 + 3) * 520 + t * spd * (0.6 + vRng(m * 2.2)), 520) + 10;
      var al = 0.3 + 0.4 * Math.abs(Math.sin(t * 1.4 + m * 2.1));
      var col = pal.mote[m % pal.mote.length];
      if (pal.moteKind === 'petal') {
        c.save(); c.translate(mx, my); c.rotate(t * 0.9 + m); c.globalAlpha = al;
        c.fillStyle = col; vEll(c, 0, 0, 4.2, 2.2); c.fill(); c.restore();
      } else if (pal.moteKind === 'glass') {
        c.save(); c.translate(mx, my); c.rotate(t * 0.5 + m); c.globalAlpha = al * 0.9;
        c.fillStyle = vHexA(col, 0.8); vPoly(c, [[0, -4.4], [3.4, 0], [0, 4.4], [-3.4, 0]]); c.fill(); c.restore();
      } else {
        c.fillStyle = vHexA(col, al); vCirc(c, mx, my, 1.3 + vRng(m * 4.4) * 1.6); c.fill();
      }
    }
    c.restore();
  }

  /* 베이스+전경을 1장의 합성 캔버스로 캐시 → 프레임당 풀스크린 블렌딩 1회(60fps) */
  var _comp = null, _compKey = '';
  function compositeBg(tier, camQ) {
    var d2 = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
    var pw = Math.round(VW * d2), ph = Math.round(VH * d2);
    if (!_comp) _comp = document.createElement('canvas');
    if (_comp.width !== pw || _comp.height !== ph) { _comp.width = pw; _comp.height = ph; _compKey = ''; }
    var key = tier + '|' + camQ + '|' + d2;
    if (key === _compKey) return _comp;
    var g = _comp.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, pw, ph);
    var L = bakeBg(tier);
    var fx = Math.round((-BPAD - camQ * 0.6) * d2);
    g.drawImage(L.base, 0, 0, pw, ph);
    var segs = L.segs || [[0, VH]];
    for (var si = 0; si < segs.length; si++) {
      var y0 = segs[si][0], y1 = segs[si][1];
      g.drawImage(L.front || L.mid, 0, y0, BLW, y1 - y0, fx, Math.round(y0 * d2), Math.round(BLW * d2), Math.round((y1 - y0) * d2));
    }
    _compKey = key;
    return _comp;
  }

  function drawBackground(c, tier, t, opts) {
    opts = opts || {};
    tier = vMod(tier | 0, 4);
    var camX = opts.cam == null ? Math.sin(t * 0.4) * 9 : opts.cam;
    c.drawImage(compositeBg(tier, Math.round(camX)), 0, 0, VW, VH);
    // 4) 빛줄기(기존) + 굴절/모자이크 + 알갱이
    if (I.drawRays) I.drawRays(c, t, tier);
    drawRefraction(c, tier, t, camX);
    drawMotes(c, tier, t);
    // 5) 비네트는 CSS 오버레이(#vigCss)로 처리 — 캔버스 그라디언트 재래스터 비용 0
    if (opts.vignette === 'canvas') {
      c.save();
      var vg = c.createRadialGradient(VW / 2, VH * 0.42, VH * 0.32, VW / 2, VH * 0.5, VH * 0.72);
      vg.addColorStop(0, 'rgba(10,6,18,0)'); vg.addColorStop(1, 'rgba(10,6,18,.34)');
      c.fillStyle = vg; c.fillRect(0, 0, VW, VH); c.restore();
    }
    if (opts.dim) { c.fillStyle = 'rgba(14,9,26,' + opts.dim + ')'; c.fillRect(0, 0, VW, VH); }
  }

/* ============================================================================
 *  Walls · Shards · Players · Rivals — v2 래퍼
 * ========================================================================== */
  function drawWallFX(c, wall, tier, t) {
    if (!wall) return;
    var teamIdx = wall.teamIdx != null ? wall.teamIdx : tier;
    var team = S.TEAMS ? S.TEAMS[teamIdx] : null;
    var x0 = 216, y0 = 116, w = 158, h = 350;
    c.save();
    c.beginPath(); c.rect(x0, y0, w, h); c.clip();
    // 유리 굴절 스윕 (벽면을 지나가는 대각선 빛)
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 1; i++) {
      var sx = x0 - 60 + vMod(t * 46 + i * 130, w + 120);
      var g = c.createLinearGradient(sx, y0, sx + 36, y0 + h);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,247,220,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(sx + 26, y0); c.lineTo(sx + 54, y0); c.lineTo(sx + 6, y0 + h); c.lineTo(sx - 22, y0 + h); c.closePath(); c.fill();
    }
    // 살아있는 조각 반짝임 (모자이크 반사)
    for (var k = 0; k < wall.panes.length; k++) {
      var pn = wall.panes[k]; if (!pn.alive) continue;
      var pc = S.paneCenter(pn.col, pn.row, wall.cols, wall.rows);
      var tw = Math.sin(t * 2.4 + k * 1.37);
      if (tw < 0.72) continue;
      var a = (tw - 0.72) / 0.28;
      var r = 6 + a * 8;
      c.save(); c.translate(pc.x, pc.y); c.rotate(Math.PI / 4);
      c.globalAlpha = a * 0.75; c.fillStyle = '#FFFDF2';
      c.fillRect(-r * 0.32, -r * 0.32, r * 0.64, r * 0.64); c.restore();
    }
    c.restore();
    if (team) vGlow(c, 295, 280, 150, team.palette[0], 0.10 + 0.04 * Math.sin(t * 1.3));
  }

  function drawShardPlus(c, pa, t) {
    // 꼬리
    var tx = pa.x - (pa.vx || 0) * 0.014, ty = pa.y - (pa.vy || 0) * 0.014;
    c.save(); c.globalAlpha = 0.42 * (pa.life - pa.t > 0.25 ? 1 : 0.25);
    c.strokeStyle = vShade(pa.col || '#FFF3D6', 0.4); c.lineWidth = Math.max(1.4, pa.r * 0.34); c.lineCap = 'round';
    c.beginPath(); c.moveTo(tx, ty); c.lineTo(pa.x, pa.y); c.stroke(); c.restore();
    S.drawShard(c, pa.x, pa.y, pa.r, pa.rot, pa.col, vClamp((pa.life - pa.t) / 0.35, 0, 1));
    if (pa.r > 7.4) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5 * vClamp((pa.life - pa.t) / 0.5, 0, 1);
      c.fillStyle = vShade(pa.col, 0.55); vCirc(c, pa.x, pa.y, pa.r * 0.45); c.fill(); c.restore();
    }
  }

  var Players = {
    draw: function (c, x, y, o) {
      o = o || {};
      if (o.meteorGlow) vGlow(c, x, y - 52, 78, '#FFD86B', 0.55);
      S.drawPlayer(c, x, y, o);
      if (o.swing > 0.28) vGlow(c, x + (o.facing || 1) * 26, y - 66, 40 + 16 * o.swing, '#FFF3C4', 0.34 * o.swing);
      if (o.dive) vGlow(c, x, y - 6, 44, '#7FD3C9', 0.38);
    },
    drawDuri: function (c, x, y, s, t, o) { S.drawDuri(c, x, y, s, t, o); },
    drawBall: function (c, x, y, r, t, o) {
      o = o || {};
      if (o.special) vGlow(c, x, y, r * 4.6, '#FFD86B', 0.62);
      S.drawBall(c, x, y, r, t, o);
      if (o.special) vGlow(c, x, y, r * 2.2, '#FFF6E2', 0.5 + 0.2 * Math.sin(t * 18));
    }
  };
  var Rivals = {
    draw: function (c, teamId, x, y, o) {
      o = o || {};
      S.drawRival(c, teamId, x, y, o);
      if (o.swing > 0.2) vGlow(c, x - 22, y - 66, 40, teamId === 'phoenix' ? '#FF8A4C' : (teamId === 'master' ? '#C9B6FF' : '#FFF3C4'), 0.3 * o.swing);
    }
  };
  var Walls = {
    draw: function (c, wall, tier, t) { S.drawWall(c, wall, tier, t); drawWallFX(c, wall, tier, t); },
    fx: drawWallFX
  };

/* ============================================================================
 *  FX — METEOR 임팩트 프레임 · 의성어 컷인 · 집중선
 * ========================================================================== */
  function drawImpact(c, impact, t) {
    if (!impact) return;
    var k = vClamp(impact.t / (impact.dur || 0.14), 0, 1);
    var cx = impact.x == null ? VW / 2 : impact.x, cy = impact.y == null ? 260 : impact.y;
    c.save();
    // 만화 임팩트 프레임: 화면 테두리 흑백 번갈아 블록
    var bw = 16, a = (1 - k) * 0.92;
    c.globalAlpha = a;
    for (var i = 0; i * bw < VW; i++) {
      c.fillStyle = i % 2 ? '#FFF6E2' : '#1B1220';
      c.fillRect(i * bw, 0, bw + 1, 10); c.fillRect(i * bw, VH - 10, bw + 1, 10);
    }
    for (var j = 0; j * bw < VH; j++) {
      c.fillStyle = j % 2 ? '#FFE066' : '#1B1220';
      c.fillRect(0, j * bw, 10, bw + 1); c.fillRect(VW - 10, j * bw, 10, bw + 1);
    }
    // 중앙 방사 버스트
    c.globalAlpha = (1 - k) * 0.8;
    c.globalCompositeOperation = 'lighter';
    var R = 70 + k * 130;
    c.fillStyle = impact.col || '#FFF6C4';
    vStar(c, cx, cy, R, R * 0.32, 14, k * 0.4 + (impact.rot || 0)); c.fill();
    c.fillStyle = '#FFFFFF'; vStar(c, cx, cy, R * 0.56, R * 0.2, 10, -k * 0.5); c.fill();
    c.restore();
  }

  function drawCutin(c, cutin, t) {
    if (!cutin) return;
    var k = vClamp(cutin.t / (cutin.dur || 0.55), 0, 1);
    var inK = vClamp(cutin.t / 0.1, 0, 1), outK = vClamp((1 - k) / 0.14, 0, 1);
    var vis = Math.min(inK, outK);
    var ease = 1 - Math.pow(1 - inK, 3);
    var cy = cutin.y == null ? 236 : cutin.y;
    c.save();
    c.translate(VW / 2, cy);
    c.rotate(cutin.rot == null ? -0.14 : cutin.rot);
    var slide = (1 - ease) * (VW + 120) * (cutin.dir === 'left' ? -1 : 1);
    c.translate(slide, 0);
    c.globalAlpha = vis;
    // 리본
    var wdt = 520, hh = cutin.big ? 50 : 38;
    c.fillStyle = 'rgba(20,12,26,.92)';
    c.beginPath(); c.moveTo(-wdt / 2, -hh); c.lineTo(wdt / 2, -hh); c.lineTo(wdt / 2 + 22, hh); c.lineTo(-wdt / 2 + 22, hh); c.closePath(); c.fill();
    c.strokeStyle = cutin.col || '#F2B233'; c.lineWidth = 4; c.stroke();
    // 속도선
    c.strokeStyle = 'rgba(255,246,214,.35)'; c.lineWidth = 2;
    for (var s = 0; s < 6; s++) { c.beginPath(); c.moveTo(-220 + s * 82, -hh + 7); c.lineTo(-160 + s * 82, -hh + 7); c.stroke(); }
    // 텍스트
    c.font = '900 ' + (cutin.big ? 50 : 38) + 'px ' + VSERIF;
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.strokeStyle = '#1B1220'; c.lineWidth = 9; c.strokeText(cutin.text, 10, 2);
    c.fillStyle = '#231a1a'; c.fillText(cutin.text, 14, 6);
    c.fillStyle = cutin.col || '#FFE066'; c.fillText(cutin.text, 10, 2);
    c.fillStyle = '#FFFDF2'; c.font = '900 ' + (cutin.big ? 22 : 18) + 'px ' + VSERIF; c.globalAlpha = vis * 0.92;
    c.fillText(cutin.text, 9.4, 2);
    if (cutin.sub) {
      c.font = '900 12px ' + VSERIF; c.globalAlpha = vis;
      c.strokeStyle = '#1B1220'; c.lineWidth = 4; c.strokeText(cutin.sub, 8, hh + 16);
      c.fillStyle = cutin.col || '#FFE066'; c.fillText(cutin.sub, 8, hh + 16);
    }
    c.restore();
  }

/* ============================================================================
 *  StoryBg — 시퀀스별 스토리 배경 (12종 + 공방/진엔딩)
 * ========================================================================== */
  var STORY_BG = {
    prologue: { tier: 0, mood: 'workshop' },
    worldIn: { tier: 1, glow: 'dawn' },
    intro: { tier: 0, mood: 'workshop' }, t0in: { tier: 0 }, t0out: { tier: 0, glow: 'gold' },
    t1in: { tier: 1 }, t1out: { tier: 1 }, t2in: { tier: 2 }, t2out: { tier: 2 },
    t3in: { tier: 3 }, t3out: { tier: 3 }, end: { tier: 0, glow: 'rainbow' },
    epilogue: { tier: 1, glow: 'dawn' }, trueEnd: { tier: 3, glow: 'true' }, gallery: { tier: 0, glow: 'gold' }
  };

  function drawGlassCup(c, x, y, s, t, broken) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // 후광
    vGlow(c, 0, -8, 90, '#FFE9A8', 0.55);
    for (var i = 0; i < 7; i++) {
      var a = t * 0.5 + i * TAU / 7;
      c.strokeStyle = vHexA(VRAIN[i], 0.85); c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.arc(0, -6, 44, a - 0.3, a + 0.3); c.stroke();
    }
    // 잔 몸통 (7조각 스테인드글라스)
    c.beginPath(); c.moveTo(-24, -22); c.quadraticCurveTo(-34, 12, 0, 18); c.quadraticCurveTo(34, 12, 24, -22); c.closePath();
    c.fillStyle = 'rgba(255,248,230,.92)'; c.fill(); vInk(c, 3, '#231a1a'); c.stroke();
    c.save(); c.clip();
    for (var k = 0; k < 7; k++) { c.fillStyle = VRAIN[k]; c.globalAlpha = 0.82; c.fillRect(-28 + k * 8, -24, 8, 44); }
    c.globalAlpha = 1; c.fillStyle = 'rgba(255,255,255,.35)'; vPoly(c, [[-22, -22], [-8, -22], [-20, 16], [-28, 12]]); c.fill();
    c.restore();
    c.strokeStyle = '#E8B84B'; c.lineWidth = 4; c.beginPath(); c.moveTo(-26, -22); c.lineTo(26, -22); c.stroke();
    // 기둥 · 받침
    c.fillStyle = '#F2B233'; vRR(c, -4.5, 17, 9, 16, 2); c.fill(); vInk(c, 2.6); c.stroke();
    c.fillStyle = '#E8B84B'; vEll(c, 0, 36, 18, 5.5); c.fill(); vInk(c, 2.6); c.stroke();
    c.fillStyle = '#FFF3D6'; vEll(c, 0, 34, 6, 2.4); c.fill();
    // 떠도는 일곱 빛 조각
    for (var p = 0; p < 7; p++) {
      var pa = t * 0.8 + p * TAU / 7, px = Math.cos(pa) * 54, py = Math.sin(pa) * 18 - 6;
      c.fillStyle = VRAIN[p]; vPoly(c, [[px, py - 5], [px + 4.5, py], [px, py + 5], [px - 4.5, py]]); c.fill(); vInk(c, 1.2);
    }
    c.restore();
  }

  function drawWorkshopBg(c, t) {
    c.fillStyle = vLg(c, 0, 0, 0, VH, [[0, '#FBE7BE'], [0.5, '#E9B774'], [0.82, '#8A5A44'], [1, '#3A2430']]);
    c.fillRect(0, 0, VW, VH);
    vHanji(c, 0, 0, VW, VH, 41);
    // 아치 작업실 창 + 스테인드글라스
    var ax = 120, ay = 150, aw = 190, ah = 270;
    c.save();
    c.beginPath(); c.moveTo(ax, ay + ah); c.lineTo(ax, ay + aw / 2); c.arc(ax + aw / 2, ay + aw / 2, aw / 2, Math.PI, 0); c.lineTo(ax + aw, ay + ah); c.closePath();
    c.fillStyle = '#2B1D22'; c.fill(); vInk(c, 4); c.stroke();
    c.clip();
    var cols = ['#E8483C', '#F2B233', '#2F8F6B', '#2E6FD9', '#B23A8C', '#FFF3D6'];
    for (var r = 0; r < 4; r++) for (var k = 0; k < 3; k++) {
      c.fillStyle = r === 1 && k === 1 ? '#181020' : cols[(r * 2 + k) % cols.length];
      c.globalAlpha = 0.86; c.fillRect(ax + 6 + k * (aw - 12) / 3, ay + 6 + r * (ah - 6) / 4, (aw - 12) / 3, (ah - 6) / 4);
    }
    c.globalAlpha = 1; c.strokeStyle = '#140d10'; c.lineWidth = 4;
    for (var g = 1; g < 3; g++) { c.beginPath(); c.moveTo(ax + g * aw / 3, ay); c.lineTo(ax + g * aw / 3, ay + ah); c.stroke(); }
    for (var g2 = 1; g2 < 4; g2++) { c.beginPath(); c.moveTo(ax, ay + g2 * ah / 4); c.lineTo(ax + aw, ay + g2 * ah / 4); c.stroke(); }
    // 창으로 쏟아지는 빛줄기
    c.globalCompositeOperation = 'lighter';
    var g3 = c.createLinearGradient(ax + 60, ay + 40, ax - 90, ay + ah + 220);
    g3.addColorStop(0, 'rgba(255,240,190,.4)'); g3.addColorStop(1, 'rgba(255,240,190,0)');
    c.fillStyle = g3; vPoly(c, [[ax + 20, ay + 80], [ax + aw - 20, ay + 80], [ax - 120, ay + ah + 260], [ax - 260, ay + ah + 150]]); c.fill();
    c.restore();
    // 좌우 유리 선반 + 병
    var shelf = function (sy) {
      c.fillStyle = '#5A3620'; c.fillRect(0, sy, VW, 8); vInk(c, 2.4); c.strokeRect(-2, sy, VW + 4, 8);
      c.fillStyle = 'rgba(255,240,200,.18)'; c.fillRect(0, sy, VW, 2);
    };
    shelf(470); shelf(556);
    for (var j = 0; j < 9; j++) {
      var jx = 12 + j * 42 + (j % 3) * 6, jy = (j % 2 ? 556 : 470);
      var jc = VRAIN[j % 7], jh = 16 + (j % 4) * 5, jw = 9 + (j % 3) * 3;
      c.fillStyle = vHexA(jc, 0.9);
      c.beginPath(); c.moveTo(jx, jy - 3); c.lineTo(jx + jw, jy - 3); c.lineTo(jx + jw, jy - jh + 6);
      c.quadraticCurveTo(jx + jw / 2, jy - jh - 4, jx, jy - jh + 6); c.closePath(); c.fill(); vInk(c, 1.6); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(jx + 1.6, jy - jh + 5, 2, jh - 8);
      c.fillStyle = '#7A5A38'; c.fillRect(jx + 1, jy - jh + 1, jw - 2, 4);
    }
    // 매다는 등불
    vInk(c, 2.4, '#6B4A2E'); c.beginPath(); c.moveTo(330, 0); c.lineTo(330, 76); c.stroke();
    vGlow(c, 330, 92, 46, '#FFD86B', 0.7);
    c.fillStyle = '#F2B233'; vEll(c, 330, 92, 12, 16); c.fill(); vInk(c, 2.2); c.stroke();
    c.fillStyle = '#E8483C'; c.fillRect(320, 74, 20, 4); c.fillRect(320, 106, 20, 4);
    // 작업대
    c.fillStyle = '#6B4226'; c.fillRect(0, 600, VW, 200); vInk(c, 3); c.strokeRect(-4, 600, VW + 8, 200);
    c.fillStyle = '#8A5A32'; c.fillRect(0, 590, VW, 22); vInk(c, 3); c.strokeRect(-4, 590, VW + 8, 22);
    // 깨진 잔 조각들 (탁자 위)
    var shards = [[70, 580, 0.7, '#E8483C'], [104, 578, 0.55, '#F2B233'], [132, 582, 0.62, '#2E6FD9'], [300, 578, 0.6, '#2F8F6B'], [326, 582, 0.5, '#FFF3D6']];
    for (var s2 = 0; s2 < shards.length; s2++) {
      var sh = shards[s2];
      vGlow(c, sh[0], sh[1], 42, sh[3], 0.45 + 0.15 * Math.sin(t * 2 + s2));
      c.save(); c.translate(sh[0], sh[1]); c.rotate(s2 * 0.9 + Math.sin(t * 0.6 + s2) * 0.05); c.scale(sh[2], sh[2]);
      c.fillStyle = sh[3]; vPoly(c, [[-16, 6], [4, -18], [18, 0], [2, 18]]); c.fill(); vInk(c, 2.4); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; vPoly(c, [[-10, 4], [2, -12], [6, -8], [-4, 8]]); c.fill(); c.restore();
    }
    // 반쯤 남은 잔 몸통 받침 (가운데)
    c.save(); c.globalAlpha = 0.9; drawGlassCup(c, 195, 520, 0.85, t, true); c.restore();
    c.fillStyle = 'rgba(20,12,26,.18)'; c.fillRect(0, 0, VW, VH);
  }

  function drawStoryBg(c, key, t) {
    var def = STORY_BG[key] || STORY_BG.t0in;
    if (def.mood === 'workshop') {
      drawWorkshopBg(c, t);
      drawRefraction(c, 0, t, Math.sin(t * 0.3) * 8);
      return;
    }
    drawBackground(c, def.tier, t, { cam: Math.sin(t * 0.32) * 10 });
    // 하단 스크림 — 바닥(한지) 위로 이야기 상자가 읽히도록
    var sg2 = c.createLinearGradient(0, 380, 0, VH);
    sg2.addColorStop(0, 'rgba(14,9,26,0)'); sg2.addColorStop(0.42, 'rgba(14,9,26,.52)'); sg2.addColorStop(1, 'rgba(9,5,16,.92)');
    c.fillStyle = sg2; c.fillRect(0, 380, VW, VH - 380);
    if (def.glow === 'gold') {
      c.save(); c.globalCompositeOperation = 'lighter';
      var g = c.createLinearGradient(0, 0, VW, 0);
      g.addColorStop(0, 'rgba(255,214,120,.16)'); g.addColorStop(0.5, 'rgba(255,240,190,.04)'); g.addColorStop(1, 'rgba(255,214,120,.14)');
      c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.restore();
    } else if (def.glow === 'rainbow') {
      // 무지개 아치 (엔딩)
      c.save(); c.globalAlpha = 0.55; c.lineWidth = 9; c.lineCap = 'butt';
      for (var i = 0; i < 7; i++) {
        c.strokeStyle = VRAIN[i]; c.beginPath(); c.arc(195, 470, 250 - i * 9, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      }
      c.restore();
    } else if (def.glow === 'dawn') {
      c.save(); c.globalCompositeOperation = 'lighter';
      var g2 = c.createRadialGradient(300, 140, 10, 300, 140, 260);
      g2.addColorStop(0, 'rgba(255,240,190,.4)'); g2.addColorStop(1, 'rgba(255,240,190,0)');
      c.fillStyle = g2; c.fillRect(0, 0, VW, VH); c.restore();
    } else if (def.glow === 'true') {
      c.save(); c.globalAlpha = 0.38; c.lineWidth = 8;
      for (var q = 0; q < 7; q++) { c.strokeStyle = VRAIN[q]; c.beginPath(); c.arc(195, 480, 260 - q * 9, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
      c.restore();
      drawGlassCup(c, 195, 228, 1.5, t);
    }
    c.fillStyle = 'rgba(14,9,26,.26)'; c.fillRect(0, 0, VW, VH);
  }

/* ============================================================================
 *  Scenes — 타이틀 · 진엔딩
 * ========================================================================== */
  function drawTitleScene(c, t) {
    drawBackground(c, 0, t, { cam: Math.sin(t * 0.3) * 12, vignette: false });
    var panes = S.makePanes(4, 3, 0);
    S.drawWall(c, { cols: 4, rows: 3, panes: panes, teamIdx: 0 }, 0, t);
    drawWallFX(c, { cols: 4, rows: 3, panes: panes, teamIdx: 0 }, 0, t);
    S.drawLeftBadge(c, t);
    S.drawCourt(c, 0, t);
    S.drawNet(c, t);
    Players.draw(c, 96, VFLOOR, { t: t, pose: 'ready', facing: 1, anim: t });
    Rivals.draw(c, 'tiger', 302, VFLOOR, { t: t, pose: 'idle', facing: -1, anim: t });
    var bx = 195 + Math.sin(t * 0.9) * 26, by = 250 + Math.sin(t * 1.7) * 12;
    Players.drawBall(c, bx, by, 12, t, { spin: t * 1.4 });
    // 유리 파편 반짝임 (타이틀)
    for (var i = 0; i < 7; i++) {
      var a = t * 0.4 + i * 0.9, px = 195 + Math.cos(a) * (120 + i * 8), py = 300 + Math.sin(a * 1.3) * 90;
      c.save(); c.globalAlpha = 0.55 + 0.35 * Math.sin(t * 2 + i); c.translate(px, py); c.rotate(a);
      c.fillStyle = VRAIN[i]; vPoly(c, [[0, -7], [6, 0], [0, 7], [-6, 0]]); c.fill(); vInk(c, 1.4); c.restore();
    }
    // 비네트
    var g = c.createLinearGradient(0, 0, 0, VH);
    g.addColorStop(0, 'rgba(20,12,16,.64)'); g.addColorStop(0.28, 'rgba(20,12,16,.12)'); g.addColorStop(0.68, 'rgba(20,12,16,.1)'); g.addColorStop(1, 'rgba(14,8,12,.88)');
    c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  }

  function drawTrueScene(c, t) {
    drawBackground(c, 3, t, { cam: Math.sin(t * 0.3) * 10 });
    c.save(); c.globalAlpha = 0.42; c.lineWidth = 10;
    for (var q = 0; q < 7; q++) { c.strokeStyle = VRAIN[q]; c.beginPath(); c.arc(195, 560, 300 - q * 11, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
    c.restore();
    // 후광 폭발
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5 + 0.1 * Math.sin(t * 2);
    vStar(c, 195, 250, 200, 70, 16, t * 0.1); c.fillStyle = '#FFF3C4'; c.fill(); c.restore();
    drawGlassCup(c, 195, 250, 2.6, t);
    c.fillStyle = 'rgba(10,6,18,.42)'; c.fillRect(0, 0, VW, VH);
  }

  function drawTrueCard(c, w, h, t) {
    c.save(); c.scale(w / 320, h / 170);
    c.fillStyle = vLg(c, 0, 0, 0, 170, [[0, '#241A5C'], [0.5, '#6A3FB5'], [0.82, '#F2B233'], [1, '#FFF3D6']]);
    c.fillRect(0, 0, 320, 170);
    for (var i = 0; i < 20; i++) { c.fillStyle = 'rgba(255,240,190,' + (0.3 + 0.5 * Math.abs(Math.sin(t + i))) + ')'; vCirc(c, vRng(i * 3.1) * 320, vRng(i * 5.7) * 90, 1.2); c.fill(); }
    for (var q = 0; q < 7; q++) { c.strokeStyle = VRAIN[q]; c.lineWidth = 4; c.beginPath(); c.arc(160, 168, 130 - q * 5, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); }
    drawGlassCup(c, 160, 88, 1.55, t);
    c.restore();
  }

/* ============================================================================
 *  v2.0 독립 모듈 공개 API — window.StainedVolleySpritesV2
 * ========================================================================== */
  var V2 = {
    VERSION: 'v2.0',
    WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES,
    Portraits: { draw: drawPortrait, WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES },
    Players: Players, Rivals: Rivals, Walls: Walls,
    Backgrounds: { draw: drawBackground, bake: bakeBg, prebakeAll: prebakeAll, STORY_BG: STORY_BG, TIER_PAL: TIER_PAL },
    FX: { drawImpact: drawImpact, drawCutin: drawCutin, drawRefraction: drawRefraction, drawShardPlus: drawShardPlus, drawWallFX: drawWallFX, glow: vGlow },
    StoryBg: { draw: drawStoryBg, drawGlassCup: drawGlassCup, drawWorkshopBg: drawWorkshopBg, BG: STORY_BG },
    Scenes: { drawTitle: drawTitleScene, drawTrue: drawTrueScene, drawTrueCard: drawTrueCard },
    PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
    FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
    drawPortrait: drawPortrait, drawBackground: drawBackground, drawStoryBg: drawStoryBg, drawTitleScene: drawTitleScene
  };
  global.StainedVolleySpritesV2 = V2;
  if (!global.StainedVolleySprites) global.StainedVolleySprites = S;

})(typeof window !== 'undefined' ? window : this);
