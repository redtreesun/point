/* 039-sand-caravan GameSprites + GameFX : 원본 039-sand-caravan-ultra.html 에서 복사 (로직 변경 없음) */
/* 단독 로드용 전역: 원본 게임의 상수·상태 변수를 그대로 옮김 */
const W = 390, H = 800, GROUND = 620, CARA_X = 72, CARA_STOP = 150;
var shake = 0, hitstop = 0; const parts = [];
const ZONES = [
  { name: '붉은 사구', sky: ['#f08d4a', '#f7d49a'], pool: ['scorpion', 'jackal'], boss: 'golem' },
  { name: '무너진 유적', sky: ['#d9784a', '#eac07c'], pool: ['bandit', 'mummy', 'jackal'], boss: 'sphinx' },
  { name: '황금 신전', sky: ['#f1b43c', '#fff0b8'], pool: ['cultist', 'bandit', 'scorpion'], boss: 'amon' }
];
const ETYPES = {
  scorpion: { name: '사막 전갈', hp: 3, spd: 95, dmg: 8, range: 34, wind: 0.45, gold: 4, r: 20 },
  jackal:   { name: '자칼', hp: 2, spd: 160, dmg: 6, range: 30, wind: 0.28, gold: 3, r: 16 },
  bandit:   { name: '사막 도적', hp: 6, spd: 62, dmg: 12, range: 40, wind: 0.6, gold: 7, r: 22 },
  mummy:    { name: '미라병', hp: 9, spd: 48, dmg: 16, range: 44, wind: 0.8, gold: 10, r: 24 },
  cultist:  { name: '태양 광신도', hp: 12, spd: 74, dmg: 14, range: 40, wind: 0.5, gold: 14, r: 22 },
  golem:    { name: '모래 골렘', hp: 40, spd: 36, dmg: 22, range: 70, wind: 1.0, gold: 60, r: 44, boss: true },
  sphinx:   { name: '스핑크스 파수꾼', hp: 62, spd: 44, dmg: 26, range: 80, wind: 0.9, gold: 90, r: 48, boss: true },
  amon:     { name: '태양 사제 아몬', hp: 95, spd: 58, dmg: 30, range: 76, wind: 0.7, gold: 140, r: 46, boss: true }
};
const GameFX = {
  burst(x, y, col, n = 14) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 160;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, t: 0.5 + Math.random() * 0.3, col });
    }
  },
  dust(x, y) { for (let i = 0; i < 4; i++) parts.push({ x: x + (Math.random() - .5) * 12, y, vx: (Math.random() - .5) * 40, vy: -20 - Math.random() * 30, t: 0.4, col: '#e6c58a' }); },
  shake(a) { shake = Math.max(shake, a); },
  stop(t) { hitstop = Math.max(hitstop, t); },
  text(x, y, s, col = '#fff6d6') { parts.push({ x, y, vx: 0, vy: -30, t: 0.9, col, text: s }); },
  update(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
      if (p.t <= 0) parts.splice(i, 1);
    }
    shake = Math.max(0, shake - dt * 30);
  },
  draw(ctx) {
    parts.forEach(p => {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.t * 2));
      if (p.text) { ctx.fillStyle = p.col; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.text, p.x, p.y); }
      else { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 3 + p.t * 3, 0, 7); ctx.fill(); }
    });
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
  }
};

