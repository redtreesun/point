/* 034-isle-king — GameSprites / GameFX 원본 추출 (수정 없이 복사). 상수: W,H 캔버스 크기. */
const W = 390, H = 800;
const PAL_DEFAULT = { sand: '#ffd58a', sea: '#25c2d6', grass: '#7bd34f', ink: '#1a1a1a', pink: '#ff5d8f', yellow: '#ffd23f', red: '#ff4b3e', crown: '#ffd23f' };
const GameSprites = {
  palette: Object.assign({}, PAL_DEFAULT),
  halftone(c, x, y, w, h, col) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = col; for (let i = 0; i < w; i += 5) for (let j = (i / 5) % 2 ? 0 : 2.5; j < h; j += 5) { c.beginPath(); c.arc(x + i, y + j, 1.3, 0, 7); c.fill(); } c.restore(); },
  shadow(c, x, y, r) { c.fillStyle = 'rgba(16,24,32,.35)'; c.beginPath(); c.ellipse(x, y, r, r * 0.4, 0, 0, 7); c.fill(); },
  king(c, x, y, t, moving) {
    const P = this.palette, bob = Math.sin(t * (moving ? 14 : 4)) * 1.5;
    c.save(); this.shadow(c, x, y + 16, 11);
    c.strokeStyle = P.ink; c.lineWidth = 3; c.lineJoin = 'round';
    c.fillStyle = P.pink; c.beginPath(); c.roundRect(x - 10, y - 2 + bob, 20, 18, 5); c.fill(); c.stroke();
    c.fillStyle = '#ffd3b0'; c.beginPath(); c.arc(x, y - 8 + bob, 8, 0, 7); c.fill(); c.stroke();
    c.fillStyle = P.crown; c.beginPath(); c.moveTo(x - 8, y - 14 + bob); c.lineTo(x - 8, y - 22 + bob); c.lineTo(x - 3, y - 17 + bob); c.lineTo(x, y - 24 + bob); c.lineTo(x + 3, y - 17 + bob); c.lineTo(x + 8, y - 22 + bob); c.lineTo(x + 8, y - 14 + bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = P.ink; c.fillRect(x - 4, y - 9 + bob, 2, 3); c.fillRect(x + 2, y - 9 + bob, 2, 3);
    this.halftone(c, x - 9, y - 1 + bob, 18, 16, 'rgba(26,26,26,.35)');
    c.restore();
  },
  soldier(c, x, y, t, team, hpFrac) {
    const P = this.palette, bob = Math.sin(t * 10 + x) * 1.2, col = team === 'p' ? '#3fa9ff' : '#ff7b3f';
    c.save(); this.shadow(c, x, y + 12, 8);
    c.strokeStyle = P.ink; c.lineWidth = 2.5;
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 7, y - 2 + bob, 14, 14, 4); c.fill(); c.stroke();
    c.fillStyle = '#ffd3b0'; c.beginPath(); c.arc(x, y - 7 + bob, 6, 0, 7); c.fill(); c.stroke();
    c.fillStyle = P.yellow; c.beginPath(); c.arc(x, y - 9 + bob, 6, Math.PI, 0); c.fill(); c.stroke();
    c.restore();
  },
  enemy(c, type, x, y, t, flash) {
    const P = this.palette, s = Math.sin(t * 8);
    c.save(); c.strokeStyle = P.ink; c.lineWidth = 3; c.lineJoin = 'round';
    if (type === 'spear') {
      this.shadow(c, x, y + 10, 9);
      c.fillStyle = flash ? '#fff' : '#ff8a5c'; c.beginPath(); c.arc(x, y + s * 0.6, 9, 0, 7); c.fill(); c.stroke();
      c.fillStyle = P.yellow; c.beginPath(); c.arc(x, y - 4 + s * 0.6, 5, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#8b5a2b'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 6, y + 6); c.lineTo(x + 16, y - 12); c.stroke();
      this.halftone(c, x - 9, y, 18, 10, 'rgba(26,26,26,.35)');
    } else if (type === 'shield' || type === 'chief' || type === 'shaman' || type === 'volcano') {
      const k = type === 'volcano' ? 2.2 : (type === 'shield' ? 1 : 1.6);
      this.shadow(c, x, y + 12 * k, 12 * k);
      c.fillStyle = type === 'volcano' ? '#ff4b3e' : (type === 'shaman' ? '#9b6bff' : (type === 'chief' ? '#ffb020' : '#ff8a5c'));
      c.beginPath(); c.roundRect(x - 10 * k, y - 10 * k, 20 * k, 22 * k, 6 * k); c.fill(); c.stroke();
      c.fillStyle = P.yellow; c.beginPath(); c.roundRect(x - 6 * k, y - 4 * k, 12 * k, 10 * k, 3 * k); c.fill(); c.stroke();
      this.halftone(c, x - 10 * k, y - 10 * k, 20 * k, 22 * k, 'rgba(26,26,26,.4)');
      c.fillStyle = P.ink; c.fillRect(x - 4 * k, y - 6 * k, 2 * k, 2 * k); c.fillRect(x + 2 * k, y - 6 * k, 2 * k, 2 * k);
    }
    c.restore();
  },
  palm(c, x, y, s) {
    c.save(); c.strokeStyle = this.palette.ink; c.lineWidth = 3; c.fillStyle = '#c98a4b';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4 * s, y - 20 * s, x + 2 * s, y - 34 * s); c.stroke();
    c.fillStyle = this.palette.grass;
    for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.7; c.beginPath(); c.moveTo(x + 2 * s, y - 34 * s); c.quadraticCurveTo(x + Math.cos(a) * 20 * s, y - 34 * s + Math.sin(a) * 14 * s - 6, x + Math.cos(a) * 24 * s, y - 34 * s + Math.sin(a) * 8 * s); c.quadraticCurveTo(x + Math.cos(a) * 10 * s, y - 34 * s, x + 2 * s, y - 34 * s); c.fill(); c.stroke(); }
    c.restore();
  },
  totem(c, x, y, t, hpFrac) {
    const P = this.palette; c.save(); this.shadow(c, x, y + 20, 18);
    c.fillStyle = '#e8b15a'; c.strokeStyle = P.ink; c.lineWidth = 3;
    c.beginPath(); c.roundRect(x - 16, y - 20, 32, 40, 8); c.fill(); c.stroke();
    this.halftone(c, x - 16, y - 20, 32, 40, 'rgba(26,26,26,.4)');
    c.fillStyle = P.red; c.beginPath(); c.arc(x - 6, y - 6 + Math.sin(t * 6) * 1, 3, 0, 7); c.arc(x + 6, y - 6, 3, 0, 7); c.fill();
    c.fillStyle = P.ink; c.fillRect(x - 8, y + 6, 16, 4);
    c.restore();
  },
};

