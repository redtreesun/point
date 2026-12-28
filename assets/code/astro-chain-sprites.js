/* ============================================================================
 *  AstroChainSprites — 아스트로 체인: 성좌 궤도 슈터 ULTRA 코드 아트 모듈
 *  (#014 별자리 맞추기 → 별자리 드로잉 결계 액션 × 성수 보스 RPG)
 *
 *  화풍: 호안 미로 초현실 색면 × 아르데코 금박 천체도
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 코드 에셋:
 *   · 밤하늘 성역 배경 4종 (오리온 · 카시오페이아 · 백조 · 황도 십이궁) + 타이틀 장면
 *   · 사슬지기 미라 · 별 노드/사슬 · 성좌 결계 이펙트 · 별탄/적탄
 *   · 별먹이 적 5종 (위습 · 미로의 눈 · 황금 가면 · 떠도는 유성 · 사슬 파수꾼)
 *   · 성수 보스 4종 (타우루스 · 케투스 · 키그누스 · 드라코 — 3페이즈)
 *   · 별자리 도감 16종 (황도 12궁 + 4대 성역 별자리) 글리프 · 초상화 · UI 아이콘
 *
 *  POINT STUDIO 공용 에셋 — assets/code/astro-chain-sprites.js
 * ========================================================================== */
