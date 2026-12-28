/* ============================================================================
 *  SporeKnightSprites — 스포어 나이트: 야광 숲 소울라이크 ULTRA 코드 아트 모듈
 *  (#018 숲 속 버섯 → 탑다운 스태미나 패링 액션 × 포자 변신 RPG)
 *
 *  화풍: 지브리 동화 숲 수채화 × 야광 버섯 발광(바이오루미네센스)
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 코드 에셋:
 *   · 타이틀 장면 + 야광 숲 구역 배경 4종 (이끼 쉼터 · 붉은 포자 계곡 · 안개 늪지 · 고목 심장부)
 *   · 포자 기사 리프(3폼 변신 · 구르기 · 베기 · 패링) · 베기 궤적 · 패링 섬광
 *   · 숲의 포자 생물 적 5종 (이끼 슬라임 · 등불 버섯충 · 가시 덩굴 · 버섯 기사 · 포자 폭탄버섯)
 *   · 버섯 수호 보스 4종 (모스가드 · 루비카프 · 미스트렐라 · 미코사르 — 3페이즈)
 *   · 균류 도감 12종 글리프 · 초상화 · HUD 아이콘 · 수채화 프리미티브
 *
 *  POINT STUDIO 공용 에셋 — assets/code/spore-knight-sprites.js
 * ========================================================================== */
