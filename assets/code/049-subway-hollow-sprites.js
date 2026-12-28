/* 049-subway-hollow-ultra.html : GameSprites + GameFX, copied from the original game. Standalone: only the constants it reads are added above. */
const W = 390, H = 800;
const G = { t: 0, parts: [], flash: 0, ripple: 0, aimA: 0.6, god: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const GROUND = 560;
const overrides = {};
const GameSprites = {
  tunnel(c, cam, t, pal){
    if (overrides.tunnel) return overrides.tunnel(c, cam, t, pal);
    const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0, pal.c0); g.addColorStop(1, pal.c1);
    c.fillStyle = g; c.fillRect(0,0,W,H);
    // ceiling arch and wall tiles scroll with camera (parallax)
    const off = -(cam*0.6) % 40;
    c.strokeStyle = pal.tile; c.lineWidth = 1;
    for (let x = off - 40; x < W + 40; x += 40){ c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 20, 120); c.lineTo(x+20,GROUND); c.stroke(); }
    c.fillStyle = pal.rail; c.fillRect(0, GROUND, W, 6);
    c.fillStyle = pal.floor; c.fillRect(0, GROUND+6, W, H-GROUND);
    for (let x = -((cam) % 36); x < W; x += 36){ c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x, GROUND+6, 2, H-GROUND); }
    // wet reflections
    c.fillStyle = 'rgba(160,210,190,0.06)'; for (let i=0;i<8;i++){ c.fillRect((i*71 + t*10)%W, GROUND+20 + (i%3)*30, 40, 2); }
    // noise scanlines
    c.fillStyle = 'rgba(0,0,0,0.18)'; for (let y=0;y<H;y+=3) c.fillRect(0,y,W,1);
  },
  lamp(c, x, y, flick){
    if (overrides.lamp) return overrides.lamp(c, x, y, flick);
    c.fillStyle = flick ? '#fff6c8' : '#6a6a4a'; c.fillRect(x-14, y, 28, 4);
    c.fillStyle = '#2a2a2a'; c.fillRect(x-16, y-4, 32, 4);
  },
  monster(c, x, y, state, t, scale){
    if (overrides.monster) return overrides.monster(c, x, y, state, t, scale);
    c.save(); c.translate(x, y); c.scale(scale||1, scale||1);
    const sway = Math.sin(t*(state==='stun'?0:8))*(state==='chase'?3:1);
    c.fillStyle = state === 'stun' ? '#4a5a52' : '#0b0f0e';
    c.beginPath(); c.moveTo(-10,0); c.lineTo(-14+sway,-60); c.lineTo(-6,-92); c.lineTo(6,-92); c.lineTo(14+sway,-60); c.lineTo(10,0); c.closePath(); c.fill();
    c.fillStyle = '#d9ffe8'; c.beginPath(); c.arc(-3,-78,2,0,Math.PI*2); c.arc(4,-78,2,0,Math.PI*2); c.fill();
    c.strokeStyle = 'rgba(160,220,200,0.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-8,-40); c.lineTo(-24, -20 + sway); c.moveTo(8,-40); c.lineTo(24, -20 - sway); c.stroke();
    c.restore();
  },
  player(c, x, y, moving, hurt, hidden){
    if (overrides.player) return overrides.player(c, x, y, moving, hurt, hidden);
    c.save(); c.translate(x, y);
    c.globalAlpha = hidden ? 0.6 : 1;
    c.fillStyle = hurt ? '#d05050' : '#7aa8ff'; c.fillRect(-7,-38,14,22);
    c.fillStyle = '#e7d3b0'; c.beginPath(); c.arc(0,-46,7,0,Math.PI*2); c.fill();
    c.fillStyle = '#25324a'; c.fillRect(-7,-54,14,5);
    c.fillStyle = '#20202a'; c.fillRect(-6,-16, 5, 16 + (moving ? Math.sin(G.t*16)*3 : 0)); c.fillRect(1,-16, 5, 16 - (moving ? Math.sin(G.t*16)*3 : 0));
    c.restore();
  },
  pickup(c, x, y, kind){
    if (overrides.pickup) return overrides.pickup(c, x, y, kind);
    c.fillStyle = kind === 'batt' ? '#9fe8c0' : '#ffd98a';
    c.fillRect(x-6, y-10, 12, 16); c.fillStyle = '#0b0f0e'; c.fillRect(x-3,y-13,6,3);
  },
  dark(dc, px, py, torchOn, torchR, lamps, t){
    dc.globalCompositeOperation = 'source-over';
    dc.fillStyle = 'rgba(0,0,0,0.9)'; dc.fillRect(0,0,W,H);
    dc.globalCompositeOperation = 'destination-out';
    for (const l of lamps){ const g = dc.createRadialGradient(l.x, 80, 4, l.x, 80, 120); g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(1,'rgba(0,0,0,0)'); dc.fillStyle = g; dc.beginPath(); dc.arc(l.x, 80, 120, 0, Math.PI*2); dc.fill(); }
    const g2 = dc.createRadialGradient(px, py-30, 10, px, py-30, 40);
    g2.addColorStop(0,'rgba(0,0,0,0.6)'); g2.addColorStop(1,'rgba(0,0,0,0)'); dc.fillStyle = g2; dc.beginPath(); dc.arc(px, py-30, 40, 0, Math.PI*2); dc.fill();
    if (torchOn){ const g = dc.createRadialGradient(px+ (G.face||1)*30, py-30, 8, px+(G.face||1)*30, py-30, torchR); g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(0.7,'rgba(0,0,0,0.8)'); g.addColorStop(1,'rgba(0,0,0,0)'); dc.fillStyle = g; dc.beginPath(); dc.arc(px+(G.face||1)*30, py-30, torchR, 0, Math.PI*2); dc.fill(); }
    dc.globalCompositeOperation = 'source-over';
  },
  burst(c, x, y, text){ c.save(); c.fillStyle = '#9fe8c0'; c.font = 'bold 18px system-ui'; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 6; c.fillText(text, x, y); c.restore(); }
};
const GameFX = {
  burst(x, y, n, col){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-80,80), vy: rnd(-120,20), life: rnd(0.3,0.7), max:0.7, col}); },
  update(dt){ for (const p of G.parts){ p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 200*dt; } G.parts = G.parts.filter(p => p.life > 0); },
  draw(c){ for (const p of G.parts){ c.globalAlpha = Math.max(0, p.life/p.max); c.fillStyle = p.col; c.fillRect(p.x, p.y, 3, 3); } c.globalAlpha = 1; },
  post(c){
    const v = c.createRadialGradient(W/2,H/2,140,W/2,H/2,460); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.7)');
    c.fillStyle = v; c.fillRect(0,0,W,H);
    if (G.flash > 0){ c.fillStyle = 'rgba(180,20,30,' + Math.min(0.5, G.flash) + ')'; c.fillRect(0,0,W,H); }
  }
};


window.GameSprites = GameSprites;
window.GameFX = GameFX;
