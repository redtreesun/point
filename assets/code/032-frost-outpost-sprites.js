/* 032-frost-outpost — GameSprites / GameFX 원본 추출 (수정 없이 복사). 상수: W,H 캔버스 크기. */
const W = 390, H = 800;
const PAL_DEFAULT = { ink: '#1c2630', snow: '#eaf4f8', ice: '#9fd3e8', wood: '#8a5a3c', red: '#d9503f', fire: '#ffb44a', hood: '#c4473a' };
const GameSprites = {
  palette: Object.assign({}, PAL_DEFAULT),
  hatch(c, x, y, w, h, gap, col) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = col || this.palette.ink; c.lineWidth = 1;
    c.beginPath(); for (let i = -h; i < w; i += gap) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.stroke(); c.restore();
  },
  shadow(c, x, y, r) { c.fillStyle = 'rgba(10,20,30,.35)'; c.beginPath(); c.ellipse(x, y, r, r * 0.35, 0, 0, 7); c.fill(); },
  hunter(c, x, y, t, moving, down) {
    const P = this.palette, bob = moving ? Math.sin(t * 12) * 1.5 : Math.sin(t * 3) * 0.5;
    c.save(); if (down) c.globalAlpha = 0.5;
    this.shadow(c, x, y + 16, 10);
    c.strokeStyle = P.ink; c.lineWidth = 2; c.lineJoin = 'round';
    c.fillStyle = P.hood; c.beginPath(); c.moveTo(x - 9, y - 4 + bob); c.lineTo(x + 9, y - 4 + bob); c.lineTo(x + 11, y + 14); c.lineTo(x - 11, y + 14); c.closePath(); c.fill(); c.stroke();
    this.hatch(c, x - 9, y - 4 + bob, 18, 18, 4);
    c.fillStyle = '#f2d7b6'; c.beginPath(); c.arc(x, y - 8 + bob, 7, 0, 7); c.fill(); c.stroke();
    c.fillStyle = P.hood; c.beginPath(); c.arc(x, y - 9 + bob, 8, Math.PI, 0); c.lineTo(x + 8, y - 4 + bob); c.lineTo(x - 8, y - 4 + bob); c.fill(); c.stroke();
    c.fillStyle = P.ink; c.fillRect(x - 3, y - 8 + bob, 2, 2); c.fillRect(x + 1, y - 8 + bob, 2, 2);
    c.strokeStyle = '#d7e6ef'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 7, y + 2 + bob); c.lineTo(x + 15, y - 8); c.stroke();
    c.restore();
  },
  enemy(c, type, x, y, t, state) {
    const P = this.palette, s = Math.sin(t * 7);
    c.save(); c.strokeStyle = P.ink; c.lineWidth = 2; c.lineJoin = 'round';
    if (type === 'wolf' || type === 'alpha') {
      const k = type === 'alpha' ? 1.9 : 1;
      this.shadow(c, x, y + 9 * k, 11 * k);
      c.fillStyle = type === 'alpha' ? '#ffffff' : '#dfe9f0';
      c.beginPath(); c.ellipse(x, y + s * 0.5 * k, 11 * k, 7 * k, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + 8 * k, y - 2 * k); c.lineTo(x + 16 * k, y + 1 * k); c.lineTo(x + 8 * k, y + 3 * k); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 4 * k, y - 5 * k); c.lineTo(x - 5 * k, y - 12 * k); c.lineTo(x + 1 * k, y - 6 * k); c.fill(); c.stroke();
      this.hatch(c, x - 10 * k, y - 4 * k, 18 * k, 10 * k, 3, '#7a9bb0');
      c.fillStyle = P.ink; c.fillRect(x + 6 * k, y - 2 * k, 2, 2);
    } else if (type === 'golem' || type === 'giant') {
      const k = type === 'giant' ? 1.7 : 1;
      this.shadow(c, x, y + 12 * k, 14 * k);
      c.fillStyle = P.ice; c.beginPath(); c.roundRect(x - 12 * k, y - 14 * k, 24 * k, 26 * k, 5 * k); c.fill(); c.stroke();
      this.hatch(c, x - 12 * k, y - 14 * k, 24 * k, 26 * k, 4 * k, '#4d7d96');
      c.fillStyle = '#e9fbff'; c.beginPath(); c.moveTo(x - 6 * k, y - 14 * k); c.lineTo(x, y - 20 * k); c.lineTo(x + 6 * k, y - 14 * k); c.fill(); c.stroke();
      c.fillStyle = '#ffe36b'; c.fillRect(x - 5 * k, y - 6 * k, 3, 3); c.fillRect(x + 2 * k, y - 6 * k, 3, 3);
    }
    if (state === 'windup') { c.fillStyle = P.red; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText('!', x, y - 26); c.textAlign = 'left'; }
    if (state === 'stun') { c.fillStyle = '#ffe36b'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText('★', x, y - 22); c.textAlign = 'left'; }
    c.restore();
  },
  brazier(c, x, y, t, life) {
    c.save();
    c.fillStyle = 'rgba(255,170,70,.18)'; c.beginPath(); c.arc(x, y, 90, 0, 7); c.fill();
    this.shadow(c, x, y + 10, 10);
    c.strokeStyle = this.palette.ink; c.lineWidth = 2; c.fillStyle = '#6b4a36'; c.beginPath(); c.moveTo(x - 9, y + 8); c.lineTo(x + 9, y + 8); c.lineTo(x + 6, y - 2); c.lineTo(x - 6, y - 2); c.closePath(); c.fill(); c.stroke();
    const f = 8 + Math.sin(t * 14) * 2 + Math.random() * 2;
    const g = c.createRadialGradient(x, y - 6, 1, x, y - 6, f + 6); g.addColorStop(0, '#fff6c0'); g.addColorStop(0.5, this.palette.fire); g.addColorStop(1, 'rgba(217,80,63,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 6, f * 0.8, f + 4, 0, 0, 7); c.fill();
    c.restore();
  },
  cape(c) { /* reserved */ },
  tree(c, x, y, h) {
    c.save(); c.strokeStyle = this.palette.ink; c.lineWidth = 1.5; c.fillStyle = '#2b3a45';
    c.beginPath(); c.moveTo(x, y - h); c.lineTo(x - h * 0.35, y); c.lineTo(x + h * 0.35, y); c.closePath(); c.fill(); c.stroke();
    this.hatch(c, x - h * 0.3, y - h * 0.5, h * 0.6, h * 0.5, 3, '#9fc2d4');
    c.restore();
  },
};