window.AstroChainSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#0A0A12';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  var PAL = {
    navy: '#070D24', navy2: '#0E1A42', navy3: '#15265C',
    gold: '#E7B64B', goldL: '#FFD97A', goldD: '#9A6E1E',
    cream: '#F7E9C5', ink: '#0A0A12',
    red: '#E63946', red2: '#FF5A4E', blue: '#2B59FF', blue2: '#4C7DFF',
    yellow: '#FFD23F', orange: '#FF8A3C', teal: '#35D0C4', violet: '#7B4DFF', pink: '#FF7BA8'
  };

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
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.closePath(); }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); c.closePath(); }
  function poly(c, pts) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i) c.lineTo(pts[i][0], pts[i][1]); else c.moveTo(pts[i][0], pts[i][1]); }
    c.closePath();
  }
  function ink(c, w, col) { c.strokeStyle = col || INK; c.lineWidth = w == null ? 3 : w; c.lineJoin = 'round'; c.lineCap = 'round'; }
  function inkFill(c, fill, w, icol) { c.fillStyle = fill; c.fill(); ink(c, w, icol); c.stroke(); }
  function starPath(c, x, y, ro, ri, n, rot) {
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

  // --------------------------------------------------------------------------
  //  데이터 — 밤하늘 성역 4 · 성수 보스 4 · 적 5 · 성좌 유물 12 · 별자리 도감 16
  // --------------------------------------------------------------------------
  var SANCTUARIES = [
    { id: 'orion', no: 1, name: '오리온 성역', short: '오리온', tag: '사냥꾼의 첫 밤', boss: 0,
      color: '#E63946', accent: '#FFD23F', bg: ['#060B20', '#14265E'],
      desc: '사냥꾼의 별자리가 잠든 첫 밤하늘. 황소 성수 타우루스가 별을 삼키고 있다.',
      theme: 'belt' },
    { id: 'cassiopeia', no: 2, name: '카시오페이아 성역', short: '카시오페이아', tag: '거울 의자의 별', boss: 1,
      color: '#35D0C4', accent: '#FFD23F', bg: ['#04122A', '#0E3A66'],
      desc: 'W 모양의 별자리가 물결처럼 흔들리는 별바다. 바다뱀 성수 케투스가 꼬리를 감았다.',
      theme: 'w' },
    { id: 'cygnus', no: 3, name: '백조 성역', short: '백조', tag: '별의 비가 내리는 날개', boss: 2,
      color: '#FF7BA8', accent: '#F7E9C5', bg: ['#0B0926', '#2A1A5E'],
      desc: '거대한 날갯짝 사이로 유성이 흐른다. 백조 성수 키그누스가 별의 비를 쏟는다.',
      theme: 'swan' },
    { id: 'zodiac', no: 4, name: '황도 십이궁', short: '황도궁', tag: '열두 별자리의 휠', boss: 3,
      color: '#E7B64B', accent: '#E63946', bg: ['#04050E', '#1C1434'],
      desc: '열두 별자리가 둥근 휠을 이루는 밤의 정점. 황도룡 성수 드라코가 세 번 깨어난다.',
      theme: 'wheel' }
  ];

  var BOSSES = [
    { id: 'taurus', no: 1, name: '황소 성수 타우루스', short: '타우루스', sign: '♉',
      color: '#E63946', accent: '#FFD23F', ink: '#5A0E14', hp: 640, r: 48,
      desc: '금빛 뿔로 별을 받아먹는 황소 성수. 고리 탄막과 돌진 별비를 쏟는다.' },
    { id: 'cetus', no: 2, name: '바다뱀 성수 케투스', short: '케투스', sign: '🐍',
      color: '#35D0C4', accent: '#FFD23F', ink: '#0A3F4A', hp: 820, r: 48,
      desc: '별바다를 감아 도는 바다뱀 성수. 나선 탄막과 독성 별안개를 퍼뜨린다.' },
    { id: 'cygnus', no: 3, name: '백조 성수 키그누스', short: '키그누스', sign: '✦',
      color: '#F7E9C5', accent: '#FF7BA8', ink: '#3A2C66', hp: 1000, r: 50,
      desc: '날개를 펼치면 별의 비가 쏟아지는 백조 성수. 유성 세례가 밤하늘을 덮는다.' },
    { id: 'draco', no: 4, name: '황도룡 성수 드라코', short: '드라코', sign: '☉',
      color: '#E7B64B', accent: '#E63946', ink: '#2A1030', hp: 1260, r: 54,
      desc: '황도 십이궁의 중심에 잠든 황도룡 성수. 세 번 깨어나며 탄막이 격해진다.' }
  ];

  var ENEMIES = [
    { id: 'wisp', name: '별먹이 위습', hp: 26, r: 12, dust: 4, color: '#FFD23F', desc: '미라의 별을 졸졸 따라오는 작은 불꽃. 몸으로 부딪힌다.' },
    { id: 'eye', name: '미로의 눈', hp: 36, r: 14, dust: 6, color: '#E63946', desc: '초현실의 눈. 멀리서 3갈래 별눈물을 쏜다.' },
    { id: 'mask', name: '황금 가면', hp: 56, r: 15, dust: 8, color: '#E7B64B', desc: '아르데코 황금 가면. 좌우로 미끄러지며 고리 탄막을 펼친다.' },
    { id: 'meteor', name: '떠오는 유성', hp: 48, r: 14, dust: 9, color: '#FF8A3C', desc: '예고 없이 돌진하는 유성. 대시로 흘려보내야 한다.' },
    { id: 'chain', name: '사슬 파수꾼', hp: 88, r: 17, dust: 13, color: '#4C7DFF', desc: '끊어진 사슬로 된 파수꾼. 나선형 별탄을 흘린다.' }
  ];
  var ENEMY_MAP = {}; ENEMIES.forEach(function (e) { ENEMY_MAP[e.id] = e; });

  var UPGRADES = [
    { id: 'aries', sign: '♈', name: '양자리의 돌진', cost: 90, desc: '대시 쿨타임 -25%', stat: 'dashCd' },
    { id: 'taurus', sign: '♉', name: '황소의 뿔', cost: 110, desc: '자동 슈터 별탄 데미지 +35%', stat: 'shotDmg' },
    { id: 'gemini', sign: '♊', name: '쌍둥이의 가호', cost: 180, desc: '성역당 1회, 치명타를 버티는 별의 갑옷', stat: 'revive' },
    { id: 'cancer', sign: '♋', name: '게자리의 껍질', cost: 130, desc: '최대 체력 +30', stat: 'maxHp' },
    { id: 'leo', sign: '♌', name: '사자의 심장', cost: 160, desc: '성좌 결계 피해 +35%', stat: 'barrierDmg' },
    { id: 'virgo', sign: '♍', name: '처녀의 별단', cost: 110, desc: '성진(별가루) 획득 +35%', stat: 'dustMul' },
    { id: 'libra', sign: '♎', name: '천칭의 저울', cost: 130, desc: '성좌 게이지 충전 +35%', stat: 'gaugeRegen' },
    { id: 'scorpius', sign: '♏', name: '전갈의 독침', cost: 170, desc: '결계에 맞은 적을 3초 둔화 (이동·공격 -35%)', stat: 'slow' },
    { id: 'sagittarius', sign: '♐', name: '궁수의 화살', cost: 150, desc: '자동 사격 속도 +25%', stat: 'fireRate' },
    { id: 'capricorn', sign: '♑', name: '염소의 절벽', cost: 140, desc: '피격 무적 시간 +40%', stat: 'iframe' },
    { id: 'aquarius', sign: '♒', name: '물병의 흐름', cost: 140, desc: '별자리 별 유지 시간 +4초', stat: 'starLife' },
    { id: 'pisces', sign: '♓', name: '물고기의 꿈', cost: 200, desc: '성수 보스 HP -15%', stat: 'bossHp' }
  ];
  var UPGRADE_MAP = {}; UPGRADES.forEach(function (u) { UPGRADE_MAP[u.id] = u; });

  // 별자리 도감 16종 — pts: 0..100 좌표계, 이은 순서가 별자리 모양
  var CODEX = [
    { id: 'aries', kind: 'zodiac', name: '양자리', sign: '♈', stars: 3, pts: [[18, 72], [44, 28], [82, 56]],
      desc: '황금빛 숫양의 뿔. 첫 별을 잇는 자에게 길을 연다.', unlock: '양자리 결계 완성' },
    { id: 'taurus', kind: 'zodiac', name: '황소자리', sign: '♉', stars: 4, pts: [[14, 30], [36, 62], [58, 34], [86, 68]],
      desc: 'V자 뿔 사이로 붉은 별 알데바란이 빛난다.', unlock: '황소자리 결계 완성' },
    { id: 'gemini', kind: 'zodiac', name: '쌍둥이자리', sign: '♊', stars: 4, pts: [[24, 18], [24, 70], [66, 24], [74, 76]],
      desc: '두 기둥처럼 나란히 선 쌍둥이의 별.', unlock: '쌍둥이자리 결계 완성' },
    { id: 'cancer', kind: 'zodiac', name: '게자리', sign: '♋', stars: 3, pts: [[22, 32], [58, 48], [46, 84]],
      desc: '집게를 든 게의 Y자 별. 보름달 아래 가장 밝다.', unlock: '게자리 결계 완성' },
    { id: 'leo', kind: 'zodiac', name: '사자자리', sign: '♌', stars: 4, pts: [[14, 72], [34, 46], [62, 36], [86, 18]],
      desc: '낫 모양의 갈기가 별을 휘두른다.', unlock: '사자자리 결계 완성' },
    { id: 'virgo', kind: 'zodiac', name: '처녀자리', sign: '♍', stars: 5, pts: [[14, 34], [34, 60], [54, 38], [72, 66], [88, 38]],
      desc: '별단을 두른 처녀의 지그재그 별길.', unlock: '처녀자리 결계 완성' },
    { id: 'libra', kind: 'zodiac', name: '천칭자리', sign: '♎', stars: 4, pts: [[18, 28], [50, 54], [82, 28], [62, 82]],
      desc: '하늘의 저울대. 빛과 어둠의 무게를 잰다.', unlock: '천칭자리 결계 완성' },
    { id: 'scorpius', kind: 'zodiac', name: '전갈자리', sign: '♏', stars: 5, pts: [[14, 20], [34, 36], [54, 50], [74, 66], [44, 84]],
      desc: '붉은 심장 안타레스에서 꼬리까지 이어지는 독침.', unlock: '전갈자리 결계 완성' },
    { id: 'sagittarius', kind: 'zodiac', name: '궁수자리', sign: '♐', stars: 4, pts: [[18, 24], [50, 46], [76, 30], [60, 80]],
      desc: '은하수 한가운데 활시위를 당기는 궁수.', unlock: '궁수자리 결계 완성' },
    { id: 'capricorn', kind: 'zodiac', name: '염소자리', sign: '♑', stars: 3, pts: [[24, 78], [50, 38], [80, 60]],
      desc: '절벽을 오르는 바다염소의 삼각 별.', unlock: '염소자리 결계 완성' },
    { id: 'aquarius', kind: 'zodiac', name: '물병자리', sign: '♒', stars: 5, pts: [[14, 34], [32, 56], [48, 34], [66, 56], [86, 34]],
      desc: '별물을 쏟아내는 물결 모양의 별자리.', unlock: '물병자리 결계 완성' },
    { id: 'pisces', kind: 'zodiac', name: '물고기자리', sign: '♓', stars: 4, pts: [[18, 24], [60, 40], [40, 74], [84, 78]],
      desc: '끈으로 묶인 두 물고기. 꿈속 바다를 헤엄친다.', unlock: '물고기자리 결계 완성' },
    { id: 'orion', kind: 'sanctuary', name: '오리온', sign: '✦', stars: 7, pts: [[14, 38], [32, 44], [50, 52], [68, 44], [86, 30], [36, 82], [78, 78]],
      desc: '사냥꾼의 허리띠 — 세 별이 나란히 밤을 가른다.', unlock: '오리온 성역 클리어' },
    { id: 'cassiopeia', kind: 'sanctuary', name: '카시오페이아', sign: 'W', stars: 5, pts: [[14, 24], [34, 68], [52, 34], [70, 68], [86, 26]],
      desc: '거울 의자에 앉은 여왕의 W자 별자리.', unlock: '카시오페이아 성역 클리어' },
    { id: 'cygnus', kind: 'sanctuary', name: '백조', sign: '✦', stars: 5, pts: [[12, 78], [30, 52], [50, 34], [72, 42], [88, 16]],
      desc: '별의 강을 날아오르는 백조의 날개.', unlock: '백조 성역 클리어' },
    { id: 'zodiac', kind: 'sanctuary', name: '황도 십이궁', sign: '☉', stars: 5, pts: [[50, 10], [88, 40], [72, 84], [28, 84], [12, 40]],
      desc: '열두 별자리를 감싸는 황금 오각 휠.', unlock: '황도 십이궁 클리어' }
  ];
  var CODEX_MAP = {}; CODEX.forEach(function (k) { CODEX_MAP[k.id] = k; });
  var ZODIAC_CODEX = CODEX.filter(function (k) { return k.kind === 'zodiac'; });
  var SANCTUARY_CODEX = CODEX.filter(function (k) { return k.kind === 'sanctuary'; });

  var BG_THEME = [
    { a: '#060B20', b: '#14265E', c1: '#E63946', c2: '#2B59FF', c3: '#FFD23F', star: '#F7E9C5' },
    { a: '#04122A', b: '#0E3A66', c1: '#35D0C4', c2: '#7B4DFF', c3: '#FFD23F', star: '#F7E9C5' },
    { a: '#0B0926', b: '#2A1A5E', c1: '#F7E9C5', c2: '#FF7BA8', c3: '#FFD23F', star: '#F7E9C5' },
    { a: '#04050E', b: '#1C1434', c1: '#E7B64B', c2: '#E63946', c3: '#4C7DFF', star: '#FFD23F' }
  ];

  // --------------------------------------------------------------------------
  //  도형 프리미티브
  // --------------------------------------------------------------------------
  function drawAsterisk(c, x, y, r, col, rot, w, arms) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    ink(c, w || 2.4, col || INK);
    var n = arms || 3;
    for (var i = 0; i < n; i++) { c.rotate(Math.PI / n); c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.stroke(); }
    c.restore();
  }

  function drawEyeStar(c, x, y, r, t, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.rotate(o.rot || 0);
    var i, lash = o.lash == null ? 12 : o.lash;
    c.strokeStyle = o.ink || INK; c.lineCap = 'round';
    for (i = 0; i < lash; i++) {
      var a = i / lash * TAU + Math.sin((t || 0) * 0.8 + i) * 0.08;
      var r1 = r * (i % 2 ? 1.22 : 1.52), r2 = r * (i % 2 ? 1.40 : 1.88);
      c.lineWidth = i % 2 ? 2.2 : 3.2;
      c.beginPath(); c.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); c.stroke();
    }
    starPath(c, 0, 0, r, r * 0.66, 8, Math.PI / 8);
    inkFill(c, o.star || PAL.yellow, 3, o.ink || INK);
    ell(c, 0, 0, r * 0.62, r * 0.44); c.fillStyle = o.white || PAL.cream; c.fill(); ink(c, 2.6, o.ink || INK); c.stroke();
    var blink = (Math.sin((t || 0) * 1.15) > 0.997) ? 0.14 : 1;
    c.save(); c.scale(1, blink);
    circ(c, 0, 0, r * 0.30); inkFill(c, o.iris || PAL.blue, 2, o.ink || INK);
    circ(c, 0, 0, r * 0.15); c.fillStyle = INK; c.fill();
    circ(c, -r * 0.07, -r * 0.07, Math.max(1, r * 0.05)); c.fillStyle = PAL.cream; c.fill();
    c.restore();
    c.restore();
  }

  function blobPath(c, cx, cy, rx, ry, seed, t) {
    var n = 9, pts = [], i;
    for (i = 0; i < n; i++) {
      var a = i / n * TAU + Math.sin((t || 0) * 0.2 + seed) * 0.05;
      var wob = 0.80 + 0.32 * rng(seed * 13.7 + i * 3.31) + 0.04 * Math.sin((t || 0) * 0.7 + i);
      pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
    }
    c.beginPath();
    var mx = (pts[n - 1][0] + pts[0][0]) / 2, my = (pts[n - 1][1] + pts[0][1]) / 2;
    c.moveTo(mx, my);
    for (i = 0; i < n; i++) {
      var p = pts[i], q = pts[(i + 1) % n];
      c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
  }
  function drawBlob(c, cx, cy, rx, ry, seed, col, t, inkW) {
    blobPath(c, cx, cy, rx, ry, seed, t || 0);
    c.fillStyle = col; c.fill();
    if (inkW !== 0) { ink(c, inkW == null ? 3 : inkW, INK); c.stroke(); }
  }

  function drawDecoArc(c, cx, cy, r, a0, a1, w, col) {
    c.beginPath(); c.arc(cx, cy, r, a0, a1); c.strokeStyle = col || PAL.gold; c.lineWidth = w || 2; c.lineCap = 'butt'; c.stroke();
  }
  function drawSunburst(c, cx, cy, r0, r1, n, a0, a1, col, w, alt) {
    c.strokeStyle = col || PAL.gold; c.lineWidth = w || 1.6; c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var a = a0 + (a1 - a0) * (n === 1 ? 0.5 : i / (n - 1));
      if (alt && i % 2) continue;
      var ra = r0 + (alt ? (i % 3) * 4 : 0);
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * ra, cy + Math.sin(a) * ra);
      c.lineTo(cx + Math.cos(a) * (r1 + (i % 2 ? -6 : 0)), cy + Math.sin(a) * (r1 + (i % 2 ? -6 : 0)));
      c.stroke();
    }
  }
  function drawLadder(c, x, y, h, lean, col, w) {
    c.save(); c.translate(x, y); c.rotate(lean || 0);
    ink(c, w || 3, col || PAL.gold);
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(-6, -h); c.moveTo(6, 0); c.lineTo(6, -h); c.stroke();
    for (var yy = -h + 8; yy < 0; yy += 12) { c.beginPath(); c.moveTo(-6, yy); c.lineTo(6, yy); c.stroke(); }
    c.restore();
  }
  function drawCrescent(c, x, y, r, rot, col, inkW) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.beginPath();
    c.arc(0, 0, r, Math.PI * 0.32, Math.PI * 1.68, false);
    c.arc(r * 0.46, 0, r * 0.80, Math.PI * 1.60, Math.PI * 0.40, true);
    c.closePath();
    c.fillStyle = col || PAL.gold; c.fill();
    if (inkW !== 0) { ink(c, inkW == null ? 2.6 : inkW, INK); c.stroke(); }
    c.restore();
  }
  function drawStarDots(c, pts, cx, cy, scale, t, o) {
    o = o || {};
    var n = pts.length, P = [], i;
    for (i = 0; i < n; i++) P.push([cx + (pts[i][0] - 50) * scale, cy + (pts[i][1] - 50) * scale]);
    ink(c, o.lw || 2.2, o.line || PAL.gold);
    c.beginPath();
    for (i = 0; i < n; i++) { if (i) c.lineTo(P[i][0], P[i][1]); else c.moveTo(P[i][0], P[i][1]); }
    if (o.closed !== false) c.closePath();
    c.stroke();
    for (i = 0; i < n; i++) {
      var r = (o.r || 5) * (i === 0 ? 1.22 : 1) * (1 + 0.1 * Math.sin((t || 0) * 2 + i));
      glow(c, P[i][0], P[i][1], r * 3.2, o.dot || PAL.yellow, 0.4);
      circ(c, P[i][0], P[i][1], r); inkFill(c, o.dot || PAL.yellow, 1.8, INK);
    }
    return P;
  }

  // --------------------------------------------------------------------------
  //  성역 배경 4종 (390×800) — 미로 색면 + 아르데코 금박 천체도
  // --------------------------------------------------------------------------
  function drawBackground(c, sIdx, t) {
    sIdx = clamp(sIdx | 0, 0, 3); t = t || 0;
    var th = BG_THEME[sIdx], i, a;
    // 하늘 그라데이션
    var g = c.createLinearGradient(0, 0, 0, 800);
    g.addColorStop(0, th.a); g.addColorStop(0.55, th.b); g.addColorStop(1, th.a);
    c.fillStyle = g; c.fillRect(0, 0, 390, 800);

    // 별가루
    for (i = 0; i < 78; i++) {
      var sx = rng(i * 3.17 + sIdx * 11) * 390, sy = rng(i * 7.71 + sIdx * 5 + 3) * 800;
      var sr = 0.55 + rng(i * 1.93) * 1.45;
      var al = 0.25 + 0.55 * Math.abs(Math.sin(t * 0.8 + i * 1.7));
      c.globalAlpha = al; circ(c, sx, sy, sr); c.fillStyle = th.star; c.fill();
    }
    c.globalAlpha = 1;

    // 아르데코 금박 원호 (공통)
    drawDecoArc(c, 195, -40, 190, 0.1 * Math.PI, 0.9 * Math.PI, 2.4, PAL.gold);
    drawDecoArc(c, 195, -40, 214, 0.14 * Math.PI, 0.86 * Math.PI, 1.2, PAL.gold);
    drawDecoArc(c, 195, -40, 238, 0.2 * Math.PI, 0.8 * Math.PI, 1, hexA(PAL.gold, 0.6));
    drawSunburst(c, 195, -40, 246, 268, 21, 0.22 * Math.PI, 0.78 * Math.PI, hexA(PAL.gold, 0.75), 1.4);
    // 구석 아르데코 팬
    drawDecoArc(c, 390, 800, 150, Math.PI, 1.5 * Math.PI, 1.6, hexA(PAL.gold, 0.55));
    drawDecoArc(c, 390, 800, 168, Math.PI, 1.5 * Math.PI, 1, hexA(PAL.gold, 0.4));
    drawDecoArc(c, 0, 800, 120, 1.5 * Math.PI, TAU, 1.4, hexA(PAL.gold, 0.45));
    // 천체도 궤도 원
    c.strokeStyle = hexA(PAL.gold, 0.22); c.lineWidth = 1;
    c.beginPath(); c.arc(330, 130, 74, 0, TAU); c.stroke();
    c.beginPath(); c.arc(330, 130, 52, 0, TAU); c.stroke();
    c.beginPath(); c.arc(48, 210, 44, 0, TAU); c.stroke();

    if (sIdx === 0) {
      // 오리온 — 붉은 황소 색면 + 허리띠 세 별 + 눈별
      drawBlob(c, 82, 520, 86, 68, 3.2, hexA(th.c1, 0.9), t, 3.2);
      drawBlob(c, 318, 260, 56, 44, 7.4, hexA(th.c2, 0.85), t, 3);
      drawBlob(c, 320, 640, 70, 54, 5.1, hexA(th.c3, 0.9), t, 3);
      drawBlob(c, 50, 690, 40, 34, 9.3, PAL.cream, t, 2.6);
      c.fillStyle = INK;
      circ(c, 92, 512, 13); c.fill(); circ(c, 60, 548, 6); c.fill();
      drawAsterisk(c, 300, 250, 18, INK, 0.3, 3.4, 3);
      drawAsterisk(c, 312, 636, 15, th.c1, 0.5, 3, 3);
      drawCrescent(c, 346, 420, 20, -0.4, PAL.cream, 2.2);
      // 오리온 별자리 (허리띠 포함)
      drawStarDots(c, CODEX_MAP.orion.pts, 195, 190, 1.5, t, { r: 4.2, lw: 1.6, line: hexA(PAL.gold, 0.55), dot: th.c3 });
      drawEyeStar(c, 196, 108, 26, t, { iris: th.c2 });
      drawLadder(c, 350, 560, 66, 0.12, hexA(PAL.gold, 0.75), 2.4);
    } else if (sIdx === 1) {
      // 카시오페이아 — W 별자리 + 청록/보라 색면 + 물결
      drawBlob(c, 70, 470, 78, 62, 2.2, hexA(th.c1, 0.82), t, 3.2);
      drawBlob(c, 322, 330, 60, 48, 6.6, hexA(th.c2, 0.85), t, 3);
      drawBlob(c, 300, 650, 62, 46, 4.4, hexA(th.c3, 0.9), t, 2.8);
      c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(52, 500); c.quadraticCurveTo(90, 470, 120, 505); c.stroke();
      drawAsterisk(c, 320, 322, 17, INK, 0.2, 3.2, 4);
      drawCrescent(c, 60, 630, 22, 0.5, PAL.cream, 2.2);
      // W 별자리 (카시오페이아)
      drawStarDots(c, CODEX_MAP.cassiopeia.pts, 195, 176, 2.2, t, { r: 5, lw: 2.4, line: hexA(PAL.gold, 0.8), dot: th.c3 });
      drawEyeStar(c, 320, 130, 22, t, { iris: th.c1 });
      // 물결 선
      c.strokeStyle = hexA(PAL.cream, 0.35); c.lineWidth = 1.6;
      for (i = 0; i < 4; i++) {
        c.beginPath();
        for (var wx = 20; wx <= 370; wx += 10) {
          var wy = 700 + i * 16 + Math.sin(wx * 0.05 + t * 1.4 + i) * 5;
          if (wx === 20) c.moveTo(wx, wy); else c.lineTo(wx, wy);
        }
        c.stroke();
      }
      drawLadder(c, 40, 320, 60, -0.1, hexA(PAL.gold, 0.7), 2.4);
    } else if (sIdx === 2) {
      // 백조 — 날개 곡선 + 유성 + 분홍/크림 색면
      drawBlob(c, 80, 560, 82, 62, 1.7, hexA(th.c2, 0.78), t, 3.2);
      drawBlob(c, 316, 420, 58, 46, 8.2, hexA(th.c3, 0.9), t, 2.8);
      drawBlob(c, 60, 250, 42, 34, 4.9, hexA(th.c1, 0.85), t, 2.6);
      drawBlob(c, 330, 680, 54, 40, 6.1, hexA(th.c2, 0.8), t, 2.8);
      drawAsterisk(c, 76, 556, 16, INK, 0.4, 3.2, 3);
      drawCrescent(c, 330, 420, 20, -0.5, PAL.cream, 2.2);
      // 백조 별자리
      drawStarDots(c, CODEX_MAP.cygnus.pts, 195, 190, 2.15, t, { r: 4.8, lw: 2.2, line: hexA(PAL.gold, 0.85), dot: th.c3 });
      drawEyeStar(c, 322, 112, 22, t, { iris: th.c2 });
      // 유성 꼬리
      for (i = 0; i < 5; i++) {
        var mx = 40 + rng(i * 4.4 + 2) * 300, my = 250 + ((t * 26 + i * 70) % 260);
        c.globalAlpha = 0.5; drawAsterisk(c, mx, my, 4 + i % 2 * 2, PAL.cream, i + t * 0.4, 1.8, 4); c.globalAlpha = 1;
      }
      drawLadder(c, 356, 560, 70, 0.16, hexA(PAL.gold, 0.7), 2.4);
    } else {
      // 황도 십이궁 — 거대한 황금 태양바퀴 + 12궁 글리프 + 붉은 색면
      var cx = 195, cy = 420;
      drawSunburst(c, cx, cy, 120, 320, 36, 0, TAU, hexA(PAL.gold, 0.28), 1.3);
      drawDecoArc(c, cx, cy, 200, 0, TAU, 2.2, hexA(PAL.gold, 0.6));
      drawDecoArc(c, cx, cy, 168, 0, TAU, 1.2, hexA(PAL.gold, 0.45));
      drawDecoArc(c, cx, cy, 110, 0, TAU, 1.4, hexA(PAL.red, 0.65));
      var signs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
      c.font = '900 15px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < 12; i++) {
        a = i / 12 * TAU + t * 0.04;
        var gx = cx + Math.cos(a) * 184, gy = cy + Math.sin(a) * 184;
        circ(c, gx, gy, 12); c.fillStyle = hexA(PAL.gold, 0.18); c.fill();
        c.strokeStyle = hexA(PAL.gold, 0.7); c.lineWidth = 1.4; c.stroke();
        c.fillStyle = i % 3 === 0 ? PAL.red : PAL.goldL; c.fillText(signs[i], gx, gy + 1);
      }
      drawBlob(c, 72, 620, 66, 52, 5.2, hexA(th.c2, 0.8), t, 3);
      drawBlob(c, 326, 250, 52, 40, 3.9, hexA(th.c3, 0.8), t, 2.8);
      drawAsterisk(c, 70, 618, 16, INK, 0.2, 3.2, 3);
      drawEyeStar(c, 195, 200, 30, t, { iris: th.c2, star: th.c1 });
      drawCrescent(c, 330, 560, 20, 0.7, PAL.cream, 2.2);
    }

    // 하단 어둠 그라데이션
    var gb = c.createLinearGradient(0, 640, 0, 800);
    gb.addColorStop(0, 'rgba(4,6,18,0)'); gb.addColorStop(1, 'rgba(4,6,18,0.82)');
    c.fillStyle = gb; c.fillRect(0, 640, 390, 160);
  }

  // --------------------------------------------------------------------------
  //  타이틀 장면 (390×800) — 황금 태양 아치 · 미로의 눈별 · 사슬지기 미라
  // --------------------------------------------------------------------------
  function drawTitleScene(c, t) {
    t = t || 0;
    var g = c.createLinearGradient(0, 0, 0, 800);
    g.addColorStop(0, '#04081C'); g.addColorStop(0.5, '#0F1C4E'); g.addColorStop(1, '#050818');
    c.fillStyle = g; c.fillRect(0, 0, 390, 800);
    for (var i = 0; i < 90; i++) {
      var sx = rng(i * 3.17) * 390, sy = rng(i * 7.71 + 3) * 800, sr = 0.5 + rng(i * 1.93) * 1.5;
      c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 0.9 + i * 1.7));
      circ(c, sx, sy, sr); c.fillStyle = PAL.cream; c.fill();
    }
    c.globalAlpha = 1;
    // 아르데코 태양 아치
    drawDecoArc(c, 195, 250, 150, 0, TAU, 2.6, PAL.gold);
    drawDecoArc(c, 195, 250, 170, 0, TAU, 1.2, PAL.gold);
    drawDecoArc(c, 195, 250, 268, 0, TAU, 1.4, hexA(PAL.gold, 0.5));
    drawSunburst(c, 195, 250, 176, 262, 40, 0, TAU, hexA(PAL.gold, 0.5), 1.5, true);
    drawSunburst(c, 195, 250, 190, 320, 24, 0, TAU, hexA(PAL.gold, 0.3), 2.2);
    // 미로 색면
    drawBlob(c, 62, 430, 62, 50, 2.4, PAL.red, t, 3.4);
    drawBlob(c, 330, 400, 54, 42, 6.3, PAL.blue, t, 3.2);
    drawBlob(c, 316, 586, 60, 44, 4.1, PAL.yellow, t, 3.2);
    drawBlob(c, 74, 610, 56, 40, 8.7, PAL.teal, t, 3.2);
    c.fillStyle = INK; circ(c, 68, 424, 11); c.fill(); circ(c, 44, 452, 5); c.fill();
    drawAsterisk(c, 322, 396, 17, INK, 0.3, 3.4, 3);
    drawAsterisk(c, 70, 606, 14, INK, 0.1, 3, 3);
    drawCrescent(c, 348, 300, 20, -0.4, PAL.cream, 2.4);
    drawCrescent(c, 40, 300, 15, 0.6, PAL.gold, 2.2);
    drawLadder(c, 356, 560, 76, 0.15, hexA(PAL.gold, 0.8), 2.6);
    // 위성 궤도
    c.strokeStyle = hexA(PAL.gold, 0.45); c.lineWidth = 1.6;
    c.beginPath(); c.ellipse(195, 250, 206, 78, -0.22, 0, TAU); c.stroke();
    for (i = 0; i < 6; i++) {
      var oa = i * 0.5 + 0.6, px = 195 + Math.cos(oa) * 206, py = 250 + Math.sin(oa) * 78;
      c.save(); c.translate(195, 250); c.rotate(-0.22); circ(c, Math.cos(oa) * 206, Math.sin(oa) * 78 * 1, 4.4); c.fillStyle = i % 2 ? PAL.red : PAL.yellow; c.fill(); ink(c, 1.6, INK); c.stroke(); c.restore();
    }
    // 거대한 미로의 눈별
    drawEyeStar(c, 195, 250, 74, t, { iris: PAL.blue, white: PAL.cream, star: PAL.yellow });
    // 황금 사슬 아치 (미라 → 눈별)
    var chain = [[195, 644], [150, 600], [122, 548], [138, 492], [180, 462], [195, 420]];
    for (i = 0; i < chain.length - 1; i++) {
      var p = chain[i], q = chain[i + 1];
      ink(c, 5, INK); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      ink(c, 2.6, PAL.gold); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      for (var k = 1; k <= 4; k++) {
        var bx = lerp(p[0], q[0], k / 5), by = lerp(p[1], q[1], k / 5) + Math.sin(t * 2 + i + k) * 1.5;
        circ(c, bx, by, 3.2); inkFill(c, k % 2 ? PAL.cream : PAL.red, 1.6, INK);
      }
    }
    // 사슬 별 노드 3개
    [[150, 600, PAL.yellow], [122, 548, PAL.red], [138, 492, PAL.blue]].forEach(function (s, n) {
      glow(c, s[0], s[1], 24, s[2], 0.5);
      starPath(c, s[0], s[1], 11 + Math.sin(t * 3 + n) * 1.2, 4.6, 5, -Math.PI / 2 + Math.sin(t + n) * 0.2);
      inkFill(c, s[2], 2.4, INK);
    });
    // 사슬지기 미라 (큰 스케일)
    drawHero(c, 195, 652, t, { scale: 1.85 });
    drawAsterisk(c, 120, 700, 10, hexA(PAL.cream, 0.7), 0.4, 2, 4);
    drawAsterisk(c, 268, 690, 8, hexA(PAL.gold, 0.8), 0.2, 2, 4);
    // 하단 페이드
    var gb = c.createLinearGradient(0, 560, 0, 800);
    gb.addColorStop(0, 'rgba(4,7,20,0)'); gb.addColorStop(1, 'rgba(4,7,20,0.9)');
    c.fillStyle = gb; c.fillRect(0, 560, 390, 240);
  }

  // --------------------------------------------------------------------------
  //  전장 아레나 프레임 — 아르데코 금박 액자 (x=10,y=92,w=370,h=612)
  // --------------------------------------------------------------------------
  function drawArenaFrame(c, sIdx, t) {
    var th = BG_THEME[clamp(sIdx | 0, 0, 3)];
    c.save();
    // 액자
    rr(c, 10, 92, 370, 612, 18);
    c.fillStyle = 'rgba(4,7,20,0.18)'; c.fill();
    ink(c, 3.2, PAL.gold); c.stroke();
    rr(c, 15, 97, 360, 602, 14);
    ink(c, 1, hexA(PAL.gold, 0.55)); c.stroke();
    // 모서리 아르데코 팬
    var corners = [[24, 106, 1, 1], [366, 106, -1, 1], [24, 690, 1, -1], [366, 690, -1, -1]];
    for (var i = 0; i < 4; i++) {
      var cx = corners[i][0], cy = corners[i][1], dx = corners[i][2], dy = corners[i][3];
      c.save(); c.translate(cx, cy); c.scale(dx, dy);
      ink(c, 2, hexA(PAL.gold, 0.9));
      for (var k = 0; k < 3; k++) { c.beginPath(); c.arc(0, 0, 12 + k * 7, 0, Math.PI / 2); c.stroke(); }
      c.beginPath(); c.moveTo(14, 14); c.lineTo(34, 14); c.moveTo(14, 14); c.lineTo(14, 34); c.stroke();
      c.restore();
    }
    // 상단 중앙 별 장식
    drawAsterisk(c, 195, 92, 7, PAL.gold, t * 0.4, 2.2, 4);
    // 별가루 반짝임 (아레나 내부)
    for (var s = 0; s < 14; s++) {
      var ax = 30 + rng(s * 5.1 + 1) * 330, ay = 110 + rng(s * 9.3 + 2) * 570;
      c.globalAlpha = 0.12 + 0.14 * Math.abs(Math.sin(t * 0.7 + s));
      drawAsterisk(c, ax, ay, 3 + rng(s) * 3, th.star, s + t * 0.2, 1.2, 4);
    }
    c.globalAlpha = 1;
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  별자리 도감 글리프 (허브/도감 미니 캔버스용)
  // --------------------------------------------------------------------------
  function drawCodexGlyph(c, codexId, x, y, size, t, locked) {
    var k = CODEX_MAP[codexId] || CODEX[0];
    c.save(); c.translate(x, y);
    var R = size * 0.46;
    var g = c.createRadialGradient(0, 0, 2, 0, 0, R);
    g.addColorStop(0, locked ? '#1A2146' : '#152A64'); g.addColorStop(1, '#070D24');
    circ(c, 0, 0, R); c.fillStyle = g; c.fill();
    ink(c, 2, locked ? hexA(PAL.gold, 0.35) : PAL.gold); c.stroke();
    drawDecoArc(c, 0, 0, R * 0.86, 0, TAU, 1, hexA(PAL.gold, locked ? 0.2 : 0.5));
    if (locked) {
      c.font = '900 ' + Math.round(size * 0.34) + 'px ' + SERIF;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = hexA(PAL.gold, 0.4); c.fillText('?', 0, 2);
    } else {
      drawStarDots(c, k.pts, 0, 0, size * 0.62 / 100 * 1.0, t || 0, { r: Math.max(2.2, size * 0.035), lw: 1.6, line: hexA(PAL.gold, 0.85), dot: PAL.yellow });
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기 1 — 데이터와 프리미티브 (나머지는 sprites2.js에서 이어 쓴다)
  // --------------------------------------------------------------------------
  var API = {
    version: '1.0', TAU: TAU, INK: INK, FONT: FONT, SERIF: SERIF, PAL: PAL,
    SANCTUARIES: SANCTUARIES, BOSSES: BOSSES, ENEMIES: ENEMIES, ENEMY_MAP: ENEMY_MAP,
    UPGRADES: UPGRADES, UPGRADE_MAP: UPGRADE_MAP, CODEX: CODEX, CODEX_MAP: CODEX_MAP,
    ZODIAC_CODEX: ZODIAC_CODEX, SANCTUARY_CODEX: SANCTUARY_CODEX, BG_THEME: BG_THEME,
    clamp: clamp, lerp: lerp, rng: rng, hexA: hexA, rr: rr, circ: circ, ell: ell, poly: poly,
    starPath: starPath, glow: glow, ink: ink, inkFill: inkFill,
    drawAsterisk: drawAsterisk, drawEyeStar: drawEyeStar, drawBlob: drawBlob,
    drawDecoArc: drawDecoArc, drawSunburst: drawSunburst, drawLadder: drawLadder,
    drawCrescent: drawCrescent, drawStarDots: drawStarDots,
    drawBackground: drawBackground, drawTitleScene: drawTitleScene,
    drawArenaFrame: drawArenaFrame, drawCodexGlyph: drawCodexGlyph
  };
/* ============================================================================
 *  AstroChainSprites — sprites2.js (캐릭터 · 적 · 성수 보스 · 별 노드 · 결계 · 초상화)
 * ========================================================================== */

  // --------------------------------------------------------------------------
  //  사슬지기 미라 (플레이어)
  // --------------------------------------------------------------------------
  function drawHero(c, x, y, t, o) {
    o = o || {}; var s = o.scale || 1;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (o.invuln) c.globalAlpha = 0.5 + 0.45 * Math.abs(Math.sin(t * 26));
    glow(c, 0, 0, 32, PAL.gold, 0.34);
    // 빨간 스카프 꼬리
    var wv = Math.sin(t * 6) * 2.6;
    c.beginPath(); c.moveTo(-6, 3); c.quadraticCurveTo(-20, 5 + wv, -26, 13 + wv); c.quadraticCurveTo(-14, 12, -4, 9); c.closePath();
    inkFill(c, PAL.red, 2.2);
    // 다리
    ink(c, 3, INK); c.beginPath(); c.moveTo(-4, 11); c.lineTo(-5, 17); c.moveTo(4, 11); c.lineTo(5, 17); c.stroke();
    // 망토 몸통
    c.beginPath(); c.moveTo(-9, 1); c.quadraticCurveTo(-14, 14, -6, 14); c.quadraticCurveTo(0, 17, 6, 14); c.quadraticCurveTo(14, 14, 9, 1); c.closePath();
    inkFill(c, PAL.blue, 2.2);
    starPath(c, 0, 8, 4.8, 2.1, 4, Math.PI / 4); inkFill(c, PAL.yellow, 1.4);
    // 머리
    circ(c, 0, -4, 8.6); inkFill(c, PAL.cream, 2.2);
    // 머리카락
    c.beginPath(); c.arc(0, -5, 9.1, Math.PI * 0.97, Math.PI * 2.03); c.lineTo(7.8, -2.4); c.quadraticCurveTo(0, -7.6, -7.8, -2.4); c.closePath(); inkFill(c, INK, 1.4);
    circ(c, -8.6, 0, 3.1); inkFill(c, INK, 1.2); circ(c, 8.6, 0, 3.1); inkFill(c, INK, 1.2);
    // 눈 · 볼터치 · 미소
    circ(c, -3.2, -3.2, 1.5); c.fillStyle = INK; c.fill();
    circ(c, 3.2, -3.2, 1.5); c.fillStyle = INK; c.fill();
    circ(c, -5.7, -0.4, 1.7); c.fillStyle = hexA(PAL.red, 0.7); c.fill();
    circ(c, 5.7, -0.4, 1.7); c.fillStyle = hexA(PAL.red, 0.7); c.fill();
    c.beginPath(); c.arc(0, -1.8, 2.2, 0.15, Math.PI - 0.15); ink(c, 1.4, INK); c.stroke();
    // 별 왕관
    starPath(c, 0, -15.5, 5.4 + Math.sin(t * 4) * 0.5, 2.2, 4, Math.PI / 4 + t * 0.3); inkFill(c, PAL.yellow, 1.6);
    // 별 지팡이
    ink(c, 2, INK); c.beginPath(); c.moveTo(10, 6); c.lineTo(17, 2); c.stroke();
    starPath(c, 18.5, 1.5, 4.4 + Math.sin(t * 5) * 0.4, 1.9, 5, t * 0.5); inkFill(c, PAL.gold, 1.4);
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  사슬 링크 · 별 노드 · 결계
  // --------------------------------------------------------------------------
  function drawChainLink(c, x1, y1, x2, y2, t, col, w) {
    c.save();
    ink(c, (w || 5) + 2.2, hexA(INK, 0.85)); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    ink(c, w || 5, col || PAL.gold); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    var d = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.floor(d / 15));
    for (var i = 1; i <= n; i++) {
      var f = i / (n + 1), bx = lerp(x1, x2, f), by = lerp(y1, y2, f) + Math.sin(t * 5 + i) * 1.6;
      circ(c, bx, by, 3); inkFill(c, i % 2 ? PAL.cream : (col || PAL.gold), 1.4, INK);
    }
    c.restore();
  }

  function drawStarNode(c, x, y, idx, st, t, col, r) {
    st = st || {}; r = r || 13;
    c.save(); c.translate(x, y);
    var pulse = st.next ? 1 + 0.12 * Math.sin(t * 8) : 1;
    glow(c, 0, 0, r * 2.7, st.taken ? (col || PAL.red) : PAL.goldL, st.next ? 0.62 : 0.4);
    // 회전 아르데코 점선 링
    c.save(); c.rotate(t * (st.next ? 1.6 : 0.6));
    c.setLineDash([4, 4]); c.lineDashOffset = -t * 18;
    circ(c, 0, 0, r + 5.5 * pulse); ink(c, st.next ? 2.6 : 1.7, st.next ? PAL.goldL : hexA(PAL.gold, 0.75)); c.stroke();
    c.setLineDash([]);
    c.restore();
    if (st.next) { circ(c, 0, 0, r + 10 + 2 * Math.sin(t * 8)); ink(c, 1.6, hexA(PAL.cream, 0.8)); c.stroke(); }
    // 별 본체
    starPath(c, 0, 0, r * pulse, r * 0.52, 5, -Math.PI / 2 + Math.sin(t * 1.5 + idx) * 0.12);
    inkFill(c, st.taken ? (col || PAL.red) : (st.next ? PAL.cream : PAL.yellow), 2.4, INK);
    // 번호
    c.font = '900 ' + Math.round(r * 0.86) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = st.taken ? PAL.cream : INK;
    c.fillText(String(idx + 1), 0, 1);
    c.restore();
  }

  function drawBarrier(c, pts, p, t, col, label) {
    if (!pts || pts.length < 3) return;
    var n = pts.length, i;
    var a = p < 0.14 ? p / 0.14 : Math.max(0, 1 - (p - 0.14) / 0.86);
    var cx = 0, cy = 0;
    for (i = 0; i < n; i++) { cx += pts[i][0]; cy += pts[i][1]; }
    cx /= n; cy /= n;
    c.save();
    c.beginPath();
    for (i = 0; i < n; i++) { if (i) c.lineTo(pts[i][0], pts[i][1]); else c.moveTo(pts[i][0], pts[i][1]); }
    c.closePath();
    var g = c.createLinearGradient(cx - 90, cy - 90, cx + 90, cy + 90);
    g.addColorStop(0, hexA(PAL.goldL, 0.36 * a)); g.addColorStop(0.5, hexA(col || PAL.red, 0.30 * a)); g.addColorStop(1, hexA(PAL.blue, 0.30 * a));
    c.fillStyle = g; c.fill();
    ink(c, 4.4, hexA(PAL.goldL, Math.min(1, a + 0.12))); c.stroke();
    ink(c, 1.6, hexA(INK, a)); c.stroke();
    // 안쪽 동심 다각형
    for (var k = 1; k <= 2; k++) {
      var f = 1 - k * 0.14;
      c.beginPath();
      for (i = 0; i < n; i++) {
        var px = cx + (pts[i][0] - cx) * f, py = cy + (pts[i][1] - cy) * f;
        if (i) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.closePath(); ink(c, 1.5, hexA(PAL.gold, 0.55 * a)); c.stroke();
    }
    // 방사 섬광
    c.strokeStyle = hexA(PAL.goldL, 0.6 * a); c.lineWidth = 1.5;
    for (i = 0; i < 18; i++) {
      var ang = i / 18 * TAU + t * 0.7;
      var r0 = 12 + ((p * 34 + i * 7) % 24), r1 = r0 + 18 + (i % 3) * 9;
      c.beginPath(); c.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); c.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); c.stroke();
    }
    // 중앙 미로의 눈별
    c.globalAlpha = Math.min(1, a + 0.1);
    drawEyeStar(c, cx, cy, 21 * (0.8 + 0.2 * Math.min(1, p * 5)), t, { iris: col || PAL.red });
    // 꼭짓점 별
    for (i = 0; i < n; i++) {
      glow(c, pts[i][0], pts[i][1], 26, PAL.goldL, 0.5 * a);
      starPath(c, pts[i][0], pts[i][1], 8.5 + (i % 2) * 2, 3.4, 4, t * 2 + i); inkFill(c, PAL.cream, 1.8, INK);
    }
    if (label) {
      c.globalAlpha = Math.min(1, a + 0.2);
      c.font = '900 14px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(label, cx, cy - 46);
      c.fillStyle = PAL.cream; c.fillText(label, cx, cy - 46);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  별먹이 적 5종
  // --------------------------------------------------------------------------
  function drawEnemy(c, type, x, y, t, o) {
    o = o || {};
    c.save(); c.translate(x, y);
    if (o.hurt) { glow(c, 0, 0, 34, '#FFFFFF', 0.6); }
    if (type === 'wisp') {
      glow(c, 0, 0, 26, PAL.yellow, 0.42);
      var wob = Math.sin(t * 6 + x * 0.1) * 2.2;
      c.beginPath(); c.moveTo(0, -15 - wob); c.quadraticCurveTo(11, -4, 8, 6); c.quadraticCurveTo(0, 14, -8, 6); c.quadraticCurveTo(-11, -4, 0, -15 - wob); c.closePath();
      inkFill(c, PAL.yellow, 2.4);
      c.beginPath(); c.moveTo(0, -6 - wob); c.quadraticCurveTo(5, 0, 3, 6); c.quadraticCurveTo(0, 9, -3, 6); c.quadraticCurveTo(-5, 0, 0, -6 - wob); c.closePath();
      c.fillStyle = PAL.orange; c.fill();
      circ(c, 0, 1, 2.6); c.fillStyle = INK; c.fill();
      circ(c, -1, 0, 0.9); c.fillStyle = '#FFFFFF'; c.fill();
      ink(c, 1.8, INK);
      c.beginPath(); c.moveTo(-8, 2); c.lineTo(-13, 0 + wob * 0.4); c.moveTo(8, 2); c.lineTo(13, 0 - wob * 0.4); c.stroke();
    } else if (type === 'eye') {
      glow(c, 0, 0, 28, PAL.red, 0.4);
      // 속눈썹
      ink(c, 2.4, INK);
      for (var i = 0; i < 5; i++) {
        var aa = -0.9 + i * 0.45;
        c.beginPath(); c.moveTo(Math.cos(aa) * 15, -Math.abs(Math.sin(aa)) * 10 - 1); c.lineTo(Math.cos(aa) * 21, -Math.abs(Math.sin(aa)) * 16 - 2); c.stroke();
      }
      c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(0, -15, 16, 0); c.quadraticCurveTo(0, 15, -16, 0); c.closePath();
      inkFill(c, PAL.cream, 2.6);
      // 홍채는 플레이어를 응시
      var look = o.look || { x: 0, y: 0 };
      circ(c, look.x * 4, look.y * 4, 6.4); inkFill(c, PAL.red, 2, INK);
      circ(c, look.x * 5, look.y * 5, 3); c.fillStyle = INK; c.fill();
      circ(c, look.x * 5 - 1.4, look.y * 5 - 1.4, 1.1); c.fillStyle = '#FFFFFF'; c.fill();
      // 금박 눈썹
      ink(c, 2.2, PAL.gold); c.beginPath(); c.arc(0, 2, 19, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    } else if (type === 'mask') {
      glow(c, 0, 0, 28, PAL.gold, 0.42);
      // 부채꼴 머리장식
      ink(c, 2.2, PAL.gold);
      for (var m = -3; m <= 3; m++) { c.beginPath(); c.moveTo(m * 3, -14); c.lineTo(m * 7, -24 - Math.abs(m) * -2); c.stroke(); }
      // 가면 실루엣
      c.beginPath(); c.moveTo(0, -16); c.lineTo(16, -8); c.lineTo(13, 8); c.lineTo(0, 17); c.lineTo(-13, 8); c.lineTo(-16, -8); c.closePath();
      inkFill(c, PAL.gold, 2.6);
      // 눈구멍 (미로 눈)
      c.beginPath(); c.moveTo(-11, -3); c.quadraticCurveTo(-6, -9, -1, -3); c.quadraticCurveTo(-6, 2, -11, -3); c.closePath(); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(11, -3); c.quadraticCurveTo(6, -9, 1, -3); c.quadraticCurveTo(6, 2, 11, -3); c.closePath(); c.fillStyle = INK; c.fill();
      circ(c, -6, -3, 1.6); c.fillStyle = PAL.red; c.fill(); circ(c, 6, -3, 1.6); c.fillStyle = PAL.red; c.fill();
      // 이마 다이아몬드 · 입
      poly(c, [[0, -11], [3.4, -6], [0, -1], [-3.4, -6]]); inkFill(c, PAL.red, 1.6);
      ink(c, 2, INK); c.beginPath(); c.moveTo(-5, 10); c.lineTo(5, 10); c.stroke();
    } else if (type === 'meteor') {
      glow(c, 0, 0, 30, PAL.orange, 0.45);
      // 꼬리
      ink(c, 3, hexA(PAL.orange, 0.75));
      c.beginPath(); c.moveTo(-10, -8); c.lineTo(-20, -16); c.moveTo(-4, -12); c.lineTo(-8, -24); c.moveTo(-13, -2); c.lineTo(-24, -4); c.stroke();
      // 돌 몸체
      c.beginPath(); c.moveTo(2, -15); c.lineTo(13, -5); c.lineTo(11, 8); c.lineTo(0, 15); c.lineTo(-11, 7); c.lineTo(-12, -5); c.closePath();
      inkFill(c, PAL.orange, 2.6);
      poly(c, [[2, -8], [8, -4], [4, 2], [-2, 0], [-4, -6]]); inkFill(c, PAL.yellow, 1.6);
      circ(c, 5, 5, 2); c.fillStyle = INK; c.fill();
      if (o.wind) { c.save(); c.rotate(t * 8); c.setLineDash([5, 5]); circ(c, 0, 0, 24); ink(c, 2.4, PAL.red); c.stroke(); c.setLineDash([]); c.restore(); }
    } else { // chain
      glow(c, 0, 0, 30, PAL.blue, 0.42);
      // 궤도 사슬 고리
      for (var k = 0; k < 4; k++) {
        var ang2 = t * 1.6 + k * TAU / 4;
        circ(c, Math.cos(ang2) * 19, Math.sin(ang2) * 19, 3.4); inkFill(c, k % 2 ? PAL.gold : PAL.cream, 1.6);
      }
      // 팔각 몸체
      poly(c, [[0, -16], [11, -11], [16, 0], [11, 11], [0, 16], [-11, 11], [-16, 0], [-11, -11]]);
      inkFill(c, PAL.blue, 2.6);
      poly(c, [[0, -9], [6, -6], [9, 0], [6, 6], [0, 9], [-6, 6], [-9, 0], [-6, -6]]); inkFill(c, PAL.blue2, 1.8);
      circ(c, 0, 0, 4.4); inkFill(c, PAL.yellow, 1.8);
      circ(c, 0, 0, 1.8); c.fillStyle = INK; c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  성수 보스 4종 (3페이즈 · 4대 성역)
  // --------------------------------------------------------------------------
  function drawBoss(c, idx, x, y, t, o) {
    o = o || {};
    var b = BOSSES[clamp(idx | 0, 0, 3)];
    var ph = o.phase || 1;
    var R = b.r || 48;
    c.save(); c.translate(x, y);
    if (o.intro) c.globalAlpha = clamp(o.intro, 0, 1);
    // 성수 광휘 · 아르데코 후광 링
    glow(c, 0, 0, R * 2.3, b.accent, 0.32);
    c.save(); c.rotate(t * 0.35);
    c.setLineDash([10, 8]); c.lineDashOffset = -t * 14;
    circ(c, 0, 0, R + 20); ink(c, 3.2, PAL.gold); c.stroke();
    c.setLineDash([]);
    c.restore();
    c.save(); c.rotate(-t * 0.25);
    drawSunburst(c, 0, 0, R + 24, R + 40, 22, 0, TAU, hexA(b.accent, 0.55 + 0.1 * ph), 2);
    c.restore();
    if (ph >= 2) { c.save(); c.rotate(t * (ph === 3 ? 1.4 : -0.8)); c.setLineDash([5, 6]); circ(c, 0, 0, R + 32); ink(c, 2, hexA(b.color, 0.85)); c.stroke(); c.setLineDash([]); c.restore(); }

    if (idx === 0) {
      // 타우루스 — 황소 성수
      // 뿔
      ink(c, 12, INK); c.beginPath(); c.moveTo(-22, -26); c.quadraticCurveTo(-52, -42, -40, -66); c.stroke();
      c.beginPath(); c.moveTo(22, -26); c.quadraticCurveTo(52, -42, 40, -66); c.stroke();
      ink(c, 6.5, PAL.gold); c.beginPath(); c.moveTo(-22, -26); c.quadraticCurveTo(-52, -42, -40, -66); c.stroke();
      c.beginPath(); c.moveTo(22, -26); c.quadraticCurveTo(52, -42, 40, -66); c.stroke();
      // 머리
      c.beginPath(); c.moveTo(-32, -14); c.quadraticCurveTo(-26, -40, 0, -42); c.quadraticCurveTo(26, -40, 32, -14);
      c.quadraticCurveTo(30, 22, 0, 34); c.quadraticCurveTo(-30, 22, -32, -14); c.closePath();
      inkFill(c, b.color, 4.2);
      // 귀
      ell(c, -36, -14, 9, 5); inkFill(c, b.color, 3); c.save(); c.translate(36, -14); c.rotate(-0.3); ell(c, 0, 0, 9, 5); inkFill(c, b.color, 3); c.restore();
      // 이마 눈별
      drawEyeStar(c, 0, -16, 12.5, t, { iris: b.accent, star: PAL.cream });
      // 주둥이
      ell(c, 0, 16, 18, 12); inkFill(c, PAL.cream, 3);
      circ(c, -7, 15, 2.4); c.fillStyle = INK; c.fill(); circ(c, 7, 15, 2.4); c.fillStyle = INK; c.fill();
      // 코링
      circ(c, 0, 24, 8); ink(c, 3.4, PAL.gold); c.stroke();
      // 분노 이빨
      if (ph >= 2) { poly(c, [[-10, 26], [-6, 34], [-2, 26]]); c.fillStyle = PAL.cream; c.fill(); ink(c, 1.6, INK); c.stroke(); poly(c, [[2, 26], [6, 34], [10, 26]]); c.fillStyle = PAL.cream; c.fill(); ink(c, 1.6, INK); c.stroke(); }
    } else if (idx === 1) {
      // 케투스 — 바다뱀 성수
      // 꿈틀 꼬리
      ink(c, 18, INK);
      for (var s = 0; s < 2; s++) {
        c.beginPath();
        for (var k = -62; k <= 62; k += 8) { var yy = R - 6 + s * 18 + Math.sin(k * 0.08 + t * 2 + s) * 12; if (k === -62) c.moveTo(k, yy); else c.lineTo(k, yy); }
        c.stroke();
      }
      ink(c, 12, b.color);
      for (s = 0; s < 2; s++) {
        c.beginPath();
        for (k = -62; k <= 62; k += 8) { yy = R - 6 + s * 18 + Math.sin(k * 0.08 + t * 2 + s) * 12; if (k === -62) c.moveTo(k, yy); else c.lineTo(k, yy); }
        c.stroke();
      }
      // 아가미 지느러미
      for (var f = -1; f <= 1; f += 2) {
        poly(c, [[f * 26, -8], [f * 54, -30], [f * 46, -4], [f * 58, 10], [f * 26, 16]]);
        inkFill(c, ph >= 2 ? b.accent : PAL.pink, 3.4);
      }
      // 머리
      c.beginPath(); c.moveTo(0, -42); c.quadraticCurveTo(26, -36, 30, -6); c.quadraticCurveTo(26, 22, 0, 34); c.quadraticCurveTo(-26, 22, -30, -6); c.quadraticCurveTo(-26, -36, 0, -42); c.closePath();
      inkFill(c, b.color, 4.2);
      // 이마 비늘 별
      starPath(c, 0, -22, 10, 4.2, 5, -Math.PI / 2); inkFill(c, b.accent, 2.2);
      // 눈 (세로동공)
      eg(c, -11, -6, 1, b); eg(c, 11, -6, 1, b);
      // 입 · 송곳니
      ink(c, 3, INK); c.beginPath(); c.moveTo(-14, 18); c.quadraticCurveTo(0, 28, 14, 18); c.stroke();
      poly(c, [[-9, 20], [-6, 30], [-3, 20]]); c.fillStyle = PAL.cream; c.fill(); ink(c, 1.6, INK); c.stroke();
      poly(c, [[3, 20], [6, 30], [9, 20]]); c.fillStyle = PAL.cream; c.fill(); ink(c, 1.6, INK); c.stroke();
      // 물방울 점
      if (ph >= 2) { circ(c, -30, 26, 3); c.fillStyle = b.accent; c.fill(); circ(c, 32, 30, 2.4); c.fillStyle = b.accent; c.fill(); }
    } else if (idx === 2) {
      // 키그누스 — 백조 성수
      // 펼친 날개 (양쪽)
      for (var w = -1; w <= 1; w += 2) {
        c.save(); c.scale(w, 1);
        c.beginPath(); c.moveTo(14, -6); c.quadraticCurveTo(46, -52, 82, -40); c.quadraticCurveTo(64, -28, 70, -14);
        c.quadraticCurveTo(52, -16, 54, 0); c.quadraticCurveTo(40, 4, 34, 16); c.quadraticCurveTo(24, 8, 14, 14); c.closePath();
        inkFill(c, b.color, 4);
        ink(c, 2.2, b.accent);
        for (var f2 = 0; f2 < 4; f2++) { c.beginPath(); c.moveTo(22 + f2 * 6, 2 - f2 * 2); c.lineTo(46 + f2 * 8, -10 - f2 * 7); c.stroke(); }
        c.restore();
      }
      // 목
      ink(c, 16, INK); c.beginPath(); c.moveTo(0, 20); c.quadraticCurveTo(-6, -14, 4, -40); c.stroke();
      ink(c, 10, b.color); c.beginPath(); c.moveTo(0, 20); c.quadraticCurveTo(-6, -14, 4, -40); c.stroke();
      // 머리
      circ(c, 6, -42, 15); inkFill(c, b.color, 3.6);
      // 왕관
      poly(c, [[-6, -54], [-3, -66], [4, -58], [10, -68], [14, -56], [8, -50]]); inkFill(c, PAL.gold, 2.4);
      // 부리
      poly(c, [[17, -46], [36, -40], [18, -35]]); inkFill(c, b.accent, 2.6);
      // 눈
      circ(c, 9, -44, 3.2); inkFill(c, INK, 0.5);
      circ(c, 8.2, -45, 1.1); c.fillStyle = '#FFFFFF'; c.fill();
      // 가슴 별
      starPath(c, 0, 8, 9, 3.6, 4, Math.PI / 4); inkFill(c, b.accent, 2);
    } else {
      // 드라코 — 황도룡 성수
      // 황도 12궁 바퀴
      c.save(); c.rotate(t * 0.3);
      for (var z = 0; z < 12; z++) {
        var za = z / 12 * TAU, zx = Math.cos(za) * (R + 6), zy = Math.sin(za) * (R + 6);
        circ(c, zx, zy, 6.5); inkFill(c, z % 3 === 0 ? b.accent : PAL.gold, 2);
      }
      c.beginPath(); for (z = 0; z < 12; z++) { var a2 = z / 12 * TAU; if (z) c.lineTo(Math.cos(a2) * (R + 6), Math.sin(a2) * (R + 6)); else c.moveTo(Math.cos(a2) * (R + 6), Math.sin(a2) * (R + 6)); } c.closePath(); ink(c, 1.8, hexA(PAL.gold, 0.7)); c.stroke();
      c.restore();
      // 뿔
      ink(c, 9, INK); c.beginPath(); c.moveTo(-16, -34); c.quadraticCurveTo(-38, -58, -22, -74); c.stroke(); c.beginPath(); c.moveTo(16, -34); c.quadraticCurveTo(38, -58, 22, -74); c.stroke();
      ink(c, 5, b.accent); c.beginPath(); c.moveTo(-16, -34); c.quadraticCurveTo(-38, -58, -22, -74); c.stroke(); c.beginPath(); c.moveTo(16, -34); c.quadraticCurveTo(38, -58, 22, -74); c.stroke();
      // 갈기 불꽃
      for (var fl = 0; fl < 7; fl++) {
        var fa = Math.PI * (0.1 + fl * 0.133), fx = Math.cos(fa) * 40, fy = -Math.sin(fa) * 40 + 4;
        starPath(c, fx, fy, 9 + (fl % 2) * 3, 3.4, 3, fa - t * 2); inkFill(c, fl % 2 ? PAL.orange : b.accent, 2);
      }
      // 얼굴
      c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(30, -32, 32, -2); c.quadraticCurveTo(26, 22, 6, 34); c.lineTo(0, 40); c.lineTo(-6, 34); c.quadraticCurveTo(-26, 22, -32, -2); c.quadraticCurveTo(-30, -32, 0, -40); c.closePath();
      inkFill(c, b.color, 4.2);
      // 눈
      eg(c, -12, -8, 1.15, b); eg(c, 12, -8, 1.15, b);
      // 이마 별 · 콧등
      drawEyeStar(c, 0, -22, 9.5, t, { iris: b.accent, star: PAL.cream });
      poly(c, [[-8, 16], [0, 26], [8, 16]]); inkFill(c, b.accent, 2);
      // 수염
      ink(c, 2.4, PAL.gold); c.beginPath(); c.moveTo(-8, 22); c.quadraticCurveTo(-34, 32, -38, 48); c.stroke(); c.beginPath(); c.moveTo(8, 22); c.quadraticCurveTo(34, 32, 38, 48); c.stroke();
      // 3페이즈 붉은 오라
      if (ph >= 3) { c.save(); c.rotate(-t * 2); c.setLineDash([3, 7]); circ(c, 0, 0, R + 46); ink(c, 3, b.accent); c.stroke(); c.setLineDash([]); c.restore(); }
    }

    if (o.hurt) { c.globalAlpha = 0.35; circ(c, 0, 0, R); c.fillStyle = '#FFFFFF'; c.fill(); c.globalAlpha = 1; }
    c.restore();

    function eg(cc, ex, ey, sc, bb) {
      ell(cc, ex, ey, 8.5 * sc, 6.5 * sc); cc.fillStyle = PAL.cream; cc.fill(); ink(cc, 2.4, INK); cc.stroke();
      cc.beginPath(); cc.ellipse(ex, ey, 2.6 * sc, 5 * sc, 0, 0, TAU); cc.fillStyle = INK; cc.fill();
      circ(cc, ex - 2, ey - 2, 1.4 * sc); cc.fillStyle = bb.accent; cc.fill();
    }
  }

  // --------------------------------------------------------------------------
  //  탄환 · 별탄
  // --------------------------------------------------------------------------
  function drawBullet(c, b, t) {
    var x = b.x, y = b.y, r = b.r || 6, col = b.col || PAL.gold;
    glow(c, x, y, r * 2.8, col, 0.55);
    if (b.kind === 'meteor') {
      ink(c, r * 0.9, hexA(PAL.orange, 0.6)); c.beginPath(); c.moveTo(x, y - r); c.lineTo(x, y - r - 15); c.stroke();
      starPath(c, x, y, r + 2.2, r * 0.56, 4, t * 3 + x * 0.1); inkFill(c, col, 1.8, INK);
    } else if (b.kind === 'star') {
      starPath(c, x, y, r + 1.8, r * 0.52, 4, t * 4 + x * 0.05); inkFill(c, col, 1.8, INK);
    } else {
      circ(c, x, y, r); inkFill(c, col, 1.9, INK);
      circ(c, x - r * 0.28, y - r * 0.28, Math.max(1, r * 0.32)); c.fillStyle = 'rgba(255,255,255,0.92)'; c.fill();
    }
  }

  function drawShot(c, s, t) {
    if (!s) return;
    var sp = Math.hypot(s.vx || 0, s.vy || 0) || 1;
    var tx = s.x - (s.vx || 0) / sp * 14, ty = s.y - (s.vy || 0) / sp * 14;
    ink(c, 3, hexA(PAL.goldL, 0.55)); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(tx, ty); c.stroke();
    glow(c, s.x, s.y, 12, PAL.goldL, 0.5);
    starPath(c, s.x, s.y, 6.4, 2.6, 4, t * 8 + (s.x || 0)); inkFill(c, PAL.cream, 1.6, INK);
    circ(c, s.x, s.y, 1.8); c.fillStyle = PAL.gold; c.fill();
  }

  // --------------------------------------------------------------------------
  //  초상화 (스토리 168×168 · 엔딩) — who: narr / mira / lira / eye / boss
  // --------------------------------------------------------------------------
  function drawPortrait(c, who, idx, t, size) {
    size = size || 168; t = t || 0;
    var R = size / 2;
    c.save();
    c.beginPath(); c.arc(R, R, R - 2, 0, TAU); c.clip();
    // 배경
    var g = c.createRadialGradient(R, R * 0.8, 8, R, R, R);
    g.addColorStop(0, '#1A2F6E'); g.addColorStop(1, '#060B20');
    c.fillStyle = g; c.fillRect(0, 0, size, size);
    drawDecoArc(c, R, R, R - 10, 0, TAU, 1.6, hexA(PAL.gold, 0.6));
    drawSunburst(c, R, R, R * 0.62, R * 0.92, 18, 0, TAU, hexA(PAL.gold, 0.35), 1.4);
    for (var i = 0; i < 8; i++) {
      c.globalAlpha = 0.4 + 0.3 * Math.sin(t + i);
      drawAsterisk(c, R + Math.cos(i * 1.7) * R * 0.74, R + Math.sin(i * 2.3) * R * 0.74, 3.4, PAL.cream, i + t * 0.3, 1.4, 4);
    }
    c.globalAlpha = 1;
    c.translate(R, R);
    var s = size / 168;
    c.scale(s, s);
    if (who === 'mira') {
      drawHero(c, 0, 22, t, { scale: 4.3 });
    } else if (who === 'lira') {
      // 성좌의 수호자 — 황금 초승달 위의 눈별
      c.save(); c.rotate(-0.25); drawCrescent(c, 0, 18, 56, 0, PAL.gold, 3.6); c.restore();
      drawEyeStar(c, 0, -8, 34, t, { iris: PAL.blue, star: PAL.cream });
      drawDecoArc(c, 0, 12, 66, 0, TAU, 2, hexA(PAL.gold, 0.6));
    } else if (who === 'eye') {
      // 공허의 눈
      drawBlob(c, 0, 8, 58, 52, 4.2, '#0C0F24', t, 4);
      drawBlob(c, -40, -34, 22, 18, 2.7, hexA(PAL.violet, 0.75), t, 3);
      drawBlob(c, 42, 40, 20, 16, 6.1, hexA(PAL.red, 0.7), t, 3);
      c.beginPath(); c.moveTo(-40, 8); c.quadraticCurveTo(0, -30, 40, 8); c.quadraticCurveTo(0, 46, -40, 8); c.closePath();
      inkFill(c, PAL.cream, 3.8);
      circ(c, 0, 10, 16); inkFill(c, PAL.red, 3, INK);
      c.beginPath(); c.ellipse(0, 10, 5, 13, 0, 0, TAU); c.fillStyle = INK; c.fill();
      circ(c, -5, 3, 3.4); c.fillStyle = '#FFFFFF'; c.fill();
      ink(c, 3, INK);
      for (var k = 0; k < 6; k++) { var aa = Math.PI * (0.15 + k * 0.14); c.beginPath(); c.moveTo(Math.cos(aa) * 40, 8 - Math.sin(aa) * 24); c.lineTo(Math.cos(aa) * 54, 8 - Math.sin(aa) * 42); c.stroke(); }
    } else if (who === 'boss') {
      drawBoss(c, idx || 0, 0, 4, t, { phase: 2 });
    } else {
      // narr — 천체도
      drawEyeStar(c, 0, 0, 36, t, { iris: PAL.blue });
      drawDecoArc(c, 0, 0, 60, 0, TAU, 2.4, PAL.gold);
      drawStarDots(c, CODEX_MAP.orion.pts, 0, 0, 1.05, t, { r: 3.6, lw: 1.4, line: hexA(PAL.gold, 0.8), dot: PAL.yellow });
    }
    c.restore();
    // 테두리 링
    c.save();
    circ(c, R, R, R - 2.5); ink(c, 4.5, PAL.gold); c.stroke();
    circ(c, R, R, R - 8); ink(c, 1.2, hexA(PAL.gold, 0.5)); c.stroke();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  하트 아이콘
  // --------------------------------------------------------------------------
  function drawHeartIcon(c, x, y, s, filled, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath();
    c.moveTo(0, 5.4); c.bezierCurveTo(-8.6, -1.4, -5.4, -8.4, 0, -3.6);
    c.bezierCurveTo(5.4, -8.4, 8.6, -1.4, 0, 5.4); c.closePath();
    if (filled) { c.fillStyle = col || PAL.red; c.fill(); }
    ink(c, 1.8, INK); c.stroke();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기 2 — 나머지 API 연결 후 모듈 완성
  // --------------------------------------------------------------------------
  API.drawHero = drawHero;
  API.drawChainLink = drawChainLink;
  API.drawStarNode = drawStarNode;
  API.drawBarrier = drawBarrier;
  API.drawEnemy = drawEnemy;
  API.drawBoss = drawBoss;
  API.drawBullet = drawBullet;
  API.drawShot = drawShot;
  API.drawPortrait = drawPortrait;
  API.drawHeartIcon = drawHeartIcon;
  return API;
})();
