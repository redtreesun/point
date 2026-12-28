/* ============================================================================
 *  FluffyCutSprites — 플러피 컷: 리듬 살롱 ULTRA 코드 그림 스프라이트 모듈
 *  (#006 반려동물 미용실 → 리듬 액션 × 펫 스타일 배틀 RPG)
 *
 *  Canvas 2D만으로 그리는 재사용 가능한 코드 아트 (의존성 0 · 외부 리소스 0):
 *   · 반려동물 6종 — 포메라니안 · 시바견 · 푸들 · 코기 · 사모예드 · 고양이
 *     (종별 귀·꼬리·무늬 + 표정 10종 — idle/happy/love/smug/angry/worried/dizzy/fever/wow/blink)
 *   · 헤어스타일 12종 — 폼폼·곰돌이·테디베어·사자 갈기·트윈테일·모히칸·바나나·아프로·만두·땋은 머리·왕관·무지개
 *   · 미용 도구 4종 + 트로피 — 가위 · 브러시 · 드라이어 · 퍼퓸 · 골든 시저 트로피
 *   · 리듬 노트 — 브러시/커트 2레인 · 골든 스타 노트 · 홀드 리본
 *   · 4개 대회 무대 배경 — 봄비 골목(동네 컵) · 여름 구청 광장(구청 컵) · 서울 네온 스테이지 · 월드 독쇼 스타디움
 *   · 등급 스탬프(S/A/B/C/패) · 아이콘 · 하트/별/반짝이 파티클
 *
 *  POINT STUDIO 공용 에셋 — assets/code/fluffy-cut-sprites.js
 *  모든 그리기 함수는 (ctx, ...) 만 받는 순수 드로잉 함수 (게임 상태 의존 없음).
 * ========================================================================== */