// ---------- GameFX ----------
const GameFX = {
  parts: [], texts: [], rings: [], shake: 0,
  burst(x, y, col, n) { n = n || 8; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 120; this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0.5 + Math.random() * 0.4, max: 0.9, col }); } },
  text(x, y, s, col) { this.texts.push({ x, y, s, col, life: 1 }); },
  ring(x, y, r, col) { this.rings.push({ x, y, r, col, life: 0.5 }); },
  update(dt) {
    for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; p.life -= dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    for (const t of this.texts) { t.y -= 30 * dt; t.life -= dt; }
    this.texts = this.texts.filter(t => t.life > 0);
    for (const r of this.rings) r.life -= dt;
    this.rings = this.rings.filter(r => r.life > 0);
    this.shake = Math.max(0, this.shake - dt * 40);
  },
  draw(c) {
    for (const r of this.rings) { c.globalAlpha = r.life * 1.6; c.strokeStyle = r.col; c.lineWidth = 3; c.beginPath(); c.arc(r.x, r.y, r.r * (1.5 - r.life), 0, 7); c.stroke(); }
    c.globalAlpha = 1;
    for (const p of this.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.fillRect(p.x - 2, p.y - 2, 4, 4); }
    c.globalAlpha = 1; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    for (const t of this.texts) { c.globalAlpha = Math.min(1, t.life * 1.5); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y); }
    c.globalAlpha = 1; c.textAlign = 'left';
  },
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
