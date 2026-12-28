/* ============================================================================
 *  TurboParcelSprites — 📦 터보 파셀: 옥상 드론 배송 레이싱 ULTRA 공용 코드 아트 모듈
 *  아이소메트릭/로우폴리 기하학 팝 일러스트 × 노을·네온 시안 하늘
 *  Canvas 2D 절차 드로잉: 하늘 4구역(새벽 골목·비 오는 테크 빌딩·하늘 모노레일·궤도 스카이포트) ·
 *  로우폴리 옥상 빌딩 · 쿠리어 쿠리 · 보조 드론 핍 · 방해/목표 드론 · 라이벌 메카 보스 4종 ·
 *  목표 링(창문/드론/보스 수취구) · 장애물 4종(레이저·실외기·간판·크레인) · 소포 상자 ·
 *  타이틀/허브 미니 장면 · 초상화 7종 · 게임 데이터
 *  window.TurboParcelSprites (+ window.GameSprites 별칭)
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
})();
