/* 031-tower-tag — GameSprites / GameFX 원본 추출 (수정 없이 복사). 상수: W,H 캔버스 크기. */
const W = 390, H = 800;
const PAL_DEFAULT = { heroCloak:'#e0657a', allyCloak:'#5fb0e6', skin:'#ffdcc0', ink:'#3b2f4a', gold:'#f4c15a', tree:'#9fd5a0', pathEdge:'#b8906a', path:'#f7e6bf', castle:'#e4d6ee' };
const GameSprites = {
  palette: Object.assign({}, PAL_DEFAULT),
  shadow(c, x, y, r) { c.fillStyle = 'rgba(70,50,90,.22)'; c.beginPath(); c.ellipse(x, y, r, r * 0.4, 0, 0, Math.PI * 2); c.fill(); },
  knight(c, x, y, t, down, cloak) {
    const P = this.palette, bob = Math.sin(t * 8) * 1.5;
    c.save(); if (down) c.globalAlpha = 0.45;
    this.shadow(c, x, y + 16, 11);
    c.strokeStyle = P.ink; c.lineWidth = 2; c.lineJoin = 'round';
    c.fillStyle = cloak || P.heroCloak;
    c.beginPath(); c.moveTo(x - 9, y - 2 + bob); c.lineTo(x + 9, y - 2 + bob); c.lineTo(x + 13, y + 14); c.quadraticCurveTo(x, y + 18, x - 13, y + 14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x - 3, y + 3 + bob, 3, 6, 0, 0, 7); c.fill();
    c.fillStyle = P.skin; c.beginPath(); c.arc(x, y - 8 + bob, 8, 0, 7); c.fill(); c.stroke();
    c.fillStyle = P.gold; c.beginPath(); c.arc(x, y - 11 + bob, 8.5, Math.PI, 0); c.fill(); c.stroke();
    c.fillStyle = '#e0657a'; c.beginPath(); c.moveTo(x, y - 20 + bob); c.quadraticCurveTo(x + 9, y - 22 + bob, x + 4, y - 14 + bob); c.fill();
    c.fillStyle = P.ink; c.fillRect(x - 4, y - 8 + bob, 2, 2); c.fillRect(x + 2, y - 8 + bob, 2, 2);
    c.strokeStyle = '#eef3ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 8, y + 3 + bob); c.lineTo(x + 19, y - 9 + Math.sin(t * 6) * 2); c.stroke();
    c.strokeStyle = P.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 6, y + 2 + bob); c.lineTo(x + 10, y + 5 + bob); c.stroke();
    c.restore();
  },
  archer(c, x, y, t, down, cloak) {
    const P = this.palette, bob = Math.sin(t * 8 + 1) * 1.5;
    c.save(); if (down) c.globalAlpha = 0.45;
    this.shadow(c, x, y + 16, 10);
    c.strokeStyle = P.ink; c.lineWidth = 2;
    c.fillStyle = cloak || P.allyCloak;
    c.beginPath(); c.moveTo(x - 8, y - 2 + bob); c.lineTo(x + 8, y - 2 + bob); c.lineTo(x + 11, y + 14); c.lineTo(x - 11, y + 14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffe3c8'; c.beginPath(); c.arc(x, y - 8 + bob, 7.5, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#6aa86a'; c.beginPath(); c.arc(x, y - 11 + bob, 7.8, Math.PI, 0); c.fill(); c.stroke();
    c.fillStyle = P.ink; c.fillRect(x - 4, y - 8 + bob, 2, 2); c.fillRect(x + 2, y - 8 + bob, 2, 2);
    c.strokeStyle = '#7a4b2a'; c.lineWidth = 2.5; c.beginPath(); c.arc(x - 14, y + 2 + bob, 10, -1.2, 1.2); c.stroke();
    c.strokeStyle = '#f4f1e6'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 14 + Math.cos(-1.2) * 10, y + 2 + bob + Math.sin(-1.2) * 10); c.lineTo(x - 14 + Math.cos(1.2) * 10, y + 2 + bob + Math.sin(1.2) * 10); c.stroke();
    c.restore();
  },
  enemy(c, type, x, y, t, flash) {
    const P = this.palette, s = Math.sin(t * 6);
    c.save(); c.strokeStyle = P.ink; c.lineWidth = 2; c.lineJoin = 'round';
    if (flash > 0) c.globalAlpha = 0.7;
    if (type === 'goblin') {
      this.shadow(c, x, y + 9, 9);
      c.fillStyle = '#9bd77a'; c.beginPath(); c.ellipse(x, y + s * 0.8, 9, 8, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 7, y - 3); c.lineTo(x - 13, y - 8); c.lineTo(x - 6, y - 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + 7, y - 3); c.lineTo(x + 13, y - 8); c.lineTo(x + 6, y - 7); c.fill(); c.stroke();
      c.fillStyle = '#7a4b2a'; c.beginPath(); c.arc(x + 9, y - 4, 2.5, 0, 7); c.fill();
      c.fillStyle = P.ink; c.fillRect(x - 4, y - 2, 2, 3); c.fillRect(x + 2, y - 2, 2, 3);
    } else if (type === 'wolf') {
      this.shadow(c, x, y + 10, 12);
      c.fillStyle = '#b9b0c9'; c.beginPath(); c.ellipse(x, y + s * 0.6, 12, 8, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + 10, y); c.lineTo(x + 18, y + 2); c.lineTo(x + 10, y + 4); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x - 7, y - 13); c.lineTo(x - 1, y - 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 12, y + 2); c.quadraticCurveTo(x - 22, y - 6 + s * 2, x - 18, y - 10); c.stroke();
      c.fillStyle = P.ink; c.fillRect(x + 6, y - 2, 2, 2);
    } else if (type === 'armor') {
      this.shadow(c, x, y + 12, 12);
      c.fillStyle = '#c9c3d9'; c.beginPath(); c.roundRect(x - 11, y - 12, 22, 24, 6); c.fill(); c.stroke();
      c.fillStyle = '#8c7fa8'; c.beginPath(); c.roundRect(x - 6, y - 4, 12, 10, 3); c.fill();
      c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - 8, y - 10, 4, 14);
      c.fillStyle = P.gold; c.fillRect(x - 2, y - 14, 4, 4);
    } else if (type === 'bear') {
      this.shadow(c, x, y + 22, 24);
      c.fillStyle = '#9a6a45';
      c.beginPath(); c.arc(x - 14, y - 16, 7, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.arc(x + 14, y - 16, 7, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(x, y, 22, 20 + s * 0.8, 0, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#e8c49a'; c.beginPath(); c.ellipse(x, y + 8, 10, 7, 0, 0, 7); c.fill();
      c.fillStyle = P.ink; c.fillRect(x - 9, y - 6, 4, 4); c.fillRect(x + 5, y - 6, 4, 4);
      c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x, y + 4, 2.5, 0, 7); c.fill();
    } else if (type === 'queen') {
      this.shadow(c, x, y + 22, 20);
      c.fillStyle = '#a9dcf5'; c.beginPath(); c.moveTo(x - 18, y + 22); c.lineTo(x - 8, y - 12); c.lineTo(x + 8, y - 12); c.lineTo(x + 18, y + 22); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffe2d0'; c.beginPath(); c.arc(x, y - 16, 9, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#7fc3ef'; c.beginPath(); c.moveTo(x - 9, y - 22); c.lineTo(x - 5, y - 30); c.lineTo(x, y - 23); c.lineTo(x + 5, y - 30); c.lineTo(x + 9, y - 22); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x + s * 2, y - 2 - s * 3, 3, 0, 7); c.fill();
    } else if (type === 'dragon') {
      this.shadow(c, x, y + 24, 24);
      c.fillStyle = 'rgba(120,80,190,.85)';
      c.beginPath(); c.moveTo(x - 6, y - 4); c.lineTo(x - 34, y - 26 + s * 4); c.lineTo(x - 24, y + 4); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + 6, y - 4); c.lineTo(x + 34, y - 26 - s * 4); c.lineTo(x + 24, y + 4); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#5b3d85'; c.beginPath(); c.ellipse(x, y, 20, 18, 0, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(x - 7, y - 4, 3, 0, 7); c.arc(x + 7, y - 4, 3, 0, 7); c.fill();
      c.fillStyle = 'rgba(200,160,255,.6)'; c.beginPath(); c.arc(x, y + 2, 12 + s, 0, 7); c.fill();
    }
    c.restore();
  },
  tower(c, x, y, t, lv) {
    this.shadow(c, x, y + 14, 12);
    c.strokeStyle = this.palette.ink; c.lineWidth = 2;
    c.fillStyle = '#cdbfae'; c.beginPath(); c.roundRect(x - 11, y - 6, 22, 22, 4); c.fill(); c.stroke();
    c.fillStyle = '#b07a4c'; c.beginPath(); c.roundRect(x - 14, y - 12, 28, 8, 3); c.fill(); c.stroke();
    c.fillStyle = '#7a4b2a'; c.fillRect(x - 2, y - 20, 4, 10);
    c.fillStyle = 'rgba(255,220,120,.9)'; c.beginPath(); c.arc(x, y - 22, 3 + Math.sin(t * 5) * 0.8 + lv * 0.4, 0, 7); c.fill();
  },
  castle(c, x, y, t, hpFrac, shake) {
    const P = this.palette;
    c.save(); c.translate(x, y);
    this.shadow(c, 0, 26, 40);
    c.strokeStyle = P.ink; c.lineWidth = 2.5;
    c.fillStyle = P.castle; c.beginPath(); c.roundRect(-34, -16, 68, 40, 6); c.fill(); c.stroke();
    c.fillStyle = '#b9a8cc';
    for (const bx of [-38, 22]) { c.beginPath(); c.roundRect(bx, -26, 16, 50, 4); c.fill(); c.stroke(); }
    c.fillStyle = '#7a4b2a'; c.beginPath(); c.roundRect(-9, 4, 18, 20, 8); c.fill(); c.stroke();
    c.fillStyle = '#e0657a'; c.beginPath(); c.moveTo(0, -16); c.lineTo(0, -38); c.lineTo(16, -32); c.lineTo(0, -26); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-26, -8, 8, 16);
    if (hpFrac < 0.4) { c.strokeStyle = '#7a4b6a'; c.beginPath(); c.moveTo(-10, -10); c.lineTo(-2, 0); c.lineTo(-8, 6); c.stroke(); }
    c.restore();
  },
  tree(c, x, y, r, col) {
    c.fillStyle = 'rgba(70,50,90,.15)'; c.beginPath(); c.ellipse(x, y + r * 0.9, r * 0.9, r * 0.35, 0, 0, 7); c.fill();
    c.fillStyle = '#c9a27a'; c.fillRect(x - 2, y, 4, r * 0.8);
    c.strokeStyle = this.palette.ink; c.lineWidth = 1.5;
    c.fillStyle = col || this.palette.tree; c.beginPath(); c.arc(x, y - r * 0.2, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(i * 2) * r * 0.5, y - r * 0.2 + Math.sin(i * 2) * r * 0.5, 1.8, 0, 7); c.fill(); }
  },
};

