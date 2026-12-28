/* 050-ice-fisher-ultra.html : GameSprites + GameFX, copied from the original game. Standalone: only the constants it reads are added above. */
const W = 390, H = 800;
const G = { t: 0, parts: [], flash: 0, ripple: 0, aimA: 0.6, god: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const overrides = {};
const blots = [];
(function(){ for (let i=0;i<40;i++) blots.push({ x: rnd(0,W), y: rnd(0,H), r: rnd(30,120), a: rnd(0.03,0.09), hue: rnd(190,215) }); })();
const GameSprites = {
  paper(c, t){
    if (overrides.paper) return overrides.paper(c, t);
    c.fillStyle = '#f4f7f9'; c.fillRect(0,0,W,H);
    for (const b of blots){
      const g = c.createRadialGradient(b.x, b.y, b.r*0.2, b.x, b.y, b.r);
      g.addColorStop(0, 'hsla(' + b.hue + ',40%,70%,' + b.a*1.6 + ')');
      g.addColorStop(0.7, 'hsla(' + b.hue + ',35%,75%,' + b.a + ')');
      g.addColorStop(1, 'hsla(' + b.hue + ',30%,80%,0)');
      c.fillStyle = g; c.beginPath(); c.ellipse(b.x, b.y, b.r*1.3, b.r, 0.3, 0, Math.PI*2); c.fill();
    }
  },
  ice(c, t, pal){
    if (overrides.ice) return overrides.ice(c, t, pal);
    // frozen lake wash
    const g = c.createLinearGradient(0, 300, 0, H);
    g.addColorStop(0, pal.ice0); g.addColorStop(1, pal.ice1);
    c.fillStyle = g; c.beginPath(); c.moveTo(0, 300); for (let x=0;x<=W;x+=10) c.lineTo(x, 300 + Math.sin(x*0.02 + t*0.5)*4); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5;
    for (let i=0;i<14;i++){ const x = (i*53 + 20)%W, y = 320 + (i*37)%400; c.beginPath(); c.moveTo(x,y); c.lineTo(x+18+(i%3)*6, y+ (i%2?6:-4)); c.stroke(); }
    // ink-like outlines
    c.strokeStyle = 'rgba(60,90,110,0.35)'; c.lineWidth = 1;
    for (let i=0;i<5;i++){ c.beginPath(); c.moveTo(0, 340 + i*70); c.quadraticCurveTo(195, 330 + i*70 + Math.sin(t+i)*5, W, 350 + i*70); c.stroke(); }
  },
  hole(c, x, y, r){
    c.fillStyle = 'rgba(20,60,80,0.8)'; c.beginPath(); c.ellipse(x, y, r, r*0.42, 0, 0, Math.PI*2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, r+2, r*0.44+2, 0, 0, Math.PI*2); c.stroke();
  },
  rod(c, x, y, tipX, tipY){
    c.strokeStyle = '#5a4a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(tipX, tipY); c.stroke();
    c.fillStyle = '#d55a3a'; c.beginPath(); c.arc(x, y, 6, 0, Math.PI*2); c.fill();
  },
  line(c, x0, y0, x1, y1, tension){
    c.strokeStyle = 'rgba(40,60,70,0.75)'; c.lineWidth = 1 + (tension > 80 ? 1 : 0);
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0+x1)/2, Math.max(y0,y1) + 30, x1, y1); c.stroke();
  },
  bobber(c, x, y, dip){
    c.fillStyle = '#e8453a'; c.beginPath(); c.ellipse(x, y+dip, 6, 9, 0, 0, Math.PI*2); c.fill();
    c.fillStyle = '#fff'; c.fillRect(x-6, y+dip+2, 12, 3);
  },
  fish(c, x, y, kind, a, t){
    if (overrides.fish) return overrides.fish(c, x, y, kind, a, t);
    c.save(); c.translate(x, y); c.globalAlpha = a;
    const hue = 185 + (kind*29)%120;
    c.fillStyle = 'hsla(' + hue + ',45%,45%,0.85)';
    c.beginPath(); c.ellipse(0, 0, 26, 12, 0, 0, Math.PI*2); c.fill();
    c.beginPath(); c.moveTo(-22,0); c.lineTo(-38, -10 + Math.sin(t*10)*3); c.lineTo(-38, 10 + Math.sin(t*10)*3); c.closePath(); c.fill();
    c.fillStyle = '#11202a'; c.beginPath(); c.arc(14, -3, 2, 0, Math.PI*2); c.fill();
    c.restore();
  },
  ripples(c, x, y, r){ c.strokeStyle = 'rgba(40,90,110,0.35)'; c.lineWidth = 1.2; for (let i=0;i<3;i++){ c.beginPath(); c.ellipse(x, y, r + i*10, (r+i*10)*0.35, 0, 0, Math.PI*2); c.stroke(); } },
  meter(c, x, y, w, h, val, lo, hi){
    c.fillStyle = 'rgba(30,50,60,0.15)'; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(80,190,140,0.35)'; c.fillRect(x + w*lo/100, y, w*(hi-lo)/100, h);
    c.fillStyle = val > 85 ? '#d1442f' : '#2a5f7a'; c.fillRect(x, y, w*clamp(val,0,100)/100, h);
    c.strokeStyle = '#2a5f7a'; c.strokeRect(x, y, w, h);
  },
  snow(c, t){
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i=0;i<40;i++){ const x = (i*97 + t*(20+(i%5)*6)) % W, y = (i*53 + t*40) % H; c.beginPath(); c.arc(x, y, 1 + (i%3)*0.6, 0, Math.PI*2); c.fill(); }
  }
};
const GameFX = {
  splash(x, y, n){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-60,60), vy: rnd(-140,-40), life: rnd(0.4,0.8), max:0.8, col:'rgba(60,110,130,0.9)'}); },
  burst(x, y, n, col){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-100,100), vy: rnd(-120,20), life: rnd(0.3,0.6), max:0.6, col}); },
  update(dt){ for (const p of G.parts){ p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 260*dt; } G.parts = G.parts.filter(p => p.life > 0); },
  draw(c){ for (const p of G.parts){ c.globalAlpha = Math.max(0, p.life/p.max); c.fillStyle = p.col; c.fillRect(p.x, p.y, 3, 3); } c.globalAlpha = 1; },
  post(c){
    const v = c.createRadialGradient(W/2,H/2,160,W/2,H/2,480); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(60,90,110,0.18)');
    c.fillStyle = v; c.fillRect(0,0,W,H);
    if (G.flash > 0){ c.fillStyle = 'rgba(200,40,40,' + Math.min(0.3, G.flash) + ')'; c.fillRect(0,0,W,H); }
  }
};


window.GameSprites = GameSprites;
window.GameFX = GameFX;
