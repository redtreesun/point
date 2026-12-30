/*!
 * turbo-parcel-sprites.v2.js — [024] 터보 파셀 ULTRA v2.0 코드 아트 모듈
 * 「미드나잇 콜 — 터미널 024와 마지막 소포」
 *   v1.0 assets/code/turbo-parcel-sprites.js 는 그대로 보존(덮어쓰기 금지)
 *   원본 게임: games/024-turbo-parcel-v2.html (같은 아트 코드를 인라인으로 담음)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D 벡터 드로잉 · 외부 이미지 0 · shadowBlur 0):
 *   · v1.0 아트 전체(하늘 4구역 · 로우폴리 옥상 빌딩 · 쿠리어 쿠리 · 드론 핍 · 방해/목표 드론 · 보스 4종 ·
 *     목표 링 · 장애물 4종 · 소포 · 타이틀/허브 장면 · 초상화 7종 · 게임 데이터)
 *   · Portraits  — 초상화 9인(쿠리·핍·루나·브루트박스·레인바이퍼·모노레일러·스카이바론·MEGA-0·터미널 024)
 *                  × 감정 8종(calm·smile·laugh·angry·shock·sad·resolve·tear) 메달리온
 *   · StoryBg    — 10시퀀스 배송 터미널 배경(로우폴리 하늘 + 속도 스트리크 + 격자 바닥 + 스캔라인 + 024 워터마크)
 *   · FX         — 아케이드 임팩트 프레임 · 스피드 컷인 · 스캔라인
 *   · Scenes     — 타이틀 v2(스캔라인·코너 브래킷·v2.0 배지) · 진엔딩 카드 「24번 소포의 수취인」
 *   · PaletteFX  — 필터 6종 실시간 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: assets/code/turbo-parcel-sprites.v2.js 로드 → window.TurboParcelSpritesV2
 *   예) TurboParcelSpritesV2.Portraits.draw(ctx, 'kuri', 'resolve', 192, {t: 1.2});
 *       TurboParcelSpritesV2.StoryBg.draw(ctx, 'true_end', t);
 *       TurboParcelSpritesV2.setFilter('neon'); TurboParcelSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/turbo-parcel-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  var S = (function () {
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
  function poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) { if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); }
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.lineJoin = 'round'; ctx.stroke(); }
  }
  function circle(ctx, x, y, r, fill, stroke, lw) {
    ctx.beginPath(); ctx.arc(x, y, Math.max(0.01, r), 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
  }
  function glow(ctx, x, y, r, col, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
    g.addColorStop(0, hexA(col, a == null ? 0.55 : a));
    g.addColorStop(1, hexA(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, Math.max(1, r), 0, TAU); ctx.fill();
  }
  function lg(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }

  // ==========================================================================
  //  데이터
  // ==========================================================================
  SPR.PALETTE = {
    cyan: '#22E6FF', cyanDeep: '#0A8FB8', magenta: '#FF3E8E', orange: '#FF7A3C', gold: '#FFC93C',
    violet: '#7A4DFF', navy: '#0B1230', ink: '#070B1C', cream: '#FFF3E0', lime: '#9CFF57', red: '#FF3B5C',
    steel: '#7E8BC0', steelDark: '#3A4470', white: '#F5F7FF'
  };

  SPR.DISTRICTS = [
    {
      id: 'dawn', no: 1, name: '새벽 골목', en: 'DAWN ALLEY', sub: '제1구역 · 노을 골목 옥상', bossId: 'brutebox',
      speed: 212, length: 3300, par: 5500, reward: 90,
      sky: ['#1C1452', '#5A2C9E', '#E64B7C', '#FFAE5A'], sunMode: 'sun', sun: '#FFE08A', sun2: '#FF7A6B',
      far: '#2B1C66', near: '#170F3C', cloud: '#FF9A7A',
      roof: '#3B2A6E', roofTop: '#8A63E6', face: '#241B52', face2: '#110C2C',
      window: '#FFD873', neon: '#FFD24A', accent: '#FF7A3C', accent2: '#FF3E8E',
      gaps: [50, 92], width: [150, 250], hi: 32, obstacles: ['ac', 'laser'],
      desc: '새벽 노을 아래 낮은 골목 옥상 — 첫 배달 루트. 장애물은 실외기와 레이저 게이트뿐!'
    },
    {
      id: 'rain', no: 2, name: '비 오는 테크 빌딩', en: 'RAIN TECH ROW', sub: '제2구역 · 네온 시안 빗길', bossId: 'rainviper',
      speed: 232, length: 4100, par: 6800, reward: 140,
      sky: ['#03101E', '#092A48', '#0E5E78', '#18C8D8'], sunMode: 'moon', sun: '#D8F6FF', sun2: '#8EE9FF', rain: true,
      far: '#0C2B4A', near: '#06172C', cloud: '#5CE1F0',
      roof: '#123A55', roofTop: '#3BB7D8', face: '#0E2A45', face2: '#061426',
      window: '#7DF3FF', neon: '#22E6FF', accent: '#FF3E8E', accent2: '#22E6FF',
      gaps: [56, 100], width: [140, 232], hi: 36, obstacles: ['ac', 'laser', 'sign'],
      desc: '젖은 네온 불빛이 반짝이는 테크 빌딩 숲 — 간판 장애물과 드론 떼가 늘어난다.'
    },
    {
      id: 'monorail', no: 3, name: '하늘 모노레일', en: 'SKY MONORAIL', sub: '제3구역 · 하늘 선로 질주', bossId: 'monoracer',
      speed: 250, length: 4900, par: 8000, reward: 200,
      sky: ['#08183A', '#14507A', '#E8964A', '#FFD98A'], sunMode: 'bigsun', sun: '#FFE9A8', sun2: '#FF9A4A', monorail: true,
      far: '#1B3F66', near: '#0B2038', cloud: '#FFC98A',
      roof: '#2A3F74', roofTop: '#7CA2F0', face: '#1B2B55', face2: '#0A1530',
      window: '#FFE08A', neon: '#FFC93C', accent: '#22E6FF', accent2: '#FF7A3C',
      gaps: [62, 108], width: [130, 222], hi: 40, obstacles: ['laser', 'sign', 'crane', 'ac'],
      desc: '구름 위 모노레일 선로가 옥상을 가로지른다 — 크레인 훅과 간판을 슬라이드로 뚫어라.'
    },
    {
      id: 'skyport', no: 4, name: '궤도 스카이포트', en: 'ORBITAL SKYPORT', sub: '제4구역 · 지구 궤도 최종 배송', bossId: 'skybaron',
      speed: 268, length: 5700, par: 9200, reward: 280,
      sky: ['#02051A', '#0A1140', '#1A3C90', '#2E6BD8'], sunMode: 'earth', sun: '#7FD8FF', sun2: '#FFD98A', space: true,
      far: '#14235C', near: '#080E2A', cloud: '#9BB8FF',
      roof: '#2B2A6E', roofTop: '#9A7BFF', face: '#1A1950', face2: '#080724',
      window: '#FFD24A', neon: '#B58CFF', accent: '#22E6FF', accent2: '#FFC93C',
      gaps: [68, 114], width: [122, 212], hi: 42, obstacles: ['laser', 'sign', 'crane', 'ac'],
      desc: '지구가 발밑으로 펼쳐진 궤도 스카이포트 — 최종 구역, 최고 속도로 최후의 배달을 완수하라.'
    }
  ];

  SPR.BOSSES = [
    {
      id: 'brutebox', no: 1, name: '브루트박스', title: '덩크 메크', hp: 140, cycle: [3.3, 2.8, 2.3], openDur: [1.7, 1.55, 1.4],
      color: '#FF8A3C', color2: '#FFD24A', dark: '#5A2A12',
      desc: '메가택배 1번기 — 자기 몸집만 한 특대 소포를 내리찍는 육중한 덩크 메크',
      line: '특대 소포 직배송이냐? 1톤짜리 받아라!'
    },
    {
      id: 'rainviper', no: 2, name: '레인바이퍼', title: '스플래시 메크', hp: 220, cycle: [3.0, 2.5, 2.0], openDur: [1.6, 1.45, 1.3],
      color: '#1FE0D0', color2: '#FF3E8E', dark: '#0A4A60',
      desc: '메가택배 2번기 — 빗줄기처럼 비스듬히 내려오는 물총 메크',
      line: '젖은 소포는 반품이야. 비 맞고 녹아 버려라!'
    },
    {
      id: 'monoracer', no: 3, name: '모노레일러', title: '레일 메크', hp: 300, cycle: [2.7, 2.2, 1.8], openDur: [1.5, 1.35, 1.2],
      color: '#7CA2F0', color2: '#FFC93C', dark: '#1B2B55',
      desc: '메가택배 3번기 — 하늘 선로를 타고 돌진하는 열차형 메크',
      line: '다음 역은 내 물류 창고다. 승객 전원 하차!'
    },
    {
      id: 'skybaron', no: 4, name: '스카이바론', title: '오비탈 메크', hp: 400, cycle: [2.4, 1.9, 1.5], openDur: [1.5, 1.35, 1.2],
      color: '#B58CFF', color2: '#FFD24A', dark: '#2A1A6A',
      desc: '메가택배 총수 — 궤도에서 도시 배송을 독점하려는 최종 보스',
      line: '궤도까지 배달이라니. 집배원 주제에 건방지군 — 궤도 이탈시켜 주지!'
    }
  ];

  SPR.UPGRADES = [
    { id: 'scooter', icon: '🛵', name: '터보 스쿠터', short: '스쿠터', desc: '이동 속도 +4%/Lv · 점프력 +3%/Lv', cur: '주행 속도·점프', costs: [60, 140, 260, 440] },
    { id: 'drone', icon: '🛸', name: '보조 드론 핍', short: '드론', desc: '자동공격 간격 -0.35초/Lv · 핍 피해 +3/Lv', cur: '핍 자동공격', costs: [60, 140, 260, 440] },
    { id: 'box', icon: '📦', name: '특제 소포 상자', short: '상자', desc: 'TOSS 피해 +12%/Lv · TOSS 사거리 +6%/Lv', cur: 'TOSS 피해·사거리', costs: [60, 140, 260, 440] },
    { id: 'boost', icon: '⚡', name: '니트로 부스터', short: '부스터', desc: '니트로 최대 +12/Lv · 슬라이드 +0.1초/Lv · 슬라이드 피해 +15%/Lv', cur: '니트로·슬라이드', costs: [60, 140, 260, 440] }
  ];

  SPR.CODEX = [
    { id: 'standard', icon: '📦', name: '일반 소포', how: '첫 배달 성공', bonus: '점수 +5%', desc: '골목 배달의 기본. 테이프 한 줄의 정직한 소포.' },
    { id: 'express', icon: '⚡', name: '급행 소포', how: 'PERFECT 5회 누적', bonus: 'TOSS 사거리 +8%', desc: '늦으면 반값. 빠른 손이 전부인 노란 소포.' },
    { id: 'registered', icon: '📮', name: '특급 등기', how: '콤보 5 달성', bonus: '점수 +8%', desc: '도장 한 번에 책임 배달. 콤보가 끊기면 안 된다.' },
    { id: 'fragile', icon: '🍷', name: '깨짐 주의', how: '드론 3대 격추', bonus: '드론 격추 점수 ×2', desc: '조심조심… 이지만 방해 드론에 던지는 건 예외다.' },
    { id: 'cool', icon: '🧊', name: '냉동 보냉', how: '구역 2 클리어', bonus: '최대 체력 +15', desc: '비 맞는 테크 빌딩에서도 내용물은 꽁꽁.' },
    { id: 'cushion', icon: '🫧', name: '폭신 쿠션', how: 'PERFECT 15회 누적', bonus: '받는 피해 -10%', desc: '뽁뽁이 세 겹 — 넘어져도 덜 아프다.' },
    { id: 'holo', icon: '🔮', name: '홀로그램 소포', how: '콤보 10 달성', bonus: '점수 +12%', desc: '손에 잡히지 않는 빛의 소포. 콤보가 길어지면 보인다.' },
    { id: 'rocket', icon: '🚀', name: '로켓 배송', how: '구역 3 클리어', bonus: '니트로 획득 +15%', desc: '모노레일을 탄 로켓 배달 — 니트로가 더 빨리 찬다.' },
    { id: 'gold', icon: '🏆', name: '골드 패키지', how: 'S 랭크 1회 달성', bonus: '크레딧 +15%', desc: '금박 테이프의 전설 소포. S 랭크의 증표.' },
    { id: 'mystery', icon: '❓', name: '미스터리 박스', how: '드론 12대 격추', bonus: '핍 자동공격 +1발', desc: '뭐가 들었는지는 열어 봐야 아는 상자. 핍이 좋아한다.' },
    { id: 'orbital', icon: '🛰️', name: '궤도 소포', how: '구역 4 클리어', bonus: '모든 피해 +10%', desc: '대기권 재돌입 포장이 된 스카이포트 특산품.' },
    { id: 'core', icon: '💎', name: '코어 소포', how: '보스 4종 격파', bonus: '점수 +20% · TOSS 피해 +15%', desc: '메가택배의 코어를 담았다는 최종 소포. 네 구역의 마침표.' }
  ];

  SPR.PARCEL_KINDS = ['orange', 'cyan', 'pink', 'gold', 'violet'];
  SPR.PARCEL_COLORS = {
    orange: ['#FFB05A', '#FF7A3C', '#C2451A', '#FFE9C8'],
    cyan: ['#8CF4FF', '#22E6FF', '#0A7DA8', '#E8FCFF'],
    pink: ['#FF9AC8', '#FF3E8E', '#A81A5C', '#FFE4F0'],
    gold: ['#FFE58A', '#FFC93C', '#B8801A', '#FFF6D8'],
    violet: ['#C9B0FF', '#7A4DFF', '#3D1F9E', '#EFE8FF']
  };

  SPR.CHARS = {
    kuri: { id: 'kuri', name: '쿠리', role: '터보 파셀 신입 기사', color: '#22E6FF', color2: '#FF7A3C' },
    pip: { id: 'pip', name: '핍', role: '보조 드론', color: '#FFF3E0', color2: '#22E6FF' },
    luna: { id: 'luna', name: '루나', role: '터보 파셀 조합장', color: '#7A4DFF', color2: '#FFC93C' },
    brutebox: { id: 'brutebox', name: '브루트박스', role: '메가택배 1번기', color: '#FF8A3C', color2: '#FFD24A' },
    rainviper: { id: 'rainviper', name: '레인바이퍼', role: '메가택배 2번기', color: '#1FE0D0', color2: '#FF3E8E' },
    monoracer: { id: 'monoracer', name: '모노레일러', role: '메가택배 3번기', color: '#7CA2F0', color2: '#FFC93C' },
    skybaron: { id: 'skybaron', name: '스카이바론', role: '메가택배 총수', color: '#B58CFF', color2: '#FFD24A' }
  };

  SPR.districtById = function (id) { for (var i = 0; i < SPR.DISTRICTS.length; i++) if (SPR.DISTRICTS[i].id === id) return SPR.DISTRICTS[i]; return SPR.DISTRICTS[0]; };
  SPR.bossById = function (id) { for (var i = 0; i < SPR.BOSSES.length; i++) if (SPR.BOSSES[i].id === id) return SPR.BOSSES[i]; return SPR.BOSSES[0]; };

  // ==========================================================================
  //  하늘 · 원경 스카이라인
  // ==========================================================================
  function drawSunFacet(ctx, cx, cy, r, t, colA, colB, stripeCol) {
    glow(ctx, cx, cy, r * 2.6, colA, 0.42);
    var n = 12, pts = [];
    for (var i = 0; i < n; i++) { var a = (i / n) * TAU + t * 0.05; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    // faceted disc
    for (var j = 0; j < n; j++) {
      poly(ctx, [[cx, cy], pts[j], pts[(j + 1) % n]], j % 2 ? colA : colB);
    }
    // retro stripe cuts
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    for (var s = 0; s < 5; s++) {
      var sy = cy + r * 0.12 + s * r * 0.2;
      ctx.fillStyle = hexA(stripeCol || '#3A1A5E', 0.55 + s * 0.08);
      ctx.fillRect(cx - r, sy, r * 2, r * (0.045 + s * 0.022));
    }
    ctx.restore();
    // rays
    for (var k = 0; k < 10; k++) {
      var ra = (k / 10) * TAU + t * 0.12;
      var r1 = r * 1.22, r2 = r * (1.5 + (k % 2) * 0.16);
      poly(ctx, [
        [cx + Math.cos(ra - 0.055) * r1, cy + Math.sin(ra - 0.055) * r1],
        [cx + Math.cos(ra) * r2, cy + Math.sin(ra) * r2],
        [cx + Math.cos(ra + 0.055) * r1, cy + Math.sin(ra + 0.055) * r1]
      ], hexA(colA, 0.26));
    }
  }
  function drawMoonFacet(ctx, cx, cy, r, t, col) {
    glow(ctx, cx, cy, r * 2.4, col, 0.3);
    circle(ctx, cx, cy, r, lg(ctx, cx - r, cy - r, cx + r, cy + r, [[0, '#F4FCFF'], [1, '#9FD8F0']]));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    poly(ctx, [[cx - r, cy - r * 0.3], [cx - r * 0.2, cy - r * 0.55], [cx + r * 0.1, cy - r * 0.1], [cx - r * 0.5, cy + r * 0.2]], 'rgba(120,170,200,0.35)');
    poly(ctx, [[cx + r * 0.1, cy + r * 0.05], [cx + r * 0.7, cy - r * 0.2], [cx + r, cy + r * 0.4], [cx + r * 0.3, cy + r * 0.7]], 'rgba(120,170,200,0.28)');
    ctx.restore();
    // rim
    ctx.beginPath(); ctx.arc(cx, cy, r, -0.6, 0.9); ctx.strokeStyle = hexA('#FFFFFF', 0.65); ctx.lineWidth = 2; ctx.stroke();
  }
  function drawEarth(ctx, t, W, H) {
    var cx = W * 0.5, cy = H * 1.06, R = W * 1.05;
    glow(ctx, cx, cy - R * 0.98, W * 0.5, '#4FA8FF', 0.35);
    // atmosphere
    circle(ctx, cx, cy, R + 10, hexA('#5AC8FF', 0.35));
    circle(ctx, cx, cy, R + 4, hexA('#8FE0FF', 0.55));
    circle(ctx, cx, cy, R, lg(ctx, 0, cy - R, 0, cy, [[0, '#2E6BD8'], [0.5, '#17459E'], [1, '#0B2460']]));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    // faceted continents
    var rnd = mulberry32(4242);
    for (var i = 0; i < 14; i++) {
      var a = rnd() * Math.PI - Math.PI, d = R * (0.86 + rnd() * 0.1);
      var bx = cx + Math.cos(a) * d, by = cy + Math.sin(a) * d;
      if (by > H * 0.66) continue;
      var w = 24 + rnd() * 40, h = 10 + rnd() * 16;
      poly(ctx, [[bx - w, by], [bx - w * 0.3, by - h], [bx + w * 0.4, by - h * 0.7], [bx + w, by + h * 0.2], [bx, by + h * 0.6]], hexA(i % 2 ? '#3BD08A' : '#2BA86E', 0.75));
    }
    // orbital ring
    ctx.strokeStyle = hexA('#FFD24A', 0.5); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx, cy - R * 0.86, W * 0.78, 30, 0, 0, TAU); ctx.stroke();
    var sa = (t * 0.6) % TAU;
    circle(ctx, cx + Math.cos(sa) * W * 0.78, cy - R * 0.86 + Math.sin(sa) * 30, 4, '#FFE08A');
    ctx.restore();
  }
  function facetCloud(ctx, x, y, w, col, a) {
    var h = w * 0.34;
    poly(ctx, [[x - w * 0.5, y], [x - w * 0.28, y - h * 0.8], [x + w * 0.02, y - h], [x + w * 0.3, y - h * 0.62], [x + w * 0.5, y], [x + w * 0.1, y + h * 0.16], [x - w * 0.24, y + h * 0.14]], hexA(col, a));
    poly(ctx, [[x - w * 0.28, y - h * 0.8], [x + w * 0.02, y - h], [x + w * 0.06, y - h * 0.5], [x - w * 0.2, y - h * 0.42]], hexA('#FFFFFF', a * 0.32));
  }
  function drawSkyline(ctx, d, t, W, H, camX) {
    var base = H * 0.72;
    // faceted far hills (non-space)
    if (!d.space) {
      var hr = mulberry32(31 + d.no * 11);
      ctx.fillStyle = hexA(d.far, 0.85);
      for (var m = 0; m < 6; m++) {
        var mx = ((hr() * (W + 240) - camX * 0.08) % (W + 240) + W + 240) % (W + 240) - 120;
        var mw = 90 + hr() * 110, mh = 46 + hr() * 70;
        poly(ctx, [[mx - mw, base + 10], [mx - mw * 0.25, base - mh], [mx + mw * 0.2, base - mh * 0.72], [mx + mw, base + 10]], hexA(d.far, 0.62));
        poly(ctx, [[mx - mw * 0.25, base - mh], [mx + mw * 0.2, base - mh * 0.72], [mx + mw * 0.1, base]], hexA('#FFFFFF', 0.07));
      }
    }
    for (var layer = 0; layer < 2; layer++) {
      var par = layer ? 0.32 : 0.16;
      var step = layer ? 38 : 30;
      var col = layer ? d.near : d.far;
      var rnd = mulberry32(101 + layer * 97 + d.no * 13);
      var span = W + step * 4;
      var shift = ((camX * par) % step + step) % step;
      var n = Math.ceil(span / step) + 1;
      for (var i = 0; i < n; i++) {
        var wx = i * step - shift - step * 2;
        var r1 = rnd(), r2 = rnd(), r3 = rnd(), r4 = rnd();
        var bh = (layer ? 46 : 30) + r1 * (layer ? 96 : 66);
        var top = base - bh;
        ctx.fillStyle = hexA(col, layer ? 0.95 : 0.8);
        ctx.fillRect(wx, top, step - 3, bh + 90);
        if (r2 > 0.55) { // antenna
          ctx.fillRect(wx + (step - 3) * 0.5, top - 12 - r3 * 10, 2, 14 + r3 * 10);
          ctx.fillStyle = hexA(d.accent2, 0.8); ctx.fillRect(wx + (step - 3) * 0.5 - 1, top - 14 - r3 * 10, 4, 3);
        }
        if (layer) {
          // tiny lit windows
          var cols2 = 3, rows2 = Math.floor(bh / 16);
          for (var c = 0; c < cols2; c++) for (var rw = 0; rw < rows2; rw++) {
            if (r4 > 0.52 && ((i * 7 + c * 3 + rw * 5) % 4 === 0)) {
              ctx.fillStyle = hexA(d.window, 0.55);
              ctx.fillRect(wx + 5 + c * (step - 13) / cols2, top + 8 + rw * 15, 4, 5);
            }
          }
        }
      }
    }
  }

  SPR.drawSky = function (ctx, d, t, W, H, camX) {
    camX = camX || 0;
    var hy = H * 0.78;
    ctx.fillStyle = lg(ctx, 0, 0, 0, hy, [[0, d.sky[0]], [0.4, d.sky[1]], [0.74, d.sky[2]], [1, d.sky[3]]]);
    ctx.fillRect(0, 0, W, H);

    if (d.space) {
      var sr = mulberry32(909);
      for (var i = 0; i < 90; i++) {
        var sx = sr() * W, sy = sr() * H * 0.72, ss = sr() * 1.6 + 0.4;
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + i * 1.7));
        ctx.fillStyle = hexA(i % 5 === 0 ? '#FFE08A' : '#CFE6FF', tw);
        ctx.fillRect(sx, sy, ss, ss);
      }
      // aurora ribbons
      for (var a = 0; a < 3; a++) {
        ctx.beginPath();
        var col = ['#4CFFD0', '#7A8CFF', '#FF7AD0'][a];
        for (var x = 0; x <= W; x += 10) {
          var yy = 150 + a * 34 + Math.sin(x * 0.018 + t * 0.7 + a * 1.9) * 22 + Math.sin(x * 0.05 - t * 0.5) * 8;
          if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.strokeStyle = hexA(col, 0.28); ctx.lineWidth = 12 - a * 3; ctx.lineCap = 'round'; ctx.stroke();
        ctx.strokeStyle = hexA(col, 0.16); ctx.lineWidth = 26 - a * 6; ctx.stroke();
      }
      drawEarth(ctx, t, W, H);
    } else if (d.sunMode === 'sun') {
      drawSunFacet(ctx, W * 0.70, H * 0.40, 62, t, d.sun, d.sun2, '#5A2A8E');
    } else if (d.sunMode === 'moon') {
      var sr2 = mulberry32(55);
      for (var s2 = 0; s2 < 46; s2++) {
        var x2 = sr2() * W, y2 = sr2() * H * 0.42;
        ctx.fillStyle = hexA('#CBEBFF', 0.25 + 0.4 * Math.abs(Math.sin(t + s2)));
        ctx.fillRect(x2, y2, 1.6, 1.6);
      }
      drawMoonFacet(ctx, W * 0.74, H * 0.25, 40, t, d.sun);
    } else if (d.sunMode === 'bigsun') {
      // huge setting sun on horizon
      var sx3 = W * 0.5, sy3 = H * 0.56, r3 = 118;
      glow(ctx, sx3, sy3, r3 * 2.4, d.sun, 0.45);
      ctx.save(); ctx.beginPath(); ctx.arc(sx3, sy3, r3, 0, TAU); ctx.clip();
      for (var j = 0; j < 12; j++) {
        var a0 = Math.PI + (j / 12) * Math.PI, a1 = Math.PI + ((j + 1) / 12) * Math.PI;
        poly(ctx, [[sx3, sy3], [sx3 + Math.cos(a0) * r3, sy3 + Math.sin(a0) * r3], [sx3 + Math.cos(a1) * r3, sy3 + Math.sin(a1) * r3]], j % 2 ? d.sun : d.sun2);
      }
      for (var s3 = 0; s3 < 7; s3++) {
        ctx.fillStyle = hexA('#1B4E7A', 0.62 + s3 * 0.03);
        ctx.fillRect(sx3 - r3, sy3 - 8 + s3 * 17, r3 * 2, 3 + s3 * 1.4);
      }
      ctx.restore();
    }

    // facet clouds
    if (!d.space) {
      var cr = mulberry32(700 + d.no * 17);
      for (var c2 = 0; c2 < 5; c2++) {
        var cw = 70 + cr() * 90, cx0 = cr() * (W + 200), cy0 = 130 + cr() * 190, cs = 6 + cr() * 8;
        var cx2 = ((cx0 - camX * 0.12 + t * cs) % (W + 260) + W + 260) % (W + 260) - 130;
        facetCloud(ctx, cx2, cy0, cw, d.cloud || '#FFFFFF', d.rain ? 0.22 : 0.34);
      }
    }

    if (d.monorail) {
      // elevated monorail viaduct across the sky
      var my = H * 0.455;
      ctx.fillStyle = hexA('#0B1F38', 0.9);
      ctx.fillRect(0, my, W, 10);
      ctx.fillStyle = hexA('#FFC93C', 0.5); ctx.fillRect(0, my, W, 2);
      var pr = mulberry32(19);
      for (var p = 0; p < 6; p++) {
        var px0 = ((p * 92 - camX * 0.3) % (W + 120) + W + 120) % (W + 120) - 60;
        ctx.fillStyle = hexA('#0B1F38', 0.85); ctx.fillRect(px0, my + 8, 8, H * 0.42);
      }
      var tx = ((t * 120 - camX * 0.3) % (W + 260) + W + 260) % (W + 260) - 130;
      ctx.fillStyle = '#E8F4FF'; rr(ctx, tx, my - 22, 96, 20, 8); ctx.fill();
      ctx.fillStyle = '#22E6FF'; rr(ctx, tx + 6, my - 17, 22, 8, 3); ctx.fill();
      ctx.fillStyle = '#0B1F38'; for (var wq = 0; wq < 5; wq++) ctx.fillRect(tx + 36 + wq * 11, my - 17, 7, 8);
      ctx.fillStyle = '#FF3E8E'; ctx.fillRect(tx + 84, my - 26, 6, 6);
    }
    if (d.rain) {
      ctx.strokeStyle = hexA('#B8F4FF', 0.34); ctx.lineWidth = 1.1;
      var rr0 = mulberry32(88);
      for (var q = 0; q < 64; q++) {
        var rx = ((rr0() * (W + 80) + t * (70 + (q % 4) * 22)) % (W + 80)) - 40;
        var ry = ((rr0() * H * 0.82 + t * (460 + (q % 5) * 70)) % (H * 0.82));
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 15); ctx.stroke();
      }
    }
    drawSkyline(ctx, d, t, W, H, camX);
    // deep canyon haze below the horizon so gaps between buildings read as a drop
    ctx.fillStyle = lg(ctx, 0, H * 0.72, 0, H, [[0, 'rgba(4,7,20,0)'], [0.4, 'rgba(4,7,20,0.72)'], [1, 'rgba(4,7,20,0.97)']]);
    ctx.fillRect(0, H * 0.72, W, H * 0.28);
  };

  // ==========================================================================
  //  로우폴리 옥상 빌딩
  // ==========================================================================
  SPR.drawBuilding = function (ctx, x, roofY, w, bottomY, d, seed, t) {
    var DEPTH = 13;
    var rnd = mulberry32((seed | 0) * 7919 + 17);
    // drop shadow behind
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + 5, roofY + 6, w, bottomY - roofY);
    // top face (iso parallelogram)
    poly(ctx, [[x, roofY], [x + DEPTH, roofY - DEPTH], [x + w + DEPTH, roofY - DEPTH], [x + w, roofY]],
      lg(ctx, x, roofY - DEPTH, x + w, roofY, [[0, d.roofTop], [1, d.roof]]), hexA(d.neon, 0.5), 1.3);
    // top face facet lines
    ctx.strokeStyle = hexA('#FFFFFF', 0.12); ctx.lineWidth = 1;
    for (var fl = 1; fl < 4; fl++) {
      var fx = x + (w * fl) / 4;
      ctx.beginPath(); ctx.moveTo(fx, roofY); ctx.lineTo(fx + DEPTH, roofY - DEPTH); ctx.stroke();
    }
    // front face
    ctx.fillStyle = lg(ctx, 0, roofY, 0, bottomY, [[0, d.face], [1, d.face2]]);
    ctx.fillRect(x, roofY, w, bottomY - roofY);
    // front face facet (left light, right dark triangle)
    poly(ctx, [[x, roofY], [x + w * 0.45, roofY], [x + w * 0.3, bottomY], [x, bottomY]], 'rgba(255,255,255,0.045)');
    poly(ctx, [[x + w * 0.78, roofY], [x + w, roofY], [x + w, bottomY], [x + w * 0.9, bottomY]], 'rgba(0,0,0,0.22)');
    // neon edge strip
    ctx.fillStyle = hexA(d.neon, 0.9); ctx.fillRect(x, roofY, w, 2.5);
    glow(ctx, x + w * 0.5, roofY + 2, w * 0.5, d.neon, 0.14);
    // side accents
    ctx.fillStyle = hexA(d.accent, 0.8); ctx.fillRect(x, roofY, 2.5, bottomY - roofY);
    ctx.fillStyle = hexA(d.accent2, 0.55); ctx.fillRect(x + w - 2.5, roofY, 2.5, bottomY - roofY);
    // window grid
    var cellW = 23, cellH = 25, mx = 8;
    var cols = Math.max(1, Math.floor((w - mx * 2) / cellW));
    var offX = x + (w - cols * cellW) / 2;
    var rows = Math.max(1, Math.ceil((bottomY - roofY - 16) / cellH));
    var litCols = [d.window, '#22E6FF', '#FF3E8E', '#FFD24A'];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var lit = rnd() < 0.5;
        var wx = offX + c * cellW + (cellW - 13) / 2, wy = roofY + 15 + r * cellH;
        if (wy + 15 > bottomY - 2) continue;
        var wc = litCols[Math.floor(rnd() * 4) & 3];
        ctx.fillStyle = '#080C20';
        rr(ctx, wx - 1.5, wy - 1.5, 16, 17, 2.5); ctx.fill();
        if (lit) {
          ctx.fillStyle = hexA(wc, 0.92); rr(ctx, wx, wy, 13, 14, 2); ctx.fill();
          ctx.fillStyle = hexA('#FFFFFF', 0.4); ctx.fillRect(wx + 1.5, wy + 1.5, 4, 5);
          // light spill
          glow(ctx, wx + 6.5, wy + 7, 16, wc, 0.18);
        } else {
          ctx.fillStyle = hexA('#1B2450', 0.9); rr(ctx, wx, wy, 13, 14, 2); ctx.fill();
          ctx.fillStyle = hexA('#5A6AA8', 0.35); ctx.fillRect(wx + 4, wy, 1.5, 14);
        }
      }
    }
    // pipe lines
    ctx.fillStyle = hexA('#000000', 0.3); ctx.fillRect(x + w * 0.5 - 1, roofY + 3, 2, bottomY - roofY);
  };

  // ==========================================================================
  //  주인공 쿠리 · 보조 드론 핍
  // ==========================================================================
  SPR.drawCourier = function (ctx, x, y, st, t) {
    st = st || {};
    var state = st.state || 'run';
    var invuln = st.invuln || 0;
    ctx.save();
    ctx.translate(x, y);
    if (invuln > 0 && Math.floor(t * 22) % 2 === 0) ctx.globalAlpha = 0.42;
    // shadow on roof
    if (state !== 'slide') {
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath(); ctx.ellipse(0, 2.5, 15, 4, 0, 0, TAU); ctx.fill();
    }
    // slide speed streak behind
    if (state === 'slide') {
      ctx.fillStyle = hexA('#22E6FF', 0.75);
      poly(ctx, [[-44, -26], [-10, -22], [-10, -6], [-52, -10]], hexA('#22E6FF', 0.55));
      poly(ctx, [[-34, -18], [0, -16], [0, -6], [-40, -8]], hexA('#FFFFFF', 0.5));
    }
    if (state === 'slide') { ctx.translate(0, -13); ctx.rotate(-1.12); ctx.translate(0, 13); }

    var run = state === 'run';
    var cyc = run ? Math.sin(t * 15) : 0;
    var bob = run ? Math.abs(Math.sin(t * 15)) * -2.2 : 0;
    var air = state === 'jump' || state === 'cheer';
    ctx.translate(0, bob);

    // === scarf ribbon (behind)
    var wob = Math.sin(t * 9) * 3;
    ctx.beginPath();
    ctx.moveTo(-3, -43);
    ctx.quadraticCurveTo(-16, -44 + wob, -27, -39 - wob);
    ctx.quadraticCurveTo(-19, -36 + wob, -6, -39);
    ctx.closePath(); ctx.fillStyle = '#FF3E8E'; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, -40);
    ctx.quadraticCurveTo(-18, -33 - wob, -25, -30 + wob);
    ctx.quadraticCurveTo(-17, -31, -7, -36);
    ctx.closePath(); ctx.fillStyle = '#FF7AB8'; ctx.fill();

    // === backpack parcel stack
    var pw = 14, ph = 13, pd = 5;
    var bx0 = -17, by0 = -39;
    ctx.fillStyle = '#FF7A3C'; rr(ctx, bx0, by0, pw, ph, 2.5); ctx.fill();
    poly(ctx, [[bx0, by0], [bx0 + pd, by0 - pd], [bx0 + pw + pd, by0 - pd], [bx0 + pw, by0]], '#FFB05A');
    ctx.fillStyle = '#FFF3E0'; ctx.fillRect(bx0 + pw * 0.42, by0, 2.4, ph); ctx.fillRect(bx0, by0 + ph * 0.42, pw, 2.2);
    ctx.fillStyle = '#FFD24A'; rr(ctx, bx0 - 1, by0 - 15, 11, 10, 2); ctx.fill();
    poly(ctx, [[bx0 - 1, by0 - 15], [bx0 + 3, by0 - 18], [bx0 + 14, by0 - 18], [bx0 + 10, by0 - 15]], '#FFE58A');
    ctx.fillStyle = '#FF3E8E'; ctx.fillRect(bx0 + 3.5, by0 - 15, 1.8, 10);

    // === legs
    ctx.lineCap = 'round';
    var lw = 6.5;
    ctx.strokeStyle = '#16224A'; ctx.lineWidth = lw;
    if (air) {
      // tucked legs
      ctx.beginPath(); ctx.moveTo(-2, -22); ctx.lineTo(-9, -14); ctx.lineTo(-4, -8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(3, -22); ctx.lineTo(9, -16); ctx.lineTo(5, -9); ctx.stroke();
      ctx.fillStyle = '#F5F7FF'; rr(ctx, -8, -6, 10, 5.5, 2.4); ctx.fill(); rr(ctx, 2, -7, 10, 5.5, 2.4); ctx.fill();
      ctx.fillStyle = '#22E6FF'; ctx.fillRect(-8, -2.4, 10, 1.6); ctx.fillRect(2, -3.4, 10, 1.6);
    } else {
      var l1 = cyc * 9, l2 = -cyc * 9;
      ctx.beginPath(); ctx.moveTo(-1, -22); ctx.lineTo(-2 + l1, -10); ctx.lineTo(-2 + l1 * 1.35, -1.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, -22); ctx.lineTo(2 + l2, -10); ctx.lineTo(2 + l2 * 1.35, -1.5); ctx.stroke();
      ctx.fillStyle = '#F5F7FF';
      rr(ctx, -2 + l1 * 1.35 - 3, -4, 10, 5.2, 2.4); ctx.fill();
      rr(ctx, 2 + l2 * 1.35 - 3, -4, 10, 5.2, 2.4); ctx.fill();
      ctx.fillStyle = '#22E6FF'; ctx.fillRect(-2 + l1 * 1.35 - 3, -0.8, 10, 1.5); ctx.fillRect(2 + l2 * 1.35 - 3, -0.8, 10, 1.5);
    }

    // === torso (cyan jacket)
    poly(ctx, [[-8, -23], [-9, -40], [8, -40], [8, -23]], lg(ctx, -9, -40, 9, -23, [[0, '#5AF0FF'], [0.55, '#22C8F0'], [1, '#0E8CC0']]), '#0A4A6A', 1.4);
    // chest stripe + belt
    ctx.fillStyle = '#FF3E8E'; poly(ctx, [[-8.4, -35.5], [8.2, -35.5], [8.2, -31.5], [-8.4, -31.5]], '#FF3E8E');
    ctx.fillStyle = '#FFF3E0'; ctx.fillRect(-8.2, -25, 16.4, 2.2);
    ctx.fillStyle = '#FFD24A'; rr(ctx, -2.5, -26.2, 5, 4.4, 1.5); ctx.fill();

    // === arm
    ctx.strokeStyle = '#22C8F0'; ctx.lineWidth = 5.4;
    if (state === 'cheer' || st.tossing) {
      ctx.beginPath(); ctx.moveTo(4, -37); ctx.lineTo(13, -47); ctx.lineTo(17, -55); ctx.stroke();
      ctx.fillStyle = '#FFF3E0'; circle(ctx, 18, -56, 3.4, '#FFF3E0');
    } else if (air) {
      ctx.beginPath(); ctx.moveTo(3, -37); ctx.lineTo(-8, -43); ctx.lineTo(-13, -40); ctx.stroke();
    } else {
      var sw = cyc * 8;
      ctx.beginPath(); ctx.moveTo(3, -37); ctx.lineTo(6 + sw * 0.5, -30); ctx.lineTo(5 + sw, -24); ctx.stroke();
      ctx.fillStyle = '#FFF3E0'; circle(ctx, 5 + sw, -23, 3.2, '#FFF3E0');
    }

    // === head (helmet + visor)
    ctx.save();
    ctx.translate(2, -49);
    // helmet
    var hg = ctx.createLinearGradient(-10, -10, 10, 10);
    hg.addColorStop(0, '#FFFFFF'); hg.addColorStop(1, '#C9D6F5');
    circle(ctx, 0, 0, 10.2, hg, '#0A4A6A', 1.5);
    // helmet crest
    poly(ctx, [[-2, -10.4], [8, -8.6], [9.5, -3.5], [0, -5.5]], '#FF7A3C');
    // visor
    ctx.fillStyle = '#0B1230';
    rr(ctx, -1.5, -4.6, 11.5, 7.2, 3.2); ctx.fill();
    ctx.fillStyle = '#22E6FF';
    rr(ctx, 0.4, -3.4, 6.5, 3.1, 1.5); ctx.fill();
    ctx.fillStyle = hexA('#FFFFFF', 0.85);
    rr(ctx, 1.6, -3.2, 2.6, 1.4, 0.7); ctx.fill();
    // ear comm
    circle(ctx, -8, 0.5, 2.6, '#FFD24A', '#0A4A6A', 1.2);
    ctx.restore();

    ctx.restore();
  };

  SPR.drawPip = function (ctx, x, y, t) {
    var bob = Math.sin(t * 5.2) * 3;
    ctx.save(); ctx.translate(x, y + bob);
    glow(ctx, 0, 0, 22, '#22E6FF', 0.3);
    // rotor guards
    ctx.strokeStyle = hexA('#22E6FF', 0.85); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-15, -6); ctx.lineTo(-7, -3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, -6); ctx.lineTo(7, -3); ctx.stroke();
    var rw = Math.abs(Math.cos(t * 26)) * 6 + 2;
    ctx.strokeStyle = '#F5F7FF'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-15 - rw, -8); ctx.lineTo(-15 + rw, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15 - rw, -8); ctx.lineTo(15 + rw, -8); ctx.stroke();
    // body
    circle(ctx, 0, 0, 10, lg(ctx, -10, -10, 10, 10, [[0, '#FFF9EE'], [1, '#BFE6FF']]), '#0A7DA8', 1.6);
    // eye
    circle(ctx, 1.5, -0.5, 4.6, '#0B1230');
    circle(ctx, 2.6, -1.6, 1.9, '#22E6FF');
    ctx.fillStyle = hexA('#FFFFFF', 0.9); circle(ctx, 3.4, -2.4, 0.8, '#FFFFFF');
    // cheek stripe
    ctx.fillStyle = '#FF7A3C'; ctx.fillRect(-7, 3.4, 5, 1.8);
    // antenna
    ctx.strokeStyle = '#22E6FF'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-4, -9); ctx.lineTo(-6, -14); ctx.stroke();
    circle(ctx, -6, -15, 2, '#FFD24A');
    ctx.restore();
  };

  // ==========================================================================
  //  드론 (방해 · 목표 운반)
  // ==========================================================================
  SPR.drawDrone = function (ctx, x, y, kind, t, opts) {
    opts = opts || {};
    var s = opts.scale || 1;
    var flash = opts.flash || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (kind === 'carrier') {
      glow(ctx, 0, 8, 34, '#FFD24A', 0.32);
      // rotors
      var rw = Math.abs(Math.cos(t * 24)) * 9 + 3;
      ctx.strokeStyle = hexA('#8CF4FF', 0.9); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-22 - rw, -17); ctx.lineTo(-22 + rw, -17); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22 - rw, -17); ctx.lineTo(22 + rw, -17); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-22, -13); ctx.lineTo(-12, -8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -13); ctx.lineTo(12, -8); ctx.stroke();
      // body: faceted hex
      poly(ctx, [[-16, -8], [-9, -15], [9, -15], [16, -8], [11, 3], [-11, 3]], lg(ctx, -16, -15, 16, 3, [[0, '#5AF0FF'], [1, '#0A7DA8']]), '#062A44', 1.8);
      poly(ctx, [[-9, -15], [9, -15], [3, -9], [-5, -9]], 'rgba(255,255,255,0.35)');
      circle(ctx, 0, -6, 4.2, '#0B1230'); circle(ctx, 1.2, -7, 1.7, '#FFD24A');
      // clamp + parcel
      ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-7, 3); ctx.lineTo(-5, 10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(7, 3); ctx.lineTo(5, 10); ctx.stroke();
      var c = SPR.PARCEL_COLORS[opts.parcel || 'gold'];
      SPR.drawParcel(ctx, 0, 14, 1.05, opts.parcel || 'gold', t, 0.1);
      glow(ctx, 0, 16, 22, c[1], 0.4);
    } else {
      // interceptor: dark angular drone with red eye
      glow(ctx, 0, 0, 20, '#FF3B5C', 0.22);
      var rw2 = Math.abs(Math.cos(t * 30)) * 10 + 3;
      ctx.strokeStyle = hexA('#FF3E8E', 0.85); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-18 - rw2, -11); ctx.lineTo(-18 + rw2, -11); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18 - rw2, -11); ctx.lineTo(18 + rw2, -11); ctx.stroke();
      ctx.strokeStyle = '#5A3A8E'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(-9, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -10); ctx.lineTo(9, -4); ctx.stroke();
      // body
      poly(ctx, [[-14, 0], [-7, -9], [7, -9], [14, 0], [6, 9], [-6, 9]], lg(ctx, -14, -9, 14, 9, [[0, '#5B3FA8'], [1, '#1E1448']]), '#FF3E8E', 1.7);
      poly(ctx, [[-7, -9], [7, -9], [3, -4], [-3, -4]], 'rgba(255,255,255,0.22)');
      // red eye
      circle(ctx, 0, 0, 4.4, '#FF3B5C');
      circle(ctx, 0, 0, 2.2, '#FFE0E6');
      // spikes / thruster
      poly(ctx, [[14, -3], [22, 0], [14, 3]], '#FF7A3C');
      poly(ctx, [[-4, 9], [0, 14], [4, 9]], '#3A245E');
      // hp pips
      if (opts.hp != null && opts.maxHp != null && opts.hp < opts.maxHp) {
        ctx.fillStyle = '#0B1230'; rr(ctx, -12, -19, 24, 4.5, 2); ctx.fill();
        ctx.fillStyle = '#FF3B5C'; rr(ctx, -11, -18, 22 * clamp(opts.hp / opts.maxHp, 0, 1), 2.5, 1.2); ctx.fill();
      }
    }
    if (flash > 0) {
      ctx.globalAlpha = clamp(flash, 0, 1) * 0.85;
      circle(ctx, 0, 0, 20, '#FFFFFF'); ctx.globalAlpha = 1;
    }
    ctx.restore();
  };

  // ==========================================================================
  //  소포
  // ==========================================================================
  SPR.drawParcel = function (ctx, x, y, s, kind, t, rot) {
    var c = SPR.PARCEL_COLORS[kind] || SPR.PARCEL_COLORS.orange;
    var w = 16 * s, h = 13 * s, d = 4.5 * s;
    ctx.save(); ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    // top face
    poly(ctx, [[-w / 2, -h / 2], [-w / 2 + d, -h / 2 - d], [w / 2 + d, -h / 2 - d], [w / 2, -h / 2]], c[0]);
    // right face
    poly(ctx, [[w / 2, -h / 2], [w / 2 + d, -h / 2 - d], [w / 2 + d, h / 2 - d], [w / 2, h / 2]], c[2]);
    // front face
    rr(ctx, -w / 2, -h / 2, w, h, 2.2 * s); ctx.fillStyle = c[1]; ctx.fill();
    ctx.strokeStyle = hexA('#FFFFFF', 0.5); ctx.lineWidth = 1; ctx.stroke();
    // tape
    ctx.fillStyle = c[3]; ctx.fillRect(-1.3 * s, -h / 2, 2.6 * s, h);
    ctx.fillStyle = hexA('#FFFFFF', 0.55); ctx.fillRect(-w / 2, -h / 2 + h * 0.36, w, 1.6 * s);
    // gloss
    ctx.fillStyle = hexA('#FFFFFF', 0.28); ctx.fillRect(-w / 2 + 2 * s, -h / 2 + 2 * s, 3 * s, 2 * s);
    ctx.restore();
  };

  // ==========================================================================
  //  목표 링 · 창문 소포함
  // ==========================================================================
  SPR.drawWindowSlot = function (ctx, x, y, t, st) {
    st = st || {};
    var hit = st.state === 'hit', miss = st.state === 'miss';
    // slot frame
    ctx.save();
    if (miss) ctx.globalAlpha = 0.45;
    glow(ctx, x, y, 30, hit ? '#9CFF57' : '#FFD24A', hit ? 0.3 : 0.45);
    rr(ctx, x - 15, y - 12, 30, 24, 6);
    ctx.fillStyle = hit ? '#2E6B2A' : '#141B3C'; ctx.fill();
    ctx.strokeStyle = hit ? '#9CFF57' : '#FFD24A'; ctx.lineWidth = 2.6; ctx.stroke();
    // flap
    ctx.fillStyle = hit ? '#9CFF57' : '#FFD24A';
    ctx.fillRect(x - 10, y - 8, 20, 2.4);
    if (hit) {
      ctx.fillStyle = '#E8FFD8'; ctx.font = '900 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('OK', x, y + 7);
    } else if (!miss) {
      ctx.fillStyle = hexA('#FFD24A', 0.85 + 0.15 * Math.sin(t * 8));
      ctx.beginPath(); ctx.moveTo(x - 5, y + 1); ctx.lineTo(x + 5, y + 1); ctx.lineTo(x, y + 7); ctx.closePath(); ctx.fill();
    } else {
      ctx.strokeStyle = '#8A93B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - 5, y - 2); ctx.lineTo(x + 5, y + 6); ctx.moveTo(x + 5, y - 2); ctx.lineTo(x - 5, y + 6); ctx.stroke();
    }
    ctx.restore();
  };

  SPR.drawTarget = function (ctx, kind, x, y, r, t, st) {
    st = st || {};
    if (st.state === 'miss') return;
    var inRange = !!st.inRange, sweet = !!st.sweet;
    var col = kind === 'boss' ? '#FFC93C' : (kind === 'drone' ? '#FFD24A' : '#22E6FF');
    var pulse = 0.5 + 0.5 * Math.sin(t * 6);
    ctx.save();
    ctx.translate(x, y);
    // outer dashed rotating ring
    ctx.strokeStyle = hexA(col, inRange ? 0.95 : 0.55);
    ctx.lineWidth = inRange ? 2.4 : 1.6;
    ctx.setLineDash([6, 5]); ctx.lineDashOffset = -t * 26;
    ctx.beginPath(); ctx.arc(0, 0, r + (inRange ? 2 : 0), 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    // sweet ring
    ctx.strokeStyle = hexA(sweet ? '#9CFF57' : '#FFD24A', inRange ? 0.95 : 0.4);
    ctx.lineWidth = sweet ? 3 : 1.8;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, TAU); ctx.stroke();
    if (inRange) {
      // crosshair ticks
      ctx.strokeStyle = col; ctx.lineWidth = 2;
      for (var i = 0; i < 4; i++) {
        var a = i * Math.PI / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (r + 3), Math.sin(a) * (r + 3));
        ctx.lineTo(Math.cos(a) * (r + 9), Math.sin(a) * (r + 9));
        ctx.stroke();
      }
      // TOSS! pill above
      var label = kind === 'boss' ? 'TOSS! 수취구' : 'TOSS!';
      ctx.font = '900 11px "Noto Sans CJK KR",sans-serif';
      var tw = ctx.measureText(label).width + 14;
      rr(ctx, -tw / 2, -r - 26, tw, 18, 9);
      ctx.fillStyle = 'rgba(7,11,28,0.88)'; ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, -r - 16.5);
      ctx.textBaseline = 'alphabetic';
    }
    // hit burst
    if (st.state === 'hit' && st.life > 0) {
      ctx.strokeStyle = hexA('#9CFF57', clamp(st.life, 0, 1));
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, r + (1 - clamp(st.life, 0, 1)) * 26, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  };

  // ==========================================================================
  //  장애물 4종
  // ==========================================================================
  SPR.drawObstacle = function (ctx, kind, x, roofY, t, opts) {
    opts = opts || {};
    var d = opts.d || SPR.DISTRICTS[0];
    ctx.save();
    ctx.translate(x, roofY);
    if (opts.broken) ctx.globalAlpha = 0.35;
    if (kind === 'laser') {
      // emitters
      ctx.fillStyle = '#1B2450'; rr(ctx, -15, -8, 30, 9, 3); ctx.fill();
      ctx.fillStyle = d.accent2; ctx.fillRect(-11, -6, 22, 2.4);
      rr(ctx, -15, -156, 30, 9, 3); ctx.fillStyle = '#1B2450'; ctx.fill();
      ctx.fillStyle = d.accent2; ctx.fillRect(-11, -154, 22, 2.4);
      // beams
      for (var i = -1; i <= 1; i++) {
        var gx = i * 7;
        glow(ctx, gx, -80, 26, '#FF3E8E', 0.35);
        ctx.strokeStyle = hexA('#FF3E8E', 0.95); ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(gx, -150); ctx.lineTo(gx, -8); ctx.stroke();
        ctx.strokeStyle = hexA('#FFFFFF', 0.8 + 0.2 * Math.sin(t * 20 + i)); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(gx, -150); ctx.lineTo(gx, -8); ctx.stroke();
      }
      // sparks
      for (var s = 0; s < 3; s++) {
        var sy = -20 - ((t * 90 + s * 47) % 120);
        circle(ctx, ((s * 13) % 14) - 7, sy, 1.8, '#FFE0EC');
      }
    } else if (kind === 'ac') {
      // outdoor AC unit (iso box)
      var w = 44, h = 26, dp = 7;
      poly(ctx, [[-w / 2, -h], [-w / 2 + dp, -h - dp], [w / 2 + dp, -h - dp], [w / 2, -h]], '#9AA8DC');
      ctx.fillStyle = lg(ctx, 0, -h, 0, 0, [[0, '#8E9CD4'], [1, '#4A568C']]);
      rr(ctx, -w / 2, -h, w, h, 4); ctx.fill();
      ctx.strokeStyle = '#1B2450'; ctx.lineWidth = 2; ctx.stroke();
      // fan
      circle(ctx, -8, -h / 2, 9, '#1B2450');
      ctx.strokeStyle = '#7DF3FF'; ctx.lineWidth = 2.2;
      for (var b = 0; b < 3; b++) {
        var a = t * 9 + b * TAU / 3;
        ctx.beginPath(); ctx.moveTo(-8, -h / 2); ctx.lineTo(-8 + Math.cos(a) * 7.4, -h / 2 + Math.sin(a) * 7.4); ctx.stroke();
      }
      // vents + light
      ctx.fillStyle = '#2A3460'; for (var v = 0; v < 3; v++) ctx.fillRect(6, -h + 6 + v * 6, 13, 2.4);
      circle(ctx, 18, -5, 2.2, Math.sin(t * 8) > 0 ? '#FF5A6E' : '#7A3040');
    } else if (kind === 'sign') {
      // two poles + neon board
      ctx.fillStyle = '#1B2450'; ctx.fillRect(-24, -98, 4, 98); ctx.fillRect(20, -98, 4, 98);
      var bw = 62, bh = 34;
      rr(ctx, -bw / 2, -106, bw, bh, 6); ctx.fillStyle = '#0B1230'; ctx.fill();
      ctx.strokeStyle = d.accent2; ctx.lineWidth = 2.6; ctx.stroke();
      glow(ctx, 0, -89, 36, d.accent2, 0.3);
      // neon arrow + text
      ctx.fillStyle = d.accent2;
      ctx.beginPath(); ctx.moveTo(-22, -96); ctx.lineTo(-10, -89); ctx.lineTo(-22, -82); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFF3E0'; ctx.font = '900 11px "Noto Sans CJK KR",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('특급', 10, -88);
      ctx.textBaseline = 'alphabetic';
      // flicker
      if (Math.sin(t * 17) > 0.92) { ctx.fillStyle = hexA('#0B1230', 0.6); ctx.fillRect(-bw / 2, -106, bw, bh); }
    } else if (kind === 'crane') {
      // cable from top + hook block (hangs down to roofY-26)
      ctx.strokeStyle = '#A8B4E0'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, -660); ctx.lineTo(0, -112); ctx.stroke();
      // block
      var bw2 = 26, bh2 = 66;
      rr(ctx, -bw2 / 2, -112, bw2, bh2, 5);
      ctx.fillStyle = '#FFC93C'; ctx.fill();
      ctx.strokeStyle = '#1B2450'; ctx.lineWidth = 2.2; ctx.stroke();
      // hazard stripes
      ctx.save(); rr(ctx, -bw2 / 2, -112, bw2, bh2, 5); ctx.clip();
      ctx.fillStyle = '#1B2450';
      for (var hs = -3; hs < 6; hs++) {
        ctx.beginPath();
        ctx.moveTo(-bw2 / 2, -112 + hs * 14); ctx.lineTo(bw2 / 2, -112 + hs * 14 - 10);
        ctx.lineTo(bw2 / 2, -112 + hs * 14 - 4); ctx.lineTo(-bw2 / 2, -112 + hs * 14 + 6);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // warning lamp
      var blink = Math.sin(t * 10) > 0;
      glow(ctx, 0, -118, 16, '#FF3B5C', blink ? 0.7 : 0.2);
      circle(ctx, 0, -118, 4.5, blink ? '#FF5A6E' : '#5A2030');
    }
    ctx.restore();
  };

  // ==========================================================================
  //  라이벌 택배 메카 보스 4종
  // ==========================================================================
  SPR.drawBoss = function (ctx, id, x, y, s, t, opts) {
    opts = opts || {};
    var b = SPR.bossById(id);
    var open = opts.open || 0;           // 0..1 hatch open
    var flash = opts.flash || 0;
    var bob = Math.sin(t * 2.2) * 7;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(s, s);
    // hover shadow glow
    glow(ctx, 0, 0, 110, b.color, 0.25);

    if (id === 'brutebox') {
      // thrusters
      for (var th = -1; th <= 1; th += 2) {
        poly(ctx, [[th * 26 - 8, 52], [th * 26 + 8, 52], [th * 26 + (Math.sin(t * 25 + th) * 3), 78 + Math.sin(t * 20) * 5]], '#FFC93C');
        poly(ctx, [[th * 26 - 4, 52], [th * 26 + 4, 52], [th * 26, 66]], '#FFF3E0');
      }
      // big box fists
      for (var f = -1; f <= 1; f += 2) {
        var fx = f * 54;
        SPR.drawParcel(ctx, fx, 8 + Math.sin(t * 2 + f) * 3, 2.2, 'orange', t, f * 0.12);
        ctx.strokeStyle = '#5A2A12'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(f * 40, -4); ctx.lineTo(f * 36, 5); ctx.stroke();
      }
      // torso box
      poly(ctx, [[-34, -40], [-26, -50], [26, -50], [34, -40], [34, 30], [26, 40], [-26, 40], [-34, 30]], lg(ctx, -34, -50, 34, 40, [[0, b.color], [0.6, '#D85A1E'], [1, b.dark]]), '#3A1408', 2.6);
      // hazard stripe band
      ctx.save(); ctx.beginPath(); ctx.rect(-34, 20, 68, 12); ctx.clip();
      ctx.fillStyle = '#FFD24A'; ctx.fillRect(-34, 20, 68, 12);
      ctx.fillStyle = '#1B1230';
      for (var h2 = -6; h2 < 8; h2++) { ctx.beginPath(); ctx.moveTo(-34 + h2 * 12, 32); ctx.lineTo(-22 + h2 * 12, 20); ctx.lineTo(-16 + h2 * 12, 20); ctx.lineTo(-28 + h2 * 12, 32); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      // chest panel (hatch)
      rr(ctx, -18, -22, 36, 32, 6); ctx.fillStyle = '#1B1230'; ctx.fill();
      ctx.strokeStyle = open > 0.05 ? '#FFD24A' : '#7A4520'; ctx.lineWidth = 2.4; ctx.stroke();
      if (open > 0.05) { ctx.fillStyle = hexA('#FFE08A', 0.55 + 0.45 * open); rr(ctx, -12, -16, 24, 20, 4); ctx.fill(); glow(ctx, 0, -6, 34, '#FFD24A', 0.55); }
      // head
      rr(ctx, -20, -74, 40, 26, 8); ctx.fillStyle = '#3A1A0A'; ctx.fill(); ctx.strokeStyle = b.color2; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#FF3B5C'; rr(ctx, -13, -66, 26, 7, 3.5); ctx.fill();
      ctx.fillStyle = '#FFE0E6'; rr(ctx, -9, -64, 8, 2.6, 1.3); ctx.fill();
      // antenna
      ctx.strokeStyle = b.color2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(12, -74); ctx.lineTo(18, -88); ctx.stroke();
      circle(ctx, 18, -90, 3.4, '#FFD24A');
    } else if (id === 'rainviper') {
      // serpentine body: 6 segments along an S curve
      var pts = [];
      for (var i = 0; i < 7; i++) {
        var px0 = 46 - i * 15;
        var py0 = Math.sin(t * 3 + i * 0.9) * 10 + i * 3 - 6;
        pts.push([px0, py0]);
      }
      for (var i2 = pts.length - 1; i2 >= 0; i2--) {
        var rr2 = 30 - i2 * 3.2;
        circle(ctx, pts[i2][0], pts[i2][1], rr2, lg(ctx, pts[i2][0], pts[i2][1] - rr2, pts[i2][0], pts[i2][1] + rr2, [[0, '#5AF0E8'], [1, b.dark]]), '#063A4A', 2);
        // fin
        poly(ctx, [[pts[i2][0], pts[i2][1] - rr2], [pts[i2][0] + 8, pts[i2][1] - rr2 - 12], [pts[i2][0] + 12, pts[i2][1] - rr2 + 2]], b.color2);
      }
      // head (left-facing wedge)
      poly(ctx, [[-46, 0], [-30, -26], [-4, -20], [10, 0], [-4, 22], [-30, 26]], lg(ctx, -46, 0, 10, 0, [[0, '#9CFFF5'], [0.5, b.color], [1, b.dark]]), '#063A4A', 2.4);
      poly(ctx, [[-30, -26], [-14, -24], [-24, -11]], 'rgba(255,255,255,0.35)');
      // eye
      circle(ctx, -22, -5, 6.5, '#0B1230'); circle(ctx, -23, -6, 2.8, '#FF3E8E');
      // jaw hatch
      rr(ctx, -40, 4, 26, 18, 5); ctx.fillStyle = '#0B1230'; ctx.fill();
      ctx.strokeStyle = open > 0.05 ? '#FFD24A' : '#0A6C7A'; ctx.lineWidth = 2.2; ctx.stroke();
      if (open > 0.05) { ctx.fillStyle = hexA('#9CFFF5', 0.6); rr(ctx, -36, 7, 18, 12, 3); ctx.fill(); glow(ctx, -27, 13, 24, '#22E6FF', 0.5); }
      // fangs
      poly(ctx, [[-40, 22], [-36, 30], [-33, 22]], '#F5F7FF');
      poly(ctx, [[-26, 22], [-23, 31], [-20, 22]], '#F5F7FF');
      // rain aura
      ctx.strokeStyle = hexA('#8CF4FF', 0.5); ctx.lineWidth = 1.6;
      for (var rn = 0; rn < 6; rn++) {
        var rx0 = -60 + rn * 24 + ((t * 60) % 24 - 12), ry0 = -48 + ((rn * 37 + t * 90) % 60);
        ctx.beginPath(); ctx.moveTo(rx0, ry0); ctx.lineTo(rx0 - 3, ry0 + 12); ctx.stroke();
      }
    } else if (id === 'monoracer') {
      // rail + wheels
      ctx.fillStyle = '#1B2450'; ctx.fillRect(-80, 44, 160, 8);
      ctx.fillStyle = '#FFC93C'; ctx.fillRect(-80, 44, 160, 2);
      for (var wh = -1; wh <= 1; wh++) {
        circle(ctx, wh * 38, 46, 10, '#0B1230', '#7CA2F0', 2.4);
        ctx.save(); ctx.translate(wh * 38, 46); ctx.rotate(t * 8); ctx.strokeStyle = '#7CA2F0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.moveTo(0, -7); ctx.lineTo(0, 7); ctx.stroke(); ctx.restore();
      }
      // rear cars
      rr(ctx, 12, -20, 58, 44, 10); ctx.fillStyle = lg(ctx, 0, -20, 0, 24, [[0, '#9CB8F8'], [1, '#26407A']]); ctx.fill();
      ctx.strokeStyle = '#0B1230'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = '#FFE08A'; for (var wc = 0; wc < 3; wc++) { rr(ctx, 22 + wc * 15, -10, 10, 11, 2.5); ctx.fill(); }
      // bullet-train nose (facing left)
      poly(ctx, [[-78, 6], [-60, -28], [-20, -40], [26, -34], [30, 26], [-30, 30], [-66, 24]], lg(ctx, -78, -40, 30, 30, [[0, '#D9E6FF'], [0.45, b.color], [1, b.dark]]), '#0B1230', 2.6);
      // windshield
      poly(ctx, [[-66, -4], [-52, -24], [-30, -28], [-26, -6]], '#0B1230');
      poly(ctx, [[-60, -8], [-50, -22], [-40, -24], [-38, -10]], hexA('#8CF4FF', 0.85));
      // speed stripe + star
      ctx.fillStyle = '#FFC93C'; ctx.fillRect(-20, 8, 50, 4);
      circle(ctx, 2, -14, 6, '#FFC93C');
      // chin hatch (below windshield)
      rr(ctx, -62, 4, 30, 16, 4); ctx.fillStyle = '#0B1230'; ctx.fill();
      ctx.strokeStyle = open > 0.05 ? '#FFD24A' : '#26407A'; ctx.lineWidth = 2.2; ctx.stroke();
      if (open > 0.05) { ctx.fillStyle = hexA('#FFE08A', 0.65); rr(ctx, -59, 7, 24, 10, 3); ctx.fill(); glow(ctx, -47, 12, 26, '#FFC93C', 0.55); }
      // headlight beam
      poly(ctx, [[-78, 4], [-96, 10], [-78, 10]], hexA('#FFF3E0', 0.7));
      // speed lines
      ctx.strokeStyle = hexA('#8CF4FF', 0.55); ctx.lineWidth = 2;
      for (var sl = 0; sl < 4; sl++) { var sy2 = -30 + sl * 16 + Math.sin(t * 6 + sl) * 3; ctx.beginPath(); ctx.moveTo(40 + sl * 6, sy2); ctx.lineTo(84 + sl * 10 + Math.sin(t * 20 + sl) * 5, sy2); ctx.stroke(); }
    } else {
      // skybaron — orbital emperor mech
      // halo ring
      ctx.save(); ctx.translate(0, -42); ctx.rotate(Math.sin(t * 1.2) * 0.12);
      ctx.strokeStyle = hexA('#FFD24A', 0.9); ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(0, 0, 62, 20, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = hexA('#FFFFFF', 0.6); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 62, 20, 0, 0, TAU); ctx.stroke();
      for (var hs2 = 0; hs2 < 4; hs2++) { var ha = t * 1.6 + hs2 * Math.PI / 2; circle(ctx, Math.cos(ha) * 62, Math.sin(ha) * 20, 4.5, '#FFF3E0', '#FFD24A', 1.6); }
      ctx.restore();
      // wing panels
      for (var wg = -1; wg <= 1; wg += 2) {
        var flutter = Math.sin(t * 2 + wg) * 3;
        poly(ctx, [[wg * 28, -20], [wg * 72, -46 + flutter], [wg * 86, -14 + flutter], [wg * 60, 10], [wg * 32, 8]], lg(ctx, wg * 28, -40, wg * 86, 10, [[0, '#FFD24A'], [0.5, '#B58CFF'], [1, '#4A2AB8']]), '#1B0E4E', 2.2);
        poly(ctx, [[wg * 46, -26], [wg * 70, -38 + flutter], [wg * 76, -18 + flutter], [wg * 52, -8]], hexA('#FFFFFF', 0.22));
        // wing cannons
        rr(ctx, wg * 66 - 4 + (wg > 0 ? 8 : -22), 6, 14, 24, 3); ctx.fillStyle = '#2A1A6A'; ctx.fill();
        circle(ctx, wg * 66 + (wg > 0 ? 15 : -15), 30, 3.4, Math.sin(t * 8) > 0 ? '#FF5A6E' : '#5A2030');
      }
      // torso
      poly(ctx, [[-30, -30], [-16, -44], [16, -44], [30, -30], [24, 34], [10, 44], [-10, 44], [-24, 34]], lg(ctx, -30, -44, 30, 44, [[0, '#D8C8FF'], [0.4, '#8A5CFF'], [0.8, '#5A2ED0'], [1, '#2A1470']]), '#1B0E4E', 2.6);
      // star core = hatch
      ctx.save(); ctx.translate(0, 2);
      var starR = open > 0.05 ? 18 + open * 4 : 12;
      ctx.fillStyle = open > 0.05 ? '#FFF3C8' : '#2A1A6A';
      ctx.strokeStyle = open > 0.05 ? '#FFD24A' : '#7A5CD0'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (var sp = 0; sp < 10; sp++) {
        var sa2 = -Math.PI / 2 + sp * Math.PI / 5, rr3 = sp % 2 ? starR * 0.46 : starR;
        if (sp === 0) ctx.moveTo(Math.cos(sa2) * rr3, Math.sin(sa2) * rr3); else ctx.lineTo(Math.cos(sa2) * rr3, Math.sin(sa2) * rr3);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      if (open > 0.05) glow(ctx, 0, 2, 38, '#FFD24A', 0.6);
      ctx.restore();
      // head + crown
      rr(ctx, -16, -70, 32, 24, 7); ctx.fillStyle = '#2A1A6A'; ctx.fill(); ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#FFD24A'; rr(ctx, -10, -62, 20, 5, 2.5); ctx.fill();
      poly(ctx, [[-16, -70], [-19, -86], [-8, -78], [0, -92], [8, -78], [19, -86], [16, -70]], '#FFD24A', '#8A5A1A', 1.8);
      circle(ctx, 0, -79, 3, '#FF3E8E');
      // orbital rings under torso
      ctx.strokeStyle = hexA('#22E6FF', 0.7); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, 52, 40 + Math.sin(t * 3) * 4, 9, 0, 0, TAU); ctx.stroke();
    }
    if (flash > 0) {
      ctx.globalAlpha = clamp(flash, 0, 1) * 0.8;
      circle(ctx, 0, 0, 86, '#FFFFFF');
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    return b;
  };

  // ==========================================================================
  //  타이틀 장면 · 허브 미니 장면
  // ==========================================================================
  SPR.drawTitleScene = function (ctx, t, W, H) {
    var d = SPR.DISTRICTS[0];
    SPR.drawSky(ctx, d, t, W, H, 40);
    // foreground buildings
    SPR.drawBuilding(ctx, -34, 610, 210, H, d, 12, t);
    SPR.drawBuilding(ctx, 292, 556, 140, H, d, 21, t);
    SPR.drawBuilding(ctx, 142, 668, 120, H, d, 33, t);
    // window target on right building
    var tx = 338, ty = 606;
    SPR.drawWindowSlot(ctx, tx, ty, t, { state: 'idle' });
    SPR.drawTarget(ctx, 'window', tx, ty, 26, t, { inRange: true, sweet: Math.sin(t * 2.4) > 0 });
    // courier in mid-air (big)
    ctx.save();
    ctx.translate(112, 560 + Math.sin(t * 2) * 6);
    ctx.scale(2.15, 2.15);
    SPR.drawCourier(ctx, 0, 0, { state: 'cheer', tossing: true, invuln: 0 }, t);
    ctx.restore();
    // parcel arc from courier to target
    var p0x = 152, p0y = 438, u = (t * 0.55) % 1;
    var bx = lerp(p0x, tx, u), by = lerp(p0y, ty, u) - Math.sin(u * Math.PI) * 74;
    SPR.drawParcel(ctx, bx, by, 1.5, 'orange', t, u * 5);
    for (var i = 1; i <= 5; i++) {
      var uu = (u - i * 0.045 + 1) % 1;
      if (uu > u) continue;
      circle(ctx, lerp(p0x, tx, uu), lerp(p0y, ty, uu) - Math.sin(uu * Math.PI) * 74, 3 - i * 0.35, hexA('#FFD24A', 0.5 - i * 0.07));
    }
    // pip + hostile drones
    SPR.drawPip(ctx, 60, 470 + Math.sin(t * 2.2) * 5, t);
    SPR.drawDrone(ctx, 252, 350 + Math.sin(t * 1.8) * 12, 'interceptor', t, {});
    SPR.drawDrone(ctx, 64, 316 + Math.sin(t * 1.4 + 1) * 10, 'interceptor', t, { scale: 0.9 });
    SPR.drawDrone(ctx, 300, 250 + Math.sin(t * 1.6 + 2) * 10, 'carrier', t, { parcel: 'gold' });
  };

  SPR.drawMiniScene = function (ctx, districtId, t, W, H) {
    var d = SPR.districtById(districtId);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    // compact sky
    ctx.fillStyle = lg(ctx, 0, 0, 0, H, [[0, d.sky[0]], [0.45, d.sky[1]], [0.8, d.sky[2]], [1, d.sky[3]]]);
    ctx.fillRect(0, 0, W, H);
    if (d.space) {
      var r0 = mulberry32(5);
      for (var s = 0; s < 26; s++) { ctx.fillStyle = hexA('#CFE6FF', 0.4 + 0.5 * Math.abs(Math.sin(t + s))); ctx.fillRect(r0() * W, r0() * H * 0.6, 1.6, 1.6); }
      circle(ctx, W * 0.5, H * 1.55, W * 0.62, lg(ctx, 0, H * 0.5, 0, H, [[0, '#3E7CE8'], [1, '#0B2460']]));
      ctx.strokeStyle = hexA('#8FE0FF', 0.6); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(W * 0.5, H * 1.55, W * 0.62, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else if (d.sunMode === 'sun') {
      drawSunFacet(ctx, W * 0.72, H * 0.42, H * 0.26, t, d.sun, d.sun2, '#5A2A8E');
    } else if (d.sunMode === 'moon') {
      drawMoonFacet(ctx, W * 0.76, H * 0.3, H * 0.16, t, d.sun);
    } else {
      circle(ctx, W * 0.5, H * 0.72, H * 0.36, d.sun);
      glow(ctx, W * 0.5, H * 0.72, H * 0.5, d.sun, 0.4);
    }
    // far skyline (simple)
    var rnd = mulberry32(71 + d.no * 23);
    for (var layer = 0; layer < 2; layer++) {
      var col = layer ? d.near : d.far, base = H * 0.8;
      for (var i = 0; i < 12; i++) {
        var bw = W / 11, bh = H * (0.14 + rnd() * 0.24) * (layer ? 1 : 0.7);
        ctx.fillStyle = hexA(col, layer ? 0.95 : 0.8);
        ctx.fillRect(i * bw - 4, base - bh, bw - 2, bh + 6);
        if (layer && rnd() > 0.45) { ctx.fillStyle = hexA(d.window, 0.7); ctx.fillRect(i * bw + 4, base - bh + 6, 4, 4); }
      }
    }
    // foreground roof
    var roofY = H * 0.78;
    SPR.drawBuilding(ctx, W * 0.08, roofY, W * 0.84, H, d, 7 + d.no, t);
    // courier running
    ctx.save();
    var sc = H / 168 * 0.62;
    ctx.translate(W * 0.36, roofY + 1); ctx.scale(sc, sc);
    SPR.drawCourier(ctx, 0, 0, { state: 'run' }, t);
    ctx.restore();
    SPR.drawPip(ctx, W * 0.22, roofY - 22 + Math.sin(t * 4) * 3, t);
    // tiny drone
    var ds = H / 168 * 0.55;
    SPR.drawDrone(ctx, W * 0.78, H * 0.36 + Math.sin(t * 2) * 5, 'interceptor', t, { scale: ds });
    ctx.restore();
  };

  // ==========================================================================
  //  초상화 7종
  // ==========================================================================
  SPR.drawPortrait = function (ctx, id, x, y, r, t) {
    var c = SPR.CHARS[id] || SPR.CHARS.kuri;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
    // bg
    ctx.fillStyle = lg(ctx, -r, -r, r, r, [[0, hexA(c.color, 0.95)], [1, '#0B1230']]);
    ctx.fillRect(-r, -r, r * 2, r * 2);
    // faint grid
    ctx.strokeStyle = hexA('#FFFFFF', 0.12); ctx.lineWidth = 1;
    for (var g = -2; g <= 2; g++) { ctx.beginPath(); ctx.moveTo(g * r * 0.5, -r); ctx.lineTo(g * r * 0.5, r); ctx.stroke(); }
    ctx.fillStyle = hexA(c.color2, 0.35); circle(ctx, r * 0.3, -r * 0.4, r * 0.6, hexA(c.color2, 0.35));
    var s = r / 42;
    ctx.scale(s, s);
    if (id === 'kuri') {
      // helmet front
      var hg = ctx.createLinearGradient(-22, -22, 22, 22); hg.addColorStop(0, '#FFFFFF'); hg.addColorStop(1, '#C9D6F5');
      circle(ctx, 0, 4, 24, hg, '#0A4A6A', 3.5);
      poly(ctx, [[-5, -23], [19, -19], [22, -8], [-1, -13]], '#FF7A3C');
      ctx.fillStyle = '#0B1230'; rr(ctx, -4, -6, 28, 16, 7); ctx.fill();
      ctx.fillStyle = '#22E6FF'; rr(ctx, 0, -3, 16, 7, 3.5); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; rr(ctx, 3, -2, 5, 3, 1.5); ctx.fill();
      circle(ctx, -20, 4, 6, '#FFD24A', '#0A4A6A', 2.5);
      // scarf
      poly(ctx, [[-22, 24], [4, 20], [22, 24], [18, 40], [-18, 40]], '#FF3E8E');
      poly(ctx, [[10, 20], [24, 14], [30, 20], [16, 26]], '#FF7AB8');
    } else if (id === 'pip') {
      circle(ctx, 0, 2, 24, lg(ctx, -24, -22, 24, 26, [[0, '#FFF9EE'], [1, '#BFE6FF']]), '#0A7DA8', 3.5);
      circle(ctx, 3, 0, 11, '#0B1230'); circle(ctx, 6, -4, 4.6, '#22E6FF'); circle(ctx, 8, -6, 2, '#FFFFFF');
      ctx.fillStyle = '#FF7A3C'; ctx.fillRect(-17, 11, 11, 4);
      ctx.strokeStyle = '#22E6FF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, -21); ctx.lineTo(-12, -32); ctx.stroke();
      circle(ctx, -12, -34, 4.5, '#FFD24A');
      ctx.strokeStyle = '#22E6FF'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(-36, -18); ctx.lineTo(-18, -10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(36, -18); ctx.lineTo(18, -10); ctx.stroke();
    } else if (id === 'luna') {
      // dispatcher: angular hair + headset
      circle(ctx, 0, 4, 21, '#FFE0C8', '#5A2A5A', 3);
      poly(ctx, [[-25, 6], [-22, -16], [-6, -24], [14, -22], [24, -8], [22, 10], [14, -6], [-2, -12], [-14, -4], [-18, 14]], '#7A4DFF', '#2A1A6A', 2.4);
      circle(ctx, -8, 4, 3, '#2A1A6A'); circle(ctx, 9, 4, 3, '#2A1A6A');
      ctx.strokeStyle = '#FFC93C'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(0, 2, 23, -0.35, 2.7); ctx.stroke();
      rr(ctx, -28, 0, 8, 14, 3); ctx.fillStyle = '#FFC93C'; ctx.fill();
      ctx.strokeStyle = '#FFC93C'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-28, 12); ctx.lineTo(-10, 22); ctx.lineTo(-4, 18); ctx.stroke();
      ctx.fillStyle = '#FF3E8E'; rr(ctx, -4, 12, 9, 3.4, 1.6); ctx.fill();
    } else if (id === 'brutebox') {
      rr(ctx, -24, -16, 48, 36, 8); ctx.fillStyle = '#FF8A3C'; ctx.fill(); ctx.strokeStyle = '#3A1408'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FFD24A'; ctx.fillRect(-24, 10, 48, 6);
      rr(ctx, -16, -8, 32, 9, 4.5); ctx.fillStyle = '#FF3B5C'; ctx.fill();
      rr(ctx, -10, -6, 10, 3, 1.5); ctx.fillStyle = '#FFE0E6'; ctx.fill();
      ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, -16); ctx.lineTo(20, -28); ctx.stroke(); circle(ctx, 20, -30, 4, '#FFD24A');
    } else if (id === 'rainviper') {
      poly(ctx, [[-28, 8], [-18, -18], [4, -26], [22, -10], [26, 12], [4, 24], [-16, 22]], '#1FE0D0', '#063A4A', 3);
      poly(ctx, [[-18, -18], [-4, -24], [0, -8], [-14, -2]], 'rgba(255,255,255,0.35)');
      circle(ctx, -2, 0, 6.5, '#0B1230'); circle(ctx, -3, -1, 2.6, '#FF3E8E');
      poly(ctx, [[-22, 18], [-18, 30], [-14, 18]], '#F5F7FF'); poly(ctx, [[-6, 20], [-2, 32], [2, 20]], '#F5F7FF');
      poly(ctx, [[6, -26], [16, -38], [20, -22]], '#FF3E8E');
    } else if (id === 'monoracer') {
      poly(ctx, [[-30, 12], [-22, -16], [2, -26], [28, -16], [30, 12], [10, 24], [-14, 22]], '#7CA2F0', '#0B1230', 3);
      poly(ctx, [[-24, 2], [-16, -12], [-2, -16], [0, 0]], '#0B1230');
      poly(ctx, [[-21, 0], [-15, -11], [-8, -13], [-7, -2]], '#8CF4FF');
      ctx.fillStyle = '#FFC93C'; ctx.fillRect(-14, 12, 30, 4);
      circle(ctx, 12, -6, 4.4, '#FFC93C');
    } else {
      // skybaron
      ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.ellipse(0, -18, 30, 9, 0, 0, TAU); ctx.stroke();
      rr(ctx, -18, -10, 36, 26, 7); ctx.fillStyle = '#2A1A6A'; ctx.fill(); ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = '#FFD24A'; rr(ctx, -10, -2, 20, 5, 2.5); ctx.fill();
      poly(ctx, [[-18, -10], [-22, -24], [-9, -16], [0, -30], [9, -16], [22, -24], [18, -10]], '#FFD24A', '#8A5A1A', 2.4);
      circle(ctx, 0, -17, 3.4, '#FF3E8E');
      poly(ctx, [[-34, 2], [-26, -6], [-24, 14], [-32, 18]], '#8A5CFF');
      poly(ctx, [[34, 2], [26, -6], [24, 14], [32, 18]], '#8A5CFF');
    }
    ctx.restore();
  };

  // ==========================================================================
  //  공용 유틸 export
  // ==========================================================================
  SPR.util = { clamp: clamp, lerp: lerp, hexA: hexA, rr: rr, poly: poly, circle: circle, glow: glow, lg: lg, mulberry32: mulberry32 };

  window.TurboParcelSprites = SPR;
  window.GameSprites = SPR;
  return SPR;
})();


  /* ==========================================================================
   *  [024] 터보 파셀 ULTRA v2.0 확장 코드 아트 — V2
   *  「미드나잇 콜 — 터미널 024와 마지막 소포」
   *   · 로우폴리 팝 × 배송 터미널/무전 로그 연출
   *   · Portraits  — 초상화 9인(쿠리·핍·루나·보스 4종·MEGA-0·터미널 024) × 감정 8종
   *   · StoryBg    — 10시퀀스 배송 터미널 배경(로우폴리 하늘·속도 스트리크·스캔라인·격자 바닥)
   *   · FX         — 아케이드 임팩트 프레임 · 스피드 컷인 · 스캔라인
   *   · Scenes     — 타이틀 v2 · 진엔딩 카드 「24번 소포의 수취인」
   *   · PaletteFX  — 필터 6종: none · neon · sepia · mono · ink · sunset
   *  v1.0 모듈(turbo-parcel-sprites.js)은 그대로 보존(덮어쓰기 금지).
   * ======================================================================== */
  var V2 = (function () {
    'use strict';
    var TAU = Math.PI * 2;
    var CYAN = '#22E6FF', MAGENTA = '#FF3E8E', GOLD = '#FFD24A', ORANGE = '#FF7A3C', CREAM = '#FFF3E0';
    var INK = '#070B1C', NAVY = '#0B1230', VIOLET = '#B58CFF', RED = '#FF3B5C', LIME = '#9CFF57';
    var FONT = "'Noto Sans CJK KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";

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
      if (typeof stops[0] === 'number') { for (var i = 0; i + 1 < stops.length; i += 2) g.addColorStop(clamp(+stops[i] || 0, 0, 1), stops[i + 1]); }
      else { for (var k = 0; k < stops.length; k++) g.addColorStop(stops.length === 1 ? 0 : k / (stops.length - 1), stops[k]); }
    }
    function lg(c, x0, y0, x1, y1, stops) { var g = c.createLinearGradient(x0, y0, x1, y1); applyStops(g, stops); return g; }
    function rg(c, x0, y0, r0, x1, y1, r1, stops) { var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1); applyStops(g, stops); return g; }
    function rr(c, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y);
      c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r);
      c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    }
    function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); }
    function ellipse(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, TAU); }
    function poly(c, pts) {
      c.beginPath();
      for (var i = 0; i < pts.length; i++) { if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); }
      c.closePath();
    }
    function fillPoly(c, pts, fill, stroke, lw) { poly(c, pts); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.6; c.lineJoin = 'round'; c.stroke(); } }
    function strokeS(c, lw, col) { c.lineWidth = lw || 2; c.strokeStyle = col || INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
    function star(c, x, y, r1, r2, n, rot) {
      c.beginPath();
      for (var i = 0; i < n * 2; i++) {
        var a = (rot || 0) + i * Math.PI / n, r = i % 2 === 0 ? r1 : r2;
        if (i === 0) c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      c.closePath();
    }
    function txt(c, s, x, y, size, fill, stroke, sw, align, font) {
      c.save(); c.font = '900 ' + size + 'px ' + (font || FONT); c.textAlign = align || 'center'; c.textBaseline = 'middle';
      if (stroke) { c.lineWidth = sw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
      c.fillStyle = fill; c.fillText(s, x, y); c.restore();
    }
    function sunburst(c, cx, cy, r, n, colorA, colorB, rot) {
      c.save(); c.translate(cx, cy); c.rotate(rot || 0);
      for (var i = 0; i < n; i++) {
        var a0 = i * TAU / n, a1 = a0 + TAU / n / 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * r, Math.sin(a0) * r); c.lineTo(Math.cos(a1) * r, Math.sin(a1) * r); c.closePath();
        c.fillStyle = i % 2 ? colorA : colorB; c.fill();
      }
      c.restore();
    }
    function dots(c, x, y, w, h, step, color, alpha, r) {
      c.save(); c.fillStyle = color; c.globalAlpha = alpha == null ? 0.26 : alpha;
      for (var yy = y; yy < y + h; yy += step) {
        var row = Math.round((yy - y) / step);
        for (var xx = x + (row % 2 ? step / 2 : 0); xx < x + w; xx += step) { c.beginPath(); c.arc(xx, yy, r == null ? 1.3 : r, 0, TAU); c.fill(); }
      }
      c.restore();
    }
    function sparkle(c, x, y, r, color, alpha, t) {
      c.save(); c.translate(x, y); c.globalAlpha = alpha == null ? 1 : alpha;
      var sc = 0.8 + Math.sin((t || 0) * 6 + x) * 0.2;
      star(c, 0, 0, r * sc, r * 0.34 * sc, 4, (t || 0) * 0.8); c.fillStyle = color || GOLD; c.fill();
      c.restore();
    }
    function chevron(c, x, y, w, h, col, lw) {
      c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x, y + h);
      c.strokeStyle = col; c.lineWidth = lw || 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
    }

    // -------------------------------------------------------------------------
    //  인물 · 감정 데이터 (9인 × 8감정)
    // -------------------------------------------------------------------------
    var WHO = [
      { id: 'kuri',      name: '쿠리',         tag: '터보 파셀 전속 쿠리어',           role: '터보 파셀 전속 쿠리어',           ch: 'CH.01',   col: '#22E6FF', col2: '#FF7A3C' },
      { id: 'pip',       name: '핍',           tag: '보조 드론 · 삐빅',               role: '보조 드론 · 삐빅',               ch: 'CH.02',   col: '#FFF3E0', col2: '#22E6FF' },
      { id: 'luna',      name: '루나',         tag: '터보 파셀 조합장 · 관제',        role: '터보 파셀 조합장 · 관제',        ch: 'CH.00',   col: '#7A4DFF', col2: '#FFC93C' },
      { id: 'brutebox',  name: '브루트박스',   tag: '메가택배 1번기 · 덩크 메크',     role: '메가택배 1번기 · 덩크 메크',     ch: 'MG.01',   col: '#FF8A3C', col2: '#FFD24A' },
      { id: 'rainviper', name: '레인바이퍼',   tag: '메가택배 2번기 · 스플래시 메크', role: '메가택배 2번기 · 스플래시 메크', ch: 'MG.02',   col: '#1FE0D0', col2: '#FF3E8E' },
      { id: 'monoracer', name: '모노레일러',   tag: '메가택배 3번기 · 레일 메크',     role: '메가택배 3번기 · 레일 메크',     ch: 'MG.03',   col: '#7CA2F0', col2: '#FFC93C' },
      { id: 'skybaron',  name: '스카이바론',   tag: '메가택배 총수 · 오비탈 메크',    role: '메가택배 총수 · 오비탈 메크',    ch: 'MG.00',   col: '#B58CFF', col2: '#FFD24A' },
      { id: 'megazero',  name: 'MEGA-0',       tag: '메가택배 중앙 관제 AI',          role: '메가택배 중앙 관제 AI',          ch: 'MEGA.0',  col: '#FF3B5C', col2: '#B58CFF' },
      { id: 'narrator',  name: '터미널 024',   tag: '배달 터미널 시스템 로그',        role: '배달 터미널 시스템 로그',        ch: 'SYS.024', col: '#7DF3FF', col2: '#FFD24A' }
    ];
    var EMOTIONS = ['calm', 'smile', 'laugh', 'angry', 'shock', 'sad', 'resolve', 'tear'];
    var EMOTION_NAMES = { calm: '평온', smile: '미소', laugh: '장쾌', angry: '격노', shock: '경악', sad: '슬픔', resolve: '결의', tear: '눈물' };
    var WHO_MAP = {};
    (function () { for (var i = 0; i < WHO.length; i++) WHO_MAP[WHO[i].id] = WHO[i]; })();

    var STORY_META = {
      prologue: { district: -1, label: '프롤로그 · 폐쇄된 터미널 024', time: '23:47', speed: 0,   route: 'TERMINAL 024' },
      d1_in:    { district: 0,  label: '제1구역 · 새벽 골목',             time: '23:50', speed: 212, route: 'ROUTE 024 · D1' },
      d1_out:   { district: 0,  label: '제1구역 · 봉인 1 해제',          time: '23:52', speed: 212, route: 'ROUTE 024 · D1', bright: true },
      d2_in:    { district: 1,  label: '제2구역 · 비 오는 테크 빌딩',     time: '23:54', speed: 232, route: 'ROUTE 024 · D2' },
      d2_out:   { district: 1,  label: '제2구역 · 봉인 2 해제',          time: '23:56', speed: 232, route: 'ROUTE 024 · D2', bright: true },
      d3_in:    { district: 2,  label: '제3구역 · 하늘 모노레일',         time: '23:58', speed: 250, route: 'ROUTE 024 · D3' },
      d3_out:   { district: 2,  label: '제3구역 · 봉인 3 해제',          time: '00:01', speed: 250, route: 'ROUTE 024 · D3', bright: true },
      d4_in:    { district: 3,  label: '제4구역 · 궤도 스카이포트',       time: '00:02', speed: 268, route: 'ROUTE 024 · D4' },
      d4_out:   { district: 3,  label: '제4구역 · 마지막 봉인',          time: '00:04', speed: 268, route: 'ROUTE 024 · D4', bright: true },
      true_end: { district: 3,  label: '진엔딩 · 24번 소포의 수취인',     time: '00:00', speed: 300, route: 'LAST CALL · 024', gold: true }
    };
    var STORY_BG_KEYS = ['prologue', 'd1_in', 'd1_out', 'd2_in', 'd2_out', 'd3_in', 'd3_out', 'd4_in', 'd4_out', 'true_end'];

    var CACHE = {};
    function clearCache() { CACHE = {}; }

    // -------------------------------------------------------------------------
    //  터미널 스캔라인 · 캐시
    // -------------------------------------------------------------------------
    function makeScan(gap, alpha) {
      var k = 'scan_' + gap + '_' + alpha; if (CACHE[k]) return CACHE[k];
      if (typeof document === 'undefined') return null;
      var cv = document.createElement('canvas'); cv.width = 390; cv.height = 800;
      var c = cv.getContext('2d');
      c.fillStyle = 'rgba(0,0,0,' + (alpha == null ? 0.22 : alpha) + ')';
      for (var y = 0; y < 800; y += (gap || 4)) c.fillRect(0, y, 390, 1.5);
      c.fillStyle = 'rgba(255,255,255,0.035)';
      for (var y2 = 2; y2 < 800; y2 += (gap || 4) * 2) c.fillRect(0, y2, 390, 1);
      CACHE[k] = cv; return cv;
    }
    function drawScanlines(c, w, h, alpha, gap) {
      var sc = makeScan(gap || 4, 0.22); if (!sc) return;
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha;
      c.drawImage(sc, 0, 0, 390, 800, 0, 0, w || 390, h || 800);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  표정 헬퍼 (96×96 좌표계)
    // -------------------------------------------------------------------------
    function emoMarks(c, emo, cx, eyeY, dx) {
      c.save();
      if (emo === 'smile') {
        c.fillStyle = hexA('#FF7A9E', 0.34); circle(c, cx - dx - 8, eyeY + 7, 3.4); c.fill(); circle(c, cx + dx + 8, eyeY + 7, 3.4); c.fill();
      } else if (emo === 'laugh') {
        c.fillStyle = hexA('#FF7A9E', 0.34); circle(c, cx - dx - 8, eyeY + 7, 3.4); c.fill(); circle(c, cx + dx + 8, eyeY + 7, 3.4); c.fill();
        sparkle(c, cx - 24, eyeY - 15, 5, GOLD, 0.95, 0); sparkle(c, cx + 24, eyeY - 17, 4, CREAM, 0.9, 0.5);
      } else if (emo === 'angry') {
        c.strokeStyle = RED; c.lineWidth = 2.4; c.lineCap = 'round';
        var vx = cx + 24, vy = eyeY - 14;
        c.beginPath(); c.moveTo(vx - 4, vy - 4); c.quadraticCurveTo(vx, vy, vx + 4, vy - 4); c.moveTo(vx - 4, vy + 4); c.quadraticCurveTo(vx, vy, vx + 4, vy + 4); c.stroke();
        c.fillStyle = hexA(RED, 0.5); circle(c, cx - 26, eyeY - 4, 3.6); c.fill(); circle(c, cx - 30, eyeY + 3, 2.4); c.fill();
      } else if (emo === 'shock') {
        c.fillStyle = '#6FB6E8'; c.beginPath(); c.moveTo(cx + 22, eyeY - 18); c.quadraticCurveTo(cx + 26, eyeY - 10, cx + 22, eyeY - 8); c.quadraticCurveTo(cx + 18, eyeY - 10, cx + 22, eyeY - 18); c.closePath(); c.fill(); strokeS(c, 1.3, INK);
        c.strokeStyle = CREAM; c.lineWidth = 1.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx - 26, eyeY - 18); c.lineTo(cx - 31, eyeY - 23); c.moveTo(cx - 20, eyeY - 21); c.lineTo(cx - 21, eyeY - 28); c.moveTo(cx - 32, eyeY - 12); c.lineTo(cx - 38, eyeY - 14); c.stroke();
      } else if (emo === 'sad') {
        c.strokeStyle = hexA('#6FB6E8', 0.6); c.lineWidth = 2; c.lineCap = 'round';
        for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(cx - 14 + i * 9, eyeY - 22); c.lineTo(cx - 14 + i * 9, eyeY - 14); c.stroke(); }
      } else if (emo === 'tear') {
        c.fillStyle = '#6FB6E8';
        [cx - dx, cx + dx].forEach(function (tx) {
          c.beginPath(); c.moveTo(tx, eyeY + 4); c.quadraticCurveTo(tx + 3.4, eyeY + 10, tx, eyeY + 12); c.quadraticCurveTo(tx - 3.4, eyeY + 10, tx, eyeY + 4); c.closePath(); c.fill();
          c.beginPath(); c.moveTo(tx, eyeY + 15); c.quadraticCurveTo(tx + 2.6, eyeY + 19, tx, eyeY + 20.5); c.quadraticCurveTo(tx - 2.6, eyeY + 19, tx, eyeY + 15); c.closePath(); c.fill();
        });
      } else if (emo === 'resolve') {
        sparkle(c, cx + 24, eyeY - 14, 6, GOLD, 0.95, 0); sparkle(c, cx - 26, eyeY - 12, 4, CREAM, 0.9, 0.4);
      }
      c.restore();
    }

    // 사람 얼굴 (루나) — 눈썹 · 눈 · 입
    function emoFace(c, emo, cx, eyeY, dx, mouthY, mw) {
      c.save(); c.strokeStyle = INK; c.fillStyle = INK; c.lineCap = 'round'; c.lineJoin = 'round';
      var L = cx - dx, R = cx + dx;
      c.lineWidth = 2.2;
      if (emo === 'angry' || emo === 'resolve') {
        c.beginPath(); c.moveTo(L - 3.6, eyeY - 7.2); c.lineTo(L + 3.2, eyeY - 4.2); c.moveTo(R + 3.6, eyeY - 7.2); c.lineTo(R - 3.2, eyeY - 4.2); c.stroke();
      } else if (emo === 'shock') {
        c.beginPath(); c.moveTo(L - 3.2, eyeY - 8.6); c.lineTo(L + 3, eyeY - 9.6); c.moveTo(R + 3.2, eyeY - 8.6); c.lineTo(R - 3, eyeY - 9.6); c.stroke();
      } else if (emo === 'sad' || emo === 'tear') {
        c.beginPath(); c.moveTo(L - 3.4, eyeY - 5.2); c.lineTo(L + 3.2, eyeY - 6.8); c.moveTo(R + 3.4, eyeY - 5.2); c.lineTo(R - 3.2, eyeY - 6.8); c.stroke();
      } else {
        c.beginPath(); c.moveTo(L - 3.2, eyeY - 6.4); c.lineTo(L + 3, eyeY - 6.8); c.moveTo(R + 3.2, eyeY - 6.4); c.lineTo(R - 3, eyeY - 6.8); c.stroke();
      }
      if (emo === 'laugh' || emo === 'smile') {
        c.lineWidth = 2.3;
        c.beginPath(); c.arc(L, eyeY + 1.6, 2.9, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1.6, 2.9, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      } else if (emo === 'shock') {
        circle(c, L, eyeY, 3.4); c.fillStyle = '#FFF8F0'; c.fill(); strokeS(c, 1.7, INK);
        circle(c, R, eyeY, 3.4); c.fillStyle = '#FFF8F0'; c.fill(); strokeS(c, 1.7, INK);
        circle(c, L, eyeY, 1.2); c.fillStyle = INK; c.fill(); circle(c, R, eyeY, 1.2); c.fillStyle = INK; c.fill();
      } else if (emo === 'angry' || emo === 'resolve') {
        ellipse(c, L, eyeY, 2.6, 1.8, 0); c.fillStyle = INK; c.fill(); ellipse(c, R, eyeY, 2.6, 1.8, 0); c.fill();
        if (emo === 'resolve') { circle(c, L - 0.8, eyeY - 0.6, 0.8); c.fillStyle = GOLD; c.fill(); circle(c, R - 0.8, eyeY - 0.6, 0.8); c.fillStyle = GOLD; c.fill(); }
      } else if (emo === 'sad' || emo === 'tear') {
        circle(c, L, eyeY + 0.7, 2.3); c.fillStyle = INK; c.fill(); circle(c, R, eyeY + 0.7, 2.3); c.fill();
        c.lineWidth = 1.5; c.beginPath(); c.moveTo(L - 3, eyeY + 0.3); c.lineTo(L + 2.6, eyeY + 0.3); c.moveTo(R - 2.6, eyeY + 0.3); c.lineTo(R + 3, eyeY + 0.3); c.stroke();
      } else {
        circle(c, L, eyeY, 2.4); c.fillStyle = INK; c.fill(); circle(c, R, eyeY, 2.4); c.fill();
      }
      c.lineWidth = 2.1;
      if (emo === 'laugh') {
        c.beginPath(); c.moveTo(cx - mw * 0.75, mouthY - 1.4); c.quadraticCurveTo(cx, mouthY + mw * 1.0, cx + mw * 0.75, mouthY - 1.4); c.closePath(); c.fillStyle = '#5A2414'; c.fill(); strokeS(c, 1.9, INK);
      } else if (emo === 'smile') {
        c.beginPath(); c.moveTo(cx - mw * 0.6, mouthY - 0.6); c.quadraticCurveTo(cx, mouthY + 4.2, cx + mw * 0.6, mouthY - 0.6); c.stroke();
      } else if (emo === 'angry') {
        c.beginPath(); c.moveTo(cx - mw * 0.7, mouthY + 2.4); c.lineTo(cx - mw * 0.32, mouthY - 0.8); c.lineTo(cx, mouthY + 1.8); c.lineTo(cx + mw * 0.32, mouthY - 0.8); c.lineTo(cx + mw * 0.7, mouthY + 2.4); c.stroke();
      } else if (emo === 'shock') {
        ellipse(c, cx, mouthY + 1, mw * 0.36, mw * 0.46, 0); c.fillStyle = '#4A1C10'; c.fill(); strokeS(c, 1.8, INK);
      } else if (emo === 'sad') {
        c.beginPath(); c.moveTo(cx - mw * 0.55, mouthY + 2.8); c.quadraticCurveTo(cx, mouthY - 2.6, cx + mw * 0.55, mouthY + 2.8); c.stroke();
      } else if (emo === 'tear') {
        c.beginPath(); c.moveTo(cx - mw * 0.6, mouthY + 1.6); c.quadraticCurveTo(cx - mw * 0.3, mouthY - 1.2, cx, mouthY + 1.2); c.quadraticCurveTo(cx + mw * 0.3, mouthY + 3.2, cx + mw * 0.6, mouthY + 0.4); c.stroke();
      } else if (emo === 'resolve') {
        c.beginPath(); c.moveTo(cx - mw * 0.55, mouthY + 1.4); c.lineTo(cx + mw * 0.55, mouthY + 1.4); c.moveTo(cx + mw * 0.55, mouthY + 1.4); c.lineTo(cx + mw * 0.72, mouthY - 0.6); c.stroke();
      } else {
        c.beginPath(); c.moveTo(cx - mw * 0.42, mouthY + 0.6); c.quadraticCurveTo(cx, mouthY + 2.4, cx + mw * 0.42, mouthY + 0.6); c.stroke();
      }
      c.restore();
      emoMarks(c, emo, cx, eyeY, dx);
    }

    // 기계 눈 한 쌍 (바이저·메카)
    function eyePair(c, emo, cx, eyeY, dx, col, t) {
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      var L = cx - dx, R = cx + dx;
      if (emo === 'smile' || emo === 'laugh') {
        c.strokeStyle = col; c.lineWidth = 2.4;
        c.beginPath(); c.arc(L, eyeY + 1.6, 3, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
        c.beginPath(); c.arc(R, eyeY + 1.6, 3, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      } else if (emo === 'shock') {
        circle(c, L, eyeY, 3.6); c.strokeStyle = col; c.lineWidth = 1.9; c.stroke();
        circle(c, R, eyeY, 3.6); c.stroke();
        circle(c, L, eyeY, 1.2); c.fillStyle = col; c.fill(); circle(c, R, eyeY, 1.2); c.fill();
      } else if (emo === 'angry') {
        fillPoly(c, [[L - 4, eyeY - 2.6], [L + 3.4, eyeY], [L - 4, eyeY + 2.4]], '#FF5A6E');
        fillPoly(c, [[R + 4, eyeY - 2.6], [R - 3.4, eyeY], [R + 4, eyeY + 2.4]], '#FF5A6E');
      } else if (emo === 'sad' || emo === 'tear') {
        circle(c, L, eyeY + 1, 2.3); c.fillStyle = col; c.fill(); circle(c, R, eyeY + 1, 2.3); c.fill();
        c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.moveTo(L - 3.6, eyeY - 3.4); c.lineTo(L + 2.4, eyeY - 1.4); c.moveTo(R + 3.6, eyeY - 3.4); c.lineTo(R - 2.4, eyeY - 1.4); c.stroke();
      } else if (emo === 'resolve') {
        fillPoly(c, [[L - 3.6, eyeY - 2.2], [L + 3, eyeY - 0.6], [L + 3, eyeY + 1.4], [L - 3.6, eyeY + 0.6]], col);
        fillPoly(c, [[R + 3.6, eyeY - 2.2], [R - 3, eyeY - 0.6], [R - 3, eyeY + 1.4], [R + 3.6, eyeY + 0.6]], col);
        circle(c, L + 1, eyeY - 0.8, 1); c.fillStyle = '#FFFFFF'; c.fill(); circle(c, R - 1, eyeY - 0.8, 1); c.fill();
      } else {
        circle(c, L, eyeY, 2.6); c.fillStyle = col; c.fill();
        circle(c, R, eyeY, 2.6); c.fill();
        circle(c, L - 0.8, eyeY - 0.8, 0.8); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill();
        circle(c, R - 0.8, eyeY - 0.8, 0.8); c.fill();
      }
      c.restore();
    }
    // 기계 입
    function mouthM(c, emo, cx, my, mw, col) {
      c.save(); c.strokeStyle = col || INK; c.lineWidth = 2; c.lineCap = 'round'; c.lineJoin = 'round';
      if (emo === 'laugh') { rr(c, cx - mw, my - 2.4, mw * 2, 5.4, 2.4); c.fillStyle = '#1B1230'; c.fill(); c.stroke(); }
      else if (emo === 'smile') { c.beginPath(); c.moveTo(cx - mw, my - 1); c.quadraticCurveTo(cx, my + 3.4, cx + mw, my - 1); c.stroke(); }
      else if (emo === 'angry') { c.beginPath(); c.moveTo(cx - mw, my + 2.6); c.lineTo(cx - mw * 0.4, my - 1); c.lineTo(cx, my + 2); c.lineTo(cx + mw * 0.4, my - 1); c.lineTo(cx + mw, my + 2.6); c.stroke(); }
      else if (emo === 'shock') { ellipse(c, cx, my, mw * 0.5, mw * 0.62, 0); c.fillStyle = '#1B1230'; c.fill(); c.stroke(); }
      else if (emo === 'sad' || emo === 'tear') { c.beginPath(); c.moveTo(cx - mw, my + 2.6); c.quadraticCurveTo(cx, my - 2.4, cx + mw, my + 2.6); c.stroke(); }
      else if (emo === 'resolve') { c.beginPath(); c.moveTo(cx - mw, my); c.lineTo(cx + mw, my); c.stroke(); }
      else { c.beginPath(); c.moveTo(cx - mw * 0.7, my); c.quadraticCurveTo(cx, my + 1.8, cx + mw * 0.7, my); c.stroke(); }
      c.restore();
    }
    // 단일 렌즈 눈 (핍 · MEGA-0)
    function soloEye(c, emo, cx, cy, r, col, t) {
      c.save();
      if (emo === 'smile' || emo === 'laugh') {
        c.strokeStyle = col; c.lineWidth = Math.max(2, r * 0.3); c.lineCap = 'round';
        c.beginPath(); c.arc(cx, cy + r * 0.32, r * 0.72, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      } else if (emo === 'shock') {
        circle(c, cx, cy, r * 0.88); c.strokeStyle = col; c.lineWidth = Math.max(1.8, r * 0.22); c.stroke();
        circle(c, cx, cy, r * 0.28); c.fillStyle = col; c.fill();
      } else if (emo === 'angry') {
        circle(c, cx, cy, r * 0.62); c.fillStyle = '#FF5A6E'; c.fill();
        c.save(); c.beginPath(); c.arc(cx, cy, r * 0.9, 0, TAU); c.clip();
        c.fillStyle = '#1B1230'; c.beginPath(); c.moveTo(cx - r, cy - r * 0.9); c.lineTo(cx + r, cy - r * 0.35); c.lineTo(cx + r, cy - r); c.lineTo(cx - r, cy - r); c.closePath(); c.fill();
        c.restore();
      } else if (emo === 'sad' || emo === 'tear') {
        circle(c, cx, cy + r * 0.2, r * 0.56); c.fillStyle = col; c.fill();
        c.fillStyle = '#1B1230'; c.beginPath(); c.moveTo(cx - r, cy - r); c.lineTo(cx + r, cy - r); c.lineTo(cx + r, cy - r * 0.1); c.lineTo(cx - r, cy - r * 0.1); c.closePath(); c.fill();
      } else if (emo === 'resolve') {
        fillPoly(c, [[cx - r * 0.8, cy - r * 0.34], [cx + r * 0.8, cy - r * 0.08], [cx + r * 0.8, cy + r * 0.36], [cx - r * 0.8, cy + r * 0.1]], col);
        circle(c, cx + r * 0.22, cy - r * 0.02, r * 0.18); c.fillStyle = '#FFFFFF'; c.fill();
      } else {
        circle(c, cx, cy, r * 0.66); c.fillStyle = col; c.fill();
        circle(c, cx - r * 0.2, cy - r * 0.22, r * 0.24); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill();
      }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  초상화 9인 × 감정 8종 (96×96 좌표계 · 메달리온)
    // -------------------------------------------------------------------------
    function drawPortrait(c, who, emo, size, opts) {
      opts = opts || {}; size = size || 120; var t = opts.t || 0;
      var d = WHO_MAP[who] || WHO_MAP.narrator;
      if (!EMOTION_NAMES[emo]) emo = 'calm';
      var s = size / 96;
      c.save(); c.translate(opts.x || 0, opts.y || 0); c.scale(s, s);

      // 메달리온 배경
      circle(c, 48, 48, 47); c.fillStyle = lg(c, 6, 6, 90, 90, [d.col, '#12205A', '#0B1230']); c.fill();
      c.save(); circle(c, 48, 48, 45); c.clip();
      sunburst(c, 48, 48, 74, 20, hexA(d.col2, 0.18), hexA(d.col2, 0.02), t * 0.06);
      dots(c, 2, 2, 92, 92, 6, CREAM, 0.14, 1.1);
      var sy = 8 + ((t * 26) % 84); c.fillStyle = hexA(CYAN, 0.16); c.fillRect(0, sy, 96, 1.6);
      c.restore();
      circle(c, 48, 48, 46); c.strokeStyle = INK; c.lineWidth = 3.4; c.stroke();
      circle(c, 48, 48, 42.5); c.strokeStyle = hexA(d.col2, 0.8); c.lineWidth = 1.4; c.stroke();

      c.save(); circle(c, 48, 48, 42.5); c.clip();

      if (who === 'kuri') {
        // 어깨 + 스카프
        c.beginPath(); c.moveTo(14, 96); c.quadraticCurveTo(20, 70, 48, 68); c.quadraticCurveTo(76, 70, 82, 96); c.closePath();
        c.fillStyle = lg(c, 0, 68, 0, 96, ['#22C8F0', '#0E6A9E']); c.fill(); strokeS(c, 2.8, '#0A4A6A');
        c.beginPath(); c.moveTo(24, 78); c.quadraticCurveTo(48, 68, 72, 78); c.quadraticCurveTo(78, 86, 64, 88); c.quadraticCurveTo(48, 81, 32, 88); c.quadraticCurveTo(18, 86, 24, 78); c.closePath();
        c.fillStyle = MAGENTA; c.fill(); strokeS(c, 1.8, '#7A1A48');
        // 헬멧
        var hg = lg(c, 28, 22, 68, 70, ['#FFFFFF', '#C9D6F5']);
        circle(c, 48, 44, 22); c.fillStyle = hg; c.fill(); strokeS(c, 3.2, '#0A4A6A');
        fillPoly(c, [[42, 21], [63, 25], [67, 36], [43, 31]], ORANGE, '#0A4A6A', 1.8);
        // 바이저 + 눈
        rr(c, 31, 39, 34, 15, 7); c.fillStyle = '#0B1230'; c.fill(); strokeS(c, 1.9, '#0A4A6A');
        eyePair(c, emo, 48, 46.5, 7.5, CYAN, t);
        // 입 (헬멧 아래)
        mouthM(c, emo, 48, 61, 5.5, '#0A4A6A');
        // 이어커뮤
        circle(c, 26.5, 49, 4.6); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.8, '#0A4A6A');
      } else if (who === 'pip') {
        // 로터 암
        c.strokeStyle = CYAN; c.lineWidth = 3.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(13, 34); c.lineTo(26, 42); c.stroke();
        c.beginPath(); c.moveTo(83, 34); c.lineTo(70, 42); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.75)';
        c.beginPath(); c.ellipse(13, 33, 8, 2.4, 0, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(83, 33, 8, 2.4, 0, 0, TAU); c.fill();
        // 몸통
        circle(c, 48, 50, 24); c.fillStyle = lg(c, 26, 26, 70, 74, ['#FFF9EE', '#BFE6FF']); c.fill(); strokeS(c, 3.2, '#0A7DA8');
        // 눈 소켓 + 눈
        circle(c, 51, 47, 12); c.fillStyle = '#0B1230'; c.fill();
        soloEye(c, emo, 51, 47, 9, CYAN, t);
        // 볼 줄무늬
        rr(c, 24, 58, 12, 4.5, 2); c.fillStyle = ORANGE; c.fill();
        // 안테나
        c.strokeStyle = CYAN; c.lineWidth = 2.4; c.beginPath(); c.moveTo(40, 26); c.lineTo(35, 15); c.stroke();
        circle(c, 34.5, 13, 3.4); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.4, '#0A4A6A');
        mouthM(c, emo, 52, 65, 4.6, '#0A7DA8');
        if (emo === 'tear' || emo === 'sad') emoMarks(c, emo, 51, 47, 9);
        else if (emo === 'smile' || emo === 'laugh') emoMarks(c, emo, 51, 47, 9);
        else if (emo === 'angry' || emo === 'shock' || emo === 'resolve') emoMarks(c, emo, 51, 47, 9);
      } else if (who === 'luna') {
        // 어깨
        c.beginPath(); c.moveTo(10, 96); c.quadraticCurveTo(16, 66, 48, 64); c.quadraticCurveTo(80, 66, 86, 96); c.closePath();
        c.fillStyle = lg(c, 0, 64, 0, 96, ['#7A4DFF', '#3A1F9E']); c.fill(); strokeS(c, 3, INK);
        // 목
        rr(c, 41, 55, 14, 12, 5); c.fillStyle = '#F2C4A0'; c.fill(); strokeS(c, 2.2, INK);
        // 얼굴
        circle(c, 48, 40, 18); c.fillStyle = lg(c, 30, 22, 66, 58, ['#FFE0C8', '#E8B48C']); c.fill(); strokeS(c, 3.2, INK);
        // 머리카락
        fillPoly(c, [[29, 42], [30, 26], [40, 17], [60, 17], [68, 28], [67, 44], [60, 30], [48, 24], [36, 30], [33, 48]], '#7A4DFF', '#2A1A6A', 2.4);
        emoFace(c, emo, 48, 41, 7, 51, 8);
        // 헤드셋
        c.strokeStyle = GOLD; c.lineWidth = 3.6; c.lineCap = 'round';
        c.beginPath(); c.arc(48, 40, 21, -0.5, 2.8); c.stroke();
        rr(c, 21.5, 35, 9, 15, 3); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.8, '#5A3A0A');
        c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.moveTo(26, 49); c.lineTo(37, 57); c.lineTo(42, 53); c.stroke();
        rr(c, 40, 50, 10, 3.6, 1.8); c.fillStyle = MAGENTA; c.fill(); strokeS(c, 1.2, '#7A1A48');
      } else if (who === 'brutebox') {
        // 박스 머리
        rr(c, 18, 26, 60, 46, 9); c.fillStyle = lg(c, 18, 26, 78, 72, ['#FFB05A', '#FF8A3C', '#B8481A']); c.fill(); strokeS(c, 3.2, '#3A1408');
        // 위험 줄무늬
        c.save(); rr(c, 18, 58, 60, 11, 2); c.clip(); c.fillStyle = GOLD; c.fillRect(18, 58, 60, 11);
        c.fillStyle = '#1B1230'; for (var h2 = -4; h2 < 8; h2++) { c.beginPath(); c.moveTo(18 + h2 * 12, 69); c.lineTo(30 + h2 * 12, 58); c.lineTo(36 + h2 * 12, 58); c.lineTo(24 + h2 * 12, 69); c.closePath(); c.fill(); }
        c.restore();
        // 바이저
        rr(c, 27, 36, 42, 15, 7); c.fillStyle = '#1B1230'; c.fill(); strokeS(c, 2.2, '#FFD24A');
        eyePair(c, emo, 48, 43.5, 9, '#FF5A6E', t);
        mouthM(c, emo, 48, 66, 7, '#3A1408');
        // 안테나
        c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.moveTo(68, 27); c.lineTo(76, 13); c.stroke();
        circle(c, 77, 11, 3.6); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.6, '#3A1408');
        emoMarks(c, emo, 48, 43.5, 9);
      } else if (who === 'rainviper') {
        // 쐐기 머리
        fillPoly(c, [[14, 50], [28, 25], [54, 18], [76, 30], [81, 52], [58, 69], [32, 67]], lg(c, 16, 20, 80, 70, ['#9CFFF5', '#1FE0D0', '#0A4A60']), '#063A4A', 3.2);
        fillPoly(c, [[28, 25], [52, 20], [44, 36], [28, 42]], 'rgba(255,255,255,0.34)');
        // 눈 소켓
        circle(c, 51, 43, 10); c.fillStyle = '#0B1230'; c.fill(); strokeS(c, 1.8, '#063A4A');
        soloEye(c, emo, 51, 43, 7.6, emo === 'angry' ? '#FF5A6E' : '#9CFFF5', t);
        // 송곳니
        fillPoly(c, [[31, 62], [36, 78], [41, 62]], '#F5F7FF', '#063A4A', 1.6);
        fillPoly(c, [[46, 64], [51, 80], [56, 64]], '#F5F7FF', '#063A4A', 1.6);
        // 지느러미
        fillPoly(c, [[60, 21], [77, 7], [81, 23]], MAGENTA, '#5A0A30', 2);
        emoMarks(c, emo, 51, 43, 9);
      } else if (who === 'monoracer') {
        // 차량 머리
        fillPoly(c, [[13, 44], [25, 22], [51, 16], [78, 26], [83, 52], [56, 69], [28, 65]], lg(c, 14, 20, 82, 68, ['#D9E6FF', '#7CA2F0', '#26407A']), '#0B1230', 3.2);
        // 앞유리
        fillPoly(c, [[23, 37], [33, 24], [52, 22], [56, 41]], '#0B1230', '#0B1230', 1.8);
        fillPoly(c, [[27, 36], [35, 27], [44, 26], [45, 38]], hexA('#8CF4FF', 0.9));
        eyePair(c, emo, 42, 32, 7.5, emo === 'angry' ? '#FF5A6E' : '#8CF4FF', t);
        // 금색 스트라이프 + 별
        c.fillStyle = GOLD; c.fillRect(28, 52, 34, 4.4);
        circle(c, 68, 46, 5.2); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.4, '#1B2450');
        // 헤드라이트
        circle(c, 20, 50, 3.4); c.fillStyle = CREAM; c.fill();
        emoMarks(c, emo, 42, 32, 9);
      } else if (who === 'skybaron') {
        // 후광
        c.strokeStyle = GOLD; c.lineWidth = 3.4; c.beginPath(); c.ellipse(48, 18, 27, 7.5, 0, 0, TAU); c.stroke();
        circle(c, 22, 18, 3.2); c.fillStyle = CREAM; c.fill(); circle(c, 74, 18, 3.2); c.fillStyle = CREAM; c.fill();
        // 날개
        fillPoly(c, [[30, 48], [12, 40], [8, 62], [26, 66]], '#8A5CFF', '#1B0E4E', 2.2);
        fillPoly(c, [[66, 48], [84, 40], [88, 62], [70, 66]], '#8A5CFF', '#1B0E4E', 2.2);
        // 머리
        rr(c, 29, 27, 38, 31, 8); c.fillStyle = lg(c, 29, 27, 67, 58, ['#D8C8FF', '#5A2ED0', '#2A1470']); c.fill(); strokeS(c, 2.6, GOLD);
        // 별 코어 눈
        circle(c, 48, 43, 10); c.fillStyle = '#2A1A6A'; c.fill();
        soloEye(c, emo, 48, 43, 7.4, emo === 'angry' ? '#FF5A6E' : GOLD, t);
        // 왕관
        fillPoly(c, [[29, 28], [26, 11], [37, 19], [48, 7], [59, 19], [70, 11], [67, 28]], GOLD, '#8A5A1A', 2);
        circle(c, 48, 18, 3, MAGENTA); c.fill();
        mouthM(c, emo, 48, 54, 7, '#FFD24A');
        emoMarks(c, emo, 48, 43, 9);
      } else if (who === 'megazero') {
        // 메인프레임 옥타곤
        fillPoly(c, [[48, 10], [78, 24], [84, 52], [68, 82], [28, 82], [12, 52], [18, 24]], lg(c, 12, 10, 84, 82, ['#2A0E3A', '#12061E', '#05060F']), RED, 3);
        // 회로선
        c.strokeStyle = hexA(VIOLET, 0.6); c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(18, 30); c.lineTo(30, 40); c.moveTo(78, 30); c.lineTo(66, 40); c.moveTo(20, 70); c.lineTo(32, 64); c.moveTo(76, 70); c.lineTo(64, 64); c.stroke();
        // 렌즈
        circle(c, 48, 46, 20); c.fillStyle = '#0B0A18'; c.fill(); strokeS(c, 2.4, RED);
        c.strokeStyle = hexA(VIOLET, 0.8); c.lineWidth = 1.4; circle(c, 48, 46, 16); c.stroke();
        soloEye(c, emo, 48, 46, 13, emo === 'shock' ? '#FFD24A' : (emo === 'sad' || emo === 'tear' ? '#B58CFF' : RED), t);
        // 글리치 바 (격노·경악)
        if (emo === 'angry' || emo === 'shock') {
          c.fillStyle = hexA(CYAN, 0.55); c.fillRect(20, 30 + ((t * 30) % 30), 26, 1.6);
          c.fillStyle = hexA(RED, 0.55); c.fillRect(54, 58 - ((t * 26) % 24), 22, 1.6);
        }
        // 라벨
        txt(c, 'MEGA-0', 48, 82, 7.5, CREAM, '#12061E', 2.4, 'center', FONT);
      } else {
        // narrator — 터미널 024
        rr(c, 16, 24, 64, 50, 6); c.fillStyle = '#0A1630'; c.fill(); strokeS(c, 2.8, CYAN);
        c.fillStyle = hexA(CYAN, 0.85); rr(c, 16, 24, 64, 12, 5); c.fill();
        circle(c, 22, 30, 1.8, '#FF5A6E'); circle(c, 28, 30, 1.8, GOLD); circle(c, 34, 30, 1.8, LIME);
        txt(c, 'TERMINAL 024', 49, 44, 8.4, CYAN, null, 0, 'center', FONT);
        txt(c, emo === 'shock' ? '> SIGNAL LOST' : (emo === 'smile' || emo === 'laugh' ? '> DELIVERED!' : (emo === 'resolve' ? '> ROUTE 024' : (emo === 'sad' || emo === 'tear' ? '> LAST CALL' : '> NIGHT SHIFT'))), 48, 58, 8.6, emo === 'shock' ? GOLD : CREAM, null, 0, 'center', FONT);
        // 커서
        if (Math.floor(t * 2.4) % 2 === 0) { c.fillStyle = CYAN; c.fillRect(68, 63, 5, 2.4); }
        // 스캔라인
        c.fillStyle = hexA(CYAN, 0.12); for (var q = 0; q < 4; q++) c.fillRect(18, 50 + q * 5, 60, 1);
        // 작은 소포
        fillPoly(c, [[74, 14], [88, 20], [88, 34], [74, 28]], GOLD, '#7A5A12', 1.6);
        c.strokeStyle = '#7A5A12'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(81, 17); c.lineTo(81, 31); c.stroke();
      }

      c.restore();
      // 메달리온 외곽 링
      circle(c, 48, 48, 46); strokeS(c, 3.4, INK);
      circle(c, 48, 48, 49.5); c.strokeStyle = hexA(d.col2, 0.85); c.lineWidth = 1.8; c.stroke();
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  이야기 배경 — 배송 터미널 × 로우폴리 하늘 (10시퀀스)
    // -------------------------------------------------------------------------
    function terminalPalette() {
      return { no: 9, sky: ['#030718', '#071230', '#0E2A5C', '#1C4E96'], sunMode: 'moon', sun: '#CFE6FF', sun2: '#8EE9FF',
        far: '#0A1A3C', near: '#050D22', cloud: '#5C9BE8', window: '#FFD24A', accent2: '#FF3E8E', space: false, rain: true, monorail: false };
    }
    function drawStoryBg(c, key, t) {
      t = t || 0;
      var meta = STORY_META[key] || STORY_META.prologue;
      var W = 390, H = 800, i;
      c.save();
      var d = meta.district >= 0 ? S.DISTRICTS[meta.district] : terminalPalette();
      S.drawSky(c, d, t, W, H, (t * 26) % 240);

      // 속도 스트리크 (터미널 속도감)
      c.save(); c.lineCap = 'round';
      for (i = 0; i < 9; i++) {
        var yy = 96 + i * 80 + Math.sin(i * 2.1) * 14;
        var len = 54 + (i % 4) * 34;
        var xx = W + 40 - ((t * (140 + i * 37)) % (W + len + 80));
        c.strokeStyle = hexA(i % 2 ? CYAN : (d.accent2 || CYAN), 0.16); c.lineWidth = 1.6 + (i % 3);
        c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + len, yy); c.stroke();
      }
      c.restore();

      // 터미널 격자 바닥
      c.save();
      for (i = 0; i < 9; i++) {
        var gy = H - 18 - i * i * 2.7;
        c.strokeStyle = hexA(CYAN, 0.08 + i * 0.006); c.lineWidth = 1;
        c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke();
      }
      for (i = -6; i <= 6; i++) {
        c.strokeStyle = hexA(CYAN, 0.07); c.lineWidth = 1;
        c.beginPath(); c.moveTo(W / 2 + i * 20, H - 18); c.lineTo(W / 2 + i * 78, H - 268); c.stroke();
      }
      c.restore();

      // 워터마크 024
      c.save(); c.globalAlpha = 0.07; c.fillStyle = CYAN;
      c.font = '900 210px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.fillText('024', W / 2, H - 130);
      c.restore();

      if (meta.district < 0) {
        // 프롤로그 — 폐쇄된 터미널 024 실루엣 + 분류 벨트
        c.save();
        rr(c, 34, 552, 322, 246, 12); c.fillStyle = 'rgba(4,8,22,0.78)'; c.fill();
        c.strokeStyle = hexA(CYAN, 0.5); c.lineWidth = 2; c.stroke();
        txt(c, 'TERMINAL 024', 195, 590, 18, hexA(CYAN, 0.9), null, 0, 'center', FONT);
        // 분류 벨트
        c.fillStyle = 'rgba(34,230,255,0.14)'; rr(c, 48, 690, 294, 14, 7); c.fill();
        c.strokeStyle = hexA(CYAN, 0.5); c.lineWidth = 1.6; rr(c, 48, 690, 294, 14, 7); c.stroke();
        for (i = 0; i < 5; i++) {
          var bx = 58 + ((i * 62 + t * 46) % 280);
          S.drawParcel(c, bx, 680 + Math.sin(t * 3 + i) * 2, 1.15, S.PARCEL_KINDS[i % 5], t, 0.05 * Math.sin(t + i));
        }
        // 잠긴 셔터
        c.strokeStyle = hexA('#9FC0EA', 0.32); c.lineWidth = 1.4;
        for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(60, 620 + i * 8); c.lineTo(330, 620 + i * 8); c.stroke(); }
        c.restore();
      }

      if (key === 'true_end') {
        // 진엔딩 — 열린 24번 소포에서 위로 솟는 빛줄기 + 마스터 키
        c.save();
        var bx2 = W / 2, by2 = 628;
        var g = c.createLinearGradient(0, by2, 0, 40);
        g.addColorStop(0, hexA('#FFE08A', 0.6)); g.addColorStop(0.5, hexA(GOLD, 0.2)); g.addColorStop(1, hexA(GOLD, 0));
        fillPoly(c, [[bx2 - 30, by2], [bx2 + 30, by2], [bx2 + 150, 40], [bx2 - 150, 40]], g);
        sunburst(c, bx2, by2, 130, 20, hexA('#FFE9A8', 0.22), hexA('#FFE9A8', 0), t * 0.2);
        S.drawParcel(c, bx2, by2, 2.1, 'gold', t, -0.08);
        // 마스터 키
        c.save(); c.translate(bx2 + 46, by2 - 42); c.rotate(-0.4 + Math.sin(t * 1.6) * 0.06);
        circle(c, 0, 0, 7); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
        c.beginPath(); c.moveTo(6, 2); c.lineTo(26, 12); c.moveTo(20, 9); c.lineTo(18, 15); c.moveTo(25, 11); c.lineTo(23, 17); c.stroke();
        c.restore();
        sparkle(c, bx2 - 40, by2 - 56, 7, GOLD, 0.9, t);
        sparkle(c, bx2 + 6, by2 - 86, 5, CREAM, 0.85, t + 0.5);
        sparkle(c, bx2 + 70, by2 - 16, 5, CYAN, 0.8, t + 1.1);
        c.restore();
      }

      if (meta.bright) {
        // 해금된 봉인 — 가산 글로우 + 반짝임
        c.save();
        var gr = rg(c, W / 2, 250, 20, W / 2, 250, 300, [hexA(GOLD, 0.16), hexA(GOLD, 0)]);
        c.fillStyle = gr; c.fillRect(0, 0, W, H);
        for (i = 0; i < 4; i++) sparkle(c, 62 + i * 86, 220 + (i % 2) * 96 + Math.sin(t * 1.4 + i) * 8, 5, GOLD, 0.75, t + i);
        c.restore();
      }

      // 상·하단 가독 스크림
      c.fillStyle = lg(c, 0, 0, 0, 170, [hexA('#05070F', 0.86), hexA('#05070F', 0)]); c.fillRect(0, 0, W, 170);
      c.fillStyle = lg(c, 0, H - 240, 0, H, [hexA('#05070F', 0), hexA('#05070F', 0.9)]); c.fillRect(0, H - 240, W, 240);

      // 스캔라인
      drawScanlines(c, W, H, 0.7, 4);
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  FX — 아케이드 임팩트 프레임 · 스피드 컷인 · 스캔라인
    // -------------------------------------------------------------------------
    function drawImpactFrame(c, w, h, alpha, color) {
      if (!(alpha > 0)) return;
      c.save(); c.globalAlpha = clamp(alpha, 0, 1);
      var col = color || GOLD;
      // 아케이드 코너 브래킷
      c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
      var m = 14, L = 46;
      [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(function (q) {
        c.beginPath(); c.moveTo(q[0] + q[2] * L, q[1]); c.lineTo(q[0], q[1]); c.lineTo(q[0], q[1] + q[3] * L); c.stroke();
      });
      // 방사 스피드 라인
      var cx = w / 2, cy = h * 0.42, n = 26;
      c.lineWidth = 2.2;
      for (var i = 0; i < n; i++) {
        var a = i * TAU / n + (i % 2) * 0.07, r0 = 150 + (i % 3) * 26, r1 = r0 + 70 + (i % 4) * 22;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      }
      // 상·하단 셰브런 스트립
      for (var k = 0; k < 6; k++) {
        chevron(c, 30 + k * 66, 30, 14, 8, hexA(col, 0.85), 2.4);
        chevron(c, w - 44 - k * 66, h - 30, -14, 8, hexA(col, 0.85), 2.4);
      }
      c.restore();
    }
    function drawCutin(c, text, sub, color, p, w, h) {
      if (!text || p == null) return;
      var a = clamp(Math.min(p / 0.12, (1 - p) / 0.2), 0, 1);
      if (a <= 0) return;
      c.save(); c.globalAlpha = a;
      c.translate(w / 2, h * 0.34); c.rotate(-0.07);
      c.translate((1 - clamp(p / 0.16, 0, 1)) * -w * 0.9, 0);
      c.fillStyle = 'rgba(5,8,22,.9)'; c.fillRect(-w, -42, w * 2, 84);
      c.fillStyle = color || GOLD; c.fillRect(-w, -44, w * 2, 4.5); c.fillRect(-w, 39.5, w * 2, 4.5);
      c.fillStyle = hexA(color || GOLD, 0.18); c.fillRect(-w, -36, w * 2, 12);
      // 스피드 셰브런
      c.strokeStyle = hexA(color || GOLD, 0.85); c.lineWidth = 2.4;
      for (var i = 0; i < 9; i++) { var x = -150 + i * 38; chevron(c, x, -58, 11, 8, hexA(color || GOLD, 0.8), 2.2); chevron(c, x, 58, 11, 8, hexA(color || GOLD, 0.8), 2.2); }
      c.font = '900 37px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText(text, 0, -6);
      c.fillStyle = color || GOLD; c.fillText(text, 0, -6);
      if (sub) { c.font = '900 11px ' + FONT; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(sub, 0, 25); c.fillStyle = CREAM; c.fillText(sub, 0, 25); }
      c.restore();
    }

    // -------------------------------------------------------------------------
    //  타이틀 v2 · 진엔딩 카드 「24번 소포의 수취인」
    // -------------------------------------------------------------------------
    function drawTitleV2(c, w, h, t) {
      S.drawTitleScene(c, t, w, h);
      c.save();
      drawScanlines(c, w, h, 0.65, 4);
      // 상·하단 그라데이션
      c.fillStyle = lg(c, 0, 0, 0, 150, [hexA('#05070F', 0.55), hexA('#05070F', 0)]); c.fillRect(0, 0, w, 150);
      c.fillStyle = lg(c, 0, h - 220, 0, h, [hexA('#05070F', 0), hexA('#05070F', 0.8)]); c.fillRect(0, h - 220, w, 220);
      // 아케이드 코너
      c.strokeStyle = hexA(CYAN, 0.75); c.lineWidth = 3.4; c.lineCap = 'round';
      var m = 10, L = 34;
      [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(function (q) {
        c.beginPath(); c.moveTo(q[0] + q[2] * L, q[1]); c.lineTo(q[0], q[1]); c.lineTo(q[0], q[1] + q[3] * L); c.stroke();
      });
      // 셰브런 스트립
      for (var i = 0; i < 7; i++) { chevron(c, 22 + i * 30, 22, 9, 6, hexA(CYAN, 0.65), 2); chevron(c, w - 22 - i * 30, h - 22, -9, 6, hexA(MAGENTA, 0.7), 2); }
      // v2.0 배지
      circle(c, w - 38, 456, 22); c.fillStyle = lg(c, w - 52, 440, w - 24, 472, ['#FF3E8E', '#B81A5A', '#7A1240']); c.fill(); strokeS(c, 2.4, INK);
      circle(c, w - 38, 456, 16.5); c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.5; c.stroke();
      txt(c, 'v2.0', w - 38, 456.5, 11.5, GOLD, INK, 3, 'center', FONT);
      c.restore();
    }
    function drawTrueEndingCard(c, w, h, t) {
      w = w || 320; h = h || 168; t = t || 0;
      c.save(); rr(c, 0, 0, w, h, 6); c.clip();
      // 밤 → 새벽 하늘
      c.fillStyle = lg(c, 0, 0, 0, h, ['#050B22', '#101A4A', '#3A2A7A', '#FF7A5A', '#FFD98A']); c.fillRect(0, 0, w, h);
      // 별
      var rnd = S.util.mulberry32(240); for (var i = 0; i < 42; i++) { c.fillStyle = hexA(i % 4 ? '#CFE6FF' : GOLD, 0.35 + 0.5 * Math.abs(Math.sin(t + i))); c.fillRect(rnd() * w, rnd() * h * 0.42, 1.6, 1.6); }
      // 사구역 색 실루엣
      var cols = ['#3B2A6E', '#123A55', '#2A3F74', '#2B2A6E'];
      var tops = [h * 0.66, h * 0.58, h * 0.7, h * 0.62];
      for (var k = 0; k < 4; k++) {
        var bx = k * (w / 4);
        c.fillStyle = cols[k]; c.fillRect(bx, tops[k], w / 4 - 2, h - tops[k]);
        c.fillStyle = hexA(GOLD, 0.75); for (var q = 0; q < 5; q++) c.fillRect(bx + 8 + q * 13, tops[k] + 12 + (q % 2) * 10, 5, 5);
        c.fillStyle = hexA(CYAN, 0.6); c.fillRect(bx, tops[k], w / 4 - 2, 2);
      }
      c.fillStyle = 'rgba(4,7,20,0.55)'; c.fillRect(0, h * 0.78, w, h * 0.22);
      // 열린 24번 소포 + 빛줄기
      var cx = w * 0.5, cy = h * 0.78;
      var g = c.createLinearGradient(0, cy, 0, 14);
      g.addColorStop(0, hexA('#FFE9A8', 0.6)); g.addColorStop(0.55, hexA(GOLD, 0.18)); g.addColorStop(1, hexA(GOLD, 0));
      fillPoly(c, [[cx - 14, cy], [cx + 14, cy], [cx + 74, 14], [cx - 74, 14]], g);
      sunburst(c, cx, cy, 64, 18, hexA('#FFE9A8', 0.28), hexA('#FFE9A8', 0), t * 0.15);
      S.drawParcel(c, cx, cy, 1.35, 'gold', t, -0.06);
      // 024 태그
      rr(c, cx - 15, cy - 42, 30, 14, 4); c.fillStyle = GOLD; c.fill(); strokeS(c, 1.4, '#7A5A12');
      txt(c, '024', cx, cy - 34.5, 9, '#3A2202', null, 0, 'center', FONT);
      // 마스터 키
      c.save(); c.translate(cx + 28, cy - 22); c.rotate(-0.42 + Math.sin(t * 1.4) * 0.05);
      circle(c, 0, 0, 4); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.moveTo(4, 1); c.lineTo(17, 7); c.moveTo(13, 5); c.lineTo(12, 9); c.moveTo(16, 6.5); c.lineTo(15, 10.5); c.stroke();
      c.restore();
      // 쿠리 + 핍 실루엣
      c.save(); c.translate(cx - 62, h * 0.86); c.scale(0.62, 0.62); S.drawCourier(c, 0, 0, { state: 'cheer', tossing: false, invuln: 0 }, t); c.restore();
      c.save(); c.translate(cx - 88, h * 0.62); c.scale(0.56, 0.56); S.drawPip(c, 0, 0, t); c.restore();
      // 문구
      txt(c, 'TERMINAL 024 · DELIVERED', w / 2, h - 13, 8.6, CREAM, '#05070F', 3, 'center', FONT);
      // 스캔라인
      c.save(); c.globalAlpha = 0.4; for (var y = 0; y < h; y += 4) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(0, y, w, 1.2); } c.restore();
      c.restore();
      c.strokeStyle = INK; c.lineWidth = 4.5; rr(c, 2.5, 2.5, w - 5, h - 5, 5); c.stroke();
      c.strokeStyle = hexA(GOLD, 0.85); c.lineWidth = 1.6; rr(c, 7.5, 7.5, w - 15, h - 15, 3); c.stroke();
    }

    // -------------------------------------------------------------------------
    //  팔레트 / 필터 6종 — none · neon · sepia · mono · ink · sunset
    // -------------------------------------------------------------------------
    var FILTERS = [
      { id: 'none',   name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '로우폴리 네온 원색 그대로' },
      { id: 'neon',   name: '네온',   en: 'NEON',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.06) hue-rotate(-14deg)', note: '채도 폭발 · 심야 네온 터미널' },
      { id: 'sepia',  name: '세피아', en: 'SEPIA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 배달 일지' },
      { id: 'mono',   name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 · 불 꺼진 밤의 터미널' },
      { id: 'ink',    name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 모노크롬 그래픽' },
      { id: 'sunset', name: '선셋',   en: 'SUNSET',   glyph: '🌇', css: 'sepia(.4) saturate(1.65) hue-rotate(-22deg) contrast(1.1) brightness(1.05)', note: '노을빛 주황 · 새벽 골목 물들임' }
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

    // -------------------------------------------------------------------------
    //  공개 API — window.TurboParcelSpritesV2
    // -------------------------------------------------------------------------
    var API = {
      version: '2.0.0',
      WHO: WHO, EMOTIONS: EMOTIONS, EMOTION_NAMES: EMOTION_NAMES, STORY_META: STORY_META, STORY_BG_KEYS: STORY_BG_KEYS,
      WHO_MAP: WHO_MAP, whoById: function (id) { return WHO_MAP[id] || WHO_MAP.narrator; },
      FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter,
      PaletteFX: { FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, cycleFilter: cycleFilter, applyFilter: applyFilter },
      Portraits: { draw: drawPortrait, list: WHO, emotions: EMOTIONS, names: EMOTION_NAMES },
      StoryBg: { draw: drawStoryBg, keys: STORY_BG_KEYS, meta: STORY_META },
      FX: { drawImpactFrame: drawImpactFrame, drawCutin: drawCutin, drawScanlines: drawScanlines },
      Scenes: { drawTitle: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard },
      drawPortrait: drawPortrait, drawStoryBg: drawStoryBg, drawImpactFrame: drawImpactFrame, drawCutin: drawCutin,
      drawScanlines: drawScanlines, drawTitleV2: drawTitleV2, drawTrueEndingCard: drawTrueEndingCard,
      clearCache: clearCache
    };
    return API;
  })();

  global.TurboParcelSpritesV2 = V2;
  if (!global.TurboParcelSprites) { global.TurboParcelSprites = S; global.GameSprites = S; }
})(typeof window !== 'undefined' ? window : this);