// ---------- GameFX ----------
const GameFX = {
  parts: [], texts: [], arrows: [], rings: [], shake: 0,
  burst(x, y, col, n) { n = n || 8; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 120; this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0.5 + Math.random() * 0.4, max: 0.9, col }); } },
  text(x, y, s, col) { this.texts.push({ x, y, s, col, life: 1 }); },
  arrow(x1, y1, x2, y2) { this.arrows.push({ x1, y1, x2, y2, life: 0.18 }); },
  ring(x, y, r, col) { this.rings.push({ x, y, r, col, life: 0.5 }); },
  update(dt) {
    for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; p.life -= dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    for (const t of this.texts) { t.y -= 30 * dt; t.life -= dt; }
    this.texts = this.texts.filter(t => t.life > 0);
    for (const a of this.arrows) a.life -= dt;
    this.arrows = this.arrows.filter(a => a.life > 0);
    for (const r of this.rings) { r.life -= dt; }
    this.rings = this.rings.filter(r => r.life > 0);
    this.shake = Math.max(0, this.shake - dt * 40);
  },
  draw(c) {
    for (const r of this.rings) { c.globalAlpha = r.life * 1.6; c.strokeStyle = r.col; c.lineWidth = 3; c.beginPath(); c.arc(r.x, r.y, r.r * (1.5 - r.life), 0, 7); c.stroke(); }
    c.globalAlpha = 1;
    for (const a of this.arrows) { c.globalAlpha = Math.min(1, a.life * 6); c.strokeStyle = '#fff6d0'; c.lineWidth = 2; c.beginPath(); c.moveTo(a.x1, a.y1); c.lineTo(a.x2, a.y2); c.stroke(); }
    for (const p of this.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    for (const t of this.texts) { c.globalAlpha = Math.min(1, t.life * 1.5); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y); }
    c.globalAlpha = 1; c.textAlign = 'left';
  },
};
window.GameSprites = GameSprites;
window.GameFX = GameFX;
