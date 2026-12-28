/* ============================================================================
 *  AstraNovaSprites — 아스트라 노바: 제로-G 도그파이트 ULTRA 코드 아트 모듈
 *  (#010 우주 정거장 합성 → 360° 무중력 관성 우주선 도그파이트 × 정거장 생존 RPG)
 *
 *  화풍: 드래곤볼/소년만화 굵은 잉크 집중선 × 호안 미로 원색 색면 성운
 *  Canvas 2D 벡터 드로잉만으로 그리는 재사용 가능한 코드 에셋:
 *   · 기체 4종 (NOVA-01 / COMET-02 / AEGIS-03 / PHANTOM-04) + 기(氣) 오라 + 추진 화염
 *   · 해적 전투기 5종 (스커밋·건쉽·랜서·마인러·에이스)
 *   · 모함 보스 4종 (스크랩 캐리어 기간트 / 크림슨 드레드노트 / 글레이서 아크 / 이클립스 소버린)
 *   · 성계 배경 4종 (소행성 폐허 · 붉은 성운 · 얼음 고리 · 흑태양 코어)
 *   · 집중선 폭발·기 오라·탄환·미사일·쉴드 아크·픽업 아이템·정거장·초상화
 *
 *  POINT STUDIO 공용 에셋 — assets/code/astra-nova-sprites.js
 * ========================================================================== */
