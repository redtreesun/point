/* 033-balloon-wyvern — GameSprites / GameFX 원본 추출 (수정 없이 복사). 상수: W,H 캔버스 크기. */
const W = 390, H = 800;
const PAL_DEFAULT = { sky: '#f3b27a', sky2: '#4a5d88', brass: '#d9a441', balloon: '#e8674a', cloud: '#fff1dc', ink: '#2a1d12', glow: '#ffe08a' };
const GameSprites = {
  palette: Object.assign({}, PAL_DEFAULT),
  brush(c, x, y, w, h, col, a) { c.save(); c.globalAlpha = a || 0.3; c.fillStyle = col; c.beginPath(); c.ellipse(x, y, w, h, Math.random() * 0.6 - 0.3, 0, 7); c.fill(); c.restore(); },
  balloon(c, x, y, t, hpFrac) {
    const P = this.palette, bob = Math.sin(t * 2) * 3;
    c.save(); c.translate(x, y + bob);
    // 와이번 날개
    const flap = Math.sin(t * 6) * 8;
    c.fillStyle = '#6b3d2a'; c.strokeStyle = P.ink; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-10, 6); c.quadraticCurveTo(-40, -10 + flap, -48, 8); c.quadraticCurveTo(-24, 10, -10, 14); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(10, 6); c.quadraticCurveTo(40, -10 + flap, 48, 8); c.quadraticCurveTo(24, 10, 10, 14); c.fill(); c.stroke();
    // 풍선
    const g = c.createRadialGradient(-10, -30, 6, 0, -26, 40); g.addColorStop(0, '#ffd1a8'); g.addColorStop(0.45, P.balloon); g.addColorStop(1, '#7d2a22');
    c.fillStyle = g; c.beginPath(); c.ellipse(0, -26, 34, 40, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(42,29,18,.35)'; c.lineWidth = 1.2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(i * 9, -26, 6, 38, 0, 0, 7); c.stroke(); }
    c.fillStyle = P.brass; c.strokeStyle = P.ink; c.lineWidth = 2; c.beginPath(); c.roundRect(-14, 10, 28, 12, 3); c.fill(); c.stroke();
    c.fillStyle = P.glow; c.beginPath(); c.arc(0, 16, 2.5, 0, 7); c.fill();
    // 와이번 머리
    c.fillStyle = '#8c4f36'; c.beginPath(); c.moveTo(0, -4); c.lineTo(14, -2); c.lineTo(8, 4); c.lineTo(-4, 2); c.fill(); c.stroke();
    c.fillStyle = P.glow; c.fillRect(10, -3, 2, 2);
    c.restore();
  },
  drone(c, x, y, t) {
    const P = this.palette; c.save(); c.translate(x, y); c.rotate(t * 4);
    c.fillStyle = P.brass; c.strokeStyle = P.ink; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i) * 14, Math.sin(i) * 14); c.stroke(); }
    c.fillStyle = '#5a3a20'; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
    c.restore();
  },
  gunship(c, x, y, t) {
    const P = this.palette; c.save(); c.translate(x, y);
    c.fillStyle = '#7d8aa8'; c.strokeStyle = P.ink; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 0, 24, 11, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#4a5777'; c.beginPath(); c.moveTo(-8, -8); c.lineTo(-14, -18); c.lineTo(2, -8); c.fill(); c.stroke();
    this.brush(c, 0, -2, 14, 3, '#dbe4ff', 0.5);
    c.fillStyle = P.glow; c.beginPath(); c.arc(-14 + Math.sin(t * 8) * 2, 6, 2, 0, 7); c.fill();
    c.restore();
  },
  airship(c, x, y, t, scale) {
    const P = this.palette, k = scale || 1; c.save(); c.translate(x, y); c.scale(k, k);
    const g = c.createLinearGradient(-40, -20, 40, 20); g.addColorStop(0, '#a6b4d4'); g.addColorStop(1, '#4a5777');
    c.fillStyle = g; c.strokeStyle = P.ink; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 0, 48, 20, 0, 0, 7); c.fill(); c.stroke();
    this.brush(c, -10, -8, 26, 3, '#ffffff', 0.35);
    c.fillStyle = P.brass; c.beginPath(); c.roundRect(-20, 16, 40, 10, 3); c.fill(); c.stroke();
    for (let i = -3; i <= 3; i++) { c.fillStyle = P.glow; c.beginPath(); c.arc(i * 12, 2, 2 + Math.sin(t * 6 + i) * 0.6, 0, 7); c.fill(); }
    c.restore();
  },
  eagle(c, x, y, t) {
    const P = this.palette, f = Math.sin(t * 5) * 14; c.save(); c.translate(x, y);
    c.fillStyle = '#5b5f73'; c.strokeStyle = P.ink; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-48, -14 + f, -54, 6); c.quadraticCurveTo(-26, 4, -6, 10); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(6, 0); c.quadraticCurveTo(48, -14 + f, 54, 6); c.quadraticCurveTo(26, 4, 6, 10); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0, 4, 14, 20, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = P.glow; c.beginPath(); c.arc(-4, -6, 2, 0, 7); c.arc(4, -6, 2, 0, 7); c.fill();
    c.restore();
  },
  carrier(c, x, y, t) {
    const P = this.palette; c.save(); c.translate(x, y);
    const g = c.createLinearGradient(0, -30, 0, 30); g.addColorStop(0, '#8e9ab8'); g.addColorStop(1, '#2d3652');
    c.fillStyle = g; c.strokeStyle = P.ink; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(-64, -18, 128, 36, 10); c.fill(); c.stroke();
    c.fillStyle = P.brass; c.fillRect(-50, -26, 22, 10); c.fillRect(20, -26, 22, 10);
    for (let i = -4; i <= 4; i++) { c.fillStyle = P.glow; c.globalAlpha = 0.6 + Math.sin(t * 5 + i) * 0.3; c.fillRect(i * 12 - 2, -2, 4, 4); }
    c.globalAlpha = 1; c.restore();
  },
  bullet(c, b) {
    c.save(); c.fillStyle = b.col || this.palette.glow; c.beginPath(); c.arc(b.x, b.y, b.r || 3, 0, 7); c.fill(); c.restore();
  },
  cloud(c, x, y, s) { c.save(); c.fillStyle = 'rgba(255,241,220,.55)'; c.beginPath(); c.ellipse(x, y, 40 * s, 14 * s, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + 26 * s, y - 6 * s, 26 * s, 12 * s, 0, 0, 7); c.fill(); c.restore(); },
};

