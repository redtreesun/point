/* 040-beast-guard GameSprites + GameFX : 원본 040-beast-guard-ultra.html 에서 복사 (로직 변경 없음) */
/* 단독 로드용 전역: 원본 게임의 상수·상태 변수를 그대로 옮김 */
const W = 390, H = 800, GROUND = 600;
var shake = 0, hitstop = 0; const parts = [];
const ZONES = [
  { name: '버섯 숲', sky: ['#7fbf6a', '#e6f5b8'], boss: 'boar', bossName: '멧돼지 대장', minions: ['rabbit'] },
  { name: '얼음 강', sky: ['#7ab8d9', '#e4f6ff'], boss: 'wolf', bossName: '얼음 늑대', minions: ['rabbit', 'owl'] },
  { name: '대나무 언덕', sky: ['#6fae7a', '#f0f7c0'], boss: 'tiger', bossName: '바람 호랑이', minions: ['owl', 'rabbit'] },
  { name: '황금 둥지', sky: ['#f3b84a', '#fff3c4'], boss: 'eagle', bossName: '황금 독수리', minions: ['owl'] }
];
const ETYPES = {
  rabbit: { name: '토끼 척후', hp: 4, spd: 70, dmg: 8, range: 46, wind: 0.5, gold: 4 },
  owl:    { name: '올빼미 전령', hp: 5, spd: 90, dmg: 9, range: 50, wind: 0.4, gold: 5 },
  boar:   { name: '멧돼지 대장', hp: 60, spd: 60, dmg: 18, range: 62, wind: 0.7, gold: 80, boss: true, pat: 2.5 },
  wolf:   { name: '얼음 늑대', hp: 80, spd: 95, dmg: 20, range: 58, wind: 0.55, gold: 110, boss: true, pat: 2.2 },
  tiger:  { name: '바람 호랑이', hp: 110, spd: 80, dmg: 24, range: 66, wind: 0.6, gold: 150, boss: true, pat: 2.0 },
  eagle:  { name: '황금 독수리', hp: 150, spd: 70, dmg: 28, range: 72, wind: 0.5, gold: 220, boss: true, pat: 1.8 }
};
const GameFX = {
  burst(x, y, col, n = 14) {
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 50 + Math.random() * 180; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, t: 0.5 + Math.random() * 0.3, col }); }
  },
  text(x, y, s, col = '#fff6d6') { parts.push({ x, y, vx: 0, vy: -36, t: 0.9, col, text: s }); },
  shake(a) { shake = Math.max(shake, a); },
  stop(t) { hitstop = Math.max(hitstop, t); },
  update(dt) {
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; if (p.t <= 0) parts.splice(i, 1); }
    shake = Math.max(0, shake - dt * 30);
  },
  draw(ctx) {
    parts.forEach(p => {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.t * 2));
      if (p.text) { ctx.fillStyle = p.col; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.text, p.x, p.y); }
      else { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 3 + p.t * 3, 0, 7); ctx.fill(); }
    });
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
  }
};

