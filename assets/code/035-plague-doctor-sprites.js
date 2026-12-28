/* 035-plague-doctor — GameSprites / GameFX 원본 추출 (수정 없이 복사). 상수: W,H 캔버스 크기. */
const W = 390, H = 800;
const PAL_DEFAULT = { bg: '#07060a', ink: '#eee6d0', neon: '#39ffd0', magenta: '#ff3ea5', blood: '#b3112c', bone: '#d9cfb5' };
const GameSprites = {
  palette: Object.assign({}, PAL_DEFAULT),
  hatch(c, x, y, w, h, gap, col) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = col; c.lineWidth = 1.2; c.beginPath(); for (let i = -h; i < w; i += gap) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.stroke(); c.restore(); },
  glow(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); },
  doctor(c, x, y, t, down) {
    const P = this.palette, bob = Math.sin(t * 6) * 1;
    c.save(); if (down) c.globalAlpha = 0.4;
    c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(x, y + 16, 12, 4, 0, 0, 7); c.fill();
    c.strokeStyle = P.ink; c.lineWidth = 2;
    c.fillStyle = '#1a1622'; c.beginPath(); c.moveTo(x - 10, y - 4 + bob); c.lineTo(x + 10, y - 4 + bob); c.lineTo(x + 14, y + 16); c.lineTo(x - 14, y + 16); c.closePath(); c.fill(); c.stroke();
    this.hatch(c, x - 12, y - 2 + bob, 24, 18, 3, 'rgba(238,230,208,.25)');
    c.fillStyle = '#2a2433'; c.beginPath(); c.arc(x, y - 10 + bob, 9, 0, 7); c.fill(); c.stroke();
    // 부리 가면
    c.fillStyle = P.bone; c.beginPath(); c.moveTo(x - 4, y - 10 + bob); c.quadraticCurveTo(x, y + 2 + bob, x + 4, y - 10 + bob); c.lineTo(x + 14, y - 6 + bob); c.quadraticCurveTo(x + 6, y - 4 + bob, x, y - 5 + bob); c.quadraticCurveTo(x - 6, y - 4 + bob, x - 14, y - 6 + bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = P.neon; c.fillRect(x - 6, y - 13 + bob, 3, 2); c.fillRect(x + 3, y - 13 + bob, 3, 2);
    c.restore();
  },
  enemy(c, type, x, y, t, flash) {
    const P = this.palette, s = Math.sin(t * 9);
    c.save(); c.lineWidth = 2; c.strokeStyle = P.ink;
    if (type === 'rat') {
      c.fillStyle = flash ? '#fff' : '#3b3440'; c.beginPath(); c.ellipse(x, y + s * 0.5, 10, 6, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.arc(x + 9, y - 1, 4, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = P.magenta; c.beginPath(); c.moveTo(x - 9, y); c.quadraticCurveTo(x - 20, y - 6 + s * 2, x - 16, y - 12); c.stroke();
      c.fillStyle = P.magenta; c.fillRect(x + 10, y - 2, 2, 2);
    } else if (type === 'ghoul' || type === 'bloat') {
      const k = type === 'bloat' ? 1.3 : 1;
      c.fillStyle = flash ? '#fff' : (type === 'bloat' ? '#6f5a3a' : '#4d4456'); c.beginPath(); c.roundRect(x - 11 * k, y - 12 * k, 22 * k, 24 * k, 8 * k); c.fill(); c.stroke();
      this.hatch(c, x - 11 * k, y - 12 * k, 22 * k, 24 * k, 4, 'rgba(238,230,208,.3)');
      c.fillStyle = P.blood; c.beginPath(); c.arc(x - 4 * k, y - 4 * k, 2.5 * k, 0, 7); c.arc(x + 4 * k, y - 4 * k, 2.5 * k, 0, 7); c.fill();
      c.fillStyle = P.neon; c.globalAlpha = 0.55; c.beginPath(); c.arc(x, y + 4 * k, 6 * k + s * 0.6, 0, 7); c.fill(); c.globalAlpha = 1;
    } else {
      const k = type === 'gravedigger' ? 1.7 : (type === 'bellringer' ? 1.5 : 1.4);
      c.fillStyle = '#1a1622'; c.beginPath(); c.roundRect(x - 13 * k, y - 16 * k, 26 * k, 30 * k, 6 * k); c.fill(); c.stroke();
      this.hatch(c, x - 13 * k, y - 16 * k, 26 * k, 30 * k, 4, 'rgba(238,230,208,.25)');
      c.fillStyle = P.bone; c.beginPath(); c.moveTo(x - 8 * k, y - 16 * k); c.lineTo(x, y - 26 * k); c.lineTo(x + 8 * k, y - 16 * k); c.fill(); c.stroke();
      c.fillStyle = P.magenta; c.shadowColor = P.magenta; c.shadowBlur = 12; c.beginPath(); c.arc(x - 4 * k, y - 6 * k, 2.5 * k, 0, 7); c.arc(x + 4 * k, y - 6 * k, 2.5 * k, 0, 7); c.fill(); c.shadowBlur = 0;
    }
    c.restore();
  },
  orb(c, x, y, t, back) {
    const P = this.palette; c.save(); this.glow(c, x, y, 16, 'rgba(57,255,208,.35)');
    c.fillStyle = back ? '#fff' : P.neon; c.strokeStyle = P.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = P.neon; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 9 + Math.sin(t * 10) * 1, 0, 7); c.stroke();
    c.restore();
  },
  wallWave(c, x, y, r, t) { c.save(); c.strokeStyle = this.palette.neon; c.lineWidth = 2; c.globalAlpha = 0.5; c.setLineDash([4, 6]); c.beginPath(); c.arc(x, y, r + Math.sin(t * 8) * 2, 0, 7); c.stroke(); c.restore(); },
  plagueStreet(c, t) { /* reserved */ },
};

// ---------- GameFX ----------
const GameFX = {
  parts: [], texts: [], rings: [], shake: 0,
  burst(x, y, col, n) { n = n || 8; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 140; this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.4 + Math.random() * 0.4, max: 0.8, col }); } },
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
    for (const r of this.rings) { c.globalAlpha = r.life * 2; c.strokeStyle = r.col; c.lineWidth = 2; c.beginPath(); c.arc(r.x, r.y, r.r * (1.4 - r.life), 0, 7); c.stroke(); }
    c.globalAlpha = 1;
    for (const p of this.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    for (const t of this.texts) { c.globalAlpha = Math.min(1, t.life * 1.5); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y); }
    c.globalAlpha = 1; c.textAlign = 'left';
  },
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
