/* ============================================================================
 *  BloomHookSprites — 블룸 후크: 비밀 정원 ULTRA 벡터 아트 모듈
 *  (#008 정원의 비밀 → 그래플링 훅 플랫포머 액션 × 탐험 메트로배니아 RPG)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 수채화 코드 아트:
 *   · 주인공 정원사 리라 — 관절 리그(밀짚모자·물뿌리개 가방·덩굴 훅) + 10종 포즈
 *   · 가시 몬스터 4종 — 가시 덩굴벌레 / 가시 꽃망울 / 가시 나방 / 가시 덩굴골렘
 *   · 최종 보스 가시 여왕 베스퍼 — 1페이즈·각성 2페이즈
 *   · 덩굴 훅 고리·밧줄, 꽃 플랫폼, 흙/이끼 지형, 꽃잎 채찍 궤적
 *   · 희귀 씨앗/꽃 12종, 할아버지의 편지 8조각, 초상화 4종
 *   · 4개 정원 구역 패럴랙스 배경(유리 온실·이끼 절벽·달빛 연못·태고의 거목)
 *
 *  POINT STUDIO 공용 에셋 — assets/code/bloom-hook-sprites.js
 *  모든 그리기 함수는 게임 전역 상태 없이 (ctx, ...) 만으로 동작한다.
 * ========================================================================== */