// ---------- GameFX ----------
const GameFX = {
  parts: [], texts: [], rings: [], shake: 0,
  burst(x, y, col, n) { n = n || 8; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 140; this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.4 + Math.random() * 0.4, max: 0.8, col }); } },
  text(x, y, s, col) { this.texts.push({ x, y, s, col, life: 1 }); },
  ring(x, y, r, col) { this.rings.push({ x, y, r, col, life: 0.4 }); },
  update(dt) {
    for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    for (const t of this.texts) { t.y -= 30 * dt; t.life -= dt; }
    this.texts = this.texts.filter(t => t.life > 0);
    for (const r of this.rings) r.life -= dt;
    this.rings = this.rings.filter(r => r.life > 0);
    this.shake = Math.max(0, this.shake - dt * 40);
  },
  draw(c) {
    for (const r of this.rings) { c.globalAlpha = r.life * 2; c.strokeStyle = r.col; c.lineWidth = 3; c.beginPath(); c.arc(r.x, r.y, r.r * (1.4 - r.life), 0, 7); c.stroke(); }
    c.globalAlpha = 1;
    for (const p of this.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    for (const t of this.texts) { c.globalAlpha = Math.min(1, t.life * 1.5); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y); }
    c.globalAlpha = 1; c.textAlign = 'left';
  },
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