/* ============ GameSFX: 효과음 + 폴카 펑크 150BPM ============ */
const GameSprites = {
  bg(ctx, zone, t) {
    const Z = ZONES[zone];
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, Z.sky[0]); g.addColorStop(1, Z.sky[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 포스터 식 원형 해
    ctx.fillStyle = 'rgba(255,255,230,.75)'; ctx.beginPath(); ctx.arc(320, 100, 40 + Math.sin(t) * 2, 0, 7); ctx.fill();
    // 나무 실루엣 (우화 포스터 느낌의 도형 + 줄무늬)
    for (let i = 0; i < 7; i++) {
      const x = i * 62 - 10, h = 170 + (i % 3) * 30;
      ctx.fillStyle = zone === 1 ? '#8fb8d0' : '#3d7a3a';
      ctx.beginPath(); ctx.moveTo(x, GROUND); ctx.lineTo(x + 30, GROUND - h); ctx.lineTo(x + 60, GROUND); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(x + 30, GROUND - h); ctx.lineTo(x + 60, GROUND); ctx.lineTo(x + 30, GROUND); ctx.fill();
    }
    // 땅 (체커 무늬 + 잔디 선)
    const gg = ctx.createLinearGradient(0, GROUND, 0, H);
    gg.addColorStop(0, zone === 1 ? '#dbeef7' : '#8ac25a'); gg.addColorStop(1, zone === 1 ? '#9cc3d6' : '#4a7a2a');
    ctx.fillStyle = gg; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = 'rgba(0,0,0,.08)';
    for (let x = 0; x < W; x += 40) for (let y = GROUND; y < H; y += 40) if ((x + y) / 40 % 2) ctx.fillRect(x, y, 40, 40);
    ctx.fillStyle = '#2a4a1a'; ctx.fillRect(0, GROUND, W, 3);
  },

  fighter(ctx, x, y, t, P, col, boss) {
    // 동물 전사 (공통 실루엣, 색과 귀/꼬리로 구분)
    const f = P.facing, sc = boss ? 1.25 : 1;
    const bob = (P.moving ? Math.sin(t * 14) * 3 : 0);
    const swing = P.atkT > 0 ? 1 - P.atkT / 0.25 : 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(f * sc, sc);
    if (P.inv > 0 && P.dashT > 0) ctx.globalAlpha = 0.5;
    // 꼬리
    ctx.strokeStyle = col[1]; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-14, -30); ctx.quadraticCurveTo(-34, -40 + Math.sin(t * 6) * 4, -28, -54); ctx.stroke();
    // 다리
    ctx.fillStyle = col[1];
    ctx.fillRect(-8, -22, 7, 22 + bob * .3); ctx.fillRect(2, -22, 7, 22 - bob * .3);
    // 몸통 (털 그라디언트)
    const bg = ctx.createLinearGradient(-14, -58, 14, -20); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]);
    ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, -38, 16, 19, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.ellipse(2, -34, 8, 11, 0, 0, 7); ctx.fill(); // 배
    // 머리 + 귀
    ctx.fillStyle = col[0]; ctx.beginPath(); ctx.arc(4, -66, 13, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-4, -84, 4, 11, -0.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(10, -84, 4, 11, 0.2, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8, -68, 3.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.arc(9, -68, 1.8, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a120c'; ctx.fillRect(12, -60, 4, 2);
    // 띠 (무도복)
    ctx.fillStyle = '#c8452b'; ctx.fillRect(-14, -28, 28, 5);
    // 주먹 / 가드 팔
    if (P.guard) {
      const sh = ctx.createRadialGradient(18, -40, 2, 20, -40, 16); sh.addColorStop(0, '#fff6c8'); sh.addColorStop(1, '#a8752a');
      ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(18, -40, 10, 18, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 2; ctx.stroke();
    } else {
      const px = 14 + swing * 22 * (P.atkKind === 'H' ? 1.6 : 1);
      ctx.fillStyle = col[0]; ctx.beginPath(); ctx.arc(px, -40, P.atkKind === 'H' ? 9 : 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffe98a'; ctx.beginPath(); ctx.arc(px + 4, -40, 3, 0, 7); ctx.fill();
    }
    if (P.atkT > 0) { ctx.strokeStyle = 'rgba(255,240,180,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(18, -40, 14 + swing * 20, -1, 1); ctx.stroke(); }
    if (P.stunT > 0) { ctx.fillStyle = '#ffd34a'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('★', -6, -100); }
    ctx.restore();
  },

  foe(ctx, e, t) {
    const d = ETYPES[e.t], f = e.dir || -1;
    const pal = {
      rabbit: ['#fff6e8', '#d9b8a0'], owl: ['#a8783e', '#5a3a1a'], boar: ['#8a5a3a', '#3a2212'],
      wolf: ['#dfeaf2', '#6a7f96'], tiger: ['#f2a24a', '#8a4a10'], eagle: ['#ffd84a', '#a8720a']
    }[e.t];
    ctx.save(); ctx.translate(e.x, GROUND); ctx.scale(-f * (d.boss ? 1.3 : 1), d.boss ? 1.3 : 1);
    if (e.hitT > 0) ctx.globalAlpha = 0.6 + Math.sin(t * 60) * 0.4;
    if (e.state === 'dead') ctx.globalAlpha = Math.max(0, e.dying * 2);
    if (e.state === 'wind') { ctx.shadowColor = '#ff3b1f'; ctx.shadowBlur = 18; }
    if (e.state === 'stun') { ctx.shadowColor = '#9ff0ff'; ctx.shadowBlur = 14; }
    const bob = Math.sin(t * 10 + e.x) * 1.5;
    if (e.t === 'rabbit' || e.t === 'owl' || e.t === 'boar' || e.t === 'wolf' || e.t === 'tiger' || e.t === 'eagle') {
      if (e.t === 'owl' || e.t === 'eagle') { // 날개 달린 새
        ctx.fillStyle = pal[1]; ctx.beginPath(); ctx.ellipse(0, -28 + bob, 14, 20, 0, 0, 7); ctx.fill();
        ctx.fillStyle = pal[0]; ctx.beginPath(); ctx.ellipse(-16, -30 + bob * 0.5, 14, 6, -0.4 + Math.sin(t * 12) * .3, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(16, -30 + bob * 0.5, 14, 6, 0.4 - Math.sin(t * 12) * .3, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-4, -44 + bob, 5, 0, 7); ctx.arc(6, -44 + bob, 5, 0, 7); ctx.fill();
        ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.arc(-3, -44 + bob, 2, 0, 7); ctx.arc(7, -44 + bob, 2, 0, 7); ctx.fill();
        ctx.fillStyle = '#e88a2a'; ctx.beginPath(); ctx.moveTo(0, -40 + bob); ctx.lineTo(4, -36 + bob); ctx.lineTo(-4, -36 + bob); ctx.fill();
      } else if (e.t === 'rabbit') {
        ctx.fillStyle = pal[0]; ctx.beginPath(); ctx.ellipse(0, -20 + bob, 14, 12, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-4, -44 + bob, 4, 16, -0.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(6, -44 + bob, 4, 16, 0.1, 0, 7); ctx.fill();
        ctx.fillStyle = '#ff9aa8'; ctx.beginPath(); ctx.ellipse(-4, -44 + bob, 2, 10, -0.1, 0, 7); ctx.fill();
        ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.arc(4, -26 + bob, 2, 0, 7); ctx.fill();
      } else { // 네발 짐승 (멧돼지 · 늑대 · 호랑이)
        const big = e.t === 'boar' ? 1 : 0.9;
        ctx.fillStyle = pal[1]; ctx.fillRect(-18, -18, 6, 18 + bob); ctx.fillRect(10, -18, 6, 18 - bob);
        const bg = ctx.createLinearGradient(-22, -52, 22, -18); bg.addColorStop(0, pal[0]); bg.addColorStop(1, pal[1]);
        ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, -34 + bob * 0.4, 24 * big, 16, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(22, -48 + bob * 0.4, 12, 11, 0, 0, 7); ctx.fill();
        if (e.t === 'boar') { ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.moveTo(26, -40); ctx.lineTo(34, -36); ctx.lineTo(26, -34); ctx.fill(); }
        if (e.t === 'wolf') { ctx.fillStyle = pal[1]; ctx.beginPath(); ctx.moveTo(18, -58); ctx.lineTo(22, -72); ctx.lineTo(28, -58); ctx.fill(); }
        if (e.t === 'tiger') { ctx.strokeStyle = '#2a1a0a'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-12 + i * 9, -48); ctx.lineTo(-8 + i * 9, -28); ctx.stroke(); } }
        ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.arc(28, -50 + bob * .4, 2.2, 0, 7); ctx.fill();
        ctx.strokeStyle = pal[1]; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-24, -40); ctx.quadraticCurveTo(-40, -52 + Math.sin(t * 7) * 4, -36, -28); ctx.stroke();
      }
    }
    ctx.shadowBlur = 0; ctx.restore();
    if (e.state !== 'dead') {
      const bw = d.boss ? 80 : 30, yy = GROUND - (d.boss ? 132 : 70);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(e.x - bw / 2, yy, bw, 5);
      ctx.fillStyle = d.boss ? '#ff5a4a' : '#ffb84a';
      ctx.fillRect(e.x - bw / 2, yy, bw * Math.max(0, e.hp / e.maxHp), 5);
      if (e.state === 'wind') { ctx.fillStyle = '#ff3b1f'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', e.x, yy - 6); ctx.textAlign = 'left'; }
    }
  },

  icon(ctx, x, y, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
