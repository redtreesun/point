/* 047-pirate-cannon-ultra.html : GameSprites + GameFX, copied from the original game. Standalone: only the constants it reads are added above. */
const W = 390, H = 800;
const G = { t: 0, parts: [], flash: 0, ripple: 0, aimA: 0.6, god: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const GROUND = 600, CANNON = { x: 70, y: 590 };
const overrides = {};
const GameSprites = {
  chart(c, t, pal){
    const g = c.createLinearGradient(0,0,0,H);
    g.addColorStop(0, pal.sky0); g.addColorStop(0.5, pal.sky1); g.addColorStop(0.62, pal.sea0); g.addColorStop(1, pal.sea1);
    c.fillStyle = g; c.fillRect(0,0,W,H);
    c.strokeStyle = 'rgba(60,40,18,0.35)'; c.lineWidth = 1;
    for (let y=GROUND-120; y<H; y+=18){ c.beginPath(); for (let x=0;x<=W;x+=12){ const yy = y + Math.sin(x*0.05 + t*1.4 + y*0.1)*2; x ? c.lineTo(x,yy) : c.moveTo(x,yy); } c.stroke(); }
    c.strokeStyle = 'rgba(70,45,20,0.45)'; c.lineWidth = 1.2;
    for (let i=0;i<10;i++){ const cx = 30 + i*45, cy = 40 + (i%3)*12; c.beginPath(); c.moveTo(cx,cy); c.bezierCurveTo(cx+10,cy-14,cx+26,cy-6,cx+30,cy+4); c.stroke(); }
    c.strokeStyle = 'rgba(70,45,20,0.25)'; c.setLineDash([3,5]);
    for (let i=0;i<4;i++){ c.beginPath(); c.moveTo(0,130+i*60); c.quadraticCurveTo(195,110+i*60+Math.sin(t+i)*6,W,140+i*60); c.stroke(); }
    c.setLineDash([]);
    GameSprites.compass(c, 330, 170, 34);
  },
  compass(c, x, y, r){
    c.save(); c.translate(x,y); c.strokeStyle = 'rgba(90,55,20,0.7)'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(0,0,r,0,Math.PI*2); c.stroke(); c.beginPath(); c.arc(0,0,r*0.7,0,Math.PI*2); c.stroke();
    for (let i=0;i<8;i++){ c.rotate(Math.PI/4); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-r*(i%2?0.7:1)); c.stroke(); }
    c.fillStyle = '#7a3e1c'; c.font = 'bold 11px serif'; c.textAlign = 'center'; c.fillText('N', 0, -r-4);
    c.restore();
  },
  ship(c, x, y, w, hp, maxHp, dir, boss, sinkK){
    if (overrides.ship) return overrides.ship(c,x,y,w,hp,maxHp,dir,boss,sinkK);
    c.save(); c.translate(x, y); c.scale(dir, 1);
    c.globalAlpha = Math.max(0, 1 - sinkK); c.translate(0, sinkK*80); c.rotate(sinkK*0.6*dir);
    const h = boss ? 60 : 42;
    c.fillStyle = '#e9d6a6'; c.strokeStyle = '#2a1d10'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-w/2,-h*0.45); c.lineTo(w/2,-h*0.45); c.lineTo(w/2-10,0); c.lineTo(-w/2+12,0); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle = 'rgba(42,29,16,0.45)'; c.lineWidth = 1;
    for (let i=-w/2;i<w/2;i+=5){ c.beginPath(); c.moveTo(i,-h*0.45); c.lineTo(i-6,0); c.stroke(); } c.restore();
    c.strokeStyle = '#2a1d10'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0,-h*0.45); c.lineTo(0,-h*(boss?1.2:0.95)); c.stroke();
    c.fillStyle = 'rgba(245,235,210,0.95)';
    c.beginPath(); c.moveTo(-2,-h*0.42); c.lineTo(-w*0.35,-h*0.9); c.lineTo(-w*0.35,-h*0.42); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(2,-h*0.42); c.lineTo(w*0.3,-h*0.8); c.lineTo(w*0.3,-h*0.42); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = boss ? '#2a1d10' : '#8a2a1a';
    c.beginPath(); c.moveTo(0,-h*(boss?1.2:0.95)); c.lineTo(10,-h*(boss?1.2:0.95)+6); c.lineTo(0,-h*(boss?1.2:0.95)+12); c.fill();
    c.fillStyle = '#2a1d10'; c.fillRect(-w*0.3, -h*0.45-4, 5, 4); c.fillRect(w*0.2, -h*0.45-4, 5, 4);
    c.restore();
    const bw = w*0.8, bx = x - bw/2, by = y - h - 16;
    c.fillStyle = 'rgba(30,18,8,0.7)'; c.fillRect(bx, by, bw, 4);
    c.fillStyle = '#c63e1c'; c.fillRect(bx, by, bw*Math.max(0,hp/maxHp), 4);
  },
  player(c, hp, maxHp){
    if (overrides.player) return overrides.player(c, hp, maxHp);
    const x = CANNON.x, y = CANNON.y;
    c.save(); c.translate(x, y);
    c.fillStyle = '#c9a36a'; c.strokeStyle = '#2a1d10'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-44,-12); c.lineTo(44,-12); c.lineTo(34,6); c.lineTo(-34,6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2a1d10'; c.fillRect(-2,-62,3,50);
    c.fillStyle = 'rgba(245,235,210,0.9)'; c.beginPath(); c.moveTo(0,-58); c.lineTo(28,-44); c.lineTo(0,-30); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.fillStyle = '#2a1d10'; c.save(); c.translate(CANNON.x, CANNON.y - 10); c.rotate(-G.aimA);
    c.fillRect(0,-5,36,10); c.restore();
    c.fillStyle = '#6b4a2a'; c.beginPath(); c.arc(CANNON.x, CANNON.y-10, 8, 0, Math.PI*2); c.fill();
    c.fillStyle = '#c63e1c'; c.fillRect(CANNON.x-40, CANNON.y+12, 80*Math.max(0,hp/maxHp), 4);
  },
  ball(c, x, y, enemy){
    if (overrides.ball) return overrides.ball(c,x,y,enemy);
    c.fillStyle = enemy ? '#5a4a3a' : '#1e1408'; c.beginPath(); c.arc(x, y, enemy ? 4 : 4.5, 0, Math.PI*2); c.fill();
    c.strokeStyle = 'rgba(42,29,16,0.4)'; c.lineWidth = 1; c.beginPath(); c.arc(x,y,7,0,Math.PI*2); c.stroke();
  },
  trajectory(c, pts){
    c.setLineDash([2,4]); c.strokeStyle = 'rgba(90,40,20,0.8)'; c.lineWidth = 1.5; c.beginPath();
    pts.forEach((p,i) => i ? c.lineTo(p.x,p.y) : c.moveTo(p.x,p.y)); c.stroke(); c.setLineDash([]);
  },
  wind(c, w){
    const x = 195, y = 60, len = w * 0.6;
    c.strokeStyle = '#2a1d10'; c.lineWidth = 2; c.beginPath(); c.moveTo(x-40,y); c.lineTo(x+40,y); c.stroke();
    c.beginPath(); c.moveTo(x+40*Math.sign(len||1), y); c.lineTo(x+40*Math.sign(len||1)-6*Math.sign(len||1), y-4); c.lineTo(x+40*Math.sign(len||1)-6*Math.sign(len||1), y+4); c.fill();
    c.fillStyle = '#2a1d10'; c.font = '11px serif'; c.textAlign = 'center'; c.fillText('바람 ' + (w>0?'→ ':'← ') + Math.abs(Math.round(w)), x, y-8);
  }
};
const GameFX = {
  splash(x, y, n){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-70,70), vy: rnd(-180,-60), life: rnd(0.4,0.8), max:0.8, col:'#3a4a58'}); G.ripple = 0.4; },
  burst(x, y, n, col){ for (let i=0;i<n;i++) G.parts.push({x, y, vx: rnd(-120,120), vy: rnd(-140,40), life: rnd(0.3,0.6), max:0.6, col}); },
  update(dt){ for (const p of G.parts){ p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 300*dt; } G.parts = G.parts.filter(p => p.life > 0); if (G.ripple > 0) G.ripple -= dt; },
  draw(c){ for (const p of G.parts){ c.globalAlpha = Math.max(0, p.life/p.max); c.fillStyle = p.col; c.fillRect(p.x, p.y, 3, 3); } c.globalAlpha = 1; },
  post(c){
    const v = c.createRadialGradient(W/2,H/2,160,W/2,H/2,480);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(40,24,6,0.55)');
    c.fillStyle = v; c.fillRect(0,0,W,H);
    c.fillStyle = 'rgba(160,110,40,0.10)'; c.fillRect(0,0,W,H);
    if (G.flash > 0){ c.fillStyle = 'rgba(255,240,200,' + Math.min(0.5, G.flash) + ')'; c.fillRect(0,0,W,H); }
  }
};


window.GameSprites = GameSprites;
window.GameFX = GameFX;