window.AstraNovaSprites = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  var INK = '#14110F';
  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var SERIF = '"Noto Serif CJK KR","Nanum Myeongjo","Batang",Georgia,serif';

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
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.closePath(); }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.closePath(); }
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

  // --------------------------------------------------------------------------
  //  데이터 — 성계 4곳
  // --------------------------------------------------------------------------
  var SYSTEMS = [
    { id: 'ruins', no: 1, name: '소행성 폐허', sub: '무너진 궤도의 시작', bossId: 'gigant', bossName: '스크랩 캐리어 「기간트」', bossTitle: '고철을 먹고 자란 약탈 모함',
      desc: '아스트라-10의 낡은 도킹 링이 부서져 떠도는 소행성 폐허. 약탈 해적단의 정찰 편대가 진을 쳤다.',
      pal: { top: '#FBE9B7', mid: '#F6C453', bottom: '#F29E38', blob: ['#E63946', '#1D4E9E', '#2A9D8F', '#FFD23F', '#F7F1DC'], accent: '#E63946', bullet: '#FF5A3C', rock: '#8B7460' },
      waves: [
        [['scout', 'scout', 'scout', 'lancer']],
        [['scout', 'gunner', 'scout', 'lancer', 'scout']],
        [['gunner', 'lancer', 'scout', 'minelayer', 'scout', 'ace']]
      ] },
    { id: 'nebula', no: 2, name: '붉은 성운', sub: '피로 물든 별의 요람', bossId: 'dread', bossName: '크림슨 드레드노트 「블러드문」', bossTitle: '붉은 초신성의 약탈 함대 기함',
      desc: '핏빛 가스가 소용돌이치는 성운. 해적 함대의 기함이 초신성 잔해를 삼키며 힘을 키우고 있다.',
      pal: { top: '#5B1030', mid: '#B3122F', bottom: '#E63946', blob: ['#FFD23F', '#4CC9F0', '#2B2D6E', '#F4A261', '#FF6B9D'], accent: '#FFD23F', bullet: '#FF3B6B', rock: '#5A2030' },
      waves: [
        [['scout', 'scout', 'lancer', 'gunner', 'scout']],
        [['lancer', 'gunner', 'scout', 'minelayer', 'scout', 'lancer']],
        [['gunner', 'lancer', 'ace', 'scout', 'minelayer', 'scout', 'lancer']]
      ] },
    { id: 'ring', no: 3, name: '얼음 고리', sub: '영원히 얼어붙은 궤도', bossId: 'glacier', bossName: '글레이서 아크 「프로스트바이트」', bossTitle: '얼음 고리를 감싸는 빙결 모함',
      desc: '거대한 얼음 고리와 유리처럼 투명한 혜성들이 도는 성계. 해적의 빙결 모함이 고리 한가운데를 막았다.',
      pal: { top: '#DDF3FF', mid: '#7CC9F0', bottom: '#1B3B6F', blob: ['#FF4D8D', '#FFE066', '#2EC4B6', '#FFFFFF', '#4CC9F0'], accent: '#FF4D8D', bullet: '#4CC9F0', rock: '#9FD6EF' },
      waves: [
        [['scout', 'gunner', 'scout', 'lancer', 'scout']],
        [['lancer', 'minelayer', 'gunner', 'scout', 'lancer', 'scout']],
        [['gunner', 'ace', 'lancer', 'scout', 'minelayer', 'scout', 'lancer', 'gunner']]
      ] },
    { id: 'core', no: 4, name: '흑태양 코어', sub: '궤도가 무너진 곳', bossId: 'sovereign', bossName: '이클립스 소버린', bossTitle: '흑태양을 두른 해적왕의 기함',
      desc: '빛을 삼키는 흑태양이 우주 중심에서 타오른다. 아스트라-10의 궤도를 무너뜨린 해적왕이 기다린다.',
      pal: { top: '#0B0A14', mid: '#170F2E', bottom: '#2A1030', blob: ['#FFD23F', '#FF3B30', '#6A4CFF', '#FF8A00', '#E63946'], accent: '#FFD23F', bullet: '#FF3B30', rock: '#3B2A4A' },
      waves: [
        [['scout', 'lancer', 'scout', 'gunner', 'lancer', 'scout']],
        [['lancer', 'gunner', 'ace', 'scout', 'minelayer', 'scout', 'lancer']],
        [['ace', 'lancer', 'scout', 'gunner', 'minelayer', 'ace', 'scout', 'lancer', 'gunner']]
      ] }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 기체 4종
  // --------------------------------------------------------------------------
  var SHIPS = [
    { id: 'nova', no: 1, name: 'NOVA-01 「새벽의 창」', short: '노바', role: '균형형 · 펄스 캐논', weapon: 'w_pulse',
      desc: '아스트라-10의 양산형 주력기. twin 펄스 캐논의 균형 잡힌 화력과 기동력.', hp: 110, accel: 320, maxSpd: 300, turn: 3.9, drag: 0.22, cost: 0, req: '',
      stats: { 화력: 3, 기동: 3, 장갑: 3 } },
    { id: 'comet', no: 2, name: 'COMET-02 「붉은 혜성」', short: '혜성', role: '속공형 · 스프레드 버스터', weapon: 'w_spread',
      desc: '가벼운 장갑 대신 폭발적인 선회와 추진을 얻은 고속 요격기. 3갈래 확산탄으로 좁은 틈을 쓸어버린다.', hp: 85, accel: 400, maxSpd: 360, turn: 4.7, drag: 0.26, cost: 420, req: 's0',
      stats: { 화력: 3, 기동: 5, 장갑: 2 } },
    { id: 'aegis', no: 3, name: 'AEGIS-03 「강철 방패」', short: '이지스', role: '중장갑형 · 레일 랜스', weapon: 'w_rail',
      desc: '전선용 중장갑 기체. 느리지만 단단하고, 관통 레일 랜스가 적을 꿰뚫는다.', hp: 170, accel: 250, maxSpd: 250, turn: 3.0, drag: 0.24, cost: 760, req: 's1',
      stats: { 화력: 5, 기동: 2, 장갑: 5 } },
    { id: 'phantom', no: 4, name: 'PHANTOM-04 「유령」', short: '팬텀', role: '유리대포형 · 프리즘 빔', weapon: 'w_beam',
      desc: '스텔스 실험기. 얇은 선체 대신 근거리에서 프리즘 빔을 폭발적으로 퍼붓는다.', hp: 80, accel: 360, maxSpd: 340, turn: 4.3, drag: 0.18, cost: 1100, req: 's2',
      stats: { 화력: 5, 기동: 4, 장갑: 1 } }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 무장 12종 (주무장 4 · 미사일 4 · 실드 4)
  // --------------------------------------------------------------------------
  var WEAPONS = [
    { id: 'w_pulse', no: 1, kind: 'primary', name: '펄스 캐논', icon: '🔫', cost: 0, req: 0, ship: 'nova',
      desc: 'twin 펄스 탄환을 빠르게 연사한다. (연사 6.5/s · 탄당 8)', lore: '아스트라-10 방위대의 표준 주포. 굵은 먹선을 단 노란 탄환이 적의 장갑을 두드린다.' },
    { id: 'w_spread', no: 2, kind: 'primary', name: '스프레드 버스터', icon: '🌟', cost: 0, req: 0, ship: 'comet',
      desc: '전방 3갈래로 확산탄을 발사한다. (연사 3.0/s · 탄당 9)', lore: '혜성의 꼬리를 닮은 확산포. 한 발로 세 갈래 길을 동시에 불태운다.' },
    { id: 'w_rail', no: 3, kind: 'primary', name: '레일 랜스', icon: '⚡', cost: 0, req: 0, ship: 'aegis',
      desc: '적 2체를 관통하는 중량 레일탄. (연사 1.9/s · 42)', lore: '강철 방패의 창. 발사할 때마다 우주가 한 줄로 갈라진다.' },
    { id: 'w_beam', no: 4, kind: 'primary', name: '프리즘 빔', icon: '🔮', cost: 0, req: 0, ship: 'phantom',
      desc: '짧은 사거리의 초고속 빔을 폭우처럼 퍼붓는다. (연사 12/s · 5.5 · 사거리 300)', lore: '유령의 손끝에서 뻗는 무지갯빛 광선. 스치기만 해도 선체가 녹아내린다.' },
    { id: 'm_swarm', no: 5, kind: 'missile', name: '스웜 호밍 미사일', icon: '🚀', cost: 0, req: 0,
      desc: '최대 3기 록온 후 추적 발사. (탄당 26 · 폭발 46)', lore: '한 번 물면 놓지 않는 사냥개 떼. 록온 표시가 겹칠수록 적의 운명은 정해진다.' },
    { id: 'm_cluster', no: 6, kind: 'missile', name: '클러스터 토피도', icon: '💥', cost: 260, req: 2,
      desc: '1기 록온 · 착탄 시 넓은 폭발. (24 · 폭발 92)', lore: '거대한 두부(頭部)가 터지며 작열하는 파편을 흩뿌린다. 모함 포드 하나쯤은 통째로 날린다.' },
    { id: 'm_emp', no: 7, kind: 'missile', name: 'EMP 어뢰', icon: '🛰️', cost: 340, req: 3,
      desc: '2기 록온 · 적을 2.2초 감전 마비시킨다. (14 · 폭발 60)', lore: '전자기 폭풍을 품은 어뢰. 해적들의 붉은 눈이 깜빡거리다 꺼진다.' },
    { id: 'm_nova', no: 8, kind: 'missile', name: '노바 토피도', icon: '☀️', cost: 520, req: 4,
      desc: '2기 록온 · 최강의 폭발. (70 · 폭발 104)', lore: '초신성의 한 조각을 병기에 담았다. 발사되는 순간 별 하나가 태어나고 사라진다.' },
    { id: 's_reflect', no: 9, kind: 'shield', name: '리플렉트 실드', icon: '🛡️', cost: 0, req: 0,
      desc: '전방 150° 실드 1.1초 · 적탄을 반사한다. (쿨 2.6초)', lore: '적의 총알을 그대로 돌려주는 기본형 에너지 실드. 소년만화 주인공의 첫 필살 방어기도.' },
    { id: 's_aegis', no: 10, kind: 'shield', name: '이지스 배리어', icon: '🛡️', cost: 300, req: 2,
      desc: '전방 실드 1.7초 · 적탄 반사 + 정면 충돌 무효. (쿨 3.4초)', lore: '강철 방패의 이름을 딴 중장갑 배리어. 정면에서 오는 그 무엇도 통과하지 못한다.' },
    { id: 's_aura', no: 11, kind: 'shield', name: '오라 버스트', icon: '🌀', cost: 380, req: 3,
      desc: '360° 전방위 실드 0.9초 · 모든 방향의 적탄을 반사. (쿨 3.4초)', lore: '기(氣)를 폭발시켜 온몸을 감싸는 오라. 사방에서 쏟아지는 탄막이 고스란히 되돌아간다.' },
    { id: 's_gravity', no: 12, kind: 'shield', name: '중력우물 실드', icon: '🕳️', cost: 560, req: 4,
      desc: '넓은 중력장(반경 125)으로 적탄을 빨아들여 반사. (0.7초 · 쿨 4.4초)', lore: '작은 블랙홀을 잠시 소환한다. 탄막이 소용돌이치며 빨려 들어갔다가 주인을 향해 되쏘아진다.' }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 해적 전투기 5종
  // --------------------------------------------------------------------------
  var ENEMIES = {
    scout:  { name: '스커밋',   desc: '빠른 정찰기. 곡예 비행하며 단발 포격.', color: '#E63946', hp: 34, r: 15, spd: 152, dmg: 8 },
    gunner: { name: '건쉽',     desc: '둔중한 화력함. 3갈래 확산포를 쏜다.', color: '#B23A48', hp: 74, r: 22, spd: 62, dmg: 10 },
    lancer: { name: '랜서',     desc: '예고선을 그린 뒤 돌진하는 창기사.', color: '#8E2C4B', hp: 46, r: 16, spd: 190, dmg: 13 },
    minelayer:{ name: '마인러', desc: '근접 지뢰를 뿌리고 도망친다.', color: '#3D5A80', hp: 56, r: 20, spd: 92, dmg: 10 },
    ace:    { name: '에이스',   desc: '해적단 정예. 연속 사격과 추적 구체를 쓴다.', color: '#F4A261', hp: 150, r: 23, spd: 145, dmg: 14 }
  };

  // --------------------------------------------------------------------------
  //  데이터 — 모함 보스 4종
  // --------------------------------------------------------------------------
  var BOSSES = [
    { id: 'gigant', name: '스크랩 캐리어 「기간트」', short: '기간트', title: '고철을 먹고 자란 약탈 모함', color: '#C97B2E', accent: '#FFD23F', r: 74,
      desc: '부서진 정거장 잔해를 기워 만든 거대 고철 모함. 미사일 포드 산탄과 소행성 투척, 레이저 포격으로 압박한다.' },
    { id: 'dread', name: '크림슨 드레드노트 「블러드문」', short: '블러드문', title: '붉은 초신성의 약탈 함대 기함', color: '#C1121F', accent: '#FFD23F', r: 84,
      desc: '초승달 모양의 붉은 기함. 원형 탄막과 회전 레이저, 증원 소환으로 도그파이트를 탄막전으로 바꾼다.' },
    { id: 'glacier', name: '글레이서 아크 「프로스트바이트」', short: '프로스트바이트', title: '얼음 고리를 감싸는 빙결 모함', color: '#7CC9F0', accent: '#FF4D8D', r: 86,
      desc: '얼음 고리의 결정을 뒤집어쓴 빙결 모함. 나선 얼음탄과 얼음비, 냉동 빔으로 기체를 얼리려 든다.' },
    { id: 'sovereign', name: '이클립스 소버린', short: '소버린', title: '흑태양을 두른 해적왕의 기함', color: '#1A1026', accent: '#FFD23F', r: 96,
      desc: '흑태양 코어를 심장으로 삼은 해적왕의 기함. 3페이즈에 걸쳐 중력 끌어당김·태양 플레어·회전 빔을 전개한다.' }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 승무원 8인 (성계별 2인)
  // --------------------------------------------------------------------------
  var CREW = [
    { id: 'c0', name: '유나', role: '정비공', sys: 0, skin: '#F4C9A0', hair: '#2E6FD9', cloth: '#F4A261', bonus: '미사일 쿨다운 -15%', bonusKey: 'msCd',
      lore: '부서진 도킹 링에서 홀로 탈출 포드를 고치던 정비공. 손이 빠르고 말도 빠르다.', line: '편대장님! 제가 기체 정비해 드릴게요. 미사일은 아껴 쓰세요!' },
    { id: 'c1', name: '딘', role: '포격수', sys: 0, skin: '#D9A273', hair: '#14110F', cloth: '#E63946', bonus: '주포 데미지 +10%', bonusKey: 'dmg',
      lore: '해적에게 함선을 잃고 탈출 포드에 몸을 숨긴 노포격수. 총알 냄새만 맡아도 적의 각을 읽는다.', line: '주포는 아끼지 마라, 편대장. 내가 보정 넣어줄 테니.' },
    { id: 'c2', name: '세라', role: '의무관', sys: 1, skin: '#F7D7B8', hair: '#FF4D8D', cloth: '#2EC4B6', bonus: '산소 소모 -20%', bonusKey: 'o2',
      lore: '붉은 성운의 야전 병원을 지키던 의무관. 산소 호흡기를 능숙하게 다룬다.', line: '호흡을 고르세요. 산소는 제가 아껴 드릴게요.' },
    { id: 'c3', name: '카이', role: '항법사', sys: 1, skin: '#C98E63', hair: '#4CC9F0', cloth: '#1D4E9E', bonus: '워프 쿨다운 -20%', bonusKey: 'warpCd',
      lore: '성운의 난류 속에서도 궤도를 그려내는 천재 항법사. 워프 좌표를 눈감고 찍는다.', line: '워프 좌표 계산 끝! 제 말만 믿고 뛰세요.' },
    { id: 'c4', name: '루카', role: '전력기사', sys: 2, skin: '#E8B98E', hair: '#FFD23F', cloth: '#2B2D6E', bonus: '실드 쿨다운 -20%', bonusKey: 'shieldCd',
      lore: '얼음 고리 발전소를 지키던 전력기사. 실드 축전기를 손수 개조해 준다.', line: '실드 축전기 개조 완료. 이제 더 자주 켤 수 있어요.' },
    { id: 'c5', name: '미아', role: '연구원', sys: 2, skin: '#F4D3BC', hair: '#2EC4B6', cloth: '#FFE066', bonus: '부품 획득 +15%', bonusKey: 'parts',
      lore: '아스트라-10 연구동의 마지막 연구원. 회수 부품을 귀하게 쓰는 법을 안다.', line: '부품이야말로 정거장의 피예요. 낭비하지 않게 도와드릴게요.' },
    { id: 'c6', name: '토르', role: '기관사', sys: 3, skin: '#B9805A', hair: '#E63946', cloth: '#8E2C4B', bonus: '최대 선체 +20', bonusKey: 'hp',
      lore: '흑태양 코어 주변의 궤도 엔진을 붙들고 버틴 기관사. 우직하고 힘이 세다.', line: '선체는 내가 받쳐줄 테니, 마음껏 부딪혀 오세요!' },
    { id: 'c7', name: '이브', role: '통신병', sys: 3, skin: '#F4C9A0', hair: '#6A4CFF', cloth: '#FF8A00', bonus: '록온 속도 +25%', bonusKey: 'lock',
      lore: '흑태양의 전파 잡음 속에서도 구조 신호를 잡아낸 통신병. 록온 보정을 맡는다.', line: '신호 포착! 록온 제가 더 빠르게 잡아드릴게요.' }
  ];

  // --------------------------------------------------------------------------
  //  데이터 — 정거장 모듈 4종
  // --------------------------------------------------------------------------
  var MODULES = [
    { id: 'o2', name: '산소 재생 모듈', icon: '🫧', color: '#4CC9F0', desc: '산소 회복 속도 + · 출격 중 산소 소모 -15%/Lv', max: 5, baseCost: 120 },
    { id: 'power', name: '전력로', icon: '⚡', color: '#FFD23F', desc: '전력 회복 + · 무기 데미지 +5%/Lv · 실드 쿨 -4%/Lv', max: 5, baseCost: 130 },
    { id: 'dock', name: '격납고 도크', icon: '🛰️', color: '#F4A261', desc: '선체 +6/Lv · 출격 비용 -10%/Lv · 기체 정비', max: 5, baseCost: 140 },
    { id: 'research', name: '연구실', icon: '🔬', color: '#FF4D8D', desc: '부품 획득 +8%/Lv · 무장 연구 해금', max: 5, baseCost: 150 }
  ];

  var SHIP_MAP = {}; SHIPS.forEach(function (s) { SHIP_MAP[s.id] = s; });
  var WEAPON_MAP = {}; WEAPONS.forEach(function (w) { WEAPON_MAP[w.id] = w; });
  var BOSS_MAP = {}; BOSSES.forEach(function (b, i) { b.idx = i; BOSS_MAP[b.id] = b; });
  var CREW_MAP = {}; CREW.forEach(function (c, i) { c.idx = i; CREW_MAP[c.id] = c; });
  var MODULE_MAP = {}; MODULES.forEach(function (m) { MODULE_MAP[m.id] = m; });

  // --------------------------------------------------------------------------
  //  배경 — 호안 미로 원색 색면 성운 × 굵은 먹선
  // --------------------------------------------------------------------------
  function blobPath(c, cx, cy, r, seed, t) {
    var n = 7, pts = [];
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU + Math.sin(seed * 3.1) * 0.4;
      var wob = 1 + Math.sin(t * 0.35 + i * 1.7 + seed) * 0.045;
      var rad = r * (0.66 + 0.46 * rng(seed * 5 + i * 11)) * wob;
      pts.push([cx + Math.cos(a) * rad * 1.18, cy + Math.sin(a) * rad * 0.86]);
    }
    c.beginPath();
    var mx = (pts[n - 1][0] + pts[0][0]) / 2, my = (pts[n - 1][1] + pts[0][1]) / 2;
    c.moveTo(mx, my);
    for (var j = 0; j < n; j++) {
      var p = pts[j], q = pts[(j + 1) % n];
      c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
  }

  function drawMiróBlob(c, cx, cy, r, col, seed, t) {
    blobPath(c, cx, cy, r, seed, t);
    c.fillStyle = col; c.fill(); ink(c, 5.5); c.stroke();
    // 미로 시그니처: 검은 점 · 꼬리 선 · 작은 별
    var s = seed * 13.7;
    c.fillStyle = INK; circ(c, cx + (rng(s) - 0.5) * r * 0.7, cy + (rng(s + 1) - 0.5) * r * 0.6, 4 + rng(s + 2) * 3); c.fill();
    c.beginPath();
    c.moveTo(cx - r * 0.5, cy + r * 0.15);
    c.quadraticCurveTo(cx - r * 0.1, cy - r * 0.45, cx + r * 0.35, cy - r * 0.05);
    c.quadraticCurveTo(cx + r * 0.6, cy + r * 0.25, cx + r * 0.15, cy + r * 0.45);
    ink(c, 3.2); c.stroke();
    if (rng(s + 5) > 0.35) {
      star(c, cx + r * 0.42, cy - r * 0.35, 8, 3, 4, t * 0.2 + seed);
      c.fillStyle = '#FFF9E8'; c.fill(); ink(c, 2); c.stroke();
    }
  }

  function drawStarDots(c, camX, camY, t, W, H, white) {
    for (var i = 0; i < 46; i++) {
      var sx = mod(rng(i + 3) * (W + 80) - camX * 0.18, W + 80) - 40;
      var sy = mod(rng(i + 77) * (H + 80) - camY * 0.18, H + 80) - 40;
      var tw = 0.6 + 0.4 * Math.sin(t * 2 + i);
      if (i % 5 === 0) {
        star(c, sx, sy, 5 * tw + 3, 1.4, 4, 0.3);
        c.fillStyle = white ? '#FFF6DA' : INK; c.fill();
      } else {
        c.fillStyle = white ? 'rgba(255,246,218,' + (0.55 + 0.35 * tw) + ')' : 'rgba(20,17,15,' + (0.55 + 0.3 * tw) + ')';
        circ(c, sx, sy, 1.4 + (i % 3) * 0.6); c.fill();
      }
    }
  }

  function drawAsteroid(c, x, y, r, seed, rockCol, t) {
    c.save(); c.translate(x, y); c.rotate(t * 0.12 * (rng(seed) - 0.5) + seed);
    var n = 9, pts = [];
    for (var i = 0; i < n; i++) {
      var a = i / n * TAU, rad = r * (0.72 + 0.4 * rng(seed * 3 + i * 7));
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    poly(c, pts); c.fillStyle = rockCol || '#8B7460'; c.fill(); ink(c, 4.5); c.stroke();
    c.fillStyle = 'rgba(20,17,15,0.28)'; poly(c, [[-r * 0.5, -r * 0.1], [-r * 0.1, -r * 0.55], [r * 0.35, -r * 0.3], [r * 0.05, r * 0.05]]); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.22)'; circ(c, r * 0.25, r * 0.25, r * 0.16); c.fill();
    c.fillStyle = 'rgba(20,17,15,0.35)'; circ(c, -r * 0.2, r * 0.3, r * 0.12); c.fill();
    ink(c, 2.4); circ(c, r * 0.2, -r * 0.25, r * 0.1); c.stroke();
    c.restore();
  }

  function drawRingedPlanet(c, x, y, r, colA, colB, ringCol, t) {
    c.save(); c.translate(x, y);
    // 고리 뒤쪽
    c.save(); c.rotate(-0.32);
    ell(c, 0, 0, r * 1.85, r * 0.5); ink(c, 6); c.strokeStyle = ringCol; c.lineWidth = 11; c.stroke();
    ell(c, 0, 0, r * 1.85, r * 0.5); ink(c, 2.4); c.stroke();
    c.restore();
    // 행성
    var g = c.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
    g.addColorStop(0, colA); g.addColorStop(1, colB);
    circ(c, 0, 0, r); c.fillStyle = g; c.fill(); ink(c, 5.5); c.stroke();
    // 미로 무늬
    c.save(); circ(c, 0, 0, r); c.clip();
    c.fillStyle = 'rgba(20,17,15,0.75)'; ell(c, -r * 0.25, r * 0.2, r * 0.32, r * 0.16); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, r * 0.3, -r * 0.3, r * 0.2, r * 0.1); c.fill();
    c.beginPath(); c.moveTo(-r, -r * 0.1); c.quadraticCurveTo(0, -r * 0.55, r, -r * 0.2); ink(c, 4); c.stroke();
    c.restore();
    // 고리 앞쪽
    c.save(); c.rotate(-0.32);
    c.beginPath(); c.ellipse(0, 0, r * 1.85, r * 0.5, 0, 0.15, Math.PI - 0.15);
    c.strokeStyle = ringCol; c.lineWidth = 11; c.stroke(); ink(c, 2.4); c.stroke();
    c.restore();
    c.restore();
  }

  function drawBlackSun(c, x, y, r, t) {
    c.save(); c.translate(x, y);
    // 코로나 불꽃 (소년만화 기 오라)
    var n = 20;
    for (var pass = 0; pass < 2; pass++) {
      c.beginPath();
      for (var i = 0; i <= n * 2; i++) {
        var a = i / (n * 2) * TAU + t * (pass ? -0.25 : 0.18);
        var rr2 = r * (pass ? 1.32 + 0.18 * Math.sin(t * 4 + i * 1.3) : 1.16 + 0.14 * Math.sin(t * 3 + i * 2.1));
        if (i % 2) rr2 *= 0.86;
        if (i) c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); else c.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2);
      }
      c.closePath();
      c.fillStyle = pass ? '#FF3B30' : '#FFD23F'; c.fill(); ink(c, 4, '#FFE9A8'); c.stroke();
    }
    // 검은 태양 본체
    circ(c, 0, 0, r); c.fillStyle = '#0B0A14'; c.fill(); ink(c, 6, '#FFD23F'); c.stroke();
    c.save(); circ(c, 0, 0, r - 3); c.clip();
    c.strokeStyle = 'rgba(106,76,255,0.75)'; c.lineWidth = 5;
    for (var k = 0; k < 3; k++) {
      c.beginPath();
      for (var s = 0; s <= 24; s++) {
        var aa = s / 24 * TAU * 1.5 + t * 0.5 + k * 2.1, rad = r * (0.16 + 0.1 * k + 0.04 * Math.sin(t * 2 + s));
        var px = Math.cos(aa) * rad, py = Math.sin(aa) * rad;
        if (s) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.stroke();
    }
    c.restore();
    c.restore();
  }

  function drawBackground(c, sysIdx, camX, camY, t, W, H) {
    sysIdx = clamp(sysIdx | 0, 0, 3);
    var sys = SYSTEMS[sysIdx], pal = sys.pal, i, x, y;
    var g = c.createLinearGradient(0, 0, W * 0.3, H);
    g.addColorStop(0, pal.top); g.addColorStop(0.55, pal.mid); g.addColorStop(1, pal.bottom);
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    // 1) 원경 색면 (미로 블롭) — 패럴랙스 0.45
    for (i = 0; i < 7; i++) {
      var bx = mod(rng(i * 3.3 + sysIdx * 17) * (W + 360) - camX * 0.42, W + 360) - 180;
      var by = mod(rng(i * 7.1 + sysIdx * 29) * (H + 360) - camY * 0.42, H + 360) - 180;
      var br = 62 + rng(i * 5.7 + sysIdx) * 78;
      drawMiróBlob(c, bx, by, br, pal.blob[i % pal.blob.length], i + sysIdx * 11 + 1, t);
    }
    drawStarDots(c, camX, camY, t, W, H, sysIdx === 1 || sysIdx === 2 || sysIdx === 3);

    // 2) 성계별 주인공 천체
    if (sysIdx === 0) {
      // 무너진 정거장 링
      var rx = mod(-camX * 0.28 + 250, W + 520) - 140, ry = mod(-camY * 0.28 + 120, H + 520) - 120;
      c.save(); c.translate(rx, ry); c.rotate(-0.35);
      c.beginPath(); c.arc(0, 0, 210, 0.4, 2.4); c.strokeStyle = '#8B7460'; c.lineWidth = 30; c.stroke();
      ink(c, 6); c.stroke();
      c.beginPath(); c.arc(0, 0, 210, 2.62, 3.5); c.strokeStyle = '#8B7460'; c.lineWidth = 30; c.stroke(); ink(c, 6); c.stroke();
      c.fillStyle = '#FFD23F'; for (i = 0; i < 6; i++) { var a = 0.6 + i * 0.32; circ(c, Math.cos(a) * 210, Math.sin(a) * 210, 7); c.fill(); ink(c, 2.5); c.stroke(); }
      c.restore();
      drawRingedPlanet(c, W - 72 - camX * 0.16, 130 - camY * 0.16, 58, '#F4A261', '#C15C2D', '#E63946', t);
      for (i = 0; i < 12; i++) {
        var ax = mod(rng(i * 2.7 + 1) * (W + 160) - camX, W + 160) - 80;
        var ay = mod(rng(i * 4.9 + 6) * (H + 160) - camY, H + 160) - 80;
        drawAsteroid(c, ax, ay, 14 + rng(i * 9.1) * 26, i * 3.7 + 1, pal.rock, t);
      }
    } else if (sysIdx === 1) {
      // 붉은 소용돌이 성운
      c.save(); c.translate(W * 0.5 - camX * 0.2, H * 0.42 - camY * 0.2);
      for (i = 0; i < 5; i++) {
        c.beginPath();
        for (var s = 0; s <= 40; s++) {
          var an = s / 40 * TAU * 1.25 + i * 0.9 + t * 0.15, rad = 30 + s / 40 * (140 + i * 26);
          var px = Math.cos(an) * rad, py = Math.sin(an) * rad * 0.72;
          if (s) c.lineTo(px, py); else c.moveTo(px, py);
        }
        c.strokeStyle = i % 2 ? 'rgba(255,210,63,0.65)' : 'rgba(255,107,157,0.55)'; c.lineWidth = 13 - i * 1.5; c.lineCap = 'round'; c.stroke();
      }
      circ(c, 0, 0, 46); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 5); c.stroke();
      c.restore();
      drawRingedPlanet(c, 66 - camX * 0.12, 690 - camY * 0.12, 62, '#2B2D6E', '#4CC9F0', '#FFD23F', t);
      for (i = 0; i < 8; i++) {
        var nx = mod(rng(i * 3.9 + 2) * (W + 160) - camX * 0.8, W + 160) - 80;
        var ny = mod(rng(i * 6.1 + 4) * (H + 160) - camY * 0.8, H + 160) - 80;
        star(c, nx, ny, 9 + rng(i) * 8, 3, 4, t * 0.4 + i); c.fillStyle = i % 2 ? '#FFD23F' : '#4CC9F0'; c.fill(); ink(c, 2.2); c.stroke();
      }
    } else if (sysIdx === 2) {
      // 얼음 고리 행성
      drawRingedPlanet(c, W * 0.5 - camX * 0.24, 250 - camY * 0.24, 118, '#FFFFFF', '#7CC9F0', '#FF4D8D', t);
      // 얼음 결정 파편
      for (i = 0; i < 12; i++) {
        var ix = mod(rng(i * 2.3 + 5) * (W + 140) - camX, W + 140) - 70;
        var iy = mod(rng(i * 8.3 + 2) * (H + 140) - camY, H + 140) - 70;
        var ir = 9 + rng(i * 4.4) * 16, ia = t * 0.3 * (rng(i) - 0.5) + i;
        c.save(); c.translate(ix, iy); c.rotate(ia);
        poly(c, [[0, -ir * 1.6], [ir * 0.7, 0], [0, ir * 1.3], [-ir * 0.6, 0]]);
        inkFill(c, i % 3 ? '#E8F8FF' : '#4CC9F0', 3.4);
        c.beginPath(); c.moveTo(0, -ir * 1.6); c.lineTo(0, ir * 1.3); ink(c, 1.8); c.stroke();
        c.restore();
      }
    } else {
      // 흑태양 코어
      drawBlackSun(c, 500 - camX, 640 - camY, 128, t);
      for (i = 0; i < 6; i++) {
        var px2 = mod(rng(i * 5.3 + 8) * (W + 200) - camX * 0.7, W + 200) - 100;
        var py2 = mod(rng(i * 2.9 + 1) * (H + 200) - camY * 0.7, H + 200) - 100;
        star(c, px2, py2, 12, 2.5, 4, t * 0.3 + i); c.fillStyle = i % 2 ? '#FFD23F' : '#FF3B30'; c.fill();
      }
    }

    // 3) 만화 집중선 (화면 가장자리에서 중심으로) — 옅은 잉크 선
    c.save();
    c.strokeStyle = 'rgba(20,17,15,0.16)'; c.lineWidth = 2;
    for (i = 0; i < 26; i++) {
      var aa2 = i / 26 * TAU + Math.sin(t * 0.7 + i) * 0.02;
      var r0 = (W > H ? W : H) * 0.62, r1 = r0 * 1.4;
      c.beginPath();
      c.moveTo(W / 2 + Math.cos(aa2) * r0, H / 2 + Math.sin(aa2) * r0);
      c.lineTo(W / 2 + Math.cos(aa2) * r1, H / 2 + Math.sin(aa2) * r1);
      c.stroke();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  기체 4종 — 굵은 먹선 + 기(氣) 오라 (local: +X가 정면)
  // --------------------------------------------------------------------------
  var SHIP_PAL = {
    nova:    { main: '#F7F3E8', wing: '#1D4E9E', accent: '#E63946', glass: '#4CC9F0', aura: '#FFD23F', flame: '#FFB703' },
    comet:   { main: '#E63946', wing: '#F4A261', accent: '#FFD23F', glass: '#FFE066', aura: '#FF8A00', flame: '#FFD23F' },
    aegis:   { main: '#2A9D8F', wing: '#1D4E9E', accent: '#FFD23F', glass: '#4CC9F0', aura: '#2EC4B6', flame: '#4CC9F0' },
    phantom: { main: '#4B2394', wing: '#1B1030', accent: '#4CC9F0', glass: '#FF4D8D', aura: '#6A4CFF', flame: '#FF4D8D' }
  };

  function auraLocal(c, size, t, col) {
    // 소년만화 기(氣) 오라 — 배 뒤쪽으로 타오르는 톱니 불꽃
    var n = 22;
    for (var pass = 0; pass < 2; pass++) {
      c.beginPath();
      for (var i = 0; i <= n * 2; i++) {
        var a = i / (n * 2) * TAU;
        var rx = (22 + size * 12) * (pass ? 0.78 : 1), ry = (13 + size * 7) * (pass ? 0.72 : 1);
        var j = (i % 2 ? 0.76 : 1) * (1 + 0.12 * Math.sin(t * 16 + i * 1.9));
        var px = -10 + Math.cos(a) * rx * j * (1 + 0.22 * Math.max(0, -Math.cos(a)));
        var py = Math.sin(a) * ry * j;
        if (i) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.closePath();
      c.fillStyle = pass ? '#FFF6CF' : hexA(col, 0.82); c.fill();
      ink(c, pass ? 2 : 3.2, pass ? hexA(col, 0.9) : INK); c.stroke();
    }
  }

  function thrusterFlame(c, x, y, len, w, col, t) {
    var f = 0.82 + 0.18 * Math.sin(t * 34 + x);
    c.beginPath();
    c.moveTo(x, y - w); c.quadraticCurveTo(x - len * 0.55, y - w * 1.15, x - len * f, y);
    c.quadraticCurveTo(x - len * 0.55, y + w * 1.15, x, y + w); c.closePath();
    c.fillStyle = col; c.fill(); ink(c, 2.6, INK); c.stroke();
    c.beginPath();
    c.moveTo(x, y - w * 0.5); c.quadraticCurveTo(x - len * 0.4, y, x - len * f * 0.66, y);
    c.quadraticCurveTo(x - len * 0.4, y, x, y + w * 0.5); c.closePath();
    c.fillStyle = '#FFF8DC'; c.fill();
  }

  function drawShip(c, shipId, x, y, angle, o) {
    o = o || {};
    var t = o.t || 0, th = clamp(o.thrust || 0, 0, 1);
    var p = SHIP_PAL[shipId] || SHIP_PAL.nova;
    c.save(); c.translate(x, y); c.rotate(angle);
    if (o.alpha != null) c.globalAlpha = o.alpha;
    if (o.aura) auraLocal(c, o.aura, t, p.aura);
    if (th > 0.03) {
      thrusterFlame(c, -20, -6, 16 + th * 26, 4.2, p.flame, t);
      thrusterFlame(c, -20, 6, 16 + th * 26, 4.2, p.flame, t + 1.3);
    }
    if (shipId === 'comet') {
      // 붉은 혜성 — 스웹 윙 다트
      poly(c, [[26, 0], [10, -5], [-10, -6], [-16, -17], [-23, -18], [-16, -4], [-20, 0], [-16, 4], [-23, 18], [-16, 17], [-10, 6], [10, 5]]);
      inkFill(c, p.main, 3.4);
      poly(c, [[2, -5], [-10, -15], [-15, -16], [-9, -6]]); c.fillStyle = p.wing; c.fill(); ink(c, 2.4); c.stroke();
      poly(c, [[2, 5], [-10, 15], [-15, 16], [-9, 6]]); c.fillStyle = p.wing; c.fill(); ink(c, 2.4); c.stroke();
      poly(c, [[26, 0], [14, -3], [12, 0], [14, 3]]); c.fillStyle = p.accent; c.fill(); ink(c, 2); c.stroke();
      ell(c, 6, 0, 5.2, 3.2); inkFill(c, p.glass, 2.2);
      c.fillStyle = '#FFF'; circ(c, 7.4, -0.9, 1.2); c.fill();
    } else if (shipId === 'aegis') {
      // 강철 방패 — 중장갑
      rr(c, -20, -15, 32, 30, 8); inkFill(c, p.main, 3.6);
      poly(c, [[12, -15], [24, -8], [24, 8], [12, 15]]); inkFill(c, '#247B70', 3.4);
      rr(c, -10, -18, 14, 6, 2.5); inkFill(c, p.accent, 2.2);
      rr(c, -10, 12, 14, 6, 2.5); inkFill(c, p.accent, 2.2);
      rr(c, 2, -20, 9, 5, 1.6); inkFill(c, p.wing, 2.2);
      rr(c, 2, 15, 9, 5, 1.6); inkFill(c, p.wing, 2.2);
      c.fillStyle = '#F7F3E8'; rr(c, -16, -3, 26, 6, 2); c.fill(); ink(c, 1.8); c.stroke();
      ell(c, 8, 0, 5.4, 4.6); inkFill(c, p.glass, 2.2);
      c.fillStyle = '#FFF'; circ(c, 9.4, -1.1, 1.3); c.fill();
      // 정면 방패 코어
      star(c, 21, 0, 4.6, 1.9, 4, 0); inkFill(c, p.accent, 1.8);
    } else if (shipId === 'phantom') {
      // 유령 — 스텔스 블레이드
      poly(c, [[28, 0], [6, -4], [-6, -17], [-24, -21], [-15, -5], [-19, 0], [-15, 5], [-24, 21], [-6, 17], [6, 4]]);
      inkFill(c, p.main, 3.4);
      poly(c, [[6, -3], [-6, -14], [-19, -18], [-12, -6]]); c.fillStyle = p.wing; c.fill(); ink(c, 2.2); c.stroke();
      poly(c, [[6, 3], [-6, 14], [-19, 18], [-12, 6]]); c.fillStyle = p.wing; c.fill(); ink(c, 2.2); c.stroke();
      c.beginPath(); c.moveTo(22, 0); c.lineTo(-14, 0); ink(c, 2.4, p.accent); c.stroke();
      ell(c, 8, 0, 4.4, 2.4); inkFill(c, p.glass, 1.8);
      c.beginPath(); c.moveTo(-2, -9); c.lineTo(-13, -15); c.moveTo(-2, 9); c.lineTo(-13, 15); ink(c, 2, p.accent); c.stroke();
    } else {
      // nova — 양산형 주력기
      poly(c, [[4, -5], [-8, -22], [-20, -20], [-12, -5]]); inkFill(c, p.wing, 3);
      poly(c, [[4, 5], [-8, 22], [-20, 20], [-12, 5]]); inkFill(c, p.wing, 3);
      poly(c, [[-12, -20], [-20, -20], [-17, -13]]); c.fillStyle = p.accent; c.fill(); ink(c, 2); c.stroke();
      poly(c, [[-12, 20], [-20, 20], [-17, 13]]); c.fillStyle = p.accent; c.fill(); ink(c, 2); c.stroke();
      poly(c, [[25, 0], [10, -6], [-12, -7], [-21, -4], [-21, 4], [-12, 7], [10, 6]]); inkFill(c, p.main, 3.4);
      poly(c, [[25, 0], [14, -4], [12, 0], [14, 4]]); c.fillStyle = p.accent; c.fill(); ink(c, 2); c.stroke();
      ell(c, 7, 0, 5.6, 3.4); inkFill(c, p.glass, 2.2);
      c.fillStyle = '#FFF'; circ(c, 8.4, -1, 1.2); c.fill();
      c.beginPath(); c.moveTo(-6, -4); c.lineTo(-6, 4); ink(c, 2.2); c.stroke();
    }
    if (o.hurt) { c.globalAlpha = clamp(o.hurt, 0, 1) * 0.85; poly(c, [[26, 0], [8, -20], [-22, -12], [-22, 12], [8, 20]]); c.fillStyle = '#FFFFFF'; c.fill(); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  해적 전투기 5종
  // --------------------------------------------------------------------------
  function drawEnemy(c, type, x, y, angle, o) {
    o = o || {}; var t = o.t || 0;
    c.save(); c.translate(x, y); c.rotate(angle);
    if (o.stunned) { c.globalAlpha = 0.6 + 0.35 * Math.sin(t * 30); }
    if (type === 'gunner') {
      poly(c, [[-18, -8], [-26, -14], [-30, -6], [-22, 0], [-30, 6], [-26, 14], [-18, 8]]); inkFill(c, '#4A1622', 3);
      rr(c, -16, -15, 32, 30, 9); inkFill(c, '#8E2C3E', 3.6);
      rr(c, 4, -12, 16, 5, 2); inkFill(c, '#3A101A', 2.4);
      rr(c, 4, 7, 16, 5, 2); inkFill(c, '#3A101A', 2.4);
      c.fillStyle = '#FFD23F'; rr(c, -14, -3, 8, 6, 1.5); c.fill(); ink(c, 1.6); c.stroke();
      circ(c, 12, 0, 5.6); inkFill(c, '#FF3B30', 2.4); c.fillStyle = '#FFF'; circ(c, 13.4, -1.2, 1.4); c.fill();
      c.fillStyle = '#FFD23F'; poly(c, [[-8, -15], [-2, -15], [-5, -9]]); c.fill();
    } else if (type === 'lancer') {
      poly(c, [[30, 0], [14, -3], [6, -6], [-10, -13], [-19, -9], [-9, 0], [-19, 9], [-10, 13], [6, 6], [14, 3]]);
      inkFill(c, '#B32548', 3.2);
      poly(c, [[30, 0], [12, -3.4], [12, 3.4]]); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 2); c.stroke();
      ell(c, 4, 0, 4.4, 2.8); inkFill(c, '#FFE066', 1.8);
      c.beginPath(); c.moveTo(-8, -8); c.lineTo(-16, -11); c.moveTo(-8, 8); c.lineTo(-16, 11); ink(c, 2.2, '#FFD23F'); c.stroke();
    } else if (type === 'minelayer') {
      circ(c, 0, 0, 15); inkFill(c, '#32507A', 3.4);
      for (var i = 0; i < 3; i++) {
        var a = i * TAU / 3 + t * 0.4;
        circ(c, Math.cos(a) * 15, Math.sin(a) * 15, 5.2); inkFill(c, '#E63946', 2.4);
      }
      ell(c, 5, 0, 6, 4.2); inkFill(c, '#FFD23F', 2.2);
      c.fillStyle = '#F7F3E8'; circ(c, 0, 0, 4.4); c.fill(); ink(c, 2); c.stroke();
      c.fillStyle = INK; circ(c, 0, 0, 1.8); c.fill();
    } else if (type === 'ace') {
      poly(c, [[24, 0], [8, -7], [-6, -18], [-20, -16], [-12, -6], [-22, 0], [-12, 6], [-20, 16], [-6, 18], [8, 7]]);
      inkFill(c, '#F4A261', 3.4);
      poly(c, [[-6, -18], [-20, -16], [-14, -10]]); c.fillStyle = '#8E2C3E'; c.fill(); ink(c, 2.2); c.stroke();
      poly(c, [[-6, 18], [-20, 16], [-14, 10]]); c.fillStyle = '#8E2C3E'; c.fill(); ink(c, 2.2); c.stroke();
      ell(c, 8, 0, 5.6, 3.4); inkFill(c, '#FF3B30', 2.2);
      c.beginPath(); c.moveTo(20, -4); c.lineTo(10, -2); c.moveTo(20, 4); c.lineTo(10, 2); ink(c, 3, '#FFD23F'); c.stroke();
      star(c, -4, 0, 5, 2, 4, t); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 1.6); c.stroke();
    } else {
      // scout
      poly(c, [[19, 0], [5, -6], [-10, -11], [-16, -5], [-9, 0], [-16, 5], [-10, 11], [5, 6]]);
      inkFill(c, '#C92A36', 3.2);
      poly(c, [[-10, -11], [-16, -5], [-11, -4]]); c.fillStyle = '#FFD23F'; c.fill();
      poly(c, [[-10, 11], [-16, 5], [-11, 4]]); c.fillStyle = '#FFD23F'; c.fill();
      ell(c, 6, 0, 4.6, 3); inkFill(c, '#FFE066', 2);
      c.fillStyle = INK; circ(c, 7.4, 0, 1.3); c.fill();
    }
    if (o.hurt) { c.globalAlpha = clamp(o.hurt, 0, 1) * 0.9; circ(c, 0, 0, 20); c.fillStyle = '#FFFFFF'; c.fill(); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  모함 보스 4종 (local +X 정면)
  // --------------------------------------------------------------------------
  function drawBoss(c, bossIdx, x, y, angle, o) {
    o = o || {}; var t = o.t || 0, ph = o.phase || 1;
    c.save(); c.translate(x, y); c.rotate(angle);
    if (bossIdx === 0) {
      // 스크랩 캐리어 기간트 — 고철 장갑 항모
      poly(c, [[-52, -26], [-74, -30], [-70, -10], [-58, -8]]); inkFill(c, '#6B4A2A', 4);
      poly(c, [[-52, 26], [-74, 30], [-70, 10], [-58, 8]]); inkFill(c, '#6B4A2A', 4);
      poly(c, [[-56, -26], [10, -40], [52, -34], [70, -14], [70, 14], [52, 34], [10, 40], [-56, 26], [-44, 0]]);
      inkFill(c, '#9A6B3A', 5);
      // 판금 이음매
      c.beginPath(); c.moveTo(-30, -34); c.lineTo(-24, 0); c.lineTo(-32, 30); c.moveTo(8, -38); c.lineTo(2, 0); c.lineTo(10, 38); ink(c, 3); c.stroke();
      for (var i = 0; i < 5; i++) { c.fillStyle = INK; circ(c, -38 + i * 14, -30 + (i % 2) * 3, 2.4); c.fill(); circ(c, -38 + i * 14, 26 + (i % 2) * 3, 2.4); c.fill(); }
      // 위험 표시 줄무늬 노즈
      poly(c, [[40, -18], [68, -12], [68, 12], [40, 18]]); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 3.2); c.stroke();
      c.save(); poly(c, [[40, -18], [68, -12], [68, 12], [40, 18]]); c.clip();
      c.strokeStyle = INK; c.lineWidth = 6; for (var s = -70; s < 90; s += 16) { c.beginPath(); c.moveTo(s, -24); c.lineTo(s + 16, 24); c.stroke(); }
      c.restore();
      // 분쇄기 턱
      poly(c, [[68, -12], [82, -5], [76, 0], [82, 5], [68, 12]]); inkFill(c, '#D9D2C4', 3);
      // 미사일 포드
      rr(c, -14, -34, 22, 12, 3); inkFill(c, '#5C4632', 2.6);
      rr(c, -14, 22, 22, 12, 3); inkFill(c, '#5C4632', 2.6);
      for (var q = 0; q < 3; q++) { circ(c, -8 + q * 6, -28, 2.6); c.fillStyle = '#E63946'; c.fill(); circ(c, -8 + q * 6, 28, 2.6); c.fillStyle = '#E63946'; c.fill(); }
      // 소행성 박힌 흔적
      drawAsteroid(c, -30, -16, 13, 3, '#7A6A5A', 0.6);
      drawAsteroid(c, -26, 18, 10, 5, '#7A6A5A', 1.4);
      // 코어
      circ(c, 18, 0, 15); inkFill(c, ph >= 2 ? '#FF3B30' : '#FFD23F', 3.4);
      circ(c, 18, 0, 7); c.fillStyle = '#FFF6CF'; c.fill();
      if (o.telegraph) glow(c, 74, 0, 44, '#FF5A3C', 0.85);
    } else if (bossIdx === 1) {
      // 크림슨 드레드노트 블러드문 — 초승달 기함
      c.beginPath();
      c.moveTo(-40, -52); c.quadraticCurveTo(38, -44, 60, -14); c.lineTo(24, 0); c.lineTo(60, 14);
      c.quadraticCurveTo(38, 44, -40, 52); c.quadraticCurveTo(2, 0, -40, -52); c.closePath();
      inkFill(c, '#A50F1F', 5.5);
      // 금장 초승달
      c.beginPath(); c.moveTo(-24, -42); c.quadraticCurveTo(22, -36, 44, -12); ink(c, 5, '#FFD23F'); c.stroke();
      c.beginPath(); c.moveTo(-24, 42); c.quadraticCurveTo(22, 36, 44, 12); ink(c, 5, '#FFD23F'); c.stroke();
      // 포문
      for (var g = 0; g < 4; g++) {
        circ(c, -18 + g * 12, -26 + g * 2, 5.4); inkFill(c, '#2B0A12', 2.4);
        circ(c, -18 + g * 12, 26 - g * 2, 5.4); inkFill(c, '#2B0A12', 2.4);
      }
      // 붉은 눈 코어
      ell(c, -2, 0, 20, 13); inkFill(c, ph >= 2 ? '#FFD23F' : '#FF3B30', 3.4);
      ell(c, -2, 0, 9, 4); c.fillStyle = INK; c.fill();
      c.fillStyle = '#FFF'; circ(c, 4, -3, 2.4); c.fill();
      if (o.telegraph) { glow(c, 60, 0, 50, '#FF3B30', 0.85); circ(c, 58, 0, 12 + Math.sin(t * 20) * 2); inkFill(c, '#FFD23F', 3); }
    } else if (bossIdx === 2) {
      // 글레이서 아크 프로스트바이트 — 빙결 방주
      for (var k = 0; k < 6; k++) {
        var ky = k < 3 ? -44 - k * 3 : 44 + (k - 3) * 3, kx = -38 + (k % 3) * 28;
        poly(c, [[kx - 10, ky], [kx, ky + (k < 3 ? -26 : 26)], [kx + 10, ky]]); inkFill(c, '#E8F8FF', 3.4);
      }
      poly(c, [[-58, 0], [-44, -34], [18, -42], [56, -20], [72, 0], [56, 20], [18, 42], [-44, 34]]);
      inkFill(c, '#BFE8FA', 5.5);
      poly(c, [[-44, -34], [18, -42], [56, -20], [36, -16], [-10, -26]]); c.fillStyle = '#FFFFFF'; c.fill(); ink(c, 2.6); c.stroke();
      // 핑크 크리스탈 코어
      star(c, 10, 0, 22, 10, 6, t * 0.4); inkFill(c, ph >= 2 ? '#FF4D8D' : '#FF7AA8', 3.4);
      circ(c, 10, 0, 7); c.fillStyle = '#FFF'; c.fill();
      // 냉동 빔 포문
      circ(c, 54, -12, 6); inkFill(c, '#4CC9F0', 2.6); circ(c, 54, 12, 6); inkFill(c, '#4CC9F0', 2.6);
      c.fillStyle = ink; c.beginPath(); c.moveTo(60, -16); c.lineTo(74, -10); c.moveTo(60, 16); c.lineTo(74, 10); ink(c, 4, '#2E5F8A'); c.stroke();
      if (o.telegraph) { glow(c, 62, 0, 54, '#4CC9F0', 0.85); }
    } else {
      // 이클립스 소버린 — 흑태양 코어 + 회전 팔
      var arms = ph >= 3 ? 5 : (ph === 2 ? 4 : 3);
      for (var a = 0; a < arms; a++) {
        c.save(); c.rotate(t * (0.5 + ph * 0.12) + a * TAU / arms);
        poly(c, [[54, -9], [96, -4], [100, 0], [96, 4], [54, 9]]); inkFill(c, ph >= 2 ? '#6A4CFF' : '#3A2460', 3.6);
        star(c, 100, 0, 10, 4, 4, t * 2); c.fillStyle = ph >= 2 ? '#FFD23F' : '#FF8A00'; c.fill(); ink(c, 2.2); c.stroke();
        c.restore();
      }
      // 갑판 융기
      star(c, 0, 0, 58, 44, 8, t * 0.15); inkFill(c, '#2A1030', 4.6);
      // 흑태양 심장
      var coreR = 34 + Math.sin(t * 3) * 2;
      for (var pass = 0; pass < 2; pass++) {
        c.beginPath();
        for (var i = 0; i <= 40; i++) {
          var an = i / 40 * TAU, rad = coreR * (pass ? 1.0 : 1.24) * (1 + (i % 2 ? 0.14 : 0) * (1 + Math.sin(t * 5 + i)));
          if (i) c.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); else c.moveTo(Math.cos(an) * rad, Math.sin(an) * rad);
        }
        c.closePath(); c.fillStyle = pass ? '#0B0A14' : (ph >= 2 ? '#FF3B30' : '#FFD23F'); c.fill(); ink(c, pass ? 4 : 3, pass ? '#FFD23F' : '#FFE9A8'); c.stroke();
      }
      circ(c, -6, 0, 9); c.fillStyle = ph >= 3 ? '#FFF' : '#FF3B30'; c.fill(); ink(c, 2.4); c.stroke();
      if (o.telegraph) glow(c, 70, 0, 60, '#FFD23F', 0.8);
    }
    if (o.hurt) { c.globalAlpha = clamp(o.hurt, 0, 1) * 0.8; circ(c, 0, 0, o.r || 70); c.fillStyle = '#FFFFFF'; c.fill(); }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  탄환 · 미사일 · 빔 · 실드 · 이펙트
  // --------------------------------------------------------------------------
  function drawBullet(c, kind, x, y, angle, color, r, t, owner) {
    c.save(); c.translate(x, y);
    if (kind === 'bolt') {
      c.rotate(angle || 0);
      glow(c, 0, 0, r * 3.6, color, 0.5);
      rr(c, -r * 2.6, -r * 0.95, r * 5.2, r * 1.9, r * 0.95); inkFill(c, color, 2.2);
      rr(c, -r * 1.1, -r * 0.42, r * 2.6, r * 0.84, r * 0.42); c.fillStyle = '#FFFDF0'; c.fill();
    } else if (kind === 'orb') {
      glow(c, 0, 0, r * 2.6, color, 0.5);
      circ(c, 0, 0, r); inkFill(c, color, 2.6);
      c.beginPath(); c.arc(0, 0, r * 0.55, t * 5, t * 5 + 2.4); ink(c, 2, '#FFFDF0'); c.stroke();
      c.fillStyle = '#FFFDF0'; circ(c, -r * 0.25, -r * 0.25, r * 0.22); c.fill();
    } else if (kind === 'missile') {
      c.rotate(angle || 0);
      var fl = 7 + Math.sin(t * 40 + x) * 2.5;
      poly(c, [[-r * 2.2 - fl, 0], [-r * 2.2, -r * 0.7], [-r * 2.2, r * 0.7]]); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 1.6); c.stroke();
      poly(c, [[r * 2.4, 0], [r * 1.2, -r * 0.75], [-r * 1.6, -r * 0.75], [-r * 2.2, -r * 1.4], [-r * 2.2, r * 1.4], [-r * 1.6, r * 0.75], [r * 1.2, r * 0.75]]);
      inkFill(c, owner === 'player' ? '#F7F3E8' : '#FF3B30', 2.2);
      circ(c, r * 0.6, 0, r * 0.32); c.fillStyle = color || '#4CC9F0'; c.fill();
    } else if (kind === 'ice') {
      c.rotate(angle || 0);
      poly(c, [[r * 1.9, 0], [0, -r * 0.85], [-r * 1.5, 0], [0, r * 0.85]]); inkFill(c, '#DDF3FF', 2.2);
      c.beginPath(); c.moveTo(r * 1.9, 0); c.lineTo(-r * 1.5, 0); ink(c, 1.4, '#4CC9F0'); c.stroke();
    } else if (kind === 'shard') {
      c.rotate(angle || 0);
      poly(c, [[r * 1.5, 0], [-r * 0.4, -r], [-r * 1.2, 0], [-r * 0.4, r]]); inkFill(c, color || '#8B7460', 2.4);
      c.beginPath(); c.moveTo(r * 1.2, 0); c.lineTo(-r * 0.9, 0); ink(c, 1.4); c.stroke();
    } else if (kind === 'mine') {
      var pul = 0.7 + 0.3 * Math.sin(t * 12);
      circ(c, 0, 0, r); inkFill(c, '#2B2D42', 2.6);
      for (var i = 0; i < 8; i++) {
        var a = i * TAU / 8 + t * 0.6;
        c.beginPath(); c.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); c.lineTo(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45); ink(c, 2.6); c.stroke();
      }
      circ(c, 0, 0, r * 0.42); c.fillStyle = 'rgba(255,59,48,' + pul + ')'; c.fill();
      c.fillStyle = '#FFF'; circ(c, -r * 0.12, -r * 0.12, r * 0.14); c.fill();
    } else {
      // 기본 원형 탄 (enemy orb 등)
      glow(c, 0, 0, r * 2.4, color || '#FF3B30', 0.45);
      circ(c, 0, 0, r); inkFill(c, color || '#FF3B30', 2.4);
      c.fillStyle = '#FFF6DA'; circ(c, -r * 0.28, -r * 0.28, r * 0.3); c.fill();
    }
    c.restore();
  }

  function drawBeam(c, x1, y1, x2, y2, width, color, t) {
    c.save();
    c.lineCap = 'round';
    var dx = x2 - x1, dy = y2 - y1, len = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    var nx = -dy / len, ny = dx / len;
    var wob = Math.sin(t * 36) * 2.2;
    // 잉크 외곽
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = INK; c.lineWidth = width + 7; c.stroke();
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = color; c.lineWidth = width; c.stroke();
    c.beginPath(); c.moveTo(x1 + nx * wob, y1 + ny * wob); c.lineTo(x2 - nx * wob, y2 - ny * wob); c.strokeStyle = '#FFFDF0'; c.lineWidth = Math.max(2, width * 0.42); c.stroke();
    c.restore();
  }

  function drawShieldArc(c, x, y, angle, radius, half, alpha, t, color) {
    if (alpha <= 0) return;
    color = color || '#4CC9F0';
    c.save(); c.translate(x, y); c.globalAlpha = clamp(alpha, 0, 1);
    glow(c, 0, 0, radius + 26, color, 0.4);
    c.beginPath(); c.arc(0, 0, radius, angle - half, angle + half);
    c.strokeStyle = hexA(color, 0.42); c.lineWidth = 20; c.lineCap = 'round'; c.stroke();
    c.beginPath(); c.arc(0, 0, radius, angle - half, angle + half);
    ink(c, 12, INK); c.stroke();
    c.beginPath(); c.arc(0, 0, radius, angle - half, angle + half);
    ink(c, 7, color); c.stroke();
    c.beginPath(); c.arc(0, 0, radius, angle - half + 0.04, angle + half - 0.04);
    ink(c, 2.6, '#FFFDF0'); c.stroke();
    // 눈금
    var n = Math.max(3, Math.round(half * 6));
    for (var i = 0; i <= n; i++) {
      var a = angle - half + (i / n) * half * 2;
      c.beginPath(); c.moveTo(Math.cos(a) * (radius - 9), Math.sin(a) * (radius - 9)); c.lineTo(Math.cos(a) * (radius + 9), Math.sin(a) * (radius + 9));
      ink(c, 2.2, INK); c.stroke();
    }
    c.restore();
  }

  function drawLockReticle(c, x, y, t, locked) {
    c.save(); c.translate(x, y); c.rotate(t * 1.4);
    var s = locked ? 18 : 14, col = locked ? '#FF3B30' : '#4CC9F0';
    c.globalAlpha = locked ? 1 : 0.72;
    star(c, 0, 0, s, s * 0.42, 4, 0); ink(c, 5, INK); c.stroke();
    star(c, 0, 0, s, s * 0.42, 4, 0); ink(c, 2.4, col); c.stroke();
    circ(c, 0, 0, 2.6); c.fillStyle = locked ? '#FFD23F' : '#FFFDF0'; c.fill();
    c.restore();
  }

  function drawFocusBurst(c, x, y, r, p, seed) {
    // 소년만화 집중선 폭발 — p 0..1 수명 진행도
    var k = 1 - p, R = r * (0.5 + p * 1.15);
    c.save(); c.translate(x, y);
    c.globalAlpha = clamp(1 - p * 0.75, 0, 1);
    glow(c, 0, 0, R * 1.5, '#FFD23F', 0.55 * k);
    // 방사형 집중선
    c.strokeStyle = INK; c.lineCap = 'round';
    for (var i = 0; i < 18; i++) {
      var a = (i / 18) * TAU + (seed || 0) * 0.7;
      var r0 = R * (0.28 + 0.1 * rng(i + (seed || 0) * 5)), r1 = R * (1.05 + 0.4 * rng(i * 3 + (seed || 0)));
      c.lineWidth = 2 + 3.5 * rng(i * 7 + (seed || 0));
      c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke();
    }
    // 톱니 별 폭발
    star(c, 0, 0, R * 0.82, R * 0.36, 9, p * 2 + (seed || 0)); inkFill(c, '#FFD23F', 5);
    star(c, 0, 0, R * 0.56, R * 0.24, 7, -p * 2); inkFill(c, '#FF8A00', 3.6);
    star(c, 0, 0, R * 0.32, R * 0.14, 6, p * 3); c.fillStyle = '#FFFDF0'; c.fill(); ink(c, 2.6); c.stroke();
    c.restore();
  }

  function drawShockRing(c, x, y, r, alpha, color, width) {
    c.save();
    c.globalAlpha = clamp(alpha, 0, 1);
    circ(c, x, y, r); ink(c, (width || 6) + 5, INK); c.stroke();
    circ(c, x, y, r); ink(c, width || 6, color || '#FFD23F'); c.stroke();
    c.restore();
  }

  function drawSpeedLines(c, W, H, t, intensity) {
    if (intensity <= 0.02) return;
    c.save();
    c.globalAlpha = clamp(intensity, 0, 1) * 0.7;
    c.strokeStyle = INK; c.lineCap = 'round';
    for (var i = 0; i < 34; i++) {
      var a = i / 34 * TAU + Math.sin(t * 2 + i) * 0.03;
      var r0 = Math.max(W, H) * (0.56 - 0.1 * rng(i + Math.floor(t * 10))), r1 = Math.max(W, H) * 0.92;
      c.lineWidth = 1.5 + 3 * rng(i * 3 + Math.floor(t * 12));
      c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); c.lineTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1); c.stroke();
    }
    c.restore();
  }

  function drawWarpTrail(c, x, y, angle, t, color) {
    c.save(); c.translate(x, y); c.rotate(angle); c.globalAlpha = 0.6;
    for (var i = 0; i < 3; i++) {
      poly(c, [[-18 - i * 16, -6 + i * 2], [-54 - i * 20, 0], [-18 - i * 16, 6 - i * 2]]);
      c.fillStyle = hexA(color || '#4CC9F0', 0.5 - i * 0.13); c.fill();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  픽업 아이템
  // --------------------------------------------------------------------------
  function drawPickup(c, kind, x, y, t) {
    c.save(); c.translate(x, y);
    var bob = Math.sin(t * 3 + x * 0.05) * 2.5;
    c.translate(0, bob);
    glow(c, 0, 0, 26, kind === 'pod' ? '#FFD23F' : (kind === 'o2' ? '#4CC9F0' : kind === 'power' ? '#FFE066' : '#FFB703'), 0.5);
    if (kind === 'part') {
      c.rotate(t * 1.6);
      star(c, 0, 0, 11, 6.5, 6, 0); inkFill(c, '#FFD23F', 2.8);
      circ(c, 0, 0, 3.4); c.fillStyle = INK; c.fill();
    } else if (kind === 'o2') {
      rr(c, -8, -12, 16, 24, 7); inkFill(c, '#4CC9F0', 2.8);
      c.fillStyle = '#FFF'; rr(c, -4, -7, 8, 5, 2); c.fill();
      c.fillStyle = INK; c.font = '900 8px ' + FONT; c.textAlign = 'center'; c.fillText('O2', 0, 7);
    } else if (kind === 'power') {
      rr(c, -8, -12, 16, 24, 5); inkFill(c, '#FFE066', 2.8);
      poly(c, [[2, -9], [-5, 1], [0, 1], [-2, 9], [5, -1], [0, -1]]); c.fillStyle = INK; c.fill();
    } else {
      // 탈출 포드
      c.rotate(Math.sin(t * 1.3) * 0.15);
      rr(c, -11, -15, 22, 30, 11); inkFill(c, '#F7F3E8', 3.2);
      rr(c, -11, -4, 22, 7, 2); c.fillStyle = '#E63946'; c.fill(); ink(c, 1.8); c.stroke();
      circ(c, 0, -8, 4.6); inkFill(c, '#4CC9F0', 2.2);
      c.beginPath(); c.moveTo(0, -26); c.lineTo(0, -19); ink(c, 3, '#FF3B30'); c.stroke();
      circ(c, 0, -27, 3.2); c.fillStyle = '#FFD23F'; c.fill(); ink(c, 1.8); c.stroke();
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  초상화 (스토리 컷신)
  // --------------------------------------------------------------------------
  function clipCircle(c, r) { circ(c, 0, 0, r); c.clip(); }

  function drawPortrait(c, who, x, y, r, t, idx) {
    c.save(); c.translate(x, y);
    circ(c, 0, 0, r); c.fillStyle = '#1B1030'; c.fill();
    c.save(); clipCircle(c, r);
    var s = r / 48;
    if (who === 'noah') {
      var g = c.createRadialGradient(-10, -12, 4, 0, 0, r);
      g.addColorStop(0, '#FFD23F'); g.addColorStop(0.6, '#4CC9F0'); g.addColorStop(1, '#1D4E9E');
      c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2);
      star(c, -26 * s, -18 * s, 10 * s, 4 * s, 4, t * 0.4); c.fillStyle = '#FFFDF0'; c.fill();
      // 목 + 스카프
      c.fillStyle = '#F2C9A0'; rr(c, -10 * s, 16 * s, 20 * s, 22 * s, 6 * s); c.fill(); ink(c, 3 * s); c.stroke();
      poly(c, [[-26 * s, 50 * s], [-20 * s, 26 * s], [0, 34 * s], [20 * s, 26 * s], [26 * s, 50 * s]]); inkFill(c, '#F77F00', 4 * s);
      // 얼굴
      ell(c, 0, 2 * s, 21 * s, 23 * s); inkFill(c, '#F6D3AE', 4 * s);
      // 스파이키 머리
      poly(c, [[-24 * s, -4 * s], [-34 * s, -20 * s], [-22 * s, -18 * s], [-28 * s, -38 * s], [-12 * s, -28 * s], [-12 * s, -46 * s], [0 * s, -30 * s], [10 * s, -48 * s], [12 * s, -30 * s], [28 * s, -40 * s], [22 * s, -20 * s], [34 * s, -18 * s], [24 * s, -4 * s], [16 * s, -16 * s], [0, -20 * s], [-16 * s, -16 * s]]);
      inkFill(c, '#1B2A6B', 4 * s);
      // 눈썹 + 눈
      c.beginPath(); c.moveTo(-14 * s, -2 * s); c.lineTo(-4 * s, -6 * s); c.moveTo(14 * s, -2 * s); c.lineTo(4 * s, -6 * s); ink(c, 3.4 * s); c.stroke();
      ell(c, -9 * s, 4 * s, 4.6 * s, 5.4 * s); c.fillStyle = '#FFFDF0'; c.fill(); ink(c, 2.2 * s); c.stroke();
      ell(c, 9 * s, 4 * s, 4.6 * s, 5.4 * s); c.fillStyle = '#FFFDF0'; c.fill(); ink(c, 2.2 * s); c.stroke();
      circ(c, -8 * s, 5 * s, 2.4 * s); c.fillStyle = '#1D4E9E'; c.fill();
      circ(c, 10 * s, 5 * s, 2.4 * s); c.fillStyle = '#1D4E9E'; c.fill();
      c.beginPath(); c.moveTo(-5 * s, 14 * s); c.lineTo(5 * s, 14 * s); ink(c, 2.6 * s); c.stroke();
      // 볼터치
      c.fillStyle = 'rgba(230,57,70,0.35)'; circ(c, -14 * s, 11 * s, 3 * s); c.fill(); circ(c, 14 * s, 11 * s, 3 * s); c.fill();
    } else if (who === 'aria') {
      c.fillStyle = '#0B2740'; c.fillRect(-r, -r, r * 2, r * 2);
      for (var i = 0; i < 3; i++) { circ(c, 0, 0, (14 + i * 11) * s + Math.sin(t * 2 + i) * 2 * s); ink(c, 2 * s, 'rgba(76,201,240,' + (0.75 - i * 0.2) + ')'); c.stroke(); }
      circ(c, 0, 0, 22 * s); inkFill(c, 'rgba(76,201,240,0.25)', 3 * s, '#4CC9F0');
      ell(c, -8 * s, -2 * s, 4 * s, 5.4 * s); c.fillStyle = '#FFFDF0'; c.fill();
      ell(c, 8 * s, -2 * s, 4 * s, 5.4 * s); c.fillStyle = '#FFFDF0'; c.fill();
      c.beginPath(); c.arc(0, 6 * s, 8 * s, 0.2, Math.PI - 0.2); ink(c, 2.6 * s, '#4CC9F0'); c.stroke();
      star(c, 26 * s, -24 * s, 7 * s, 2.5 * s, 4, t); c.fillStyle = '#FFFDF0'; c.fill();
    } else if (who === 'narrator') {
      c.fillStyle = '#0B0A14'; c.fillRect(-r, -r, r * 2, r * 2);
      drawMiróBlob(c, 0, 0, 26 * s, '#E63946', 3, t);
      drawMiróBlob(c, 22 * s, 20 * s, 16 * s, '#FFD23F', 5, t);
      star(c, -20 * s, -20 * s, 12 * s, 4 * s, 4, t * 0.4); c.fillStyle = '#4CC9F0'; c.fill(); ink(c, 2 * s); c.stroke();
    } else if (who === 'crew') {
      var cr = CREW[idx || 0] || CREW[0];
      var bg = c.createRadialGradient(-10, -12, 4, 0, 0, r);
      bg.addColorStop(0, '#FFF6CF'); bg.addColorStop(1, cr.cloth);
      c.fillStyle = bg; c.fillRect(-r, -r, r * 2, r * 2);
      // 어깨
      rr(c, -22 * s, 26 * s, 44 * s, 30 * s, 10 * s); inkFill(c, cr.cloth, 3.4 * s);
      ell(c, 0, 4 * s, 18 * s, 20 * s); inkFill(c, cr.skin, 3.6 * s);
      // 머리 스타일 4종
      if ((cr.idx % 4) === 0) { c.beginPath(); c.arc(0, -2 * s, 20 * s, Math.PI, TAU); inkFill(c, cr.hair, 3.4 * s); }
      else if ((cr.idx % 4) === 1) { poly(c, [[-20 * s, -6 * s], [-24 * s, -30 * s], [-8 * s, -22 * s], [0, -34 * s], [8 * s, -22 * s], [24 * s, -28 * s], [20 * s, -6 * s], [0, -16 * s]]); inkFill(c, cr.hair, 3.4 * s); }
      else if ((cr.idx % 4) === 2) { c.beginPath(); c.arc(0, -4 * s, 21 * s, Math.PI * 0.95, TAU + 0.1); inkFill(c, cr.hair, 3.4 * s); circ(c, 18 * s, -12 * s, 7 * s); inkFill(c, cr.hair, 3 * s); }
      else { rr(c, -21 * s, -26 * s, 42 * s, 16 * s, 8 * s); inkFill(c, cr.hair, 3.4 * s); rr(c, -22 * s, -18 * s, 8 * s, 20 * s, 3 * s); inkFill(c, cr.hair, 3 * s); }
      // 눈
      ell(c, -7 * s, 2 * s, 3.6 * s, 4.6 * s); c.fillStyle = '#FFFDF0'; c.fill(); ink(c, 2 * s); c.stroke();
      ell(c, 7 * s, 2 * s, 3.6 * s, 4.6 * s); c.fillStyle = '#FFFDF0'; c.fill(); ink(c, 2 * s); c.stroke();
      circ(c, -6 * s, 3 * s, 2 * s); c.fillStyle = INK; c.fill(); circ(c, 8 * s, 3 * s, 2 * s); c.fill();
      c.beginPath(); c.arc(0, 10 * s, 6 * s, 0.15, Math.PI - 0.15); ink(c, 2.4 * s); c.stroke();
    } else if (who === 'boss') {
      var bi = idx || 0, bp = BOSSES[bi] || BOSSES[0];
      var gb = c.createRadialGradient(0, 0, 4, 0, 0, r);
      gb.addColorStop(0, bp.color); gb.addColorStop(1, '#0B0A14');
      c.fillStyle = gb; c.fillRect(-r, -r, r * 2, r * 2);
      // 뿔 가면
      poly(c, [[-30 * s, -10 * s], [-40 * s, -46 * s], [-14 * s, -26 * s], [0, -32 * s], [14 * s, -26 * s], [40 * s, -46 * s], [30 * s, -10 * s], [24 * s, 26 * s], [0, 40 * s], [-24 * s, 26 * s]]);
      inkFill(c, '#2B1030', 4.4 * s);
      poly(c, [[-22 * s, -8 * s], [-8 * s, -14 * s], [-10 * s, -2 * s]]); c.fillStyle = bp.accent; c.fill();
      poly(c, [[22 * s, -8 * s], [8 * s, -14 * s], [10 * s, -2 * s]]); c.fillStyle = bp.accent; c.fill();
      c.beginPath(); c.moveTo(-18 * s, 16 * s); c.quadraticCurveTo(0, 30 * s, 18 * s, 16 * s); ink(c, 3.4 * s, '#FF3B30'); c.stroke();
      for (var f = -2; f <= 2; f++) { poly(c, [[f * 8 * s - 3 * s, 20 * s], [f * 8 * s, 27 * s], [f * 8 * s + 3 * s, 20 * s]]); c.fillStyle = '#FFFDF0'; c.fill(); }
    }
    c.restore();
    circ(c, 0, 0, r); ink(c, 4.4, '#FFD23F'); c.stroke();
    circ(c, 0, 0, r - 5); ink(c, 2, INK); c.stroke();
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  아스트라-10 정거장 (모듈 레벨 반영)
  // --------------------------------------------------------------------------
  function drawStation(c, x, y, scale, t, modules) {
    modules = modules || { o2: 1, power: 1, dock: 1, research: 1 };
    c.save(); c.translate(x, y); c.scale(scale, scale);
    // 외곽 링 (회전)
    c.save(); c.rotate(t * 0.12);
    c.beginPath(); c.ellipse(0, 0, 128, 86, 0, 0, TAU); c.strokeStyle = '#B8B0A0'; c.lineWidth = 20; c.stroke(); ink(c, 5); c.stroke();
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * TAU;
      circ(c, Math.cos(a) * 128, Math.sin(a) * 86, 7.5); inkFill(c, i % 3 === 0 ? '#FFD23F' : '#F7F3E8', 2.6);
    }
    c.restore();
    // 태양광 패널
    c.beginPath(); c.moveTo(-128, 0); c.lineTo(-186, -18); c.moveTo(128, 0); c.lineTo(186, 18); ink(c, 6); c.stroke();
    rr(c, -232, -34, 52, 32, 4); inkFill(c, '#1D4E9E', 4);
    c.beginPath(); c.moveTo(-206, -34); c.lineTo(-206, -2); c.moveTo(-232, -18); c.lineTo(-180, -18); ink(c, 2.4, '#4CC9F0'); c.stroke();
    rr(c, 180, 2, 52, 32, 4); inkFill(c, '#1D4E9E', 4);
    c.beginPath(); c.moveTo(206, 2); c.lineTo(206, 34); c.moveTo(180, 18); c.lineTo(232, 18); ink(c, 2.4, '#4CC9F0'); c.stroke();
    // 중앙 허브
    circ(c, 0, 0, 54); inkFill(c, '#E9E2D0', 6);
    circ(c, 0, 0, 36); inkFill(c, '#8C97A8', 4);
    circ(c, 0, 0, 20 + Math.sin(t * 2) * 2); c.fillStyle = '#4CC9F0'; c.fill(); ink(c, 3.4); c.stroke();
    c.fillStyle = '#FFFDF0'; circ(c, -5, -5, 5); c.fill();
    // 모듈 포드 4개 (레벨만큼 불이 켜진다)
    var pods = [['o2', '#4CC9F0', -90, -54], ['power', '#FFD23F', 90, -54], ['dock', '#F4A261', 90, 54], ['research', '#FF4D8D', -90, 54]];
    for (var p = 0; p < 4; p++) {
      var id = pods[p][0], col = pods[p][1], px = pods[p][2], py = pods[p][3], lv = modules[id] || 0;
      c.beginPath(); c.moveTo(px * 0.55, py * 0.55); c.lineTo(px, py); ink(c, 6); c.stroke();
      rr(c, px - 17, py - 13, 34, 26, 6); inkFill(c, lv > 0 ? col : '#5B5F6B', 4);
      for (var l = 0; l < 5; l++) { circ(c, px - 12 + l * 6, py, 2.2); c.fillStyle = l < lv ? '#FFFDF0' : 'rgba(20,17,15,0.5)'; c.fill(); }
      glow(c, px, py, 30, col, lv > 0 ? 0.35 + lv * 0.05 : 0);
    }
    c.restore();
  }

  // --------------------------------------------------------------------------
  //  내보내기
  // --------------------------------------------------------------------------
  return {
    version: '1.0', TAU: TAU, INK: INK,
    SYSTEMS: SYSTEMS, SHIPS: SHIPS, SHIP_MAP: SHIP_MAP, WEAPONS: WEAPONS, WEAPON_MAP: WEAPON_MAP, ENEMIES: ENEMIES,
    BOSSES: BOSSES, BOSS_MAP: BOSS_MAP, CREW: CREW, CREW_MAP: CREW_MAP, MODULES: MODULES, MODULE_MAP: MODULE_MAP,
    rr: rr, circ: circ, ell: ell, poly: poly, star: star, glow: glow, ink: ink, inkFill: inkFill, hexA: hexA, clamp: clamp, rng: rng,
    drawBackground: drawBackground, drawAsteroid: drawAsteroid, drawRingedPlanet: drawRingedPlanet, drawBlackSun: drawBlackSun,
    drawShip: drawShip, drawEnemy: drawEnemy, drawBoss: drawBoss, drawBullet: drawBullet, drawPickup: drawPickup,
    drawBeam: drawBeam, drawShieldArc: drawShieldArc, drawLockReticle: drawLockReticle,
    drawFocusBurst: drawFocusBurst, drawShockRing: drawShockRing, drawSpeedLines: drawSpeedLines, drawWarpTrail: drawWarpTrail,
    drawPortrait: drawPortrait, drawStation: drawStation
  };
})();