window.SporeKnightSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#0B120E';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

  var PAL = {
    night: '#06140F', deep: '#0C241C', pine: '#12342A', moss: '#2F8F6A', mossL: '#7CE3A1', leaf: '#3E9C6C',
    glow: '#8CF5C8', lime: '#CDEBB0', aqua: '#58E3D8', gold: '#F2C45A', goldL: '#FFE79A',
    ember: '#FF8A4C', emberL: '#FFD08A', ruby: '#E8505B', rubyL: '#FF9A8E',
    violet: '#A97BFF', violetL: '#D9C4FF', mist: '#7FD8E8', mistD: '#2E6E88',
    cream: '#F4F0D8', brown: '#5A3B2A', brownL: '#8A5A3C', soil: '#16261C',
    white: '#FFFFFF', poison: '#B6F25A', sun: '#FFE9A8'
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
    g.addColorStop(0, hexA(col, a == null ? 0.55 : a)); g.addColorStop(0.55, hexA(col, (a == null ? 0.55 : a) * 0.35)); g.addColorStop(1, hexA(col, 0));
    c.fillStyle = g; circ(c, x, y, r); c.fill();
  }

  // --------------------------------------------------------------------------
  //  데이터 — 야광 숲 구역 4 · 버섯 수호 보스 4 · 적 5 · 변신 3폼 · 강화 12 · 균류 도감 12
  // --------------------------------------------------------------------------
  var ZONES = [
    { id: 'moss-hollow', no: 1, name: '이끼 쉼터', short: '이끼 쉼터', tag: '첫 발광의 숲', boss: 0,
      color: '#7CE3A1', accent: '#F2C45A', bg: ['#071C17', '#143E2E'],
      desc: '부드러운 이끼가 잠든 첫 야광 숲. 이끼 갑충 수호자 모스가드가 길을 막고 있다.', theme: 'moss' },
    { id: 'crimson-ravine', no: 2, name: '붉은 포자 계곡', short: '붉은 계곡', tag: '홍균이 피는 골짜기', boss: 1,
      color: '#FF7A6B', accent: '#FFC15E', bg: ['#2A0C12', '#5E1B20'],
      desc: '붉은 갓버섯이 빼곡한 계곡. 홍균 기사 루비카프가 검을 세워 두었다.', theme: 'crimson' },
    { id: 'mist-marsh', no: 3, name: '안개 늪지', short: '안개 늪지', tag: '안개가 노래하는 물가', boss: 2,
      color: '#7FD8E8', accent: '#B892FF', bg: ['#0A1C2C', '#173F52'],
      desc: '발광 안개가 물 위를 떠도는 늪지. 안개 여왕버섯 미스트렐라가 노래한다.', theme: 'mist' },
    { id: 'elderwood-heart', no: 4, name: '고목 심장부', short: '고목 심장부', tag: '천 년 고목의 심장', boss: 3,
      color: '#F2C45A', accent: '#C084FF', bg: ['#1A1026', '#3C1E3E'],
      desc: '거대한 고목의 심장이 뛰는 곳. 고대 균왕 미코사르가 세 번 깨어난다.', theme: 'heart' }
  ];

  var BOSSES = [
    { id: 'mossguard', no: 1, name: '이끼 갑충 모스가드', short: '모스가드', sign: '🪲',
      color: '#7CE3A1', accent: '#F2C45A', ink: '#173E2A', hp: 560, r: 44,
      desc: '이끼를 뒤집어쓴 거대 갑충 수호자. 돌진과 대지 강타로 길을 막는다.' },
    { id: 'rubricap', no: 2, name: '홍균 기사 루비카프', short: '루비카프', sign: '🍄',
      color: '#E8505B', accent: '#FFC15E', ink: '#4A0E14', hp: 720, r: 44,
      desc: '붉은 갓을 투구 삼은 홍균 기사. 3연 베기와 포자 가시를 퍼붓는다.' },
    { id: 'mistrella', no: 3, name: '안개 여왕버섯 미스트렐라', short: '미스트렐라', sign: '🌫',
      color: '#7FD8E8', accent: '#C084FF', ink: '#123446', hp: 900, r: 44,
      desc: '안개 속을 떠도는 여왕버섯. 독안개 고리와 순간이동, 포자 비를 부린다.' },
    { id: 'mycosar', no: 4, name: '고대 균왕 미코사르', short: '미코사르', sign: '👑',
      color: '#F2C45A', accent: '#C084FF', ink: '#2A123A', hp: 1120, r: 50,
      desc: '천 년 고목의 심장에서 깨어난 균왕. 세 번 깨어나며 숲 전체를 흔든다.' }
  ];

  var ENEMIES = [
    { id: 'slime', codex: 'moss-slime', name: '이끼 슬라임', hp: 42, r: 15, coins: 6, spore: 14, color: '#7CE3A1', desc: '이끼 덩어리처럼 굴러다니며 몸통 박치기를 노린다.' },
    { id: 'grub', codex: 'lantern-grub', name: '등불 버섯충', hp: 34, r: 13, coins: 7, spore: 14, color: '#F2C45A', desc: '머리끝 등불로 멀리서 포자 탄을 쏘아 댄다. 패링하면 되튄다.' },
    { id: 'vine', codex: 'thorn-vine', name: '가시 덩굴', hp: 58, r: 16, coins: 8, spore: 16, color: '#A97BFF', desc: '뿌리내린 채 가시 채찍을 휘두른다. 예고 부채꼴을 보고 패링하자.' },
    { id: 'knight', codex: 'myco-knight', name: '버섯 기사', hp: 86, r: 18, coins: 12, spore: 20, color: '#FF9A6B', desc: '작은 갓 투구를 쓴 숲의 기사. 베기를 막아내니 강베기로 가드를 깬다.' },
    { id: 'bomber', codex: 'spore-bomber', name: '포자 폭탄버섯', hp: 52, r: 16, coins: 10, spore: 18, color: '#B6F25A', desc: '독안개 구슬을 던져 발밑에 독 웅덩이를 남긴다.' }
  ];
  var ENEMY_MAP = {}; ENEMIES.forEach(function (e) { ENEMY_MAP[e.id] = e; });

  var FORMS = [
    { id: 'shield', name: '균갑 방패폼', short: '방패', sign: '🛡', color: '#58E3D8', accent: '#CDEBB0',
      desc: '받는 피해 -55% · 패링 창 +40% · 구르기 스태미나 -25% · 강베기 기절 +50%' },
    { id: 'ember', name: '석양 불꽃폼', short: '불꽃', sign: '🔥', color: '#FF8A4C', accent: '#FFE79A',
      desc: '공격력 +45% · 베기마다 화상(4/s · 3초) · 깊은 베기가 불길을 퍼뜨린다' },
    { id: 'miasma', name: '안개 독폼', short: '독안개', sign: '☠', color: '#A97BFF', accent: '#B6F25A',
      desc: '공격마다 독(6/s · 4초) · 처치 시 독안개 폭발 · 이동속도 +12%' }
  ];
  var FORM_MAP = {}; FORMS.forEach(function (f) { FORM_MAP[f.id] = f; });

  var UPGRADE_LINES = {
    blade: { name: '검 계열', sign: '⚔' },
    cloak: { name: '망토 계열', sign: '🧣' },
    vial: { name: '포자병 계열', sign: '🍶' },
    lantern: { name: '버섯등 계열', sign: '🏮' }
  };
  var UPGRADES = [
    { id: 'blade1', line: 'blade', sign: '🗡', name: '균철 검날', cost: 90, desc: '약베기 피해 +25%', stat: 'lightMul' },
    { id: 'blade2', line: 'blade', sign: '💢', name: '강타의 맥', cost: 130, desc: '강베기 피해 +30%', stat: 'heavyMul' },
    { id: 'blade3', line: 'blade', sign: '✨', name: '반격의 칼끝', cost: 180, desc: '패링 성공 후 3초간 공격력 +40%', stat: 'riposte' },
    { id: 'cloak1', line: 'cloak', sign: '🧣', name: '이끼 망토', cost: 100, desc: '최대 체력 +30', stat: 'maxHp' },
    { id: 'cloak2', line: 'cloak', sign: '🌀', name: '바람 망토', cost: 110, desc: '구르기 스태미나 -25%', stat: 'rollCost' },
    { id: 'cloak3', line: 'cloak', sign: '🌿', name: '별빛 망토', cost: 150, desc: '스태미나 회복 +30%', stat: 'staminaRegen' },
    { id: 'vial1', line: 'vial', sign: '🍶', name: '포자 촉매', cost: 110, desc: '포자 흡수량 +30%', stat: 'sporeGain' },
    { id: 'vial2', line: 'vial', sign: '⏳', name: '변신 지속', cost: 130, desc: '변신 포자 소모 -30%', stat: 'formDrain' },
    { id: 'vial3', line: 'vial', sign: '🎨', name: '형형색색', cost: 180, desc: '변신 폼 효과 +30%', stat: 'formPower' },
    { id: 'lantern1', line: 'lantern', sign: '🏮', name: '등불의 맥박', cost: 100, desc: '패링 성공 시 포자 회복 +40%', stat: 'parrySpore' },
    { id: 'lantern2', line: 'lantern', sign: '🍄', name: '이중의 가호', cost: 160, desc: '구역당 1회, 치명타를 버티는 균사 갑옷', stat: 'revive' },
    { id: 'lantern3', line: 'lantern', sign: '🪙', name: '균광 채집', cost: 120, desc: '균광(코인) 획득 +35%', stat: 'coinMul' }
  ];
  var UPGRADE_MAP = {}; UPGRADES.forEach(function (u) { UPGRADE_MAP[u.id] = u; });

  var CODEX = [
    { id: 'moss-slime', idx: 0, sign: '🟢', name: '이끼 슬라임', kind: 'fungus', stars: 1, color: '#7CE3A1', desc: '이끼가 뭉쳐 숨을 쉬는 작은 포자 생물. 굴러서 부딪히기 전에 몸을 웅크린다.', unlock: '이끼 슬라임 처치' },
    { id: 'lantern-grub', idx: 1, sign: '🏮', name: '등불 버섯충', kind: 'fungus', stars: 1, color: '#F2C45A', desc: '머리끝 발광 기관으로 포자 탄을 쏜다. 탄을 패링하면 그대로 되돌아간다.', unlock: '등불 버섯충 처치' },
    { id: 'thorn-vine', idx: 2, sign: '🌿', name: '가시 덩굴', kind: 'fungus', stars: 2, color: '#A97BFF', desc: '뿌리를 내린 채 채찍처럼 휘두른다. 빛나는 예고 부채꼴 뒤에 패링 찬스.', unlock: '가시 덩굴 처치' },
    { id: 'myco-knight', idx: 3, sign: '⚔', name: '버섯 기사', kind: 'fungus', stars: 2, color: '#FF9A6B', desc: '갓 투구를 쓴 숲의 파수꾼. 가드를 굳게 세우니 강베기로 기울게 한다.', unlock: '버섯 기사 처치' },
    { id: 'spore-bomber', idx: 4, sign: '💣', name: '포자 폭탄버섯', kind: 'fungus', stars: 2, color: '#B6F25A', desc: '독안개 구슬을 던져 웅덩이를 만든다. 예고 원을 벗어나거나 구르기로 흘리자.', unlock: '포자 폭탄버섯 처치' },
    { id: 'mossguard', idx: 5, sign: '🪲', name: '이끼 갑충 모스가드', kind: 'fungus', stars: 3, color: '#7CE3A1', desc: '이끼 쉼터의 수호자. 돌진을 패링하면 벽에 부딪혀 기절한다.', unlock: '모스가드 격파' },
    { id: 'rubricap', idx: 6, sign: '🍄', name: '홍균 기사 루비카프', kind: 'fungus', stars: 4, color: '#E8505B', desc: '붉은 포자 계곡의 기사. 3연 베기의 마지막 한 방을 패링하면 무너진다.', unlock: '루비카프 격파' },
    { id: 'mistrella', idx: 7, sign: '🌫', name: '안개 여왕버섯 미스트렐라', kind: 'fungus', stars: 4, color: '#7FD8E8', desc: '안개 늪지의 여왕. 고리 포자의 틈을 구르기로 빠져나가라.', unlock: '미스트렐라 격파' },
    { id: 'mycosar', idx: 8, sign: '👑', name: '고대 균왕 미코사르', kind: 'fungus', stars: 5, color: '#F2C45A', desc: '고목 심장부의 균왕. 뿌리 가시와 포자 비, 세 번의 각성을 견뎌내야 한다.', unlock: '미코사르 격파' },
    { id: 'shield-form', idx: 9, sign: '🛡', name: '균갑 방패폼', kind: 'form', stars: 3, color: '#58E3D8', desc: '포자가 단단한 균갑이 된다. 받는 피해를 크게 줄이고 패링 창이 길어진다.', unlock: 'SPORE SHIFT로 방패폼 변신' },
    { id: 'ember-form', idx: 10, sign: '🔥', name: '석양 불꽃폼', kind: 'form', stars: 4, color: '#FF8A4C', desc: '석양빛 포자가 불꽃이 된다. 모든 베기에 화상이 붙고 공격력이 솟는다.', unlock: 'SPORE SHIFT로 불꽃폼 변신' },
    { id: 'miasma-form', idx: 11, sign: '☠', name: '안개 독폼', kind: 'form', stars: 4, color: '#A97BFF', desc: '안개 포자가 독이 된다. 베기마다 독을 남기고 처치하면 독안개가 터진다.', unlock: 'SPORE SHIFT로 독안개폼 변신' }
  ];
  var CODEX_MAP = {}; CODEX.forEach(function (k) { CODEX_MAP[k.id] = k; });

  // --------------------------------------------------------------------------
  //  수채화 헬퍼 — 발광 버섯 · 나무 · 풀 · 불티
  // --------------------------------------------------------------------------
  function drawMushroom(c, x, y, s, capCol, spotCol, stemCol, glowCol, t, pulse) {
    var pu = 0.82 + 0.18 * Math.sin((t || 0) * 2.2 + x * 0.05 + (pulse || 0));
    c.save(); c.translate(x, y); c.scale(s, s);
    glow(c, 0, -12, 46, glowCol || capCol, 0.32 * pu);
    // 줄기
    c.beginPath(); c.moveTo(-4.5, 0); c.quadraticCurveTo(-6, -10, -3, -18); c.lineTo(3, -18); c.quadraticCurveTo(6, -10, 4.5, 0); c.closePath();
    inkFill(c, stemCol || '#F4EBD0', 2.2, hexA(INK, 0.55));
    // 갓
    c.beginPath(); c.moveTo(-22, -16); c.quadraticCurveTo(-20, -40, 0, -42); c.quadraticCurveTo(20, -40, 22, -16); c.quadraticCurveTo(10, -10, 0, -10); c.quadraticCurveTo(-10, -10, -22, -16); c.closePath();
    inkFill(c, capCol || PAL.mossL, 2.4, hexA(INK, 0.6));
    // 무늬
    c.fillStyle = hexA(spotCol || PAL.cream, 0.92 * pu);
    circ(c, -9, -27, 3.4); c.fill(); circ(c, 4, -33, 2.8); c.fill(); circ(c, 12, -22, 2.6); c.fill(); circ(c, -2, -19, 2, 0); c.fill();
    // 하이라이트
    c.strokeStyle = hexA('#FFFFFF', 0.35 * pu); c.lineWidth = 1.6;
    c.beginPath(); c.arc(-2, -24, 14, Math.PI * 1.12, Math.PI * 1.55); c.stroke();
    c.restore();
  }
  function drawTree(c, x, y, s, col, t, seed) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var sway = Math.sin((t || 0) * 0.5 + (seed || 0) * 3.1) * 2.2;
    // 줄기
    c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(-5, -50, -3 + sway, -96); c.lineTo(5 + sway, -96); c.quadraticCurveTo(5, -50, 8, 0); c.closePath();
    inkFill(c, col || '#173E31', 2, hexA(INK, 0.35));
    // 수관 3겹
    var cc = col || '#173E31';
    [[-24, -100, 30], [22, -108, 32], [0, -128, 36], [-8, -86, 22], [20, -84, 20]].forEach(function (b, i) {
      circ(c, b[0] + sway * (1 + i * 0.08), b[1], b[2]);
      c.fillStyle = cc; c.fill();
      c.strokeStyle = hexA(INK, 0.22); c.lineWidth = 2; c.stroke();
    });
    // 달빛 잎 하이라이트
    c.fillStyle = hexA(PAL.glow, 0.12);
    circ(c, -8 + sway, -126, 24); c.fill(); circ(c, 16 + sway, -110, 18); c.fill();
    c.restore();
  }
  function drawGrassTuft(c, x, y, s, col, t, seed) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var sw = Math.sin((t || 0) * 1.4 + (seed || 0) * 2.4) * 3;
    ink(c, 2.2, col || PAL.moss);
    for (var i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(i * 4, 0); c.quadraticCurveTo(i * 5 + sw * 0.6, -10, i * 6 + sw, -18 - Math.abs(i) * 2); c.stroke();
    }
    c.restore();
  }
  function drawFireflies(c, t, zoneIdx, count) {
    var n = count || 26;
    for (var i = 0; i < n; i++) {
      var seed = i * 7.13 + zoneIdx * 31.7;
      var bx = rng(seed) * 390, by = 90 + rng(seed + 3.3) * 600;
      var x = bx + Math.sin(t * 0.55 + i * 1.7) * 18, y = by + Math.cos(t * 0.42 + i * 2.3) * 14;
      var a = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i * 2.1));
      var col = (i % 5 === 0) ? PAL.goldL : ((i % 3 === 0) ? PAL.aqua : PAL.glow);
      glow(c, x, y, 7 + 5 * a, col, 0.55 * a);
      c.fillStyle = hexA(col, 0.9 * a); circ(c, x, y, 1.3 + a); c.fill();
    }
  }

  // --------------------------------------------------------------------------
  //  배경 — 타이틀 장면 · 구역 배경 4종 · 아레나 테두리 · 구역 썸네일
  // --------------------------------------------------------------------------
  function drawBackground(c, zoneIdx, t) {
    var z = ZONES[clamp(zoneIdx | 0, 0, 3)] || ZONES[0];
    var i;
    // 하늘·숲 수채화 세로 그라디언트
    var g = c.createLinearGradient(0, 0, 0, 800);
    g.addColorStop(0, z.bg[0]); g.addColorStop(0.5, z.bg[1]); g.addColorStop(1, '#06120E');
    c.fillStyle = g; c.fillRect(0, 0, 390, 800);
    // 수채화 번짐 워시
    for (i = 0; i < 7; i++) {
      var wx = rng(i * 3.1 + zoneIdx * 9.7) * 390, wy = 60 + rng(i * 5.7 + zoneIdx * 4.3) * 620;
      glow(c, wx, wy, 120 + rng(i) * 90, i % 2 ? z.color : z.accent, 0.09);
    }
    // 달빛 광선 (위쪽)
    c.save(); c.globalAlpha = 0.12;
    for (i = 0; i < 3; i++) {
      var rx = 70 + i * 125 + Math.sin(t * 0.2 + i) * 10;
      c.beginPath(); c.moveTo(rx, -10); c.lineTo(rx + 34, -10); c.lineTo(rx + 110, 470); c.lineTo(rx - 20, 470); c.closePath();
      c.fillStyle = i === 1 ? z.accent : PAL.cream; c.fill();
    }
    c.restore();
    // 원경 나무 실루엣 — 위쪽 숲 경계선 (아레나 위를 덮지 않게)
    for (i = 0; i < 8; i++) {
      var tx = 6 + i * 52 + rng(i * 2.3 + zoneIdx) * 16;
      drawTree(c, tx, 214 - rng(i * 1.7) * 14, 1.05 + rng(i * 4.1) * 0.3, hexA(z.bg[0], 0.96), t, i + zoneIdx);
    }
    // 좌우 숲 경계 나무 (아레나 바깥 테두리)
    var edgeY = [236, 392, 548, 700];
    for (i = 0; i < edgeY.length; i++) {
      drawTree(c, 4 + (i % 2) * 8, edgeY[i], 1.35 + (i % 2) * 0.15, hexA('#0E2A20', 0.96), t, i * 2 + zoneIdx);
      drawTree(c, 386 - (i % 2) * 8, edgeY[i] + 24, 1.35 + ((i + 1) % 2) * 0.15, hexA('#0E2A20', 0.96), t, i * 2 + 1 + zoneIdx);
    }
    // 늪지·계곡 전용 요소
    if (z.theme === 'crimson') {
      for (i = 0; i < 14; i++) {
        var px = (rng(i * 9.1) * 390 + t * 12 * (0.4 + rng(i))) % 420 - 15;
        var py = (rng(i * 4.7) * 720 + t * 26 * (0.5 + rng(i * 2))) % 720;
        c.fillStyle = hexA(PAL.rubyL, 0.5); c.save(); c.translate(px, py); c.rotate(px * 0.02); c.fillRect(-1.5, -4, 3, 8); c.restore();
      }
    } else if (z.theme === 'mist') {
      for (i = 0; i < 4; i++) {
        c.fillStyle = hexA(PAL.mist, 0.07 + 0.03 * Math.sin(t * 0.4 + i));
        c.beginPath(); c.ellipse(195 + Math.sin(t * 0.2 + i) * 40, 180 + i * 150, 250, 36, 0, 0, TAU); c.fill();
      }
      // 물결 반사
      var wg = c.createLinearGradient(0, 560, 0, 660);
      wg.addColorStop(0, hexA(PAL.mist, 0)); wg.addColorStop(0.5, hexA(PAL.mist, 0.16)); wg.addColorStop(1, hexA(PAL.mist, 0));
      c.fillStyle = wg; c.fillRect(0, 560, 390, 110);
      for (i = 0; i < 7; i++) {
        c.strokeStyle = hexA(PAL.mist, 0.2 + 0.1 * Math.sin(t * 1.2 + i)); c.lineWidth = 1.6;
        c.beginPath(); var yy = 580 + i * 14; c.moveTo(40 + (i % 2) * 30, yy); c.bezierCurveTo(120, yy - 5, 240, yy + 6, 340 - (i % 3) * 20, yy); c.stroke();
      }
    } else if (z.theme === 'heart') {
      // 거대한 고목 뿌리 아치
      c.save(); c.strokeStyle = hexA('#22122E', 0.9); c.lineCap = 'round';
      c.lineWidth = 26; c.beginPath(); c.moveTo(-10, 250); c.quadraticCurveTo(90, 120, 195, 92); c.quadraticCurveTo(300, 120, 400, 250); c.stroke();
      c.lineWidth = 14; c.beginPath(); c.moveTo(-10, 420); c.quadraticCurveTo(70, 210, 140, 120); c.stroke();
      c.beginPath(); c.moveTo(400, 420); c.quadraticCurveTo(320, 210, 250, 120); c.stroke();
      c.restore();
      // 심장 발광
      var hp = 0.75 + 0.25 * Math.sin(t * 2.4);
      glow(c, 195, 150, 120, PAL.gold, 0.22 * hp); glow(c, 195, 150, 54, PAL.violet, 0.4 * hp);
      c.fillStyle = hexA(PAL.goldL, 0.65 * hp); starPath(c, 195, 150, 14, 5, 4, t * 0.4); c.fill();
    } else {
      // 이끼 쉼터 — 위에서 내려오는 부드러운 빛
      glow(c, 195, 60, 170, PAL.goldL, 0.14 + 0.04 * Math.sin(t * 0.8));
      for (i = 0; i < 5; i++) drawMushroom(c, 34 + i * 82 + (i % 2) * 12, 520 - (i % 3) * 20, 0.55 + (i % 2) * 0.2, z.color, PAL.cream, '#EFE6C8', z.color, t, i);
    }
    // 아레나 클리어링 (밝은 이끼 바닥)
    var ag = c.createRadialGradient(195, 370, 40, 195, 380, 330);
    ag.addColorStop(0, hexA(z.color, 0.2)); ag.addColorStop(0.62, hexA(z.color, 0.1)); ag.addColorStop(0.86, hexA(z.color, 0.03)); ag.addColorStop(1, hexA(z.color, 0));
    c.fillStyle = ag; c.beginPath(); c.ellipse(195, 372, 196, 292, 0, 0, TAU); c.fill();
    // 흙길 둥근 테두리
    c.save(); c.strokeStyle = hexA(z.color, 0.28); c.lineWidth = 2.2; c.setLineDash([10, 12]);
    c.beginPath(); c.ellipse(195, 372, 182, 278, 0, 0, TAU); c.stroke(); c.restore();
    // 가장자리 발광 버섯 군락
    var spots = [[24, 250], [358, 292], [36, 430], [352, 466], [58, 596], [332, 612], [96, 168], [298, 176]];
    for (i = 0; i < spots.length; i++) {
      drawMushroom(c, spots[i][0], spots[i][1], 0.5 + rng(i + zoneIdx * 3) * 0.42, i % 3 === 0 ? z.accent : z.color, PAL.cream, '#E9DFC2', i % 3 === 0 ? z.accent : z.color, t, i);
    }
    // 풀숲 · 잎
    for (i = 0; i < 22; i++) {
      var gx = rng(i * 6.7 + zoneIdx) * 390, gy = 120 + rng(i * 3.9 + zoneIdx) * 610;
      if (gx > 60 && gx < 330 && gy > 130 && gy < 630) continue;
      drawGrassTuft(c, gx, gy, 0.7 + rng(i) * 0.5, hexA(PAL.moss, 0.7), t, i);
    }
    // 반딧불 · 포자
    drawFireflies(c, t, zoneIdx, 30);
    // 하단 전경 풀 (조작부 뒤 어두운 잎)
    c.save();
    for (i = 0; i < 9; i++) {
      var fx = i * 48 - 10, fy = 800;
      c.beginPath(); c.moveTo(fx - 26, fy); c.quadraticCurveTo(fx - 14 + Math.sin(t + i) * 4, fy - 70, fx + Math.sin(t * 1.2 + i) * 6, fy - 120 - (i % 2) * 24);
      c.quadraticCurveTo(fx + 16 + Math.sin(t + i) * 4, fy - 64, fx + 28, fy); c.closePath();
      c.fillStyle = hexA('#05130D', 0.9); c.fill();
    }
    c.restore();
  }

  function drawArenaFrame(c, zoneIdx, t) {
    var z = ZONES[clamp(zoneIdx | 0, 0, 3)] || ZONES[0];
    c.save();
    // 네 모서리 덩굴 아치
    var corners = [[14, 92, 1, 1], [376, 92, -1, 1], [14, 640, 1, -1], [376, 640, -1, -1]];
    for (var i = 0; i < corners.length; i++) {
      var cn = corners[i];
      c.save(); c.translate(cn[0], cn[1]); c.scale(cn[2], cn[3]);
      c.strokeStyle = hexA(z.color, 0.55); c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 34); c.quadraticCurveTo(0, 0, 34, 0); c.stroke();
      c.strokeStyle = hexA(PAL.ink, 0.5); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, 40); c.quadraticCurveTo(0, 6, 40, 0); c.stroke();
      glow(c, 12, 12, 16, z.accent, 0.5 + 0.2 * Math.sin(t * 2 + i));
      c.restore();
    }
    c.restore();
  }

  function drawTitleScene(c, t) {
    var i;
    var g = c.createLinearGradient(0, 0, 0, 800);
    g.addColorStop(0, '#04120D'); g.addColorStop(0.42, '#0E3127'); g.addColorStop(0.78, '#164C3A'); g.addColorStop(1, '#06120E');
    c.fillStyle = g; c.fillRect(0, 0, 390, 800);
    // 달
    glow(c, 300, 130, 130, PAL.goldL, 0.25);
    c.fillStyle = hexA(PAL.goldL, 0.92); circ(c, 300, 130, 40); c.fill();
    c.fillStyle = hexA('#0E3127', 0.35); circ(c, 314, 120, 34); c.fill();
    // 별 · 반딧불
    for (i = 0; i < 16; i++) { c.fillStyle = hexA(PAL.cream, 0.35 + 0.4 * Math.abs(Math.sin(t + i))); circ(c, rng(i * 3.3) * 390, rng(i * 5.1) * 240, 1.2 + rng(i) * 1.2); c.fill(); }
    // 원경 숲
    for (i = 0; i < 10; i++) drawTree(c, -10 + i * 44 + rng(i) * 14, 620, 1.7 + rng(i * 2.2) * 0.6, hexA('#0B251C', 0.95), t, i);
    // 언덕
    c.beginPath(); c.moveTo(-20, 620); c.quadraticCurveTo(120, 520, 195, 540); c.quadraticCurveTo(290, 560, 410, 500); c.lineTo(410, 800); c.lineTo(-20, 800); c.closePath();
    var hg = c.createLinearGradient(0, 520, 0, 800); hg.addColorStop(0, '#1E5A42'); hg.addColorStop(1, '#07160F');
    c.fillStyle = hg; c.fill();
    // 거대한 발광 버섯 (중앙)
    glow(c, 195, 300, 160, PAL.glow, 0.28 + 0.06 * Math.sin(t * 1.8));
    c.save(); c.translate(195, 378); c.scale(1.5, 1.5);
    c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(-18, -46, -9, -78); c.lineTo(9, -78); c.quadraticCurveTo(18, -46, 13, 0); c.closePath();
    inkFill(c, '#F2EAD0', 3, hexA(INK, 0.75));
    c.beginPath(); c.moveTo(-64, -72); c.quadraticCurveTo(-58, -118, 0, -122); c.quadraticCurveTo(58, -118, 64, -72); c.quadraticCurveTo(30, -58, 0, -58); c.quadraticCurveTo(-30, -58, -64, -72); c.closePath();
    inkFill(c, '#4FC58F', 3.4, hexA(INK, 0.8));
    c.fillStyle = hexA(PAL.cream, 0.9);
    [[-30, -92, 8], [10, -104, 7], [34, -82, 6], [-8, -74, 5], [-46, -76, 4], [46, -72, 3]].forEach(function (s) { circ(c, s[0], s[1], s[2]); c.fill(); });
    // 아래쪽 아가미 발광
    c.fillStyle = hexA(PAL.goldL, 0.5 + 0.3 * Math.sin(t * 2)); c.beginPath(); c.ellipse(0, -60, 44, 6, 0, 0, Math.PI); c.fill();
    c.strokeStyle = hexA('#FFFFFF', 0.3); c.lineWidth = 2.4; c.beginPath(); c.arc(-4, -88, 36, Math.PI * 1.08, Math.PI * 1.5); c.stroke();
    c.restore();
    // 작은 버섯들
    drawMushroom(c, 70, 610, 1.5, '#7CE3A1', PAL.cream, '#E9DFC2', PAL.glow, t, 1);
    drawMushroom(c, 318, 640, 1.8, '#58E3D8', PAL.cream, '#E9DFC2', PAL.aqua, t, 2);
    drawMushroom(c, 45, 700, 1.1, '#A97BFF', PAL.violetL, '#E9DFC2', PAL.violet, t, 3);
    drawMushroom(c, 344, 720, 1.2, '#F2C45A', PAL.cream, '#E9DFC2', PAL.gold, t, 4);
    // 영웅 실루엣
    c.save(); c.translate(142, 512); c.scale(2.0, 2.0);
    drawHero(c, 0, 0, t, { face: -Math.PI / 2 + 0.55, scale: 1 });
    c.restore();
    // 포자 반짝임
    drawFireflies(c, t, 0, 26);
    // 하단 안개
    var fg = c.createLinearGradient(0, 640, 0, 800);
    fg.addColorStop(0, hexA('#06120E', 0)); fg.addColorStop(1, hexA('#06120E', 0.95));
    c.fillStyle = fg; c.fillRect(0, 640, 390, 160);
  }

  function drawZoneThumb(c, idx) {
    var z = ZONES[clamp(idx | 0, 0, 3)];
    var w = c.canvas.width, h = c.canvas.height, i;
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, z.bg[0]); g.addColorStop(1, z.bg[1]);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (i = 0; i < 5; i++) drawTree(c, (i + 0.4) * w / 5, h + 6, 0.42 + rng(i + idx) * 0.16, hexA(z.bg[0], 0.96), 0, i + idx);
    glow(c, w * 0.5, h * 0.55, w * 0.42, z.color, 0.35);
    c.save(); c.translate(w * 0.5, h * 0.86); c.scale(0.62, 0.62);
    c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-20, -34, -10, -54); c.lineTo(10, -54); c.quadraticCurveTo(20, -34, 16, 0); c.closePath(); inkFill(c, '#F2EAD0', 2.4, hexA(INK, 0.6));
    c.beginPath(); c.moveTo(-52, -50); c.quadraticCurveTo(-48, -90, 0, -94); c.quadraticCurveTo(48, -90, 52, -50); c.quadraticCurveTo(24, -40, 0, -40); c.quadraticCurveTo(-24, -40, -52, -50); c.closePath(); inkFill(c, z.color, 2.8, hexA(INK, 0.65));
    c.fillStyle = hexA(PAL.cream, 0.9); circ(c, -18, -68, 5); c.fill(); circ(c, 8, -78, 4.4); c.fill(); circ(c, 24, -58, 3.6); c.fill();
    c.restore();
    c.font = '900 10px ' + SERIF; c.fillStyle = hexA(PAL.cream, 0.9); c.textAlign = 'right'; c.textBaseline = 'bottom';
    c.fillText('0' + z.no, w - 5, h - 4);
  }

  // --------------------------------------------------------------------------
  //  포자 기사 리프 — 기본 · 구르기 · 변신 3폼
  // --------------------------------------------------------------------------
  function drawHero(c, x, y, t, opts) {
    opts = opts || {};
    var face = (typeof opts.face === 'number') ? opts.face : -Math.PI / 2;
    var form = opts.form || 'none';
    var sc = opts.scale || 1;
    var roll = opts.roll || 0;
    var fc = form === 'shield' ? '#58E3D8' : form === 'ember' ? '#FF8A4C' : form === 'miasma' ? '#A97BFF' : '#59C78E';
    var fa = form === 'shield' ? '#CDEBB0' : form === 'ember' ? '#FFE79A' : form === 'miasma' ? '#B6F25A' : '#F4F0D8';
    c.save(); c.translate(x, y); c.scale(sc, sc);
    if (opts.invuln && !opts.roll) c.globalAlpha = 0.55 + 0.35 * Math.abs(Math.sin((t || 0) * 26));
    if (roll) { c.rotate(roll * TAU * 1.05); c.scale(0.86, 0.86); }
    var bob = Math.sin((t || 0) * 3.1 + x * 0.02) * 1.1;
    // 그림자
    c.save(); c.globalAlpha *= 0.42; c.fillStyle = '#04100B'; ell(c, 0, 17, 15, 5.4); c.fill(); c.restore();
    // 폼 오라
    if (form !== 'none') {
      glow(c, 0, -2, 34, fc, 0.35 + 0.1 * Math.sin((t || 0) * 4));
      if (form === 'ember') {
        for (var i = 0; i < 3; i++) { var fy = -22 - ((t || 0) * 26 + i * 9) % 22; c.fillStyle = hexA(PAL.emberL, 0.7 - (fy + 30) / 80); circ(c, -7 + i * 7, fy + bob, 2.2 - i * 0.3); c.fill(); }
      } else if (form === 'miasma') {
        for (var k = 0; k < 4; k++) { var ang = (t || 0) * 1.4 + k * 1.57; c.strokeStyle = hexA(PAL.poison, 0.5); c.lineWidth = 1.4; circ(c, Math.cos(ang) * 19, Math.sin(ang) * 12 - 2, 3 + k % 2); c.stroke(); }
      }
    }
    // 망토 (뒤)
    c.beginPath(); c.moveTo(-11, 1); c.quadraticCurveTo(-15, 12, -10, 16); c.lineTo(10, 16); c.quadraticCurveTo(15, 12, 11, 1); c.closePath();
    inkFill(c, form === 'shield' ? '#1E6E78' : '#1E5E4A', 2.2, INK);
    // 몸통
    rr(c, -8, 0 + bob * 0.4, 16, 15, 6); inkFill(c, '#E9DFC2', 2.2, INK);
    rr(c, -8, 9 + bob * 0.4, 16, 4, 2); c.fillStyle = '#5A3B2A'; c.fill();
    // 버섯 갓 투구
    glow(c, 0, -8 + bob, 22, fc, 0.4);
    c.beginPath(); c.moveTo(-15, -5 + bob); c.quadraticCurveTo(-15, -21 + bob, 0, -23 + bob); c.quadraticCurveTo(15, -21 + bob, 15, -5 + bob); c.quadraticCurveTo(8, -1 + bob, 0, -1 + bob); c.quadraticCurveTo(-8, -1 + bob, -15, -5 + bob); c.closePath();
    inkFill(c, fc, 2.4, INK);
    // 갓 무늬
    c.fillStyle = hexA(fa, 0.95); circ(c, -6, -13 + bob, 2.6); c.fill(); circ(c, 3, -17 + bob, 2.2); c.fill(); circ(c, 8, -9 + bob, 1.9); c.fill();
    // 방패폼 판금
    if (form === 'shield') {
      c.strokeStyle = hexA(INK, 0.6); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-15, -5 + bob); c.quadraticCurveTo(-8, -12 + bob, 0, -23 + bob); c.stroke();
      c.beginPath(); c.moveTo(15, -5 + bob); c.quadraticCurveTo(8, -12 + bob, 0, -23 + bob); c.stroke();
      circ(c, -13, 8, 6.5); inkFill(c, '#58E3D8', 2, INK); c.fillStyle = hexA(INK, 0.5); circ(c, -13, 8, 2); c.fill();
    }
    // 눈 (바라보는 방향)
    var ex = Math.cos(face) * 3.2, ey = Math.sin(face) * 2.4 + 1.5;
    c.fillStyle = PAL.cream; circ(c, ex - 4, -2 + bob + ey, 2.4); c.fill(); circ(c, ex + 4, -2 + bob + ey, 2.4); c.fill();
    c.fillStyle = INK; circ(c, ex - 4 + Math.cos(face) * 0.9, -2 + bob + ey + Math.sin(face) * 0.9, 1.1); c.fill(); circ(c, ex + 4 + Math.cos(face) * 0.9, -2 + bob + ey + Math.sin(face) * 0.9, 1.1); c.fill();
    // 검 (베기 중이 아니면 손에 든 모습)
    if (!opts.noSword) {
      c.save(); c.rotate(face + Math.PI / 4 + Math.sin((t || 0) * 2.2) * 0.08);
      c.strokeStyle = INK; c.lineWidth = 5.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(10, 4); c.lineTo(30, 4); c.stroke();
      c.strokeStyle = '#F4F0D8'; c.lineWidth = 3; c.beginPath(); c.moveTo(11, 4); c.lineTo(29, 4); c.stroke();
      c.strokeStyle = PAL.gold; c.lineWidth = 2.4; c.beginPath(); c.moveTo(9, 0); c.lineTo(9, 8); c.stroke();
      c.restore();
    }
    // 기절·패링 시 별
    if (opts.parry) {
      c.strokeStyle = PAL.goldL; c.lineWidth = 2.4; circ(c, 0, -8, 22); c.stroke();
      for (var q = 0; q < 4; q++) { var a = q * TAU / 4 + 0.4; c.fillStyle = PAL.goldL; starPath(c, Math.cos(a) * 22, Math.sin(a) * 22 - 6, 4.2, 1.8, 4, a); c.fill(); }
    }
    c.restore();
  }

  function drawSlash(c, x, y, dir, kind, prog, form) {
    var r = kind === 'heavy' ? 78 : 58;
    var half = kind === 'heavy' ? 1.05 : 1.2;
    var col = form === 'shield' ? '#58E3D8' : form === 'ember' ? '#FF9A55' : form === 'miasma' ? '#B98CFF' : '#E6F7D2';
    var a = Math.max(0, 1 - prog * prog);
    c.save(); c.translate(x, y); c.rotate(dir);
    c.globalAlpha = a;
    // 뒤쪽 잔상
    c.strokeStyle = hexA(col, 0.35 * a); c.lineWidth = (kind === 'heavy' ? 22 : 14);
    c.beginPath(); c.arc(0, 0, r - 8, -half, half); c.stroke();
    // 메인 초승달
    c.strokeStyle = hexA(col, 0.95); c.lineWidth = (kind === 'heavy' ? 11 : 7) * (0.5 + a * 0.5); c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, r, -half, half); c.stroke();
    c.strokeStyle = hexA('#FFFFFF', 0.8 * a); c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, 0, r + 2, -half * 0.8, half * 0.8); c.stroke();
    if (kind === 'heavy') { c.strokeStyle = hexA(col, 0.5 * a); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r - 16, -half * 0.7, half * 0.7); c.stroke(); }
    c.restore();
  }

  function drawParryBurst(c, x, y, prog, shield) {
    var col = shield ? '#CDEBB0' : '#FFE79A';
    var a = Math.max(0, 1 - prog);
    c.save(); c.globalAlpha = a;
    c.strokeStyle = col; c.lineWidth = 5 * a + 1.5; circ(c, x, y, 10 + prog * 34); c.stroke();
    c.strokeStyle = hexA('#FFFFFF', 0.85 * a); c.lineWidth = 2; circ(c, x, y, 6 + prog * 46); c.stroke();
    for (var i = 0; i < 6; i++) { var ang = i * Math.PI / 3 + prog * 2; c.fillStyle = col; starPath(c, x + Math.cos(ang) * (14 + prog * 42), y + Math.sin(ang) * (14 + prog * 42), 5.5, 2.2, 4, ang); c.fill(); }
    glow(c, x, y, 44, col, 0.5 * a);
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  적 5종
  // --------------------------------------------------------------------------
  function drawEnemy(c, type, x, y, t, opts) {
    opts = opts || {};
    var def = ENEMY_MAP[type] || ENEMIES[0];
    var wind = opts.wind || 0, hurt = !!opts.hurt, stag = opts.stagger || 0;
    var scale = opts.scale || 1;
    var look = opts.look || { x: 0, y: 1 };
    var jx = hurt ? (Math.random() - 0.5) * 3 : 0;
    c.save(); c.translate(x + jx, y);
    if (scale !== 1) c.scale(scale, scale);
    c.save(); c.globalAlpha *= 0.4; c.fillStyle = '#04100B'; ell(c, 0, def.r * 0.82, def.r * 0.95, def.r * 0.36); c.fill(); c.restore();
    if (stag > 0) {
      // 기절 별
      for (var s = 0; s < 3; s++) { var sa = t * 3 + s * TAU / 3; c.fillStyle = PAL.goldL; starPath(c, Math.cos(sa) * 14, -def.r - 10 + Math.sin(sa) * 4, 4, 1.7, 4, sa); c.fill(); }
      c.globalAlpha *= 0.85;
    }
    // 예고 표시
    if (wind > 0) {
      c.strokeStyle = hexA(PAL.rubyL, 0.5 + 0.4 * wind); c.lineWidth = 2;
      c.setLineDash([5, 4]); circ(c, 0, 0, def.r + 12 + wind * 10); c.stroke(); c.setLineDash([]);
      if (type === 'vine' && opts.aim != null) {
        c.save(); c.rotate(opts.aim);
        c.fillStyle = hexA(PAL.ruby, 0.14 + 0.16 * wind);
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 128, -0.5, 0.5); c.closePath(); c.fill();
        c.strokeStyle = hexA(PAL.rubyL, 0.6); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 128, -0.5, 0.5); c.stroke();
        c.restore();
      }
      if ((type === 'slime' || type === 'knight') && opts.aim != null) {
        c.save(); c.rotate(opts.aim);
        c.fillStyle = hexA(PAL.ruby, 0.12 + 0.14 * wind);
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, type === 'knight' ? 78 : 52, -0.7, 0.7); c.closePath(); c.fill();
        c.restore();
      }
    }
    if (type === 'slime') {
      var sq = 1 + Math.sin(t * 5 + x) * 0.07 + wind * 0.18;
      glow(c, 0, 4, 34, def.color, 0.35);
      ell(c, 0, 2, 16 / Math.sqrt(sq), 13 * sq); inkFill(c, def.color, 2.6, hexA(INK, 0.75));
      ell(c, -3, -5, 8, 4.5); c.fillStyle = hexA('#FFFFFF', 0.3); c.fill();
      // 이끼 점
      c.fillStyle = hexA('#2F8F6A', 0.75); circ(c, 8, -6, 3); c.fill(); circ(c, -9, 5, 2.4); c.fill(); circ(c, 4, 8, 2); c.fill();
      // 작은 갓
      c.beginPath(); c.moveTo(-7, -12); c.quadraticCurveTo(-6, -20, 0, -21); c.quadraticCurveTo(6, -20, 7, -12); c.closePath(); inkFill(c, '#CDEBB0', 1.8, hexA(INK, 0.7));
      // 눈
      c.fillStyle = INK; circ(c, look.x * 3 - 4, 1 + look.y * 1.5, 2.2); c.fill(); circ(c, look.x * 3 + 4, 1 + look.y * 1.5, 2.2); c.fill();
      c.fillStyle = PAL.cream; circ(c, look.x * 3 - 4.6, 0.4 + look.y * 1.5, 0.8); c.fill(); circ(c, look.x * 3 + 3.4, 0.4 + look.y * 1.5, 0.8); c.fill();
    } else if (type === 'grub') {
      glow(c, 0, -14, 30, def.color, 0.4 + 0.15 * Math.sin(t * 5));
      // 몸통 마디
      for (var i2 = 3; i2 >= 0; i2--) {
        var px = -i2 * 9 + Math.sin(t * 4 + i2) * 1.5, py = 4 + Math.sin(t * 3 + i2 * 0.8) * 2;
        circ(c, px, py, 10 - i2 * 0.8); inkFill(c, i2 % 2 ? '#D8E8B8' : '#EDF2D0', 2.2, hexA(INK, 0.7));
      }
      // 머리
      circ(c, 10, -2, 9.5); inkFill(c, '#EDF2D0', 2.2, hexA(INK, 0.7));
      c.fillStyle = INK; circ(c, 13, -4, 1.9); c.fill(); circ(c, 9, -5, 1.6); c.fill();
      // 등불 안테나
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(12, -10); c.quadraticCurveTo(16, -20, 20, -22); c.stroke();
      glow(c, 21, -24, 16, def.color, 0.85); circ(c, 21, -24, 5.4); inkFill(c, PAL.goldL, 2, INK);
    } else if (type === 'vine') {
      // 뿌리 잎
      for (var l = 0; l < 5; l++) {
        var la = -Math.PI + l * Math.PI / 4 + Math.sin(t + l) * 0.1;
        c.save(); c.rotate(la + Math.PI / 2);
        c.beginPath(); c.moveTo(0, 4); c.quadraticCurveTo(-9, -10, 0, -20); c.quadraticCurveTo(9, -10, 0, 4); c.closePath();
        inkFill(c, '#2F8F6A', 2, hexA(INK, 0.7)); c.restore();
      }
      // 줄기
      c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(6, -10, 0, -20 + Math.sin(t * 2.4) * 2); c.stroke();
      c.strokeStyle = '#3E9C6C'; c.lineWidth = 5.4; c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(6, -10, 0, -20 + Math.sin(t * 2.4) * 2); c.stroke();
      // 가시 머리
      glow(c, 0, -24, 26, def.color, 0.4);
      c.beginPath(); c.moveTo(-11, -20); c.quadraticCurveTo(-13, -36, 0, -38); c.quadraticCurveTo(13, -36, 11, -20); c.quadraticCurveTo(0, -15, -11, -20); c.closePath();
      inkFill(c, def.color, 2.4, hexA(INK, 0.8));
      c.fillStyle = INK; circ(c, -4, -28, 2); c.fill(); circ(c, 4, -28, 2); c.fill();
      c.fillStyle = PAL.cream; for (var th = -2; th <= 2; th++) { c.beginPath(); c.moveTo(th * 3.4 - 1.4, -20); c.lineTo(th * 3.4, -15.6); c.lineTo(th * 3.4 + 1.4, -20); c.closePath(); c.fill(); }
    } else if (type === 'knight') {
      glow(c, 0, -6, 32, def.color, 0.28);
      // 망토
      c.beginPath(); c.moveTo(-12, 0); c.quadraticCurveTo(-17, 14, -10, 18); c.lineTo(10, 18); c.quadraticCurveTo(17, 14, 12, 0); c.closePath(); inkFill(c, '#5A3B2A', 2.2, INK);
      // 몸통
      rr(c, -10, -2, 20, 18, 7); inkFill(c, '#D8C8A8', 2.4, INK);
      // 갓 투구
      c.beginPath(); c.moveTo(-17, 0); c.quadraticCurveTo(-16, -20, 0, -23); c.quadraticCurveTo(16, -20, 17, 0); c.quadraticCurveTo(8, 4, 0, 4); c.quadraticCurveTo(-8, 4, -17, 0); c.closePath(); inkFill(c, def.color, 2.4, INK);
      c.fillStyle = hexA(PAL.cream, 0.9); circ(c, -7, -10, 2.8); c.fill(); circ(c, 5, -15, 2.4); c.fill(); circ(c, 9, -6, 2); c.fill();
      // 틈새 눈
      c.fillStyle = PAL.goldL; rr(c, -8, 4, 16, 4, 2); c.fill();
      c.fillStyle = INK; circ(c, look.x * 3 - 3.5, 6, 1.5); c.fill(); circ(c, look.x * 3 + 3.5, 6, 1.5); c.fill();
      // 방패
      c.save(); c.translate(-14, 8); c.rotate(-0.3);
      c.beginPath(); c.moveTo(-6, -8); c.lineTo(6, -8); c.lineTo(6, 2); c.quadraticCurveTo(0, 10, -6, 2); c.closePath(); inkFill(c, '#8A5A3C', 2, INK);
      c.restore();
      // 검
      c.save(); c.rotate(Math.atan2(look.y, look.x) + 0.6); c.strokeStyle = INK; c.lineWidth = 4.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(10, 4); c.lineTo(26, 4); c.stroke(); c.strokeStyle = '#E8E4D0'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(11, 4); c.lineTo(25, 4); c.stroke(); c.restore();
    } else if (type === 'bomber') {
      glow(c, 0, 0, 34, def.color, 0.35);
      // 둥근 몸
      circ(c, 0, 4, 15); inkFill(c, '#E9DFC2', 2.4, INK);
      // 폭탄 갓
      c.beginPath(); c.moveTo(-16, -2); c.quadraticCurveTo(-15, -22, 0, -24); c.quadraticCurveTo(15, -22, 16, -2); c.quadraticCurveTo(0, 3, -16, -2); c.closePath(); inkFill(c, '#7A9A5A', 2.4, INK);
      c.fillStyle = hexA(PAL.poison, 0.95); circ(c, -7, -12, 3); c.fill(); circ(c, 4, -16, 2.6); c.fill(); circ(c, 9, -8, 2.4); c.fill();
      // 눈
      c.fillStyle = INK; circ(c, -4, 5, 2.2); c.fill(); circ(c, 4, 5, 2.2); c.fill();
      // 심지 포자
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -23); c.quadraticCurveTo(4, -30, 8, -30); c.stroke();
      var pu = 0.6 + 0.4 * Math.abs(Math.sin(t * 5));
      glow(c, 9, -31, 10, PAL.poison, 0.9 * pu); c.fillStyle = hexA(PAL.poison, pu); circ(c, 9, -31, 3.4); c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  버섯 수호 보스 4종
  // --------------------------------------------------------------------------
  function drawBoss(c, idx, x, y, t, opts) {
    opts = opts || {};
    var b = BOSSES[clamp(idx | 0, 0, 3)];
    var phase = opts.phase || 1;
    var hurt = !!opts.hurt;
    var intro = opts.intro == null ? 1 : opts.intro;
    var stag = opts.stagger || 0;
    var s = b.r / 44;
    c.save(); c.translate(x + (hurt ? (Math.random() - 0.5) * 4 : 0), y);
    c.scale(s * intro, s * intro);
    c.save(); c.globalAlpha *= 0.45; c.fillStyle = '#04100B'; ell(c, 0, 44, 42, 13); c.fill(); c.restore();
    // 페이즈 오라
    var aura = phase >= 3 ? PAL.violet : (phase === 2 ? b.accent : b.color);
    glow(c, 0, 0, 92 + phase * 12, aura, 0.22 + 0.06 * Math.sin(t * 2.4) + (phase - 1) * 0.07);
    if (stag > 0) {
      for (var st = 0; st < 4; st++) { var sa = t * 3 + st * TAU / 4; c.fillStyle = PAL.goldL; starPath(c, Math.cos(sa) * 42, -58 + Math.sin(sa) * 10, 7, 3, 4, sa); c.fill(); }
    }
    if (idx === 0) {
      // 모스가드 — 이끼 갑충
      // 다리
      c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round';
      for (var l = -1; l <= 1; l += 2) {
        for (var k = 0; k < 3; k++) {
          var lx = l * (26 + k * 6), ly = -4 + k * 14 + Math.sin(t * 4 + k + l) * 2;
          c.beginPath(); c.moveTo(l * 16, -6 + k * 12); c.lineTo(lx + l * 14, ly + 8); c.stroke();
        }
      }
      // 껍질
      ell(c, 0, 2, 44, 36); inkFill(c, '#2F5A3E', 4, INK);
      ell(c, 0, -4, 36, 26); c.fillStyle = '#3F7A50'; c.fill();
      // 이끼 패치
      c.fillStyle = hexA('#7CE3A1', 0.75);
      [[-22, -12, 12], [12, -20, 10], [24, 4, 8], [-12, 14, 9]].forEach(function (p) { circ(c, p[0], p[1], p[2]); c.fill(); });
      c.fillStyle = hexA('#CDEBB0', 0.6); circ(c, -20, -16, 5); c.fill(); circ(c, 14, -24, 4); c.fill();
      // 뿔
      c.beginPath(); c.moveTo(-18, -28); c.quadraticCurveTo(-30, -46, -14, -52); c.quadraticCurveTo(-12, -38, -6, -30); c.closePath(); inkFill(c, '#E8D8A8', 3, INK);
      c.beginPath(); c.moveTo(18, -28); c.quadraticCurveTo(30, -46, 14, -52); c.quadraticCurveTo(12, -38, 6, -30); c.closePath(); inkFill(c, '#E8D8A8', 3, INK);
      // 얼굴
      ell(c, 0, 22, 26, 14); c.fillStyle = '#1E3A2A'; c.fill();
      glow(c, -12, 20, 10, PAL.gold, 0.9); glow(c, 12, 20, 10, PAL.gold, 0.9);
      c.fillStyle = PAL.goldL; circ(c, -12, 20, 4.4); c.fill(); circ(c, 12, 20, 4.4); c.fill();
      // 더듬이
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 28); c.quadraticCurveTo(-8, 42, -18, 40); c.stroke(); c.beginPath(); c.moveTo(0, 28); c.quadraticCurveTo(8, 42, 18, 40); c.stroke();
    } else if (idx === 1) {
      // 루비카프 — 홍균 기사
      // 망토
      c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(-44, 30, -28, 46); c.lineTo(28, 46); c.quadraticCurveTo(44, 30, 26, -6); c.closePath(); inkFill(c, '#5A141A', 3.4, INK);
      // 몸통 갑옷
      rr(c, -22, -8, 44, 42, 12); inkFill(c, '#C8B8A0', 3.4, INK);
      c.fillStyle = '#8A5A3C'; rr(c, -22, 22, 44, 8, 4); c.fill();
      // 다리
      rr(c, -18, 34, 14, 16, 5); inkFill(c, '#5A3B2A', 3, INK); rr(c, 4, 34, 14, 16, 5); inkFill(c, '#5A3B2A', 3, INK);
      // 큰 붉은 갓 투구
      c.beginPath(); c.moveTo(-46, -10); c.quadraticCurveTo(-44, -52, 0, -56); c.quadraticCurveTo(44, -52, 46, -10); c.quadraticCurveTo(22, 0, 0, 0); c.quadraticCurveTo(-22, 0, -46, -10); c.closePath(); inkFill(c, '#E8505B', 4, INK);
      c.fillStyle = hexA(PAL.cream, 0.95); [[-24, -28, 7], [6, -40, 6], [26, -22, 5.4], [-6, -14, 4.6], [38, -12, 3.6], [-36, -14, 3.6]].forEach(function (p) { circ(c, p[0], p[1], p[2]); c.fill(); });
      // 눈 틈
      c.fillStyle = '#2A0A0E'; rr(c, -20, -6, 40, 13, 5); c.fill();
      glow(c, -9, 0, 10, PAL.gold, 0.85); glow(c, 9, 0, 10, PAL.gold, 0.85);
      c.fillStyle = PAL.goldL; circ(c, -9, 0, 3.6); c.fill(); circ(c, 9, 0, 3.6); c.fill();
      // 대검
      c.save(); c.rotate(-0.5 + Math.sin(t * 1.4) * 0.05);
      rr(c, 26, -70, 10, 96, 4); inkFill(c, '#E8E4D0', 3.4, INK);
      rr(c, 20, 14, 22, 7, 3); inkFill(c, PAL.gold, 2.6, INK);
      c.restore();
    } else if (idx === 2) {
      // 미스트렐라 — 안개 여왕버섯
      var fl = Math.sin(t * 1.7) * 5;
      // 흐르는 드레스 (안개)
      c.beginPath(); c.moveTo(-22, 6); c.quadraticCurveTo(-40, 40, -26 + Math.sin(t * 1.3) * 6, 52); c.quadraticCurveTo(0, 64, 26 + Math.sin(t * 1.3 + 1) * 6, 52); c.quadraticCurveTo(40, 40, 22, 6); c.closePath();
      inkFill(c, hexA('#7FD8E8', 0.72), 3.4, hexA(INK, 0.7));
      c.fillStyle = hexA(PAL.violetL, 0.4); ell(c, 0, 34, 16, 18); c.fill();
      // 몸
      ell(c, 0, 4, 16, 20); inkFill(c, '#E6F6F2', 3.2, INK);
      // 큰 여왕 갓
      c.beginPath(); c.moveTo(-56, -14 + fl); c.quadraticCurveTo(-52, -58 + fl, 0, -64 + fl); c.quadraticCurveTo(52, -58 + fl, 56, -14 + fl); c.quadraticCurveTo(26, -2 + fl, 0, -2 + fl); c.quadraticCurveTo(-26, -2 + fl, -56, -14 + fl); c.closePath();
      inkFill(c, '#58C4D8', 4, INK);
      c.fillStyle = hexA(PAL.violetL, 0.95); [[-30, -30, 7], [0, -46, 6], [30, -28, 7], [-10, -18, 5], [40, -12, 4], [-42, -14, 4]].forEach(function (p) { circ(c, p[0], p[1] + fl, p[2]); c.fill(); });
      // 베일
      c.strokeStyle = hexA(PAL.violetL, 0.7); c.lineWidth = 3;
      c.beginPath(); c.moveTo(-56, -14 + fl); c.quadraticCurveTo(-44, 16 + fl, -30, 22); c.stroke();
      c.beginPath(); c.moveTo(56, -14 + fl); c.quadraticCurveTo(44, 16 + fl, 30, 22); c.stroke();
      // 얼굴
      glow(c, -7, -2, 9, PAL.violet, 0.9); glow(c, 7, -2, 9, PAL.violet, 0.9);
      c.fillStyle = PAL.violetL; circ(c, -7, -2, 3.4); c.fill(); circ(c, 7, -2, 3.4); c.fill();
      // 양손 포자 구체
      glow(c, -40, 8, 18, PAL.violet, 0.8 + 0.15 * Math.sin(t * 4)); c.fillStyle = PAL.violetL; circ(c, -40, 8, 7); c.fill();
      glow(c, 40, 8, 18, PAL.aqua, 0.8 + 0.15 * Math.sin(t * 4 + 1)); c.fillStyle = PAL.aqua; circ(c, 40, 8, 7); c.fill();
      // 왕관
      c.fillStyle = PAL.goldL; c.beginPath(); c.moveTo(-14, -60 + fl); c.lineTo(-10, -76 + fl); c.lineTo(-4, -66 + fl); c.lineTo(0, -80 + fl); c.lineTo(4, -66 + fl); c.lineTo(10, -76 + fl); c.lineTo(14, -60 + fl); c.closePath(); inkFill(c, PAL.gold, 2.4, INK);
    } else {
      // 미코사르 — 고대 균왕
      // 거대 갓 (왕관)
      c.beginPath(); c.moveTo(-64, -8); c.quadraticCurveTo(-58, -62, 0, -68); c.quadraticCurveTo(58, -62, 64, -8); c.quadraticCurveTo(30, 6, 0, 6); c.quadraticCurveTo(-30, 6, -64, -8); c.closePath(); inkFill(c, '#D8A93E', 4.2, INK);
      c.fillStyle = hexA(PAL.violetL, 0.95); [[-34, -28, 8], [-6, -46, 7], [26, -26, 8], [44, -12, 5], [-46, -12, 5], [8, -18, 5]].forEach(function (p) { circ(c, p[0], p[1], p[2]); c.fill(); });
      // 왕관 뾰족이
      c.beginPath(); c.moveTo(-24, -62); c.lineTo(-18, -86); c.lineTo(-8, -70); c.lineTo(0, -90); c.lineTo(8, -70); c.lineTo(18, -86); c.lineTo(24, -62); c.closePath(); inkFill(c, PAL.goldL, 3, INK);
      c.fillStyle = PAL.violet; circ(c, 0, -74, 3.6); c.fill(); circ(c, -15, -72, 2.8); c.fill(); circ(c, 15, -72, 2.8); c.fill();
      // 몸통 · 뿌리 수염
      rr(c, -30, 0, 60, 52, 16); inkFill(c, '#E8DFC4', 3.8, INK);
      c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round';
      for (var r = -2; r <= 2; r++) { c.beginPath(); c.moveTo(r * 10, 46); c.quadraticCurveTo(r * 14, 58, r * 12 + Math.sin(t * 2 + r) * 3, 64); c.stroke(); }
      // 심장 핵
      var hp2 = 0.7 + 0.3 * Math.sin(t * 3.2);
      glow(c, 0, 24, 26, PAL.gold, 0.7 * hp2); c.fillStyle = hexA(PAL.goldL, 0.9); starPath(c, 0, 24, 11, 4.5, 4, t * 0.6); c.fill();
      // 눈
      glow(c, -14, 8, 12, PAL.violet, 0.9); glow(c, 14, 8, 12, PAL.violet, 0.9);
      c.fillStyle = PAL.violetL; circ(c, -14, 8, 5); c.fill(); circ(c, 14, 8, 5); c.fill();
      c.fillStyle = INK; circ(c, -14, 8, 2); c.fill(); circ(c, 14, 8, 2); c.fill();
      // 뿌리 팔
      c.strokeStyle = INK; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(-56, 20 + Math.sin(t * 2) * 4, -62, 40); c.stroke();
      c.beginPath(); c.moveTo(30, 14); c.quadraticCurveTo(56, 20 + Math.sin(t * 2 + 1) * 4, 62, 40); c.stroke();
      c.strokeStyle = '#5A3B2A'; c.lineWidth = 5.4;
      c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(-56, 20 + Math.sin(t * 2) * 4, -62, 40); c.stroke();
      c.beginPath(); c.moveTo(30, 14); c.quadraticCurveTo(56, 20 + Math.sin(t * 2 + 1) * 4, 62, 40); c.stroke();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  투사체 · 위험 지대 · 포자 입자
  // --------------------------------------------------------------------------
  function drawProjectile(c, pr, t) {
    if (!pr) return;
    var col = pr.col || (pr.kind === 'poison' ? PAL.poison : pr.kind === 'spike' ? PAL.violetL : PAL.goldL);
    glow(c, pr.x, pr.y, pr.r * 3.2, col, 0.55);
    if (pr.kind === 'spike') {
      c.save(); c.translate(pr.x, pr.y); c.rotate(Math.atan2(pr.vy || 0, pr.vx || 1));
      c.beginPath(); c.moveTo(pr.r + 5, 0); c.lineTo(-pr.r * 0.7, pr.r * 0.8); c.lineTo(-pr.r * 0.7, -pr.r * 0.8); c.closePath(); inkFill(c, col, 2, INK);
      c.restore();
    } else if (pr.kind === 'poison') {
      circ(c, pr.x, pr.y, pr.r); inkFill(c, hexA(col, 0.85), 2, hexA(INK, 0.7));
      c.fillStyle = hexA(PAL.cream, 0.6); circ(c, pr.x - pr.r * 0.3, pr.y - pr.r * 0.3, pr.r * 0.28); c.fill();
    } else {
      circ(c, pr.x, pr.y, pr.r); inkFill(c, col, 2, hexA(INK, 0.7));
      c.fillStyle = hexA('#FFFFFF', 0.85); circ(c, pr.x - pr.r * 0.3, pr.y - pr.r * 0.3, pr.r * 0.32); c.fill();
      c.strokeStyle = hexA(col, 0.5); c.lineWidth = 1.4; circ(c, pr.x, pr.y, pr.r + 4 + Math.sin((t || 0) * 8 + pr.x) * 1.5); c.stroke();
    }
  }

  function drawHazard(c, h, t) {
    if (!h) return;
    var col = h.col || '#E8505B';
    if (h.kind === 'ring') {
      var a = h.life > 0 ? 0.85 : 0.5;
      c.save();
      c.strokeStyle = hexA(col, a * (h.warn > 0 ? 0.4 : 0.95)); c.lineWidth = 10;
      circ(c, h.x, h.y, Math.max(2, h.r)); c.stroke();
      c.strokeStyle = hexA('#FFFFFF', 0.35); c.lineWidth = 2.4; circ(c, h.x, h.y, Math.max(2, h.r + 5)); c.stroke();
      c.restore();
    } else if (h.kind === 'cloud') {
      var alive = h.warn <= 0 && h.life > 0;
      c.save();
      if (h.warn > 0) {
        var pw = 1 - h.warn / h.warnMax;
        c.strokeStyle = hexA(PAL.poison, 0.65); c.lineWidth = 2; c.setLineDash([6, 5]); circ(c, h.x, h.y, h.r); c.stroke(); c.setLineDash([]);
        c.fillStyle = hexA(PAL.poison, 0.1 + 0.14 * pw); circ(c, h.x, h.y, h.r * pw); c.fill();
      } else if (alive) {
        var fade = Math.min(1, h.life / 0.6, (h.maxLife - h.life) / 0.4 + 0.3);
        glow(c, h.x, h.y, h.r * 1.25, PAL.poison, 0.28 * fade);
        c.fillStyle = hexA(PAL.poison, 0.2 * fade); circ(c, h.x, h.y, h.r); c.fill();
        for (var i = 0; i < 6; i++) {
          var bx = h.x + Math.cos(i * 1.1 + h.t * 0.7) * h.r * 0.62, by = h.y + Math.sin(i * 1.4 + h.t) * h.r * 0.5;
          c.strokeStyle = hexA(PAL.poison, 0.6 * fade); c.lineWidth = 1.6; circ(c, bx, by, 3 + (i % 3) * 2 + Math.sin(h.t * 3 + i) * 1.2); c.stroke();
        }
      }
      c.restore();
    } else if (h.kind === 'line') {
      c.save(); c.translate(h.x, h.y); c.rotate(h.ang);
      var w = h.w || 40, len = h.len || 320;
      if (h.warn > 0) {
        var pwl = 1 - h.warn / h.warnMax;
        c.fillStyle = hexA(col, 0.12 + 0.16 * pwl); c.fillRect(0, -w / 2, len, w);
        c.strokeStyle = hexA(col, 0.65); c.lineWidth = 2; c.setLineDash([8, 6]);
        c.strokeRect(0, -w / 2, len, w); c.setLineDash([]);
      } else if (h.life > 0) {
        var af = Math.min(1, h.life / 0.3);
        for (var k = 0; k < Math.floor(len / 42); k++) {
          var sx = 16 + k * 42;
          c.fillStyle = hexA(PAL.violetL, 0.9 * af);
          c.beginPath(); c.moveTo(sx - 10, w / 2); c.lineTo(sx, -w / 2 - 12); c.lineTo(sx + 10, w / 2); c.closePath(); inkFill(c, hexA(PAL.violet, 0.85 * af), 2, hexA(INK, 0.6));
        }
      }
      c.restore();
    } else if (h.kind === 'circle') {
      c.save();
      if (h.warn > 0) {
        var pw2 = 1 - h.warn / h.warnMax;
        c.strokeStyle = hexA(col, 0.7); c.lineWidth = 2.4; c.setLineDash([7, 5]); circ(c, h.x, h.y, h.r); c.stroke(); c.setLineDash([]);
        c.fillStyle = hexA(col, 0.1 + 0.2 * pw2); circ(c, h.x, h.y, h.r * pw2); c.fill();
      } else if (h.life > 0) {
        var af2 = Math.min(1, h.life / 0.25);
        glow(c, h.x, h.y, h.r * 1.3, col, 0.5 * af2);
        c.fillStyle = hexA(col, 0.4 * af2); circ(c, h.x, h.y, h.r); c.fill();
        for (var q = 0; q < 8; q++) { var qa = q * TAU / 8; c.fillStyle = hexA(PAL.cream, 0.8 * af2); starPath(c, h.x + Math.cos(qa) * h.r * 0.7, h.y + Math.sin(qa) * h.r * 0.7, 4, 1.6, 4, qa); c.fill(); }
      }
      c.restore();
    }
  }

  function drawSporeMote(c, x, y, t, col, size) {
    var s = size || 1;
    var a = 0.5 + 0.5 * Math.abs(Math.sin(t * 4 + x * 0.1));
    glow(c, x, y, 12 * s, col || PAL.glow, 0.5 * a);
    c.fillStyle = hexA(col || PAL.glow, 0.95); circ(c, x, y, 2.4 * s); c.fill();
    c.fillStyle = hexA('#FFFFFF', 0.8); circ(c, x - 0.8 * s, y - 0.8 * s, 0.9 * s); c.fill();
  }

  // --------------------------------------------------------------------------
  //  균류 도감 12종 글리프
  // --------------------------------------------------------------------------
  function drawCodexGlyph(c, id, cx, cy, size, t, locked) {
    var k = CODEX_MAP[id] || CODEX[0];
    var R = size / 2;
    c.save();
    c.beginPath(); c.arc(cx, cy, R - 2, 0, TAU); c.clip();
    var g = c.createRadialGradient(cx, cy - R * 0.2, 6, cx, cy, R);
    g.addColorStop(0, locked ? '#2A3A2E' : hexA(k.color, 0.35)); g.addColorStop(1, locked ? '#0E1A12' : '#0B1F17');
    c.fillStyle = g; c.fillRect(cx - R, cy - R, size, size);
    // 반짝 포자
    for (var i = 0; i < 6; i++) {
      var a = i * 1.1 + (t || 0) * 0.3;
      c.globalAlpha = 0.3 + 0.3 * Math.sin((t || 0) * 2 + i);
      c.fillStyle = locked ? '#5A6E5E' : PAL.cream;
      circ(c, cx + Math.cos(a) * R * 0.62, cy + Math.sin(a * 1.3) * R * 0.62, 1.6); c.fill();
    }
    c.globalAlpha = 1;
    if (locked) {
      c.save(); c.translate(cx, cy + R * 0.12); c.scale(R / 54, R / 54);
      c.beginPath(); c.moveTo(-12, 22); c.quadraticCurveTo(-16, -2, -8, -16); c.lineTo(8, -16); c.quadraticCurveTo(16, -2, 12, 22); c.closePath(); c.fillStyle = '#1C2A20'; c.fill();
      c.beginPath(); c.moveTo(-24, -12); c.quadraticCurveTo(-22, -34, 0, -36); c.quadraticCurveTo(22, -34, 24, -12); c.quadraticCurveTo(0, -6, -24, -12); c.closePath(); c.fillStyle = '#26382C'; c.fill();
      c.restore();
      c.font = '900 ' + Math.round(size * 0.34) + 'px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = hexA(PAL.cream, 0.5); c.fillText('?', cx, cy + 2);
    } else {
      c.save(); c.translate(cx, cy + R * 0.1); c.scale(R / 58, R / 58);
      var idx = k.idx;
      if (idx < 5) {
        // 적 5종 미니
        if (idx === 0) {
          glow(c, 0, 4, 34, k.color, 0.5); ell(c, 0, 6, 22, 17); inkFill(c, k.color, 3, INK);
          c.beginPath(); c.moveTo(-11, -8); c.quadraticCurveTo(-9, -22, 0, -24); c.quadraticCurveTo(9, -22, 11, -8); c.closePath(); inkFill(c, '#CDEBB0', 2.6, INK);
          c.fillStyle = INK; circ(c, -7, 6, 3); c.fill(); circ(c, 7, 6, 3); c.fill();
        } else if (idx === 1) {
          glow(c, 8, -18, 26, k.color, 0.7);
          for (var s = 3; s >= 0; s--) { circ(c, -s * 11, 10 + Math.sin((t || 0) * 3 + s) * 2, 13 - s * 1.2); inkFill(c, s % 2 ? '#D8E8B8' : '#EDF2D0', 2.8, INK); }
          circ(c, 12, -2, 12); inkFill(c, '#EDF2D0', 2.8, INK);
          c.fillStyle = INK; circ(c, 16, -4, 2.4); c.fill();
          c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(14, -12); c.quadraticCurveTo(20, -24, 26, -26); c.stroke();
          glow(c, 28, -28, 16, PAL.goldL, 0.9); circ(c, 28, -28, 6); inkFill(c, PAL.goldL, 2.4, INK);
        } else if (idx === 2) {
          glow(c, 0, -18, 30, k.color, 0.5);
          c.strokeStyle = INK; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(8, 0, 0, -18); c.stroke();
          c.strokeStyle = '#3E9C6C'; c.lineWidth = 6.4; c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(8, 0, 0, -18); c.stroke();
          c.beginPath(); c.moveTo(-16, -16); c.quadraticCurveTo(-19, -40, 0, -42); c.quadraticCurveTo(19, -40, 16, -16); c.quadraticCurveTo(0, -10, -16, -16); c.closePath(); inkFill(c, k.color, 3, INK);
          c.fillStyle = INK; circ(c, -6, -26, 2.6); c.fill(); circ(c, 6, -26, 2.6); c.fill();
        } else if (idx === 3) {
          glow(c, 0, -8, 34, k.color, 0.35);
          rr(c, -15, 0, 30, 26, 9); inkFill(c, '#D8C8A8', 3, INK);
          c.beginPath(); c.moveTo(-26, -2); c.quadraticCurveTo(-24, -34, 0, -38); c.quadraticCurveTo(24, -34, 26, -2); c.quadraticCurveTo(0, 4, -26, -2); c.closePath(); inkFill(c, k.color, 3, INK);
          c.fillStyle = hexA(PAL.cream, 0.9); circ(c, -10, -18, 4); c.fill(); circ(c, 8, -24, 3.4); c.fill();
          c.fillStyle = PAL.goldL; rr(c, -11, 5, 22, 5, 2); c.fill();
          c.save(); c.rotate(0.5); rr(c, 20, -8, 7, 38, 3); inkFill(c, '#E8E4D0', 2.4, INK); c.restore();
        } else {
          glow(c, 0, 0, 34, k.color, 0.45);
          circ(c, 0, 8, 20); inkFill(c, '#E9DFC2', 3, INK);
          c.beginPath(); c.moveTo(-22, -2); c.quadraticCurveTo(-20, -30, 0, -32); c.quadraticCurveTo(20, -30, 22, -2); c.quadraticCurveTo(0, 4, -22, -2); c.closePath(); inkFill(c, '#7A9A5A', 3, INK);
          c.fillStyle = hexA(PAL.poison, 0.95); circ(c, -9, -16, 4); c.fill(); circ(c, 5, -21, 3.4); c.fill(); circ(c, 12, -10, 3); c.fill();
          c.fillStyle = INK; circ(c, -6, 9, 2.8); c.fill(); circ(c, 6, 9, 2.8); c.fill();
          c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -31); c.quadraticCurveTo(6, -40, 11, -40); c.stroke();
          glow(c, 12, -41, 12, PAL.poison, 0.9); c.fillStyle = PAL.poison; circ(c, 12, -41, 4.4); c.fill();
        }
      } else if (idx < 9) {
        // 보스 4종 미니 헤드
        var bc = BOSSES[idx - 5];
        glow(c, 0, 0, 46, bc.color, 0.4);
        if (idx === 5) {
          ell(c, 0, 8, 34, 26); inkFill(c, '#2F5A3E', 3.6, INK);
          c.fillStyle = hexA('#7CE3A1', 0.75); circ(c, -16, -2, 9); c.fill(); circ(c, 12, -8, 8); c.fill();
          c.beginPath(); c.moveTo(-12, -16); c.quadraticCurveTo(-22, -32, -10, -36); c.closePath(); inkFill(c, '#E8D8A8', 2.6, INK);
          c.beginPath(); c.moveTo(12, -16); c.quadraticCurveTo(22, -32, 10, -36); c.closePath(); inkFill(c, '#E8D8A8', 2.6, INK);
          c.fillStyle = PAL.goldL; circ(c, -9, 12, 3.6); c.fill(); circ(c, 9, 12, 3.6); c.fill();
        } else if (idx === 6) {
          c.beginPath(); c.moveTo(-34, -4); c.quadraticCurveTo(-32, -40, 0, -44); c.quadraticCurveTo(32, -40, 34, -4); c.quadraticCurveTo(0, 6, -34, -4); c.closePath(); inkFill(c, k.color, 3.6, INK);
          c.fillStyle = hexA(PAL.cream, 0.95); circ(c, -16, -20, 5); c.fill(); circ(c, 4, -30, 4.4); c.fill(); circ(c, 20, -14, 4); c.fill();
          c.fillStyle = '#2A0A0E'; rr(c, -15, 2, 30, 10, 4); c.fill();
          c.fillStyle = PAL.goldL; circ(c, -7, 7, 2.8); c.fill(); circ(c, 7, 7, 2.8); c.fill();
        } else if (idx === 7) {
          c.beginPath(); c.moveTo(-38, -2); c.quadraticCurveTo(-36, -38, 0, -42); c.quadraticCurveTo(36, -38, 38, -2); c.quadraticCurveTo(0, 8, -38, -2); c.closePath(); inkFill(c, '#58C4D8', 3.6, INK);
          c.fillStyle = hexA(PAL.violetL, 0.95); circ(c, -18, -18, 5); c.fill(); circ(c, 4, -30, 4.4); c.fill(); circ(c, 20, -14, 4); c.fill();
          c.fillStyle = PAL.violetL; circ(c, -8, 8, 3); c.fill(); circ(c, 8, 8, 3); c.fill();
          c.fillStyle = PAL.goldL; c.beginPath(); c.moveTo(-8, -40); c.lineTo(-4, -52); c.lineTo(0, -44); c.lineTo(4, -52); c.lineTo(8, -40); c.closePath(); c.fill();
        } else {
          c.beginPath(); c.moveTo(-40, -4); c.quadraticCurveTo(-36, -40, 0, -44); c.quadraticCurveTo(36, -40, 40, -4); c.quadraticCurveTo(0, 6, -40, -4); c.closePath(); inkFill(c, '#D8A93E', 3.6, INK);
          c.fillStyle = hexA(PAL.violetL, 0.95); circ(c, -18, -20, 5); c.fill(); circ(c, 0, -32, 4.6); c.fill(); circ(c, 20, -18, 5); c.fill();
          c.beginPath(); c.moveTo(-12, -40); c.lineTo(-8, -56); c.lineTo(0, -44); c.lineTo(8, -56); c.lineTo(12, -40); c.closePath(); inkFill(c, PAL.goldL, 2.6, INK);
          glow(c, 0, 16, 14, PAL.gold, 0.8); c.fillStyle = PAL.goldL; starPath(c, 0, 16, 8, 3.2, 4, 0.4); c.fill();
        }
      } else {
        // 변신 폼 3종 구체
        var fm = FORMS[idx - 9];
        glow(c, 0, 0, 40, fm.color, 0.65);
        circ(c, 0, 0, 24); inkFill(c, hexA(fm.color, 0.85), 3.2, INK);
        c.fillStyle = hexA(fm.accent, 0.95); circ(c, -9, -8, 6); c.fill(); circ(c, 9, 4, 4.4); c.fill(); circ(c, 2, 14, 3.4); c.fill();
        if (idx === 9) { c.strokeStyle = PAL.cream; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(-10, 14, 0, 18); c.quadraticCurveTo(10, 14, 10, 0); c.stroke(); }
        else if (idx === 10) { c.fillStyle = PAL.emberL; c.beginPath(); c.moveTo(0, -22); c.quadraticCurveTo(10, -6, 0, 4); c.quadraticCurveTo(-10, -6, 0, -22); c.closePath(); c.fill(); }
        else { for (var b2 = 0; b2 < 3; b2++) { c.strokeStyle = hexA(PAL.poison, 0.85); c.lineWidth = 2.2; circ(c, -8 + b2 * 8, -4 + (b2 % 2) * 8, 5); c.stroke(); } }
        // 작은 왕관/표식
        c.font = '900 12px ' + SERIF; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = PAL.cream; c.fillText(fm.sign, 0, 32);
      }
      c.restore();
    }
    c.restore();
    // 테두리
    c.save(); circ(c, cx, cy, R - 2.5); ink(c, 3.5, locked ? '#5A6E5E' : PAL.gold); c.stroke();
    circ(c, cx, cy, R - 7); ink(c, 1.2, hexA(locked ? '#5A6E5E' : PAL.gold, 0.5)); c.stroke();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  초상화 — 리프 · 미르(숲의 도깨불) · 부패한 심장 · 나레이션
  // --------------------------------------------------------------------------
  function drawPortrait(c, who, x, t, size) {
    var R = size / 2;
    c.save();
    c.beginPath(); c.arc(R, R, R - 2, 0, TAU); c.clip();
    var g = c.createRadialGradient(R, R * 0.8, 8, R, R, R);
    if (who === 'mir') { g.addColorStop(0, '#2E6E52'); g.addColorStop(1, '#0A241C'); }
    else if (who === 'heart') { g.addColorStop(0, '#3A1E4A'); g.addColorStop(1, '#120A1C'); }
    else { g.addColorStop(0, '#265E48'); g.addColorStop(1, '#07160F'); }
    c.fillStyle = g; c.fillRect(0, 0, size, size);
    glow(c, R, R * 0.72, R, who === 'heart' ? PAL.violet : PAL.glow, 0.3);
    // 장식 링
    c.strokeStyle = hexA(PAL.gold, 0.55); c.lineWidth = 2; c.beginPath(); c.arc(R, R, R - 10, 0, TAU); c.stroke();
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8 + t * 0.2; c.fillStyle = hexA(PAL.lime, 0.7); circ(c, R + Math.cos(a) * (R - 16), R + Math.sin(a) * (R - 16), 2); c.fill(); }
    c.translate(R, R + size * 0.06);
    var s = size / 168;
    c.scale(s, s);
    if (who === 'lir') {
      c.save(); c.translate(-4, 6); c.scale(3.3, 3.3); drawHero(c, 0, 0, t, { face: -Math.PI / 2 + 0.4, scale: 1, form: 'none' }); c.restore();
    } else if (who === 'mir') {
      // 숲의 도깨불 미르 — 발광 날개 요정 불빛
      var fl = Math.sin(t * 2.4) * 5;
      // 날개
      c.save(); c.globalAlpha = 0.8;
      c.beginPath(); c.moveTo(-14, 4 + fl); c.quadraticCurveTo(-62, -34, -48, -2); c.quadraticCurveTo(-40, 14, -14, 8); c.closePath(); inkFill(c, hexA(PAL.aqua, 0.65), 2.6, hexA(INK, 0.5));
      c.beginPath(); c.moveTo(14, 4 + fl); c.quadraticCurveTo(62, -34, 48, -2); c.quadraticCurveTo(40, 14, 14, 8); c.closePath(); inkFill(c, hexA(PAL.aqua, 0.65), 2.6, hexA(INK, 0.5));
      c.restore();
      glow(c, 0, 2 + fl, 54, PAL.goldL, 0.7);
      circ(c, 0, 2 + fl, 24); inkFill(c, PAL.goldL, 3.2, INK);
      // 눈 · 볼
      c.fillStyle = INK; circ(c, -8, 0 + fl, 3); c.fill(); circ(c, 8, 0 + fl, 3); c.fill();
      c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); c.arc(0, 6 + fl, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      // 새싹 안테나
      c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -22 + fl); c.quadraticCurveTo(-4, -36, 2, -42 + fl); c.stroke();
      c.beginPath(); c.moveTo(2, -42 + fl); c.quadraticCurveTo(16, -48 + fl, 18, -36 + fl); c.quadraticCurveTo(8, -32 + fl, 2, -42 + fl); c.closePath(); inkFill(c, PAL.mossL, 2.2, INK);
      // 작은 버섯 갓 모자
      c.beginPath(); c.moveTo(-14, -18 + fl); c.quadraticCurveTo(-12, -34 + fl, 0, -36 + fl); c.quadraticCurveTo(12, -34 + fl, 14, -18 + fl); c.closePath(); inkFill(c, '#7CE3A1', 2.4, INK);
    } else if (who === 'heart') {
      // 부패한 고목의 심장
      var beat = 1 + 0.07 * Math.sin(t * 3.2);
      c.save(); c.scale(beat, beat);
      // 뿌리
      c.strokeStyle = hexA('#2A123A', 0.95); c.lineWidth = 8; c.lineCap = 'round';
      for (var r = 0; r < 6; r++) { var ra = -Math.PI * 0.85 + r * 0.34; c.beginPath(); c.moveTo(Math.cos(ra) * 26, Math.sin(ra) * 26 + 20); c.quadraticCurveTo(Math.cos(ra) * 56, Math.sin(ra) * 56 + 10, Math.cos(ra) * 70, Math.sin(ra) * 70 + 34); c.stroke(); }
      // 심장
      c.beginPath(); c.moveTo(0, 50); c.bezierCurveTo(-70, 4, -44, -46, 0, -18); c.bezierCurveTo(44, -46, 70, 4, 0, 50); c.closePath();
      inkFill(c, '#3A1E4E', 4, INK);
      // 균사 균열
      c.strokeStyle = hexA(PAL.violet, 0.9); c.lineWidth = 3;
      c.beginPath(); c.moveTo(-24, -6); c.quadraticCurveTo(-6, 6, -14, 28); c.stroke();
      c.beginPath(); c.moveTo(20, -12); c.quadraticCurveTo(8, 8, 22, 22); c.stroke();
      // 빛나는 눈
      glow(c, -18, 2, 16, PAL.rubyL, 0.9); glow(c, 18, 2, 16, PAL.rubyL, 0.9);
      c.fillStyle = PAL.rubyL; circ(c, -18, 2, 5.4); c.fill(); circ(c, 18, 2, 5.4); c.fill();
      c.fillStyle = INK; circ(c, -18, 2, 2.2); c.fill(); circ(c, 18, 2, 2.2); c.fill();
      // 왕관 가시
      c.fillStyle = PAL.gold; for (var k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 10 - 5, -26); c.lineTo(k * 10, -42 - Math.abs(k) * -4); c.lineTo(k * 10 + 5, -26); c.closePath(); c.fill(); }
      c.restore();
    } else {
      // narr — 발광 버섯 군락
      drawMushroom(c, -20, 54, 2.1, '#7CE3A1', PAL.cream, '#E9DFC2', PAL.glow, t, 1);
      drawMushroom(c, 28, 60, 1.6, '#58E3D8', PAL.cream, '#E9DFC2', PAL.aqua, t, 2);
      drawMushroom(c, 6, 66, 1.2, '#F2C45A', PAL.cream, '#E9DFC2', PAL.gold, t, 3);
    }
    c.restore();
    // 테두리
    c.save();
    circ(c, R, R, R - 2.5); ink(c, 4.5, who === 'heart' ? '#C084FF' : PAL.mossL); c.stroke();
    circ(c, R, R, R - 8); ink(c, 1.2, hexA(PAL.gold, 0.5)); c.stroke();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  HUD 아이콘
  // --------------------------------------------------------------------------
  function drawHpIcon(c, x, y, s, filled, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // 잎사귀 하트
    c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(-9, -1, -6, -9, 0, -4); c.bezierCurveTo(6, -9, 9, -1, 0, 6); c.closePath();
    if (filled) { c.fillStyle = col || '#FF7A6B'; c.fill(); }
    ink(c, 1.8, INK); c.stroke();
    if (filled) { c.strokeStyle = hexA('#FFFFFF', 0.55); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-3, -4); c.quadraticCurveTo(-1, 0, 0, 3); c.stroke(); }
    c.restore();
  }
  function drawStaminaIcon(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(2, -8); c.lineTo(-5, 1); c.lineTo(-1, 1); c.lineTo(-3, 8); c.lineTo(5, -2); c.lineTo(1, -2); c.closePath();
    inkFill(c, col || '#CDEBB0', 1.8, INK);
    c.restore();
  }

  var API = {
    TAU: TAU, INK: INK, FONT: FONT, SERIF: SERIF, PAL: PAL,
    ZONES: ZONES, BOSSES: BOSSES, ENEMIES: ENEMIES, ENEMY_MAP: ENEMY_MAP,
    FORMS: FORMS, FORM_MAP: FORM_MAP, UPGRADES: UPGRADES, UPGRADE_MAP: UPGRADE_MAP, UPGRADE_LINES: UPGRADE_LINES,
    CODEX: CODEX, CODEX_MAP: CODEX_MAP,
    clamp: clamp, lerp: lerp, rng: rng, hexA: hexA, rr: rr, circ: circ, ell: ell, poly: poly, ink: ink, inkFill: inkFill, starPath: starPath, glow: glow,
    drawMushroom: drawMushroom, drawTree: drawTree, drawGrassTuft: drawGrassTuft,
    drawBackground: drawBackground, drawArenaFrame: drawArenaFrame, drawTitleScene: drawTitleScene, drawZoneThumb: drawZoneThumb,
    drawHero: drawHero, drawSlash: drawSlash, drawParryBurst: drawParryBurst,
    drawEnemy: drawEnemy, drawBoss: drawBoss, drawProjectile: drawProjectile, drawHazard: drawHazard, drawSporeMote: drawSporeMote,
    drawCodexGlyph: drawCodexGlyph, drawPortrait: drawPortrait, drawHpIcon: drawHpIcon, drawStaminaIcon: drawStaminaIcon
  };
  return API;
})();
