/* 042-storm-chaser shared sprites + FX, extracted from the original 042-storm-chaser-ultra.html (read-only source). Constants copied from the same file. */
(function(){

const NUM='042', SLUG='storm-chaser', KEY='point.042.storm-chaser.v1';
const W=390,H=800, ROAD_L=70, ROAD_R=320, ROAD_Y=600;
const CHAPTERS=[
  {name:'끝없는 평원', sky:['#243a52','#6e8aa0'], storm:'#4b5d6d', lane:'#3c3a35'},
  {name:'폭풍 해안', sky:['#15243a','#3f5f7a'], storm:'#2d4a5e', lane:'#33383a'},
  {name:'번개 산맥', sky:['#1a1426','#4a3a58'], storm:'#3b2e44', lane:'#2e2a2a'}
];
const RELICS=[
  {id:'tire', name:'스파이크 타이어', desc:'조향 반응 +25%', apply:s=>s.steer*=1.25},
  {id:'engine', name:'과급기 엔진', desc:'부스트 게이지 +40%', apply:s=>s.boostMax*=1.4},
  {id:'shield', name:'유리 방패', desc:'충돌 내구 +1', apply:s=>{s.maxhp+=1;s.hp+=1;}},
  {id:'mag', name:'번개 피뢰침', desc:'번개 피해 -50%', apply:s=>s.lightningMul*=0.5},
  {id:'scav', name:'잔해 수집기', desc:'코인 획득 +50%', apply:s=>s.coinMul*=1.5},
  {id:'rec', name:'수리 키트', desc:'구간 종료 시 내구 +1 회복', apply:s=>s.repair+=1}
];
const HAZ={debris:'잔해', lightning:'번개', hail:'우박', tornado:'토네이도'};


// ---------- GameSprites: oil-painting storm ----------
const brushRand=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
const GameSprites={
  palette:{car:'#d8402a',paper:'#f2e7d0',dark:'#0b0d10'},
  brush(c,x,y,w,h,col,n){ c.save(); for(let i=0;i<n;i++){ c.globalAlpha=0.08+brushRand()*0.12; c.strokeStyle=col; c.lineWidth=2+brushRand()*6;
      const sx=x+brushRand()*w, sy=y+brushRand()*h; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(sx+(brushRand()-0.5)*80, sy+(brushRand()-0.5)*30, sx+(brushRand()-0.5)*120, sy+(brushRand()-0.5)*20); c.stroke(); } c.restore(); },
  sky(c,t,ch,storm){
    const C=CHAPTERS[ch]; const g=c.createLinearGradient(0,0,0,ROAD_Y); g.addColorStop(0,C.sky[0]); g.addColorStop(1,C.sky[1]); c.fillStyle=g; c.fillRect(0,0,W,ROAD_Y);
    this.brush(c,0,0,W,ROAD_Y*0.6,C.storm,60);
    c.save(); c.globalAlpha=0.15+storm*0.2; this.brush(c,0,80+Math.sin(t)*8,W,120,'#ffffff',30); c.restore();
  },
  road(c,t,ch,scroll){
    const C=CHAPTERS[ch];
    c.fillStyle=C.lane; c.beginPath(); c.moveTo(ROAD_L,ROAD_Y); c.lineTo(ROAD_R,ROAD_Y); c.lineTo(W+80,H); c.lineTo(-80,H); c.closePath(); c.fill();
    this.brush(c,0,ROAD_Y,W,H-ROAD_Y,'#000',80);
    c.strokeStyle='#e8d88a'; c.lineWidth=4;
    for(let i=0;i<8;i++){ const y=ROAD_Y+((i*90+scroll)%240)-40; if(y<ROAD_Y) continue; const lw=2+(y-ROAD_Y)/80*4; c.beginPath(); c.moveTo(W/2-lw/2,y); c.lineTo(W/2+lw/2,y+30); c.stroke(); }
    c.fillStyle='#5a6b3a'; c.fillRect(0,ROAD_Y,ROAD_L,H); c.fillRect(ROAD_R,ROAD_Y,W,H);
  },
  car(c,t,x,boost,hpRatio){
    const y=H-130;
    c.save(); c.translate(x,y);
    c.fillStyle=this.palette.car; c.strokeStyle='#000'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-30,-40,60,80,12); c.fill(); c.stroke();
    this.brush(c,-30,-40,60,80,'#fff',14);
    c.fillStyle='#1a2330'; c.fillRect(-22,-28,44,22); c.strokeRect(-22,-28,44,22);
    c.fillStyle='#ff4d2a'; c.fillRect(-26,36,12,6); c.fillRect(14,36,12,6);
    if(boost>0){ c.fillStyle='rgba(255,180,60,'+(0.4+boost*0.4)+')'; c.beginPath(); c.moveTo(-14,40); c.lineTo(0,40+30+boost*40); c.lineTo(14,40); c.fill(); }
    if(hpRatio<0.5){ c.strokeStyle='#fff'; c.beginPath(); c.moveTo(-8,-30); c.lineTo(4,-10); c.lineTo(-4,6); c.stroke(); }
    c.restore();
  },
  obstacle(c,o){
    c.save(); c.translate(o.x,o.y);
    if(o.kind==='debris'){ c.fillStyle='#6b5a44'; c.strokeStyle='#000'; c.lineWidth=3; c.fillRect(-18,-12,36,24); c.strokeRect(-18,-12,36,24); this.brush(c,-18,-12,36,24,'#222',6); }
    else if(o.kind==='hail'){ c.fillStyle='#dfefff'; c.strokeStyle='#000'; c.lineWidth=2; for(let i=0;i<4;i++){ c.beginPath(); c.arc(-12+i*8,(i%2)*6,4,0,6.283); c.fill(); c.stroke(); } }
    else if(o.kind==='tornado'){ c.strokeStyle='rgba(200,220,240,.6)'; c.lineWidth=6; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(0,-i*12,40-i*6,6,0,0,6.283); c.stroke(); } }
    c.restore();
  },
  bolt(c,x,warn,strike){
    c.save();
    if(warn>0){ c.globalAlpha=0.3+0.4*Math.sin(warn*30); c.strokeStyle='#ffe98a'; c.lineWidth=2; c.setLineDash([8,6]); c.beginPath(); c.moveTo(x,0); c.lineTo(x,ROAD_Y); c.stroke(); c.setLineDash([]); }
    if(strike>0){ c.globalAlpha=strike; c.strokeStyle='#fff8c0'; c.lineWidth=8; c.beginPath(); let px=x; c.moveTo(px,0); for(let y=0;y<ROAD_Y;y+=40){ px+=(brushRand()-0.5)*30; c.lineTo(px,y); } c.stroke(); c.lineWidth=3; c.strokeStyle='#fff'; c.stroke(); }
    c.restore();
  },
  coin(c,x,y,t){ c.save(); c.translate(x,y); c.fillStyle='#ffd23b'; c.strokeStyle='#000'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,6,8*Math.abs(Math.cos(t*4)),0,0,6.283); c.fill(); c.stroke(); c.restore(); }
};
window.GameSprites=GameSprites;
// ---------- GameFX ----------
const parts=[]; let shake=0, flash=0, shakeAmt=0;
const GameFX={
  burst(x,y,col,n=10){ for(let i=0;i<n;i++){ const a=Math.random()*6.283,s=30+Math.random()*120; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.5,max:0.5,col}); } },
  shake(a){ shake=Math.max(shake,a); },
  flash(a){ flash=Math.max(flash,a); },
  draw(c,dt){
    for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; if(p.life<=0){ parts.splice(i,1); continue; } p.x+=p.vx*dt; p.y+=p.vy*dt; c.globalAlpha=p.life/p.max; c.fillStyle=p.col; c.fillRect(p.x,p.y,4,4); }
    c.globalAlpha=1;
    if(flash>0){ c.fillStyle='rgba(255,255,240,'+flash+')'; c.fillRect(0,0,W,H); }
  },
  tick(dt){ if(shake>0) shake=Math.max(0,shake-dt*18); if(flash>0) flash=Math.max(0,flash-dt*2.5); shakeAmt=shake; }
};
window.GameFX=GameFX;
})();