/* ============ GameSFX: Web Audio 효과음 + BGM(오리엔탈 록 132BPM) ============ */
const GameSprites = {
  bg(ctx, zone, t) {
    const Z = ZONES[zone];
    const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, Z.sky[0]); sky.addColorStop(1, Z.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // 태양 + 광선
    const sx = 300, sy = 110;
    ctx.strokeStyle = 'rgba(255,240,190,.22)'; ctx.lineWidth = 7;
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + t * 0.05;
      ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 60, sy + Math.sin(a) * 60);
      ctx.lineTo(sx + Math.cos(a) * 150, sy + Math.sin(a) * 150); ctx.stroke();
    }
    const sun = ctx.createRadialGradient(sx - 8, sy - 8, 6, sx, sy, 48);
    sun.addColorStop(0, '#fffbe0'); sun.addColorStop(1, '#ffcf6a');
    ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(sx, sy, 46, 0, 7); ctx.fill();
    // 원경 실루엣
    if (zone === 1) {
      for (let i = 0; i < 6; i++) {
        const x = 20 + i * 66, h = 130 + (i % 3) * 40;
        const c = ctx.createLinearGradient(x, GROUND - h, x + 30, GROUND - h);
        c.addColorStop(0, '#6b3f2a'); c.addColorStop(1, '#3a2016');
        ctx.fillStyle = c; ctx.fillRect(x, GROUND - h, 30, h);
        ctx.fillStyle = '#c99a5a'; ctx.fillRect(x - 4, GROUND - h, 38, 8);
      }
    } else {
      const pc = zone === 2 ? '#c99a2e' : '#a86a3a';
      [[70, 230, 150], [210, 300, 200]].forEach(([x, w, h]) => {
        const g1 = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
        g1.addColorStop(0, '#8a5a30'); g1.addColorStop(0.5, pc); g1.addColorStop(1, '#f2d08a');
        ctx.fillStyle = g1; ctx.beginPath(); ctx.moveTo(x - w / 2, GROUND); ctx.lineTo(x, GROUND - h); ctx.lineTo(x + w / 2, GROUND); ctx.fill();
      });
    }
    // 모래 언덕 (3겹, 시차 흐름)
    for (let L = 0; L < 3; L++) {
      const off = (t * (10 + L * 8)) % 400;
      ctx.fillStyle = ['#d89a58', '#c17c42', '#a9642f'][L];
      ctx.beginPath(); ctx.moveTo(-10, H);
      for (let x = -10; x <= W + 10; x += 10) {
        ctx.lineTo(x, GROUND - 30 - L * 14 + Math.sin((x + off) * 0.02 + L) * (18 + L * 4));
      }
      ctx.lineTo(W + 10, H); ctx.fill();
    }
    // 바닥 무늬
    ctx.strokeStyle = 'rgba(90,50,20,.25)'; ctx.lineWidth = 1;
    for (let y = GROUND; y < H; y += 9) {
      ctx.beginPath(); ctx.moveTo(0, y + ((y / 9) % 2) * 4); ctx.lineTo(W, y + ((y / 9) % 2) * 4); ctx.stroke();
    }
    // 바닥 라인
    ctx.fillStyle = '#8a5424'; ctx.fillRect(0, GROUND, W, 2);
  },

  camel(ctx, x, y, t, hp, max) {
    ctx.save(); ctx.translate(x, y);
    // 마차 (뒤)
    const wob = Math.sin(t * 8) * 1.2;
    ctx.fillStyle = '#6b4424'; ctx.fillRect(-40, -44 + wob, 70, 26);
    ctx.fillStyle = '#c8934f'; ctx.fillRect(-40, -44 + wob, 70, 6);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#b2452b' : '#f2c46b'; ctx.fillRect(-40 + i * 17, -62 + wob, 17, 18); }
    ctx.fillStyle = '#3e2412';
    ctx.beginPath(); ctx.arc(-30, -14, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(22, -14, 9, 0, 7); ctx.fill();
    ctx.strokeStyle = '#d9b26a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-30, -14, 6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(22, -14, 6, 0, 7); ctx.stroke();
    // 낙타 몸통
    const body = ctx.createLinearGradient(0, -60, 0, 0);
    body.addColorStop(0, '#e7b77a'); body.addColorStop(1, '#a86a36');
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(-2, -40, 30, 17, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-16, -62, 9, 13, -0.2, 0, 7); ctx.fill(); // 혹
    ctx.beginPath(); ctx.moveTo(24, -48); ctx.quadraticCurveTo(36, -70, 40, -88); ctx.lineTo(48, -86); ctx.quadraticCurveTo(44, -60, 36, -40); ctx.fill(); // 목
    ctx.beginPath(); ctx.ellipse(46, -88, 12, 8, 0.1, 0, 7); ctx.fill(); // 머리
    ctx.fillStyle = '#7a4a22'; ctx.fillRect(-2, -26, 4, 22); // 다리 힌트
    ctx.fillRect(-22, -26, 4, 22); ctx.fillRect(14, -26, 4, 22);
    // 붉은 안장천
    ctx.fillStyle = '#b2452b'; ctx.fillRect(-18, -52, 30, 8);
    ctx.fillStyle = '#f2c46b'; for (let i = 0; i < 4; i++) ctx.fillRect(-16 + i * 7, -51, 3, 6);
    // 눈
    ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.arc(50, -91, 1.8, 0, 7); ctx.fill();
    // 내구 바
    ctx.restore();
    const bw = 80, bx = x - 40;
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(bx, y - 108, bw, 6);
    ctx.fillStyle = hp / max > 0.4 ? '#8fd16a' : '#e25a3a';
    ctx.fillRect(bx, y - 108, bw * Math.max(0, hp / max), 6);
  },

  hero(ctx, x, y, t, P) {
    const f = P.facing, moving = P.moving && P.dashT <= 0;
    const swing = P.atkT > 0 ? 1 - P.atkT / 0.22 : 0;
    const bob = moving ? Math.sin(t * 16) * 3 : 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    if (P.dashT > 0) { ctx.globalAlpha = 0.35; ctx.fillStyle = '#f2d08a'; ctx.beginPath(); ctx.ellipse(-14, -30, 22, 28, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    // 망토 (붉은 천)
    const cape = ctx.createLinearGradient(-20, -50, -4, 0);
    cape.addColorStop(0, '#c2452b'); cape.addColorStop(1, '#6a1e12');
    ctx.fillStyle = cape; ctx.beginPath(); ctx.moveTo(-6, -52); ctx.lineTo(-22, -4 + bob); ctx.lineTo(-4, -2); ctx.fill();
    // 다리
    ctx.fillStyle = '#e9d7b0';
    ctx.fillRect(-7, -22, 6, 22 + bob * 0.3); ctx.fillRect(2, -22, 6, 22 - bob * 0.3);
    ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-8, -2 + bob * 0.3, 8, 3); ctx.fillRect(2, -2 - bob * 0.3, 8, 3);
    // 몸통 (린넨 + 금장식)
    const tor = ctx.createLinearGradient(-10, -52, 10, -22);
    tor.addColorStop(0, '#fff6dc'); tor.addColorStop(1, '#d8c194');
    ctx.fillStyle = tor; ctx.beginPath(); ctx.moveTo(-10, -52); ctx.lineTo(10, -52); ctx.lineTo(9, -22); ctx.lineTo(-9, -22); ctx.fill();
    ctx.fillStyle = '#d9a23a'; ctx.fillRect(-10, -36, 20, 3); ctx.fillRect(-1, -52, 2, 30);
    // 머리 + 터번
    ctx.fillStyle = '#b57a4a'; ctx.beginPath(); ctx.arc(0, -62, 8, 0, 7); ctx.fill();
    const tb = ctx.createLinearGradient(-9, -74, 9, -66);
    tb.addColorStop(0, '#2f6f9a'); tb.addColorStop(1, '#16405e');
    ctx.fillStyle = tb; ctx.beginPath(); ctx.ellipse(0, -68, 10, 6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f2c46b'; ctx.fillRect(-9, -69, 18, 2);
    ctx.fillStyle = '#1a120c'; ctx.fillRect(3, -63, 2, 2);
    // 방패 (가드)
    if (P.guard) {
      const sh = ctx.createRadialGradient(12, -36, 3, 14, -34, 16);
      sh.addColorStop(0, '#f8e2a0'); sh.addColorStop(1, '#8a5a1e');
      ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(14, -36, 9, 17, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#4a2e10'; ctx.lineWidth = 2; ctx.stroke();
    }
    // 곡검 (코프시) 휘두르기
    ctx.save(); ctx.translate(6, -40);
    const ang = P.atkT > 0 ? -1.2 + swing * 2.6 : -0.3;
    ctx.rotate(ang);
    const bl = ctx.createLinearGradient(0, -2, 0, 2); bl.addColorStop(0, '#fff'); bl.addColorStop(1, '#a9b6c4');
    ctx.fillStyle = bl; ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(28, -22, 34, -4); ctx.lineTo(30, -2); ctx.quadraticCurveTo(20, -14, 0, 2); ctx.fill();
    ctx.restore();
    if (P.hurt > 0) { ctx.fillStyle = 'rgba(226,90,58,.45)'; ctx.beginPath(); ctx.arc(0, -36, 26, 0, 7); ctx.fill(); }
    ctx.restore();
  },

  enemy(ctx, e, t) {
    const d = ETYPES[e.t], f = e.dir || -1;
    ctx.save(); ctx.translate(e.x, GROUND);
    if (e.hitT > 0) ctx.globalAlpha = 0.6 + Math.sin(t * 60) * 0.4;
    if (e.state === 'dead') ctx.globalAlpha = Math.max(0, e.dying * 2);
    ctx.scale(-f, 1);
    if (e.state === 'wind') { ctx.shadowColor = '#ff3b1f'; ctx.shadowBlur = 16; }
    switch (e.t) {
      case 'scorpion': {
        const g = ctx.createRadialGradient(-4, -12, 2, 0, -8, 24); g.addColorStop(0, '#e0813a'); g.addColorStop(1, '#6a2a10');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(0, -10, 18, 10, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#6a2a10'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(14, -12);
        ctx.quadraticCurveTo(26, -40, 14, -40 + Math.sin(t * 9) * 2); ctx.stroke();
        ctx.fillStyle = '#ffd08a'; ctx.beginPath(); ctx.arc(14, -40, 4, 0, 7); ctx.fill();
        for (let i = 0; i < 3; i++) { ctx.fillStyle = '#4a1e0c'; ctx.fillRect(-12 + i * 8, -2, 3, 8); }
        break;
      }
      case 'jackal': {
        ctx.fillStyle = '#b08a5a'; ctx.beginPath(); ctx.ellipse(0, -14, 14, 8, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(10, -18); ctx.lineTo(24, -22); ctx.lineTo(12, -10); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-14, -16); ctx.quadraticCurveTo(-30, -26 + Math.sin(t * 14) * 3, -26, -6); ctx.lineWidth = 4; ctx.strokeStyle = '#8a6a3a'; ctx.stroke();
        ctx.fillStyle = '#e2c49a'; ctx.beginPath(); ctx.moveTo(4, -8); ctx.lineTo(10, -8); ctx.lineTo(4, 0); ctx.fill();
        ctx.fillStyle = '#1a120c'; ctx.fillRect(18, -22, 2, 2);
        break;
      }
      case 'bandit': case 'cultist': {
        const cloth = e.t === 'bandit' ? '#6a4a2a' : '#e6a21e';
        ctx.fillStyle = '#5a3a1e'; ctx.fillRect(-6, -30, 5, 30); ctx.fillRect(2, -30, 5, 30);
        const body = ctx.createLinearGradient(-10, -56, 10, -26); body.addColorStop(0, cloth); body.addColorStop(1, '#2a1a0c');
        ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(-11, -56); ctx.lineTo(11, -56); ctx.lineTo(9, -26); ctx.lineTo(-9, -26); ctx.fill();
        ctx.fillStyle = '#c9a06a'; ctx.beginPath(); ctx.arc(0, -64, 8, 0, 7); ctx.fill();
        ctx.fillStyle = '#a63a22'; ctx.fillRect(-9, -62, 18, 5); // 두건
        ctx.fillStyle = '#f2c46b'; ctx.fillRect(-6, -58, 12, 2);
        ctx.strokeStyle = '#c8c8c8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(26, -54 + (e.state === 'wind' ? -10 : 0)); ctx.stroke();
        break;
      }
      case 'mummy': {
        const wr = ctx.createLinearGradient(-14, -60, 14, 0); wr.addColorStop(0, '#f4ead0'); wr.addColorStop(1, '#b8a67c');
        ctx.fillStyle = wr; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-14, -60, 28, 60, 6) : ctx.rect(-14, -60, 28, 60); ctx.fill();
        ctx.strokeStyle = 'rgba(90,70,40,.5)'; ctx.lineWidth = 1.5;
        for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-14, -52 + i * 11); ctx.lineTo(14, -48 + i * 11); ctx.stroke(); }
        ctx.fillStyle = '#2a7a4a'; ctx.beginPath(); ctx.arc(-4, -44, 2.2, 0, 7); ctx.arc(5, -44, 2.2, 0, 7); ctx.fill();
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(-6, -68, 12, 4);
        break;
      }
      case 'golem': case 'sphinx': case 'amon': {
        const boss = e.t;
        const bodyCol = boss === 'golem' ? ['#d8a060', '#6b3a1a'] : boss === 'sphinx' ? ['#e8c484', '#7a4e22'] : ['#ffd24a', '#8a4a10'];
        const sc = 1.2;
        ctx.scale(sc, sc);
        const g = ctx.createRadialGradient(-10, -60, 8, 0, -50, 60); g.addColorStop(0, bodyCol[0]); g.addColorStop(1, bodyCol[1]);
        ctx.fillStyle = g;
        if (boss === 'golem') {
          ctx.beginPath(); ctx.roundRect(-30, -90, 60, 90, 14); ctx.fill();
          ctx.fillStyle = 'rgba(60,30,10,.35)'; for (let i = 0; i < 9; i++) ctx.fillRect(-26 + (i * 13) % 50, -84 + (i * 23) % 70, 6, 4);
          ctx.fillStyle = '#ffcf4a'; ctx.fillRect(-12, -68, 8, 5); ctx.fillRect(4, -68, 8, 5);
        } else if (boss === 'sphinx') {
          ctx.beginPath(); ctx.ellipse(0, -36, 40, 22, 0, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.ellipse(14, -62, 18, 20, 0, 0, 7); ctx.fill();
          ctx.fillStyle = '#2f6f73'; ctx.fillRect(-6, -78, 40, 8); // 장식
          ctx.fillStyle = '#1a120c'; ctx.fillRect(16, -66, 4, 2);
        } else {
          ctx.beginPath(); ctx.arc(0, -56, 26, 0, 7); ctx.fill();
          ctx.fillStyle = '#ffe98a'; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 26, -56 + Math.sin(a) * 26); ctx.lineTo(Math.cos(a) * 40, -56 + Math.sin(a) * 40); ctx.lineTo(Math.cos(a + .15) * 26, -56 + Math.sin(a + .15) * 26); ctx.fill(); }
          ctx.fillStyle = '#6a3fa0'; ctx.beginPath(); ctx.arc(0, -56, 12, 0, 7); ctx.fill();
        }
        break;
      }
    }
    ctx.shadowBlur = 0;
    ctx.restore();
    // 체력 바
    if (e.state !== 'dead') {
      const bw = d.boss ? 60 : 26;
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(e.x - bw / 2, GROUND - (d.boss ? 150 : 62), bw, 4);
      ctx.fillStyle = '#ff7a4a'; ctx.fillRect(e.x - bw / 2, GROUND - (d.boss ? 150 : 62), bw * Math.max(0, e.hp / e.maxHp), 4);
    }
  },

  icon(ctx, kind, x, y) {
    ctx.save(); ctx.translate(x, y);
    if (kind === 'gold') { const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, 8); g.addColorStop(0, '#fff6b0'); g.addColorStop(1, '#c38a10'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.fill(); }
    ctx.restore();
  }
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