// ---------- GameFX ----------
const GameFX = {
  parts: [], texts: [], rings: [], shake: 0,
  burst(x, y, col, n) { n = n || 8; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 140; this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: 0.4 + Math.random() * 0.4, max: 0.8, col }); } },
  text(x, y, s, col) { this.texts.push({ x, y, s, col, life: 1 }); },
  ring(x, y, r, col) { this.rings.push({ x, y, r, col, life: 0.4 }); },
  update(dt) {
    for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    for (const t of this.texts) { t.y -= 30 * dt; t.life -= dt; }
    this.texts = this.texts.filter(t => t.life > 0);
    for (const r of this.rings) r.life -= dt;
    this.rings = this.rings.filter(r => r.life > 0);
    this.shake = Math.max(0, this.shake - dt * 40);
  },
  draw(c) {
    for (const r of this.rings) { c.globalAlpha = r.life * 2; c.strokeStyle = r.col; c.lineWidth = 4; c.beginPath(); c.arc(r.x, r.y, r.r * (1.4 - r.life), 0, 7); c.stroke(); }
    c.globalAlpha = 1;
    for (const p of this.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 4, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    for (const t of this.texts) { c.globalAlpha = Math.min(1, t.life * 1.5); c.fillStyle = t.col; c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; c.strokeText(t.s, t.x, t.y); c.fillText(t.s, t.x, t.y); }
    c.globalAlpha = 1; c.textAlign = 'left';
  },
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