window.FluffyCutSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

  // --------------------------------------------------------------------------
  //  메타데이터 — 반려동물 6종 · 스타일 12종
  // --------------------------------------------------------------------------
  var PET_LIST = ['pom', 'shiba', 'poodle', 'corgi', 'samoyed', 'cat'];

  var PETS = {
    pom: {
      id: 'pom', name: '포메라니안', emoji: '🐕', kind: 'dog', ear: 'pointed', tail: 'fluff',
      fur: '#f2a14e', furDark: '#c8762c', furLight: '#ffe2ad', muzzle: '#fff2da', earIn: '#ffcfa0',
      nose: '#3a2318', cheek: '#ff8fa3', eye: '#2a1a12', collar: '#ff6fa8', collar2: '#ffd166',
      desc: '복실복실 황금빛 폼폼 털 — 작은 몸집에 왕발톱 자신감'
    },
    shiba: {
      id: 'shiba', name: '시바견', emoji: '🐕‍🦺', kind: 'dog', ear: 'pointed', tail: 'curl',
      fur: '#d9883f', furDark: '#a85a24', furLight: '#f8d9a6', muzzle: '#fff4e2', earIn: '#ffd0a0',
      nose: '#2e1d14', cheek: '#ff927f', eye: '#2a1a12', collar: '#4fc3a1', collar2: '#ffe08a',
      desc: '츤데레 도사견 — 한번 마음을 열면 끝까지 곁을 지킨다'
    },
    poodle: {
      id: 'poodle', name: '푸들', emoji: '🐩', kind: 'dog', ear: 'floppy', tail: 'pom',
      fur: '#f6d3b4', furDark: '#d9a57f', furLight: '#fff0e0', muzzle: '#fff6ec', earIn: '#f3c4a2',
      nose: '#3a241c', cheek: '#ff9bb0', eye: '#2a1a12', collar: '#b48cff', collar2: '#ffe08a',
      desc: '살롱의 원조 모델 — 컬 컬 털이 스타일의 정석'
    },
    corgi: {
      id: 'corgi', name: '코기', emoji: '🐶', kind: 'dog', ear: 'big', tail: 'stub',
      fur: '#dd9148', furDark: '#b56b2c', furLight: '#ffe6c2', muzzle: '#fff7ec', earIn: '#ffcfa8',
      nose: '#33201a', cheek: '#ff8fa3', eye: '#2a1a12', collar: '#ffb347', collar2: '#7be0d6',
      desc: '짧은 다리 · 큰 귀 · 흰 눈썹 — 엉덩이만 흔들어도 무대가 터진다'
    },
    samoyed: {
      id: 'samoyed', name: '사모예드', emoji: '🐺', kind: 'dog', ear: 'round', tail: 'cloud',
      fur: '#f5f3ef', furDark: '#c9d2df', furLight: '#ffffff', muzzle: '#ffffff', earIn: '#ffd6de',
      nose: '#2e2a33', cheek: '#ffb3c4', eye: '#262230', collar: '#ffd23f', collar2: '#ff6fa8',
      desc: '웃는 구름 — 하얀 털에서 빛이 난다'
    },
    cat: {
      id: 'cat', name: '고양이', emoji: '🐈', kind: 'cat', ear: 'cat', tail: 'long',
      fur: '#b7b0c9', furDark: '#857da0', furLight: '#f2edf8', muzzle: '#f7f3fa', earIn: '#ffb7c9',
      nose: '#ff8fa3', cheek: '#ff9bb5', eye: '#2a1a2e', collar: '#ff5f8f', collar2: '#ffd166',
      desc: '독쇼에 당당히 난입한 까칠 고양이 — 완벽주의 스타일러'
    }
  };

  var STYLE_LIST = ['pompom', 'bear', 'teddy', 'lion', 'twin', 'mohawk', 'banana', 'afro', 'bun', 'braid', 'crown', 'rainbow'];

  var STYLES = {
    pompom:  { id: 'pompom',  name: '폼폼 컷',    emoji: '⚪', color: '#ff9ecb', desc: '머리 위 동그란 폼폼과 핑크 리본', unlock: '기본 보유' },
    bear:    { id: 'bear',    name: '곰돌이 컷',  emoji: '🐻', color: '#8b5a3c', desc: '동그란 곰 귀 두 개를 얹은 포근한 컷', unlock: '동네 컵 우승' },
    teddy:   { id: 'teddy',   name: '테디베어 컷', emoji: '🧸', color: '#c98b55', desc: '곱슬곱슬 앞머리와 리본 보타이', unlock: '한 배틀 콤보 20 달성' },
    lion:    { id: 'lion',    name: '사자 갈기',  emoji: '🦁', color: '#e08a2e', desc: '얼굴을 감싸는 황금빛 갈기', unlock: '한 배틀 콤보 40 달성' },
    twin:    { id: 'twin',    name: '트윈테일',   emoji: '🎀', color: '#b5651d', desc: '양쪽으로 묶어 올린 트윈테일 + 리본', unlock: '구청 컵 우승' },
    mohawk:  { id: 'mohawk',  name: '모히칸',     emoji: '⚡', color: '#19d3c5', desc: '청록→라임으로 솟은 펑크 크레스트', unlock: '한 배틀 PERFECT 60회' },
    banana:  { id: 'banana',  name: '바나나 컷',  emoji: '🍌', color: '#ffe15c', desc: '머리 위로 휘어 오른 노란 바나나', unlock: '서울 그랑프리 우승' },
    afro:    { id: 'afro',    name: '아프로',     emoji: '☁️', color: '#6b3fa0', desc: '머리보다 큰 자줏빛 아프로 퍼프', unlock: '한 배틀 FEVER 4회' },
    bun:     { id: 'bun',     name: '만두 컷',    emoji: '🥟', color: '#fff6e8', desc: '양쪽 만두 머리 + 초록 잎', unlock: '한 배틀 스타일 랭크 S' },
    braid:   { id: 'braid',   name: '땋은 머리',  emoji: '🌾', color: '#c98a4b', desc: '어깨로 흘러내린 굵은 땋은 머리', unlock: '한 배틀 KO 우승' },
    crown:   { id: 'crown',   name: '왕관 스타일', emoji: '👑', color: '#ffd23f', desc: '보석 박힌 황금 왕관 — 챔피언의 상징', unlock: '월드 독쇼 우승' },
    rainbow: { id: 'rainbow', name: '무지개 스타', emoji: '🌈', color: '#ff6fa8', desc: '무지개 아치와 반짝이는 별 — 전설의 스타일', unlock: '스타일 11종 수집' }
  };

  var TOOL_LIST = ['scissors', 'brush', 'dryer', 'perfume'];
  var TOOLS = {
    scissors: { id: 'scissors', name: '트리밍 가위', emoji: '✂️', color: '#ff7ab8', desc: 'PERFECT 판정 폭 증가' },
    brush:    { id: 'brush',    name: '실크 브러시', emoji: '🪮', color: '#5fd8c8', desc: 'FEVER 지속 시간 증가' },
    dryer:    { id: 'dryer',    name: '스타일 드라이어', emoji: '💨', color: '#7bb8ff', desc: '스타일 데미지 증가' },
    perfume:  { id: 'perfume',  name: '퍼퓸 미스트', emoji: '🧴', color: '#c79bff', desc: '그루브 최대치 · 골드 보너스' }
  };

  var EXPR_LIST = ['idle', 'happy', 'love', 'smug', 'angry', 'worried', 'dizzy', 'fever', 'wow', 'blink'];
  var EXPRS = {
    idle: '기본', happy: '활짝', love: '하트눈', smug: '도도', angry: '삐침',
    worried: '걱정', dizzy: '기절', fever: '피버', wow: '감탄', blink: '깜빡'
  };

  var THEME_LIST = ['alley', 'plaza', 'seoul', 'world'];
  var THEMES = {
    alley: { name: '봄비 골목', sub: '동네 컵', sky: ['#ffe3ef', '#ffc9de', '#ffb3cf', '#ffd6c2'], floor: ['#f3d9c4', '#e2bfa6'], accent: '#ff7ab8', glow: '#fff0c2' },
    plaza: { name: '여름 구청 광장', sub: '구청 컵', sky: ['#8fd8ff', '#bfeaff', '#e8f8ff', '#fff6d6'], floor: ['#e9dfc8', '#d2c2a2'], accent: '#2ea8e6', glow: '#ffe37a' },
    seoul: { name: '서울 네온 스테이지', sub: '서울 그랑프리', sky: ['#0b0524', '#1c0b45', '#3a1268', '#6a1b8e'], floor: ['#241240', '#120a26'], accent: '#ff4fd8', glow: '#63f0ff' },
    world: { name: '월드 독쇼 스타디움', sub: '월드 독쇼', sky: ['#050a24', '#0d1b4a', '#1b327a', '#33489e'], floor: ['#26184a', '#140d2c'], accent: '#ffd23f', glow: '#ff8fc7' }
  };

  // --------------------------------------------------------------------------
  //  기본 헬퍼
  // --------------------------------------------------------------------------
  function rr(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function ell(g, x, y, rx, ry, rot) {
    g.beginPath();
    g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU);
  }
  function circ(g, x, y, r) {
    g.beginPath();
    g.arc(x, y, Math.max(0.01, r), 0, TAU);
  }
  function fillCol(g, col) { g.fillStyle = col; g.fill(); }
  function strokeCol(g, col, w) { g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
  function line(g, x1, y1, x2, y2, col, w) {
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke();
  }
  function gradV(g, y0, y1, stops) {
    var gr = g.createLinearGradient(0, y0, 0, y1);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    return gr;
  }
  function gradRad(g, x, y, r0, r1, stops) {
    var gr = g.createRadialGradient(x, y, r0, x, y, r1);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    return gr;
  }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // 4-point sparkle
  function sparkle(g, x, y, r, col, alpha) {
    g.save();
    g.translate(x, y);
    g.globalAlpha *= (alpha == null ? 1 : alpha);
    g.fillStyle = col;
    g.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      var rad = (i % 2 === 0) ? r : r * 0.36;
      var px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath(); g.fill();
    g.restore();
  }
  function heart(g, x, y, s) {
    g.beginPath();
    g.moveTo(x, y + s * 0.9);
    g.bezierCurveTo(x - s * 1.3, y + s * 0.1, x - s * 0.9, y - s * 0.9, x, y - s * 0.25);
    g.bezierCurveTo(x + s * 0.9, y - s * 0.9, x + s * 1.3, y + s * 0.1, x, y + s * 0.9);
    g.closePath();
  }
  function starPath(g, x, y, r, n, inner) {
    n = n || 5; inner = inner == null ? 0.46 : inner;
    g.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = -Math.PI / 2 + i * Math.PI / n;
      var rad = (i % 2 === 0) ? r : r * inner;
      var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
  }

  // --------------------------------------------------------------------------
  //  PET — 종별 꼬리 · 귀
  // --------------------------------------------------------------------------
  function drawTail(g, sp, t, o) {
    var wag = Math.sin(t * 5.2 + (o.seed || 0)) * 0.18;
    g.save();
    switch (sp.tail) {
      case 'fluff': {
        g.translate(46, -72); g.rotate(wag);
        var puffs = [[0, 0, 22], [12, -20, 18], [-2, -34, 15], [22, -2, 14], [6, 16, 14]];
        for (var i = 0; i < puffs.length; i++) {
          ell(g, puffs[i][0], puffs[i][1], puffs[i][2], puffs[i][2]);
          fillCol(g, i === 1 ? sp.furLight : (i % 2 ? sp.fur : sp.furLight));
        }
        ell(g, 6, -10, 15, 16); fillCol(g, sp.furLight);
        break;
      }
      case 'curl': {
        g.translate(48, -78); g.rotate(wag * 0.5);
        g.beginPath(); g.arc(0, 0, 15, Math.PI * 0.1, Math.PI * 1.75);
        strokeCol(g, sp.fur, 12); g.lineCap = 'round';
        g.beginPath(); g.arc(2, -2, 8, Math.PI * 0.2, Math.PI * 1.6);
        strokeCol(g, sp.furLight, 6);
        break;
      }
      case 'pom': {
        g.translate(48, -66); g.rotate(wag);
        line(g, 0, 10, 4, -6, sp.furDark, 9);
        circ(g, 5, -16, 12); fillCol(g, sp.furLight);
        circ(g, 8, -19, 6); fillCol(g, sp.fur);
        break;
      }
      case 'stub': {
        g.translate(42, -34); g.rotate(wag * 0.6);
        ell(g, 0, 0, 11, 12); fillCol(g, sp.fur);
        ell(g, 2, -3, 6, 6); fillCol(g, sp.furLight);
        break;
      }
      case 'cloud': {
        g.translate(46, -78); g.rotate(wag);
        var cp = [[0, 0, 21], [14, -14, 17], [4, -28, 15], [18, 4, 14]];
        for (var j = 0; j < cp.length; j++) { circ(g, cp[j][0], cp[j][1], cp[j][2]); fillCol(g, j === 1 ? '#ffffff' : '#f0f2f6'); }
        break;
      }
      case 'long': {
        g.translate(36, -30);
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(30, 6 + wag * 20, 44, -34 + wag * 16, 56, -58);
        g.lineCap = 'round';
        strokeCol(g, sp.fur, 11);
        g.beginPath();
        g.moveTo(40, -42 + wag * 12);
        g.lineTo(56, -58);
        strokeCol(g, sp.furDark, 11);
        break;
      }
    }
    g.restore();
  }

  function drawEars(g, sp, t) {
    var wig = Math.sin(t * 3.1) * 0.05;
    g.save();
    if (sp.ear === 'pointed') {
      for (var s = -1; s <= 1; s += 2) {
        g.save(); g.translate(s * 32, -138); g.rotate(s * (0.34 + wig));
        g.beginPath(); g.moveTo(0, 22); g.lineTo(s * 21, -28); g.lineTo(s * 4, -6); g.closePath();
        g.fillStyle = sp.fur; g.fill();
        g.beginPath(); g.moveTo(s * 4, 13); g.lineTo(s * 14, -16); g.lineTo(s * 6, -3); g.closePath();
        g.fillStyle = sp.earIn; g.fill();
        g.restore();
      }
    } else if (sp.ear === 'big') {
      for (var s2 = -1; s2 <= 1; s2 += 2) {
        g.save(); g.translate(s2 * 36, -142); g.rotate(s2 * (0.28 + wig));
        g.beginPath(); g.moveTo(-16, 24); g.quadraticCurveTo(-18, -22, 12, -34); g.quadraticCurveTo(24, -10, 12, 22); g.closePath();
        g.fillStyle = sp.fur; g.fill();
        g.beginPath(); g.moveTo(-8, 16); g.quadraticCurveTo(-8, -10, 8, -20); g.quadraticCurveTo(14, 0, 6, 16); g.closePath();
        g.fillStyle = sp.earIn; g.fill();
        g.restore();
      }
    } else if (sp.ear === 'round') {
      for (var s3 = -1; s3 <= 1; s3 += 2) {
        g.save(); g.translate(s3 * 34, -142); g.rotate(s3 * wig);
        ell(g, 0, 0, 15, 17); fillCol(g, sp.fur);
        ell(g, 0, 2, 8, 10); fillCol(g, sp.earIn);
        g.restore();
      }
    } else if (sp.ear === 'floppy') {
      for (var s4 = -1; s4 <= 1; s4 += 2) {
        g.save(); g.translate(s4 * 44, -108); g.rotate(s4 * (0.08 + wig * 0.6));
        var curls = [[0, 16, 17], [s4 * 4, 34, 15], [s4 * 1, 50, 12], [s4 * 5, 4, 15]];
        for (var k = 0; k < curls.length; k++) {
          circ(g, curls[k][0], curls[k][1], curls[k][2]);
          fillCol(g, k % 2 ? sp.furDark : sp.fur);
        }
        g.restore();
      }
    } else if (sp.ear === 'cat') {
      for (var s5 = -1; s5 <= 1; s5 += 2) {
        g.save(); g.translate(s5 * 30, -140); g.rotate(s5 * (0.3 + wig));
        g.beginPath(); g.moveTo(-14, 18); g.lineTo(s5 * 6, -26); g.lineTo(14, 8); g.closePath();
        g.fillStyle = sp.fur; g.fill();
        g.beginPath(); g.moveTo(-6, 12); g.lineTo(s5 * 4, -12); g.lineTo(8, 6); g.closePath();
        g.fillStyle = sp.earIn; g.fill();
        g.restore();
      }
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  STYLE — 뒤판(머리 뒤) / 앞판(머리 위)
  // --------------------------------------------------------------------------
  function drawStyleBack(g, sty, sp, t, o) {
    var wob = Math.sin(t * 2.2) * 0.03;
    if (sty.id === 'lion') {
      // 얼굴을 감싸는 갈기 — 12장 꽃잎
      g.save(); g.translate(0, -106);
      var cols = ['#f0a13a', '#c9741e', '#ffc266'];
      for (var i = 0; i < 14; i++) {
        var a = i / 14 * TAU + wob;
        var r = 54 + (i % 2 ? 6 : 0);
        circ(g, Math.cos(a) * r, Math.sin(a) * r * 0.94, i % 2 ? 20 : 22);
        fillCol(g, cols[i % 3]);
      }
      circ(g, 0, 0, 46); fillCol(g, '#c9741e');
      g.restore();
    } else if (sty.id === 'afro') {
      g.save(); g.translate(0, -148);
      circ(g, 0, 0, 46); fillCol(g, '#5b338c');
      var bumps = [[-38, 12, 20], [38, 12, 20], [-26, -28, 20], [26, -28, 20], [0, -44, 22], [-44, -8, 16], [44, -8, 16]];
      for (var j = 0; j < bumps.length; j++) { circ(g, bumps[j][0], bumps[j][1], bumps[j][2]); fillCol(g, j % 2 ? '#7d4cbb' : '#6b3fa0'); }
      g.restore();
    } else if (sty.id === 'twin') {
      for (var s = -1; s <= 1; s += 2) {
        g.save(); g.translate(s * 58, -112); g.rotate(s * 0.25 + wob * s);
        var puffs = [[0, 0, 18], [s * 4, 20, 15], [s * 2, 38, 12], [-s * 2, -12, 13]];
        for (var k = 0; k < puffs.length; k++) { circ(g, puffs[k][0], puffs[k][1], puffs[k][2]); fillCol(g, k === 0 ? '#c8763a' : (k % 2 ? '#a85a24' : '#b5651d')); }
        g.restore();
      }
    }
  }

  function bow(g, x, y, s, col, col2) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-15, -10); g.quadraticCurveTo(-20, 0, -15, 10); g.closePath(); fillCol(g, col);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(15, -10); g.quadraticCurveTo(20, 0, 15, 10); g.closePath(); fillCol(g, col);
    circ(g, 0, 0, 5.5); fillCol(g, col2 || '#fff3f8');
    g.restore();
  }

  function drawStyleFront(g, sty, sp, t, o) {
    var wob = Math.sin(t * 2.4) * 0.06;
    g.save();
    switch (sty.id) {
      case 'pompom': {
        var puffs = [[0, -158, 19], [-16, -146, 11], [16, -146, 11], [-8, -170, 10], [9, -171, 9], [0, -138, 12]];
        for (var i = 0; i < puffs.length; i++) { circ(g, puffs[i][0], puffs[i][1], puffs[i][2]); fillCol(g, i % 2 ? '#ffd3e8' : '#fff0f7'); }
        circ(g, 0, -158, 12); fillCol(g, '#ffb3d4');
        bow(g, 20, -138, 0.9, '#ff5fa2', '#ffe4f0');
        sparkle(g, -24, -172, 7, '#fff', 0.9);
        break;
      }
      case 'bear': {
        for (var s = -1; s <= 1; s += 2) {
          circ(g, s * 27, -148, 16); fillCol(g, '#8b5a3c');
          circ(g, s * 27, -146, 8.5); fillCol(g, '#e0a978');
        }
        circ(g, 0, -152, 9); fillCol(g, '#8b5a3c');
        break;
      }
      case 'teddy': {
        var curls = [[-30, -136, 13], [-15, -146, 14], [0, -150, 14], [15, -146, 14], [30, -136, 13], [-22, -124, 10], [22, -124, 10]];
        for (var j = 0; j < curls.length; j++) { circ(g, curls[j][0], curls[j][1], curls[j][2]); fillCol(g, j % 2 ? '#c98b55' : '#e3b07c'); }
        bow(g, 26, -118, 0.8, '#ff7ab8', '#fff0f6');
        break;
      }
      case 'lion': {
        // 앞쪽 앞머리 갈기 한 줌
        for (var k = -2; k <= 2; k++) { circ(g, k * 15, -152, 11); fillCol(g, k % 2 ? '#ffc266' : '#f0a13a'); }
        break;
      }
      case 'twin': {
        for (var s2 = -1; s2 <= 1; s2 += 2) {
          bow(g, s2 * 42, -126, 0.85, '#ff7ab8', '#fff0f6');
          circ(g, s2 * 20, -144, 11); fillCol(g, '#b5651d');
        }
        break;
      }
      case 'mohawk': {
        var spikes = [[-26, -132, 16, 24, 0.6], [-13, -140, 19, 30, 0.35], [0, -144, 22, 36, 0], [13, -140, 19, 30, -0.35], [26, -132, 16, 24, -0.6]];
        for (var m = 0; m < spikes.length; m++) {
          var spk = spikes[m];
          g.save(); g.translate(spk[0], spk[1]); g.rotate(spk[4]);
          g.beginPath(); g.moveTo(-9, 6); g.lineTo(0, -spk[3]); g.lineTo(9, 6); g.closePath();
          g.fillStyle = m % 2 ? '#19d3c5' : '#7be86a'; g.fill();
          g.beginPath(); g.moveTo(-3, 2); g.lineTo(0, -spk[3] + 8); g.lineTo(3, 2); g.closePath();
          g.fillStyle = '#e6ff6a'; g.fill();
          g.restore();
        }
        break;
      }
      case 'banana': {
        g.save(); g.translate(0, -146); g.rotate(wob * 0.5);
        g.beginPath();
        g.moveTo(-20, 6);
        g.quadraticCurveTo(-26, -30, 6, -44);
        g.quadraticCurveTo(28, -40, 30, -22);
        g.quadraticCurveTo(14, -28, 2, -16);
        g.quadraticCurveTo(-4, -4, 4, 6);
        g.closePath();
        g.fillStyle = '#ffe15c'; g.fill();
        g.strokeStyle = '#d9a514'; g.lineWidth = 2.5; g.stroke();
        g.beginPath(); g.moveTo(24, -26); g.lineTo(34, -32); g.lineTo(30, -16); g.closePath(); fillCol(g, '#8a5a20');
        g.beginPath(); g.moveTo(-10, -28); g.quadraticCurveTo(0, -38, 10, -36);
        strokeCol(g, '#fff7b8', 3);
        g.restore();
        break;
      }
      case 'afro': {
        circ(g, 0, -150, 40); fillCol(g, '#6b3fa0');
        var hp = [[-18, -166, 10], [12, -172, 9], [-2, -152, 8], [22, -152, 8], [-26, -148, 7]];
        for (var q = 0; q < hp.length; q++) { circ(g, hp[q][0], hp[q][1], hp[q][2]); fillCol(g, '#9b6fd0'); }
        sparkle(g, 26, -178, 8, '#ffe27a', 0.95);
        break;
      }
      case 'bun': {
        for (var s3 = -1; s3 <= 1; s3 += 2) {
          circ(g, s3 * 24, -150, 15); fillCol(g, '#fff6e8');
          g.beginPath(); g.arc(s3 * 24, -150, 9, 0.4, Math.PI * 1.5);
          strokeCol(g, '#e6d4bc', 2.5);
        }
        g.save(); g.translate(0, -160); g.rotate(-0.4);
        ell(g, 0, 0, 10, 5); fillCol(g, '#5fc46b');
        g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); strokeCol(g, '#2f8a3e', 1.5);
        g.restore();
        break;
      }
      case 'braid': {
        g.save(); g.translate(34, -126); g.rotate(0.32 + wob);
        var br = [[0, 0, 11], [4, 16, 11], [-2, 32, 10], [4, 48, 9], [0, 62, 8]];
        for (var b = 0; b < br.length; b++) { circ(g, br[b][0], br[b][1], br[b][2]); fillCol(g, b % 2 ? '#a86a34' : '#c98a4b'); }
        bow(g, 0, 72, 0.7, '#5fd8c8', '#fff');
        g.restore();
        g.beginPath(); g.moveTo(-30, -138); g.quadraticCurveTo(0, -156, 30, -138);
        strokeCol(g, '#c98a4b', 9);
        break;
      }
      case 'crown': {
        g.save(); g.translate(0, -150); g.rotate(Math.sin(t * 1.8) * 0.04);
        g.beginPath();
        g.moveTo(-28, 14); g.lineTo(-30, -12); g.lineTo(-14, 0); g.lineTo(0, -22); g.lineTo(14, 0); g.lineTo(30, -12); g.lineTo(28, 14);
        g.closePath();
        g.fillStyle = gradV(g, -22, 14, [[0, '#fff0a0'], [0.5, '#ffd23f'], [1, '#e09a14']]); g.fill();
        g.strokeStyle = '#a86a08'; g.lineWidth = 2; g.stroke();
        circ(g, 0, 2, 5); fillCol(g, '#ff4d7a');
        circ(g, -16, 5, 3.5); fillCol(g, '#4db8ff');
        circ(g, 16, 5, 3.5); fillCol(g, '#4db8ff');
        rr(g, -30, 12, 60, 7, 3); fillCol(g, '#ffe27a');
        sparkle(g, -32, -20, 7, '#fff7c2', 0.95);
        sparkle(g, 30, -22, 6, '#fff7c2', 0.85);
        g.restore();
        break;
      }
      case 'rainbow': {
        var rc = ['#ff5f7e', '#ff9f43', '#ffe15c', '#5fd88a', '#4db8ff', '#a97bff'];
        g.lineCap = 'round';
        for (var r = 0; r < 6; r++) {
          g.beginPath();
          g.arc(0, -118, 42 - r * 5, Math.PI * 1.08, Math.PI * 1.92);
          strokeCol(g, rc[r], 5.5);
        }
        sparkle(g, -36, -158, 8, '#fff', 0.95);
        sparkle(g, 36, -158, 8, '#fff', 0.95);
        sparkle(g, 0, -176, 10, '#fff7b0', 0.95);
        break;
      }
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  얼굴 — 표정 10종
  // --------------------------------------------------------------------------
  function drawFace(g, sp, expr, t, o) {
    var ex = 18, ey = -110;
    var blinkPhase = (t * 0.9 + (o.seed || 0)) % 3.4;
    if (expr === 'idle' && blinkPhase > 3.28) expr = 'blink';
    if (expr === 'blink') {
      for (var s = -1; s <= 1; s += 2) {
        g.beginPath(); g.arc(s * ex, ey + 2, 7, Math.PI * 1.12, Math.PI * 1.88);
        strokeCol(g, sp.eye, 3.2);
      }
      return;
    }
    var eyeCol = sp.eye;
    function roundEye(side, r) {
      circ(g, side * ex, ey, r); fillCol(g, eyeCol);
      circ(g, side * ex - r * 0.32, ey - r * 0.36, r * 0.34); fillCol(g, '#fff');
      circ(g, side * ex + r * 0.3, ey + r * 0.3, r * 0.16); fillCol(g, 'rgba(255,255,255,0.7)');
    }
    if (expr === 'happy') {
      for (var s1 = -1; s1 <= 1; s1 += 2) {
        g.beginPath(); g.arc(s1 * ex, ey + 3, 7.5, Math.PI * 1.14, Math.PI * 1.86);
        strokeCol(g, eyeCol, 3.4);
      }
      g.beginPath(); g.arc(0, -94, 9, 0.12 * Math.PI, 0.88 * Math.PI); fillCol(g, '#4a2230');
      g.beginPath(); g.arc(0, -89, 5, 0, Math.PI); fillCol(g, '#ff7d9c');
    } else if (expr === 'love') {
      for (var s2 = -1; s2 <= 1; s2 += 2) {
        heart(g, s2 * ex, ey, 7.5); fillCol(g, '#ff4d7a');
        circ(g, s2 * ex - 2.5, ey - 2.5, 1.8); fillCol(g, '#fff');
      }
      g.beginPath(); g.arc(0, -94, 8, 0.1 * Math.PI, 0.9 * Math.PI); fillCol(g, '#4a2230');
    } else if (expr === 'smug') {
      for (var s3 = -1; s3 <= 1; s3 += 2) {
        g.save(); g.beginPath(); g.arc(s3 * ex, ey + 2, 6.5, Math.PI, TAU); g.closePath(); g.clip();
        circ(g, s3 * ex, ey + 1, 6.5); fillCol(g, eyeCol); g.restore();
        line(g, s3 * ex - 8, ey - 1, s3 * ex + 8, ey - 1, eyeCol, 3);
      }
      g.beginPath(); g.moveTo(-8, -92); g.quadraticCurveTo(2, -86, 10, -94); strokeCol(g, '#4a2230', 2.6);
    } else if (expr === 'angry') {
      for (var s4 = -1; s4 <= 1; s4 += 2) {
        roundEye(s4, 5.5);
        line(g, s4 * (ex - 8), ey - 12, s4 * (ex + 7), ey - 6, eyeCol, 3.2);
      }
      g.beginPath(); g.moveTo(-9, -90); g.lineTo(0, -94); g.lineTo(9, -90); strokeCol(g, '#4a2230', 2.8);
      // 화남 표식
      g.save(); g.translate(34, -142); g.rotate(0.2);
      g.strokeStyle = '#ff4d4d'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.arc(-5, -5, 5, -0.2, Math.PI * 0.6); g.stroke();
      g.beginPath(); g.arc(5, 5, 5, Math.PI * 0.8, Math.PI * 1.6); g.stroke();
      g.beginPath(); g.arc(5, -5, 5, Math.PI * 0.4, Math.PI * 1.2); g.stroke();
      g.beginPath(); g.arc(-5, 5, 5, Math.PI * 1.4, Math.PI * 2.2); g.stroke();
      g.restore();
    } else if (expr === 'worried') {
      for (var s5 = -1; s5 <= 1; s5 += 2) {
        roundEye(s5, 5.5);
        line(g, s5 * (ex + 8), ey - 7, s5 * (ex - 5), ey - 13, eyeCol, 2.6);
      }
      g.beginPath(); g.moveTo(-8, -90); g.quadraticCurveTo(0, -95, 8, -90); strokeCol(g, '#4a2230', 2.6);
      // 땀방울
      g.beginPath(); g.moveTo(40, -128); g.quadraticCurveTo(46, -118, 40, -114); g.quadraticCurveTo(34, -118, 40, -128);
      fillCol(g, '#8fe0ff');
    } else if (expr === 'dizzy') {
      for (var s6 = -1; s6 <= 1; s6 += 2) {
        line(g, s6 * ex - 6, ey - 6, s6 * ex + 6, ey + 6, eyeCol, 3.2);
        line(g, s6 * ex + 6, ey - 6, s6 * ex - 6, ey + 6, eyeCol, 3.2);
      }
      g.beginPath(); g.moveTo(-9, -91); g.quadraticCurveTo(-4, -86, 0, -91); g.quadraticCurveTo(4, -96, 9, -91); strokeCol(g, '#4a2230', 2.6);
      for (var d = 0; d < 3; d++) {
        var a = t * 5 + d * 2.1;
        starPath(g, Math.cos(a) * 16, -168 + Math.sin(a) * 5, 5, 4, 0.4); fillCol(g, '#ffe15c');
      }
    } else if (expr === 'fever') {
      for (var s7 = -1; s7 <= 1; s7 += 2) {
        starPath(g, s7 * ex, ey, 9, 5, 0.46); fillCol(g, '#ffd23f');
        circ(g, s7 * ex, ey, 2.6); fillCol(g, '#ff7a1a');
      }
      g.beginPath(); g.arc(0, -93, 10, 0.05 * Math.PI, 0.95 * Math.PI); fillCol(g, '#4a2230');
      g.beginPath(); g.arc(0, -87, 6, 0, Math.PI); fillCol(g, '#ff7d9c');
    } else if (expr === 'wow') {
      for (var s8 = -1; s8 <= 1; s8 += 2) { roundEye(s8, 7.5); }
      ell(g, 0, -91, 4.5, 5.5); fillCol(g, '#4a2230');
    } else {
      // idle
      for (var s9 = -1; s9 <= 1; s9 += 2) roundEye(s9, 6);
      g.beginPath(); g.arc(-4, -96, 4, 0.1 * Math.PI, 0.75 * Math.PI); strokeCol(g, '#4a2230', 2.2);
      g.beginPath(); g.arc(4, -96, 4, 0.25 * Math.PI, 0.9 * Math.PI); strokeCol(g, '#4a2230', 2.2);
    }
  }

  // --------------------------------------------------------------------------
  //  drawPet — 반려동물 한 마리 (원점 = 발바닥 중앙)
  // --------------------------------------------------------------------------
  function drawPet(g, x, y, o) {
    o = o || {};
    var sp = PETS[o.species] || PETS.pom;
    var sty = STYLES[o.style] || STYLES.pompom;
    var t = o.t || 0;
    var sc = o.scale == null ? 1 : o.scale;
    var expr = o.expr || 'idle';
    var beat = o.beat || 0;
    var dance = o.dance ? Math.abs(Math.sin(beat * Math.PI)) : 0;
    var bob = Math.sin(t * 2.7 + (o.seed || 0)) * 1.8 + dance * 5;
    var tilt = o.dance ? Math.sin(beat * Math.PI) * 0.05 : 0;

    g.save();
    g.translate(x, y);
    g.scale((o.facing === -1 ? -1 : 1) * sc, sc);
    if (o.alpha != null) g.globalAlpha *= o.alpha;

    // 바닥 그림자
    g.fillStyle = 'rgba(30,10,40,0.24)';
    ell(g, 0, 0, 52, 10); g.fill();

    g.translate(0, -bob);
    g.rotate(tilt);

    // 1) 꼬리
    drawTail(g, sp, t, o);
    // 2) 스타일 뒤판
    drawStyleBack(g, sty, sp, t, o);

    // 3) 몸통
    var fg = gradV(g, -150, 0, [[0, sp.furLight], [0.32, sp.fur], [1, sp.furDark]]);
    ell(g, 0, -46, 45, 46); fillCol(g, fg);
    // 배(가슴) 털
    ell(g, 0, -40, 28, 33); fillCol(g, sp.muzzle);
    g.globalAlpha *= 0.92;
    ell(g, 0, -30, 20, 22); fillCol(g, sp.furLight);
    g.globalAlpha /= 0.92;
    // 뒷발
    ell(g, -28, -4, 18, 9); fillCol(g, sp.furDark);
    ell(g, 28, -4, 18, 9); fillCol(g, sp.furDark);
    // 앞발
    rr(g, -27, -30, 17, 33, 8); fillCol(g, sp.furLight);
    rr(g, 10, -30, 17, 33, 8); fillCol(g, sp.furLight);
    line(g, -19, -6, -19, -1, sp.furDark, 2);
    line(g, 18, -6, 18, -1, sp.furDark, 2);

    // 4) 목걸이 + 방울
    rr(g, -28, -68, 56, 11, 5); fillCol(g, sp.collar);
    circ(g, 0, -60, 6.5); fillCol(g, sp.collar2);
    circ(g, -2, -62, 2); fillCol(g, 'rgba(255,255,255,0.8)');

    // 5) 머리
    var hg = gradV(g, -156, -64, [[0, sp.furLight], [0.42, sp.fur], [1, sp.furDark]]);
    ell(g, 0, -108, 49, 45); fillCol(g, hg);
    // 볼 털 (포메·사모예드)
    if (sp.id === 'pom' || sp.id === 'samoyed') {
      ell(g, -42, -96, 14, 12); fillCol(g, sp.furLight);
      ell(g, 42, -96, 14, 12); fillCol(g, sp.furLight);
    }
    // 귀
    drawEars(g, sp, t);

    // 6) 무늬 — 시바·코기 흰 눈썹/볼, 고양이 반점
    if (sp.id === 'shiba' || sp.id === 'corgi') {
      ell(g, -20, -122, 10, 7); fillCol(g, sp.muzzle);
      ell(g, 20, -122, 10, 7); fillCol(g, sp.muzzle);
      ell(g, -34, -98, 13, 11); fillCol(g, sp.muzzle);
      ell(g, 34, -98, 13, 11); fillCol(g, sp.muzzle);
    }
    if (sp.id === 'corgi') {
      g.beginPath(); g.moveTo(-7, -146); g.quadraticCurveTo(0, -152, 7, -146); g.lineTo(5, -116); g.lineTo(-5, -116); g.closePath();
      fillCol(g, sp.muzzle);
    }
    if (sp.id === 'cat') {
      ell(g, -24, -134, 16, 11, -0.3); fillCol(g, '#6f6888');
      ell(g, 26, -86, 12, 9, 0.2); fillCol(g, '#6f6888');
    }
    if (sp.id === 'pom') {
      // 이마 폼폼 잔털
      for (var pf = -2; pf <= 2; pf++) { circ(g, pf * 10, -146 + Math.abs(pf) * 3, 9); fillCol(g, sp.furLight); }
    }

    // 7) 주둥이
    if (sp.id !== 'poodle') {
      ell(g, 0, -95, 22, 15); fillCol(g, sp.muzzle);
    } else {
      ell(g, 0, -94, 17, 13); fillCol(g, sp.muzzle);
    }
    // 코
    g.beginPath(); g.moveTo(-6, -101); g.quadraticCurveTo(0, -106, 6, -101); g.quadraticCurveTo(4, -96, 0, -95); g.quadraticCurveTo(-4, -96, -6, -101); g.closePath();
    fillCol(g, sp.nose);
    // 수염 (고양이)
    if (sp.id === 'cat') {
      for (var w = -1; w <= 1; w += 2) {
        line(g, w * 14, -94, w * 34, -99, 'rgba(255,255,255,0.85)', 1.6);
        line(g, w * 14, -91, w * 34, -89, 'rgba(255,255,255,0.85)', 1.6);
        line(g, w * 14, -88, w * 32, -80, 'rgba(255,255,255,0.85)', 1.6);
      }
    }
    // 볼터치
    g.globalAlpha *= 0.5;
    ell(g, -32, -95, 8, 5); fillCol(g, sp.cheek);
    ell(g, 32, -95, 8, 5); fillCol(g, sp.cheek);
    g.globalAlpha /= 0.5;

    // 8) 표정
    drawFace(g, sp, expr, t, o);

    // 9) 스타일 앞판
    drawStyleFront(g, sty, sp, t, o);

    // 10) 표정 이펙트
    if (expr === 'love') {
      for (var h = 0; h < 3; h++) {
        var ph = (t * 1.6 + h * 0.5) % 1;
        heart(g, -30 + h * 30 + Math.sin(t * 3 + h) * 6, -170 - ph * 32, 6 * (1 - ph * 0.4));
        g.globalAlpha *= (1 - ph) * 0.9; g.fillStyle = '#ff6f9c'; g.fill(); g.globalAlpha /= Math.max(0.01, (1 - ph) * 0.9);
      }
    } else if (expr === 'wow' || expr === 'happy') {
      sparkle(g, 42, -150 + Math.sin(t * 4) * 4, 6, '#fff6b8', 0.9);
    } else if (expr === 'fever') {
      for (var f = 0; f < 4; f++) {
        var ang = t * 2.2 + f * TAU / 4;
        sparkle(g, Math.cos(ang) * 58, -100 + Math.sin(ang) * 46, 7, '#ffe15c', 0.9);
      }
    } else if (expr === 'smug') {
      sparkle(g, 40, -158, 5, '#ffe9a8', 0.8);
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  미용 도구
  // --------------------------------------------------------------------------
  function drawTool(g, x, y, kind, o) {
    o = o || {};
    var t = o.t || 0;
    var sc = o.scale == null ? 1 : o.scale;
    var act = o.active == null ? 0 : o.active;
    g.save();
    g.translate(x, y);
    g.rotate(o.angle || 0);
    g.scale(sc, sc);

    if (kind === 'scissors') {
      var snip = Math.sin(t * 16) * 0.22 * act;
      // 두 날
      for (var s = -1; s <= 1; s += 2) {
        g.save(); g.rotate(s * (0.28 + snip));
        g.beginPath(); g.moveTo(-4, s * 4); g.lineTo(40, s * 2.5); g.lineTo(12, s * 7); g.closePath();
        g.fillStyle = gradV(g, -10, 10, [[0, '#ffffff'], [0.5, '#cfd6e6'], [1, '#8e97ad']]); g.fill();
        g.strokeStyle = '#5c6480'; g.lineWidth = 1.6; g.stroke();
        g.restore();
      }
      // 손잡이 링
      g.beginPath(); g.arc(-14, -11, 10, 0, TAU); strokeCol(g, '#ff5f9e', 6);
      g.beginPath(); g.arc(-14, 11, 10, 0, TAU); strokeCol(g, '#ff8fc0', 6);
      circ(g, 0, 0, 4.5); fillCol(g, '#ffe27a');
    } else if (kind === 'brush') {
      g.rotate((o.angle || 0) + Math.sin(t * 9) * 0.18 * act);
      // 손잡이
      rr(g, -42, -6, 46, 12, 6); fillCol(g, '#2fb8aa');
      rr(g, -42, -6, 46, 5, 4); fillCol(g, '#66e0d0');
      // 패들
      rr(g, 0, -17, 40, 34, 14); fillCol(g, '#ffe9c8');
      rr(g, 2, -17, 36, 10, 8); fillCol(g, '#fff6e6');
      for (var b = 0; b < 5; b++) { line(g, 8 + b * 7, -10, 8 + b * 7, 12, '#d9a458', 2); }
      circ(g, -30, 0, 3); fillCol(g, '#ffe27a');
    } else if (kind === 'dryer') {
      g.rotate((o.angle || 0) - 0.15);
      rr(g, -28, -14, 40, 28, 12); fillCol(g, '#7bb8ff');
      rr(g, -28, -14, 40, 12, 8); fillCol(g, '#b9dbff');
      g.beginPath(); g.moveTo(10, -12); g.lineTo(34, -9); g.lineTo(34, 9); g.lineTo(10, 12); g.closePath(); fillCol(g, '#4f8fe0');
      rr(g, -22, 10, 16, 26, 7); fillCol(g, '#4f8fe0');
      circ(g, -6, 0, 6); fillCol(g, '#ffe27a');
      if (act > 0.05) {
        g.strokeStyle = 'rgba(255,255,255,' + (0.5 * act) + ')'; g.lineWidth = 3; g.lineCap = 'round';
        for (var w = 0; w < 3; w++) {
          g.beginPath(); g.moveTo(38, -6 + w * 6); g.quadraticCurveTo(48 + Math.sin(t * 12 + w) * 4, -6 + w * 6, 58, -4 + w * 5); g.stroke();
        }
      }
    } else if (kind === 'perfume') {
      rr(g, -16, -8, 32, 36, 10); fillCol(g, '#c79bff');
      rr(g, -16, -8, 32, 12, 8); fillCol(g, '#e3ccff');
      rr(g, -6, -20, 12, 14, 3); fillCol(g, '#ffe27a');
      circ(g, 0, -24, 8); fillCol(g, '#ff7ab8');
      rr(g, -10, 4, 20, 16, 5); fillCol(g, '#fff3ff');
      heart(g, 0, 12, 5); fillCol(g, '#ff5f9e');
      if (act > 0.05) {
        for (var m = 0; m < 5; m++) {
          var ma = -Math.PI / 2 + (m - 2) * 0.34;
          var md = 22 + (t * 26 % 16) + m * 2;
          circ(g, -24 + Math.cos(ma) * md, -8 + Math.sin(ma) * md, 4 + (m % 2) * 2);
          g.fillStyle = 'rgba(255,220,250,' + (0.65 * act) + ')'; g.fill();
        }
      }
    } else if (kind === 'trophy') {
      // 골든 시저 트로피 — 받침대 + 컵 + 가위
      rr(g, -30, 28, 60, 12, 4); fillCol(g, '#8a5a1e');
      rr(g, -24, 20, 48, 10, 4); fillCol(g, '#c98a2e');
      rr(g, -8, 6, 16, 16, 4); fillCol(g, '#e0a233');
      g.beginPath(); g.moveTo(-26, -34); g.lineTo(26, -34); g.quadraticCurveTo(24, 8, 0, 10); g.quadraticCurveTo(-24, 8, -26, -34); g.closePath();
      g.fillStyle = gradV(g, -34, 10, [[0, '#fff3a8'], [0.5, '#ffd23f'], [1, '#d98f14']]); g.fill();
      g.strokeStyle = '#a86a08'; g.lineWidth = 2.4; g.stroke();
      g.beginPath(); g.arc(-27, -22, 10, Math.PI * 0.5, Math.PI * 1.5); strokeCol(g, '#ffd23f', 5);
      g.beginPath(); g.arc(27, -22, 10, -Math.PI * 0.5, Math.PI * 0.5); strokeCol(g, '#ffd23f', 5);
      // 가위 심볼
      g.save(); g.translate(0, -20); g.scale(0.42, 0.42);
      for (var q = -1; q <= 1; q += 2) {
        g.save(); g.rotate(q * 0.3);
        g.beginPath(); g.moveTo(-4, q * 4); g.lineTo(40, q * 2.5); g.lineTo(12, q * 7); g.closePath(); fillCol(g, '#8a5a1e');
        g.restore();
      }
      circ(g, 0, 0, 5); fillCol(g, '#fff3a8');
      g.restore();
      sparkle(g, -32, -40, 7, '#fff7c2', 0.95);
      sparkle(g, 34, -28, 5, '#fff7c2', 0.85);
    } else if (kind === 'ribbon') {
      bow(g, 0, 0, 1.6, '#ff7ab8', '#fff0f6');
    } else if (kind === 'bell') {
      circ(g, 0, 0, 14); fillCol(g, '#ffd23f');
      line(g, -8, 3, 8, 3, '#a86a08', 2.4);
      circ(g, -4, -4, 3); fillCol(g, '#fff7c2');
    } else if (kind === 'star') {
      starPath(g, 0, 0, 16, 5, 0.46); fillCol(g, '#ffd23f');
      g.strokeStyle = '#a86a08'; g.lineWidth = 2; g.stroke();
    } else if (kind === 'heart') {
      heart(g, 0, 0, 12); fillCol(g, '#ff5f9e');
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  리듬 노트 · 홀드 리본
  // --------------------------------------------------------------------------
  var LANE_COL = [
    { main: '#38d3bd', light: '#c8fff5', dark: '#0e8a7c', glow: 'rgba(80,230,210,0.55)' },   // 0 = 브러시
    { main: '#ff6fa8', light: '#ffe0ee', dark: '#b52c6f', glow: 'rgba(255,120,180,0.55)' }   // 1 = 커트
  ];

  function drawNote(g, x, y, o) {
    o = o || {};
    var lane = o.lane === 1 ? 1 : 0;
    var c = LANE_COL[lane];
    var t = o.t || 0;
    var sc = o.scale == null ? 1 : o.scale;
    var gold = !!o.gold;
    g.save();
    g.translate(x, y);
    g.scale(sc, sc);
    if (o.glow > 0) {
      circ(g, 0, 0, 34 + 8 * o.glow); g.fillStyle = gold ? 'rgba(255,220,90,' + (0.35 * o.glow) + ')' : c.glow; g.fill();
      g.globalAlpha = 0.5 * o.glow;
      circ(g, 0, 0, 40 + 12 * o.glow); g.strokeStyle = gold ? '#ffe15c' : c.light; g.lineWidth = 3; g.stroke();
      g.globalAlpha = 1;
    }
    // 외곽 링
    circ(g, 0, 0, 27); fillCol(g, gold ? '#c98a0e' : c.dark);
    circ(g, 0, 0, 24); fillCol(g, gold ? gradRad(g, -6, -8, 2, 26, [[0, '#fff7c2'], [0.5, '#ffd23f'], [1, '#e8961a']]) : gradRad(g, -6, -8, 2, 26, [[0, c.light], [0.55, c.main], [1, c.dark]]));
    circ(g, 0, 0, 20); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2.5; g.stroke();
    // 아이콘
    g.save(); g.scale(0.36, 0.36);
    if (gold) drawTool(g, 0, 0, 'star', { scale: 1.3 });
    else if (lane === 0) drawTool(g, 6, 0, 'brush', {});
    else drawTool(g, 0, 0, 'scissors', {});
    g.restore();
    if (o.kind === 'holdHead' || o.kind === 'holdEnd') {
      // 홀드 표시 — 작은 화살표
      g.fillStyle = 'rgba(255,255,255,0.9)';
      var dir = o.kind === 'holdHead' ? 1 : -1;
      g.beginPath(); g.moveTo(0, dir * 19); g.lineTo(-8, dir * 9); g.lineTo(8, dir * 9); g.closePath(); g.fill();
    }
    g.restore();
  }

  function drawHoldBody(g, x, yTop, yBot, o) {
    o = o || {};
    var lane = o.lane === 1 ? 1 : 0;
    var c = LANE_COL[lane];
    var w = 15;
    g.save();
    g.globalAlpha = o.alpha == null ? 0.9 : o.alpha;
    rr(g, x - w, yTop, w * 2, Math.max(2, yBot - yTop), w);
    g.fillStyle = o.done ? 'rgba(255,255,255,0.35)' : (o.gold ? 'rgba(255,214,90,0.55)' : c.glow);
    g.fill();
    g.strokeStyle = o.gold ? 'rgba(255,240,170,0.9)' : c.light; g.lineWidth = 2; g.stroke();
    if (!o.done) {
      g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2; g.setLineDash([7, 7]);
      g.lineDashOffset = -((o.t || 0) * 40 % 14);
      g.beginPath(); g.moveTo(x, yTop + 10); g.lineTo(x, yBot - 10); g.stroke();
      g.setLineDash([]);
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  무대 배경 — 4개 대회
  // --------------------------------------------------------------------------
  function drawSalon(g, w, h, o) {
    o = o || {};
    var theme = o.theme || 'alley';
    var th = THEMES[theme] || THEMES.alley;
    var t = o.t || 0;
    var HZ = o.horizon || 468;
    var fever = o.fever || 0;
    g.save();

    // 하늘 / 벽
    var sky = g.createLinearGradient(0, 0, 0, HZ);
    for (var i = 0; i < th.sky.length; i++) sky.addColorStop(i / (th.sky.length - 1), th.sky[i]);
    g.fillStyle = sky; g.fillRect(0, 0, w, HZ);

    if (theme === 'alley') drawAlleyBg(g, w, HZ, t);
    else if (theme === 'plaza') drawPlazaBg(g, w, HZ, t);
    else if (theme === 'seoul') drawSeoulBg(g, w, HZ, t);
    else drawWorldBg(g, w, HZ, t);

    // 바닥
    var fl = g.createLinearGradient(0, HZ, 0, h);
    fl.addColorStop(0, th.floor[0]); fl.addColorStop(1, th.floor[1]);
    g.fillStyle = fl; g.fillRect(0, HZ, w, h - HZ);
    // 바닥 원근 라인
    g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 1.5;
    for (var k = 1; k < 8; k++) {
      var yy = HZ + Math.pow(k / 8, 1.6) * (h - HZ);
      g.beginPath(); g.moveTo(0, yy); g.lineTo(w, yy); g.stroke();
    }
    for (var m = -5; m <= 5; m++) {
      g.beginPath(); g.moveTo(w / 2 + m * 30, HZ); g.lineTo(w / 2 + m * 95, h); g.stroke();
    }
    // 무대 조명 원뿔
    for (var b = 0; b < 3; b++) {
      var bx = 70 + b * 125 + Math.sin(t * 0.7 + b * 2) * 24;
      g.beginPath(); g.moveTo(bx - 14, 0); g.lineTo(bx + 14, 0); g.lineTo(bx + 70, HZ + 40); g.lineTo(bx - 70, HZ + 40); g.closePath();
      g.fillStyle = 'rgba(255,246,200,' + (0.055 + fever * 0.09) + ')'; g.fill();
    }
    // 피버 오라
    if (fever > 0.01) {
      g.fillStyle = 'rgba(255,60,160,' + (0.10 * fever) + ')'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,230,120,' + (0.5 * fever) + ')'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    }
    g.restore();
  }

  function drawAlleyBg(g, w, HZ, t) {
    // 봄비 골목 — 아기자기한 동네 가게들 + 벚꽃잎
    // 구름
    g.fillStyle = 'rgba(255,255,255,0.75)';
    for (var c = 0; c < 4; c++) {
      var cx = (c * 132 + t * 6) % (w + 120) - 60, cy = 70 + c * 26;
      circ(g, cx, cy, 20); g.fill(); circ(g, cx + 22, cy + 5, 15); g.fill(); circ(g, cx - 20, cy + 6, 14); g.fill();
    }
    // 먼 언덕
    g.fillStyle = '#f7b7cf';
    g.beginPath(); g.moveTo(0, HZ); g.quadraticCurveTo(w * 0.25, HZ - 70, w * 0.55, HZ - 20); g.quadraticCurveTo(w * 0.8, HZ - 62, w, HZ - 14); g.lineTo(w, HZ); g.closePath(); g.fill();
    // 가게 4채
    var cols = ['#ffd3a8', '#c8f0e0', '#ffe0ef', '#e8dcff'];
    var awn = ['#ff7a8a', '#4fc3a1', '#ff9ecb', '#8f7bff'];
    for (var b = 0; b < 4; b++) {
      var bw = 104, bx = b * 100 - 8, bh = 112 + (b % 2) * 30, by = HZ - bh;
      rr(g, bx, by, bw, bh, 8); fillCol(g, cols[b]);
      // 지붕
      g.beginPath(); g.moveTo(bx - 6, by + 4); g.lineTo(bx + bw / 2, by - 30); g.lineTo(bx + bw + 6, by + 4); g.closePath(); fillCol(g, awn[b]);
      // 차양 줄무늬
      for (var s = 0; s < 5; s++) {
        g.beginPath(); g.moveTo(bx + s * 21, by + 12); g.lineTo(bx + s * 21 + 10, by + 12); g.lineTo(bx + s * 21 + 4, by + 34); g.lineTo(bx + s * 21 - 6, by + 34); g.closePath();
        fillCol(g, 'rgba(255,255,255,0.72)');
      }
      // 창문
      rr(g, bx + 16, by + 46, 28, 30, 5); fillCol(g, '#fff8e8');
      rr(g, bx + 58, by + 46, 28, 30, 5); fillCol(g, '#fff8e8');
      line(g, bx + 30, by + 46, bx + 30, by + 76, '#e0b98a', 2);
      line(g, bx + 72, by + 46, bx + 72, by + 76, '#e0b98a', 2);
      // 문
      rr(g, bx + 36, by + 84, 24, bh - 84, 5); fillCol(g, '#b9743a');
    }
    // 줄조명
    g.strokeStyle = '#8a5a3a'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, 48); g.quadraticCurveTo(w / 2, 96, w, 48); g.stroke();
    for (var l = 0; l < 10; l++) {
      var lx = 18 + l * 40, ly = 48 + Math.sin(l / 9 * Math.PI) * 34;
      circ(g, lx, ly + 8, 6); fillCol(g, ['#ffd166', '#ff8fab', '#7be0d6', '#c79bff'][l % 4]);
    }
    // 벚꽃잎
    for (var p = 0; p < 14; p++) {
      var px = (hash(p) * w + t * (12 + hash(p + 5) * 16)) % (w + 20) - 10;
      var py = (hash(p + 9) * HZ + t * (18 + hash(p + 3) * 14)) % HZ;
      g.save(); g.translate(px, py); g.rotate(t * 1.4 + p);
      ell(g, 0, 0, 5, 3); fillCol(g, p % 2 ? 'rgba(255,170,205,0.9)' : 'rgba(255,225,238,0.9)');
      g.restore();
    }
  }

  function drawPlazaBg(g, w, HZ, t) {
    // 여름 구청 광장 — 파란 하늘 · 해 · 구청 청사 · 만국기
    circ(g, 322, 66, 34); fillCol(g, 'rgba(255,245,200,0.95)');
    circ(g, 322, 66, 48); fillCol(g, 'rgba(255,245,200,0.28)');
    g.fillStyle = 'rgba(255,255,255,0.9)';
    for (var c = 0; c < 3; c++) {
      var cx = (c * 150 + 40 + t * 4) % (w + 140) - 60, cy = 84 + c * 22;
      circ(g, cx, cy, 18); g.fill(); circ(g, cx + 20, cy + 4, 14); g.fill(); circ(g, cx - 18, cy + 5, 12); g.fill();
    }
    // 구청 청사
    var bx = 100, by = HZ - 150, bw = 190, bh = 150;
    rr(g, bx, by, bw, bh, 4); fillCol(g, '#f3ead6');
    g.beginPath(); g.moveTo(bx - 10, by); g.lineTo(bx + bw / 2, by - 36); g.lineTo(bx + bw + 10, by); g.closePath(); fillCol(g, '#3b78c4');
    rr(g, bx + 70, by - 4, 50, 8, 3); fillCol(g, '#f3ead6');
    for (var col = 0; col < 5; col++) {
      rr(g, bx + 18 + col * 34, by + 26, 14, bh - 40, 3); fillCol(g, '#d9cdb2');
      for (var r2 = 0; r2 < 2; r2++) { rr(g, bx + 38 + col * 26, by + 26 + r2 * 40, 14, 24, 3); fillCol(g, '#9fd3ee'); }
    }
    rr(g, bx + 78, by + 92, 34, bh - 92, 4); fillCol(g, '#8a5a3a');
    // 나무
    for (var tr = 0; tr < 2; tr++) {
      var tx = tr === 0 ? 40 : 350, ty = HZ - 70;
      rr(g, tx - 6, ty, 12, 70, 4); fillCol(g, '#8a5a3a');
      circ(g, tx, ty - 18, 34); fillCol(g, '#4fbf7a'); circ(g, tx - 20, ty, 22); fillCol(g, '#5fd18c'); circ(g, tx + 22, ty - 2, 22); fillCol(g, '#46ae6c');
    }
    // 만국기
    g.strokeStyle = '#8a6a4a'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(w / 2, 86, w, 40); g.stroke();
    var fc = ['#ff5f7e', '#ffb347', '#ffe15c', '#5fd88a', '#4db8ff', '#a97bff'];
    for (var f = 0; f < 11; f++) {
      var fx = 16 + f * 36, fy = 40 + Math.sin((f + 0.5) / 11 * Math.PI) * 32;
      g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + 20, fy + 2); g.lineTo(fx + 10, fy + 20); g.closePath(); fillCol(g, fc[f % fc.length]);
    }
    // 분수 물줄기
    for (var s = 0; s < 5; s++) {
      var sx = 195 + (s - 2) * 12, sh = 22 + Math.abs(2 - s) * -4 + Math.sin(t * 4 + s) * 4;
      g.beginPath(); g.moveTo(sx, HZ - 6); g.quadraticCurveTo(sx + (s - 2) * 10, HZ - 10 - sh, sx + (s - 2) * 18, HZ - 2);
      strokeCol(g, 'rgba(180,235,255,0.8)', 3);
    }
  }

  function drawSeoulBg(g, w, HZ, t) {
    // 서울 네온 스테이지 — 스카이라인 + 네온 + 회전 스포트라이트
    // 별
    for (var s = 0; s < 20; s++) {
      var sx = hash(s) * w, sy = hash(s + 7) * 210;
      circ(g, sx, sy, 1.2 + hash(s + 2) * 1.2); fillCol(g, 'rgba(255,255,255,' + (0.35 + 0.5 * Math.abs(Math.sin(t * 1.4 + s))) + ')');
    }
    // 스카이라인
    for (var b = 0; b < 9; b++) {
      var bw = 40 + hash(b) * 24, bx = b * 44 - 8, bh = 90 + hash(b + 3) * 150, by = HZ - bh;
      rr(g, bx, by, bw, bh, 3); fillCol(g, b % 2 ? '#1a0d44' : '#22105a');
      for (var wy = 0; wy < 6; wy++) for (var wx = 0; wx < 3; wx++) {
        if (hash(b * 10 + wy * 3 + wx) > 0.45) {
          rr(g, bx + 7 + wx * 11, by + 12 + wy * 18, 6, 9, 1.5);
          fillCol(g, ['#ffd23f', '#63f0ff', '#ff6fd8'][Math.floor(hash(b + wy + wx) * 3)]);
        }
      }
    }
    // 네온 간판
    g.save(); g.shadowColor = '#ff4fd8'; g.shadowBlur = 16;
    g.strokeStyle = '#ff6fd8'; g.lineWidth = 4; g.lineCap = 'round';
    heart(g, 62, HZ - 178, 12); g.stroke();
    starPath(g, 320, HZ - 190, 16, 5, 0.46); g.stroke();
    g.restore();
    g.save(); g.shadowColor = '#63f0ff'; g.shadowBlur = 14;
    g.font = '900 20px ' + FONT; g.fillStyle = '#9ff6ff'; g.textAlign = 'center';
    g.fillText('SEOUL', 195, HZ - 168);
    g.restore();
    // 회전 스포트라이트 빔
    for (var l = 0; l < 4; l++) {
      var ang = Math.sin(t * 0.9 + l * 1.7) * 0.5;
      g.save(); g.translate(60 + l * 90, 0); g.rotate(ang);
      g.beginPath(); g.moveTo(-10, 0); g.lineTo(10, 0); g.lineTo(74, HZ); g.lineTo(-74, HZ); g.closePath();
      g.fillStyle = ['rgba(255,80,220,0.14)', 'rgba(100,230,255,0.14)', 'rgba(255,220,100,0.12)', 'rgba(160,120,255,0.14)'][l]; g.fill();
      g.restore();
    }
    // 색종이
    for (var p = 0; p < 16; p++) {
      var px = (hash(p + 11) * w + Math.sin(t + p) * 16) % w, py = (hash(p + 3) * HZ + t * (26 + hash(p) * 26)) % HZ;
      g.save(); g.translate(px, py); g.rotate(t * 2 + p);
      rr(g, -4, -2, 8, 4, 1.5); fillCol(g, ['#ff6fd8', '#63f0ff', '#ffe15c', '#a97bff'][p % 4]);
      g.restore();
    }
  }

  function drawWorldBg(g, w, HZ, t) {
    // 월드 독쇼 스타디움 — 관중석 불빛 + 대형 스크린 + 불꽃놀이
    // 불꽃놀이 (주기적)
    var fw = (t * 0.22) % 1;
    for (var f = 0; f < 2; f++) {
      var fx = f === 0 ? 82 : 312, fy = 120 + f * 26;
      var ph = (t * 0.5 + f * 0.42) % 1;
      var rad = 8 + ph * 52;
      var col = f === 0 ? '#ffd23f' : '#ff7ab8';
      g.globalAlpha = Math.max(0, 1 - ph);
      for (var r = 0; r < 12; r++) {
        var a = r / 12 * TAU + f;
        line(g, fx + Math.cos(a) * rad * 0.45, fy + Math.sin(a) * rad * 0.45, fx + Math.cos(a) * rad, fy + Math.sin(a) * rad, col, 3);
        circ(g, fx + Math.cos(a) * rad, fy + Math.sin(a) * rad, 3); fillCol(g, '#fff6c2');
      }
      g.globalAlpha = 1;
    }
    // 스타디움 아치
    g.fillStyle = '#0e1640';
    g.beginPath(); g.moveTo(0, HZ); g.lineTo(0, 210); g.quadraticCurveTo(w / 2, 60, w, 210); g.lineTo(w, HZ); g.closePath(); g.fill();
    // 관중석 (반짝이는 점들)
    for (var i = 0; i < 84; i++) {
      var row = Math.floor(i / 14), colI = i % 14;
      var cx = 14 + colI * 28 + (row % 2) * 14, cy = 250 + row * 34;
      var sw = 0.5 + 0.5 * Math.sin(t * 3.2 + i * 0.9);
      circ(g, cx, cy + Math.sin(t * 3 + i) * 2, 4.5); fillCol(g, 'rgba(255,255,255,' + (0.12 + 0.3 * sw) + ')');
      if (i % 5 === 0) { circ(g, cx + 8, cy - 2, 3); fillCol(g, ['#ffd23f', '#ff7ab8', '#63f0ff'][i % 3]); }
    }
    // 대형 스크린
    rr(g, 95, 34, 200, 84, 10); fillCol(g, '#101a4a');
    rr(g, 95, 34, 200, 84, 10); strokeCol(g, '#ffd23f', 4);
    g.font = '900 34px ' + FONT; g.textAlign = 'center'; g.fillStyle = '#ffe27a';
    g.fillText('WORLD SHOW', 195, 78);
    g.font = '800 14px ' + FONT; g.fillStyle = '#9ff6ff';
    g.fillText('★ 그랜드 펫 스타일리스트 ★', 195, 102);
    // 스포트라이트
    for (var l = 0; l < 4; l++) {
      var ang = Math.sin(t * 0.8 + l * 1.5) * 0.42;
      g.save(); g.translate(48 + l * 98, 120); g.rotate(ang);
      g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(70, HZ); g.lineTo(-70, HZ); g.closePath();
      g.fillStyle = ['rgba(255,220,100,0.16)', 'rgba(255,140,200,0.14)', 'rgba(120,230,255,0.14)', 'rgba(255,220,100,0.16)'][l]; g.fill();
      g.restore();
    }
    // 금색 색종이
    for (var p = 0; p < 18; p++) {
      var px = (hash(p + 21) * w + Math.sin(t + p) * 10) % w, py = (hash(p + 13) * HZ + t * (22 + hash(p) * 26)) % HZ;
      g.save(); g.translate(px, py); g.rotate(t * 2 + p);
      rr(g, -4, -2, 8, 4, 1.5); fillCol(g, p % 2 ? '#ffd23f' : '#fff3c2');
      g.restore();
    }
  }

  // --------------------------------------------------------------------------
  //  등급 스탬프
  // --------------------------------------------------------------------------
  var GRADE_COL = {
    S: { a: '#fff3b0', b: '#ffb703', ring: '#ffd23f', text: '#7a3c00' },
    A: { a: '#ffd0e4', b: '#ff4f9a', ring: '#ff7ab8', text: '#7a0f3c' },
    B: { a: '#c8fff5', b: '#2fb8aa', ring: '#5fd8c8', text: '#0b4a44' },
    C: { a: '#d6e4ff', b: '#5b8def', ring: '#8fb4ff', text: '#162f6b' },
    F: { a: '#e6e1ef', b: '#8f86a8', ring: '#b3aac7', text: '#3a3350' }
  };

  function drawGradeStamp(g, x, y, grade, o) {
    o = o || {};
    var c = GRADE_COL[grade] || GRADE_COL.C;
    var sc = o.scale == null ? 1 : (o.scale || 0);
    g.save();
    g.translate(x, y);
    g.rotate(-0.18);
    g.scale(sc, sc);
    if (o.alpha != null) g.globalAlpha *= o.alpha;
    circ(g, 0, 0, 44); fillCol(g, 'rgba(20,8,36,0.35)');
    circ(g, 0, 0, 40); fillCol(g, gradRad(g, -12, -14, 4, 46, [[0, c.a], [0.55, c.b], [1, c.ring]]));
    circ(g, 0, 0, 40); strokeCol(g, '#fff', 4);
    circ(g, 0, 0, 33); strokeCol(g, 'rgba(255,255,255,0.55)', 2);
    g.font = '900 48px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = c.text; g.fillText(grade === 'F' ? '패' : grade, 0, 3);
    if (grade === 'S') {
      for (var s = 0; s < 3; s++) {
        var a = -Math.PI / 2 + (s - 1) * 0.42;
        starPath(g, Math.cos(a) * 46, Math.sin(a) * 46, 6, 5, 0.46); fillCol(g, '#ffe27a');
      }
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  아이콘 — 18종 (HUD · 도감 · 버튼)
  // --------------------------------------------------------------------------
  function drawIcon(g, name, x, y, s, o) {
    o = o || {};
    var col = o.color || '#fff';
    var t = o.t || 0;
    g.save();
    g.translate(x, y);
    var sc = s / 24;
    g.scale(sc, sc);
    g.lineCap = 'round'; g.lineJoin = 'round';
    switch (name) {
      case 'paw': {
        ell(g, 0, 5, 10, 8.5); fillCol(g, col);
        ell(g, -11, -5, 4.4, 5.6, -0.4); fillCol(g, col);
        ell(g, -4, -11, 4.4, 5.8, -0.1); fillCol(g, col);
        ell(g, 4, -11, 4.4, 5.8, 0.1); fillCol(g, col);
        ell(g, 11, -5, 4.4, 5.6, 0.4); fillCol(g, col);
        break;
      }
      case 'star': starPath(g, 0, 0, 11, 5, 0.46); fillCol(g, col); break;
      case 'heart': heart(g, 0, 0, 9); fillCol(g, col); break;
      case 'music': {
        g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.6;
        g.beginPath(); g.arc(-6, 7, 4, 0, TAU); g.fill();
        g.beginPath(); g.arc(6, 4, 4, 0, TAU); g.fill();
        line(g, -3, 7, -3, -8, col, 2.6); line(g, 9, 4, 9, -11, col, 2.6);
        g.beginPath(); g.moveTo(-3, -8); g.lineTo(10, -12); g.lineTo(10, -7); g.lineTo(-3, -3); g.closePath(); g.fill();
        break;
      }
      case 'fire': {
        g.beginPath();
        g.moveTo(0, 12); g.bezierCurveTo(-11, 12, -12, 1, -5, -5); g.bezierCurveTo(-5, 0, -1, 0, -1, -6);
        g.bezierCurveTo(2, -2, 4, 1, 4, -3); g.bezierCurveTo(10, 2, 12, 10, 0, 12); g.closePath(); fillCol(g, col);
        break;
      }
      case 'crown': {
        g.beginPath(); g.moveTo(-10, 7); g.lineTo(-11, -5); g.lineTo(-5, 0); g.lineTo(0, -9); g.lineTo(5, 0); g.lineTo(11, -5); g.lineTo(10, 7); g.closePath(); fillCol(g, col);
        break;
      }
      case 'scissors': {
        g.save(); g.scale(0.42, 0.42);
        for (var q = -1; q <= 1; q += 2) {
          g.save(); g.rotate(q * 0.3);
          g.beginPath(); g.moveTo(-4, q * 4); g.lineTo(40, q * 2.5); g.lineTo(12, q * 7); g.closePath(); fillCol(g, col);
          g.restore();
        }
        circ(g, -14, -11, 9); strokeCol(g, col, 4);
        circ(g, -14, 11, 9); strokeCol(g, col, 4);
        g.restore();
        break;
      }
      case 'brush': {
        g.save(); g.scale(0.42, 0.42);
        rr(g, -42, -6, 46, 12, 6); fillCol(g, col);
        rr(g, 0, -17, 40, 34, 14); fillCol(g, col);
        g.restore();
        break;
      }
      case 'dryer': {
        g.save(); g.scale(0.46, 0.46);
        rr(g, -28, -14, 40, 28, 12); fillCol(g, col);
        g.beginPath(); g.moveTo(10, -12); g.lineTo(34, -9); g.lineTo(34, 9); g.lineTo(10, 12); g.closePath(); fillCol(g, col);
        rr(g, -22, 10, 16, 26, 7); fillCol(g, col);
        g.restore();
        break;
      }
      case 'perfume': {
        g.save(); g.scale(0.46, 0.46);
        rr(g, -16, -8, 32, 36, 10); fillCol(g, col);
        rr(g, -6, -22, 12, 14, 3); fillCol(g, col);
        circ(g, 0, -25, 7); fillCol(g, col);
        g.restore();
        break;
      }
      case 'trophy': {
        g.beginPath(); g.moveTo(-9, -9); g.lineTo(9, -9); g.quadraticCurveTo(8, 3, 0, 4); g.quadraticCurveTo(-8, 3, -9, -9); g.closePath(); fillCol(g, col);
        rr(g, -2, 4, 4, 5, 1); fillCol(g, col);
        rr(g, -6, 9, 12, 3.4, 1.4); fillCol(g, col);
        g.beginPath(); g.arc(-9, -5, 4, Math.PI * 0.5, Math.PI * 1.5); strokeCol(g, col, 2.2);
        g.beginPath(); g.arc(9, -5, 4, -Math.PI * 0.5, Math.PI * 0.5); strokeCol(g, col, 2.2);
        break;
      }
      case 'lock': {
        rr(g, -8, -2, 16, 13, 3); fillCol(g, col);
        g.beginPath(); g.arc(0, -4, 6, Math.PI, TAU); strokeCol(g, col, 2.8);
        break;
      }
      case 'check': {
        g.beginPath(); g.moveTo(-9, 1); g.lineTo(-3, 7); g.lineTo(9, -6); strokeCol(g, col, 3.4);
        break;
      }
      case 'gear': {
        circ(g, 0, 0, 6); strokeCol(g, col, 3);
        for (var k = 0; k < 8; k++) { var a2 = k * TAU / 8; line(g, Math.cos(a2) * 7, Math.sin(a2) * 7, Math.cos(a2) * 11, Math.sin(a2) * 11, col, 3.4); }
        break;
      }
      case 'pause': { rr(g, -7, -8, 5, 16, 1.5); fillCol(g, col); rr(g, 2, -8, 5, 16, 1.5); fillCol(g, col); break; }
      case 'play': { g.beginPath(); g.moveTo(-6, -9); g.lineTo(9, 0); g.lineTo(-6, 9); g.closePath(); fillCol(g, col); break; }
      case 'sparkle': sparkle(g, 0, 0, 11, col, 1); break;
      case 'note': {
        g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.4;
        circ(g, -4, 6, 4.4); g.fill(); line(g, 0, 6, 0, -9, col, 2.4);
        g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(8, -7, 9, 0); strokeCol(g, col, 2.4);
        break;
      }
      case 'flame': {
        g.beginPath(); g.moveTo(0, 11); g.bezierCurveTo(-9, 11, -10, 2, -4, -4); g.bezierCurveTo(-4, 1, 0, 1, 0, -5);
        g.bezierCurveTo(2, -1, 4, 2, 4, -2); g.bezierCurveTo(9, 3, 10, 9, 0, 11); g.closePath(); fillCol(g, col);
        break;
      }
    }
    g.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기
  // --------------------------------------------------------------------------
  return {
    PET_LIST: PET_LIST, PETS: PETS, STYLE_LIST: STYLE_LIST, STYLES: STYLES,
    TOOL_LIST: TOOL_LIST, TOOLS: TOOLS, EXPR_LIST: EXPR_LIST, EXPRS: EXPRS,
    THEME_LIST: THEME_LIST, THEMES: THEMES, LANE_COL: LANE_COL, GRADE_COL: GRADE_COL,
    drawPet: drawPet, drawTool: drawTool, drawNote: drawNote, drawHoldBody: drawHoldBody,
    drawSalon: drawSalon, drawGradeStamp: drawGradeStamp, drawIcon: drawIcon,
    sparkle: sparkle, heart: heart, starPath: starPath, bow: bow,
    rr: rr, ell: ell, circ: circ
  };
})();