window.BloomHookSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';
  var GROUND_Y = 600;

  // --------------------------------------------------------------------------
  //  데이터
  // --------------------------------------------------------------------------
  var ZONES = [
    { key: 'glasshouse', name: '유리 온실', sub: '빛이 잠든 온실', boss: '가시 여왕 · 첫 번째 가시', desc: '깨진 유리 돔 아래, 잊힌 화분들이 햇빛을 기다린다.', sky: ['#fff7e6', '#def1e6', '#a9d2c2'], accent: '#f2c56b', deep: '#3d6b5c' },
    { key: 'cliffs', name: '이끼 절벽', sub: '바람이 부는 벼랑', boss: '가시 여왕 · 이끼의 맹세', desc: '바람이 부는 벼랑길. 대시를 익히면 새로운 길이 열린다.', sky: ['#eef7e4', '#c1e2d3', '#83b6a4'], accent: '#b7dc8a', deep: '#315948' },
    { key: 'pond', name: '달빛 연못', sub: '별이 잠기는 물가', boss: '가시 여왕 · 달의 가시', desc: '밤에 피는 꽃과 별빛 물결이 잠든 연못. 꽃잎 활공이 필요하다.', sky: ['#101b33', '#1e3752', '#3d6674'], accent: '#b9d8ff', deep: '#12283a' },
    { key: 'tree', name: '태고의 거목', sub: '정원의 심장', boss: '가시 여왕 · 마지막 가시', desc: '십이 년의 겨울을 품은 거목. 모든 가시의 근원이 여기 있다.', sky: ['#1f2a26', '#455b3f', '#b48a55'], accent: '#f0c46a', deep: '#24332a' }
  ];

  var ENEMIES = {
    crawler: { name: '가시 덩굴벌레', desc: '땅을 기어다니며 가시를 세운다.', color: '#8d5a74' },
    bud: { name: '가시 꽃망울', desc: '가시 씨앗을 멀리 쏘아낸다.', color: '#c06a86' },
    moth: { name: '가시 나방', desc: '공중에서 급강하한다.', color: '#7d5a8f' },
    golem: { name: '가시 덩굴골렘', desc: '이끼와 가시로 뭉친 중갑 몬스터.', color: '#5f7d67' }
  };

  var BOSS = {
    id: 'thornQueen', name: '가시 여왕 베스퍼', title: '잠든 정원의 마지막 수호자',
    desc: '정원의 심장을 지키려 스스로 가시와 하나가 된 전대 정원사. 1페이즈 가시 쏘기·가시 내려찍기·소환, 2페이즈 각성 후 가시 채찍 휩쓸기·씨앗 폭우·장미 폭풍.'
  };

  var SEEDS = [
    { id: 's01', no: 1, zone: 0, name: '유리꽃', en: 'Glassbell', color: '#8fd9d0', buff: '최대 HP +4', lore: '유리 온실의 첫 햇살을 머금어 꽃잎이 반짝이는 종 모양 꽃. 바람이 불면 작은 소리로 울린다.' },
    { id: 's02', no: 2, zone: 0, name: '금빛 수선화', en: 'Gilded Narcissus', color: '#f4c969', buff: '최대 HP +4', lore: '할아버지가 매년 봄마다 온실 한가운데에 심던 꽃. 고개를 숙이지 않고 햇빛을 똑바로 바라본다.' },
    { id: 's03', no: 3, zone: 0, name: '시계초', en: 'Clockvine', color: '#f3a1b5', buff: '최대 HP +4', lore: '꽃잎이 시곗바늘처럼 천천히 돌아가는 덩굴꽃. 정원의 시간이 멈춘 뒤로도 이 꽃만은 움직였다.' },
    { id: 's04', no: 4, zone: 1, name: '이끼별', en: 'Moss Star', color: '#b7dc8a', buff: '최대 HP +4', lore: '이끼 사이에서 별처럼 빛나는 다섯 갈래 꽃. 절벽의 밤을 혼자 밝힌다.' },
    { id: 's05', no: 5, zone: 1, name: '절벽장미', en: 'Cliffrose', color: '#e98d9b', buff: '최대 HP +4', lore: '바위 틈에서 자라나 가시 끝에 이슬을 매다는 장미. 베스퍼가 가장 좋아하던 꽃이었다.' },
    { id: 's06', no: 6, zone: 1, name: '바람난초', en: 'Windsong Orchid', color: '#b9e7e0', buff: '최대 HP +4', lore: '꽃잎이 바람개비처럼 돌며 산들바람 소리를 내는 난초. 대시를 연습하는 정원사 곁에 피어난다.' },
    { id: 's07', no: 7, zone: 2, name: '월광연꽃', en: 'Moonlotus', color: '#c9d8ff', buff: '최대 HP +4', lore: '달빛이 가장 밝은 순간에만 피는 연꽃. 수면 위에 별 하나를 비춘다.' },
    { id: 's08', no: 8, zone: 2, name: '은빛 부들', en: 'Silver Reed', color: '#dbe8f5', buff: '최대 HP +4', lore: '은빛 솜털을 풀어헤치는 부들. 밤바람을 타고 정원의 씨앗을 멀리 실어 나른다.' },
    { id: 's09', no: 9, zone: 2, name: '별물망초', en: 'Star Forget-me-not', color: '#8bc3f0', buff: '최대 HP +4', lore: '"나를 잊지 마"라는 꽃말을 가진 작은 파란 꽃. 잊힌 정원의 기억을 대신 간직해 왔다.' },
    { id: 's10', no: 10, zone: 3, name: '심장꽃', en: 'Heartbloom', color: '#f08aa6', buff: '최대 HP +4', lore: '거목의 심장 바로 곁에서 박동하듯 피었다 지는 꽃. 정원의 심장이 아직 살아 있다는 증거다.' },
    { id: 's11', no: 11, zone: 3, name: '영겁의 나무딸기', en: 'Elder Berry', color: '#b270a8', buff: '최대 HP +4', lore: '천 년의 거목에서만 열리는 검붉은 열매. 한 알이면 몇 계절을 굶어도 배가 고프지 않다.' },
    { id: 's12', no: 12, zone: 3, name: '여명의 씨앗', en: 'Dawn Seed', color: '#ffd36e', buff: '최대 HP +4', lore: '긴 겨울 끝에 처음 돋는 햇살을 닮은 씨앗. 심는 순간 다시 계절이 흐르기 시작한다.' }
  ];

  var LETTERS = [
    { id: 'L1', no: 1, zone: 0, title: '첫 번째 편지 · 덩굴은 길이 된다', hint: '유리 온실 · 높은 꽃 플랫폼 위', text: '리라에게 — 네가 이 온실의 문을 열었다면, 할아버지는 이미 정원의 심장에 닿지 못한 사람일 거다. 두려워하지 마라. 덩굴은 너를 해치지 않는다. 네가 진심으로 다가가면, 덩굴은 길이 된다.' },
    { id: 'L2', no: 2, zone: 0, title: '두 번째 편지 · 가장 아꼈던 제자', hint: '유리 온실 · 동쪽 끝 꽃 플랫폼 위', text: '정원의 심장은 꺾이지 않는다. 다만 잠들 뿐이다. 십이 년 전 긴 겨울, 나는 그 심장을 지키려던 아이를 가시로 묶고 말았다. 그 아이의 이름은 베스퍼. 내가 가장 아꼈던 제자다.' },
    { id: 'L3', no: 3, zone: 1, title: '세 번째 편지 · 바람을 타는 법', hint: '이끼 절벽 · 초입 꽃 플랫폼 위', text: '이끼 절벽을 오르며 숨이 차면 바람을 믿어라. 대시는 도망치는 기술이 아니라, 두려움을 뚫고 앞으로 나아가는 기술이다. 네 어머니도 어릴 적 이 벼랑에서 처음 바람을 탔다.' },
    { id: 'L4', no: 4, zone: 1, title: '네 번째 편지 · 갑옷 안의 꽃', hint: '이끼 절벽 · 중턱 꽃 플랫폼 위', text: '베스퍼는 가시를 미워하지 않았다. 가시가 정원을 지키는 갑옷이라고 믿었다. 하지만 갑옷이 너무 무거우면, 그 안의 꽃은 숨 쉴 수가 없다. 부디 그녀에게 꽃을 돌려주렴.' },
    { id: 'L5', no: 5, zone: 2, title: '다섯 번째 편지 · 밤에 피는 꽃', hint: '달빛 연못 · 중앙 꽃 플랫폼 위', text: '달빛 연못에는 별이 떨어진 자리가 있다. 밤에 피는 꽃들은 해를 기다리지 않는다. 저마다 자기 빛을 품고 밤을 견딘다. 리라, 너도 누군가의 해가 되려 애쓰지 않아도 된다.' },
    { id: 'L6', no: 6, zone: 2, title: '여섯 번째 편지 · 내가 틀린 선택', hint: '달빛 연못 · 동쪽 꽃 플랫폼 위', text: '정원의 심장에 닿으면 두 갈래 길이 보일 것이다. 영원히 피는 봄을 봉인하거나, 다시 돌아오는 계절을 선택하거나. 나는 오래전에 첫 번째 길을 택했다. 그 선택이 베스퍼를 가시로 만들었다.' },
    { id: 'L7', no: 7, zone: 3, title: '일곱 번째 편지 · 정원이 기다린 이름', hint: '태고의 거목 · 꼭대기 꽃 플랫폼 위', text: '거목의 뿌리는 십이 년 동안 네 이름을 불렀다. 네가 태어난 날, 어머니는 너를 심장 곁에 누이고 평화롭게 잠들었다. 너는 이 정원이 기다린 봄이다. 그러나 봄은 누군가의 소유물이 아니다.' },
    { id: 'L8', no: 8, zone: 3, title: '여덟 번째 편지 · 다시 피기 위하여', hint: '태고의 거목 · 동쪽 끝 꽃 플랫폼 위', text: '리라에게 — 마지막으로 부탁이 있다. 가시 여왕을 꺾지 말고, 그녀의 가시를 풀어 주렴. 그리고 계절이 다시 흐르게 하라. 꽃은 시들기 위해 피는 것이 아니라, 다시 피기 위해 진다. 할아버지가 너를 언제나 응원한다.' }
  ];

  var SEED_MAP = {};
  SEEDS.forEach(function (s) { SEED_MAP[s.id] = s; });
  var LETTER_MAP = {};
  LETTERS.forEach(function (l) { LETTER_MAP[l.id] = l; });

  // --------------------------------------------------------------------------
  //  헬퍼
  // --------------------------------------------------------------------------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function lg(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function rg(c, x0, y0, r0, x1, y1, r1, stops) {
    var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
  function poly(c, pts) {
    c.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i) c.lineTo(pts[i][0], pts[i][1]); else c.moveTo(pts[i][0], pts[i][1]); }
    c.closePath();
  }
  function rgba(hex, a) {
    if (!hex || hex.charAt(0) !== '#') return hex || 'rgba(255,255,255,' + a + ')';
    var h = hex.length === 4 ? hex.replace(/(.)/g, '$1$1') : hex.slice(1);
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function glow(c, x, y, r, col, a) {
    if (r <= 0) return;
    var g = rg(c, x, y, 0, x, y, r, [[0, rgba(col, a == null ? 0.6 : a)], [1, rgba(col, 0)]]);
    c.fillStyle = g; circ(c, x, y, r); c.fill();
  }
  function star(c, x, y, r1, r2, n, rot) {
    c.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = (rot || 0) + i * Math.PI / n, r = (i % 2 ? r2 : r1);
      var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath();
  }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function leaf(c, x, y, len, wid, ang, col, a) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.fillStyle = rgba(col, a == null ? 1 : a);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.45, -wid, len, 0); c.quadraticCurveTo(len * 0.45, wid, 0, 0); c.closePath(); c.fill();
    c.restore();
  }
  function flower(c, x, y, r, petals, col, center, a) {
    c.save();
    for (var i = 0; i < petals; i++) {
      var ang = (i / petals) * TAU;
      c.save(); c.translate(x + Math.cos(ang) * r * 0.55, y + Math.sin(ang) * r * 0.55); c.rotate(ang);
      c.fillStyle = rgba(col, a == null ? 1 : a);
      ell(c, 0, 0, r * 0.62, r * 0.38); c.fill();
      c.restore();
    }
    c.fillStyle = center || '#ffe38a'; circ(c, x, y, r * 0.34); c.fill();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  배경 1 — 유리 온실
  // --------------------------------------------------------------------------
  function bgGlasshouse(c, camX, t, W, H) {
    var sky = lg(c, 0, 0, 0, H, [[0, '#fff9e9'], [0.42, '#e2f2e9'], [0.75, '#b4d8c8'], [1, '#86b3a1']]);
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // 햇살
    var sx = W * 0.76, sy = 100;
    glow(c, sx, sy, 240, '#fff2b8', 0.85); glow(c, sx, sy, 72, '#fffbe6', 0.95);
    c.save(); c.globalAlpha = 0.18;
    for (var b = 0; b < 5; b++) {
      var bx = ((b * 124 - camX * 0.08) % (W + 300) + W + 300) % (W + 300) - 120;
      c.fillStyle = lg(c, bx, 0, bx - 150, H * 0.8, [[0, 'rgba(255,246,190,0.95)'], [1, 'rgba(255,246,190,0)']]);
      poly(c, [[bx, 0], [bx + 40, 0], [bx - 110, H * 0.85], [bx - 190, H * 0.85]]); c.fill();
    }
    c.restore();
    // 먼 능선
    c.fillStyle = 'rgba(145,190,168,0.55)';
    c.beginPath(); c.moveTo(0, H * 0.7);
    for (var x = 0; x <= W; x += 30) { c.lineTo(x, H * 0.62 + Math.sin((x + camX * 0.12) * 0.016) * 28 + Math.sin((x - camX * 0.07) * 0.04) * 10); }
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    // 유리 돔 아치 (패럴랙스)
    var off = (camX * 0.14) % 170;
    c.save();
    c.lineWidth = 5; c.strokeStyle = 'rgba(78,116,102,0.32)';
    for (var i = -1; i < 5; i++) {
      var ax = i * 170 - off + 30;
      c.beginPath(); c.moveTo(ax, H * 0.66); c.lineTo(ax, 190); c.quadraticCurveTo(ax + 85, 30, ax + 170, 190); c.lineTo(ax + 170, H * 0.66); c.stroke();
      c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,0.36)';
      c.beginPath(); c.moveTo(ax + 85, 78); c.lineTo(ax + 85, H * 0.66); c.stroke();
      c.beginPath(); c.moveTo(ax, 330); c.lineTo(ax + 170, 330); c.stroke();
      c.lineWidth = 5; c.strokeStyle = 'rgba(78,116,102,0.32)';
    }
    // 돔 유리에 비친 빛
    c.globalAlpha = 0.16; c.fillStyle = '#ffffff';
    for (var g = 1; g < 4; g++) {
      var gx = g * 170 - off + 30;
      poly(c, [[gx + 22, 210], [gx + 74, 120], [gx + 112, 128], [gx + 54, 300], [gx + 22, 300]]); c.fill();
    }
    c.restore();
    // 천장에 매달린 덩굴
    function hang(i, depth, col, alpha, speed) {
      var vx = ((i * 113 - camX * speed) % (W + 120) + W + 120) % (W + 120) - 60;
      var sway = Math.sin(t * 0.8 + i * 1.7) * 12;
      c.strokeStyle = rgba(col, alpha); c.lineWidth = 2 + (i % 3) * 0.7; c.beginPath();
      c.moveTo(vx, -8); c.quadraticCurveTo(vx + sway * 0.5, depth * 0.5, vx + sway, depth); c.stroke();
      for (var k = 0; k < 5; k++) {
        var ly = depth * (0.25 + k * 0.16), lx = vx + sway * (k / 5) + Math.sin(t + i + k) * 2;
        leaf(c, lx, ly, 13, 5, (k % 2 ? 0.5 : 2.6) + Math.sin(t + k) * 0.24, col, alpha + 0.08);
      }
      if (i % 3 === 0) flower(c, vx + sway, depth, 6, 5, i % 2 ? '#f3b0be' : '#f4d17a', '#fff5d0', alpha + 0.15);
    }
    for (var v = 0; v < 9; v++) hang(v, 130 + (v % 4) * 34, '#6b9a7f', 0.42, 0.28);
    // 먼 꽃밭 실루엣
    for (var f = 0; f < 16; f++) {
      var fx = ((f * 71 - camX * 0.3) % (W + 80) + W + 80) % (W + 80) - 30;
      var fy = H * 0.67 + (f % 3) * 8;
      c.strokeStyle = 'rgba(80,126,104,0.34)'; c.lineWidth = 2; c.beginPath(); c.moveTo(fx, fy + 22); c.lineTo(fx + Math.sin(t + f) * 3, fy); c.stroke();
      glow(c, fx, fy, 15, f % 2 ? '#ffe6a8' : '#f4b7c4', 0.28);
      flower(c, fx, fy, 5 + (f % 3), 5, f % 2 ? '#f6d48b' : '#eeb1bd', '#fff5d0', 0.42);
    }
    // 반짝이는 꽃가루
    for (var p = 0; p < 26; p++) {
      var px2 = ((rnd(p) * 500 + Math.sin(t * 0.3 + p) * 26 - camX * 0.18) % (W + 40) + W + 40) % (W + 40) - 20;
      var py2 = 120 + rnd(p + 50) * (H * 0.6) + Math.sin(t * 0.7 + p * 2) * 16;
      var a2 = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.8 + p));
      c.fillStyle = 'rgba(255,248,200,' + a2 + ')'; circ(c, px2, py2, 1.5 + (p % 3) * 0.7); c.fill();
    }
  }

  // --------------------------------------------------------------------------
  //  배경 2 — 이끼 절벽
  // --------------------------------------------------------------------------
  function bgCliffs(c, camX, t, W, H) {
    var sky = lg(c, 0, 0, 0, H, [[0, '#f2f9e9'], [0.38, '#cde8da'], [0.72, '#93c2b0'], [1, '#5d927e']]);
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    glow(c, W * 0.2, 110, 210, '#fff6c9', 0.75); glow(c, W * 0.2, 110, 62, '#fffdf0', 0.95);
    // 구름
    c.save();
    for (var cl = 0; cl < 4; cl++) {
      var cx = ((cl * 170 + t * (6 + cl * 2) - camX * 0.05) % (W + 200) + W + 200) % (W + 200) - 100;
      var cy = 110 + cl * 37;
      c.fillStyle = 'rgba(255,255,255,0.52)';
      for (var k = 0; k < 4; k++) { ell(c, cx + k * 24, cy + Math.sin(k * 1.8) * 6, 34 - k * 4, 13); c.fill(); }
    }
    c.restore();
    // 먼 절벽 레이어
    function ridge(yBase, amp, speed, col, sharp) {
      var off = camX * speed;
      c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
      for (var x = 0; x <= W + 20; x += 20) {
        var wx = x + off;
        var yv = yBase - Math.abs(Math.sin(wx * 0.006)) * amp - Math.sin(wx * 0.019) * amp * 0.25;
        if (sharp) yv += (Math.sin(wx * 0.05) > 0.86 ? -18 : 0);
        c.lineTo(x, yv);
      }
      c.lineTo(W + 20, H); c.closePath(); c.fill();
    }
    ridge(H * 0.56, 130, 0.08, 'rgba(154,199,181,0.6)');
    ridge(H * 0.62, 110, 0.18, 'rgba(112,164,145,0.78)');
    // 폭포
    for (var wf = 0; wf < 3; wf++) {
      var wx2 = ((wf * 190 + 40 - camX * 0.18) % (W + 240) + W + 240) % (W + 240) - 120;
      c.strokeStyle = 'rgba(240,255,252,0.55)'; c.lineWidth = 6 + wf;
      c.beginPath(); c.moveTo(wx2, H * 0.36); c.quadraticCurveTo(wx2 + 4, H * 0.52, wx2 + 2, H * 0.7); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(wx2 + 3, H * 0.37); c.lineTo(wx2 + 2, H * 0.66); c.stroke();
    }
    ridge(H * 0.7, 95, 0.32, 'rgba(77,124,106,0.88)', true);
    // 안개
    var mist = lg(c, 0, H * 0.55, 0, H * 0.8, [[0, 'rgba(255,255,255,0)'], [0.5, 'rgba(255,255,255,0.34)'], [1, 'rgba(255,255,255,0)']]);
    c.fillStyle = mist; c.fillRect(0, H * 0.55, W, H * 0.26);
    // 바람에 나는 잎
    for (var p = 0; p < 16; p++) {
      var px = ((rnd(p) * 460 + t * (28 + p * 2) - camX * 0.34) % (W + 80) + W + 80) % (W + 80) - 30;
      var py = 150 + rnd(p + 70) * H * 0.48 + Math.sin(t * 1.2 + p) * 22;
      leaf(c, px, py, 11, 4, t * 1.4 + p, p % 3 ? '#8fbf8f' : '#d6e9b6', 0.45);
    }
  }

  // --------------------------------------------------------------------------
  //  배경 3 — 달빛 연못
  // --------------------------------------------------------------------------
  function bgPond(c, camX, t, W, H) {
    var sky = lg(c, 0, 0, 0, H, [[0, '#0e1930'], [0.36, '#1c3450'], [0.62, '#30566c'], [0.8, '#3d6674'], [1, '#12283a']]);
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // 별
    for (var s = 0; s < 54; s++) {
      var sx = rnd(s) * W, sy = 30 + rnd(s + 100) * H * 0.44;
      var tw = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + rnd(s) * 2) + s));
      c.fillStyle = 'rgba(232,242,255,' + (tw * 0.8) + ')'; circ(c, sx, sy, 0.9 + rnd(s + 7) * 1.2); c.fill();
    }
    // 달
    var mx = W * 0.72 - (camX * 0.03) % 20, my = 132;
    glow(c, mx, my, 150, '#cfe2ff', 0.45); glow(c, mx, my, 76, '#fff6d6', 0.42);
    c.fillStyle = '#fbf4d9'; circ(c, mx, my, 42); c.fill();
    c.fillStyle = 'rgba(212,196,160,0.35)'; circ(c, mx - 12, my - 8, 8); c.fill(); circ(c, mx + 15, my + 12, 5); c.fill(); circ(c, mx + 5, my - 18, 3.6); c.fill();
    // 먼 버드나무 숲
    c.fillStyle = 'rgba(13,35,48,0.82)';
    for (var i = 0; i < 9; i++) {
      var tx = ((i * 73 - camX * 0.12) % (W + 160) + W + 160) % (W + 160) - 70;
      c.beginPath(); c.moveTo(tx - 26, H * 0.63); c.quadraticCurveTo(tx - 10, H * 0.44, tx, H * 0.42); c.quadraticCurveTo(tx + 12, H * 0.46, tx + 28, H * 0.63); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(13,35,48,0.7)'; c.lineWidth = 2;
      for (var b = 0; b < 4; b++) { c.beginPath(); c.moveTo(tx, H * 0.44); c.quadraticCurveTo(tx + (b - 1.5) * 18, H * 0.52, tx + (b - 1.5) * 24 + Math.sin(t + i + b) * 4, H * 0.62); c.stroke(); }
    }
    // 수면
    var waterY = H * 0.66;
    c.fillStyle = lg(c, 0, waterY, 0, H, [[0, 'rgba(87,142,156,0.88)'], [0.5, 'rgba(28,62,80,0.95)'], [1, 'rgba(10,24,38,1)']]);
    c.fillRect(0, waterY, W, H - waterY);
    // 달 반사광
    for (var r = 0; r < 10; r++) {
      var ry = waterY + 10 + r * 14;
      var rw = 54 - r * 3.6 + Math.sin(t * 1.3 + r) * 10;
      c.strokeStyle = 'rgba(255,246,208,' + (0.34 - r * 0.026) + ')'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(mx - rw, ry); c.lineTo(mx + rw, ry); c.stroke();
    }
    // 수련잎과 물결
    for (var lp = 0; lp < 8; lp++) {
      var lx = ((lp * 67 - camX * 0.24) % (W + 80) + W + 80) % (W + 80) - 40;
      var ly = waterY + 22 + (lp % 3) * 28 + Math.sin(t + lp) * 2;
      c.fillStyle = 'rgba(29,72,76,0.8)'; ell(c, lx, ly, 18, 4.5); c.fill();
      c.fillStyle = 'rgba(160,220,215,0.3)'; ell(c, lx - 4, ly - 1, 9, 1.4); c.fill();
      if (lp % 3 === 0) flower(c, lx + 6, ly - 5, 6, 6, '#d7dcff', '#fff6c8', 0.8);
    }
    // 반딧불
    for (var f = 0; f < 18; f++) {
      var fx = ((rnd(f) * 460 - camX * 0.4 + Math.sin(t * 0.4 + f) * 40) % (W + 60) + W + 60) % (W + 60) - 20;
      var fy = 180 + rnd(f + 20) * H * 0.48 + Math.sin(t * 0.9 + f * 1.7) * 18;
      var fa = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + f));
      glow(c, fx, fy, 11, '#e8ffb5', fa); c.fillStyle = 'rgba(248,255,205,' + (fa + 0.2) + ')'; circ(c, fx, fy, 1.7); c.fill();
    }
  }

  // --------------------------------------------------------------------------
  //  배경 4 — 태고의 거목
  // --------------------------------------------------------------------------
  function bgTree(c, camX, t, W, H) {
    var sky = lg(c, 0, 0, 0, H, [[0, '#17231f'], [0.3, '#354a39'], [0.55, '#7f7f4f'], [0.68, '#d3a761'], [0.82, '#4a5a3e'], [1, '#1c2a22']]);
    c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // 지평선의 여명
    glow(c, W * 0.56, H * 0.6, 210, '#ffd483', 0.55);
    // 거대한 줄기 실루엣 (원경)
    function trunk(x, w, col, speed, top) {
      var tx = x - (camX * speed) % 260;
      c.fillStyle = col;
      c.beginPath(); c.moveTo(tx - w * 0.7, H);
      c.quadraticCurveTo(tx - w * 0.42, H * 0.5, tx - w * 0.26, top);
      c.lineTo(tx + w * 0.26, top);
      c.quadraticCurveTo(tx + w * 0.42, H * 0.5, tx + w * 0.7, H);
      c.closePath(); c.fill();
      // 뿌리 아치
      c.beginPath(); c.moveTo(tx - w * 1.3, H); c.quadraticCurveTo(tx - w * 0.7, H * 0.86, tx - w * 0.5, H * 0.74); c.quadraticCurveTo(tx - w * 0.2, H * 0.92, tx, H); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.13)';
      for (var k = 0; k < 4; k++) {
        c.beginPath(); c.moveTo(tx - w * 0.16 + k * w * 0.1, H * 0.3); c.quadraticCurveTo(tx - w * 0.2 + k * w * 0.12, H * 0.6, tx - w * 0.3 + k * w * 0.19, H * 0.95); c.lineTo(tx - w * 0.26 + k * w * 0.19, H * 0.95); c.quadraticCurveTo(tx - w * 0.13 + k * w * 0.11, H * 0.6, tx - w * 0.1 + k * w * 0.1, H * 0.3); c.closePath(); c.fill();
      }
    }
    trunk(70, 78, 'rgba(29,45,38,0.78)', 0.08, -20);
    trunk(300, 100, 'rgba(24,40,34,0.9)', 0.15, -30);
    // 후광 같은 잎사귀 덩어리
    for (var i = 0; i < 14; i++) {
      var lx = ((i * 59 - camX * 0.1) % (W + 100) + W + 100) % (W + 100) - 50;
      var ly = 30 + (i % 4) * 30 + Math.sin(t * 0.4 + i) * 6;
      c.fillStyle = 'rgba(38,62,44,0.5)'; ell(c, lx, ly, 48, 26); c.fill();
      c.fillStyle = 'rgba(86,116,64,0.32)'; ell(c, lx - 12, ly - 6, 26, 12); c.fill();
    }
    // 황금 빛줄기
    c.save(); c.globalAlpha = 0.16 + Math.sin(t * 0.5) * 0.03;
    for (var b = 0; b < 6; b++) {
      var bx = ((b * 110 - camX * 0.12) % (W + 300) + W + 300) % (W + 300) - 120;
      c.fillStyle = lg(c, bx, 0, bx - 120, H * 0.8, [[0, 'rgba(255,228,150,0.95)'], [1, 'rgba(255,228,150,0)']]);
      poly(c, [[bx, 40], [bx + 46, 40], [bx - 130, H * 0.82], [bx - 210, H * 0.82]]); c.fill();
    }
    c.restore();
    // 룬 같은 빛무리
    for (var r = 0; r < 12; r++) {
      var rx = ((rnd(r + 3) * 450 - camX * 0.25) % (W + 40) + W + 40) % (W + 40) - 20;
      var ry = 170 + rnd(r + 30) * H * 0.42 + Math.sin(t * 0.8 + r) * 14;
      glow(c, rx, ry, 13, r % 3 ? '#ffdf99' : '#c8ffb9', 0.35 + 0.18 * Math.sin(t + r));
    }
    // 떠도는 나뭇잎
    for (var p = 0; p < 22; p++) {
      var px = ((rnd(p + 10) * 500 + Math.sin(t * 0.4 + p) * 30 - camX * 0.36) % (W + 60) + W + 60) % (W + 60) - 30;
      var py = 120 + rnd(p + 60) * H * 0.5 + Math.sin(t * 0.9 + p * 2) * 18;
      leaf(c, px, py, 10, 4, t * 0.8 + p, p % 3 ? '#d5b56a' : '#99b56a', 0.55);
    }
  }

  function drawZoneBackground(c, zone, camX, t, W, H) {
    W = W || 390; H = H || 800;
    c.save();
    if (zone === 1) bgCliffs(c, camX, t, W, H);
    else if (zone === 2) bgPond(c, camX, t, W, H);
    else if (zone === 3) bgTree(c, camX, t, W, H);
    else bgGlasshouse(c, camX, t, W, H);
    // 공통 비네트
    c.fillStyle = rg(c, W / 2, H * 0.45, W * 0.3, W / 2, H * 0.45, W * 0.92, [[0, 'rgba(0,0,0,0)'], [1, zone === 2 || zone === 3 ? 'rgba(4,10,12,0.42)' : 'rgba(20,45,35,0.2)']]);
    c.fillRect(0, 0, W, H);
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  지형 · 꽃 플랫폼 · 덩굴 고리 · 밧줄
  // --------------------------------------------------------------------------
  function drawGround(c, zone, x, y, w, opts) {
    opts = opts || {};
    var t = opts.t || 0;
    var pal = [
      { body: '#7d9d88', body2: '#5f806d', top: '#7fb88d', top2: '#a9d6ad', edge: '#d7ecdc', peb: '#93ad9c' },
      { body: '#5b7b5f', body2: '#405d4b', top: '#84b782', top2: '#b3d9a6', edge: '#dceccf', peb: '#78927a' },
      { body: '#2c4a53', body2: '#1c343e', top: '#5fa69b', top2: '#91d3c3', edge: '#c3ece2', peb: '#3f626b' },
      { body: '#57483a', body2: '#3b3027', top: '#7f985c', top2: '#b5c77e', edge: '#e3cc91', peb: '#6c5a47' }
    ][zone] || {};
    c.save();
    // 본체
    c.fillStyle = lg(c, 0, y, 0, y + 180, [[0, pal.body], [0.5, pal.body2], [1, '#18241e']]);
    rr(c, x, y, w, 240, 10); c.fill();
    // 아래 어두운 그라데이션
    c.fillStyle = lg(c, 0, y + 20, 0, y + 180, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.36)']]);
    c.fillRect(x, y + 20, w, 180);
    // 윗면 이끼/흙
    c.fillStyle = lg(c, 0, y - 2, 0, y + 16, [[0, pal.top2], [0.55, pal.top], [1, pal.top]]);
    c.beginPath(); c.moveTo(x - 2, y + 14);
    for (var i = 0; i <= w + 8; i += 18) {
      var yy = y + Math.sin((x + i) * 0.09) * 2 + Math.sin((x + i) * 0.03 + 1.2) * 1.8;
      c.lineTo(x + i - 2, yy);
    }
    c.lineTo(x + w + 2, y + 14); c.closePath(); c.fill();
    // 하이라이트 선
    c.strokeStyle = rgba(pal.edge, 0.7); c.lineWidth = 2; c.beginPath();
    for (var j = 0; j <= w; j += 14) {
      var hy = y + Math.sin((x + j) * 0.09) * 2 + Math.sin((x + j) * 0.03 + 1.2) * 1.8;
      if (j === 0) c.moveTo(x + j, hy); else c.lineTo(x + j, hy);
    }
    c.stroke();
    // 자갈 · 뿌리 텍스처
    for (var k = 0; k < Math.ceil(w / 46); k++) {
      var rx = x + 16 + rnd(k + zone * 17) * Math.max(10, w - 24);
      var ry = y + 30 + rnd(k + 50 + zone * 9) * 100;
      c.fillStyle = rgba(pal.peb, 0.5); ell(c, rx, ry, 9 + rnd(k) * 10, 3 + rnd(k + 3) * 3, rnd(k) * 0.5 - 0.25); c.fill();
      c.strokeStyle = rgba(pal.body2, 0.55); c.lineWidth = 1.5;
      if (k % 2 === 0) { c.beginPath(); c.moveTo(rx, y + 16); c.quadraticCurveTo(rx + 6, y + 44, rx - 5, y + 72); c.stroke(); }
    }
    // 작은 꽃 · 새싹
    for (var m = 0; m < Math.ceil(w / 78); m++) {
      var fx = x + 18 + rnd(m + 80 + zone * 3) * Math.max(10, w - 30);
      var fy = y - 3;
      var sway = Math.sin(t * 1.2 + fx * 0.03) * 2;
      c.strokeStyle = zone === 2 ? 'rgba(150,215,200,0.6)' : 'rgba(90,135,95,0.75)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(fx, fy); c.quadraticCurveTo(fx + sway, fy - 8, fx + sway * 2, fy - 14); c.stroke();
      leaf(c, fx + sway, fy - 8, 8, 3, zone === 2 ? 0.4 : -0.6, zone === 2 ? '#7cc5b6' : '#7cb07e', 0.8);
      if (m % 2 === 0) {
        var flc = zone === 2 ? '#cfe0ff' : zone === 3 ? '#f0c46a' : (m % 4 === 0 ? '#f5b7c2' : '#f7d88f');
        flower(c, fx + sway * 2, fy - 14, 4.5, 5, flc, '#fff4c4', 0.9);
      }
    }
    c.restore();
  }

  function drawFlowerPlatform(c, x, y, w, opts) {
    opts = opts || {};
    var t = opts.t || 0, zone = opts.zone || 0;
    var cols = [
      { wood: '#7a9a78', dark: '#54705e', moss: '#86bf8d', flower: ['#f4c26b', '#f0a6b6', '#fff0c2'] },
      { wood: '#6f8b65', dark: '#48624d', moss: '#95c683', flower: ['#f3a3b1', '#f7d27d', '#e3f1bc'] },
      { wood: '#3e646b', dark: '#27464f', moss: '#65ada6', flower: ['#c7d5ff', '#e8ecff', '#9bd8ce'] },
      { wood: '#766150', dark: '#4f4034', moss: '#8aa45e', flower: ['#f2c76d', '#e8a77b', '#f6e0a3'] }
    ][zone] || {};
    c.save();
    // 그림자
    c.fillStyle = 'rgba(0,0,0,0.18)'; ell(c, x + w / 2, y + 15, w * 0.46, 8); c.fill();
    // 나무 몸통
    c.fillStyle = lg(c, 0, y, 0, y + 18, [[0, cols.wood], [1, cols.dark]]);
    rr(c, x, y, w, 17, 8); c.fill();
    // 이끼 윗면
    c.fillStyle = cols.moss;
    c.beginPath(); c.moveTo(x - 2, y + 8);
    c.quadraticCurveTo(x + 4, y - 4, x + 16, y - 1);
    for (var i = 0; i < w; i += 22) {
      var yy = y - 2 + Math.sin((x + i) * 0.08 + t * 0.6) * 2;
      c.lineTo(x + i + 11, yy);
      c.lineTo(x + i + 22, y + 1);
    }
    c.lineTo(x + w + 2, y + 8); c.closePath(); c.fill();
    // 나뭇결
    c.strokeStyle = rgba(cols.dark, 0.55); c.lineWidth = 1.4;
    for (var l = 0; l < 3; l++) { var lx = x + 14 + l * (w - 28) / 2; c.beginPath(); c.moveTo(lx, y + 6); c.quadraticCurveTo(lx + 8, y + 9, lx + 16, y + 4); c.stroke(); }
    // 아래로 늘어진 덩굴
    for (var v = 0; v < Math.max(1, Math.round(w / 42)); v++) {
      var vx = x + 14 + v * 38 + (v % 2) * 5, len = 14 + (v % 3) * 7;
      var sw = Math.sin(t * 0.9 + v + x * 0.01) * 4;
      c.strokeStyle = rgba(cols.dark, 0.7); c.lineWidth = 2; c.beginPath(); c.moveTo(vx, y + 15); c.quadraticCurveTo(vx + sw, y + 15 + len * 0.6, vx + sw * 1.4, y + 15 + len); c.stroke();
      leaf(c, vx + sw * 1.2, y + 14 + len, 8, 3, 1.8 + sw * 0.04, cols.moss, 0.85);
    }
    // 꽃 장식
    for (var f = 0; f < Math.max(1, Math.round(w / 54)); f++) {
      var fx = x + 16 + f * 52 + (f % 2) * 9;
      var fc = cols.flower[f % cols.flower.length];
      flower(c, fx, y - 4 + Math.sin(t * 1.3 + f) * 1, 5.2, 5, fc, '#fff4c9', 0.95);
      leaf(c, fx - 6, y - 2, 8, 3, -0.5, cols.moss, 0.9);
    }
    c.restore();
  }

  function drawAnchor(c, x, y, opts) {
    opts = opts || {};
    var t = opts.t || 0, inRange = opts.inRange, attached = opts.attached;
    c.save();
    var pulse = 0.5 + 0.5 * Math.sin(t * 3 + x * 0.02);
    glow(c, x, y, attached ? 46 : 30 + pulse * 8, attached ? '#d8ffb1' : '#fff1a8', attached ? 0.75 : 0.45);
    // 덩굴 고리
    c.strokeStyle = attached ? '#e6ffc4' : '#8cba7a'; c.lineWidth = attached ? 4 : 3;
    c.beginPath(); c.arc(x, y + 4, 14, Math.PI * 0.15, Math.PI * 0.85 + 0.0); c.stroke();
    c.strokeStyle = 'rgba(230,255,200,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y + 4, 14, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
    // 잎사귀
    leaf(c, x - 12, y - 2, 13, 4.5, -0.7 + Math.sin(t * 1.5 + x) * 0.1, '#7fb37d', 0.95);
    leaf(c, x + 12, y - 2, 13, 4.5, Math.PI + 0.7 - Math.sin(t * 1.5 + x) * 0.1, '#7fb37d', 0.95);
    // 빛나는 꽃봉오리
    c.fillStyle = attached ? '#f0ffc4' : '#ffe58a';
    ell(c, x, y - 5, 7.5 + pulse * 1.2, 10 + pulse * 1.4); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.72)'; ell(c, x - 2, y - 8, 2.2, 3.6); c.fill();
    c.strokeStyle = '#6f9c65'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x, y - 20); c.stroke();
    // 사거리 표시는 게임에서 링으로
    if (inRange) {
      c.strokeStyle = 'rgba(255,240,160,' + (0.35 + pulse * 0.35) + ')'; c.lineWidth = 1.5;
      c.setLineDash([4, 5]); c.beginPath(); c.arc(x, y, 24 + pulse * 2, 0, TAU); c.stroke(); c.setLineDash([]);
    }
    c.restore();
  }

  function drawHookRope(c, x1, y1, x2, y2, opts) {
    opts = opts || {};
    var t = opts.t || 0;
    c.save();
    var dx = x2 - x1, dy = y2 - y1, dist = Math.hypot(dx, dy) || 1;
    var nx = -dy / dist, ny = dx / dist;
    var sag = opts.slack ? Math.min(20, opts.slack) : 4;
    var mx = (x1 + x2) / 2 + nx * sag, my = (y1 + y2) / 2 + ny * sag + 3;
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(40,70,45,0.55)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
    c.strokeStyle = '#93c07a'; c.lineWidth = 3.6; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
    c.strokeStyle = 'rgba(235,255,196,0.8)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
    // 밧줄에 달린 작은 잎
    var n = Math.max(2, Math.floor(dist / 34));
    for (var i = 1; i < n; i++) {
      var u = i / n, iu = 1 - u;
      var px = iu * iu * x1 + 2 * iu * u * mx + u * u * x2;
      var py = iu * iu * y1 + 2 * iu * u * my + u * u * y2;
      leaf(c, px, py, 9, 3.4, Math.atan2(dy, dx) + (i % 2 ? 1.0 : -1.0) + Math.sin(t * 3 + i) * 0.2, i % 2 ? '#a7d58c' : '#7fb37d', 0.95);
    }
    c.restore();
  }

  function drawWhipArc(c, x, y, facing, progress, t) {
    c.save(); c.translate(x, y); c.scale(facing, 1);
    var p = clamp(progress, 0, 1);
    var a = 1 - p * 0.85;
    c.globalAlpha = a; c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,246,190,0.6)'; c.lineWidth = 10 - p * 4;
    c.beginPath(); c.arc(10, 0, 62 + p * 8, -1.15 + p * 0.7, 0.7 + p * 0.7); c.stroke();
    c.strokeStyle = '#8fce86'; c.lineWidth = 4.2;
    c.beginPath(); c.arc(10, 0, 64 + p * 8, -1.1 + p * 0.7, 0.65 + p * 0.7); c.stroke();
    c.strokeStyle = 'rgba(232,255,190,0.9)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(10, 0, 64 + p * 8, -1.1 + p * 0.7, 0.65 + p * 0.7); c.stroke();
    for (var i = 0; i < 5; i++) {
      var ang = -0.95 + p * 0.7 + i * 0.36;
      var rx = 10 + Math.cos(ang) * (66 + p * 8), ry = Math.sin(ang) * (66 + p * 8);
      leaf(c, rx, ry, 11, 4, ang + 1.2, i % 2 ? '#c4ea9c' : '#94cf88', a);
      if (i % 2 === 0) flower(c, rx + Math.cos(ang) * 4, ry + Math.sin(ang) * 4, 4, 5, '#ffe6a0', '#fff8dc', a * 0.95);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  주인공 정원사 리라
  // --------------------------------------------------------------------------
  function drawHero(c, x, y, opts) {
    opts = opts || {};
    var pose = opts.pose || 'idle', facing = opts.facing || 1, t = opts.t || 0, flash = opts.flash || 0;
    var run = pose === 'run', jump = pose === 'jump', fall = pose === 'fall', swing = pose === 'swing', attack = pose === 'attack', dash = pose === 'dash', glide = pose === 'glide', hurt = pose === 'hurt';
    var stride = Math.sin(t * 15) * 8;
    var bob = run ? Math.abs(Math.sin(t * 15)) * 2.4 : Math.sin(t * 3) * 1.2;
    c.save();
    c.translate(x, y);
    if (dash) c.scale(facing * 1.06, 0.95);
    else c.scale(facing, 1);
    if (swing) {
      c.translate(0, -28); c.rotate(opts.tilt || 0); c.translate(0, 28);
    } else if (hurt) { c.rotate(-0.16); }
    else if (attack) { c.rotate(0.05); }
    // 발밑 그림자
    c.fillStyle = 'rgba(0,0,0,0.18)'; ell(c, 0, 1, 15, 4); c.fill();
    // gliding 꽃잎 날개
    if (glide) {
      c.save(); c.globalAlpha = 0.85;
      for (var w = -1; w <= 1; w += 2) {
        for (var k = 0; k < 3; k++) {
          c.save(); c.translate(w * (12 + k * 9), -34 + k * 7); c.rotate(w * (0.5 + k * 0.2) + Math.sin(t * 8 + k) * 0.1);
          c.fillStyle = k % 2 ? 'rgba(255,220,235,0.8)' : 'rgba(203,244,212,0.8)';
          ell(c, w * 11, 0, 15, 6); c.fill(); c.restore();
        }
      }
      c.restore();
    }
    if (dash) {
      c.strokeStyle = 'rgba(197,246,215,0.7)'; c.lineWidth = 2.5;
      for (var d = 0; d < 3; d++) { c.beginPath(); c.moveTo(-22 - d * 7, -18 - d * 7); c.lineTo(-42 - d * 9, -18 - d * 7); c.stroke(); }
    }
    // ── 다리
    var legA, legB;
    if (run) { legA = stride; legB = -stride; }
    else if (jump) { legA = -5; legB = 6; }
    else if (fall || glide) { legA = -6; legB = 7; }
    else if (swing) { legA = -4; legB = 6; }
    else if (dash) { legA = -8; legB = 8; }
    else { legA = -2; legB = 2; }
    c.strokeStyle = '#f0c9a8'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-4, -20 + bob * 0.3); c.lineTo(-5 + legA, -6); c.stroke();
    c.beginPath(); c.moveTo(4, -20 + bob * 0.3); c.lineTo(5 + legB, -6); c.stroke();
    // ── 부츠
    c.fillStyle = '#6b4a32';
    rr(c, -11 + legA, -8, 12, 8, 3); c.fill();
    rr(c, 0 + legB, -8, 13, 8, 3); c.fill();
    c.fillStyle = '#8f6a4a'; rr(c, -10 + legA, -8, 10, 3, 1.5); c.fill(); rr(c, 1 + legB, -8, 11, 3, 1.5); c.fill();
    // ── 뒤쪽 팔 (스윙/공격 아닐 때)
    var armSwing = run ? -stride * 0.8 : 0;
    c.strokeStyle = '#f0c9a8'; c.lineWidth = 5.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-6, -42 + bob); c.lineTo(-11 + armSwing, -29 + bob); c.stroke();
    // ── 멜빵 바지 몸통
    c.fillStyle = lg(c, -12, -44, 14, -18, [[0, '#4b9b8b'], [1, '#2f6e69']]);
    c.beginPath(); c.moveTo(-10, -25 + bob); c.quadraticCurveTo(-14, -41 + bob, -7, -44 + bob); c.lineTo(8, -44 + bob); c.quadraticCurveTo(14, -40 + bob, 11, -24 + bob); c.quadraticCurveTo(0, -19 + bob, -10, -25 + bob); c.closePath(); c.fill();
    // 셔츠 소매
    c.fillStyle = '#fff2d8';
    c.beginPath(); c.moveTo(-8, -46 + bob); c.quadraticCurveTo(0, -51 + bob, 9, -45 + bob); c.lineTo(8, -36 + bob); c.lineTo(-8, -36 + bob); c.closePath(); c.fill();
    // 멜빵 끈
    c.strokeStyle = '#2f6e69'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-6, -45 + bob); c.lineTo(-3, -33 + bob); c.stroke();
    c.beginPath(); c.moveTo(6, -45 + bob); c.lineTo(4, -33 + bob); c.stroke();
    c.fillStyle = '#f4c969'; circ(c, -3, -33 + bob, 2); c.fill(); circ(c, 4, -33 + bob, 2); c.fill();
    // 벨트 · 훅 고리
    c.strokeStyle = '#6b4a32'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, -27 + bob); c.lineTo(10, -26 + bob); c.stroke();
    c.strokeStyle = '#b2d98f'; c.lineWidth = 2.2; c.beginPath(); c.arc(-10, -24 + bob, 5, 0, TAU); c.stroke();
    glow(c, -10, -24 + bob, 8, '#fff0a0', 0.5); c.fillStyle = '#ffe89a'; circ(c, -10, -24 + bob, 2.3); c.fill();
    // 물뿌리개 가방 (오른쪽 허리 뒤)
    c.fillStyle = '#d69a5a'; rr(c, 8, -30 + bob, 10, 12, 3); c.fill();
    c.strokeStyle = '#8b5d34'; c.lineWidth = 2; c.beginPath(); c.arc(13, -30 + bob, 5, Math.PI, TAU); c.stroke();
    c.fillStyle = '#f5dca9'; rr(c, 9, -27 + bob, 8, 2, 1); c.fill();
    // ── 리프 케이프 (뒤로 펄럭)
    var cape = run || jump || dash ? 0.45 : 0.22;
    c.save(); c.translate(-7, -43 + bob); c.rotate(-0.25 - Math.sin(t * 8) * 0.08 - (dash ? 0.45 : 0));
    c.fillStyle = lg(c, 0, 0, -18, 24, [[0, '#7fb884'], [1, '#4b8062']]);
    c.beginPath(); c.moveTo(2, 0); c.quadraticCurveTo(-16, 2, -23, 18 + cape * 8); c.quadraticCurveTo(-12, 22 + cape * 6, -3, 13); c.quadraticCurveTo(3, 8, 2, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(225,255,205,0.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-2, 3); c.quadraticCurveTo(-12, 10, -18, 20); c.stroke();
    c.restore();
    // ── 앞쪽 팔
    var armTo = opts.aim || null;
    c.strokeStyle = '#f0c9a8'; c.lineWidth = 5.6;
    if (swing || opts.hooked) {
      // 훅을 잡은 팔을 고리 쪽으로 뻗음
      c.beginPath(); c.moveTo(5, -42 + bob); c.lineTo(19, -50 + bob); c.stroke();
      c.fillStyle = '#f0c9a8'; circ(c, 21, -51 + bob, 3.4); c.fill();
      c.strokeStyle = '#7fb37d'; c.lineWidth = 2; c.beginPath(); c.arc(24, -53 + bob, 4, 0, TAU); c.stroke();
    } else if (attack) {
      c.beginPath(); c.moveTo(5, -41 + bob); c.lineTo(22, -34 + bob); c.stroke();
      c.fillStyle = '#f0c9a8'; circ(c, 24, -33 + bob, 3.4); c.fill();
      c.strokeStyle = '#9fd58f'; c.lineWidth = 3; c.beginPath(); c.moveTo(23, -33 + bob); c.quadraticCurveTo(36, -40 + bob, 46, -30 + bob); c.stroke();
    } else if (glide) {
      c.beginPath(); c.moveTo(5, -42 + bob); c.lineTo(22, -44 + bob); c.stroke();
      c.beginPath(); c.moveTo(-5, -42 + bob); c.lineTo(-22, -44 + bob); c.stroke();
    } else {
      c.beginPath(); c.moveTo(5, -42 + bob); c.lineTo(10 + armSwing * 0.7, -29 + bob); c.stroke();
    }
    c.fillStyle = '#f0c9a8'; circ(c, 10 + armSwing * 0.7, -28 + bob, 3); c.fill();
    // ── 머리 · 얼굴
    var headY = -55 + bob;
    c.fillStyle = '#b85f3e';
    c.beginPath(); c.arc(0, headY + 1, 11.4, Math.PI * 0.95, Math.PI * 2.05); c.fill();
    // 머리카락 옆머리
    c.fillStyle = '#b85f3e'; c.beginPath(); c.moveTo(-11, headY + 1); c.quadraticCurveTo(-15, headY + 13, -8, headY + 15); c.quadraticCurveTo(-8, headY + 7, -5, headY + 3); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(11, headY + 1); c.quadraticCurveTo(15, headY + 12, 9, headY + 14); c.quadraticCurveTo(8, headY + 7, 5, headY + 3); c.closePath(); c.fill();
    c.fillStyle = '#f6d8ba'; circ(c, 0, headY + 2, 9.4); c.fill();
    // 눈
    if (hurt) {
      c.strokeStyle = '#4a3328'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(-6, headY + 1); c.lineTo(-2, headY + 4); c.moveTo(-2, headY + 1); c.lineTo(-6, headY + 4); c.stroke();
      c.beginPath(); c.moveTo(3, headY + 1); c.lineTo(7, headY + 4); c.moveTo(7, headY + 1); c.lineTo(3, headY + 4); c.stroke();
    } else {
      c.fillStyle = '#3f2a22'; ell(c, -4.2, headY + 2.4, 1.6, 2.1); c.fill(); ell(c, 4.2, headY + 2.4, 1.6, 2.1); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, -4.7, headY + 1.6, 0.55); c.fill(); circ(c, 3.7, headY + 1.6, 0.55); c.fill();
    }
    // 볼 · 입
    c.fillStyle = 'rgba(240,150,140,0.45)'; circ(c, -6, headY + 6.5, 2.2); c.fill(); circ(c, 6.4, headY + 6.5, 2.2); c.fill();
    c.strokeStyle = '#8d5346'; c.lineWidth = 1.3; c.beginPath(); c.arc(0, headY + 6, 2.8, 0.15, Math.PI - 0.15); c.stroke();
    // ── 밀짚모자
    c.fillStyle = '#e4c57d'; ell(c, 0, headY - 7, 19, 5.4, -0.06); c.fill();
    c.fillStyle = '#f2d99e'; ell(c, 0, headY - 8, 18, 4.4, -0.06); c.fill();
    c.fillStyle = '#d8b56c'; c.beginPath(); c.moveTo(-11, headY - 8); c.quadraticCurveTo(-10, headY - 20, 0, headY - 21); c.quadraticCurveTo(11, headY - 20, 11, headY - 8); c.quadraticCurveTo(0, headY - 5, -11, headY - 8); c.closePath(); c.fill();
    c.fillStyle = '#f4dfa8'; c.beginPath(); c.moveTo(-10, headY - 10); c.quadraticCurveTo(-8, headY - 19, 0, headY - 20); c.quadraticCurveTo(6, headY - 18, 8, headY - 11); c.quadraticCurveTo(0, headY - 8, -10, headY - 10); c.closePath(); c.fill();
    c.strokeStyle = '#5c8f6a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10.5, headY - 10); c.quadraticCurveTo(0, headY - 6.5, 10.5, headY - 10); c.stroke();
    c.strokeStyle = '#fff0b8'; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(-14, headY - 7.5); c.quadraticCurveTo(0, headY - 4, 14, headY - 7.5); c.stroke(); c.setLineDash([]);
    // 모자 위 꽃
    flower(c, 9, headY - 12, 5.4, 5, '#f4a6b8', '#ffe58f', 1);
    leaf(c, 5, headY - 10, 8, 3.2, -0.6, '#6e9d6e', 0.95);
    // 피격 플래시
    if (flash > 0) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,255,255,' + clamp(flash, 0, 1) * 0.6 + ')'; c.fillRect(-25, -75, 50, 80); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  가시 몬스터 4종 (x,y = 몸통 중심)
  // --------------------------------------------------------------------------
  function drawEnemy(c, type, x, y, opts) {
    opts = opts || {};
    var t = opts.t || 0, facing = opts.facing || 1, state = opts.state || 'idle', wind = opts.windup01 || 0, flash = opts.flash || 0;
    c.save(); c.translate(x, y); c.scale(facing, 1);
    var shake = state === 'windup' ? Math.sin(t * 48) * (1.2 + wind * 2) : 0;
    c.translate(shake, 0);
    if (state === 'windup') { glow(c, 0, 0, 34 + wind * 10, '#ff8aa0', 0.25 + wind * 0.35); }
    if (type === 'crawler') {
      // 발밑 그림자
      c.fillStyle = 'rgba(0,0,0,0.16)'; ell(c, 0, 16, 24, 4); c.fill();
      // 몸통 마디
      for (var i = 0; i < 4; i++) {
        var mx = -21 + i * 11, my = Math.sin(t * 6 + i * 1.2) * 2.4;
        c.fillStyle = i % 2 ? '#a86a86' : '#8d5674';
        circ(c, mx, my + 1, 8.2 - i * 0.7); c.fill();
        c.fillStyle = 'rgba(255,220,235,0.28)'; circ(c, mx - 2, my - 2, 3.2 - i * 0.3); c.fill();
      }
      // 등 가시
      c.fillStyle = '#5f3650';
      for (var k = 0; k < 4; k++) { poly(c, [[-17 + k * 10, -4], [-13 + k * 10, -14 - (k % 2) * 3], [-8 + k * 10, -3]]); c.fill(); }
      // 꼬리 장미봉오리
      c.fillStyle = '#d47494'; ell(c, -27, -2, 6.5, 8, -0.4); c.fill();
      c.fillStyle = '#f2a8bd'; ell(c, -28, -4, 3.6, 5, -0.4); c.fill();
      // 머리
      c.fillStyle = '#9e6380'; circ(c, 17, -2, 10.4); c.fill();
      c.fillStyle = '#f8e1ec'; circ(c, 20, -4, 5.6); c.fill();
      c.fillStyle = '#3b2032'; circ(c, 22, -5, 2.5); c.fill();
      c.fillStyle = '#fff7fb'; circ(c, 22.6, -5.8, 0.9); c.fill();
      // 아래턱 가시
      c.fillStyle = '#5c3049'; poly(c, [[15, 6], [18, 13], [20, 5]]); c.fill(); poly(c, [[22, 4], [25, 10], [26, 2]]); c.fill();
      // 다리
      c.strokeStyle = '#5f3650'; c.lineWidth = 2.2;
      for (var l = 0; l < 3; l++) { c.beginPath(); c.moveTo(-10 + l * 11, 8); c.lineTo(-12 + l * 11 + Math.sin(t * 10 + l) * 3, 16); c.stroke(); }
    } else if (type === 'bud') {
      c.fillStyle = 'rgba(0,0,0,0.16)'; ell(c, 0, 28, 17, 4); c.fill();
      // 줄기
      c.strokeStyle = '#4f7f61'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 25); c.quadraticCurveTo(Math.sin(t * 2) * 3, 12, 0, 2); c.stroke();
      leaf(c, -1, 15, 16, 6, 2.7, '#6ea575', 0.95); leaf(c, 2, 19, 15, 5.5, 0.4, '#82b784', 0.95);
      // 꽃받침
      c.fillStyle = '#5d8b65'; for (var s = -2; s <= 2; s++) { poly(c, [[0, 5], [s * 12, 11], [s * 5, 0]]); c.fill(); }
      // 꽃망울 (벌어지는 정도)
      var open = state === 'windup' ? wind * 0.55 : (state === 'attack' ? 0.5 : 0.12);
      c.save(); c.rotate(-open * 0.6); c.fillStyle = '#c26b88'; ell(c, -3, -7, 12, 18, -0.2); c.fill(); c.fillStyle = '#e59bb1'; ell(c, -5, -9, 6, 12, -0.2); c.fill(); c.restore();
      c.save(); c.rotate(open * 0.6); c.fillStyle = '#b45f7d'; ell(c, 3, -7, 12, 18, 0.2); c.fill(); c.fillStyle = '#dc8fa8'; ell(c, 5, -9, 5.5, 11, 0.2); c.fill(); c.restore();
      // 입 중앙
      if (state === 'windup') { glow(c, 0, -2, 18 + wind * 14, '#ffd77a', 0.85); c.fillStyle = '#ffe58b'; circ(c, 0, -2, 3 + wind * 4); c.fill(); }
      c.fillStyle = '#4d2a40'; poly(c, [[-5, 2], [-2, -5], [1, 2]]); c.fill(); poly(c, [[1, 2], [4, -4], [6, 2]]); c.fill();
    } else if (type === 'moth') {
      // 날개 (뒤)
      var flap = Math.sin(t * (state === 'attack' ? 28 : 15)) * 0.65;
      c.save(); c.translate(0, -2);
      for (var w = -1; w <= 1; w += 2) {
        c.save(); c.scale(w, 1); c.rotate(-flap * 0.5);
        c.fillStyle = w < 0 ? 'rgba(92,66,120,0.95)' : 'rgba(116,82,140,0.95)';
        c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(26, -26, 34, -4); c.quadraticCurveTo(28, 12, 4, 8); c.closePath(); c.fill();
        c.fillStyle = 'rgba(224,170,214,0.4)'; c.beginPath(); c.moveTo(4, -7); c.quadraticCurveTo(20, -17, 25, -4); c.quadraticCurveTo(17, 5, 5, 4); c.closePath(); c.fill();
        c.fillStyle = '#f2b3c7'; circ(c, 21, -4, 3.5); c.fill();
        c.restore();
      }
      c.restore();
      // 몸통
      c.fillStyle = '#6d4f7c'; ell(c, 0, 1, 7, 13); c.fill();
      c.fillStyle = '#9c7aad'; ell(c, -1, -2, 3, 8); c.fill();
      // 머리 · 더듬이
      c.fillStyle = '#7f5c90'; circ(c, 3, -11, 6.4); c.fill();
      c.fillStyle = '#ffe27a'; circ(c, 5, -12, 2.1); c.fill(); c.fillStyle = '#3b2032'; circ(c, 5.4, -12, 1); c.fill();
      c.strokeStyle = '#5b3d6b'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(4, -16); c.quadraticCurveTo(9, -25, 15, -22); c.stroke(); c.beginPath(); c.moveTo(1, -16); c.quadraticCurveTo(-1, -24, 4, -27); c.stroke();
      // 아래 가시
      c.fillStyle = '#4a2f5a'; poly(c, [[-4, 12], [-1, 20], [2, 12]]); c.fill();
      if (state === 'windup') { glow(c, 5, -10, 16, '#ffb0d0', 0.6); }
    } else if (type === 'golem') {
      c.fillStyle = 'rgba(0,0,0,0.2)'; ell(c, 0, 32, 32, 6); c.fill();
      // 다리
      c.fillStyle = '#4a6050'; rr(c, -19, 12, 15, 21, 6); c.fill(); rr(c, 4, 12, 15, 21, 6); c.fill();
      c.fillStyle = '#6f8a74'; rr(c, -17, 15, 10, 5, 2); c.fill(); rr(c, 6, 15, 10, 5, 2); c.fill();
      // 몸통 바위
      c.fillStyle = lg(c, -25, -22, 25, 26, [[0, '#768f7a'], [0.5, '#587463'], [1, '#3f584a']]);
      c.beginPath(); c.moveTo(-22, 14); c.quadraticCurveTo(-30, -6, -18, -22); c.quadraticCurveTo(0, -31, 19, -21); c.quadraticCurveTo(30, -4, 21, 15); c.quadraticCurveTo(0, 22, -22, 14); c.closePath(); c.fill();
      // 이끼
      c.fillStyle = '#8ab47e'; ell(c, -9, -19, 13, 5, -0.2); c.fill(); ell(c, 12, -13, 9, 4, 0.3); c.fill();
      // 가시 어깨
      c.fillStyle = '#5c3650'; poly(c, [[-25, -16], [-33, -28], [-17, -24]]); c.fill(); poly(c, [[23, -18], [33, -30], [15, -25]]); c.fill();
      // 눈
      c.fillStyle = '#28382f'; rr(c, -13, -12, 26, 9, 4); c.fill();
      glow(c, 0, -8, 16, '#ffd36e', 0.55); c.fillStyle = '#ffe38a'; circ(c, -6, -8, 2.6); c.fill(); circ(c, 6, -8, 2.6); c.fill();
      // 입 가시
      c.fillStyle = '#2b3a31'; rr(c, -11, 3, 22, 6, 3); c.fill();
      c.fillStyle = '#dfe9cf'; for (var g = -1; g <= 1; g++) { poly(c, [[g * 7 - 3, 3], [g * 7, 8], [g * 7 + 3, 3]]); c.fill(); }
      // 팔
      var armUp = state === 'windup' ? -12 * wind : 0;
      c.strokeStyle = '#4a6050'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, -8); c.lineTo(-33, 10 + armUp); c.stroke(); c.beginPath(); c.moveTo(22, -8); c.lineTo(33, 10 + armUp); c.stroke();
      c.fillStyle = '#6f8a74'; circ(c, -34, 12 + armUp, 8); c.fill(); circ(c, 34, 12 + armUp, 8); c.fill();
      c.fillStyle = '#5c3650'; poly(c, [[-39, 9 + armUp], [-45, 18 + armUp], [-32, 16 + armUp]]); c.fill(); poly(c, [[39, 9 + armUp], [45, 18 + armUp], [32, 16 + armUp]]); c.fill();
    }
    if (flash > 0) {
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,255,255,' + clamp(flash, 0, 1) * 0.65 + ')'; c.fillRect(-40, -40, 80, 80);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  보스 — 가시 여왕 베스퍼 (x,y = 발 위치)
  // --------------------------------------------------------------------------
  function drawBoss(c, x, y, opts) {
    opts = opts || {};
    var t = opts.t || 0, facing = opts.facing || -1, phase = opts.phase || 1, state = opts.state || 'idle', wind = opts.windup01 || 0, flash = opts.flash || 0;
    var wake = phase >= 2;
    c.save(); c.translate(x, y); c.scale(facing, 1);
    // 오라
    glow(c, 0, -62, wake ? 96 : 70, wake ? '#ff7a9f' : '#c080b0', wake ? 0.32 : 0.2);
    // 발밑 그림자
    c.fillStyle = 'rgba(0,0,0,0.26)'; ell(c, 0, 2, 38, 7); c.fill();
    // 가시 후광 (2페이즈)
    if (wake) {
      c.save(); c.translate(0, -72); c.rotate(t * 0.25);
      for (var h = 0; h < 10; h++) {
        c.save(); c.rotate(h * TAU / 10);
        c.fillStyle = h % 2 ? 'rgba(255,128,162,0.55)' : 'rgba(110,52,86,0.7)';
        poly(c, [[0, -62], [4, -44], [0, -34], [-4, -44]]); c.fill();
        c.restore();
      }
      c.restore();
    }
    // 등 뒤 덩굴 망토
    c.strokeStyle = '#4d2f45'; c.lineWidth = 5; c.lineCap = 'round';
    for (var v = 0; v < 4; v++) {
      var sw = Math.sin(t * 1.6 + v * 1.2) * 10;
      c.beginPath(); c.moveTo(-12, -84); c.bezierCurveTo(-36 - v * 3, -58, -42 + sw, -30, -30 - v * 5 + sw, 0); c.stroke();
      leaf(c, -28 - v * 5 + sw, -14 - v * 8, 14, 5, 0.8 + sw * 0.02, v % 2 ? '#7e546b' : '#5a3b52', 0.95);
      if (v % 2 === 0) { c.fillStyle = '#d77a98'; ell(c, -36 - v * 3 + sw, -28, 5, 7, -0.2); c.fill(); }
    }
    // ── 긴 가시 장미 드레스 (아래)
    var gown = lg(c, 0, -75, 0, 0, wake ? [[0, '#6e3558'], [0.5, '#4a2a48'], [1, '#2c1a31']] : [[0, '#59384f'], [0.55, '#3c2a42'], [1, '#241c2c']]);
    c.fillStyle = gown;
    c.beginPath(); c.moveTo(-10, -74); c.quadraticCurveTo(-27, -50, -42 + Math.sin(t * 2) * 4, -2);
    for (var q = -3; q <= 3; q++) { c.quadraticCurveTo(q * 10 - 4, 8 + (q % 2) * 5, q * 10 + 6, -2 + Math.abs(q) * 2); }
    c.quadraticCurveTo(28, -50, 10, -74); c.closePath(); c.fill();
    // 드레스 주름
    c.strokeStyle = 'rgba(232,150,180,0.28)'; c.lineWidth = 2;
    for (var f = -2; f <= 2; f++) { c.beginPath(); c.moveTo(f * 6, -60); c.quadraticCurveTo(f * 12 - 6, -30, f * 15 + Math.sin(t + f) * 3, -4); c.stroke(); }
    // 드레스 밑단의 장미 · 가시
    c.fillStyle = '#5a324d';
    for (var th = -2; th <= 2; th++) { poly(c, [[th * 16 - 5, 0], [th * 16 + 2, -12 - (Math.abs(th) % 2) * 4], [th * 16 + 7, 1]]); c.fill(); }
    flower(c, -24, -4, 6.5, 5, wake ? '#ff86a6' : '#d77a98', '#ffe0a0', 0.95);
    flower(c, 21, -3, 5.5, 5, wake ? '#ff9ab5' : '#c86d8d', '#ffe0a0', 0.95);
    // ── 허리 · 몸통
    c.fillStyle = wake ? '#f2cfe0' : '#e7d6dd';
    c.beginPath(); c.moveTo(-10, -76); c.quadraticCurveTo(-15, -92, -9, -104); c.lineTo(9, -104); c.quadraticCurveTo(15, -92, 10, -76); c.closePath(); c.fill();
    // 코르셋
    c.fillStyle = '#3a2439'; c.beginPath(); c.moveTo(-10, -78); c.lineTo(-13, -94); c.quadraticCurveTo(0, -88, 13, -94); c.lineTo(10, -78); c.quadraticCurveTo(0, -74, -10, -78); c.closePath(); c.fill();
    c.strokeStyle = '#e6a2bd'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -92); c.lineTo(8, -80); c.moveTo(8, -92); c.lineTo(-8, -80); c.stroke();
    c.fillStyle = wake ? '#ff8fad' : '#d77a98'; ell(c, 0, -86, 4, 5); c.fill();
    // ── 머리카락(등 뒤)
    c.fillStyle = wake ? '#3a2233' : '#332432';
    c.beginPath(); c.moveTo(-10, -114); c.quadraticCurveTo(-24, -98, -18, -72); c.quadraticCurveTo(-10, -84, -6, -106); c.closePath(); c.fill();
    // ── 팔 · 가시 채찍
    var armLift = state === 'windup' ? wind * 20 : 0;
    c.strokeStyle = wake ? '#f2cfe0' : '#e7d6dd'; c.lineWidth = 6; c.lineCap = 'round';
    // 앞팔 (플레이어 쪽)
    c.beginPath(); c.moveTo(8, -99); c.quadraticCurveTo(24, -104 - armLift * 0.5, 32, -86 - armLift); c.stroke();
    c.fillStyle = wake ? '#f2cfe0' : '#e7d6dd'; circ(c, 33, -85 - armLift, 4); c.fill();
    // 뒤팔
    c.beginPath(); c.moveTo(-8, -99); c.quadraticCurveTo(-22, -94, -26, -78); c.stroke();
    // 가시 채찍 (앞손에서 길게)
    c.strokeStyle = '#5a3550'; c.lineWidth = 4.5;
    c.beginPath(); c.moveTo(33, -85 - armLift); c.bezierCurveTo(52, -98 - armLift, 64, -62 + Math.sin(t * 2) * 6, 50, -38 + Math.sin(t * 2 + 1) * 6); c.stroke();
    c.fillStyle = '#d77a98';
    for (var tth = 0; tth < 4; tth++) { var ta = tth * 0.8; poly(c, [[52 + Math.sin(ta) * 9, -78 + tth * 9], [61 + Math.sin(ta) * 10, -85 + tth * 9], [55 + Math.sin(ta) * 8, -72 + tth * 9]]); c.fill(); }
    // ── 머리 · 얼굴
    c.fillStyle = wake ? '#f6dfea' : '#efdde3';
    c.beginPath(); c.moveTo(-12, -121); c.quadraticCurveTo(-14, -140, 0, -143); c.quadraticCurveTo(14, -140, 12, -121); c.quadraticCurveTo(0, -111, -12, -121); c.closePath(); c.fill();
    // 옆머리
    c.fillStyle = wake ? '#3a2233' : '#332432';
    c.beginPath(); c.moveTo(-12, -128); c.quadraticCurveTo(-18, -114, -11, -108); c.quadraticCurveTo(-9, -118, -6, -126); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(12, -128); c.quadraticCurveTo(18, -114, 11, -108); c.quadraticCurveTo(9, -118, 6, -126); c.closePath(); c.fill();
    // 눈 (가면처럼 빛남)
    glow(c, -5, -127, 10, wake ? '#ff6b95' : '#ffb8cc', wake ? 0.85 : 0.55);
    glow(c, 5, -127, 10, wake ? '#ff6b95' : '#ffb8cc', wake ? 0.85 : 0.55);
    c.fillStyle = wake ? '#ff9ab5' : '#6e3a56'; ell(c, -5, -127, 3.2, 2.2); c.fill(); ell(c, 5, -127, 3.2, 2.2); c.fill();
    c.fillStyle = '#fff5f8'; circ(c, -5.6, -127.7, 0.8); c.fill(); circ(c, 4.4, -127.7, 0.8); c.fill();
    // 입
    c.strokeStyle = '#9e4c6d'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, -120, 4, 0.15, Math.PI - 0.15); c.stroke();
    // ── 가시 왕관 + 장미
    c.fillStyle = '#332432';
    c.beginPath(); c.moveTo(-14, -137); c.quadraticCurveTo(-18, -152, -10, -149); c.lineTo(-7, -143); c.lineTo(-2, -157); c.lineTo(3, -144); c.lineTo(9, -156); c.lineTo(11, -142); c.quadraticCurveTo(20, -150, 16, -136); c.closePath(); c.fill();
    c.fillStyle = '#4a2f45';
    for (var cr = -2; cr <= 2; cr++) { poly(c, [[cr * 6 - 2, -141], [cr * 6, -151 - (Math.abs(cr) % 2) * 4], [cr * 6 + 3, -141]]); c.fill(); }
    flower(c, -8, -143, 6, 6, wake ? '#ff86a6' : '#d77a98', '#ffe2a6', 1);
    flower(c, 9, -145, 4.8, 5, wake ? '#ff9ab5' : '#c87a9a', '#ffe2a6', 1);
    // 공격 예고 빛
    if (state === 'windup') { glow(c, 34, -88 - armLift, 28 + wind * 16, '#ffd0dd', 0.7); c.fillStyle = '#fff0f5'; circ(c, 34, -88 - armLift, 3 + wind * 4); c.fill(); }
    if (flash > 0) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,255,255,' + clamp(flash, 0, 1) * 0.6 + ')'; c.fillRect(-70, -170, 150, 180); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  씨앗 · 편지 · 초상화
  // --------------------------------------------------------------------------
  function drawSeed(c, seedId, x, y, opts) {
    opts = opts || {};
    var s = SEED_MAP[seedId] || SEEDS[0], t = opts.t || 0;
    var col = s.color;
    c.save(); c.translate(x, y + Math.sin(t * 2.4 + x * 0.03) * 3);
    glow(c, 0, 0, 26, col, 0.5);
    // 줄기와 잎
    c.strokeStyle = '#6f9d6e'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 15); c.quadraticCurveTo(Math.sin(t * 2) * 2, 6, 0, 0); c.stroke();
    leaf(c, 0, 10, 10, 3.6, 0.3, '#7db384', 0.95); leaf(c, 0, 12, 9, 3.2, 2.8, '#6a9c75', 0.95);
    // 꽃잎 (인덱스별로 개수/모양 다르게)
    var petals = 5 + (s.no % 4);
    for (var i = 0; i < petals; i++) {
      var a = (i / petals) * TAU + t * 0.3;
      c.save(); c.translate(Math.cos(a) * 6.2, Math.sin(a) * 6.2); c.rotate(a);
      c.fillStyle = rgba(col, 0.95); ell(c, 0, 0, 6.4, 3.4); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.38)'; ell(c, -1, -0.8, 2.8, 1.2); c.fill();
      c.restore();
    }
    c.fillStyle = '#fff4c4'; circ(c, 0, 0, 3.6); c.fill();
    c.fillStyle = '#e8b24e'; circ(c, 0, 0, 1.5); c.fill();
    // 반짝임
    c.fillStyle = 'rgba(255,255,255,0.9)'; star(c, 12, -12, 4 + Math.sin(t * 4) * 1.2, 1.4, 4, t); c.fill();
    c.restore();
  }

  function drawLetter(c, x, y, opts) {
    opts = opts || {};
    var t = opts.t || 0;
    c.save(); c.translate(x, y + Math.sin(t * 2.2 + x * 0.01) * 3.5); c.rotate(Math.sin(t * 1.4) * 0.07);
    glow(c, 0, 0, 30, '#ffe6a0', 0.5);
    // 봉투 그림자
    c.fillStyle = 'rgba(50,40,20,0.2)'; rr(c, -15, -9, 32, 26, 4); c.fill();
    // 편지지
    c.fillStyle = lg(c, -14, -12, 14, 14, [[0, '#fff8e6'], [1, '#ecd9ae']]);
    rr(c, -15, -13, 30, 24, 3); c.fill();
    c.strokeStyle = '#b99a62'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-13, 6); c.lineTo(-5, -1); c.lineTo(0, 3); c.lineTo(6, -3); c.lineTo(13, 5); c.stroke();
    // 글줄
    c.strokeStyle = 'rgba(110,82,40,0.45)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-8, -6); c.lineTo(8, -6); c.moveTo(-8, -2); c.lineTo(5, -2); c.stroke();
    // 왁스 봉인
    c.fillStyle = '#b94d62'; circ(c, 7, 7, 5.4); c.fill();
    c.fillStyle = '#dd7b8d'; circ(c, 6, 6, 2.4); c.fill();
    c.fillStyle = 'rgba(255,235,200,0.9)'; star(c, 7, 7, 2.4, 0.9, 5, 0.2); c.fill();
    // 리본
    c.strokeStyle = '#7b4a68'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-15, 2); c.quadraticCurveTo(-22, 6 + Math.sin(t * 3) * 2, -25, 12); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.9)'; star(c, -13, -12, 3.2 + Math.sin(t * 3.7) * 0.8, 1.2, 4, t); c.fill();
    c.restore();
  }

  function drawPortrait(c, who, x, y, size, t) {
    size = size || 96; t = t || 0;
    var cx = x + size / 2, cy = y + size / 2, sc = size / 96;
    c.save();
    // 배경
    var bg = who === 'grandpa' ? ['#f6e4bd', '#c9995a'] : who === 'queen' ? ['#4a2d52', '#20152e'] : who === 'narrator' ? ['#d7ead9', '#7ba58b'] : ['#d8efe2', '#6fa58d'];
    c.fillStyle = rg(c, cx, cy * 0.8, 6, cx, cy, size * 0.7, [[0, bg[0]], [1, bg[1]]]);
    c.fillRect(x, y, size, size);
    c.translate(cx, y + size * 0.9); c.scale(sc, sc);
    if (who === 'lira') {
      c.fillStyle = '#4b9b8b'; rr(c, -26, -34, 52, 46, 16); c.fill();
      c.fillStyle = '#fff2d8'; rr(c, -19, -37, 38, 16, 6); c.fill();
      c.fillStyle = '#f6d8ba'; circ(c, 0, -54, 19); c.fill();
      c.fillStyle = '#b85f3e'; c.beginPath(); c.arc(0, -56, 21, Math.PI, TAU); c.fill();
      c.fillStyle = '#3f2a22'; ell(c, -7, -53, 2.7, 3.6); c.fill(); ell(c, 7, -53, 2.7, 3.6); c.fill();
      c.fillStyle = 'rgba(240,150,140,0.5)'; circ(c, -12, -46, 3.6); c.fill(); circ(c, 12, -46, 3.6); c.fill();
      c.strokeStyle = '#8d5346'; c.lineWidth = 2; c.beginPath(); c.arc(0, -46, 5, 0.15, Math.PI - 0.15); c.stroke();
      c.fillStyle = '#e4c57d'; ell(c, 0, -68, 36, 9); c.fill(); c.fillStyle = '#d8b56c'; c.beginPath(); c.moveTo(-20, -68); c.quadraticCurveTo(-18, -90, 0, -92); c.quadraticCurveTo(18, -90, 20, -68); c.closePath(); c.fill();
      c.strokeStyle = '#5c8f6a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, -72); c.quadraticCurveTo(0, -65, 20, -72); c.stroke();
      flower(c, 15, -77, 8, 5, '#f4a6b8', '#ffe58f', 1);
    } else if (who === 'grandpa') {
      c.fillStyle = '#8a7a5c'; rr(c, -30, -42, 60, 50, 18); c.fill();
      c.fillStyle = '#e9d4b8'; circ(c, 0, -56, 21); c.fill();
      c.fillStyle = '#d9d1c4'; c.beginPath(); c.moveTo(-20, -52); c.quadraticCurveTo(-22, -18, 0, -10); c.quadraticCurveTo(22, -18, 20, -52); c.quadraticCurveTo(8, -42, 0, -44); c.quadraticCurveTo(-8, -42, -20, -52); c.closePath(); c.fill();
      c.strokeStyle = '#5a452f'; c.lineWidth = 2.4; c.beginPath(); c.arc(-8, -58, 7, 0.4, Math.PI - 0.4); c.stroke(); c.beginPath(); c.arc(8, -58, 7, 0.4, Math.PI - 0.4); c.stroke();
      c.beginPath(); c.moveTo(-1, -58); c.lineTo(1, -58); c.stroke();
      c.strokeStyle = '#8d6a52'; c.lineWidth = 2; c.beginPath(); c.arc(0, -38, 5, 0.15, Math.PI - 0.15); c.stroke();
      c.fillStyle = '#c9a56a'; ell(c, 0, -80, 40, 10); c.fill(); c.fillStyle = '#b48f55'; c.beginPath(); c.moveTo(-22, -80); c.quadraticCurveTo(-16, -104, 0, -104); c.quadraticCurveTo(16, -104, 22, -80); c.closePath(); c.fill();
      c.strokeStyle = '#6a7d54'; c.lineWidth = 5; c.beginPath(); c.moveTo(-22, -84); c.quadraticCurveTo(0, -78, 22, -84); c.stroke();
    } else if (who === 'queen') {
      glow(c, 0, -58, 66, '#ff8fb0', 0.4);
      for (var h = 0; h < 8; h++) { c.save(); c.translate(0, -58); c.rotate(h * TAU / 8); c.fillStyle = h % 2 ? 'rgba(255,140,170,0.6)' : 'rgba(120,60,95,0.8)'; poly(c, [[0, -54], [4, -36], [0, -28], [-4, -36]]); c.fill(); c.restore(); }
      c.fillStyle = '#3d233d'; c.beginPath(); c.moveTo(-30, 12); c.quadraticCurveTo(-22, -34, 0, -38); c.quadraticCurveTo(22, -34, 30, 12); c.closePath(); c.fill();
      c.fillStyle = '#f0d7e2'; c.beginPath(); c.moveTo(-17, -50); c.quadraticCurveTo(-19, -76, 0, -80); c.quadraticCurveTo(19, -76, 17, -50); c.quadraticCurveTo(0, -38, -17, -50); c.closePath(); c.fill();
      c.fillStyle = '#3a2233'; c.beginPath(); c.moveTo(-17, -64); c.quadraticCurveTo(-26, -46, -15, -39); c.quadraticCurveTo(-13, -54, -8, -66); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(17, -64); c.quadraticCurveTo(26, -46, 15, -39); c.quadraticCurveTo(13, -54, 8, -66); c.closePath(); c.fill();
      glow(c, -7, -62, 12, '#ff8fb0', 0.9); glow(c, 7, -62, 12, '#ff8fb0', 0.9);
      c.fillStyle = '#ffd0df'; ell(c, -7, -62, 3.6, 2.4); c.fill(); ell(c, 7, -62, 3.6, 2.4); c.fill();
      c.strokeStyle = '#9e4c6d'; c.lineWidth = 2; c.beginPath(); c.arc(0, -54, 5, 0.15, Math.PI - 0.15); c.stroke();
      c.fillStyle = '#332432';
      for (var cr = -2; cr <= 2; cr++) { poly(c, [[cr * 8 - 3, -76], [cr * 8, -92 - (Math.abs(cr) % 2) * 6], [cr * 8 + 3, -76]]); c.fill(); }
      flower(c, -10, -80, 8, 6, '#ff86a6', '#ffe2a6', 1); flower(c, 12, -82, 6, 5, '#e07a9a', '#ffe2a6', 1);
    } else {
      // narrator — 장미와 덩굴 문장
      c.strokeStyle = '#f5f2dc'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-24, 12); c.bezierCurveTo(-38, -22, -8, -36, -4, -56); c.bezierCurveTo(0, -74, 22, -60, 14, -42); c.stroke();
      leaf(c, -20, -8, 20, 7, -0.8, '#f5f2dc', 0.9); leaf(c, -8, -30, 18, 6, 0.4, '#e7f2dc', 0.9);
      flower(c, 4, -58, 14, 6, '#fff4dc', '#ffd88a', 1);
      c.fillStyle = 'rgba(255,255,255,0.8)'; star(c, 26, -70, 7 + Math.sin(t * 3) * 1.5, 2.4, 4, t); c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기
  // --------------------------------------------------------------------------
  return {
    version: '1.0',
    GROUND_Y: GROUND_Y,
    ZONES: ZONES,
    ENEMIES: ENEMIES,
    BOSS: BOSS,
    SEEDS: SEEDS,
    SEED_MAP: SEED_MAP,
    LETTERS: LETTERS,
    LETTER_MAP: LETTER_MAP,
    drawZoneBackground: drawZoneBackground,
    drawGround: drawGround,
    drawFlowerPlatform: drawFlowerPlatform,
    drawAnchor: drawAnchor,
    drawHookRope: drawHookRope,
    drawWhipArc: drawWhipArc,
    drawHero: drawHero,
    drawEnemy: drawEnemy,
    drawBoss: drawBoss,
    drawSeed: drawSeed,
    drawLetter: drawLetter,
    drawPortrait: drawPortrait
  };
})();
