/* 046-desert-sniper-ultra.html : GameSprites + GameFX, copied from the original game. Standalone: only the constants it reads are added above. */
const W = 390, H = 800;
const G = { t: 0, parts: [], flash: 0, ripple: 0, aimA: 0.6, god: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const overrides = {};
const GameSprites = {
  bg(c, t, pal){
    const g = c.createLinearGradient(0,0,0,H);
    g.addColorStop(0, pal.sky0); g.addColorStop(0.55, pal.sky1); g.addColorStop(0.56, pal.sand0); g.addColorStop(1, pal.sand1);
    c.fillStyle = g; c.fillRect(0,0,W,H);
    c.fillStyle = pal.sun; c.globalAlpha = 0.9; c.beginPath(); c.arc(300,120,46,0,Math.PI*2); c.fill(); c.globalAlpha = 1;
    c.fillStyle = pal.mesa;
    for (const [x,w,h] of [[-20,120,110],[90,150,80],[250,180,140]]) {
      c.beginPath(); c.moveTo(x,420); c.lineTo(x+18,420-h); c.lineTo(x+w-18,420-h); c.lineTo(x+w,420); c.fill();
    }
    c.fillStyle = pal.sand0; c.beginPath(); c.moveTo(0,470);
    for (let x=0;x<=W;x+=12) c.lineTo(x, 470 + Math.sin(x*0.02+1)*16);
    c.lineTo(W,800); c.lineTo(0,800); c.fill();
    c.strokeStyle = 'rgba(255,240,200,0.22)'; c.lineWidth = 2;
    for (let i=0;i<6;i++){ const y = 250+i*60; const x = ((t*40 + i*97) % (W+120)) - 60; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y+3); c.stroke(); }
  },
  rock(c, x, y, w, col){
    c.fillStyle = col; c.beginPath(); c.ellipse(x,y,w,w*0.6,0,Math.PI,0); c.lineTo(x+w,y); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x-w,y,2*w,4);
  },
  cactus(c, x, y, s, col){
    c.fillStyle = col;
    c.fillRect(x-4*s,y-40*s,8*s,40*s); c.fillRect(x-14*s,y-26*s,10*s,6*s); c.fillRect(x-14*s,y-34*s,6*s,12*s);
    c.fillRect(x+4*s,y-30*s,10*s,6*s); c.fillRect(x+8*s,y-40*s,6*s,14*s);
  },
  bandit(c, x, y, r, hit, dead){
    if (overrides.bandit) return overrides.bandit(c,x,y,r,hit);
    if (r <= 0) return;
    c.save(); c.beginPath(); c.rect(0,0,W,y+8); c.clip();
    c.translate(x, y + (1-r)*34); c.globalAlpha = dead ? Math.max(0.2, r) : 1;
    c.fillStyle = hit ? '#fff3dc' : '#7a3b1e';
    c.fillRect(-12,-30,24,30);
    c.fillStyle = hit ? '#fff' : '#b5562a';
    for (let i=-10;i<10;i+=5) c.fillRect(i,-26,2,26);
    c.fillStyle = hit ? '#fff' : '#d9a679'; c.beginPath(); c.arc(0,-38,8,0,Math.PI*2); c.fill();
    c.fillStyle = '#2a1608'; c.fillRect(-2,-40,2,2); c.fillRect(2,-40,2,2);
    c.fillStyle = '#3a2414'; c.beginPath(); c.ellipse(0,-44,17,4,0,0,Math.PI*2); c.fill(); c.fillRect(-7,-54,14,10);
    c.fillStyle = '#8a3a1e'; c.fillRect(-7,-47,14,3);
    c.strokeStyle = '#2a1608'; c.lineWidth = 3; c.beginPath(); c.moveTo(4,-26); c.lineTo(24,-30); c.stroke();
    c.restore();
  },
  boss(c, x, y, r, t, name){
    if (overrides.boss) return overrides.boss(c,x,y,r,t,name);
    if (r <= 0) return;
    c.save(); c.beginPath(); c.rect(0,0,W,y+12); c.clip();
    c.translate(x, y + (1-r)*60);
    c.fillStyle = '#1d1414'; c.beginPath(); c.moveTo(-30,0); c.lineTo(-22,-70); c.lineTo(22,-70); c.lineTo(30,0); c.fill();
    c.fillStyle = '#5a1c14'; c.fillRect(-20,-40,40,6);
    c.fillStyle = '#c9a07a'; c.beginPath(); c.arc(0,-80,13,0,Math.PI*2); c.fill();
    c.fillStyle = '#331f12'; c.beginPath(); c.ellipse(0,-90,28,6,0,0,Math.PI*2); c.fill(); c.fillRect(-14,-108,28,14);
    c.fillStyle = '#c43a22'; c.fillRect(-13,-84,26,6);
    c.fillStyle = '#ffd58a'; c.font = 'bold 11px system-ui'; c.textAlign = 'center'; c.fillText(name, 0, -116);
    c.restore();
  },
  reticle(c, x, y, breath){
    const col = breath ? '#ff7a3a' : '#fff3c4';
    c.strokeStyle = col; c.lineWidth = 1.5;
    c.beginPath(); c.arc(x,y,breath?9:14,0,Math.PI*2); c.stroke();
    c.beginPath(); c.moveTo(x-22,y); c.lineTo(x-8,y); c.moveTo(x+8,y); c.lineTo(x+22,y);
    c.moveTo(x,y-22); c.lineTo(x,y-8); c.moveTo(x,y+8); c.lineTo(x,y+22); c.stroke();
  }
};

/* ---------- FX ---------- */
const noiseCv = document.createElement('canvas'); noiseCv.width = noiseCv.height = 128;
(function(){ const n = noiseCv.getContext('2d'); const im = n.createImageData(128,128);
  for (let i=0;i<im.data.length;i+=4){ const v = Math.random()*255|0; im.data[i]=v; im.data[i+1]=v; im.data[i+2]=v; im.data[i+3]=255; }
  n.putImageData(im,0,0); })();
const GameFX = {
  burst(x,y,n,col,sp){ for (let i=0;i<n;i++) G.parts.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp,sp*0.4),life:rnd(0.3,0.7),max:0.7,col}); },
  update(dt){ for (const p of G.parts){ p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 80*dt; } G.parts = G.parts.filter(p => p.life > 0); },
  draw(c){ for (const p of G.parts){ c.globalAlpha = Math.max(0,p.life/p.max); c.fillStyle = p.col; c.fillRect(p.x,p.y,3,3); } c.globalAlpha = 1; },
  post(c){
    const v = c.createRadialGradient(W/2,H/2,140,W/2,H/2,460);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(20,8,0,0.6)');
    c.fillStyle = v; c.fillRect(0,0,W,H);
    c.globalAlpha = 0.13; c.fillStyle = c.createPattern(noiseCv,'repeat'); c.fillRect(0,0,W,H); c.globalAlpha = 1;
    c.fillStyle = 'rgba(112,66,20,0.12)'; c.fillRect(0,0,W,H);
    if (G.flash > 0){ c.fillStyle = 'rgba(200,30,20,' + Math.min(0.4,G.flash) + ')'; c.fillRect(0,0,W,H); }
  }
};


window.GameSprites = GameSprites;
window.GameFX = GameFX;
