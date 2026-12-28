/* 048-kaiju-hunter-ultra.html : GameSprites + GameFX, copied from the original game. Standalone: only the constants it reads are added above. */
const W = 390, H = 800;
const G = { t: 0, parts: [], flash: 0, ripple: 0, aimA: 0.6, god: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const GROUND = 660;
const overrides = {};
const GameSprites = {
  city(c, t, pal){
    if (overrides.city) return overrides.city(c, t, pal);
    const g = c.createLinearGradient(0,0,0,GROUND);
    g.addColorStop(0, pal.s0); g.addColorStop(1, pal.s1);
    c.fillStyle = g; c.fillRect(0,0,W,GROUND);
    c.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y=0; y<GROUND; y+=6) c.fillRect(0, y, W, 2);
    c.fillStyle = pal.b1;
    for (let i=0;i<9;i++){ const x = i*46-10, h = 150 + (i*53)%170; c.fillRect(x, GROUND-h, 40, h); }
    c.fillStyle = pal.b2;
    for (let i=0;i<7;i++){ const x = i*62+20, h = 240 + (i*37)%120; c.fillRect(x, GROUND-h, 52, h);
      c.fillStyle = pal.win; for (let wy=GROUND-h+12; wy<GROUND-20; wy+=18) for (let wx=x+8; wx<x+46; wx+=14) if (((wx+wy)|0)%3) c.fillRect(wx, wy, 6, 8);
      c.fillStyle = pal.b2; }
    c.fillStyle = pal.road; c.fillRect(0, GROUND, W, H-GROUND);
    c.fillStyle = '#f2e6c0'; for (let x=((-t*160)%60); x<W; x+=60) c.fillRect(x, GROUND+46, 30, 4);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, GROUND-2, W, 4);
    // halftone dots
    c.fillStyle = 'rgba(0,0,0,0.12)'; for (let y=0;y<GROUND;y+=8) for (let x=(y/8%2)*4;x<W;x+=8) c.fillRect(x,y,2,2);
  },
  kaiju(c, x, y, sc, phase, hit, name, open, col){
    if (overrides.kaiju) return overrides.kaiju(c, x, y, sc, phase, hit, name, open, col);
    c.save(); c.translate(x, y); c.scale(sc, sc);
    const bob = Math.sin(G.t*2)*3;
    c.fillStyle = hit ? '#fff' : col;
    c.strokeStyle = '#000'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-70,70+bob); c.lineTo(-56,-40); c.lineTo(-24,-88); c.lineTo(24,-88); c.lineTo(56,-40); c.lineTo(70,70+bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = hit ? '#fff' : shade(col, -35);
    c.beginPath(); c.moveTo(-40,-60); c.lineTo(0,-10); c.lineTo(40,-60); c.lineTo(20,40); c.lineTo(-20,40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff';
    c.beginPath(); c.moveTo(-18,-100); c.lineTo(-8,-120); c.lineTo(0,-98); c.lineTo(8,-120); c.lineTo(18,-100); c.lineTo(10,-88); c.lineTo(-10,-88); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffe36b'; c.beginPath(); c.arc(-12,-72,5,0,Math.PI*2); c.arc(12,-72,5,0,Math.PI*2); c.fill();
    c.fillStyle = open ? '#ff3a2a' : '#5a0e0a';
    c.beginPath(); c.arc(0,-6,open?16:12,0,Math.PI*2); c.fill(); c.stroke();
    if (open){ c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(0,-6,22+Math.sin(G.t*12)*3,0,Math.PI*2); c.stroke(); }
    c.restore();
    c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(x-60, y-130*sc, 120, 4);
    c.fillStyle = '#ffd23a'; c.font = 'bold 11px system-ui'; c.textAlign = 'center'; c.fillText(name, x, y-134*sc);
  },
  hunter(c, x, y, moving){
    if (overrides.hunter) return overrides.hunter(c, x, y, moving);
    c.save(); c.translate(x, y);
    c.strokeStyle = '#000'; c.lineWidth = 3; c.fillStyle = '#2f5ac0';
    c.fillRect(-9,-40,18,26); c.stroke && c.strokeRect(-9,-40,18,26);
    c.fillStyle = '#ffd3a0'; c.beginPath(); c.arc(0,-48,8,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle = '#d1312b'; c.fillRect(-9,-54,18,6);
    c.fillStyle = '#222'; c.fillRect(-9,-14, 7, 14 + (moving ? Math.sin(G.t*18)*4 : 0)); c.fillRect(2,-14, 7, 14 - (moving ? Math.sin(G.t*18)*4 : 0));
    c.restore();
  },
  missile(c, x, y){ c.fillStyle = '#ffd23a'; c.strokeStyle = '#000'; c.lineWidth = 2; c.beginPath(); c.arc(x,y,5,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,210,58,0.4)'; c.beginPath(); c.arc(x,y,10,0,Math.PI*2); c.fill(); },
  warn(c, x, w, alpha){ c.fillStyle = 'rgba(209,49,43,' + alpha + ')'; c.fillRect(x - w/2, 0, w, GROUND); c.strokeStyle = '#000'; c.lineWidth = 3; c.strokeRect(x - w/2, 0, w, GROUND); },
  burst(c, x, y, text){ c.save(); c.translate(x,y); c.fillStyle = '#ffd23a'; c.strokeStyle = '#000'; c.lineWidth = 4; c.font = 'italic bold 16px system-ui'; c.textAlign = 'center'; c.strokeText(text, 0, 0); c.fillText(text, 0, 0); c.restore(); },
  speedLines(c){ c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; for (let i=0;i<14;i++){ const a = (i/14)*Math.PI*2 + G.t*0.2; c.beginPath(); c.moveTo(195+Math.cos(a)*120, 300+Math.sin(a)*120); c.lineTo(195+Math.cos(a)*260, 300+Math.sin(a)*260); c.stroke(); } }
};
function shade(hex, amt){
  const n = parseInt(hex.slice(1), 16); let r = (n>>16)+amt, g = ((n>>8)&255)+amt, b = (n&255)+amt;
  r = clamp(r,0,255); g = clamp(g,0,255); b = clamp(b,0,255); return '#' + ((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
}
const GameFX = {
  burst(x, y, n, col, sp){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-sp,sp), vy: rnd(-sp,sp), life: rnd(0.3,0.6), max:0.6, col}); },
  update(dt){ for (const p of G.parts){ p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; } G.parts = G.parts.filter(p => p.life > 0); },
  draw(c){ for (const p of G.parts){ c.globalAlpha = Math.max(0, p.life/p.max); c.fillStyle = p.col; c.fillRect(p.x, p.y, 5, 5); } c.globalAlpha = 1; },
  post(c){
    c.fillStyle = 'rgba(255,240,200,0.04)'; c.fillRect(0,0,W,H);
    if (G.flash > 0){ c.fillStyle = 'rgba(255,255,255,' + Math.min(0.6,G.flash) + ')'; c.fillRect(0,0,W,H); }
  }
};


window.GameSprites = GameSprites;
window.GameFX = GameFX;
